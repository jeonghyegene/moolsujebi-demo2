'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function icon(n,w=21){return '<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[n]||icons.Sparkles).map(([t,a])=>'<'+t+' '+Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>'}
const graphic=(s,v=64)=>'<svg viewBox="0 0 '+v+' '+v+'" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
const logo=graphic('<g fill="currentColor"><path d="M7 36C3 30 9 19 19 15C30 11 40 13 43 21C46 30 39 37 25 39C16 41 10 40 7 36Z"/><path d="M5 48Q18 43 32 44Q52 39 59 44C66 50 45 56 29 56C11 57-4 54 5 48M12 50C18 54 48 51 52 46Q27 51 12 50" fill-rule="evenodd"/><ellipse cx="53" cy="15" rx="4" ry="7" transform="rotate(32 53 15)"/><circle cx="59" cy="27" r="3"/></g><g fill="white"><ellipse cx="25" cy="25" rx="2.3" ry="3.3"/><ellipse cx="35" cy="23" rx="2.3" ry="3.3"/></g>');
const art={
beer:graphic('<path d="M43 27h6c5 0 8 3 8 8v5c0 5-3 8-8 8h-6" stroke="#c98a2b" stroke-width="6"/><path d="M11 21h34v32c0 4-3 7-7 7H18c-4 0-7-3-7-7Z" fill="#d98518"/><path d="M11 19h34v31c0 4-3 7-7 7H18c-4 0-7-3-7-7Z" fill="#ffb72e"/><path d="M20 29v19M28 29v19M36 29v19" stroke="#ffd97a" stroke-width="4" stroke-linecap="round"/><path d="M8 20c0-5 4-8 8-7 2-6 11-8 15-3 5-4 13-1 13 5 5 0 6 9 0 10-3 1-5-1-5-1s-3 5-8 3c-3 4-9 3-10-1-6 4-13 0-13-6Z" fill="#fff6df"/><path d="M13 21c1 3 5 4 9 1 2 4 7 4 9 1 4 2 8 0 8-3" stroke="#ecd9ae" stroke-width="2.5" stroke-linecap="round"/>'),
star:graphic('<path d="M32.0 13.5L39.2 25.6L52.9 28.7L43.6 39.3L44.9 53.3L32.0 47.7L19.1 53.3L20.4 39.3L11.1 28.7L24.8 25.6Z" fill="#e58a1c" stroke="#e58a1c" stroke-width="8" stroke-linejoin="round"/><path d="M32.0 10.0L39.2 22.1L52.9 25.2L43.6 35.8L44.9 49.8L32.0 44.2L19.1 49.8L20.4 35.8L11.1 25.2L24.8 22.1Z" fill="#ffcb3d" stroke="#ffcb3d" stroke-width="8" stroke-linejoin="round"/><path d="M17.5 27.5 25 26.2l3-6.4" stroke="#fff3bd" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),
buoy:graphic('<circle cx="32" cy="33" r="19.5" stroke="#b93a2b" stroke-width="14.5"/><path d="M49.2 42.2A19.5 19.5 0 0 1 41.2 50.2" stroke="#d9c7a4" stroke-width="14.5"/><path d="M22.8 50.2A19.5 19.5 0 0 1 14.8 42.2" stroke="#d9c7a4" stroke-width="14.5"/><path d="M14.8 23.8A19.5 19.5 0 0 1 22.8 15.8" stroke="#d9c7a4" stroke-width="14.5"/><path d="M41.2 15.8A19.5 19.5 0 0 1 49.2 23.8" stroke="#d9c7a4" stroke-width="14.5"/><circle cx="32" cy="30" r="19.5" stroke="#ff634a" stroke-width="14.5"/><path d="M49.2 39.2A19.5 19.5 0 0 1 41.2 47.2" stroke="#fff6e2" stroke-width="14.5"/><path d="M22.8 47.2A19.5 19.5 0 0 1 14.8 39.2" stroke="#fff6e2" stroke-width="14.5"/><path d="M14.8 20.8A19.5 19.5 0 0 1 22.8 12.8" stroke="#fff6e2" stroke-width="14.5"/><path d="M41.2 12.8A19.5 19.5 0 0 1 49.2 20.8" stroke="#fff6e2" stroke-width="14.5"/><path d="M10.8 23.9A22.1 22.1 0 0 1 13.7 17.6" stroke="#ffa48f" stroke-width="3" stroke-linecap="round"/><path d="M23.0 9.8A22.1 22.1 0 0 1 28.9 8.1" stroke="#ffa48f" stroke-width="3" stroke-linecap="round"/>'),
wheel:graphic('<path d="M48.5 43.0L54.1 46.2M32.0 52.5L32.0 59.0M15.5 43.0L9.9 46.3M15.5 24.0L9.9 20.7M32.0 14.5L32.0 8.0M48.5 24.0L54.1 20.8" stroke="#a54d24" stroke-width="6.6" stroke-linecap="round"/><circle cx="32" cy="33.5" r="17" stroke="#a54d24" stroke-width="6.5"/><path d="M32.0 30.0L45.9 38.0M32.0 30.0L32.0 46.0M32.0 30.0L18.1 38.0M32.0 30.0L18.1 22.0M32.0 30.0L32.0 14.0M32.0 30.0L45.9 22.0" stroke="#dd863c" stroke-width="3.6"/><path d="M48.5 39.5L54.1 42.8M32.0 49.0L32.0 55.5M15.5 39.5L9.9 42.8M15.5 20.5L9.9 17.2M32.0 11.0L32.0 4.5M48.5 20.5L54.1 17.3" stroke="#ffac28" stroke-width="6.6" stroke-linecap="round"/><circle cx="32" cy="30" r="17" stroke="#dd863c" stroke-width="6.5"/><circle cx="32" cy="30" r="5" fill="#ffac28"/>'),
deco:graphic('<path d="M49 43c9-2 13-9 10-18C54 9 33 3 18 12 3 20-1 42 14 53c13 10 29 6 26-3-2-6 1-6 9-7" fill="#dd863c"/><path d="M49 39c9-2 13-9 10-18C53 7 33 1 18 10 3 18-1 38 14 49c13 10 29 7 26-3-2-6 1-6 9-7" fill="#ffcc75"/><circle cx="16" cy="33" r="5" fill="#1bb88c"/><circle cx="22" cy="19" r="5" fill="#ff634a"/><circle cx="37" cy="15" r="5" fill="#fff6e3"/><circle cx="49" cy="25" r="5" fill="var(--brand)"/><circle cx="25" cy="44" r="5" fill="white"/><path d="M40 42 58 13" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"/><path d="m39 44 5-8" stroke="#d9edf3" stroke-width="9"/><path d="M29 54q4-2 4-9c3-10 15-1 9 5-3 4-9 5-13 4Z" fill="#935638"/>'),
// The bottle waits for the letters to come.
bottle:graphic('<g transform="rotate(25 32 32)"><rect x="25" y="2" width="15" height="14" rx="3" fill="#c77e37"/><path fill="#e6f7ff" stroke="#2f97cf" stroke-width="2.4" d="M24 12h17v12q11 5 10 15l-1 14q-1 7-8 7H22q-7 0-7-7V37q0-8 9-13Z"/><path fill="#62c8f2" d="M17 40q8-6 15-1t17-1l-1 16q0 4-6 4H22q-5 0-5-6"/><rect x="22" y="10" width="21" height="7" rx="3.5" fill="#3fabe0"/><rect x="21" y="11" width="14" height="3" rx="1" fill="white"/><path stroke="#f5ffff" stroke-width="4" stroke-linecap="round" d="M27 28q-7 4-6 11"/><path fill="#fff8dc" d="M23 53l10-24 11 5-10 23z"/><path stroke="#2f97cf" stroke-width="3" d="m28 41 11 5"/></g>'),
box:graphic('<rect x="5" y="13" width="54" height="45" rx="9" fill="#a54d24"/><rect x="6" y="10" width="52" height="44" rx="8" fill="#ffac28"/><rect x="10" y="14" width="44" height="35" rx="3" fill="#b95521"/><rect x="10" y="15" width="44" height="10" rx="2" fill="#ef8542"/><path stroke="#ffcb46" stroke-width="5" d="M16 12v40M49 12v40M5 28h54"/><path stroke="#7f371e" stroke-width="3" d="M6 31h52"/><rect x="24" y="25" width="17" height="15" rx="4" fill="#ffe27b"/><path fill="#9f4d27" d="M30 33a3 3 0 1 1 5 0l1 4h-7Z"/><path fill="#ffcf3a" d="M52 1l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/>'),
coin:graphic('<ellipse fill="#ee9829" cx="32" cy="35" rx="28" ry="26"/><ellipse fill="#ffd24b" cx="32" cy="30" rx="28" ry="25"/><path fill="#fff4bf" d="m32 10 6 13 14 2-10 9 2 14-12-6-13 6 3-14-10-9 14-2Z"/>')};
function avatar(p,size=55){
 return '<span class="ava" style="width:'+size+'px;height:'+size+'px">'+avatarArt(p,size)+'</span>'
}
// Profiles and cards use the flat icons. The wardrobe shows the 3D pebble itself.
function avatarArt(p,size=55){return flatPebble(p.id,p.look,size<=40)}
const propArt=k=>k===LAMP?'<img class="sprite" alt="" src="'+Island.propPicture(k)+'">':sprite(k),
sprite=n=>'<i class="sprite" style="background-position:'+n%4*100/3+'% '+Math.floor(n/4)*25+'%"></i>';
let gearId=0;
function wearArt(h){
 if(h<0)return '<svg class="gear" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="m6 6 12 12"/></svg>';
 if(h<8)return sprite(12+h);
 const id='g'+ ++gearId,[a,b,c]=[['#668ecb','#235399','#102f61'],['#0bb997','#008773','#055841'],['#ffe5a8','#e4a357','#ba7431']][h-8],paint='url(#'+id+')';
 const shape=[
  '<path d="M9 62C5 2 95 2 91 62" stroke="#122f59" stroke-width="9"/><path d="M9 60C5 4 95 4 91 60" stroke="'+paint+'" stroke-width="6.5"/>'+[0,1].map(r=>'<g transform="'+(r?'translate(100 0) scale(-1 1)':'')+'"><rect x="2" y="47" width="19" height="42" rx="9" fill="'+paint+'"/><rect x="17" y="50" width="8" height="36" rx="4" fill="#ff841f"/></g>').join(''),
  '<path d="M4 41Q4 34 10 34Q50 28 90 34Q96 34 96 41L97 58Q97 65 90 64Q50 57 10 64Q3 65 3 58Z" fill="'+paint+'"/><path d="M4 44Q50 37 96 44M3 53Q50 46 97 53" stroke="#fff1cf" stroke-width="4"/>',
  '<path stroke="#704023" stroke-width="6" d="M44 48h12"/>'+[25,75].map(x=>'<circle cx="'+x+'" cy="50" r="20" fill="#ffffff55" stroke="'+paint+'" stroke-width="5.5"/>').join('')
 ][h-8];
 return '<svg class="gear" viewBox="0 0 100 100" fill="none" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="'+a+'"/><stop offset=".53" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient></defs>'+shape+'</svg>'
}
const basePeople=[
['산책하는새싹',32,'송파구','좋은 음악과 느긋한 산책을 좋아해요.',['산책','카페','전시'],{hat:0},8,2,'산책 끝에 찾아낸 동네 빵집. 갓 나온 크루아상이 최고였어요.','일요일 아침에 듣는 재즈'],
['수요일의전시',34,'성동구','수요일이 제 주말이에요. 한산한 전시장을 좋아해요.',['전시','카페','독서'],{hat:-1,glasses:true},6,0,'전시를 다 보고 마지막에 가장 좋았던 그림 앞으로 돌아가요.','잠들기 전 읽는 추리소설'],
['한강다람쥐',31,'광진구','한강을 천천히 달리고 맛있는 걸 먹어요.',['러닝','산책','맛집'],{hat:1},7,1,'퇴근 후에 여기서 5km씩 달려요. 걷다 뛰어도 좋아요.','러닝할 때 듣는 시티팝'],
['모닥불지기',35,'마포구','주말이면 텐트를 챙겨 조용한 숲으로 떠나요.',['캠핑','음악','산책','술 한잔'],{hat:4},9,3,'캠핑 가서 틀 노래를 고르러 들른 레코드 가게예요.','모닥불 앞에서 듣는 옛 노래'],
['갓구운소금빵',33,'송파구','동네의 새 빵집은 꼭 들러보는 편이에요.',['맛집','카페','산책'],{hat:2},10,2,'가장 좋아하는 아침 조합이에요. 따끈한 빵과 라떼!','제철 과일로 만드는 잼'],
['물레돌리는곰',32,'용산구','아침 운동으로 하루를 열고, 쉬는 날엔 새로운 걸 배워요.',['운동','공예','산책'],{hat:9},11,5,'운동만 하다 처음 배워본 물레. 팔 힘이 이렇게 쓰일 줄 몰랐어요.','턱걸이 열 개 채우기'],
['햇살수집가',31,'송파구','오래 걸을 수 있는 날이 좋아요.',['카페','산책'],{hat:6},12,4,'햇살이 좋았던 날의 산책길.','여행 에세이'],
['벚꽃돗자리',31,'마포구','잔디에 누워서 좋은 노래 듣는 걸 좋아해요.',['음악','산책','피크닉'],{hat:8,shape:7,rock:8},13,4,'돗자리 들고 나갔다가 벚꽃까지 보고 온 날이에요.','돗자리 위에서 듣는 인디 노래'],
['빈티지고양이',33,'성동구','마음에 드는 옷과 그림을 오래 들여다봐요.',['패션','전시','카페'],{hat:5,shape:8,rock:3},14,0,'조용히 둘러본 전시. 마지막 그림 앞에 한참 서 있었어요.','빈티지 워크 재킷 모으기'],
['창가자리단골',32,'송파구','창가 자리에 앉아 천천히 책 읽는 걸 좋아해요.',['카페','독서','산책'],{hat:6,shape:0,rock:5},15,2,'창가 자리에서 빵이랑 커피로 시작한 아침이에요.','아이스 아메리카노와 뜨개질'],
['심야드라이버',34,'용산구','늦은 밤 드라이브하고 영화 보는 게 제일 신나요.',['영화','드라이브','산책'],{hat:7,shape:2,rock:7},16,3,'심야 영화 보고 들른 바. 음악이 너무 좋았어요.','심야 영화 보고 걷기'],
['보리네산책왕',32,'광진구','강아지 보리랑 한강 걷는 시간이 하루 중 제일 좋아요.',['강아지','산책','카페'],{hat:-1,glasses:true,shape:3,rock:4},17,1,'보리랑 매일 걷는 길이에요. 아는 강아지가 벌써 열 마리!','보리 간식 직접 만들기'],
['노을줍는사람',35,'마포구','바람 부는 바닷가랑 노을 보는 걸 좋아해요.',['바다','여행','산책'],{hat:2,shape:7,rock:1},18,5,'여행 가서 배워본 물레. 삐뚤빼뚤해도 제일 아끼는 그릇이에요.','제주 노을 명소 모으기']
].map(([name,age,area,bio,tags,look,pic,photo,story,obs],id)=>({name,age,area,bio,tags,look,pic,photo,story,obs,id}));
// Props and wearables share one picture sheet, in this order.
const kinds=['나무 벤치','나무','티 테이블','데이지','피크닉 매트','파라솔','우편함','턴테이블','바다 그림','수국','모닥불','텐트','정원등'],LAMP=12;
const hatNames=['새싹','러닝 캡','귤','셰프 모자','탐험 모자','비니','데이지','고깔모자','헤드폰','헤어밴드','안경'],GLASSES=10,wearOrder=[-1,0,1,GLASSES,2,3,4,5,6,7,8,9];
// First layout of each island: kind, x, z, angle.
const placements=[
 [[7,-2.711,1.216,.316],[6,-1.766,1.152,.116],[4,2.308,.852,-.365],[5,2.39,-.437,-.11],[3,1.964,2.184,0]],
 [[8,-2.696,1.148,.259],[0,2.395,.587,-.39],[9,3.204,1.091,-.3],[3,-1.94,2.017,0]],
 [[4,2.018,.566,-.29],[3,-1.246,1.922,0],[6,-2.953,.624,.31],[0,-1.158,-.951,.156]],
 [[4,-2.603,1.074,.242],[10,-1.311,1.946,0],[0,2.172,1.029,-.428],[7,3.067,.052,-.224]],
 [[2,-2.553,1.066,.386],[3,-1.821,2.053,0],[0,2.439,.956,-.208],[9,3.146,1.498,0],[6,1.185,.417,-.091]],
 [[0,-2.711,.93,.36],[6,-1.762,1.49,.283],[3,2.022,1.593,0],[1,3.536,.541,0],[9,2.263,.376,0]],
 [[4,-2.6,1.08,.3],[7,2.35,.95,-.36],[3,-1.35,2.1,0],[6,1.42,.5,-.1],[9,3.3,.35,0]],
 [[8,-2.72,1.12,.27],[0,2.45,.98,-.36],[6,-1.62,1.62,.15],[9,3.35,.2,0],[3,1.95,2.2,0]],
 [[2,-2.5,1.1,.35],[2,2.3,1.15,-.3],[5,3.25,.1,0],[6,1.2,.35,-.1],[9,-1.4,2.15,0]],
 [[10,-2.35,1.45,0],[0,-3.2,.35,.7],[7,2.75,1.25,-.3],[6,-1.2,2.1,.1],[3,1.95,2.25,0]],
 [[0,-2.6,1.05,.36],[6,-1.45,1.75,.15],[3,2.05,2.15,0],[9,3.35,.75,0],[4,2.5,1.05,-.3]],
 [[0,2.4,1.1,-.35],[6,-1.6,1.7,.15],[8,-2.75,1.05,.3],[3,1.9,2.25,0],[5,3.3,.15,0]]
],layout=i=>placements[i>6?i-1:i].map(o=>[...o]);
let initial={me:basePeople[0],items:layout(0),roof:'#ee5c3d',coins:320,boxes:1,bag:[1],sail:false,until:0,blocked:[],read:false,liked:[],joined:{},met:[],chats:[],posts:[],withdraw:[],days:[],buddy:false,prizes:[],prefAge:'전체',area:'서울 전체',reports:[],throws:[],received:[{pid:4,skips:7,at:Date.now()-60000},{pid:5,skips:5,at:Date.now()-3600000},{pid:2,skips:6,at:Date.now()-7200000}]};
let state=structuredClone(initial);try{Object.assign(state,JSON.parse((localStorage.getItem('mul.v4')||'null').replace(/(\d+)월 (\d+)일 \((.)\)/g,(_,m,d,w)=>m.padStart(2,'0')+'/'+d.padStart(2,'0')+'('+w+')'))||{})}catch{}
// Bring over islands and pebbles saved before the new props.
(()=>{
 const m=state.me,old={flowers:3,tree:1,bench:0,art:8,coffee:2,pine:1,parasol:5,music:7,picnic:4,mail:6,light:LAMP};
 if(!m.look){m.look={hat:[0,-1,2,8,5][m.hat]??0,glasses:m.hat===1};delete m.hat;delete m.color}
 // The first sample name, before nicknames.
 if(m.name==='소담')m.name=basePeople[0].name;
 // Plain colors became real stones.
 if(m.look.tint!=null){m.look.rock=[0,5,4,4,6,8,7,2,1][m.look.tint];delete m.look.tint}
 if(state.items.some(o=>typeof o[0]==='string')){
  const first='[["mail",-2.02,1.05,0.25],["picnic",2.34,0.913,-0.33],["parasol",2.832,-0.393,0],["music",-3.417,1.36,0.27]]';
  state.items=JSON.stringify(state.items)===first?layout(0):Island.settleItems(state.items.map(([k,...at])=>[old[k],...at]))
 }
 state.prizes=[...new Set(state.prizes.map(k=>typeof k==='string'?old[k]:k))]
})();
function save(){try{localStorage.setItem('mul.v4',JSON.stringify(state))}catch{}try{refreshMail()}catch{}}
let users=[state.me,...basePeople.slice(1)],me=users[0],who=0,tab='island',from='',editor=null,wide=false,selection=null,toastTimer,backFn=null;
// Everyone with an island to visit. The friend who joins for pairs has none.
const members=()=>users.filter(p=>p.id&&p.id!==6),isWoman=p=>!p.id||p.id>5;
// Who I would like to meet on a voyage. Asked with the consent, changed later in the sailing settings.
const seeks={women:'여자',men:'남자',all:'모두'},seeking=()=>Object.hasOwn(seeks,state.seek)?state.seek:'all',
suits=p=>seeking()==='all'||(seeking()==='women')===isWoman(p);
const tasteIcons={산책:'Trees',카페:'Coffee',전시:'Image',독서:'BookOpen',러닝:'Footprints',맛집:'Utensils','술 한잔':'Wine',등산:'Mountain',캠핑:'TentTree',음악:'Music2',운동:'Dumbbell',공예:'Palette',피크닉:'Umbrella',패션:'ShoppingBag',영화:'Ticket',드라이브:'Navigation',강아지:'PawPrint',바다:'Waves',여행:'Plane'};
const tasteChip=t=>'<span class="chip">'+icon(tasteIcons[t]||'Heart',15)+esc(t)+'</span>';
const btn=(label,cmd,cl='primary',i='',title='')=>'<button type="button" class="'+cl+'" data-do="'+cmd+'" '+(title?'title="'+title+'" aria-label="'+title+'"':'')+'>'+(i?icon(i):'')+label+'</button>',
ib=(i,cmd,t,cl='icon')=>btn('',cmd,cl,i,t),
row=(a,b='',cl='')=>'<div class="row '+cl+'">'+a+b+'</div>',
tags=a=>'<div class="tags">'+a.map(t=>tasteChip(t)).join('')+'</div>',
opt=(sym,label,desc,cmd)=>btn('<span class="square">'+icon(sym)+'</span><span class="grow">'+label+(desc?'<small>'+desc+'</small>':'')+'</span>'+icon('ChevronRight',18),cmd,'wide option'),
toggle=(t,cmd,on)=>btn(t,cmd,'filter '+(on?'on':'')),
photo=(n,cl='')=>{if(/^t\d$/.test(n))return '<div role="img" aria-label="나들이 사진" class="photo scene '+cl+'" style="background-image:url(outings/'+n[1]+'.webp)"></div>';if(typeof n==='string')return '<div role="img" aria-label="직접 올린 사진" class="photo own '+cl+'" style="background-image:url('+esc(n)+')"></div>';const face=n>8,k=face?(n-9)%4:n,w=face?2:3;return '<div role="img" aria-label="'+(n>5?'가상 프로필 사진':'나들이 사진')+'" class="photo '+cl+'" style="background-image:url('+(face?'people'+['','2','3'][Math.floor((n-9)/4)]:'days')+'.webp);background-size:'+(w*100+(face?2:3))+'%;background-position:'+k%w*100/(w-1)+'% '+Math.floor(k/w)*100/(w-1)+'%"></div>'};
function toast(t,action=null){let el=$('#toast');el.textContent=t;if(action)el.insertAdjacentHTML('beforeend',btn(action[0],action[1],'toastAction'));el.className='show';clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.className='',action?5000:2600)}
const brands={mint:'민트',coral:'코랄',lavender:'라벤더',blue:'블루'};
function applyBrand(){
 document.documentElement.dataset.brand=Object.hasOwn(brands,state.brand)?state.brand:'mint'
}
function brandPicker(){
 const active=document.documentElement.dataset.brand;
 return '<section class="palette"><div class="spread"><b>브랜드 컬러</b><span class="brandSample">'+logo+'물수제비</span></div><div class="choices">'+Object.entries(brands).map(([key,label])=>
  '<button type="button" class="swatch" data-brand="'+key+'" data-do="brandChoice:'+key+'" aria-pressed="'+(key===active)+'"><span>'+(key===active?icon('Check',17):'')+'</span>'+label+'</button>'
 ).join('')+'</div></section>'
}
// The island follows the clock. Sunrise and sunset drift with the season, tuned to Seoul.
const skies={auto:'자동',day:'낮',dusk:'노을',night:'밤'};
function skyNow(now=new Date()){
 if(state.sky&&state.sky!=='auto'&&Object.hasOwn(skies,state.sky))return [state.sky,state.sky,0];
 const h=now.getHours()+now.getMinutes()/60,day=(now-new Date(now.getFullYear(),0,0))/864e5,c=Math.cos((day-172)/365*2*Math.PI),rise=6.45-1.3*c,set=18.6+1.35*c;
 const steps=[[rise-1,'night'],[rise-.3,'dusk'],[rise+.1,'dusk'],[rise+.9,'day'],[set-1.25,'day'],[set-.4,'dusk'],[set+.3,'dusk'],[set+1.1,'night']];
 for(let i=1;i<steps.length;i++)if(h>=steps[i-1][0]&&h<steps[i][0])return [steps[i-1][1],steps[i][1],(h-steps[i-1][0])/(steps[i][0]-steps[i-1][0])];
 return ['night','night',0]
}
function applySky(now=false){
 const [a,b,u]=skyNow();Island.setSky(a,b,u,now===true);document.documentElement.dataset.sky=u<.5?a:b;tintBrowser()
}
function skyPicker(){
 return '<section class="palette skyPalette"><b>섬의 시간</b><div class="choices">'+Object.entries(skies).map(([key,label])=>'<button type="button" class="swatch" data-sky-key="'+key+'" data-do="sky:'+key+'" aria-pressed="'+(key===(state.sky||'auto'))+'"><span></span>'+label+'</button>').join('')+'</div></section>'
}
// Paint the browser's own bars like the sea on an island and like the page elsewhere.
function tintBrowser(){
 const color=tab==='chat'?'#ffffff':tab==='feed'?'#ffffff':{dusk:'#b58ea9',night:'#1d4a80'}[document.documentElement.dataset.sky]||'#55ccd6';
 document.body.style.backgroundColor=color;$('meta[name=theme-color]').content=color
}
function chooseSky(key){
 if(!Object.hasOwn(skies,key))return;
 state.sky=key;save();applySky();
 for(const el of all('[data-sky-key]'))el.setAttribute('aria-pressed',String(el.dataset.skyKey===key))
}
function chooseBrand(key){
 if(!Object.hasOwn(brands,key))return;
 state.brand=key;applyBrand();save();
 for(const button of all('.swatch[data-brand]')){
  let on=button.dataset.brand===key;
  button.setAttribute('aria-pressed',String(on));
  button.firstElementChild.innerHTML=on?icon('Check',17):''
 }
}
function whenRow(dateField,id='time',time='14:00'){
 return row(dateField,label('시간','<input type="time" id="'+id+'" value="'+esc(time)+'">'),'whenRow')
}
const reduceMotion=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function portrait(p,solo=false){
 return '<div class="turnCard'+(solo?' solo':'')+'"><div class="turnFront" aria-hidden="true"><canvas width="560" height="560" data-person="'+p.id+'"></canvas></div>'+photo(p.pic,'turnPicture')+'</div>'
}
function runReveals(){
 const cards=all('#sheet canvas[data-person]');
 if(!cards.length||reduceMotion())return;
 const start=performance.now();
 for(const canvas of cards)Island.turnPortrait(canvas,users[Number(canvas.dataset.person)],start)
}

// Use the usable height when a phone keyboard covers part of the layout viewport.
// Sheets hang from the real bottom of the screen. Safari's own height report can be stale after its bars move,
// so it is only trusted while a field is being typed in and the keyboard has taken part of the screen.
function fitSheet(){
 const viewport=window.visualViewport,shade=$('#shade');
 if(shade.hidden)return;
 const field=document.activeElement,typing=!!field?.matches('#sheet input,#sheet textarea,#sheet select'),full=document.documentElement.clientHeight,
  keyed=!!viewport&&viewport.scale===1&&typing&&viewport.height<full-80;
 shade.classList.toggle('keyed',keyed);
 if(keyed){shade.style.setProperty('--available',viewport.height+'px');shade.style.setProperty('--offset',viewport.offsetTop+'px')}
 else{shade.style.removeProperty('--available');shade.style.removeProperty('--offset')}
 shade.classList.toggle('compact',shade.clientHeight<515);
 if(typing)field.scrollIntoView({block:'nearest',inline:'nearest'})
}
window.visualViewport?.addEventListener('resize',fitSheet);
window.visualViewport?.addEventListener('scroll',fitSheet);
window.addEventListener('resize',fitSheet);
// The keyboard leaves a moment after the field does.
document.addEventListener('focusout',e=>{if(e.target.closest?.('#sheet'))for(const wait of [60,400])setTimeout(fitSheet,wait)});
// The sheet rises when it opens and sinks when it closes. Moving from one sheet to the next stays put.
let sinking=0;
// Whatever a notification opens leads back to the notifications, however deep it went in between.
let newsOpening=false,newsRoot='',newsScroll=0,roomVia='',tripsAt=0;
function openNews(cmd){
 newsScroll=$('.sheetContent')?.scrollTop||0;newsOpening=true;
 try{dispatch(cmd)}finally{newsOpening=false}
}
function sheet(title,html,back=null){
 if(newsOpening){newsRoot=title;newsOpening=false}
 if(newsRoot&&title===newsRoot)back=()=>notices(newsScroll);
 const dialog=$('#sheet'),shade=$('#shade');
 clearTimeout(sinking);shade.classList.remove('mail','sinking');shade.inert=false;
 backFn=back;shade.hidden=false;Route.sheet(title);
 dialog.innerHTML='<header>'+(back?ib('ChevronLeft','back','이전'):'')+'<h2 id="sheetTitle" class="grow">'+title+'</h2>'+ib('X','close','닫기')+'</header>'+
  '<div class="sheetContent stack">'+html+'</div><footer class="sheetActions"></footer>';
 // Only top-level actions dock. List items, filters and inline controls stay in the body.
 const buttons=all('#sheet>.sheetContent>:is(button.primary,button.secondary,button.quiet,button.danger,.manageDates,.dockHeart)');
 if(buttons.length)$('#sheet>.sheetActions').append(...buttons);
 $('#app').inert=true;
 $('#sheet header button:last-child').focus({preventScroll:true});
 all('#sheet .grows').forEach(growField);fitSheet();void dialog.offsetHeight;shade.classList.add('up');runReveals()
}

// A larger photo over the open sheet. Closing it returns to the same place.
let zoomFrom=null;
function zoomPhoto(id){
 const p=users[id];if(!p)return;
 zoomFrom=document.activeElement;
 const el=document.createElement('div');el.id='zoom';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',p.name+'님 사진');
 el.innerHTML='<div class="zoomCard">'+photo(p.pic,'zoomPhoto')+'<b>'+p.name+' · '+p.age+'세</b></div>'+ib('X','zoomClose','닫기','round');
 el.onclick=e=>{if(!e.target.closest('.zoomCard')&&!e.target.closest('[data-do]'))unzoom()};
 document.body.append(el);Route.track();$('#shade').inert=true;$('#zoom button').focus({preventScroll:true})
}
function unzoom(){
 const el=$('#zoom');if(!el)return false;
 el.remove();Route.track();$('#shade').inert=false;zoomFrom?.focus?.({preventScroll:true});zoomFrom=null;return true
}
function close(){
 unzoom();backFn=null;newsRoot='';$('#app').inert=false;
 const shade=$('#shade');if(shade.hidden)return;
 // It counts as closed right away. Only the picture lingers while it sinks.
 shade.hidden=true;Route.track();shade.inert=true;shade.classList.add('sinking');shade.classList.remove('up');
 clearTimeout(sinking);sinking=setTimeout(()=>{shade.classList.remove('sinking','mail');$('#sheet').innerHTML=''},reduceMotion()?0:300)
}
// News for the bell. Each kind knows how to read as a line and where it leads.
const newsKinds={
 gift:n=>[avatar(users[n.pid],46),users[n.pid].name+'님의 물수제비','누구인지 확인해 보세요','gift:'+n.pid],
 reply:n=>[avatar(users[n.pid],46),users[n.pid].name+'님의 답','던진 물수제비에 답이 왔어요','newsReply:'+n.pid],
 apply:n=>{const o=findTrip(n.trip),k=applicants(o).length;return [newsPic(o),k+(o.team?'팀이':'명이')+' 함께하고 싶어 해요',esc(o.title),'applicants:'+o.id]},
 accept:n=>[avatar(users[n.pid],46),users[n.pid].name+'님이 수락했어요',esc(n.title),'newsRoom:'+n.pid],
 waiting:n=>{const o=findTrip(n.trip);return [newsPic(o),'답 기다리는 중',esc(o.title),'trip:'+o.id]},
 box:()=>['<span class="newsArt">'+art.box+'</span>','새 보물상자가 도착했어요','어떤 소품이 들어 있을까요?','rewards'],
 hello:()=>['<span class="newsArt mint">'+icon('Sprout',24)+'</span>','물수제비에 오신 걸 환영해요','섬을 둘러보는 방법을 알려드려요','guide']
};
const newsPic=o=>photo(o.pic,'newsPic');
// The notifications are read by what they are about, not only by when they came.
const newsGroups=[['물수제비','Waves',['gift','reply']],['나들이','CalendarDays',['apply','accept','waiting']],['소식','Bell',['box','hello']]];
if(!state.news){
 state.news=state.received.filter(r=>!r.back).map(r=>({kind:'gift',pid:r.pid,at:r.at,seen:state.read||!!r.seen}));
 if(state.boxes)state.news.push({kind:'box',at:Date.now()-7200000,seen:state.read})
}
const liveNews=()=>state.news.filter(n=>newsKinds[n.kind]&&(!n.pid||users[n.pid]&&!state.blocked.includes(n.pid))&&(n.kind!=='gift'||state.received.some(r=>r.pid===n.pid))&&(n.kind!=='apply'||(o=>o&&!chatOf(o)&&applicants(o).length)(findTrip(n.trip)))),freshNews=()=>liveNews().some(n=>!n.seen);
function updateBell(ring=false){
 const bell=$('#head [data-do=notice]');if(!bell)return;
 const on=freshNews();bell.classList.toggle('dot',on);bell.setAttribute('aria-label',on?'알림, 새 소식 있음':'알림');
 if(ring){bell.classList.remove('ring');void bell.offsetWidth;bell.classList.add('ring')}
}
function addNews(kind,data={}){state.news.unshift({kind,...data,at:Date.now(),seen:false});state.news.length=Math.min(30,state.news.length);save();updateBell(true)}
// Something already looked at elsewhere no longer counts as new.
function readNews(kind,pid){let hit=false;for(const n of state.news)if(!n.seen&&n.kind===kind&&(!pid||n.pid===pid))hit=n.seen=true;if(hit){save();updateBell()}}
function notices(at=0){
 newsRoot='';
 // Applications still waiting for an answer are not news, but this is where people look for them.
 const waiting=catalog().filter(o=>!o.official&&!o.mine&&state.joined[o.id]?.at&&!chatOf(o)&&!state.withdraw.includes(o.id)).map(o=>({kind:'waiting',trip:o.id,at:state.joined[o.id].at,seen:true})),
  list=[...liveNews(),...waiting].sort((a,b)=>b.at-a.at);
 sheet('알림',newsGroups.map(([name,pic,kinds])=>{
  const rows=list.filter(n=>kinds.includes(n.kind));
  return rows.length?'<section class="newsGroup"><h3><i>'+icon(pic,17)+'</i>'+name+'</h3>'+rows.map(n=>{const [img,title,note,cmd]=newsKinds[n.kind](n);return mailRow(img,title,note+' · '+ago(n.at),'','news:'+cmd,!n.seen)}).join('')+'</section>':''
 }).join('')||calm('새 소식이 오면 여기에 모아둘게요.'));
 $('.sheetContent').scrollTop=at;
 for(const n of state.news)n.seen=true;save();updateBell()
}
function header(){
 // Looking around someone's island from the outings is still an island, not the list.
 const listing=tab==='feed'&&!who;
 // On someone else's island the corner is about that visit. My coins, news and settings wait at home.
 // The same from the moment the boat leaves.
 const visiting=(!!who||tab==='sail')&&tab!=='chat';
 $('#head').innerHTML=(listing&&feedView==='wish'?btn(icon('ChevronLeft',24)+'나들이 둘러보기','feedView:browse','backHome'):tab==='chat'||listing||tab==='island'&&!who?btn(logo,'go:island','brand','','물수제비, 나의 섬'):who&&from!=='sail'?btn(icon('ChevronLeft',24)+'돌아가기','return','backHome'):btn(icon('ChevronLeft',24)+'내 섬으로','go:island','backHome'))+(visiting?'<div class="row visitActions">'+ib('CircleHelp','safety','도움말','')+(from==='sail'||tab==='sail'?ib('Settings','wheel','항해 설정',''):'')+'</div>':'<div class="row head-actions">'+btn('<span style="width:23px">'+art.coin+'</span>'+state.coins,'rewards','coin')+ib('Bell','notice',freshNews()?'알림, 새 소식 있음':'알림','icon '+(freshNews()?'dot':''))+btn(avatar(me,39),'settings','icon','', '내 설정')+'</div>');
 $('#head').className=tab==='chat'?'paged room':listing?'paged':'';tintBrowser();
 // A chat keeps the screen to itself.
 $('#head').hidden=tab==='chat';
 $('#tabs').innerHTML=listing?tabBar():'';
 $('#fab').hidden=tab==='chat'||!!editor;updateFab();Route.track()
}
// The outing page slides over my island from the left edge, and back out the same way.
let endSlide=null;
function slide(open,change){
 endSlide?.();
 const head=$('#head'),sea=$('#sea'),page=$('#page');
 // A swipe back already moves the screen, so the page does not slide a second time.
 if(reduceMotion()||Route.going||!head.animate)return change();
 const ghost=head.cloneNode(true),veil=document.createElement('i');
 ghost.removeAttribute('id');ghost.className='headGhost';ghost.inert=true;veil.className='veil';
 const tabs=$('#tabs'),gone=open?tabs:tabs.cloneNode(true);
 if(!open){gone.removeAttribute('id');gone.className='tabsGhost';gone.inert=true}
 change();
 if(!open)$('#app').append(gone);
 $('#app').append(ghost,veil);sea.hidden=page.hidden=false;
 const over=open?[head,page,gone]:[ghost,page,gone],under=open?[ghost,sea]:[head,sea],time={duration:440,easing:'cubic-bezier(.25,.8,.28,1)',fill:'both'};
 const run=(el,from,to)=>el.animate(open?[from,to]:[to,from],time);
 over.forEach(el=>el.classList.add('over'));
 const moves=[...over.map(el=>run(el,{transform:'translateX(-101%)'},{transform:'none'})),...under.map(el=>run(el,{transform:'none'},{transform:'translateX(22%)'})),run(veil,{opacity:0},{opacity:.36})];
 const finish=()=>{
  if(endSlide!==finish)return;endSlide=null;
  moves.forEach(m=>m.cancel());over.forEach(el=>el.classList.remove('over'));ghost.remove();veil.remove();if(!open)gone.remove();
  if(open)sea.hidden=true;else page.hidden=true
 };
 endSlide=finish;moves[0].onfinish=finish
}
let lastBase='island';
function go(dest){
 if(dest==='chat')return openMail();
 if(editor)return quitEdit(dest);
 roomVia='';endSlide?.();
 const at=$('#sea').hidden?null:who,onFeed=!$('#page').hidden&&tab==='feed';
 const change=()=>{
  Sound.hush(.4);stopTravel();close();wide=false;who=0;tab=dest;header();
  if(dest==='island')return visit(0,'');
  if(dest==='sail')return state.sail?nextIsland(at):askSail();
  Island.hide();$('#sea').hidden=true;$('#page').hidden=false;$('#page').scrollTop=0;feed()
 };
 if(dest==='feed'&&at!==null)slide(true,change);else if(dest==='island'&&onFeed)slide(false,change);else change()
}
const scenery=()=>editor?.preview?{items:editor.items,roof:editor.roof,guest:true}:who?{items:layout(who)}:{items:(editor||state).items,roof:(editor||state).roof,stones:landedStones().length,fresh:landedStones().some(r=>!r.seen),box:!!state.boxes},wearing=()=>editor?{...me,look:editor.look}:me;
// Where I was before stepping onto someone's island: the page or island underneath, the sheet on top, and what was before that.
let leftAt=null,visitTrip=null;
function stepOut(list=false){
 leftAt={page:$('#page').scrollTop,sheet:$('#sheet>.sheetContent')?.scrollTop||0,news:!!newsRoot,list,tab,view:feedView,who,from,trip:visitTrip,sel:selection,people:peopleFrom,chat:tab==='chat'?threadId:'',base:lastBase,via:roomVia,prev:leftAt}
}
function goBack(){
 const src=from,at=leftAt;
 if(!at){go('feed');return}
 leftAt=at.prev;
 if(at.chat){room(at.chat);lastBase=at.base;roomVia=at.via}
 else if(at.who){tab=at.tab;selection=at.trip;visit(at.who,at.from)}
 else if(at.tab==='feed'){feedView=at.view;go('feed')}
 else go('island');
 selection=at.sel;peopleFrom=at.people;
 if(!at.list){newsOpening=at.news;src==='official'?officials():detail(selection);newsOpening=false;$('#sheet>.sheetContent').scrollTop=at.sheet}
 $('#page').scrollTop=at.page
}
function visit(id,src='',reset=true){
 Sound.hush(.4);
 stopTravel();
 who=id;from=src;if(src==='official')visitTrip=selection;close();$('#page').hidden=true;$('#sea').hidden=false;header();
 Island.show(scenery(),id?users[id]:wearing(),editor?.preview?null:editor,reset);hud();markBasket();
 // On a voyage my boat is always there, however the island was reached.
 if(id&&src==='sail')Island.startTrip(me,'stay')
}
function hud(){
 Route.track();
 let p=users[who],mine=!who,shared=p.tags.filter(t=>me.tags.includes(t));
 const common=shared.length?'공통 취향 '+shared.length+'개':overlap(who).length?'날짜가 겹쳐요':'';
 const face=mine?btn(avatar(p,56),'profile','','','내 프로필 보기'):btn(avatar(p,56),'stone','','','돌멩이 보기'),
  title='<div class="grow"><div class="line"><h2>'+esc(p.name)+'의 섬</h2></div><div class="small">'+p.age+'세 · 서울 '+p.area+'</div></div>';
 let profile='<section class="panel'+(mine?'':' theirs')+'" data-do="profile"><div class="row">'+face+title+'</div><p>'+esc(p.bio)+'</p>'+(mine||!common?tags(p.tags.slice(0,3)):'<span class="chip commonBadge">'+common+'</span>')+'</section>';
 let tools=mine?[['star','즐겨찾기','favorites'],['deco','섬 편집','edit']]:[],kept=state.bag.includes(who);
 let side='<div class="tools">'+tools.map(([artName,t,c])=>btn(art[artName]+t,c,'tool')).join('')+'</div>';
 // The way back is always at the top left. The bottom is only for what can be done here.
 let lower=mine?'<div class="homeDock">'+btn('나들이 가기','go:feed','secondary','Compass')+btn('항해 떠나기','voyage','primary','Sailboat')+'</div>':'<div class="homeDock visitFoot">'+(from==='sail'?btn('다른 섬으로','next','secondary','Sailboat'):'')+(from==='room'?'':canThrow(who)?btn('물수제비 던지기','throw','primary','Heart'):'<button type="button" class="primary thrownAlready" disabled>'+icon(whyNot(who)==='이미 던졌어요'?'Check':'MessageCircle')+whyNot(who)+'</button>')+'</div>';
 let controls='<div class="dock"><div class="glass">'+ib('Minus','cam:out','축소','')+'<i></i>'+ib('Plus','cam:in','확대','')+'</div>'+ib('LocateFixed','cam:reset','시점 초기화','round')+'</div><div class="dockright row">'+ib('CircleHelp','guide','조작 안내','round help')+ib(wide?'Minimize':'Maximize','wide',wide?'메뉴 표시':'섬 크게 보기','round')+'</div>';
 $('#sea').classList.toggle('editing',!!editor&&!editor.preview);document.body.classList.toggle('previewing',!!editor?.preview);
 $('#hud').innerHTML=editor?.preview?previewUI():editor?editorUI():wide?controls:profile+side+controls+lower+(mine?'':'<button type="button" class="keep'+(kept?' kept':'')+'" data-do="bookmark" aria-pressed="'+kept+'">'+'<span class="starMark">'+icon('Star',22)+icon('Star',22)+'</span>즐겨찾기'+'</button>');
 $('#pins').hidden=wide;
}
function point(key,value){
 if(tour)return;
 if(key==='water'){let el=document.createElement('b');el.className='rip';el.style.cssText='left:'+value[0]+'px;top:'+value[1]+'px';$('#shine').append(el);setTimeout(()=>el.remove(),900);return}
 // The preview answers exactly as it would for a visitor.
 if(editor?.preview){const show={me:()=>sheet(esc(me.name)+'의 섬',aboutPerson(me,true)),daily:()=>dispatch('daily'),song:()=>dispatch('song')}[key];return show?.()}
 if(editor)return editPoint(key,value);
 let act={me:'stone',home:who?'profile':'edit',chest:'rewards',daily:'daily',mail:who?'profile':'mail',song:'song',sail:who?'profile':'wheel',wheel:'wheel',gift:'basket'}[key];dispatch(act)
}
function init(){
 // Earlier, one quiet exit closed a one-to-one outing for good. Count it as the first of three instead.
 if(!state.pulls){
  state.pulls={};const left=state.chats.filter(c=>c.left&&c.trip).map(c=>c.trip.id);
  for(const o of catalog())if(state.withdraw.includes(o.id)&&canReturn(o)&&!left.includes(o.id)){state.pulls[o.id]=1;state.withdraw=state.withdraw.filter(id=>id!==o.id)}
  save()
 }
 // Three applications used up before the rule was tightened close the outing now.
 for(const o of catalog())if(pulls(o)>=PULLS&&!state.joined[o.id]&&!state.withdraw.includes(o.id))state.withdraw.push(o.id);
 // Two that everyone starts with: people waiting on the sample outing, and a hello.
 if(!state.news.some(n=>n.kind==='hello')){
  if(!state.inboxSeen?.includes(sampleTrip.id))state.news.push({kind:'apply',trip:sampleTrip.id,at:Date.now()-3600000,seen:false});
  state.news.push({kind:'hello',at:Date.now()-86400000,seen:true});save()
 }
 // Once per edition, fill the basket back up to three sample stones, so there is always something to try.
 if(state.stoneEdition!==1){
  state.stoneEdition=1;
  const taken=id=>state.blocked.includes(id)||state.received.some(r=>r.pid===id)||state.throws.some(t=>t.pid===id)||state.chats.some(c=>c.pid===id);
  for(const [pid,skips] of [[4,7],[5,5],[2,6],[3,4],[1,6],[7,5],[8,8],[9,4]]){
   if(waitingStones().length>=3)break;
   if(taken(pid))continue;
   const at=Date.now()-waitingStones().length*60000;
   state.received.unshift({pid,skips,at});state.news.unshift({kind:'gift',pid,at,seen:false})
  }
  save()
 }
 applyBrand();
 applySky(true);setInterval(applySky,60000);
 Island.init($('#canvas'),$('#pins'),point);go('island');Route.start()
}
document.addEventListener('click',e=>{let el=e.target.closest('[data-do]');
 const chip=e.target.closest('.chipSet button');if(chip){for(const x of chip.parentElement.children)x.setAttribute('aria-checked',String(x===chip));return}
 if(el?.dataset.taste)toggleTaste(el);else if(el)dispatch(el.dataset.do);else if(e.target===$('#shade'))close()});
// iOS Safari applies :active only when a touch listener exists.
// Pressed looks are set by hand. Safari can leave :active on when a sheet opens during the tap, which kept pins grey.
let pressing=null;
const unpress=()=>{pressing?.classList.remove('pressed');pressing=null};
document.addEventListener('pointerdown',e=>{unpress();pressing=e.target.closest?.('button');pressing?.classList.add('pressed')},{passive:true,capture:true});
for(const t of ['pointerup','pointercancel','dragstart'])document.addEventListener(t,unpress,{passive:true,capture:true});
window.addEventListener('blur',unpress);
// Safari still pinches the page unless its gesture is refused. The island handles its own zoom.
for(const name of ['gesturestart','gesturechange'])document.addEventListener(name,e=>e.preventDefault(),{passive:false});
document.addEventListener('dblclick',e=>{if(!e.target.closest('input,textarea'))e.preventDefault()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(unzoom())return;if(!$('#shade').hidden)close();else if(editor?.preview)preview(false);else if(editor)quitEdit('island');else{wide=false;hud()}}});

let stoneDraft,photoDraft,lastPerson=0;
const sameLook=(a,b)=>a.hat===b.hat&&['shape','rock'].every(k=>(a[k]||0)===(b[k]||0))&&!!a.glasses===!!b.glasses;
// Pebble shapes and kinds of stone a member can choose, as [name, index].
const shapes=[['납작한 돌',0],['동그란 돌',7],['통통한 돌',3],['길쭉한 돌',1],['네모난 돌',8],['기울어진 돌',2]],stones=['돌멩이','현무암','화강암','대리석','사암','장미석영','옥','자수정','청금석'],lookTabs=[['shape','모양'],['rock','돌 종류'],['wear','소품']];
let lookTab='shape';
// Decorating works on a copy until it is saved. Every step can be undone and redone.
const snap=()=>structuredClone({items:editor.items,roof:editor.roof,look:editor.look});
function begin(wear=false){close();tab='island';editor={items:structuredClone(state.items),roof:state.roof,look:{...me.look},idx:-1,wear,past:[],future:[]};visit(0,'',true)}
function undoPoint(before=snap()){editor.past.push(before);if(editor.past.length>60)editor.past.shift();editor.future=[]}
function timeTravel(from,to){if(!editor[from].length)return;editor[to].push(snap());Object.assign(editor,editor[from].pop(),{idx:-1});refreshEd()}
// What a visitor sees: the card, the photo and song pins, and none of my own controls.
function previewUI(){
 return '<div class="previewTop"><span role="status">'+icon('Eye',18)+'놀러 온 사람에게 이렇게 보여요</span></div><section class="panel" data-do="previewMe"><div class="row">'+avatar(wearing(),56)+'<div class="grow"><h2>'+esc(me.name)+'의 섬</h2><div class="small">'+me.age+'세 · 서울 '+me.area+'</div></div></div><p>'+esc(me.bio)+'</p></section><div class="previewDock">'+btn('편집으로 돌아가기','previewEnd','primary','Undo2')+'</div>'
}
function preview(on){editor.preview=on;editor.idx=-1;close();visit(0,'',on)}
// The photo and the song each have a small sheet of their own.
const dayPics=['전시','러닝','빵집','음악','산책','공방'];
let shot=null,crop=null;
const own=v=>typeof v==='string';
function editDaily(fresh=true){
 if(fresh)shot={pic:me.photo,mine:own(me.photo)?me.photo:'',story:me.story};
 const tile=(v,i,t)=>'<button type="button" role="radio" aria-checked="'+(v===shot.pic)+'" data-do="pickDay:'+i+'">'+photo(v)+'<span>'+t+'</span></button>';
 sheet('일상 사진','<div class="picGrid" role="radiogroup" aria-label="사진 고르기"><label class="addPic"><input type="file" accept="image/*" id="dayFile"><i>'+icon('Plus',26)+'</i><span>'+(shot.mine?'다시 올리기':'직접 올리기')+'</span></label>'+(shot.mine?tile(shot.mine,-1,'내 사진'):'')+dayPics.map((t,i)=>tile(i,i,t)).join('')+'</div>'+field('사진에 담긴 이야기','story',shot.story,78)+btn('저장하기','saveDaily'));
 $('#story').placeholder='어떤 순간인가요?'
}
// Any photo, whatever its shape, is moved and zoomed inside a square. It is redrawn small, so nothing but the picture is kept.
function cropDay(file){
 if(!file)return;
 shot.story=val('story');
 const img=new Image(),url=URL.createObjectURL(file);
 img.onerror=()=>{URL.revokeObjectURL(url);toast('이 사진은 열 수 없어요. 다른 사진을 골라 주세요.')};
 img.onload=()=>{
  if(crop?.url)URL.revokeObjectURL(crop.url);
  crop={img,url,w:img.naturalWidth,h:img.naturalHeight,zoom:1,x:.5,y:.5};
  sheet('사진 맞추기','<div class="cropBox" tabindex="0" aria-label="사진 위치. 화살표 키로도 움직일 수 있어요."></div><div class="cropZoom">'+icon('Minus',18)+'<input type="range" id="cropZoom" min="1" max="4" step="0.01" value="1" aria-label="사진 크기">'+icon('Plus',18)+'</div><p class="small center">사진을 끌어서 자리를 맞추고, 두 손가락으로 키워 보세요.</p>'+btn('이 사진으로 할게요','cropDone')+btn('다른 사진 고르기','cropBack','quiet'),()=>editDaily(false));
  const box=$('.cropBox'),held=new Map();img.alt='';img.draggable=false;box.prepend(img);drawCrop();
  box.onpointerdown=e=>{e.preventDefault();box.setPointerCapture(e.pointerId);held.set(e.pointerId,[e.clientX,e.clientY])};
  box.onpointermove=e=>{
   if(!held.has(e.pointerId))return;
   const mid=()=>{const p=[...held.values()].slice(0,2);return [p.reduce((s,a)=>s+a[0],0)/p.length,p.reduce((s,a)=>s+a[1],0)/p.length,p[1]?Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]):0]};
   const a=mid();held.set(e.pointerId,[e.clientX,e.clientY]);const b=mid();
   if(a[2]&&b[2])zoomCrop(crop.zoom*b[2]/a[2],b[0],b[1]);
   moveCrop(b[0]-a[0],b[1]-a[1])
  };
  box.onpointerup=box.onpointercancel=e=>held.delete(e.pointerId);
  box.addEventListener('wheel',e=>{e.preventDefault();zoomCrop(crop.zoom*Math.exp(-e.deltaY*.002),e.clientX,e.clientY)},{passive:false});
  box.onkeydown=e=>{const d={ArrowLeft:[12,0],ArrowRight:[-12,0],ArrowUp:[0,12],ArrowDown:[0,-12]}[e.key];if(d){e.preventDefault();moveCrop(...d)}};
  $('#cropZoom').oninput=e=>zoomCrop(Number(e.target.value))
 };
 img.src=url
}
// x and y are the point of the photo at the middle of the square, from 0 to 1.
const cropSide=()=>Math.min(crop.w,crop.h)/crop.zoom;
function drawCrop(){
 const box=$('.cropBox');if(!box)return;
 const side=cropSide(),px=side/crop.w/2,py=side/crop.h/2,k=box.clientWidth/side;
 crop.x=Math.max(px,Math.min(1-px,crop.x));crop.y=Math.max(py,Math.min(1-py,crop.y));
 crop.img.style.cssText='width:'+crop.w*k+'px;height:'+crop.h*k+'px;transform:translate('+(box.clientWidth/2-crop.x*crop.w*k)+'px,'+(box.clientWidth/2-crop.y*crop.h*k)+'px)';
 $('#cropZoom').value=crop.zoom
}
function moveCrop(dx,dy){const k=$('.cropBox').clientWidth/cropSide();crop.x-=dx/k/crop.w;crop.y-=dy/k/crop.h;drawCrop()}
function zoomCrop(z,cx,cy){
 // Grow around the fingers, so what is between them stays put.
 const r=$('.cropBox').getBoundingClientRect(),dx=cx==null?0:cx-r.left-r.width/2,dy=cy==null?0:cy-r.top-r.height/2,old=cropSide()/r.width;
 crop.zoom=Math.max(1,Math.min(4,z));const d=old-cropSide()/r.width;
 crop.x+=dx*d/crop.w;crop.y+=dy*d/crop.h;drawCrop()
}
function cropDone(){
 const side=cropSide(),size=Math.min(900,Math.round(side)),c=document.createElement('canvas');c.width=c.height=size;
 const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,size,size);x.imageSmoothingQuality='high';
 x.drawImage(crop.img,crop.x*crop.w-side/2,crop.y*crop.h-side/2,side,side,0,0,size,size);
 // A new photo starts a new story.
 if(shot.story===me.story)shot.story='';
 shot.pic=shot.mine=c.toDataURL('image/jpeg',.84);URL.revokeObjectURL(crop.url);crop=null;editDaily(false)
}
document.addEventListener('change',e=>{if(e.target.id==='dayFile'){cropDay(e.target.files[0]);e.target.value=''}});
function editSong(){sheet('요즘 빠진 것',field('노래, 책, 취미 무엇이든 좋아요','obs',me.obs)+btn('저장하기','saveSong'))}
function editorUI(){
 const e=editor,sel=e.items[e.idx],tabs=[['섬 소품',0],['돌멩이',1]].map(([t,v])=>'<button type="button" data-do="edTab:'+v+'" aria-pressed="'+(e.wear===!!v)+'">'+t+'</button>').join('');
 const step=(cmd,t,list)=>'<button type="button" class="icon '+cmd+'" data-do="'+cmd+'" aria-label="'+t+'" '+(list.length?'':'disabled')+'>'+icon('Undo2')+'</button>';
 const actions=e.wear?lookNav():
  '<span class="instruction">끌어서 섬에 놓아요</span>'+btn('추천 배치','arrange','chipBtn')+btn('비우기','clearAll','chipBtn')+btn('지붕 색','roof','chipBtn');
 const list=e.wear?lookList(e.look):kinds.map((n,k)=>k===LAMP&&!state.prizes.includes(k)?'':'<button type="button" class="item" data-kind="'+k+'" data-do="item:'+k+'" aria-label="'+n+' 놓기">'+propArt(k)+n+'</button>').join('');
 return '<div class="editTop">'+btn(avatar(wearing(),36)+'<b class="cut">'+esc(me.name)+'의 섬</b>'+icon('Pencil',18),'editProfile','editName','','닉네임과 소개 고치기')+btn('미리 보기','preview','previewBtn','Eye')+'</div><section class="tray"><div class="editbar">'+(e.wear?'':ib('LocateFixed','cam:reset','시점 초기화','round'))+btn('취소','quit','quiet')+btn('저장','saveEd','primary','Check')+'</div><div class="row edHead"><div class="edTabs">'+tabs+'</div>'+step('undo','이전으로',e.past)+step('redo','다시 하기',e.future)+'</div><div class="row edTools">'+actions+'</div><div class="rail">'+list+'</div></section><div class="bin" hidden aria-hidden="true">'+icon('Trash2',26)+'</div>'+(sel?'<div class="propTools">'+ib('RotateCw','turn',kinds[sel[0]]+' 돌리기','')+ib('Trash2','remove',kinds[sel[0]]+' 치우기','')+'</div>':'')
}
const worn=(l,h)=>h===GLASSES?!!l.glasses:h<0?l.hat<0&&!l.glasses:l.hat===h,
wearList=l=>wearOrder.map(h=>'<button type="button" class="item" data-do="wear:'+h+'" aria-pressed="'+worn(l,h)+'">'+wearArt(h)+(h<0?'벗기':hatNames[h])+'</button>').join('');
// One of the three pages: shape, stone or wearables. Shape and stone previews show the pebble as it is now.
const lookList=l=>lookTab==='wear'?wearList(l):(lookTab==='shape'?shapes:stones.map((t,i)=>[t,i])).map(([t,n])=>'<button type="button" class="item" data-do="'+lookTab+':'+n+'" aria-pressed="'+((l[lookTab]??0)===n)+'"><span class="lookPic">'+flatPebble(0,{...l,hat:-1,glasses:false,[lookTab]:n})+'</span>'+t+'</button>').join(''),
lookNav=()=>'<div class="lookNav">'+lookTabs.map(([k,t])=>'<button type="button" class="chipBtn" data-do="lookTab:'+k+'" aria-pressed="'+(k===lookTab)+'">'+t+'</button>').join('')+'</div>';
function changeLook(l,h){if(h<0){l.hat=-1;l.glasses=false}else if(h===GLASSES)l.glasses=!l.glasses;else l.hat=l.hat===h?-1:h}
function refreshEd(mesh=true){
 const x=$('.rail')?.scrollLeft||0;
 if(mesh)Island.rebuild(scenery(),wearing(),editor);
 hud();$('.rail').scrollLeft=x;followProp()
}
// Keep the rotate and trash buttons beside the chosen prop while the island turns.
function followProp(){
 const el=$('.propTools');if(!el||!editor)return;
 const at=Island.topOf(editor.idx),sea=$('#sea');
 if(at){el.style.left=Math.max(58,Math.min(sea.clientWidth-58,at[0]))+'px';el.style.top=Math.max(126,at[1])+'px'}
 requestAnimationFrame(followProp)
}
const openSpots=[[-2,.49],[1.25,1.466],[2.876,1.817],[1.945,-.21],[-.94,1.95],[.41,-.013],[-3.155,1.551],[2.466,1.074],[1.163,2.608],[-2.053,1.612],[-2.96,-.978]];
function addProp(k){
 if(editor.items.length>=24)return toast('먼저 소품 하나를 치워 주세요.');
 const room=([x,z])=>Math.min(9,...editor.items.map(o=>Math.hypot(o[1]-x,o[2]-z)));
 const at=[...openSpots].sort((a,b)=>room(b)-room(a)).map(p=>Island.spot(k,0,0,-1,p)).find(Boolean);
 if(!at)return toast('소품을 놓을 자리를 조금 비워 주세요.');
 undoPoint();editor.idx=editor.items.push([k,...at,0])-1;refreshEd()
}
const overBin=v=>{const r=$('.bin').getBoundingClientRect();return Math.hypot(v.x-r.left-r.width/2,v.y-r.top-r.height/2)<50};
// Taps and drags that the island reports while decorating.
function editPoint(key,v){
 if(key==='daily')return editDaily();
 if(key==='song')return editSong();
 if(key==='stone'){editor.wear=!editor.wear;editor.idx=-1;return refreshEd()}
 if(key==='select'){if(editor.wear)return;const next=editor.idx===v?-1:v;if(next!==editor.idx){editor.idx=next;refreshEd()}return}
 const bin=$('.bin');
 if(key==='lift'){bin.hidden=false;$('#pins').hidden=true;$('.propTools')?.remove();return}
 if(key==='hover'){const on=overBin(v);bin.classList.toggle('on',on);return on}
 if(key==='drop'){
  const gone=v&&overBin(v);bin.hidden=true;editor.idx=-1;
  if(gone){undoPoint();editor.items.splice(v.id,1)}
  else if(v?.spot){undoPoint();editor.items[v.id].splice(1,2,...v.spot);editor.idx=v.id}
  else if(v)toast('원래 자리에 돌려놨어요.');
  refreshEd()
 }
}
// Pull a prop out of the tray onto the lawn. A sideways swipe still scrolls the list.
let pull=null,pulledAt=0;
document.addEventListener('pointerdown',e=>{
 const el=e.target.closest?.('.rail [data-kind]');
 if(el&&editor&&!e.button&&!pull)pull={el,k:Number(el.dataset.kind),pid:e.pointerId,x:e.clientX,y:e.clientY}
});
document.addEventListener('pointermove',e=>{
 const d=pull;if(!d||e.pointerId!==d.pid||!editor)return;
 const x=e.clientX,y=e.clientY;
 if(!d.ghost){
  if(Math.hypot(x-d.x,y-d.y)<7)return;
  if(e.pointerType!=='mouse'&&Math.abs(x-d.x)>Math.abs(y-d.y))return;
  if(editor.items.length>=24){pull=null;return toast('먼저 소품 하나를 치워 주세요.')}
  d.el.setPointerCapture?.(d.pid);d.before=snap();editor.idx=-1;
  d.ghost=document.createElement('div');d.ghost.className='propGhost';d.ghost.innerHTML=propArt(d.k);document.body.append(d.ghost)
 }
 const top=$('.tray').getBoundingClientRect().top;
 d.at=y<top?Island.spot(d.k,x,y,d.placed?editor.items.length-1:-1):null;
 if(!!d.at!==!!d.placed){
  if(d.at)editor.items.push([d.k,...d.at,0]);else editor.items.pop();
  d.placed=!!d.at;Island.rebuild(scenery(),wearing(),editor)
 }
 if(d.at)Island.shift(editor.items.length-1,...d.at,.113);
 d.ghost.hidden=d.placed;d.ghost.style.left=x+'px';d.ghost.style.top=y+'px'
});
function endPull(e){
 const d=pull;if(!d||e.pointerId!==d.pid)return;pull=null;
 if(!d.ghost)return;
 d.ghost.remove();pulledAt=performance.now();if(!editor)return;
 if(d.placed)editor.items.pop();
 if(d.placed&&e.type==='pointerup'){undoPoint(d.before);editor.idx=editor.items.push([d.k,...d.at,0])-1}
 refreshEd()
}
document.addEventListener('pointerup',endPull);document.addEventListener('pointercancel',endPull);
const untouched=()=>JSON.stringify([editor.items,editor.roof,editor.look])===JSON.stringify([state.items,state.roof,me.look]);
function quitEdit(dest='island'){if(untouched()){editor=null;return go(dest)}sheet('꾸미기를 마칠까요?', '<p>저장하지 않은 변경 사항은 사라져요.</p>'+btn('저장하고 이동','saveEd:'+dest)+btn('저장하지 않고 나가기','discard:'+dest,'quiet'))}
const roofs=['#ee5c3d','#ffab22','#22a08c','#3593db','#9471d6','#de7498'];
function swatches(list,cmd,current){return '<div class="tags">'+list.map((c,i)=>btn('<i style="background:'+c+'"></i>',cmd+':'+i,'pick '+(c===current?'on':''),'',['첫 번째 색','두 번째 색','세 번째 색','네 번째 색','다섯 번째 색','여섯 번째 색'][i])).join('')+'</div>'}
// The angle stays while trying things on, so the back can be dressed too.
let dressView={angle:0,tilt:.241};
function dress(){
 const x=$('.wearGrid')?.scrollTop||0;
 sheet('내 돌멩이 꾸미기','<div class="dressUp"><canvas width="640" height="640" tabindex="0" aria-label="내 돌멩이. 좌우로 밀어서 돌려 보세요."></canvas><span class="turnHint">'+icon('RotateCw',14)+'밀어서 돌려 보세요</span></div>'+lookNav()+'<div class="wearGrid">'+lookList(stoneDraft.look)+'</div>'+btn('이 모습으로 저장','saveStone'));
 $('.wearGrid').scrollTop=x;Island.turntable($('.dressUp canvas'),stoneDraft,dressView);if(dressView.known)$('.turnHint').remove();$('.dressUp canvas').addEventListener('pointerdown',()=>{dressView.known=true;$('.turnHint')?.remove()},{once:true})
}
const label=(t,s)=>'<label>'+t+s+'</label>',field=(t,id,v,n=34)=>label(t,'<textarea id="'+id+'" class="grows" rows="1" maxlength="'+n+'">'+esc(v)+'</textarea>'),val=id=>$('#'+id).value.trim(),sel=(t,id,options,v)=>label(t,'<select id="'+id+'">'+options.map(a=>'<option '+(a===v?'selected':'')+'>'+esc(a)+'</option>').join('')+'</select>');
// Every free text field starts as one line and grows with the words, so nothing written is ever hidden. Enter does not break the line.
const growField=el=>{el.style.height='auto';el.style.height=el.scrollHeight+el.offsetHeight-el.clientHeight+'px'};
document.addEventListener('input',e=>{
 const el=e.target;if(!el.matches?.('.grows'))return;
 if(!e.isComposing&&/\n/.test(el.value))el.value=el.value.replace(/\s*\n\s*/g,' ');
 growField(el)
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.matches?.('.grows'))e.preventDefault()});
// Nicknames: free to choose, one of a kind, and nothing that gives away a contact or poses as staff.
const nickRule='한글, 영어, 숫자 2~6자 · 중복 불가';
function nickProblem(name){
 if(name===me.name)return '';
 if(!/^[가-힣a-z0-9]*$/i.test(name))return '한글, 영어, 숫자만 쓸 수 있어요. 띄어쓰기는 빼 주세요.';
 if(name.length<2||name.length>6)return '2~6자로 지어 주세요.';
 if(/^\d+$/.test(name))return '글자를 하나 이상 넣어 주세요.';
 if(/\d{4}|카톡|카카오톡|인스타|텔레그램|kakao|insta|telegram/i.test(name))return '연락처나 SNS 계정은 넣을 수 없어요.';
 if(/운영자|운영팀|관리자|고객센터|admin/i.test(name))return '운영자로 보일 수 있는 이름은 쓸 수 없어요.';
 if(/씨발|시발|씨팔|병신|새끼|좆|존나|지랄|섹스|창녀|fuck|sex/i.test(name))return '다른 사람이 불편할 수 있는 말이 있어요.';
 if(users.some(p=>p.id&&p.name.toLowerCase()===name.toLowerCase()))return '이미 누가 쓰고 있어요. 조금만 바꿔 볼까요?';
 return ''
}
const readNick=()=>val('nickname').normalize('NFC');
function showNick(){
 const name=readNick(),bad=nickProblem(name),el=$('#nickNote');
 el.textContent=!name||name===me.name?nickRule:bad||'쓸 수 있는 닉네임이에요.';
 el.className='nickNote'+(!name||name===me.name?'':bad?' bad':' good');
 $('#nickname').setAttribute('aria-invalid',String(!!(name&&bad)))
}
function suggestNick(){
 const one=a=>a[Math.random()*a.length|0],now=readNick();let name;
 do name=one(['새벽','느긋한','말랑한','바삭한','이끼낀','졸린','폭신한','노을빛','파도타는','비오는날','반짝이는','통통튀는'])+one(['돌멩이','고등어','모카빵','수달','귤껍질','구름','갈매기','산책왕','호떡','선인장','소라게','감자']);
 while(name===now||nickProblem(name));
 $('#nickname').value=name;showNick()
}
// Extra letters are dropped, but never in the middle of composing one.
const trimNick=e=>{
 const el=e.target;if(el.id!=='nickname')return;
 if(!e.isComposing){const v=el.value.normalize('NFC');if(v.length>6)el.value=v.slice(0,6)}
 showNick()
};
document.addEventListener('input',trimNick);document.addEventListener('compositionend',trimNick);
// Tastes are picked, not typed, so they always match the outings and other stones. Ones typed in earlier stay on the list.
const TASTES=5;
function tastePicker(){
 // Laid out under the same names as the shelves in the outings. Food and drink share a row, being one word each.
 const names=Object.keys(catOf),rows=cats.filter(c=>c[0]!=='drink').map(([k,t])=>k==='food'?['맛집·술',names.filter(n=>['food','drink'].includes(catOf[n]))]:[t,names.filter(n=>catOf[n]===k)]),old=me.tags.filter(t=>!catOf[t]);
 if(old.length)rows.push(['직접 적은 것',old]);
 return '<div class="tastePick"><div class="spread"><b id="tasteTitle">좋아하는 것</b><small id="tasteCount">'+me.tags.length+'/'+TASTES+'</small></div>'+rows.map(([name,list])=>'<div class="tasteRow" role="group" aria-label="'+name+'"><span>'+name+'</span><div class="tags">'+list.map(t=>'<button type="button" class="filter" data-do="taste" data-taste="'+esc(t)+'" aria-pressed="'+me.tags.includes(t)+'">'+icon(tasteIcons[t]||'Heart',16)+esc(t)+'</button>').join('')+'</div></div>').join('')+'</div>'
}
const pickedTastes=()=>[...all('.tastePick [aria-pressed=true]')].map(e=>e.dataset.taste);
function toggleTaste(el){
 const on=el.getAttribute('aria-pressed')!=='true';
 if(on&&pickedTastes().length>=TASTES)return toast(TASTES+'개까지 고를 수 있어요.');
 el.setAttribute('aria-pressed',String(on));$('#tasteCount').textContent=pickedTastes().length+'/'+TASTES
}
function editProfile(){
 sheet('내 프로필 수정','<div class="nick"><div class="nickRow">'+label('닉네임','<input id="nickname" maxlength="12" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="nickNote" value="'+esc(me.name)+'">')+btn('추천','nickIdea','secondary','Dices')+'</div><p id="nickNote" class="nickNote" role="status">'+nickRule+'</p></div>'+field('한 줄 소개','intro',me.bio,46)+tastePicker()+sel('여유 시간','free',Object.keys(frees),freeOf())+btn('저장하기','saveProfile'))
}
// Everything about someone on one page: their face where it may be shown, then who they are, their day and their song.
// Two ways to say something in passing. A note is a rule worth knowing before going on, so it gets the box.
// An aside is only good to know, and stays plain text.
const note=(i,t,more='')=>'<div class="note">'+icon(i,18)+'<p><b>'+t+'</b>'+more+'</p></div>',aside=t=>'<p class="aside">'+t+'</p>';
const outingLine=o=>btn(photo(o.pic,'mini')+'<span class="grow">'+esc(o.title)+'<small>'+(o.official?esc(o.area)+' · '+interested(o).length+'명이 이 데이트에 관심 있어요':(o.team?'2:2':'1:1')+' 나들이 · '+tripTime(o))+'</small></span>'+icon('ChevronRight',18),'theirTrip:'+o.id,'wide option');
function aboutPerson(p,face,outings=false){
 const common=p.tags.filter(t=>me.tags.includes(t)),open=outings?catalog().filter(o=>!talking(o)&&!state.withdraw.includes(o.id)):[],
  posted=open.filter(o=>!o.official&&!o.mine&&o.host===p.id),wants=open.filter(o=>o.official&&interested(o).includes(p.id)).slice(0,2);
 return '<div class="about">'+(face?portrait(p,true):'<div class="aboutStone">'+avatar(p,96)+'</div>')+
  '<div class="center"><h2>'+nameAge(p)+'</h2><small>서울 '+esc(p.area)+'</small><p class="quote said">“'+esc(p.bio)+'”</p>'+tags(p.tags)+'</div>'+
  // What this person is asking for comes right after who they are.
  (posted.length?'<section><h3>'+esc(p.name)+'님이 올린 나들이</h3>'+posted.map(outingLine).join('')+'</section>':'')+
  '<section><h3>요즘 일상</h3>'+photo(p.photo)+'<p>'+esc(p.story)+'</p></section>'+
  (p===me?'':'<section><h3>우리의 공통점</h3>'+(common.length||overlap(p.id).length?'<div class="tags sameTags">'+common.map(tasteChip).join('')+(overlap(p.id).length?'<span class="chip">'+icon('CalendarCheck',15)+'겹치는 날도 있어요</span>':'')+'</div>':aside('서로 다른 취향을 발견해 보세요.'))+'</section>')+
  '<section><h3>요즘 빠진 것</h3><div class="aboutSong">'+icon('Music2',20)+'<span>'+esc(p.obs)+'</span></div></section>'+
  (wants.length?'<section><h3>가고 싶어 하는 곳</h3>'+wants.map(outingLine).join('')+'</section>':'')+'</div>'
}
// Without a voyage of my own, a favourite's face stays turned away. Everywhere else the card and the pebble open the same profile.
const faceHidden=()=>['sail','favorites'].includes(from)&&!state.sail;
function profile(){
 if(who){
  if(!faceHidden())return turnStone();
  const p=users[who];
  return sheet(esc(p.name)+'의 섬',aboutPerson(p,false,true)+btn(state.bag.includes(who)?'즐겨찾기에서 빼기':'즐겨찾기에 추가','bookmark','secondary','Star'))
 }
 const p=me,wants=trips.filter(o=>o.official&&(state.joined[o.id]||state.liked.includes(o.id))&&!state.withdraw.includes(o.id));
 sheet(esc(p.name)+'의 섬',row(avatar(p,68),'<div><h3>'+esc(p.name)+' · '+p.age+'세</h3><small>서울 '+p.area+'</small></div>')+'<p class="quote">“'+esc(p.bio)+'”</p>'+tags(p.tags)+'<div>'+opt('Camera','요즘 일상','사진으로 만나는 하루','daily')+opt('Music2','요즘 빠진 것',esc(p.obs),'song')+'</div><section class="mineList"><h3>내가 올린 나들이</h3>'+ownTrips().map(outingLine).join('')+'</section><section class="mineList"><h3>가고 싶어 하는 곳</h3>'+(wants.map(outingLine).join('')||aside('나들이에서 마음에 드는 곳을 찜하면 여기에 모여요.')+btn('인기 있는 데이트 보기','myWishes','softBtn'))+'</section>'+btn('프로필 수정','editProfile','secondary','Pencil'))
}
function rewards(){
 readNews('box');
 sheet('보물상자','<div class="center stack"><div class="medal">'+art.box+'</div><h2>'+(state.boxes?'열 수 있는 상자 '+state.boxes+'개':'다음 보물을 찾아볼까요?')+'</h2><p class="small">함께 나들이를 다녀온 뒤 서로 만남을 인증하면<br>보물상자를 하나씩 받아요.</p></div>'+(state.boxes?btn('상자 열어보기','openBox'):btn('나들이 둘러보기','go:feed'))+'<div class="surface stack"><b>내 보물 · '+state.coins+' 코인</b>'+state.prizes.map(k=>row(propArt(k),kinds[k])).join('')+'</div>')
}
function openBox(){
 if(!state.boxes)return;state.boxes--;let reward=state.prizes.includes(LAMP)?Math.floor(Math.random()*LAMP):LAMP;
 if(!state.prizes.includes(reward))state.prizes.push(reward);state.coins+=30;save();header();if(!$('#sea').hidden)hud();
 Sound.play('treasure');
 sheet('보물을 발견했어요','<div class="center stack"><div class="medal">'+propArt(reward)+'</div><h2>'+kinds[reward]+' · 30 코인</h2><p>섬에 놓아 볼까요?</p></div>'+btn('섬에 꾸미기','prize:'+reward)+btn('나중에 할게요','close','quiet'))
}
function seekPicker(){
 const faces={women:[9],men:[2],all:[7,1]};
 return '<section class="seek"><b>만나고 싶은 상대</b><div class="seekChoices" role="group" aria-label="만나고 싶은 상대">'+Object.entries(seeks).map(([k,t])=>'<button type="button" data-do="seek:'+k+'" aria-pressed="'+(state.seek===k)+'"><span class="seekArt">'+faces[k].map(id=>flatPebble(id,users[id].look)).join('')+'</span>'+t+'</button>').join('')+'</div></section>'
}
// The voyage starts only after a choice is made.
function readySeek(){const go=$('#sheet [data-do=startSail]');if(go)go.disabled=!Object.hasOwn(seeks,state.seek)}
function chooseSeek(k){
 if(!Object.hasOwn(seeks,k))return;
 state.seek=k;save();readySeek();
 for(const b of all('.seekChoices button'))b.setAttribute('aria-pressed',String(b.dataset.do==='seek:'+k))
}
function sailSettings(){
 sheet('항해 설정',seekPicker()+'<p class="small">다음에 만날 섬부터 바로 적용돼요. 언제든 바꿀 수 있어요.</p>'+opt('Sailboat','항해 끄기','내 섬과 얼굴이 항해에서 사라져요','sailStop')+btn('완료','close'))
}
function askSail(){
 if(!state.sail&&tab==='sail'){tab='island';visit(0,'')}
 if(state.until>Date.now())return sheet('지금은 쉬어가는 중이에요','<p>항해를 끈 뒤 24시간이 지나면 다시 떠날 수 있어요.</p><small>'+new Date(state.until).toLocaleString('ko-KR')+'부터 가능해요.</small>'+btn('나들이 보기','go:feed'));
 sheet('항해를 떠날까요?','<p>다른 섬을 둘러보고, 돌멩이를 눌러 얼굴을 확인해보세요.</p>'+seekPicker()+note('Eye','항해를 켠 사람끼리만 얼굴이 보여요.')+btn('얼굴 공개에 동의하고 떠나기','startSail','primary','Sailboat')+btn('다음에 할게요','close','quiet'));
 readySeek()
}
let routeQueue=[],sailStep=null;
function stopTravel(){
 endSlide?.();endThrow();sailStep=null;
 const fx=$('#voyageFX');fx.hidden=true;fx.innerHTML='';
 $('#sea').classList.remove('sailing')
}
// Pass the island on screen, or null when another page covers it.
// The voyage only leads to new people. Anyone I have thrown to stays out of it, whatever they answered.
const alreadyMet=id=>(state.sent||[]).includes(id)||state.throws.some(t=>t.pid===id)||state.chats.some(c=>c.pid===id)||state.received.some(r=>r.pid===id&&r.back);
function nextIsland(at=who){
 close();
 const ids=members().filter(suits).map(p=>p.id).filter(id=>!state.blocked.includes(id)&&!alreadyMet(id));
 const choices=ids.filter(id=>id!==at);
 // Nowhere left to go, so I am still at home.
 if(!choices.length&&!who){tab='island';header()}
 if(!choices.length)return sheet('다 둘러봤어요',calm(ids.length?'지금은 여기가 마지막 섬이에요.':'새로운 섬이 생기면 여기서 만날 수 있어요.')+(seeking()==='all'?'':btn('다른 상대도 둘러보기','sailOff','primary','Sailboat'))+btn('즐겨찾기 보기','favorites','secondary','Star')+btn('닫기','close','quiet'));
 // Randomize new islands once, then move each visit to the back of the queue.
 routeQueue=routeQueue.filter(id=>ids.includes(id));
 for(const id of ids)if(!routeQueue.includes(id))routeQueue.splice(Math.floor(Math.random()*(routeQueue.length+1)),0,id);
 if(routeQueue[0]===at)routeQueue.push(routeQueue.shift());
 const id=routeQueue.shift();
 routeQueue.push(id);
 tab='sail';wide=false;
 if(at===null||reduceMotion())return land(id);
 stopTravel();endGreet();
 const next=()=>{if(sailStep===next)land(id)};
 if(!Island.startTrip(me,'leave',at===0,k=>{if(sailStep===next)k==='fade'?$('.wipe')?.classList.add('in'):next()}))return land(id);
 sailing(id);sailStep=next;Sound.play('sail',at===0)
}
function sailing(id,wipe=''){
 const fx=$('#voyageFX');$('#sea').classList.add('sailing');
 fx.innerHTML='<div class="destination">'+icon('Sailboat',20)+esc(users[id].name)+'님의 섬으로 가는 중</div><i class="wipe '+wipe+'"></i>';
 fx.hidden=false;fx.onclick=()=>sailStep?.()
}
function land(id){
 visit(id,'sail');
 const end=()=>{if(sailStep!==end)return;Island.settle();stopTravel();greet()};
 if(reduceMotion())return greet();
 if(!Island.startTrip(me,'come',false,k=>k==='done'&&end()))return greet();
 sailing(id,'out');sailStep=end;Sound.play('arrive')
}
// The host pebble hops and invites a tap until its photo is opened.
function greet(){
 const pin=$('#pins .pin.me');if(!pin)return;
 const text='저를 누르면 사진이 보여요';
 pin.innerHTML='<span class="pinSay">'+text+'</span>';
 pin.setAttribute('aria-label',text);
 Island.greet(!reduceMotion())
}
function endGreet(){
 $('.pinSay')?.remove();Island.greet(false)
}

// Throwing: hold to charge, release in the bright band, then wait for the other side to throw back.
let toss=null;
const throwTrip=()=>from==='official'?visitTrip:null;
function thrownTo(id,trip=throwTrip()){return state.throws.find(t=>t.pid===id&&t.trip===(trip?.id??null))}
// Nothing to throw while a stone is on its way or answered with one, or once we are talking. A decline clears the way again.
const connected=id=>state.chats.some(c=>!c.left&&c.pid===id)||state.received.some(r=>r.pid===id&&r.back)&&!state.chats.some(c=>c.pid===id);
// One throw per person on a voyage. After a decline the way opens again only by going back on purpose, from the favourites.
// From an outing's date matches, a throw asks about that outing, so only that outing's own throw or chat closes it.
const canThrow=id=>!thrownTo(id)&&(from==='official'?!state.chats.some(c=>!c.left&&c.pid===id&&c.trip?.id===throwTrip()?.id):!connected(id)&&(from!=='sail'||!alreadyMet(id)));
// Say why there is nothing to throw, rather than leaving the button out.
const whyNot=id=>!thrownTo(id)&&state.chats.some(c=>!c.left&&c.pid===id)?'이미 대화 중이에요':'이미 던졌어요';
function throwStone(){
 const p=users[who],trip=throwTrip(),sent=thrownTo(who);
 if(state.blocked.includes(who)||trip&&state.withdraw.includes(trip.id))return toast('현재 연결할 수 없어요.');
 const open=state.chats.find(c=>!c.left&&c.pid===who&&c.trip?.id===trip?.id);if(open)return room(open.id);
 if(sent)return thrown(sent);
 close();endGreet();
 if(!openToss())return landed(0);
 aimUI(p)
}
function aimUI(p){
 $('#hud').innerHTML='<div class="throwUI"><div class="throwTop"><span class="throwTitle" role="status">'+esc(p.name)+(toss.reply?'님 배까지':'님 섬까지')+' 던져 보세요</span>'+ib('X','throwCancel','그만하기','round')+'</div><div class="throwDock"><div class="gauge" aria-hidden="true"><i></i><b></b></div><button type="button" class="primary throwBtn">'+icon('Waves',21)+'<span>꾹 눌러 힘 모으기</span></button></div></div>';
 const ui=$('.throwUI'),button=$('.throwBtn');
 ui.onpointerdown=e=>{if(e.target.closest('[data-do]')||e.button)return;e.preventDefault();ui.setPointerCapture(e.pointerId);charge()};
 ui.onpointerup=release;ui.onpointercancel=calm;ui.oncontextmenu=e=>e.preventDefault();
 button.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();charge()}};
 button.onkeyup=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();release()}};
 button.onblur=calm;
 ready()
}
// The one on the boat is whoever came over. At home I throw from my own shore.
function openToss(back=false,thrower=me,home=back){
 if(!back)learned('throw');
 Sound.wake();
 if(reduceMotion()||!Island.startThrow(thrower,tossEvent,home))return false;
 toss={mode:'aim',misses:0,power:0,skips:0};$('#sea').classList.add('throwing');$('#hud').innerHTML='';Route.track();return true
}
function endThrow(){
 if(!toss)return;
 if(toss.no)Sound.hush(.6);
 clearTimeout(toss.timer);cancelAnimationFrame(toss.frame);toss=null;
 $('#sea').classList.remove('throwing');all('.skipPop,.heartPop').forEach(el=>el.remove());Island.endThrow();
 if(who)Island.startTrip(me,'stay')
}
// Each miss widens the band, so nobody gets stuck here.
const band=()=>{const m=Math.min(toss.misses,4)*.055;return [.58-m,.82+m/2]};
function ready(){
 const [a,b]=band();toss.mode='aim';toss.power=0;Island.aim();Island.charge(0);
 $('.gauge i').style.cssText='left:'+a*100+'%;width:'+(b-a)*100+'%';$('.gauge b').style.left='0%';
 $('.throwUI').classList.remove('flying')
}
function charge(){
 if(toss?.mode!=='aim')return;
 toss.mode='charge';toss.start=performance.now();$('.throwBtn span').textContent='밝은 곳에서 손을 떼세요';$('.throwBtn').classList.add('held');
 const tick=now=>{
  if(toss?.mode!=='charge')return;
  const t=Math.max(0,now-toss.start)/1150%2;toss.power=t>1?2-t:t;
  const step=Math.floor(toss.power*8);if(step!==toss.step){toss.step=step;Sound.play('charge',step)}
  $('.gauge b').style.left=toss.power*100+'%';Island.charge(toss.power);toss.frame=requestAnimationFrame(tick)
 };
 toss.frame=requestAnimationFrame(tick)
}
function resetButton(){$('.throwBtn').classList.remove('held');$('.throwBtn span').textContent='꾹 눌러 힘 모으기'}
function calm(){if(toss?.mode==='charge'){resetButton();ready()}}
function release(){
 Sound.wake();
 if(toss?.mode!=='charge')return;
 const p=toss.power,[a,b]=band(),off=Math.abs(p-(a+b)/2)/((b-a)/2);
 resetButton();if(p<.06)return ready();
 Sound.play('toss');toss.mode='fly';toss.weak=p<a;$('.throwUI').classList.add('flying');
 if(off<=1){toss.skips=off<.34?7:off<.7?6:5;return Island.launch({skips:toss.skips,back:!!toss.reply})}
 Island.launch({...p<a?{skips:1+Math.round(p/a*2),reach:.18+p/a*.5}:{skips:2,reach:.38},land:false,back:!!toss.reply})
}
function pop(cl,html,p,dx=0){
 const el=document.createElement('span');el.className=cl;el.innerHTML=html;$('#shine').append(el);
 // Stay on the same patch of sea while the camera travels.
 const follow=()=>{if(!el.isConnected)return;const [x,y]=Island.at(p);el.style.left=x+dx+'px';el.style.top=y+'px';requestAnimationFrame(follow)};
 el.style.visibility='hidden';requestAnimationFrame(()=>{el.style.visibility='';follow()});setTimeout(()=>el.remove(),1100)
}
function tossEvent(kind,n,p){
 if(!toss)return;
 if(kind==='plop'){Sound.play('plop');if(toss.no)Sound.play('rain');$('.throwTitle').textContent='돌이 바다에 가라앉았어요';return}
 if(kind==='skip'){Sound.play('skip',n);if(!toss.back)pop('skipPop',n+'',[p[0],.55,p[2]]);navigator.vibrate?.(8);return}
 if(kind==='sink'){
  Sound.play('sink');
  toss.misses++;$('.throwTitle').textContent=toss.weak?'퐁당! 조금 더 힘을 모아 보세요':'퐁당! 힘이 조금 셌어요';
  toss.timer=setTimeout(()=>toss&&ready(),1150);return
 }
 if(!toss.no)Sound.play(toss.back?'reply':'land');
 const at=toss.back||toss.reply?[-2.55,2.6,11.1]:[0,2.1,1.3];
 if(toss.back&&!toss.no)$('.throwTitle').textContent='물수제비가 돌아왔어요!';
 if(!toss.no)for(const [i,dx] of [-34,0,32].entries())setTimeout(()=>toss&&pop('heartPop',icon('Heart',i===1?30:21),at,dx),i*110);
 const {skips,back}=toss;
 toss.timer=setTimeout(()=>back?back():landed(skips),back?toss.no?250:850:1500)
}
function landed(skips){
 if(toss?.reply)return answered(toss.reply);
 const trip=throwTrip();
 // They threw first, so a stone that lands is a match straight away.
 if(!trip&&state.received.some(r=>r.pid===who))return answered(who,true);
 state.sent=[...new Set([...(state.sent||[]),who])];
 state.throws.unshift({pid:who,trip:trip?.id??null,src:from,skips,back:false,at:Date.now()});save();
 endThrow();hud();thrown(state.throws[0])
}
// Sample replies arrive a few seconds after a throw. One sample member lets the stone go.
// A stone I threw waits for as long as it takes. In this prototype the answer only comes when it is asked for on the waiting page.
const replied=t=>!!t.back,declines=t=>t.no??t.pid===2;
function skipTrail(n){
 let x=16,path='M16 34',rings='';const hops=Math.max(3,n||5);let step=(218-x)/((1-.84**hops)/(1-.84)),y=48;
 for(let i=0;i<hops;i++){const s=step*.84**i;path+=(i?'q':'Q')+(i?s/2+' '+-s*.95+' '+s+' 0':(x+s*.6)+' 26 '+(x+s)+' '+y);x+=s;rings+='<ellipse cx="'+x+'" cy="'+(y+2)+'" rx="'+(5+s*.2)+'" ry="'+(2+s*.055)+'"/>'}
 return '<svg class="skipTrail" viewBox="0 0 240 66" fill="none" aria-hidden="true"><g stroke="var(--brand)" stroke-width="2" opacity=".45">'+rings+'</g><path d="'+path+'" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 7"/><path transform="translate('+(x-10)+' '+(y-16)+')" d="M10 16.5C5.2 14.6.8 11 .8 6.4.8 3.2 3 1 5.7 1 7.5 1 9.1 1.9 10 3.4 10.9 1.9 12.5 1 14.3 1 17 1 19.2 3.2 19.2 6.4 19.2 11 14.8 14.6 10 16.5Z" fill="#fc5561" stroke="#fc5561" stroke-width="1.5" stroke-linejoin="round"/></svg>'
}
function thrown(t){
 if(!t)return;
 const p=users[t.pid],trip=t.trip===null?null:findTrip(t.trip);
 if(replied(t))return answer(t);
 sheet(p.name+'님에게 닿았어요','<div class="throwResult"><div class="spread">'+avatar(me,62)+skipTrail(t.skips)+avatar(p,62)+'</div></div><div class="center"><h2>'+(t.skips?t.skips+'번 통통!':'물수제비를 던졌어요')+'</h2><p>'+p.name+'님이 물수제비를 돌려주면 대화가 열려요.</p></div>'+aside('답은 대화함의 ‘활동’에서 볼 수 있어요.')+btn('답이 온 장면 체험하기','answerYes:'+state.throws.indexOf(t),'primary','Waves')+btn('거절된 장면 체험하기','answerNo:'+state.throws.indexOf(t),'quiet'))
}
// Declines look nothing like a match, but still point to the next island.
function letGo(t){
 const name=users[t.pid].name,sail=t.src!=='official'&&state.sail;
 sheet('이번엔 여기까지예요','<div class="rainy"><svg viewBox="0 0 120 74" fill="none" aria-hidden="true"><g class="rainDrops" stroke="#8fb4dc" stroke-width="3.5" stroke-linecap="round"><path d="M38 55v9"/><path d="M60 58v9"/><path d="M82 55v9"/></g><path d="M34 48a16 16 0 0 1-1-32 23 23 0 0 1 43-4 18 18 0 0 1 11 36Z" fill="#cdd6e8"/><path d="M34 48a16 16 0 0 1-13-25c4 12 20 18 38 17 14 0 30-3 41-9a18 18 0 0 1-13 17Z" fill="#b5c1da"/></svg>'+avatar(me,96)+'</div><div class="center"><h2>마음이 닿지 않았어요</h2><p>이번엔 '+name+'님과 인연이 아니었나 봐요.<br>비는 금방 그쳐요. 다른 섬으로 가볼까요?</p></div>'+btn(sail?'다른 섬으로 떠나기':'나들이 둘러보기',sail?'next':'go:feed','primary',sail?'Sailboat':'Compass')+btn('닫기','close','quiet'))
}
// The host throws one back before anything is matched.
function answer(t){
 if(!t)return;
 const viaNews=newsOpening;newsOpening=false;
 readNews('reply',t.pid);
 const trip=t.trip===null?null:findTrip(t.trip);
 if(trip)selection=trip;
 if($('#sea').hidden||who!==t.pid){stepOut(true);tab=t.src==='sail'?'sail':['official','member'].includes(t.src)?'feed':'island';visit(t.pid,t.src)}
 close();endGreet();
 const no=declines(t);let finished=false;
 const done=()=>{
  if(finished)return;finished=true;
  if(no)state.throws=state.throws.filter(x=>x!==t);else t.back=true;
  save();endThrow();hud();
  // The scene plays out first. What it ends on still leads back to the notifications.
  newsOpening=viaNews;
  if(no)letGo(t);else match(t.pid,t.src==='official'?'official':'sail',trip);
  newsOpening=false
 };
 if(!openToss(true))return done();
 toss.mode='fly';toss.back=done;toss.no=no;
 $('#hud').innerHTML='<div class="throwUI flying"><div class="throwTop"><span class="throwTitle" role="status">'+esc(users[t.pid].name)+'님의 답이 오고 있어요</span></div></div>';
 $('.throwUI').onclick=done;
 toss.timer=setTimeout(()=>no?Island.decline():Island.launch({skips:5,back:true,speed:1.45}),260)
}
function face(p){return '<div class="faces center">'+portrait(p)+'<h3>'+esc(p.name)+' · '+p.age+'세</h3></div>'}
function turnStone(){
 let p=users[who];if(!who){stoneDraft={...me,look:{...me.look}};Object.assign(dressView,{angle:0,tilt:.241,home:false});return dress()}
 endGreet();
 // Faces show among people on a voyage, people whose days match, people already talking, and hosts of a posted outing.
 if(faceHidden())return profile();
 sheet(esc(p.name)+'님이 돌아봤어요',aboutPerson(p,true,true)+(canThrow(who)?btn('물수제비 던지기','throw','primary','Heart'):'')+btn('섬으로 돌아가기','close','quiet'))
}

const two=n=>String(n).padStart(2,'0'),today=new Date(),dates=Array.from({length:14},(_,i)=>new Date(today.getFullYear(),today.getMonth(),today.getDate()+i)),weekday=d=>'일월화수목금토'[d.getDay()],day=i=>{let d=dates[i]||today;return two(d.getMonth()+1)+'/'+two(d.getDate())+'('+weekday(d)+')'},weekend=i=>[0,6].includes(dates[i].getDay()),nextDay=n=>dates.findIndex((d,i)=>d.getDay()===n&&i>0);
// What members write is how they would say it to one person. gu is the district, cats the shelves it sits on.
let trips=[
{title:'성수에서 작은 전시 보고 커피 한 잔',area:'성수동',gu:'성동구',tag:'전시',cats:['art','cafe'],host:1,date:nextDay(3),time:'14:00',duration:'1시간',mood:'잠깐 가볍게',cost:'25,000원',pic:'t0',say:'전시 보고 서로 가장 좋았던 그림 한 점씩 이야기해 봐요.',desc:''},
{title:'한강 노을 러닝과 맥주',area:'잠실 한강공원',gu:'송파구',tag:'러닝',cats:['sport','drink'],host:0,date:null,time:'19:00',duration:'2시간',cost:'15,000원',pic:'t2',desc:'강변을 따라 천천히 3km를 달리고, 시원한 맥주 한 잔으로 마무리해요.'},
{title:'송리단길 빵집 투어',area:'송리단길',gu:'송파구',tag:'카페',cats:['cafe','food'],host:4,date:nextDay(6),time:'11:00',duration:'1시간 30분',mood:'취향을 함께',cost:'15,000원',pic:'t1',say:'빵집 세 군데만 같이 돌아요. 혼자 가면 많이 못 먹어서요.',desc:''},
{title:'친구와 함께 연남동 LP 바',area:'연남동',gu:'마포구',tag:'음악',cats:['drink'],host:3,date:nextDay(5),time:'19:30',duration:'2시간 이상',mood:'천천히 알아가기',cost:'30,000원',pic:'t5',say:'친구 한 명씩 데려와서 넷이 LP 들을래요? 첫 신청곡은 양보할게요.',desc:'',team:true},
{title:'서울숲 피크닉',area:'서울숲',gu:'성동구',tag:'산책',cats:['walk'],host:0,date:null,time:'14:00',duration:'1시간 30분',cost:'10,000원',pic:'t6',desc:'좋아하는 간식을 하나씩 챙겨 나무 그늘에서 느긋한 시간을 보내요.'},
{title:'둘이 만드는 나만의 컵',area:'해방촌',gu:'용산구',tag:'공예',cats:['hobby'],host:5,date:nextDay(0),time:'13:00',duration:'1시간 30분',mood:'취향을 함께',cost:'45,000원',pic:'t4',say:'삐뚤빼뚤해도 괜찮아요. 같이 도자기 컵 만들어 볼래요?',desc:''},
{title:'빛으로 물든 미디어아트',area:'성수동',gu:'성동구',tag:'전시',cats:['art'],host:0,date:null,time:'14:00',duration:'1시간 30분',cost:'20,000원',pic:'t8',desc:'빛과 색으로 가득한 전시에서 가장 오래 머물고 싶은 장면을 함께 찾아봐요.'},
{title:'한옥 카페에서 커피 한 잔',area:'북촌',gu:'종로구',tag:'카페',cats:['cafe'],host:0,date:null,time:'14:00',duration:'1시간',cost:'12,000원',pic:'t7',desc:'창가에 앉아 한옥 지붕 너머를 바라보며 서로의 일상을 나눠요.'},
{title:'둘이 나누는 이탈리안',area:'송리단길',gu:'송파구',tag:'맛집',cats:['food'],host:0,date:null,time:'18:30',duration:'1시간 30분',cost:'25,000원',pic:'t9',desc:'파스타와 피자를 하나씩 골라 나눠 먹으며 취향을 알아가요.'},
{title:'잠실 한강 러닝',area:'잠실',gu:'송파구',tag:'러닝',cats:['sport'],host:2,date:nextDay(2),time:'18:30',duration:'1시간',mood:'잠깐 가볍게',cost:'무료',pic:'t2',say:'한강 3km만 뛰어요. 느려도 괜찮아요. 저도 느려요.',desc:''},
{title:'송리단길 파스타 맛집',area:'송리단길',gu:'송파구',tag:'맛집',cats:['food'],host:4,date:nextDay(4),time:'19:00',duration:'1시간 30분',mood:'취향을 함께',cost:'24,000원',pic:'t9',say:'저만 아는 작은 식당이 있어요. 퇴근하고 파스타 어때요?',desc:''},
{title:'석촌호수 산책',area:'석촌호수',gu:'송파구',tag:'산책',cats:['walk'],host:3,date:nextDay(0),time:'15:00',duration:'1시간',mood:'잠깐 가볍게',cost:'무료',pic:'t3',say:'호수 한 바퀴 걸을래요? 서로 좋아하는 노래도 한 곡씩 추천해요.',desc:''},
{title:'노을 보며 바람 쐬기',area:'반포 한강공원',gu:'서초구',tag:'여행',cats:['trip'],host:2,date:nextDay(6),time:'17:00',duration:'1시간',mood:'잠깐 가볍게',cost:'무료',pic:'t2',say:'해 질 때 맞춰 강가에 앉아 있다 와요. 따뜻한 커피는 제가 챙길게요.',desc:''}
].map((o,id)=>({team:false,...o,id,official:!o.host}));
const cats=[['cafe','카페','Coffee','t1'],['art','전시·문화','Image','t0'],['walk','산책','Trees','t3'],['trip','바람 쐬기','CloudSun','t2'],['food','맛집','Utensils','t9'],['sport','운동','Footprints','t2'],['drink','술 한잔','Wine','t5'],['hobby','취미·체험','Palette','t4']],
catOf={카페:'cafe',독서:'cafe',전시:'art',영화:'art',음악:'art',산책:'walk',강아지:'walk',피크닉:'walk',바다:'trip',드라이브:'trip',여행:'trip',캠핑:'trip',맛집:'food','술 한잔':'drink',운동:'sport',러닝:'sport',등산:'sport',공예:'hobby',패션:'hobby'},
catName=k=>cats.find(c=>c[0]===k)?.[1]||'',myCats=()=>[...new Set(me.tags.map(t=>catOf[t]).filter(Boolean))],catsOf=o=>(o.cats||[catOf[o.tag]]).filter(catName);
// The free time chosen at sign-up. It decides what comes first and earns the small green tag.
// Days, not hours: when I am usually free. Older answers that named hours fall to the nearest one.
const frees={'평일':d=>d>0&&d<6,'주말':d=>[0,6].includes(d),'언제나':()=>true},freeOf=()=>frees[state.free]?state.free:state.free==='평일 저녁'?'평일':'주말';
// '' is my taste in recommended order, 'all' is everything as posted, the rest are filters.
let shelf='',crowd='',mood='',sorting=0;
let feedView='browse',browseTop=0,draftDays=[],scheduleMode='prefs',meeting=null,threadId='',pending=null;
const available=id=>dates.map((_,i)=>i).filter(i=>(i+id)%3!==0||i===0),
overlap=(id,ds=state.days)=>available(id).filter(i=>!ds.length||ds.includes(i)),
canSee=o=>o.mine||(!state.blocked.includes(o.host)&&(!o.team||!state.blocked.includes(2))),
catalog=()=>[...state.posts,...trips].filter(canSee),findTrip=id=>Number(id)===sampleTrip.id?sampleTrip:catalog().find(o=>o.id==id),
tripTime=o=>o.official?officialTime(o):(o.dateText||day(o.date))+' '+o.time,
kind=o=>o.mine?'내가 올린 나들이':o.official?'가고 싶어요':(o.team?'2:2':'1:1')+' 나들이',
mutate=(a,x)=>{let i=a.indexOf(x);if(i<0)a.push(x);else a.splice(i,1)};
// What I pick narrows the list. My taste, free time and neighbourhood only decide the order.
const onShelf=o=>!cats.some(c=>c[0]===shelf)||catsOf(o).includes(shelf),inArea=o=>state.area==='서울 전체'||o.gu===state.area;
function fits(o){
 if(!inArea(o))return false;
 if(o.official)return !state.days.length||members().some(p=>overlap(p.id).length);
 const p=users[o.host];
 return (state.prefAge==='전체'||(state.prefAge==='30~32세'?p.age<=32:p.age>=33))&&(!state.days.length||state.days.includes(o.date))&&(!crowd||!!o.team===(crowd==='2'))&&(!mood||o.mood===mood)
}
const dayOf=o=>dates[o.date]?.getDay(),timeFits=o=>frees[freeOf()](dayOf(o)),sameTags=o=>me.tags.filter(t=>users[o.host].tags.includes(t)),
 score=o=>(catsOf(o).some(c=>myCats().includes(c))?5:0)+(o.gu===me.area?1:0)+(o.official?0:sameTags(o).length*.5+(timeFits(o)?2:0)),
 ranked=list=>list.map((o,i)=>[o,score(o),i]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).map(a=>a[0]),
 sorted=list=>sorting===1?[...list].sort((a,b)=>b.id-a.id):sorting===2?[...list].sort((a,b)=>a.date-b.date||a.time.localeCompare(b.time)):shelf==='all'?list:ranked(list);
const spoken=o=>o.official?tripTime(o):(o.dateText||day(o.date))+' '+o.time,crowdOf=o=>o.team?'친구와 2:2':'둘이서 1:1',sayOf=o=>o.say||o.desc||o.title,catLabel=o=>catName(catsOf(o)[0])||o.tag,
 likedTrips=()=>catalog().filter(o=>!o.mine&&state.liked.includes(o.id)),listed=()=>catalog().filter(o=>!o.mine&&!talking(o)),
 likeBtn=(o,cl='')=>ib('Heart','like:'+o.id,state.liked.includes(o.id)?'찜 취소':'찜하기','icon like '+cl+(state.liked.includes(o.id)?' liked':''));
// One green tag at most: the time if it suits me, otherwise what we both like.
function tripTags(o){
 const same=o.mine?[]:sameTags(o),good=o.mine?'':timeFits(o)?icon('CalendarCheck',14)+'시간이 맞아요':same.length?icon('Sparkles',14)+'둘 다 '+same.slice(0,2).join('·')+' 좋아해요':'';
 return '<span class="tripTags">'+(good?'<em class="good">'+good+'</em>':'')+'<em>'+[o.duration,o.mood].filter(Boolean).map(esc).join(' · ')+'</em></span>'
}
const pebbles=(ids,n=3)=>'<span class="pebbles" aria-hidden="true">'+ids.slice(0,n).map(id=>avatar(users[id],22)).join('')+'</span>';
// A place many stones want to go to: the picture is the card, and no one in particular is asking.
function wishCard(o){
 const status=officialStatus(o),met=status?matchedPeople(o):[],fans=met.length?met:interested(o);
 return '<article class="wish">'+btn(photo(o.pic)+(status?'<span class="kind done">'+icon(statusIcon(status),14)+status+'</span>':'')+'<strong>'+esc(o.title)+'</strong><span class="fans">'+pebbles(fans)+(met.length?'날짜 맞는 사람 '+met.length+'명':fans.length+'명이 이 데이트에 관심 있어요')+'</span>','trip:'+o.id,'wishBody')+likeBtn(o)+'</article>'
}
// A member asking someone out: who, then what they say, then where.
function askCard(o){
 const p=users[o.host],status=memberStatus(o),mate=o.team&&users[partnerOf(o,o.host)];
 return '<article class="ask"><div class="askHead">'+btn('<span class="askFace">'+avatar(p,46)+(mate?avatar(mate,28):'')+'</span><span class="askName"><b>'+esc(p.name)+'</b><small>'+p.age+'세</small><em>섬 구경하기'+icon('ChevronRight',13)+'</em></span>','peek:'+o.id,'askWho','',esc(p.name)+'님, '+p.age+'세. 섬 구경하기')+likeBtn(o)+'</div>'+
  btn('“'+esc(sayOf(o))+'”','trip:'+o.id,'quote')+btn(photo(o.pic)+'<span class="photoTag">'+(o.team?'2:2':'1:1')+' · '+catLabel(o)+'</span>','trip:'+o.id,'askPhoto','',esc(o.title)+' 자세히 보기')+
  '<div class="tripMeta"><span>'+icon('MapPin',16)+esc(o.area)+'</span><i></i><span>'+icon('CalendarDays',16)+spoken(o)+'</span></div>'+tripTags(o)+
  btn(status?icon(statusIcon(status),17)+status:'같이 갈래요','trip:'+o.id,'softBtn')+'</article>'
}
// The outings have their own bar at the bottom. The inbox is the same round button, in the same corner, as everywhere else.
function tabBar(){
 const here=k=>feedView===k||k==='browse'&&feedView==='wish';
 return '<div class="feedDock tabBar" role="navigation" aria-label="나들이 메뉴">'+[['Compass','나들이','feedView:browse','browse'],['SquarePen','올리기','newTrip'],['CalendarDays','내 나들이','feedView:mine','mine'],['Heart','찜','feedView:liked','liked'],['Redo2','나의 섬','go:island']].map(([i,t,c,k])=>'<button type="button" data-do="'+c+'" class="'+(k&&here(k)?'current':'')+(k==='mine'&&tripNews()?' hasNews':'')+'"'+(k&&here(k)?' aria-current="page"':'')+'>'+icon(i,23)+t+'</button>').join('')+'</div>'
}
function feed(){
 // A heart can be tapped from a chat or an island too. Only the outings page itself is redrawn.
 if(tab!=='feed'||who)return;
 const keep=['.shelves','.wishRow'].map(q=>[q,$('#page '+q)?.scrollLeft||0]);
 const [name,line]={mine:['내 나들이','신청한 나들이와 내가 올린 나들이를 모았어요.'],wish:['요즘 인기 있는 데이트','날짜가 맞는 사람과 설레는 나들이를 떠나요.'],liked:['찜','눈여겨본 나들이를 다시 만나보세요.'],browse:['나들이','취향이 통하는 사람과 설레는 나들이를 떠나요.']}[feedView];
 const set=(on,i,t,c,label)=>'<button type="button" data-do="'+c+'" class="'+(on?'on':'')+'"'+(label?' aria-label="'+label+'"':'')+'>'+i+t+'</button>',ds=state.days.length;
 const tools=feedView==='browse'?'<div class="feedTools">'+set(state.area!=='서울 전체',icon('MapPin',16),state.area+icon('ChevronDown',14),'pickArea')+set(ds,icon('CalendarDays',16),ds===1?day(state.days[0]):ds?ds+'일':'날짜','prefs')+set(crowd||mood||state.prefAge!=='전체',icon('SlidersHorizontal',19),'<span class="wideOnly">필터</span>','pickMore','필터')+'</div>':'';
 const put=html=>{$('#page').innerHTML='<div class="wrap feedWrap"><div class="feedHead"><div><h1>'+name+'</h1>'+tools+'</div><p>'+line+'</p></div>'+html+'</div>';for(const [q,x] of keep){const el=$('#page '+q);if(el)el.scrollLeft=x}};
 if(feedView==='mine')return put('<div class="myTrips">'+myTrips()+'</div>');
 // My own proposals live in my outings, and so does an outing once the two of us have started talking.
 if(feedView==='wish')return put('<div class="wishGrid">'+ranked(listed().filter(o=>o.official)).map(wishCard).join('')+'</div>');
 if(feedView==='liked')return put('<div class="myTrips likedList">'+(likedTrips().map(o=>mailRow(photo(o.pic,'mailPic'),esc(o.title),(o.official?'가고 싶어요':spoken(o))+' · '+esc(o.area)+'</small><small>'+(o.official?interested(o).length+'명이 이 데이트에 관심 있어요':esc(users[o.host].name)+'님'),'','trip:'+o.id)).join('')||empty('마음에 드는 나들이에 하트를 눌러보세요.','나들이 둘러보기','feedView:browse'))+'</div>');
 const wishes=ranked(listed().filter(o=>o.official&&fits(o)&&onShelf(o))),asks=sorted(listed().filter(o=>!o.official&&fits(o)&&onShelf(o)));
 put('<div class="shelves" role="group" aria-label="취향">'+[['','내 취향','Sparkles'],['all','전체','LayoutGrid'],...cats].map(([k,t,i])=>'<button type="button" data-do="shelf:'+k+'" aria-pressed="'+(shelf===k)+'">'+icon(i,16)+t+'</button>').join('')+'</div>'+
  (wishes.length?'<section class="wishes"><div class="secHead"><h2>요즘 인기 있는 데이트</h2>'+btn('전체보기'+icon('ChevronRight',15),'feedView:wish','more')+'</div><div class="wishRow">'+wishes.map(wishCard).join('')+'</div></section>':'')+
  '<section class="asks"><div class="secHead"><h2>'+(shelf===''?'나와 잘 맞는 나들이':shelf==='all'?'전체 나들이':catName(shelf)+' 나들이')+'</h2>'+btn(sorts[sorting]+icon('ChevronDown',15),'pickSort','more')+'</div><div class="askList">'+
  (asks.map(askCard).join('')||'<div class="none">'+calm('조건에 맞는 나들이가 아직 없어요.')+btn('전체 나들이 보기','feedReset','softBtn')+btn('먼저 올려보기','newTrip','more')+'</div>')+'</div></section>')
}
const sorts=['추천순','최신순','날짜순'],moods=[['잠깐 가볍게','1시간'],['취향을 함께','1시간 30분'],['천천히 알아가기','2시간 이상']];
// Short pickers. Each choice is a chip, and nothing changes until it is applied, except the order.
const chips=(k,list,now)=>'<div class="tags chipSet" role="radiogroup" data-key="'+k+'">'+list.map(([v,t])=>'<button type="button" role="radio" class="filter" data-do="chip:'+k+'" data-v="'+esc(v)+'" aria-checked="'+(v===now)+'">'+esc(t)+'</button>').join('')+'</div>',chipOf=k=>$('.chipSet[data-key="'+k+'"] [aria-checked=true]').dataset.v;
function pickArea(){sheet('활동 지역','<b>어디에서 만날까요?</b>'+chips('area',['서울 전체',...new Set(trips.map(o=>o.gu))].map(a=>[a,a]),state.area)+'<p class="small">서울 전체로 두면 '+esc(me.area)+'에서 가까운 나들이를 조금 더 앞에 보여드려요.</p>'+btn('적용하기','areaDone'))}
function pickMore(){sheet('나들이 필터','<b>인원</b>'+chips('crowd',[['','전체'],['1','둘이서 1:1'],['2','친구와 2:2']],crowd)+'<b>데이트 스타일</b>'+chips('mood',[['','전체'],...moods.map(([m])=>[m,m])],mood)+'<b>나이</b>'+chips('age',['전체','30~32세','33~35세'].map(a=>[a,a]),state.prefAge)+'<p class="small">회원이 올린 나들이에 적용돼요.</p>'+btn('적용하기','moreDone')+btn('초기화','moreReset','quiet'))}
function pickSort(){sheet('정렬','<div class="list plainList">'+sorts.map((t,i)=>btn('<span class="grow">'+t+'</span>'+(i===sorting?icon('Check',19):''),'sort:'+i,'wide option'+(i===sorting?' chosen':''))).join('')+'</div>')}
// Still water: the same wave wherever there is nothing yet.
function calm(txt,small=false){return '<div class="calm'+(small?' small':'')+'"><span>'+icon('Waves',small?24:34)+'</span><p>'+txt+'</p></div>'}
function empty(txt,t,c){return '<div class="empty stack">'+calm(txt)+btn(t,c,'secondary')+'</div>'}
const hostTag='<em class="hostTag">올린 사람</em>';
function detail(o,posted=false,back=null){
 if(!o)return;selection=o;Route.name('outings/'+o.id);let host=users[o.host],applied=state.joined[o.id],old=state.chats.find(c=>c.trip?.id===o.id&&!c.left);
 const going=chatOf(o);if(going&&!state.withdraw.includes(o.id))return togetherDetail(o,going);
 if(o.official&&applied&&!old&&!state.withdraw.includes(o.id))return appliedDetail(o);
 // After a one-to-one application the host has already turned around, so show the face.
 const met=!o.official&&!o.mine&&!o.team&&(applied||old)&&!state.withdraw.includes(o.id),h=o.mine?me:host,mate=o.team&&users[o.mine?6:partnerOf(o,o.host)],fans=o.official?interested(o):[],
  facts='<div class="surface stack facts">'+[['MapPin',esc(o.area)+' · '+catLabel(o)],['CalendarDays',o.official?'갈 수 있는 날을 직접 골라요':spoken(o)],['Clock',[o.duration,crowdOf(o),o.mood&&esc(o.mood)].filter(Boolean).join(' · ')],['Wallet','1인 예상 비용 '+esc(o.cost)]].map(([i,t])=>'<div class="cardline">'+icon(i,18)+t+'</div>').join('')+'</div>';
 let body;
 if(o.official)body=(old||state.withdraw.includes(o.id)?'':note('Sparkles','정해진 모임이 아니라, 같이 가고 싶은 곳이에요.','갈 수 있는 날을 고르면 날짜가 맞는 사람을 보여드려요.'))+photo(o.pic,'heroPic')+'<div><h2>'+esc(o.title)+'</h2><p class="muted">'+esc(o.desc)+'</p></div>'+facts+'<div class="fans dark">'+pebbles(fans,5)+'<b>'+fans.length+'명이 이 데이트에 관심 있어요</b></div>';
 else{
  const face=met?btn(photo(h.pic,'faceThumb')+'<span class="zoomMark">'+icon('Maximize',13)+'</span>','zoom:'+h.id,'faceButton','',h.name+'님 사진 크게 보기'):'<span class="askFace">'+avatar(h,54)+(mate?avatar(mate,32):'')+'</span>',
   words='<span class="grow"><span class="hostLine">'+hostTag+'<b>'+esc(h.name)+'</b><small>'+h.age+'세</small></span><small>'+esc(h.bio)+'</small></span>';
  body=(o.mine?'<div class="hostTop">'+face+words+'</div>':'<div class="hostTop">'+(met?face:'')+btn((met?'':face)+words+icon('ChevronRight',19),'member:'+h.id,'hostGo','',esc(h.name)+'님 섬 구경하기')+'</div>')+
   '<p class="quote">“'+esc(sayOf(o))+'”</p>'+photo(o.pic,'heroPic')+'<div><h2>'+esc(o.title)+'</h2>'+tripTags(o)+'</div>'+facts
 }
 if(o.official&&!old&&!state.withdraw.includes(o.id))body+='<p class="small">날짜가 맞는 사람끼리는 얼굴을 볼 수 있고, 고른 날짜는 공개되지 않아요.</p>';
 if(posted)body+='<small>내 나들이에서 언제든 다시 볼 수 있어요.</small>'+btn('닫기','close');
 else if(o.mine)body+=old?btn('대화방 열기','room:'+old.id):btn('나와 함께하고 싶은 돌멩이 보기','inbox','primary','Mail');
 else if(state.withdraw.includes(o.id))body+=note('Ban','조용히 빠진 나들이예요.','다시 신청할 수 없어요.');
 else if(old)body+=btn('이어서 대화하기','room:'+old.id);
 else if(o.official)body+=applied?manageApplication('detail'):likeBtn(o,'dockHeart ')+btn('나도 가고 싶어요','dates');
 else if(applied)body+=sentWord(o)+aside(o.team?'신청을 보냈어요. 두 팀이 모두 동의하면 네 사람의 얼굴이 함께 보여요.':'신청을 보냈어요. '+host.name+'님의 답을 기다리고 있어요.')+waitingActions();
 else body+=likeBtn(o,'dockHeart ')+btn(o.team?'친구와 같이 갈래요':'같이 갈래요','apply');
 if(pulls(o)&&!applied&&!old&&!state.withdraw.includes(o.id))body+='<small>지금까지 '+pulls(o)+'번 신청했어요. 같은 나들이는 '+PULLS+'번까지 신청할 수 있어요.</small>';
 sheet(posted?'나들이를 올렸어요':kind(o),body,back)
}
// An outing I already applied to opens with my application first.
function appliedDetail(o){
 const n=matchedPeople(o).length;
 sheet('가고 싶어요','<section class="applicationTicket">'+row(photo(o.pic,'thumb'),'<div class="grow"><span class="appliedStatus">'+icon(statusIcon(officialStatus(o)),16)+officialStatus(o)+'</span><h3>'+esc(o.title)+'</h3></div>')+
  '<div class="ticketDays">'+selectedDates(o)+btn('변경','dates','manageLink ticketLink')+'</div></section>'+
  (n?'':'<small>아직 날짜 맞는 사람이 없어요. 다른 날을 추가해 보세요.</small>')+
  '<p class="muted">'+esc(o.desc)+'</p><div class="surface stack">'+[['MapPin',esc(o.area)],['Clock',o.duration+' · '+(o.team?'2:2':'1:1')+' · '+esc(o.cost)]].map(([i,t])=>'<div class="cardline'+(i==='MapPin'?' place':'')+'">'+icon(i,19)+t+'</div>').join('')+'</div>'+
  '<div class="cancelRow">'+btn('관심 취소','cancelOfficial:detail','cancelLink')+'</div>'+
  (n?btn('날짜 맞는 사람 '+n+'명 보기','officials','primary','Users'):btn('날짜 변경','dates','primary','CalendarDays'))+btn('닫기','close','quiet'))
}
// Once accepted, an outing opens on the people going, with the plan underneath.
function togetherDetail(o,c){
 const p=users[c.pid],team=!!o.team,people=[p,me,...(team?[users[partnerOf(o,c.pid)],users[6]]:[])];
 // The first time, everyone turns around. After that the photos are simply there.
 const first=!c.shown;if(first){c.shown=true;save();refreshApplications();updateFab()}
 const pic=u=>'<div class="faces center">'+(first?portrait(u):btn(photo(u.pic,'togetherPic'),'zoom:'+(u.id||0),'facePhoto','',u.name+'님 사진 크게 보기'))+'<h3 class="cut">'+esc(u.name)+'</h3><small>'+u.age+'세</small></div>';
 const when=c.date?esc(c.date):o.official?'날짜는 대화에서 함께 정해요':tripTime(o);
 sheet(team?'넷이 함께 나들이해요!':'둘이 함께 나들이해요!','<div class="photos together">'+people.map(pic).join('')+'</div>'+
  '<section class="applicationTicket">'+row(photo(o.pic,'thumb'),'<div class="grow"><span class="appliedStatus">'+icon('CircleCheck',16)+'수락 완료</span><h3>'+esc(o.title)+'</h3></div>')+
  '<div class="stack ticketLines">'+[['CalendarDays',when],['MapPin',esc(c.date&&c.spot?c.spot:o.area)],['Clock',o.duration+' · '+(team?'2:2':'1:1')+' · '+esc(o.cost)]].map(([i,t])=>'<div class="cardline'+(i==='MapPin'?' place':'')+'">'+icon(i,19)+t+'</div>').join('')+'</div></section>'+
  btn(avatar(p,50)+'<div class="grow"><b>'+p.name+'의 섬</b><small>'+p.bio+'</small></div>'+icon('TreePalm'),'member:'+p.id,'wide option','',p.name+'님 섬 둘러보기')+
  btn(p.name+'님과 대화하기','room:'+c.id,'primary','MessageCircle')+btn('닫기','close','quiet'))
}
// Openers to borrow when the first line will not come.
const openers={trip:['기차 타고 바다 보러 갈래요? 생각보다 금방이에요.','서울만 벗어나도 기분이 달라져요. 같이 바람 쐬고 와요.'],cafe:['갓 구운 소금빵 먹으러 갈래요? 맛있는 커피는 제가 골라볼게요.','빵집 세 군데만 같이 돌아요. 혼자 가면 많이 못 먹어서요.'],art:['전시 보고 서로 가장 좋았던 그림 한 점씩 이야기해 봐요.','영화 보고 나서 결말 얘기할 사람이 필요해요.'],walk:['노을 지는 호수 옆을 천천히 걸어볼까요?','커피 하나씩 들고 한 바퀴만 걸어요. 말이 없어도 괜찮아요.'],food:['파스타 두 가지 시켜서 나눠 먹어요.','줄 서는 맛집인데 같이 기다려줄 사람 있어요? 줄은 제가 설게요.'],sport:['한강 3km만 뛰어요. 느려도 괜찮아요. 저도 느려요.','클라이밍 처음인데 같이 처음 해볼래요?'],drink:['퇴근하고 맥주 한잔할래요? 오늘 있었던 일 서로 얘기하면서요.','딱 한 잔만 해요. 안주는 하나씩 골라요.'],hobby:['같이 흙을 만지면서 우리만의 컵을 만들어 봐요.','둘 다 처음인 걸 하나 배워보고 싶어요.']};
let writing=null;
function newTrip(again=false){
 if(!again)writing={cat:cats.some(c=>c[0]===shelf)?shelf:myCats()[0]||'cafe',n:-1,name:'',say:'',area:'',date:new Date().getHours()>=14?1:0,time:'14:00',mood:0,team:false,cost:'각자 먹은 만큼'};
 const w=writing;
 sheet('나들이 올리기',sel('카테고리','tripCat',cats.map(c=>c[1]),catName(w.cat))+field('활동명','tripName',w.name,26)+
  '<div class="sayBlock">'+label('어떻게 함께하고 싶어요?','<textarea id="say" class="grows" rows="3" maxlength="76">'+esc(w.say)+'</textarea>')+btn(icon('Sparkles',16)+'예시 문구 써보기','opener','sample')+'</div>'+
  field('만날 장소','area',w.area,26)+whenRow(sel('날짜','day',dates.map((_,i)=>day(i)),day(w.date)))+
  sel('데이트 스타일','duration',moods.map(m=>m.join(' · ')),moods[w.mood].join(' · '))+row(sel('인원','team',['둘이서 1:1','친구와 2:2'],w.team?'친구와 2:2':'둘이서 1:1'),field('1인 예상 비용','cost',w.cost,14))+
  note('Eye','내 얼굴이 보일 수 있어요.','나들이를 보고 내 섬에 놀러 온 사람은 내 얼굴을 볼 수 있어요.')+aside('활동에 어울리는 사진이 자동으로 들어가요.')+btn('카드 미리보기','previewTrip'));
 $('#time').value=w.time;$('#area').placeholder='예) 석촌호수';sayHint()
}
const nameHints={trip:'기차 타고 바다 보기',cafe:'송리단길 빵집 투어',art:'성수에서 작은 전시 보기',walk:'석촌호수 한 바퀴 산책',food:'송리단길 파스타 맛집',sport:'잠실 한강 러닝',drink:'연남동 LP 바에서 한잔',hobby:'둘이 만드는 나만의 컵'},
 sayHint=()=>{$('#say').placeholder=openers[writing.cat][0];$('#tripName').placeholder='예) '+nameHints[writing.cat]};
document.addEventListener('change',e=>{if(e.target.id==='tripCat'){writing.cat=cats[e.target.selectedIndex][0];writing.n=-1;sayHint()}});
function opener(){
 const list=openers[writing.cat],el=$('#say');writing.n=(writing.n+1)%list.length;el.value=list[writing.n];growField(el)
}
function previewTrip(){
 const w=Object.assign(writing,{name:val('tripName'),say:val('say'),area:val('area'),date:$('#day').selectedIndex,time:val('time'),cost:val('cost'),team:$('#team').selectedIndex===1,mood:$('#duration').selectedIndex});
 if(!w.name){$('#tripName').focus();return toast('활동명을 적어 주세요.')}
 if(!w.say){$('#say').focus();return toast('어떻게 함께하고 싶은지 한마디 적어 주세요.')}
 if(!w.area||!w.time||!w.cost)return toast('빈칸을 채워 주세요.');
 if(!w.date&&w.time<=new Date().toTimeString().slice(0,5))return toast('지금보다 늦은 시간을 선택해 주세요.');
 const [key,name,,pic]=cats.find(c=>c[0]===w.cat),[mood,duration]=moods[w.mood];
 w.trip={title:w.name,area:w.area,date:w.date,dateText:day(w.date),time:w.time,tag:name,cats:[key],say:w.say,mood,cost:w.cost,duration,mine:true,host:0,pic,desc:'',team:w.team};
 const o=w.trip;
 sheet('카드 미리보기','<p class="small center">다른 돌멩이가 카드를 누르면 이렇게 보여요.</p><article class="ask"><div class="askHead"><span class="askFace">'+avatar(me,46)+(o.team?avatar(users[6],28):'')+'</span><span class="askName"><b>'+esc(me.name)+'</b><small>'+me.age+'세</small></span></div><p class="quote">“'+esc(o.say)+'”</p><div class="askPhoto">'+photo(o.pic)+'<span class="photoTag">'+(o.team?'2:2':'1:1')+' · '+name+'</span></div><h3 class="askTitle">'+esc(o.title)+'</h3><div class="tripMeta"><span>'+icon('MapPin',16)+esc(o.area)+'</span><i></i><span>'+icon('CalendarDays',16)+spoken(o)+'</span></div>'+tripTags(o)+'</article>'+btn('나들이 올리기','post')+btn('수정하기','rewrite','quiet'),()=>newTrip(true))
}
function post(){
 if(!writing?.trip)return;
 const o={id:Date.now(),...writing.trip};
 if(o.team)state.buddy=true;state.posts.unshift(o);addNews('apply',{trip:o.id});save();writing=null;feedView='browse';browseTop=0;go('feed');detail(o,true)
}
// Official outings store local calendar dates as well as the indices used by matching.
// This also migrates applications saved before calendar dates were recorded.
const dateKeys=dates.map(d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-'));
function restoreOutingDates(){
 let updated=false;
 for(const o of trips.filter(t=>t.official)){
  const entry=state.joined[o.id];if(!entry?.days)continue;
  if(!entry.dateKeys){entry.dateKeys=entry.days.map(i=>dateKeys[i]).filter(Boolean);updated=true}
  entry.days=entry.dateKeys.map(k=>dateKeys.indexOf(k)).filter(i=>i>=0)
 }
 if(updated)save()
}
restoreOutingDates();
function officialChat(o){return state.chats.find(c=>c.trip?.id===o.id&&!c.left)}
function officialTime(o){
 const count=state.joined[o.id]?.days?.length;
 // No fixed hour: it is a wish, and the two settle the time in their chat.
 return count?'고른 날 '+count+'일':'갈 수 있는 날을 골라봐요'
}
// Members who picked this activity, or one that covers it, as their taste.
const covers={러닝:['러닝','운동']},interested=o=>members().filter(p=>!state.blocked.includes(p.id)&&(covers[o.tag]||[o.tag]).some(t=>p.tags.includes(t))).map(p=>p.id);
function matchedPeople(o){
 const ds=state.joined[o.id]?.days;
 if(!ds?.length)return [];
 const fans=interested(o);
 return [2,8,1,7,11,4,9,12,3,10,5].filter(id=>fans.includes(id)&&overlap(id,ds).length)
}
// A member's outing waits for their answer, then turns into a chat.
const TALKING='대화 중',READY='대화 대기 중',talkStatus=c=>c.stage||c.log.some(m=>m[0])?TALKING:READY,
 WAITING='답 기다리는 중',SEEKING='찾는 중',statusIcon=t=>({[TALKING]:'MessageCircle',[READY]:'MessageCircle',[WAITING]:'Clock',[SEEKING]:'Search','날짜 다시 선택':'CalendarDays'})[t]||'Check';
function memberStatus(o){return o.mine||state.withdraw.includes(o.id)?'':chatOf(o)?talkStatus(chatOf(o)):state.joined[o.id]?WAITING:''}
function officialStatus(o){
 const entry=state.joined[o.id];
 if(!entry||state.withdraw.includes(o.id))return '';
 if(officialChat(o))return talkStatus(officialChat(o));
 return entry.days?.length?SEEKING:'날짜 다시 선택'
}
const pickedDays=o=>{const d=state.joined[o.id].days;return day(d[0])+(d.length>1?' 외 '+(d.length-1)+'일':'')+' 가능'};
function selectedDates(o){
 const days=state.joined[o.id]?.days||[];
 return '<div class="chosenDays"><b>'+icon('CalendarCheck',17)+'내가 고른 날'+(days.length?' · '+days.length+'일':'')+'</b>'+
  (days.length?'<div class="tags">'+days.map(i=>'<span class="chip">'+day(i)+'</span>').join('')+'</div>':'<small>선택한 날짜가 지났어요. 새로운 날을 골라주세요.</small>')+'</div>'
}
function manageApplication(source,showPeople=true){
 const o=selection,n=matchedPeople(o).length;
 let main=showPeople&&n?btn('날짜 맞는 사람 '+n+'명 보기','officials','primary','Users'):'';
 const editDates=btn('날짜 변경','dates:'+source,main||!showPeople?'manageLink':'primary','CalendarDays');
 const cancel=btn('관심 취소','cancelOfficial:'+source,'manageLink');
 if(!main&&showPeople)return editDates+'<div class="manageDates">'+cancel+'</div>';
 return main+'<div class="manageDates">'+editDates+'<i></i>'+cancel+'</div>'
}
function receipt(o,edited){
 const here=edited?'edited':'receipt';
 const n=matchedPeople(o).length;
 const caption=n?'만날 날짜는 대화에서 함께 정해요.':'아직 날짜 맞는 사람이 없어요. 다른 날을 추가해 보세요.';
 const title=edited?'날짜를 변경했어요':'갈 수 있는 날을 골랐어요!';
 const art='<div class="skipMark" aria-hidden="true">'+avatarArt(me)+'<span>'+icon('Check',22)+'</span>'+icon('Sparkles',23)+'</div>';
 sheet('가고 싶어요','<section class="receipt center" role="status">'+art+'<h2>'+title+'</h2><p class="small">'+caption+'</p></section>'+
  '<section class="applicationTicket">'+row(photo(o.pic,'thumb'),'<div class="grow"><h3 class="cut">'+esc(o.title)+'</h3><small>'+esc(o.area)+'</small></div>')+'<div class="ticketDays">'+selectedDates(o)+(n?btn('변경','dates:'+here,'manageLink ticketLink'):'')+'</div></section>'+
  // Finishing is the easy way out here. Cancelling stays in the outing itself.
  (n?btn('날짜 맞는 사람 '+n+'명 보기','officials:'+here,'primary','Users'):btn('날짜 변경','dates:'+here,'primary','CalendarDays'))+btn('닫기','close','quiet'))
}
function refreshApplications(){
 if($('#page').hidden)return;
 if(tab==='feed')feed();
}
function saveApplication(o){
 if(!o?.official||state.withdraw.includes(o.id)||officialChat(o))return;
 const prior=state.joined[o.id],days=[...draftDays];
 state.joined[o.id]={...prior,days,dateKeys:days.map(i=>dateKeys[i])};
 if(pending?.trip?.id===o.id)pending=null;
 save();refreshApplications();receipt(o,!!prior)
}
function requestCancellation(o,source){
 const entry=state.joined[o.id];
 if(!o.official||!entry||officialChat(o))return detail(o);
 const back=()=>outingBack(o,source);
 sheet('관심을 취소할까요?', '<h3>'+esc(o.title)+'</h3>'+selectedDates(o)+
  '<p>'+(entry.match?'이미 서로 마음을 확인했어요. 지금 취소하면 다시 표시할 수 없어요.':'골라둔 날짜가 모두 지워져요. 나중에 다시 고를 수 있어요.')+'</p>'+
  btn('관심 취소하기','cancelOfficialYes:'+o.id,'danger')+btn('그대로 둘게요','back','quiet'),back)
}
function cancelOfficial(o,id){
 if(!o?.official||o.id!==id||!state.joined[id]||officialChat(o))return;
 const entry=state.joined[id];
 if(entry.match&&!state.withdraw.includes(id))state.withdraw.push(id);
 if(entry.autoLiked)state.liked=state.liked.filter(x=>x!==id);
 delete state.joined[id];draftDays=[];
 if(pending?.trip?.id===id)pending=null;
 state.throws=state.throws.filter(t=>t.trip!==id);
 save();close();refreshApplications();toast('관심을 취소했어요.')
}
function dayGrid(ds){
 return '<div class="days">'+dates.map((d,i)=>{
  const isOn=ds.includes(i);
  return '<button type="button" class="filter '+(isOn?'on solid':'')+'" data-do="day:'+i+'" aria-label="'+day(i)+'" aria-pressed="'+isOn+'"><small>'+weekday(d)+'</small>'+two(d.getMonth()+1)+'/'+two(d.getDate())+'</button>'
 }).join('')+'</div>'
}
function dateAction(){
 const edit=!!state.joined[selection.id],n=draftDays.length;
 return (n?n+'일 선택 · ':'')+(edit?'변경 저장하기':'같이 갈 사람 찾기')
}
function updateDays(id){
 mutate(draftDays,id);
 const isOn=draftDays.includes(id);
 const dayButton=$('#calendar [data-do="day:'+id+'"]');
 dayButton.className='filter '+(isOn?'on solid':'');
 dayButton.setAttribute('aria-pressed',String(isOn));
 if(scheduleMode==='trip'){
  const action=$('#sheet [data-do="saveDates"]');
  action.disabled=!draftDays.length;
  action.textContent=dateAction()
 }
}
// Choosing days goes back to wherever it was opened from.
let peopleFrom='';
const outingBack=(o,from)=>from==='people'?officials():from==='receipt'||from==='edited'?receipt(o,from==='edited'):detail(o);
const datePresets=[['모든 날',()=>true],['평일',i=>!weekend(i)],['주말',weekend],['오늘',i=>!i]];
function schedules(mode,source=''){
 const pref=mode==='prefs',o=selection,entry=!pref&&state.joined[o.id];
 scheduleMode=mode;
 draftDays=[...(pref?state.days:entry?.days||state.days)];
 const start=pref?'<div class="tags">'+datePresets.map(([t],i)=>btn(t,'preset:'+i,'filter')).join('')+'</div>':
  '<div><h3>'+esc(o.title)+'</h3><small>'+esc(o.area)+'</small></div>';
 const calendar='<b>앞으로 2주 · 여러 날 선택 가능</b><div id="calendar">'+dayGrid(draftDays)+'</div><small>선택한 날짜는 나만 볼 수 있어요.'+(pref?' 고르지 않으면 모든 날을 보여드려요.':'')+'</small>';
 const action=pref?btn('적용하기','saveDates'):'<button type="button" class="primary" data-do="saveDates" '+(draftDays.length?'':'disabled')+'>'+dateAction()+'</button>';
 sheet(pref?'만날 날짜':entry?'날짜 변경':'언제 갈 수 있나요?',start+calendar+action+(entry?btn('그대로 둘게요','back','quiet'):''),pref?null:()=>outingBack(o,source))
}
function officials(){
 const o=selection;
 if(!state.joined[o.id]||officialChat(o))return detail(o);
 Route.name('outings/'+o.id+'/people');
 const members=matchedPeople(o);
 const list=members.map(id=>{let p=users[id];return btn(avatar(p,52)+'<span class="grow">'+p.name+' · '+p.age+'세<small>겹치는 날이 있어요 · '+p.tags.slice(0,2).join(', ')+'</small></span>'+icon('TreePalm'),'official:'+id,'wide option','',p.name+', '+p.age+'세. 섬 둘러보기')}).join('');
 sheet('날짜 맞는 사람들','<h3>'+esc(o.title)+'</h3>'+selectedDates(o)+(members.length?'<small>섬에서 돌멩이를 누르면 얼굴이 보여요. 마음에 들면 물수제비를 던져보세요.</small><div>'+list+'</div>':calm('아직 날짜 맞는 사람이 없어요.'))+manageApplication('people',false)+btn('닫기','close','quiet'),()=>outingBack(o,peopleFrom))
}

// While waiting for an answer: closing is easy to reach, leaving sits quietly at the end.
// A one-to-one outing can be applied to again until I have quietly left it more than three times.
// The same one-to-one outing can be applied to three times in all. There is no limit across outings.
const PULLS=3,pulls=o=>state.pulls?.[o.id]||0,canReturn=o=>!o.official&&!o.team;
function pullOut(o){
 if(canReturn(o)){(state.pulls||={})[o.id]=pulls(o)+1;if(pulls(o)<PULLS)return true}
 state.withdraw.push(o.id);return false
}
const waitingActions=()=>'<div class="cancelRow">'+btn('조용히 빠지기','withdraw','cancelLink')+'</div>'+btn('닫기','close','quiet');
// A line to go with an application. The other side reads it under my photo, and it opens the chat once they say yes.
const wordField=()=>field('<span>한마디 <span class="opt">(선택)</span></span>','word','',46),myWord=o=>state.joined[o.id]?.word||'',sentWord=o=>myWord(o)?'<div class="myWord"><small>내가 보낸 한마디</small><p class="quote">“'+esc(myWord(o))+'”</p></div>':'';
function apply(){
 let o=selection;if(state.withdraw.includes(o.id))return toast('다시 신청할 수 없는 나들이예요.');
 if(state.joined[o.id])return applied();
 if(o.team&&!state.buddy)return sheet('짝꿍과 함께 나가요',row(avatar(me,63),avatar(users[6],63))+'<p>친구에게 링크를 보내 한 팀이 되면 두 사람이 함께 신청할 수 있어요.</p>'+btn(users[6].name+'님과 팀 만들기','buddy','primary','Users'));
 const p=users[o.host],choose=btn('신청할게요','submitApply','primary','Heart')+btn('조금 더 고민할게요','close','quiet');
 // One-to-one: see who it is first, then decide. Team faces wait until both teams agree.
 if(!o.team)return askWith('함께 나들이하고 싶나요?',portrait(p,true)+'<div class="center"><h2>'+p.name+' · '+p.age+'세</h2><p class="quote said">“'+p.bio+'”</p></div>'+wordField()+note('Eye','신청하면 '+p.name+'님도 내 얼굴을 볼 수 있어요.','수락하기 전엔 언제든 조용히 빠질 수 있어요.')+choose);
 askWith('함께 나들이하고 싶나요?','<h3>'+esc(o.title)+'</h3>'+wordField()+note('Eye','두 팀 모두 동의하면 네 사람의 얼굴이 한 번에 보여요.','수락하기 전엔 언제든 조용히 빠질 수 있어요. 한 번 빠지면 다시 신청할 수 없어요.')+choose)
}
function askWith(title,html){sheet(title,html);$('#word').placeholder='예) 저도 가보고 싶었어요! 같이 가요.'}
function applied(){
 const o=selection,p=users[o.host];
 sheet('신청을 보냈어요',row(o.team?avatar(p,62):btn(photo(p.pic,'faceThumb')+'<span class="zoomMark">'+icon('Maximize',13)+'</span>','zoom:'+p.id,'faceButton','',p.name+'님 사진 크게 보기'),'<div><h3>'+esc(o.title)+'</h3><small>'+(o.team?'':p.name+'님 · ')+tripTime(o)+'</small></div>')+sentWord(o)+aside((o.team?'상대 팀':p.name+'님')+'의 답을 기다리고 있어요. 답이 오면 알려드려요.')+waitingActions())
}
// The sample stays private to My proposals and never appears in discovery.
const sampleTrip={...trips[4],id:95,title:'석촌호수 한 바퀴 걷고 차 한 잔',area:'석촌호수 서호',date:nextDay(6),time:'15:00',duration:'1시간 30분',cost:'각자 음료값',mine:true,sample:true,official:false,mood:'취향을 함께',pic:'t3',say:'호수 한 바퀴만 같이 걸어요. 걷다 보면 할 말이 생기더라고요.',desc:'호숫가를 따라 천천히 걷고, 근처 카페에서 좋아하는 여행지 얘기를 나눠요.'};
const notes={1:'그날 시간 비워뒀어요. 끝나고 근처 카페도 같이 갈까요?',4:'저도 해보고 싶었어요! 근처에 아는 빵집이 하나 있어요.',5:'편하게 이야기하면서 같이 보내는 오후면 좋겠어요.'};
const partnerOf=(trip,id)=>trip?.mine&&id===4?5:2;
function applicants(o){
 return (o.team?[1,4]:[1,4,5]).filter(id=>!state.blocked.includes(id)&&(!o.team||!state.blocked.includes(partnerOf(o,id))))
}
function inbox(o){
 state.inboxSeen??=[];if(!state.inboxSeen.includes(o.id)){state.inboxSeen.push(o.id);save();refreshApplications();updateFab()}
 pending=null;
 const ids=applicants(o),opened=state.opened?.[o.id]||[];
 const list=ids.map(id=>{
  const person=users[id],other=o.team?users[partnerOf(o,id)]:null;
  const title=person.name+(other?' · '+other.name:' · '+person.age+'세');
  const detail=other?'친구와 2:2':person.area+' · '+person.tags.slice(0,2).join(' · ');
  return btn('<span class="duo">'+avatar(person,52)+(other?avatar(other,44):'')+'</span><span class="grow"><strong>'+title+'</strong><small>'+detail+'</small></span>'+(opened.includes(id)?'<span class="seen">열어봄</span>':'')+icon('ChevronRight',17),'candidate:'+id,'wide option applicant')
 }).join('');
 sheet('나와 함께하고 싶은 돌멩이','<div class="surface"><b>'+esc(o.title)+'</b><p class="small">'+tripTime(o)+'</p></div>'+(ids.length?
  '<div><div class="spread"><h3>'+ids.length+(o.team?'팀이':'명이')+' 함께하고 싶어 해요</h3><small>나만 볼 수 있어요</small></div>'+list+'</div><p class="small">마음이 가는 '+(o.team?'팀과':'돌멩이와')+' 이야기를 시작해 보세요. 선택한 상대와만 대화가 열려요.</p>':calm('아직 신청이 없어요.')),()=>detail(o))
}
function candidate(o,id){
 if(!applicants(o).includes(id))return inbox(o);
 if(!o.team){
  // Opening a one-to-one application turns the applicant around right away.
  const p=users[id];state.opened??={};const seenBy=state.opened[o.id]??=[];if(!seenBy.includes(id))seenBy.push(id);save();
  pending={pid:id,route:'host',trip:o};
  return sheet(p.name+'님이 돌아봤어요',portrait(p,true)+'<div class="center"><h2>'+p.name+' · '+p.age+'세</h2><p>'+p.bio+'</p></div><p class="quote said">“'+notes[id]+'”</p>'+btn('함께할래요','startChat','primary','MessageCircle')+btn('다른 돌멩이도 보기','inbox','quiet'),()=>inbox(o))
 }
 const people=o.team?[users[id],users[partnerOf(o,id)]]:[users[id]];
 const seen=state.opened?.[o.id]?.includes(id);
 sheet(o.team?'함께 신청한 두 사람':'나들이 신청',people.map(u=>row(avatar(u,62),'<div class="grow"><h3>'+u.name+' · '+u.age+'세</h3><small>'+u.bio+'</small></div>')).join('')+
  '<div class="surface"><b>'+people[0].name+'님의 한마디</b><p>'+notes[id]+'</p></div>'+
  '<p class="small">'+(seen?'이미 서로 얼굴을 공개했어요.':o.team?'두 팀이 동의하면 네 명의 얼굴이 함께 보여요.':'신청을 열면 두 사람의 얼굴이 서로에게 공개돼요.')+'</p>'+
  btn(seen?'사진 다시 보기':o.team?'동의하고 신청 열어보기':'신청 열어보기','host:'+id)+btn('신청 목록으로','inbox','quiet'),()=>inbox(o))
}
function openApplicant(o,id){
 if(!applicants(o).includes(id))return inbox(o);
 state.opened??={};state.opened[o.id]??=[];
 if(!state.opened[o.id].includes(id)){state.opened[o.id].push(id);save()}
 return match(id,'host',o)
}

function match(id,route,o=null,theyFirst=false){
 let p=users[id];if(state.blocked.includes(id)||o&&state.withdraw.includes(o.id))return toast('현재 연결할 수 없어요.');
 let existing=state.chats.find(c=>!c.left&&c.pid===id&&c.trip?.id===o?.id);if(existing)return room(existing.id);
 Sound.play('match');
 pending={pid:id,route,trip:o};let agree=route==='official';
 // An interest that was cancelled meanwhile only comes back once the two really start talking.
 if(o&&!o.mine&&state.joined[o.id]){state.joined[o.id].match=id;save()}
 sheet(agree||route==='sail'?'서로 마음이 닿았어요!':route==='member'&&!o?.team?'서로 얼굴을 확인했어요':'돌멩이가 돌아봤어요','<div class="photos">'+[p,me,...(o?.team?[users[partnerOf(o,id)],users[6]]:[])].map(face).join('')+'</div><p>'+(agree?'두 사람 모두 ‘이야기할래요’를 선택하면 대화가 열려요.':theyFirst?esc(p.name)+'님이 먼저 물수제비를 던져뒀어요. 그래서 바로 마음이 닿았어요.':route==='sail'?'서로 물수제비를 던져 정박했어요.':route==='host'?'함께할 상대를 선택하면 대화방이 열려요.':'올린 사람이 함께할 상대를 선택하면 대화방이 열려요.')+'</p>'+btn(agree?'이야기할래요':route==='member'?'올린 사람의 선택 체험하기':route==='host'?'함께할래요':'대화 시작하기','startChat','primary','MessageCircle')+(route==='host'?btn('다른 돌멩이도 보기','inbox','quiet'):o&&!o.mine?btn('조용히 빠지기','withdraw','quiet'):''),route==='host'?()=>inbox(o):null)
}

const getChat=()=>state.chats.find(c=>c.id===threadId),statusName=['약속 정하기','도착 체크','만남 인증','보물상자','애프터','나들이 완료'];
// One person, one conversation. Each outing keeps its own plan, and the plans share a single log.
// A two-on-two is a room of four, so it stays apart.
const threadOf=(pid,team=false)=>state.chats.filter(c=>!c.left&&c.pid===pid&&!!c.trip?.team===!!team),mates=c=>c.trip?.team?[c]:threadOf(c.pid);
// A saved log comes back as separate copies, and older versions kept separate rooms. Tie them together again.
function joinThreads(){
 for(const pid of new Set(state.chats.map(c=>c.pid))){
  let all=threadOf(pid);if(all.length<2)continue;
  const same=all.every(c=>JSON.stringify(c.log)===JSON.stringify(all[0].log)),log=same?all[0].log:[...all].reverse().flatMap((c,i)=>i&&c.trip?[[2,c.trip.title],...c.log]:c.log);
  const idle=all.filter(c=>!c.trip&&!c.stage);if(idle.length<all.length)state.chats=state.chats.filter(c=>!idle.includes(c));
  else state.chats=state.chats.filter(c=>c===idle[0]||!idle.includes(c));
  threadOf(pid).forEach(c=>c.log=log)
 }
}
joinThreads();
function createChat(pid,trip,route){
 if(trip&&!trip.mine)(state.joined[trip.id]??={}).match=pid;
 state.throws=state.throws.filter(t=>!(t.pid===pid&&t.trip===(trip?.id??null)));
 if(!trip)state.received=state.received.filter(r=>r.pid!==pid);
 const known=trip?.team?[]:threadOf(pid),word=!trip?[]:route==='member'&&myWord(trip)?[[1,myWord(trip)]]:route==='host'&&!trip.team&&notes[pid]?[[0,notes[pid]]]:[];
 if(known.length){
  if(!trip)return known[0];
  const log=known[0].log,open=known.find(c=>!c.trip&&!c.stage);
  log.push([2,trip.title],...word,[0,'이 나들이도 같이 가요! '+trip.area+'에서 만날 날이 기대돼요.']);
  if(open)return Object.assign(open,{trip,shown:false});
  const c={pid,trip,route,id:String(Date.now()+state.chats.length),stage:0,log};state.chats.unshift(c);return c
 }
 const c={pid,trip,route,id:String(Date.now()+state.chats.length),stage:0,log:[...word,[0,trip?'반가워요! '+trip.area+'에서 같이 만날 날이 기대돼요.':'안녕하세요! 섬 구경은 즐거우셨어요? 같이 가보고 싶은 곳 있으세요?']]};
 state.chats.unshift(c);return c
}
function startChat(){
 if(!pending)return;
 const {pid,trip,route}=pending;pending=null;
 const c=createChat(pid,trip,route);save();room(c.id)
}

// Everything that needs an answer lives in one mailbox, opened from the floating button.
let mailTab='talk',lastPass=null;
const chatOf=o=>state.chats.find(c=>!c.left&&c.trip?.id===o.id&&!state.blocked.includes(c.pid)),
 gifts=()=>state.received.filter(r=>!state.blocked.includes(r.pid)),
 ownTrips=()=>[...state.posts,sampleTrip],
 newApplicants=o=>!chatOf(o)&&applicants(o).length&&!state.inboxSeen?.includes(o.id);
// Once we are talking, an outing lives in the inbox. After the day itself it comes back as a memory.
const talking=o=>{const c=chatOf(o);return !!c&&talkStatus(c)===TALKING},been=()=>state.chats.filter(c=>c.stage>=3&&!state.blocked.includes(c.pid));
function ago(at){const m=Math.floor((Date.now()-at)/60000);return m<2?'방금':m<60?m+'분 전':m<1440?Math.floor(m/60)+'시간 전':Math.floor(m/1440)+'일 전'}
function mailCounts(){
 const fresh=state.chats.filter(c=>c.fresh&&!c.left&&!state.blocked.includes(c.pid));
 return {talk:new Set(fresh.map(c=>mates(c)[0])).size,act:gifts().filter(r=>!r.seen).length+state.throws.filter(t=>replied(t)&&!t.back&&!state.blocked.includes(t.pid)).length}
}
// An accepted outing is news until its page has been opened once.
const justAccepted=c=>!!(c.trip&&c.fresh&&!c.shown),
 tripNews=()=>state.chats.filter(c=>!c.left&&!state.blocked.includes(c.pid)&&justAccepted(c)).length+ownTrips().filter(newApplicants).length;
function updateTripDot(){
 const bar=$('#tabs .tabBar');if(bar)bar.outerHTML=tabBar();
 $('.homeDock [data-do="go:feed"]')?.classList.toggle('hasNews',!!tripNews())
}
function updateFab(){
 const n=mailCounts(),sum=n.talk+n.act,el=$('#fab');
 el.innerHTML=icon('MessageCircle',28)+(sum?'<b>'+(sum>99?'99+':sum)+'</b>':'');el.setAttribute('aria-label','대화함'+(sum?', 새 소식 '+sum+'개':''));updateTripDot()
}
function refreshMail(){
 updateFab();
 if($('#shade').hidden||!$('#shade').classList.contains('mail'))return;
 const y=$('.sheetContent').scrollTop;mailbox();$('.sheetContent').scrollTop=y
}
function openMail(which){
 const via=roomVia;roomVia='';
 if(tab==='chat'){go(lastBase);if(via==='news'&&!which)return notices(newsScroll);if(via==='trips'&&!which){$('#page').scrollTop=tripsAt;return}which??='talk'}
 // Open on the side that has something new.
 const n=mailCounts();
 mailbox(which??(n.talk?'talk':n.act?'act':mailTab))
}
function mailbox(which=mailTab){
 mailTab=which;
 const n=mailCounts(),seg=(k,t)=>'<button type="button" role="tab" aria-selected="'+(mailTab===k)+'" data-do="mailTab:'+k+'">'+t+(n[k]?'<i>'+n[k]+'</i>':'')+'</button>';
 sheet('대화함','<div class="seg" role="tablist">'+seg('talk','대화')+seg('act','활동')+'</div>'+(mailTab==='talk'?mailTalk():mailAct()));
 $('#shade').classList.add('mail')
}
const mailRow=(pic,title,note,end,cmd,dot=false)=>btn(pic+'<span class="grow"><strong><span class="cut">'+title+'</span>'+(dot?'<i class="newDot" aria-label="새 소식"></i>':'')+'</strong><small>'+note+'</small></span>'+(end||icon('ChevronRight',18)),cmd,'wide option mailRow'),
 mark=(t,cl='')=>'<span class="mark '+cl+'">'+t+'</span>',
 mailPart=(title,rows,none='',side='')=>'<section class="mailPart"><div class="spread"><h3>'+title+'</h3>'+(side?'<small>'+side+'</small>':'')+'</div>'+(rows.join('')||calm(none,true))+'</section>',
 nameAge=p=>esc(p.name)+' · '+p.age+'세';
const daysLeft=c=>{const t=c.date||(!c.trip||c.trip.official?'':tripTime(c.trip)),i=t?dates.findIndex((_,i)=>t.startsWith(day(i))):-1;return i<0?null:i};
const tripDay=c=>(c.date||(c.trip&&!c.trip.official?tripTime(c.trip):'')).replace(/ \d+:\d+$/,'');
// The room opens on what is new, then on the closest outing still ahead.
const mainPlan=all=>[...all].sort((a,b)=>!!b.fresh-!!a.fresh||(a.stage>=3)-(b.stage>=3)||(daysLeft(a)??90)-(daysLeft(b)??90))[0],
 plansLeft=c=>mates(c).filter(m=>m!==c&&m.stage<3).length;
function mailTalk(){
 const seen=new Set(),talks=state.chats.filter(c=>!c.left&&!state.blocked.includes(c.pid)&&!seen.has(mates(c)[0])&&seen.add(mates(c)[0])).map(c=>mainPlan(mates(c)));
 return talks.length?'<div>'+talks.map(c=>mailRow(avatar(users[c.pid],50),(c.trip?.team?esc(users[c.pid].name)+' 외 2명':nameAge(users[c.pid])),esc(c.log.at(-1)[1])+(c.trip?'</small><small class="mailTrip">'+icon('Compass',14)+'<span class="cut">'+esc(c.trip.title)+'</span>'+(tripDay(c)?'<span>· '+esc(tripDay(c))+'</span>':'')+(plansLeft(c)?'<span>외 '+plansLeft(c)+'개</span>':''):''),mark(statusName[c.stage]),'room:'+c.id,mates(c).some(m=>m.fresh))).join('')+'</div>':
  calm('아직 열린 대화가 없어요.<br>서로 마음이 닿으면 여기서 이야기해요.')
}
function mailAct(){
 const got=gifts(),sent=state.throws.map((t,i)=>[t,i]).filter(([t])=>!state.blocked.includes(t.pid));
 return mailPart('내가 받은 물수제비'+(got.length?' <em>'+got.length+'</em>':''),got.map(giftRow),'아직 도착한 물수제비가 없어요.',got.length?'나만 볼 수 있어요':'')+
  mailPart('내가 보낸 물수제비'+(sent.length?' <em>'+sent.length+'</em>':''),sent.map(([t,i])=>mailRow(avatar(users[t.pid],50),nameAge(users[t.pid]),t.skips?t.skips+'번 통통 튀어 닿았어요':'물수제비가 닿았어요',replied(t)?mark('답이 왔어요','on'):mark('기다리는 중'),'thrown:'+i)),'항해를 떠나 마음에 드는 섬에 던져보세요.')
}
// Three plain groups: what I applied to, what I posted, where I have been. An agreed one stays in its group.
function myTrips(){
 const type=o=>(o.official?'가고 싶어요':(o.team?'2:2':'1:1')+' 나들이'),
  // The kind and the day share one line; who it is with sits next to the status.
  lines=(o,t,note)=>type(o)+(t?' · '+t:'')+'</small><small>'+note,who=c=>esc(users[c.pid].name)+'님과 함께',when=(o,c)=>c?.date?esc(c.date):o.official?'날짜 정하는 중':tripTime(o),
  over=o=>state.chats.some(c=>c.trip?.id===o.id&&c.stage>=3),
  agreed=(o,c)=>mailRow(photo(o.pic,'mailPic'),esc(o.title),lines(o,when(o,c),who(c)),mark('수락됐어요','on'),'trip:'+o.id,justAccepted(c)),
  order=o=>{const c=chatOf(o);return c?daysLeft(c)??90:100};
 const applied=catalog().filter(o=>!o.mine&&!over(o)&&!state.withdraw.includes(o.id)&&(state.joined[o.id]||chatOf(o))).sort((a,b)=>order(a)-order(b)).map(o=>{
  const c=chatOf(o),pic=photo(o.pic,'mailPic');if(c)return agreed(o,c);
  if(o.official){const n=matchedPeople(o).length;return mailRow(pic,esc(o.title),lines(o,state.joined[o.id].days?.length?pickedDays(o).replace(' 가능',''):'',n?'날짜 맞는 사람 '+n+'명':'날짜 맞는 사람을 찾아요'),mark(n?'둘러보기':'찾는 중',n?'soft':''),'trip:'+o.id)}
  // Nobody real answers in the demo, so the answer can be fetched from here.
  return '<div class="waiting">'+mailRow(pic,esc(o.title),lines(o,tripTime(o),esc(users[o.host].name)+'님'),mark(WAITING),'trip:'+o.id)+btn('체험 · 지금 답 받아보기','demoAnswer:'+o.id,'demoLink','Sparkles')+'</div>'
 });
 const posted=ownTrips().filter(o=>!over(o)).map(o=>{
  const c=chatOf(o),ids=applicants(o);if(c)return agreed(o,c);
  return mailRow(photo(o.pic,'mailPic'),esc(o.title),lines(o,tripTime(o),ids.length+(o.team?'팀이':'명이')+' 함께하고 싶어 해요'),mark('확인하기','on'),'applicants:'+o.id,newApplicants(o))
 });
 return mailPart('신청한 나들이',applied,'마음에 드는 나들이에 신청해 보세요.')+mailPart('내가 올린 나들이',posted,'함께하고 싶은 나들이를 올려 보세요.')+
  (been().length?mailPart('다녀온 나들이',been().map(c=>mailRow(c.trip?photo(c.trip.pic,'mailPic'):avatar(users[c.pid],50),esc(c.trip?.title||'우리의 첫 나들이'),c.trip?lines(c.trip,esc((c.date||'').replace(/ \d+:\d+$/,'')),who(c)):esc(tripDay(c))+'</small><small>'+who(c),c.left?' ':'',c.left?'':'room:'+c.id))):'')
}
// Stones that reached my beach. A new one first skips in, once, the next time I am home with nothing else going on.
const waitingStones=()=>gifts().filter(r=>!r.back),landedStones=()=>waitingStones().filter(r=>r.landed);
const basketKey=()=>landedStones().map(r=>r.pid+(r.seen?'':'*')).join()+'/'+state.boxes;
let basketShown='',arriving=null,giftFrom='';
function markBasket(){
 basketShown=basketKey();
 if(!who&&!editor){const home=$('#pins .pin.home'),box=$('#pins .pin.chest');if(home){home.title='섬 꾸미기';home.setAttribute('aria-label','섬 꾸미기')}if(box){box.textContent=state.boxes;box.setAttribute('aria-label','보물상자 '+state.boxes+'개')}}
 const pin=$('#pins .pin.gift');if(!pin)return;
 const all=landedStones(),fresh=all.filter(r=>!r.seen).length,text=(fresh>99?'99+':fresh)+'명이 호감을 보냈어요';
 pin.classList.toggle('say',!!fresh);
 if(fresh){pin.innerHTML='<span class="pinSay">'+text+'</span>';pin.setAttribute('aria-label',text)}
 else{pin.textContent=all.length>99?'99+':all.length;pin.setAttribute('aria-label','도착한 물수제비 '+all.length+'개')}
}
function refreshBasket(){Island.show(scenery(),wearing(),null,false);markBasket()}
function stonesLanded(){for(const r of arriving||[])r.landed=true;arriving=null;save()}
setInterval(()=>{
 // Left home halfway through: they are in the basket by the time I am back.
 if(arriving&&!Island.arriving())stonesLanded();
 if(arriving||who||tab!=='island'||tour||!coachSeen().tour||$('#sea').hidden||!coachFree())return;
 const next=waitingStones().filter(r=>!r.landed);
 if(next.length){
  arriving=next;
  const have=Math.min(3,landedStones().length),on=(kind,n)=>{
   if(kind==='skip')Sound.play('skip',n);
   if(kind==='in')Sound.play('basket'),pop('heartPop',icon('Heart',28),[-1.75,1.9,3.72]);
   if(kind==='done'){stonesLanded();refreshBasket()}
  };
  if(reduceMotion()||!Island.arrive(have,Math.min(3,next.length),on)){stonesLanded();refreshBasket()}
 }else if(basketKey()!==basketShown)refreshBasket()
},700);
const giftRow=r=>mailRow(avatar(users[r.pid],50),nameAge(users[r.pid]),r.back?'서로 마음이 닿았어요':r.skips+'번 통통 튀어 왔어요 · '+ago(r.at),r.back?mark('대화 열기','on'):'','gift:'+r.pid,!r.seen);
function openBasket(){
 const all=landedStones();giftFrom='basket';
 if(!all.length)return toast('물수제비가 오면 이 바구니에 담겨요.');
 if(all.length===1)return openGift(all[0].pid,'basket');
 sheet('호감을 보낸 '+all.length+'명','<div class="newsList">'+all.map(r=>giftRow(r).replace('data-do="gift:','data-do="basketGift:')).join('')+'</div>')
}
// Back to wherever the stone was picked up: the basket, or the inbox.
function leaveGift(){
 if(giftFrom!=='basket')return mailbox('act');
 landedStones().length?openBasket():close()
}
function openGift(pid,from='mail'){
 giftFrom=from;readNews('gift',pid);
 const r=state.received.find(x=>x.pid===pid),p=users[pid];if(!r)return leaveGift();
 if(!r.seen){r.seen=true;save()}
 if(r.back)return match(pid,'sail');
 sheet(esc(p.name)+'님이 돌아봤어요',aboutPerson(p,true)+btn('나도 물수제비 던지기','throwBack:'+pid,'primary','Waves')+btn('정중히 거절하기','letPass:'+pid,'quiet'),from==='basket'&&landedStones().length<2?null:leaveGift)
}
// Their stone came to my island, so I answer from my own shore, toward the boat they came on.
function throwBack(pid){
 if(state.blocked.includes(pid))return toast('현재 연결할 수 없어요.');
 tab='island';wide=false;visit(0,'');endGreet();
 if(!openToss(false,users[pid],true))return answered(pid);
 toss.reply=pid;aimUI(users[pid])
}
function answered(pid,theyFirst=false){
 const gift=state.received.find(r=>r.pid===pid);if(gift)gift.back=gift.seen=true;
 save();endThrow();hud();match(pid,'sail',null,theyFirst)
}
// The other side gets their answer once the undo window closes.
function letPass(pid){
 const i=state.received.findIndex(r=>r.pid===pid);if(i<0)return;
 lastPass=[state.received[i],i];state.received.splice(i,1);
 save();
 // Watch it from my own island: my pebble turns away, their stone sinks and the rain finds their boat.
 tab='island';wide=false;visit(0,'');endGreet();
 const name=users[pid].name;let finished=false;
 const done=()=>{
  if(finished)return;finished=true;endThrow();hud();
  leaveGift();toast(name+'님의 물수제비를 거절했어요.',['되돌리기','undoPass'])
 };
 if(!openToss(true,users[pid]))return done();
 toss.mode='fly';toss.back=done;toss.no=true;
 $('#hud').innerHTML='<div class="throwUI flying"><div class="throwTop"><span class="throwTitle" role="status">'+esc(name)+'님에게 답하는 중이에요</span></div></div>';
 $('.throwUI').onclick=done;
 toss.timer=setTimeout(()=>Island.decline(),700)
}
function acceptedBy(o){
 createChat(o.host,o,'member').fresh=true;save();toast(users[o.host].name+'님이 신청을 수락했어요.');addNews('accept',{pid:o.host,title:o.title});refreshApplications();refreshMail()
}
function undoPass(){
 if(!lastPass)return;
 state.received.splice(lastPass[1],0,lastPass[0]);lastPass=null;$('#toast').className='';save();refreshMail()
}
// Sample hosts accept an application after a while, but never in the middle of something.
setInterval(()=>{
 if(toss||sailStep||editor||!$('#shade').hidden&&!$('#shade').classList.contains('mail'))return;
 const o=catalog().find(o=>!o.official&&!o.mine&&Date.now()-(state.joined[o.id]?.at||Infinity)>20000&&!chatOf(o)&&!state.withdraw.includes(o.id));
 if(!o)return;
 acceptedBy(o)
},2500);
// Everyone whose face is open in this chat: two people, or both teams of two.
const roomPeople=c=>[users[c.pid],...(c.trip?.team?[users[partnerOf(c.trip,c.pid)]]:[]),me,...(c.trip?.team?[users[6]]:[])];
function room(id){
 if(newsOpening){roomVia='news';newsOpening=false}
 // Opened straight from the outings, a chat goes back to that same spot instead of the inbox.
 else if(tab==='feed'&&$('#sea').hidden&&($('#shade').hidden||!$('#shade').classList.contains('mail'))){roomVia='trips';tripsAt=$('#page').scrollTop}
 close();stopTravel();threadId=String(id);let c=getChat();if(!c||c.left||state.blocked.includes(c.pid))return go('chat');
 if(tab!=='chat')lastBase=tab==='feed'&&$('#sea').hidden?'feed':'island';
 if(mates(c).some(m=>m.fresh)){mates(c).forEach(m=>m.fresh=false);save()}
 readNews('accept',c.pid);
 tab='chat';who=0;header();Island.hide();$('#sea').hidden=true;$('#page').hidden=false;
 let p=users[c.pid];lastPerson=c.pid;const first=mates(c).at(-1);
 $('#page').innerHTML='<div class="thread"><header>'+ib('ChevronLeft','go:chat',roomVia==='news'?'알림으로':roomVia==='trips'?(feedView==='mine'?'내 나들이로':'나들이로'):'대화함으로')+btn(avatar(p,41)+'<span class="cut">'+p.name+(c.trip?.team?' 외 2명':'')+'</span>'+(c.trip?.team?'':'<small class="roomAge">'+p.age+'세</small>'),'seeFace','grow wide')+ib('Ellipsis','roomMenu','대화방 메뉴')+'</header><div class="surface stack"><div class="spread">'+(c.trip?photo(c.trip.pic,'mailPic'):'')+'<div class="grow"><b class="cut">'+esc(c.trip?.title||'우리의 첫 나들이')+'</b><p class="small">'+(c.date?esc(c.date+' · '+c.spot):c.trip&&!c.trip.official?esc(tripTime(c.trip)+' · '+c.trip.area):'공개된 장소에서 편하게 만나요.')+'</p></div>'+btn(statusName[c.stage],'stage','primary sm')+'</div>'+mates(c).filter(m=>m!==c&&m.stage<3).map(m=>btn(icon('Compass',16)+'<span class="cut">'+esc(m.trip?.title||'우리의 첫 나들이')+'</span><small>'+esc(tripDay(m)||'날짜 정하는 중')+'</small>'+icon('ChevronRight',16),'room:'+m.id,'otherPlan')).join('')+'</div><div class="messages" aria-live="polite"><div class="opened"><div>'+roomPeople(c).map(u=>btn(photo(u.pic),'zoom:'+(u.id||0),'','',u.name+'님 사진 크게 보기')).join('')+'</div><b>'+(first.trip?.mine?p.name+'님의 신청을 수락했어요':first.route==='member'?p.name+'님이 신청을 수락했어요':'서로 마음이 닿았어요')+'</b><small>대화방이 열렸어요. 만날 약속을 정해보세요.</small></div>'+c.log.map(([self,s])=>self===2?'<div class="planLine">'+icon('Compass',15)+'<span>‘'+esc(s)+'’ 나들이도 함께해요</span></div>':'<div class="bubble '+(self?'self':'')+'">'+esc(s)+'</div>').join('')+'</div><div class="composer row"><textarea id="message" class="grows" rows="1" maxlength="300" placeholder="메시지 보내기" aria-label="메시지"></textarea>'+ib('Send','send','메시지 전송','primary')+'</div></div>';
 $('#message').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)send()};$('.messages').scrollTop=$('.messages').scrollHeight
}
function send(){
 let c=getChat(),msg=val('message');if(!msg)return;
 c.log.push([1,msg]);let rx=/안녕|반가/.test(msg)?'저도 반가워요! 저는 요즘 '+users[c.pid].obs+'에 빠져 있어요.':/언제|어디|시간|약속/.test(msg)?'좋아요. 위에서 시간과 장소를 정해 봐요.':c.stage===0?'좋아요! 우리 언제 만날까요?':'좋아요, 그날 즐겁게 보내요!';
 c.log.push([0,rx]);save();room(c.id);$('#message').focus()
}
function stage(){
 let c=getChat(),o=c.trip,p=users[c.pid],options=o?.official?overlap(p.id,state.joined[o.id]?.days):dates.map((_,i)=>i);
 if(c.stage===0){
 let fixed=o&&!o.official;
 return sheet('약속 정하기',(fixed?'<div class="surface"><b>'+tripTime(o)+'</b></div>':whenRow(sel('겹치는 날짜','dateChoice',options.map(day)),'at',o?.time||'14:00'))+field('공개된 만남 장소','place',o?.area||'석촌호수 서호 입구')+'<small>'+(o?.team?'우리 팀과 상대 팀 전원이 동의하면 확정돼요.':'서로 장소와 시간에 동의하면 약속이 확정돼요.')+'</small>'+btn('약속 확정하기','confirm')+btn('조용히 빠지기','leave','quiet'))
 }
 if(c.stage===1)return sheet('약속 장소에 도착했나요?','<h3>'+esc(c.spot)+'</h3><p>'+esc(c.date)+'</p>'+btn('도착했어요','arrive')+btn('약속 정보 복사','copyDate','secondary','Copy')+btn('도움이 필요해요','safety:'+c.pid,'quiet'));
 if(c.stage===2)return sheet('함께 만났나요?','<p>두 사람 모두 만남을 확인하면 각자 보물상자를 받아요.</p>'+btn('만남 인증하기','verify','primary','CheckCheck')+btn('만나지 못했어요','safety:'+c.pid,'quiet'));
 if(c.stage===3)return sheet('나오길 잘했어요!','<div class="medal">'+art.box+'</div><h2 class="center">보물상자를 받았어요</h2><p class="center small">애프터를 선택하지 않아도 보상은 그대로예요.</p>'+btn('보물상자 열기','claim')+btn('먼저 애프터 고르기','after','secondary'));
 if(c.stage===4)return after();
 sheet('나들이를 마쳤어요','<p>'+esc(c.ending)+'</p>'+btn('보물상자 보기','rewards')+btn('대화로 돌아가기','close','quiet'))
}
function after(){
 let c=getChat();sheet('다시 만나고 싶나요?','<p>각자 비공개로 골라요. 서로 선택한 경우에만 알려드려요.</p>'+[c.pid,...(c.trip?.team?[partnerOf(c.trip,c.pid)]:[])].map(id=>btn(avatar(users[id],40)+users[id].name+'님과 한 번 더','again:'+id,'wide option')).join('')+btn('여기까지 할래요','again:0','quiet'))
}
function finish(id){
 let c=getChat();if(c.stage!==4)return;
 c.ending=id?'서로 다시 만나고 싶어 해요!':'함께한 하루가 기록됐어요.';c.stage=5;save();
 if(id&&c.trip?.team){pending={pid:id,trip:null,route:'after'};startChat()}else room(c.id);
 toast(c.ending)
}
function changeStage(cmd){
 let c=getChat(),o=c.trip;
 if(cmd==='confirm'&&c.stage===0){
 if(!val('place')||$('#at')&&!val('at'))return toast('시간과 장소를 입력해 주세요.');
 c.spot=val('place');c.date=o&&!o.official?tripTime(o):val('dateChoice')+' '+val('at');c.log.push([0,c.date+'에 '+c.spot+'에서 만나요!']);c.stage=1
 }else if(cmd==='arrive'&&c.stage===1){c.stage=2;c.log.push([0,'저도 도착했어요!'])}
 else if(cmd==='verify'&&c.stage===2){c.stage=3;state.boxes++;addNews('box');if(o?.team&&!state.friendPrize){state.boxes++;state.friendPrize=true}c.log.push([0,'오늘 즐거웠어요. 조심히 들어가세요!'])}
 else if((cmd==='claim'||cmd==='after')&&c.stage===3)c.stage=4;
 else return;
 save();room(c.id);if(cmd==='verify'||cmd==='after')stage();if(cmd==='claim')return state.boxes?openBox():rewards()
}
// How to use the island, told as the two ways of meeting someone.
const guideFlows=[
 ['내 섬에서',[['stone','돌멩이 누르기','내 돌멩이를 누르면 모양과 색을 꾸며요. 다른 섬에서는 돌멩이를 누르면 사진이 보여요.']]],
 ['나들이로 만나기',[
  ['outing','나들이 가기','전시, 산책, 공방처럼 하고 싶은 걸 고르고 함께 갈 사람을 찾아요.'],
  ['mine','내 나들이','신청한 나들이와 내가 올린 나들이, 다녀온 나들이를 여기서 봐요.']]],
 ['항해로 만나기',[
  ['voyage','항해 떠나기','배를 타고 다른 사람의 섬을 구경해요.'],
  ['throw','물수제비 던지기','마음에 들면 꾹 눌러 힘을 모으고, 밝은 곳에서 손을 떼요.'],
  ['inbox','대화함','보낸 물수제비와 받은 물수제비를 여기서 봐요. 서로 던지면 대화가 열려요.']]]
];
function guide(){
 sheet('섬 조작 방법',guideFlows.map(([name,steps])=>'<section class="guideFlow"><h2>'+name+'</h2><ol class="guide">'+steps.map(([pic,t,d],i)=>'<li><img src="guide/'+pic+'.webp?v=10" width="720" height="327" alt=""><h3>'+(steps.length>1?'<span>'+(i+1)+'</span>':'')+t+'</h3><p>'+d+'</p></li>').join('')+'</ol></section>').join('')+
  '<div class="surface guideMove"><b>섬 움직이기</b><p>한 손가락으로 돌리고, 두 손가락으로 확대해요. 빈 땅을 누르면 돌멩이가 따라가요.</p>'+btn('처음 시점으로','origin','secondary sm','LocateFixed')+'</div>'+btn('닫기','close','quiet'))
}
function roomMenu(){
 const c=getChat(),p=users[c.pid];lastPerson=c.pid;
 sheet('대화방 메뉴','<div>'+opt('TreePalm',esc(p.name)+'의 섬 구경하기','','roomIsland')+opt('Flag','신고하기','불편한 행동 또는 노쇼','report')+opt('Ban','차단하기','상대의 섬과 대화를 숨겨요.','block')+'</div><div class="leaveRow">'+opt('LogOut','대화방 나가기','','leave')+'</div><small>신고하거나 차단해도 상대에게 알리지 않아요. 체험에서는 이 브라우저에만 남아요.</small>')
}
function safety(id){
 lastPerson=id||who||lastPerson;
 sheet('도움과 안전','<p>이 메뉴를 열어도 상대에게 알리지 않아요.</p><small>체험에서는 신고나 차단 정보가 이 브라우저에만 남아요.</small><div>'+opt('Flag','신고하기','불편한 행동 또는 노쇼','report')+opt('Ban','차단하기','상대의 섬과 대화를 숨겨요.','block')+(tab==='chat'?opt('LogOut','약속 취소 및 나가기','안전상의 이유로 언제든 나갈 수 있어요.','leave'):'')+'</div>')
}
function leave(){
 let c=getChat();if(!c)return;
 for(const m of mates(c)){m.left=true;if(m.trip&&!m.trip.mine){state.withdraw.push(m.trip.id);delete state.joined[m.trip.id]}}
 save();if(roomVia!=='trips')roomVia='';go('chat');toast('대화에서 나왔어요.')
}

function dispatch(cmd){
 let [a,b]=cmd.split(':'),id=Number(b),p=users[who],o=selection,c=getChat();
 if(editor&&!['saveEd','discard','quit','turn','remove','undo','redo','arrange','clearAll','edTab','lookTab','shape','rock','wear','roof','roofSet','item','cam','close','back','go','zoom','zoomClose','editProfile','nickIdea','saveProfile','pickDay','cropDone','cropBack','saveDaily','saveSong','preview','previewEnd','previewMe',...editor.preview?['daily','song']:[]].includes(a))return toast('꾸미기를 먼저 저장해 주세요.');
 switch(a){
 case 'close':return close();
 case 'zoom':return zoomPhoto(id);
 case 'zoomClose':return unzoom();
 case 'back':return backFn?.();
 case 'go':if(b!=='chat')leftAt=null;if(b==='feed'){feedView='browse';browseTop=0}return go(b);
 case 'feedView':if(feedView==='browse')browseTop=$('#page').scrollTop;feedView=b;header();feed();$('#page').scrollTop=b==='browse'?browseTop:0;return;
 case 'cam':return Island.controls(b);
 case 'wide':wide=!wide;return hud();
 case 'guide':return guide();
 case 'origin':close();return Island.controls('reset');
 case 'edit':return begin();
 case 'prize':begin();return addProp(id);
 case 'item':if(performance.now()-pulledAt<350)return;return addProp(id);
 case 'edTab':editor.wear=!!id;editor.idx=-1;refreshEd();$('.rail').scrollLeft=0;return;
 case 'lookTab':lookTab=b;if(!editor)return dress();refreshEd(false);$('.rail').scrollLeft=0;return;
 case 'shape':case 'rock':if(!editor){stoneDraft.look[a]=id;return dress()}if((editor.look[a]??0)===id)return;undoPoint();editor.look[a]=id;return refreshEd();
 case 'wear':if(!editor){changeLook(stoneDraft.look,id);return dress()}undoPoint();changeLook(editor.look,id);return refreshEd();
 case 'undo':return timeTravel('past','future');
 case 'redo':return timeTravel('future','past');
 case 'arrange':undoPoint();editor.items=layout(0);editor.idx=-1;refreshEd();return toast('추천 배치로 놓았어요.');
 case 'clearAll':if(!editor.items.length)return toast('이미 비어 있어요.');undoPoint();editor.items=[];editor.idx=-1;refreshEd();return toast('소품을 모두 치웠어요.',['되돌리기','undo']);
 case 'turn':undoPoint();editor.items[editor.idx][3]+=Math.PI/4;return refreshEd();
 case 'remove':undoPoint();editor.items.splice(editor.idx,1);editor.idx=-1;return refreshEd();
 case 'roof':return sheet('지붕 색 고르기',swatches(roofs,'roofSet',editor.roof));
 case 'roofSet':close();undoPoint();editor.roof=roofs[id];return refreshEd();
 case 'quit':return quitEdit();
 case 'saveEd':{const changed=!sameLook(me.look,editor.look);state.items=editor.items;state.roof=editor.roof;me.look=editor.look;save();editor=null;go(b||'island');if(changed)header();return toast(changed?'섬과 돌멩이를 저장했어요.':'섬을 저장했어요.')}
 case 'discard':editor=null;return go(b||'island');
 case 'profile':return profile();
 case 'editProfile':return editProfile();
 case 'nickIdea':return suggestNick();
 case 'saveProfile':{
 const t=pickedTastes();
 const name=readNick(),bad=nickProblem(name);
 if(name&&bad){showNick();$('#nickname').focus();return toast(bad)}
 if(!name||!val('intro'))return toast('닉네임과 소개를 입력해 주세요.');
 if(!t.length)return toast('좋아하는 것을 하나 이상 골라 주세요.');
 Object.assign(me,{name,bio:val('intro'),tags:t});state.free=val('free');save();if(editor){close();hud()}else go('island');return toast('프로필을 저장했어요.')}
 case 'preview':return preview(true);
 case 'previewEnd':return preview(false);
 case 'previewMe':return point('me');
 case 'pickDay':shot.pic=id<0?shot.mine:id;all('.picGrid button').forEach(el=>el.setAttribute('aria-checked',String(el.dataset.do===cmd)));return;
 case 'cropDone':return cropDone();
 case 'cropBack':return editDaily(false);
 case 'editDaily':return editDaily();
 case 'editSong':return editSong();
 case 'saveDaily':me.photo=shot.pic;me.story=val('story')||'평범한 하루의 기록';save();close();return toast('일상 사진을 바꿨어요.');
 case 'saveSong':me.obs=val('obs')||'새로운 취향 찾기';save();close();return toast('요즘 빠진 것을 바꿨어요.');
 case 'daily':return sheet('요즘 일상',photo(p.photo)+'<p>'+esc(p.story)+'</p>'+(who||editor?.preview?btn('섬으로 돌아가기','close','quiet'):btn('사진 바꾸기','editDaily','secondary','Pencil')));
 case 'song':return sheet('요즘 빠진 것',photo(3,'heroPic')+'<h3>'+esc(p.obs)+'</h3>'+tags(p.tags)+(who||editor?.preview?btn('섬으로 돌아가기','close','quiet'):btn('바꾸기','editSong','secondary','Pencil')));
 case 'stone':return turnStone();
 case 'saveStone':me.look=stoneDraft.look;save();header();visit(0,'',false);return toast('돌멩이가 새로 단장했어요.');
 case 'bookmark':mutate(state.bag,who);save();close();hud();$('.keep')?.classList.add(state.bag.includes(who)?'pop':'drain');return toast(state.bag.includes(who)?'즐겨찾기에 추가했어요.':'즐겨찾기에서 뺐어요.');
 case 'favorites':return sheet('즐겨찾기','<small>다시 가고 싶은 섬을 모아둬요. 나만 볼 수 있어요.</small><div>'+(state.bag.filter(i=>!state.blocked.includes(i)).map(i=>btn(avatar(users[i],55)+'<span class="grow">'+users[i].name+'의 섬<small>'+users[i].bio+'</small></span>'+icon('ChevronRight'),'saved:'+i,'wide option')).join('')||calm('아직 즐겨찾기한 섬이 없어요.'))+'</div>'+btn('항해 떠나기','voyage','secondary','Sailboat'));
 case 'saved':return visit(id,'favorites');
 case 'rewards':return rewards();
 case 'openBox':return openBox();
 case 'notice':return notices();
 case 'basket':return openBasket();
 case 'basketGift':return openGift(id,'basket');
 case 'news':return openNews(cmd.slice(5));
 case 'newsReply':{const i=state.throws.findIndex(t=>t.pid===id);return i<0?mailbox('act'):thrown(state.throws[i])}
 case 'newsRoom':{const c=state.chats.find(c=>!c.left&&c.pid===id&&c.trip);if(c)return room(c.id);feedView='mine';return go('feed')}
 case 'brandChoice':return chooseBrand(b);
 case 'sky':return chooseSky(b);
 case 'settings':return sheet('내 설정',row(avatar(me,58),'<div><h3>'+esc(me.name)+'</h3><small>본인 인증과 싱글 서약 완료</small></div>')+brandPicker()+skyPicker()+'<div>'+opt('Pencil','프로필 수정','소개와 취향, 일상 사진','editProfile')+opt('Sailboat','항해 설정',state.sail?'켜짐 · '+seeks[seeking()]:'꺼짐',state.sail?'sailOff':'voyage')+opt('Volume2','효과음',state.mute?'꺼짐':'켜짐','sound')+opt('ShieldCheck','차단 관리',state.blocked.length+'명','blocked')+opt('CircleHelp','섬 조작 방법','','guide')+opt('Sparkles','처음 안내 다시 보기','물수제비를 쓰는 방법','replayCoach')+opt('RotateCcw','체험 초기화','이 브라우저의 체험 기록만 삭제','reset')+'</div><small>가상 인물로 진행하는 프로토타입이에요. 사진과 응답은 예시이며 이 기기에서만 저장해요.</small>');
 case 'sound':state.mute=!state.mute;save();if(state.mute)Sound.hush();else{Sound.wake();Sound.play('basket')}{const y=$('.sheetContent').scrollTop;dispatch('settings');$('.sheetContent').scrollTop=y}return;
 case 'reset':return sheet('처음부터 시작할까요?','<p>저장한 섬, 대화와 약속, 항해 상태가 모두 초기화돼요.</p>'+btn('체험 기록 초기화','resetYes','danger')+btn('취소','close','quiet'));
 case 'resetYes':try{localStorage.removeItem('mul.v4')}catch{}Route.clear();return location.reload();
 case 'replayCoach':return replayCoach();
 case 'voyage':return state.sail&&state.seek?go('sail'):askSail();
 case 'seek':return chooseSeek(b);
 case 'startSail':if(!state.seek)return;state.sail=true;save();return go('sail');
 case 'next':return nextIsland(who);
 case 'mail':return openMail();
 case 'mailTab':return mailbox(b);
 case 'gift':return openGift(id);
 case 'throwBack':return throwBack(id);
 case 'letPass':return letPass(id);
 case 'undoPass':return undoPass();
 case 'applicants':selection=findTrip(b);return inbox(selection);

 case 'sailOff':return sailSettings();
  case 'wheel':return state.sail&&state.seek?sailSettings():askSail();
 case 'sailStop':return sheet('항해를 끌까요?','<p>한 번 끄면 <b>24시간 뒤에</b> 다시 켤 수 있어요.<br>그래도 끄시겠어요?</p>'+btn('항해 끄기','stopSail','danger')+btn('계속 항해하기','close','quiet'));
 case 'stopSail':state.sail=false;state.until=Date.now()+86400000;save();return go('island');
 case 'return':if(from==='room'){const base=lastBase;room(threadId);lastBase=base;return}
 if(from==='member'||from==='official')return goBack();
 go('island');return dispatch('favorites')
 case 'throw':if(from==='favorites'&&!state.sail)return askSail();return throwStone();
 case 'throwCancel':{const back=toss?.reply;endThrow();hud();return back&&openGift(back,giftFrom)}
 case 'thrown':return thrown(state.throws[Number(b)]);
 case 'answer':return answer(state.throws[Number(b)]);
 case 'answerYes':case 'answerNo':{const t=state.throws[Number(b)];if(!t)return;t.no=a==='answerNo';return answer(t)}
 case 'myWishes':feedView='wish';return go('feed');
 case 'trip':return detail(findTrip(b));
 // Opened from someone's profile, so it leads back to that profile, at the same spot.
 case 'theirTrip':{const y=$('.sheetContent').scrollTop;return detail(findTrip(b),false,()=>{tab==='chat'?dispatch('seeFace'):who?turnStone():profile();$('.sheetContent').scrollTop=y})}
 case 'newTrip':return newTrip();
 case 'post':return post();
 case 'opener':return opener();
 case 'previewTrip':return previewTrip();
 case 'rewrite':return newTrip(true);
 case 'shelf':shelf=b;feed();{const row=$('.shelves'),on=row?.querySelector('[aria-pressed=true]');if(on)row.scrollTo({left:on.offsetLeft-row.offsetLeft-row.clientWidth/2+on.offsetWidth/2,behavior:reduceMotion()?'auto':'smooth'})}return;
 case 'pickArea':return pickArea();
 case 'pickMore':return pickMore();
 case 'pickSort':return pickSort();
 case 'areaDone':state.area=chipOf('area');save();close();return feed();
 case 'moreDone':crowd=chipOf('crowd');mood=chipOf('mood');state.prefAge=chipOf('age');save();close();return feed();
 case 'moreReset':crowd=mood='';state.prefAge='전체';save();close();return feed();
 case 'sort':sorting=id;close();return feed();
 case 'feedReset':shelf='all';crowd=mood='';state.prefAge='전체';state.area='서울 전체';state.days=[];save();return feed();
 case 'peek':selection=findTrip(b);stepOut(true);visit(selection.host,'member');return greet();
 case 'like':if(state.joined[id]?.autoLiked)state.joined[id].autoLiked=false;mutate(state.liked,id);save();feed();{const on=state.liked.includes(id);for(const el of all('.like[data-do="like:'+id+'"]')){el.classList.toggle('liked',on);el.classList.toggle('justLiked',on);el.setAttribute('aria-label',on?'찜 취소':'찜하기')}}return toast(state.liked.includes(id)?'찜했어요.':'찜을 취소했어요.');
 case 'member':case 'official':stepOut();if(tab==='chat')tab='island';visit(id,a);return greet();
 case 'prefs':return schedules('prefs');
 case 'dates':return schedules('trip',b);
 case 'preset':draftDays=dates.map((_,i)=>i).filter(datePresets[id][1]);$('#calendar').innerHTML=dayGrid(draftDays);return toast(datePresets[id][0]+' 선택');
 case 'day':return updateDays(id);
 case 'saveDates':if(!draftDays.length&&scheduleMode!=='prefs')return toast('하루 이상 골라 주세요.');draftDays.sort((a,b)=>a-b);
 if(scheduleMode==='prefs'){state.days=draftDays.length===dates.length?[]:[...draftDays];save();feedView='browse';return go('feed')}
 return saveApplication(o);
 case 'cancelOfficial':return requestCancellation(o,b);
 case 'cancelOfficialYes':return cancelOfficial(o,id);
 case 'officials':peopleFrom=b||'';return officials();
 case 'apply':return apply();
 case 'buddy':state.buddy=true;save();return apply();
 case 'submitApply':{
 if(!o||state.joined[o.id])return;
 state.joined[o.id]={at:Date.now(),word:$('#word')?val('word'):''};save();refreshApplications();return applied()}
 case 'applied':return applied();
 case 'demoAnswer':{const t=catalog().find(x=>x.id===id);if(!t||!state.joined[t.id]||chatOf(t))return;return acceptedBy(t)}
 case 'inbox':return inbox(o);
 case 'candidate':return candidate(o,id);
 case 'host':return openApplicant(o,id);
 case 'withdraw':{
 const n=pulls(o),again=canReturn(o)&&n+1<PULLS;
 return sheet('조용히 빠질까요?','<p>'+(again?'상대에게 따로 알리지 않아요. 같은 나들이는 '+PULLS+'번까지 신청할 수 있고, 지금이 <b>'+(n+1)+'번째</b>예요.':canReturn(o)?'지금이 '+PULLS+'번째 신청이에요. <b>빠지면 이 나들이에는 다시 신청할 수 없어요.</b>':'같은 나들이에는 다시 신청할 수 없어요.')+'</p>'+btn('조용히 빠지기','withdrawYes','danger')+btn('신청 유지하기','back','quiet'),()=>detail(o))}
 case 'withdrawYes':{const back=pullOut(o);state.throws=state.throws.filter(t=>t.trip!==o.id);delete state.joined[o.id];pending=null;save();go('feed');return toast(back?'나들이에서 빠졌어요. 다시 신청할 수 있어요.':'나들이에서 빠졌어요.')}
 case 'startChat':return startChat();
 case 'room':return room(b);
 case 'seeFace':if(c.trip?.team)return sheet('함께하는 네 사람','<div class="photos together">'+roomPeople(c).map(u=>'<div class="faces center">'+btn(photo(u.pic,'togetherPic'),'zoom:'+(u.id||0),'facePhoto','',u.name+'님 사진 크게 보기')+'<h3 class="cut">'+esc(u.name)+'</h3><small>'+(u.id===6?'내 짝꿍':u===me?'나':u.age+'세')+'</small></div>').join('')+'</div>'+btn('닫기','close','quiet'));
 return sheet(esc(users[c.pid].name)+'님',aboutPerson(users[c.pid],true,true)+btn('섬 구경하기','roomIsland','primary','TreePalm')+btn('닫기','close','quiet'));
 case 'send':return send();
 case 'stage':return stage();
 case 'confirm':case 'arrive':case 'verify':case 'claim':case 'after':return changeStage(a);
 case 'again':return finish(id);
 case 'copyDate':{let text=c.date+' · '+c.spot;return navigator.clipboard?.writeText(text).then(()=>toast('약속 정보를 복사했어요.')).catch(()=>toast(text))||toast(text)}
 case 'safety':return safety(id);
 case 'roomMenu':return roomMenu();
 case 'roomIsland':tab='island';return visit(c.pid,'room');
 case 'leave':return sheet('대화방에서 나갈까요?','<p>대화가 사라지고 '+(plansLeft(c)?'이 사람과의 나들이 '+(plansLeft(c)+(c.stage<3))+'개도':'약속도')+' 함께 취소돼요.'+(mates(c).some(m=>m.trip&&!m.trip.mine)?'<br><b>나간 나들이에는 다시 신청할 수 없어요.</b>':'')+'</p>'+btn('대화방 나가기','leaveYes','danger')+btn('계속 대화하기','close','quiet'),roomMenu);
 case 'leaveYes':return leave();
 case 'report':return sheet('신고 사유',sel('어떤 일이 있었나요?','reason',['노쇼','무례한 대화','허위 정보','안전 위협','기타'])+btn('신고하기','reportYes'));
 case 'reportYes':state.reports.push([lastPerson,val('reason')]);save();close();return toast('신고 연습을 마쳤어요. 실제로 전송되지는 않아요.');
 case 'block':return sheet('차단할까요?','<p>이 돌멩이의 대화와 섬이 보이지 않아요.</p>'+btn('차단하기','blockYes','danger')+btn('취소','close','quiet'));
 case 'blockYes':if(!state.blocked.includes(lastPerson))state.blocked.push(lastPerson);state.chats.filter(c=>c.pid===lastPerson).forEach(c=>c.left=true);save();go('island');return toast('차단했어요.');
 case 'blocked':return sheet('차단 관리',state.blocked.map(i=>opt('Ban',users[i].name,'차단 해제','unblock:'+i)).join('')||calm('차단한 돌멩이가 없어요.'));
 case 'unblock':mutate(state.blocked,id);save();return dispatch('blocked');
 }
}
init();
