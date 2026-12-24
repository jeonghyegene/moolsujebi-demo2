// First steps: how to move the island, then the two ways to meet. Everything else explains itself where it is used.
const tourSteps=[
 {practice:true,title:'섬을 움직여 보세요',moves:[['turn','한 손가락으로 돌리기','끌어서 돌리기'],['zoom','두 손가락으로 확대','휠로 확대'],['pan','두 손가락으로 이동','오른쪽 버튼으로 이동']]},
 {at:'.homeDock',pad:7,title:'이렇게 만나요',ways:[['Compass','데이트부터 찾고 싶다면?','나들이!','하고 싶은 걸 골라 함께 가요.'],['Sailboat','상대부터 찾고 싶다면?','항해!','섬을 구경하고 물수제비를 던져요.']]}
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
 el.innerHTML='<svg aria-hidden="true"><mask id="tourHole"><rect width="100%" height="100%" fill="white"/><rect class="hole" fill="black"/></mask><rect width="100%" height="100%" class="dim" mask="url(#tourHole)"/><rect class="hole ring"/></svg><div class="fingers" aria-hidden="true"><i></i><i></i></div><i class="tourArrow"></i><section class="tourCard" tabindex="-1"><div class="tourText" aria-live="polite"></div><div class="tourFoot"><span class="tourDots" aria-hidden="true">'+tourSteps.map(()=>'<i></i>').join('')+'</span><button type="button" class="tourSkip">건너뛰기</button><button type="button" class="primary tourNext"></button></div></section>';
 document.body.append(el);$('#app').inert=true;
 tour={el,step:-1,box:null};
 el.querySelector('.tourSkip').onclick=endTour;el.querySelector('.tourNext').onclick=nextStep;
 el.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();endTour()}};
 nextStep();requestAnimationFrame(drawTour)
}
function nextStep(){
 if(++tour.step>=tourSteps.length)return endTour();
 const s=tourSteps[tour.step],last=tour.step===tourSteps.length-1,{el}=tour;
 el.querySelector('.tourText').innerHTML='<h3 id="tourTitle">'+s.title+'</h3><ul class="'+(s.practice?'tourMoves':'tourWays')+'">'+(s.practice?s.moves.map(([k,touch,mouse])=>'<li data-move="'+k+'"><i>'+icon('Check',14)+'</i>'+(withMouse()?mouse:touch)+'</li>'):s.ways.map(([pic,ask,name,what])=>'<li>'+icon(pic,21)+'<span><b>'+ask+' <em>'+name+'</em></b>'+what+'</span></li>')).join('')+'</ul>';
 // Gestures are tried on the real island, so the cover lifts and only the island listens.
 el.className=s.practice?'practice turn':'';$('#app').inert=!s.practice;$('#app').classList.toggle('practice',!!s.practice);
 if(!s.practice)Island.controls('reset');
 tour.from=s.practice?Island.view():null;tour.done=0;
 el.querySelectorAll('.tourDots i').forEach((d,i)=>d.classList.toggle('on',i===tour.step));
 el.querySelector('.tourNext').textContent=last?'시작하기':'다음';el.querySelector('.tourSkip').hidden=last;
 const card=el.querySelector('.tourCard');card.classList.remove('in');void card.offsetWidth;card.classList.add('in');card.focus({preventScroll:true})
}
// Follow the target every frame, so the light stays on it through resizes and island movement.
function drawTour(now){
 if(!tour)return;
 const pull=1-Math.exp(-(now-(tour.now||now))/75);tour.now=now;
 const s=tourSteps[tour.step],{el}=tour,W=innerWidth,H=innerHeight;
 if(s.practice){
  const card=el.querySelector('.tourCard'),at=Island.view();
  card.style.transform='translate('+(W-card.offsetWidth)/2+'px,'+(H-card.offsetHeight-20)+'px)';
  el.classList.toggle('touching',at.fingers>0);tour.box=null;
  // Each gesture is ticked off as it is tried, and the hint moves on to the next one.
  const left=s.moves.filter(([k])=>{const li=el.querySelector('[data-move="'+k+'"]');if(moved[k](tour.from,at))li.classList.add('ok');return !li.classList.contains('ok')});
  for(const [k] of s.moves)el.classList.toggle(k,left[0]?.[0]===k);
  if(!tour.done&&!left.length){tour.done=now;el.classList.add('done');el.querySelector('h3').textContent='잘했어요!'}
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
 if(!coachSeen().tour){if(!$('#sea').hidden&&!who&&onScreen($('.homeDock'))&&$('.pin.me')?.style.left)startTour();return}
 if(tip){if(!tip.when())dropTip();return}
 const t=tips.find(t=>!coachSeen()[t.id]&&t.when()&&onScreen($(t.at)));if(t)showTip(t)
},600);
