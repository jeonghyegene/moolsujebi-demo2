// Every screen has its own address, and the phone's back gesture does what the back button on the screen does.
// The app stays the one that knows how to move. This file only watches where it ended up and keeps the browser's history in step.
const Route=(()=>{
 const views={browse:'outings',wish:'outings/places',mine:'outings/mine',liked:'outings/saved'},
  viewNames={browse:'나들이',wish:'요즘 인기 있는 데이트',mine:'내 나들이',liked:'찜'},
  sheets={'대화함':'inbox','알림':'alerts','즐겨찾기':'favorites','내 설정':'settings','나들이 올리기':'outings/new'},
  el=q=>document.querySelector(q);
 // trail mirrors the browser's own list for this visit, and now is where we stand in it.
 let trail=[],now=0,named='',sheetName='',sheetAt='',jumping=0,again=false,queued=false,ready=false,going=false;

 // Where the app is: a page, and whatever lies on top of it.
 function look(){
  const top=[],e={who:0,from,tab,view:'',chat:'',sel:(who&&from==='official'?visitTrip:selection)?.id,leftAt,scroll:0,sheet:'',thread:threadId,home:lastBase,via:roomVia,people:peopleFrom};
  let base='',title='나의 섬';
  if(editor){top.push('edit');title='섬 편집';if(editor.preview)top.push('preview')}
  else if(tab==='chat'){base='chat/'+threadId;e.chat=threadId;title='대화'}
  else if(who){base='island/'+who;e.who=who;title=users[who].name+'의 섬'}
  else if(tab==='feed'){base=views[feedView];e.view=feedView;e.scroll=el('#page').scrollTop;title=viewNames[feedView]}
  if(wide)top.push('wide');
  if(toss)top.push('throw');
  if(!el('#shade').hidden){top.push(sheetAt||sheetName);e.sheet=sheetAt;title=sheetName}
  if(el('#zoom'))top.push('zoom');
  // The same island reached another way is another visit, with another way back.
  e.key=[base+(who&&!editor?' by '+from:''),...top].join('>');e.url=e.sheet||base;e.title=title;
  return e
 }
 // Outings are kept by number, so a reload still knows which way each island was reached.
 const pack=a=>a&&{...a,sel:a.sel?.id,trip:a.trip?.id,prev:pack(a.prev)},unpack=a=>a&&{...a,sel:findTrip(a.sel)||null,trip:findTrip(a.trip)||null,prev:unpack(a.prev)};
 const link=e=>location.pathname+location.search+(e.url?'#/'+e.url:'');
 function write(how,e){
  trail[now]=e;document.title='물수제비 · '+e.title;
  try{history[how+'State']({at:now},'',link(e));sessionStorage.setItem('mul.trail',JSON.stringify(trail.map(t=>t&&{...t,leftAt:pack(t.leftAt)})))}catch{}
 }
 function jump(to){
  const by=to-now;now=to;clearTimeout(jumping);
  jumping=setTimeout(landed,600);history.go(by)
 }
 function landed(){
  clearTimeout(jumping);jumping=0;
  if(again){again=false;settle()}
 }
 // Compare where we are with the history. A place already behind us is gone back to, so nothing piles up twice.
 // back: the browser has just gone back. stepped: the screen took its own step, so it may also have refused and stayed in front.
 function settle(back=false,stepped=false){
  queued=false;named='';
  if(!ready)return;
  if(jumping){again=true;return}
  const e=look(),old=trail[now];
  document.title='물수제비 · '+e.title;
  if(old?.key===e.key)return old.url===e.url?void(trail[now]=e):write('replace',e);
  // The screen may refuse to leave, or ask first, such as an island that is not saved yet. Then stand where we stood.
  const stood=stepped?trail[now+1]?.key:null;
  if(stood===e.key){trail[now+1]=e;return jump(now+1)}
  if(stood&&e.key.startsWith(stood+'>')){again=true;return jump(now+1)}
  const i=trail.findLastIndex((t,i)=>i<now&&t?.key===e.key);
  if(i>=0){trail[i]=e;return jump(i)}
  // A place that can no longer be shown gives way to whatever is shown instead. That keeps every step back a real one.
  if(back&&(!stepped||old?.key.startsWith(e.key+'>')))return write('replace',e);
  now++;trail.length=now;write('push',e)
 }
 // Many small moves can happen at once. Only the place they end in counts.
 function track(){if(!ready||queued||going)return;queued=true;queueMicrotask(()=>settle())}

 // One step back within the screen: whatever lies on top goes first. False when it is the page before, which the trail knows.
 function step(goal){
  if(unzoom())return true;
  if(el('#tour'))return true;
  if(toss){if(toss.mode==='aim')dispatch('throwCancel');return true}
  if(!el('#shade').hidden){
   if(backFn)backFn();else{close();if(goal?.sheet)openSheet(goal.sheet)}
   return true
  }
  if(wide){wide=false;hud();return true}
  if(editor){editor.preview?preview(false):quitEdit();return true}
  return false
 }
 function openSheet(at){
  const trip=/^outings\/(\d+)(\/people)?$/.exec(at),cmd={favorites:'favorites',settings:'settings',alerts:'notice','outings/new':'newTrip'}[at];
  if(trip){selection=findTrip(trip[1]);trip[2]?officials():detail(selection)}else if(at==='inbox')mailbox();else if(cmd)dispatch(cmd)
 }
 function restore(e){
  const was=who?leftAt:null;
  peopleFrom=e.people;
  if(e.chat){room(e.chat);if(tab==='chat'){lastBase=e.home;roomVia=e.via}}
  else if(e.who){tab=e.tab;leftAt=e.leftAt;threadId=e.thread;lastBase=e.home;selection=findTrip(e.sel)||null;visit(e.who,e.from);if(e.from==='sail')Island.startTrip(me,'stay')}
  else if(e.view){feedView=e.view;go('feed');el('#page').scrollTop=e.scroll}
  else go('island');
  if(!e.sheet)return;
  // Coming off an island, the sheet it was opened from is as it was left.
  newsOpening=!!was?.news;openSheet(e.sheet);newsOpening=false;
  if(was&&el('.sheetContent'))el('.sheetContent').scrollTop=was.sheet
 }
 // From an address alone: a shared link, or a reload.
 function open(url){
  const [a,b]=url.split('/'),id=Number(b),view=Object.keys(views).find(k=>views[k]===url);
  if(a==='outings'){
   feedView=view||'browse';go('feed');
   if(!view&&(b==='new'||findTrip(b)))openSheet(url)
  }else if(a==='chat'&&state.chats.some(c=>String(c.id)===b&&!c.left&&!state.blocked.includes(c.pid)))room(b);
  else if(a==='island'&&id!==6&&users[id]&&id&&!state.blocked.includes(id)){
   const sailing=state.sail&&state.seek;tab=sailing?'sail':'island';visit(id,sailing?'sail':'favorites')
  }else{go('island');openSheet(a==='chat'?'inbox':url)}
 }
 const asked=()=>decodeURIComponent(location.hash.replace(/^#\/?/,''));

 addEventListener('popstate',ev=>{
  if(jumping)return landed();
  const to=ev.state?.at,by=to-now;
  let stepped=false;going=true;
  try{
   if(to===undefined){now++;trail.length=now;open(asked())}
   else{
    const goal=trail[now=to];
    stepped=by===-1&&!!goal&&step(goal);
    if(!stepped)goal?restore(goal):open(asked())
   }
  }finally{going=false}
  settle(true,stepped)
 });
 return {
  track,
  get going(){return going},
  // The next sheet to open answers to this address.
  name(at){named=at},
  sheet(title){sheetName=title;sheetAt=named||sheets[title]||'';named='';track()},
  start(){
   history.scrollRestoration='manual';
   let at=asked();
   // Some apps drop what follows the #, so the hand-over to the real browser carries it as ?to=
   const q=new URLSearchParams(location.search),to=q.get('to');
   if(to){at=to;q.delete('to');history.replaceState(null,'',location.pathname+(q.size?'?'+q:''))}
   now=history.state?.at||0;
   try{trail=JSON.parse(sessionStorage.getItem('mul.trail')).map(t=>t&&{...t,leftAt:unpack(t.leftAt)})}catch{}
   going=true;try{const e=trail[now];if(e&&e.url===at)restore(e);else if(at)open(at)}finally{going=false}
   ready=true;write('replace',look());
   el('#page').addEventListener('scroll',()=>{const e=trail[now];if(e?.view&&!jumping&&look().key===e.key)e.scroll=el('#page').scrollTop},{passive:true})
  },
  clear(){try{sessionStorage.removeItem('mul.trail')}catch{}history.replaceState(null,'',location.pathname)}
 }
})();
