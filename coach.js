// First steps. A short tour of my island the first time, then one line at a time where it is needed.
const tourSteps=[
 {at:'.pin.me',pad:6,round:true,title:'이 돌멩이가 나예요',body:'눌러서 모양과 색을 내 마음대로 꾸며 보세요.'},
 {move:'turn',title:'섬을 돌려 보세요',body:'한 손가락으로 섬을 밀어 보세요.',mouse:'마우스로 섬을 끌어 보세요.'},
 {move:'zoom',title:'가까이, 또 멀리',body:'두 손가락을 벌리거나 오므려 보세요.',mouse:'마우스 휠을 굴려 보세요.'},
 {move:'pan',title:'섬을 옮겨 보세요',body:'이번엔 두 손가락을 대고 같은 쪽으로 밀어 보세요.',mouse:'오른쪽 버튼을 누른 채 끌어 보세요.'},
 {at:'.dock [data-do="cam:reset"]',pad:6,round:true,press:true,title:'제자리로 돌아오기',body:'섬이 안 보이거나 멀어지면 이 버튼을 누르세요. 지금 눌러 볼까요?'},
 {at:'.homeDock [data-do=voyage]',pad:6,title:'항해를 떠나 보세요',body:'다른 사람의 섬을 구경하고, 마음에 들면 물수제비를 던져요. 상대도 던져 주면 대화가 열려요.'},
 {at:'.homeDock [data-do="go:feed"]',pad:6,title:'나들이로도 만나요',body:'전시, 산책, 공방처럼 하고 싶은 걸 고르고 함께 갈 사람을 찾아요.'},
 {at:'#fab',pad:7,round:true,title:'답은 여기로 와요',body:'주고받은 물수제비와 대화를 모두 여기서 볼 수 있어요.'}
];
const tips=[
 // Once their photo has been seen, the next thing to do is throw. Anyone who has thrown before knows this.
 {id:'throw',at:'.homeDock [data-do=throw]',text:'마음에 들면 물수제비를 던져요',when:()=>!$('#sea').hidden&&who&&from==='sail'&&!$('.pinSay')&&!state.throws.length&&!state.chats.length},
 {id:'trips',at:'.feedDock [data-do="feedView:mine"]',text:'신청한 나들이는 여기에 모여요',when:()=>!$('#page').hidden&&tab==='feed'&&feedView==='browse'}
];
// How far the island has to move before a gesture counts as learned.
const moved={turn:(a,b)=>Math.abs(b.yaw-a.yaw)+Math.abs(b.el-a.el)>.4,zoom:(a,b)=>Math.abs(Math.log(b.zoom/a.zoom))>.16,pan:(a,b)=>Math.hypot(b.dx-a.dx,b.dy-a.dy)>38},
 withMouse=()=>matchMedia('(hover:hover) and (pointer:fine)').matches;
let tour=null,tip=null;
// Raise this number to show the tour and the tips to everyone once more. Nothing else they saved is touched.
const coachEdition=2;
const coachSeen=()=>state.coach?.edition===coachEdition?state.coach:state.coach={edition:coachEdition},
 onScreen=el=>{const r=el?.getBoundingClientRect();return !!r?.width&&r.right>0&&r.left<innerWidth&&r.bottom>0&&r.top<innerHeight},
 // Nothing else may be going on: no sheet, photo, editing, sailing or throwing.
 coachFree=()=>$('#shade').hidden&&!$('#zoom')&&!$('#openOut')&&!editor&&!wide&&!toss&&!$('#sea').matches('.sailing,.throwing')&&!document.hidden;

function startTour(){
 dropTip();
 const el=document.createElement('div');el.id='tour';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','tourTitle');
 el.innerHTML='<svg aria-hidden="true"><mask id="tourHole"><rect width="100%" height="100%" fill="white"/><rect class="hole" fill="black"/></mask><rect width="100%" height="100%" class="dim" mask="url(#tourHole)"/><rect class="hole ring"/></svg><div class="fingers" aria-hidden="true"><i></i><i></i></div><button type="button" class="tourHit" aria-label="시점 초기화"></button><i class="tourArrow"></i><section class="tourCard" tabindex="-1"><div class="tourText" aria-live="polite"></div><div class="tourFoot"><span class="tourDots" aria-hidden="true">'+tourSteps.map(()=>'<i></i>').join('')+'</span><button type="button" class="tourSkip">건너뛰기</button><button type="button" class="primary tourNext"></button></div></section>';
 document.body.append(el);$('#app').inert=true;
 tour={el,step:-1,box:null};
 el.querySelector('.tourSkip').onclick=endTour;el.querySelector('.tourNext').onclick=nextStep;
 el.querySelector('.tourHit').onclick=()=>{Island.controls('reset');nextStep()};
 el.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();endTour()}};
 nextStep();requestAnimationFrame(drawTour)
}
function nextStep(){
 if(++tour.step>=tourSteps.length)return endTour();
 const s=tourSteps[tour.step],last=tour.step===tourSteps.length-1,{el}=tour;
 el.querySelector('.tourText').innerHTML='<h3 id="tourTitle">'+s.title+'</h3><p>'+(s.mouse&&withMouse()?s.mouse:s.body)+'</p>';
 // Gestures are tried on the real island, so the cover lifts and only the island listens.
 el.className=s.move?'practice '+s.move:s.press?'press':'';$('#app').inert=!s.move;$('#app').classList.toggle('practice',!!s.move);
 tour.from=s.move?Island.view():null;tour.done=0;
 el.querySelectorAll('.tourDots i').forEach((d,i)=>d.classList.toggle('on',i===tour.step));
 el.querySelector('.tourNext').textContent=last?'시작하기':'다음';el.querySelector('.tourSkip').hidden=last;
 const card=el.querySelector('.tourCard');card.classList.remove('in');void card.offsetWidth;card.classList.add('in');card.focus({preventScroll:true})
}
// Follow the target every frame, so the light stays on it through resizes and island movement.
function drawTour(now){
 if(!tour)return;
 const pull=1-Math.exp(-(now-(tour.now||now))/75);tour.now=now;
 const s=tourSteps[tour.step],{el}=tour,W=innerWidth,H=innerHeight;
 if(s.move){
  const card=el.querySelector('.tourCard'),at=Island.view();
  card.style.transform='translate('+(W-card.offsetWidth)/2+'px,'+(H-card.offsetHeight-20)+'px)';
  el.classList.toggle('touching',at.fingers>0);tour.box=null;
  if(!tour.done&&moved[s.move](tour.from,at)){tour.done=now;el.classList.add('done');el.querySelector('.tourText').innerHTML='<h3 id="tourTitle">잘했어요!</h3><p>이렇게 섬을 움직이면 돼요.</p>'}
  // Wait for the hand to leave before moving on.
  if(tour.done&&!at.fingers&&now-tour.done>1300)nextStep();
  return requestAnimationFrame(drawTour)
 }
 const t=$(s.at)?.getBoundingClientRect();
 if(!t?.width)return endTour();
 let to=[t.left-s.pad,t.top-s.pad,t.width+s.pad*2,t.height+s.pad*2];
 if(s.round){const d=max2(to[2],to[3]);to=[to[0]+(to[2]-d)/2,to[1]+(to[3]-d)/2,d,d]}
 const b=tour.box=!tour.box||reduceMotion()?to:tour.box.map((v,i)=>Math.abs(to[i]-v)<.3?to[i]:v+(to[i]-v)*pull);
 for(const h of el.querySelectorAll('.hole')){h.setAttribute('x',b[0]);h.setAttribute('y',b[1]);h.setAttribute('width',b[2]);h.setAttribute('height',b[3]);h.setAttribute('rx',b[3]/2)}
 if(s.press)Object.assign(el.querySelector('.tourHit').style,{left:to[0]+'px',top:to[1]+'px',width:to[2]+'px',height:to[3]+'px'});
 const card=el.querySelector('.tourCard'),arrow=el.querySelector('.tourArrow'),w=card.offsetWidth,h=card.offsetHeight,mid=to[0]+to[2]/2;
 const below=to[1]+to[3]/2<H*.62&&to[1]+to[3]+18+h<H-8,y=clampTo(below?to[1]+to[3]+18:to[1]-18-h,8,H-h-8),x=clampTo(mid-w/2,20,W-w-20);
 card.style.transform='translate('+x+'px,'+y+'px)';
 arrow.style.transform='translate('+(clampTo(mid,x+34,x+w-34)-8)+'px,'+(below?y-7:y+h-9)+'px) rotate(45deg)';
 requestAnimationFrame(drawTour)
}
const max2=Math.max,clampTo=(v,a,b)=>Math.max(a,Math.min(b,v));
function endTour(){
 if(!tour)return;
 const {el}=tour;tour=null;coachSeen().tour=true;save();$('#app').inert=false;$('#app').classList.remove('practice');Island.controls('reset');
 el.classList.add('out');setTimeout(()=>el.remove(),reduceMotion()?0:220)
}
function showTip(t){
 const el=document.createElement('div');el.className='tip';el.setAttribute('role','status');
 el.innerHTML='<span>'+t.text+'</span><button type="button" aria-label="안내 닫기">'+icon('X',19)+'</button><i></i>';
 el.querySelector('button').onclick=()=>learned(t.id);$('#app').append(el);tip={...t,el};placeTip()
}
function placeTip(){
 if(!tip)return;
 const target=$(tip.at);if(!target||!coachFree())return dropTip();
 const r=target.getBoundingClientRect(),{el}=tip,mid=r.left+r.width/2;
 // Keep clear of the round buttons sitting just above the bottom ones.
 let left=12,right=innerWidth-12;
 for(const b of all('#hud .keep,#hud .dock .round,#hud .dockright button')){
  const q=b.getBoundingClientRect();if(!q.width||q.bottom<r.top-70||q.top>r.top)continue;
  if(q.left>mid)right=Math.min(right,q.left-8);else if(q.right<mid)left=Math.max(left,q.right+8)
 }
 el.style.maxWidth=max2(150,right-left)+'px';
 const w=el.offsetWidth,x=clampTo(mid-w/2,left,max2(left,right-w));
 el.style.left=x+'px';el.style.top=r.top-12-el.offsetHeight+'px';
 el.lastChild.style.left=clampTo(mid-x,18,w-18)-6+'px';
 requestAnimationFrame(placeTip)
}
function dropTip(){tip?.el.remove();tip=null}
function learned(id){coachSeen()[id]=true;save();if(tip?.id===id)dropTip()}
// Using the button counts, whether or not its tip was up at the time.
document.addEventListener('click',e=>{for(const t of tips)if(!coachSeen()[t.id]&&e.target.closest?.(t.at))learned(t.id)},true);
function replayCoach(){state.coach={};save();go('island')}
setInterval(()=>{
 if(tour||!coachFree())return;
 if(!coachSeen().tour){if(!$('#sea').hidden&&!who&&onScreen($('.pin.me'))&&$('.pin.me').style.left&&onScreen($('.homeDock')))startTour();return}
 if(tip){if(!tip.when())dropTip();return}
 const t=tips.find(t=>!coachSeen()[t.id]&&t.when()&&onScreen($(t.at)));if(t)showTip(t)
},600);
