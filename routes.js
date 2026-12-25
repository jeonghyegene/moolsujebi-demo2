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
  const top=[],e={who:0,from,tab,view:'',chat:'',sel:(who&&from==='official'?visitTrip:selection)?.id,leftAt,scroll:0,sheet:''};
  let base='',title='나의 섬';
  if(editor){top.push('edit');title='섬 편집';if(editor.preview)top.push('preview')}
  else if(tab==='chat'){base='chat/'+threadId;e.chat=threadId;title='대화'}
  else if(who){base='island/'+who;e.who=who;title=users[who].name+'의 섬'}
  else if(tab==='feed'){base=views[feedView];e.view=feedView;e.scroll=el('#page').scrollTop;title=viewNames[feedView]}
  if(wide)top.push('wide');
  if(toss)top.push('throw');
  if(!el('#shade').hidden){top.push(sheetAt||sheetName);e.sheet=sheetAt;title=sheetName}
  if(el('#zoom'))top.push('zoom');
  e.key=[base,...top].join('>');e.url=e.sheet||base;e.title=title;
  return e
 }
 const link=e=>location.pathname+location.search+(e.url?'#/'+e.url:'');
 function write(how,e){
  trail[now]=e;document.title='물수제비 · '+e.title;
  try{history[how+'State']({at:now},'',link(e));sessionStorage.setItem('mul.trail',JSON.stringify(trail.map(t=>t&&{key:t.key,url:t.url})))}catch{}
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
 function settle(back=false){
  queued=false;named='';
  if(!ready)return;
  if(jumping){again=true;return}
  const e=look(),old=trail[now];
  document.title='물수제비 · '+e.title;
  if(old?.key===e.key)return old.url===e.url&&!old.thin?void(trail[now]=e):write('replace',e);
  const seek=key=>{let best=-1;trail.forEach((t,i)=>{if(t?.key===key&&(back||i<now)&&(best<0||Math.abs(i-now)<=Math.abs(best-now)))best=i});return best};
  let i=seek(e.key);
  if(i>=0){trail[i]=e;return jump(i)}
  // Going back can also ask a question first, such as leaving the island unsaved. Stand on that page again, then add the question.
  if(back&&e.key.includes('>')){i=seek(e.key.split('>').slice(0,-1).join('>'));if(i>=0&&i!==now){again=true;return jump(i)}}
  if(back)return write('replace',e);
  now++;trail.length=now;write('push',e)
 }
 // Many small moves can happen at once. Only the place they end in counts.
 function track(){if(!ready||queued||going)return;queued=true;queueMicrotask(()=>settle())}

 // One step back, the way the screen itself would do it. False when it is simply the page before.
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
  if(who&&from!=='sail'){dispatch('return');return true}
  return false
 }
 function openSheet(at){
  const trip=/^outings\/(\d+)$/.exec(at),cmd={favorites:'favorites',settings:'settings',alerts:'notice','outings/new':'newTrip'}[at];
  if(trip)detail(findTrip(trip[1]));else if(at==='inbox')mailbox();else if(cmd)dispatch(cmd)
 }
 function restore(e){
  if(e.chat)room(e.chat);
  else if(e.who){tab=e.tab;leftAt=e.leftAt;selection=findTrip(e.sel)||null;visit(e.who,e.from);if(e.from==='sail')Island.startTrip(me,'stay')}
  else if(e.view){feedView=e.view;go('feed');el('#page').scrollTop=e.scroll}
  else go('island');
  if(e.sheet)openSheet(e.sheet)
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
  going=true;
  try{
   if(to===undefined){now++;trail.length=now;open(asked())}
   else{
    const goal=trail[now=to];
    if(!(by===-1&&goal&&!goal.thin&&step(goal)))goal&&!goal.thin?restore(goal):open(asked())
   }
  }finally{going=false}
  settle(true)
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
   if(now)try{trail=JSON.parse(sessionStorage.getItem('mul.trail')).map(t=>t&&{...t,thin:true})}catch{}
   going=true;try{if(at)open(at)}finally{going=false}
   ready=true;write('replace',look());
   el('#page').addEventListener('scroll',()=>{const e=trail[now];if(e?.view&&!jumping&&look().key===e.key)e.scroll=el('#page').scrollTop},{passive:true})
  },
  clear(){try{sessionStorage.removeItem('mul.trail')}catch{}history.replaceState(null,'',location.pathname)}
 }
})();
