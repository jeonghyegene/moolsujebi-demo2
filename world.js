// Small orthographic renderer. Coordinates are in island units, +Y up, +Z toward the landing.
const Island=(()=>{
const PI=Math.PI,TAU=PI*2,{sin,cos,sqrt,abs,pow,hypot,max,min,round}=Math;
const clamp=(v,l,h)=>min(h,max(l,v)),mix=(a,b,t)=>a+(b-a)*t,
add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,s)=>a.map(x=>x*s),dot=(a,b)=>a.reduce((t,x,i)=>t+x*b[i],0),
cross=(a,b)=>[a[1]*b[2]-b[1]*a[2],a[2]*b[0]-b[2]*a[0],a[0]*b[1]-b[0]*a[1]],unit=a=>mul(a,1/(hypot(...a)||1)),
axis=[[1,0,0],[0,1,0],[0,0,1]],apply=(m,p)=>[0,1,2].map(k=>m[0][k]*p[0]+m[1][k]*p[1]+m[2][k]*p[2]),
rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
let T=[0,0,0],R=axis,S=1,V=[],I=[],mat=0,seed=721,spots={},where={},sat=[];
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),
place=p=>add(T,mul(apply(R,p),S)),dir=v=>apply(R,v);
function group(p,angle,f,s=1,mode=mat){
 let old=[T,R,S,mat],a=angle; T=place(p);R=(typeof a=='number'?[[cos(a),0,-sin(a)],[0,1,0],[sin(a),0,cos(a)]]:a).map(dir);S*=s;mat=mode;f();[T,R,S,mat]=old
}
function roll(a){return [[cos(a),sin(a),0],[-sin(a),cos(a),0],[0,0,1]]}
function tilt(a){return [[1,0,0],[0,cos(a),sin(a)],[0,-sin(a),cos(a)]]}
function vtx(p,n,c){let i=V.length/10;V.push(...place(p),...dir(n),...c,mat);return i}
function grid(h,w,f){
 let start=V.length/10;
 for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
  f(i/w,j/h,j,i);if(i&&j){let k=start+j*(w+1)+i;I.push(k-w-2,k-1,k,k-w-2,k,k-w-1)}
 }
}
let isle=-1,landV=0,landI=0,landKey='',marks=[],moored=[0,0],homePin=null,heroEye=0;
function ball(c,x,y,z,a,b=a,d=a,q=0,shape=1){
 let co=rgb(c);q=q||(a>.47?18:a>.16?12:8);
 grid(round(q*.65),q,(u,v)=>{
 let t=(v-.5)*PI,w=u*TAU,pt=[cos(w)*cos(t),sin(t),sin(w)*cos(t)],p=pt.map(i=>Math.sign(i)*pow(abs(i),shape)),n=pt.map(i=>Math.sign(i)*pow(abs(i),2-shape));
 vtx([x+a*p[0],y+b*p[1],z+d*p[2]],unit([n[0]/a,n[1]/b,n[2]/d]),co)})
}
// A chubby heart pebble: plump all around, with its tip toward the viewer.
function heart(c,size,flat,rows=40){
 const co=rgb(c),field=([x,y,z])=>{
  // Rounder sides and a blunter tip than the textbook curve.
  x*=.93;return x*x+z*z+2.1*y*y-1+Math.cbrt(1.12*(x*x+.09*y*y+.008))*z
 };
 const slope=p=>unit([0,1,2].map(i=>{const e=[0,0,0];e[i]=.004;return field(add(p,e))-field(sub(p,e))}));
 grid(rows,rows*2,(u,v)=>{
  const t=(v-.5)*PI,w=u*TAU,d=[cos(w)*cos(t),sin(t),sin(w)*cos(t)];let lo=0,hi=1.7;
  for(let i=0;i<20;i++){const m=(lo+hi)/2;field(mul(d,m))<0?lo=m:hi=m}
  const p=mul(d,lo),n=slope(p);
  vtx([p[0]*size,p[1]*size*flat,p[2]*size],unit([n[0],n[1]/flat,n[2]]),co)
 })
}
function box(c,x,y,z,w,h,d,r=.025){
 let size=[w/2,h/2,d/2],co=rgb(c);r=min(r,...size)*.996;let u=r?[0,.5,1,2,2.5,3]:[0,3];
 for(let k=0;k<3;k++)for(let sign of [-1,1]){
 let a=(k+1)%3,b=(k+2)%3,at=(n,v)=>v<=1?-size[n]+v*r:size[n]-(3-v)*r;
 grid(u.length-1,u.length-1,(s,t,j,i)=>{
 let p=[0,0,0];p[k]=size[k]*sign;p[a]=at(a,u[i]);p[b]=at(b,u[j]);
 let mid=p.map((x,l)=>clamp(x,-size[l]+r,size[l]-r)),normal=r?unit(sub(p,mid)):mul(axis[k],sign);
 vtx(add([x,y,z],r?add(mid,mul(normal,r)):p),normal,co)
 })}}
function tube(c,a,b,r,top=r,q=12){
 let co=rgb(c),y=unit(sub(b,a)),x=unit(cross(y,abs(y[0])>.95?axis[1]:axis[0])),z=cross(x,y),l=hypot(...sub(b,a));
 grid(5,q,(u,v,j)=>{
 let w=TAU*u,o=add(mul(x,cos(w)),mul(z,sin(w))),n=j<2?mul(y,-1):j>3?y:unit(add(o,mul(y,(r-top)/l)));
 vtx(add(j<3?a:b,mul(o,j==0||j==5?0:j<3?r:top)),n,co)})
}
const cyl=(c,x,y,z,r,h,t=r,q=20)=>tube(c,[x,y,z],[x,y+h,z],r,t,q);
function line(c,a,b,r){tube(c,a,b,r);ball(c,...a,r);ball(c,...b,r)}
function ring(c,p,r,t,vertical=false,q=32){
 let co=rgb(c);grid(9,q,(u,v)=>{
 let w=TAU*u,a=v*TAU,n=[cos(w)*cos(a),sin(a),sin(w)*cos(a)],b=add([cos(w)*r,0,sin(w)*r],mul(n,t));
 if(vertical){b=[b[0],b[2],b[1]];n=[n[0],n[2],n[1]]}
 vtx(add(p,b),n,co)})
}
function signal(key,p,type){spots[key]={p:place(p),type}}
function blob(a){return 1+.045*sin(a*3+.3)+.041*cos(5*a-.5)+.014*sin(9*a)}
function land(layers,x,z,ox=0,oz=0,q=130){
 grid(layers.length-1,q,(u,v,j)=>{
 let [r,y,c,ny]=layers[j],a=TAU*u,b=r*blob(a);
 vtx([ox+x*b*cos(a),y,oz+z*b*sin(a)],unit([cos(a)*sqrt(1-ny*ny),ny,sin(a)*sqrt(1-ny*ny)]),rgb(c))})
}
const cream='#fff6dd',white='#fffdf5',wood='#b46c3e',oak='#e5a55d',dark='#733e2f',red='#fd5342',teal='#13787b',leaf='#6dc454',yellow='#ffbb28';
let style,person,edit;
function bush(x,y,z,r,c='#5ec459'){
 ball(c,x,y+.25*r,z,r,.84*r,.91*r);
 for(let k=0;k<4;k++)ball(k%2?'#aada4a':c,x+r*(rnd()-.5),y+r*(.78+rnd()*.26),z+r*rnd()*.65,.092*r,.05*r,.14*r,6)
}
function tree(x,y,z,s,kind=0){
 group([x,y,z],rnd()*.7,()=>{
 cyl('#97532f',0,-.12,0,.18,1.83,.095);
 for(let i of [-1,1])tube(wood,[0,.7,0],[.5*i,1.48,0],.105,.06);
 if(kind===1){
 for(let k=0;k<3;k++){let r=.94-k*.16,h=.65+k*.57;let color=['#15855f','#31a565','#5dbb5f'][k];
 group([0,h,0],0,()=>land([[.05,0,color,-1],[.88,0,color,-.8],[1,.13,color,.05],[.96,.29,color,.45],[.17,1.3,color,.64],[0,1.35,color,1]],r,r,0,0,20))}
 }else{
 let pink=kind===2,cols=pink?['#f5899e','#ffabb2','#ffc0b4']:['#50ab4f','#70c644','#96d647'];
 for(let [a,b,d,r,i] of [[0,1.75,0,1.02,0],[-.6,1.67,0,.66,1],[.61,1.78,-.1,.7,0],[.25,1.9,.5,.72,1],[-.22,2.39,-.04,.88,2],[.48,2.37,.11,.56,1],[-.52,2.1,.5,.54,1]])ball(cols[i],a,b,d,r,r*.99,r,14);
 for(let i=0;i<12;i++){
 let a=i*2.39,b=1.52+rnd()*1.24,r=(b>2.42?.82:1.09),px=cos(a)*r,pz=sin(a)*r;
 if(i%2&&!pink){ball('#ff7826',px,b,pz,.151,.163,.15);ball('#437c36',px+.045,b+.16,pz,.089,.042,.07)}
 else ball(pink?'#ffe1cc':'#bcdf48',px,b,pz,.115,.06,.083,6)
 }}
 },s)
}
function flower(x,y,z,c,scale=1){
 group([x,y,z],rnd()-.5,()=>{
 tube('#58a23d',[0,0,0],[0,.23,0],.018,.015,5);
 ball('#6bbf3e',-.054,.1,0,.077,.036,.04,6);
 for(let a=0;a<6;a++)ball(c,.073*cos(a*PI/3),.23+.06*sin(a*PI/3),-.03*sin(a*PI/3),.057,.056,.05,6);
 ball('#ffb621',0,.25,.036,.048,.047,.05,6)
 },scale)
}
function blooms(x,z,k=6,r=.72,y=.59){
 for(let i=0;i<k;i++){let a=i*2.4,b=r*sqrt((i+.2)/k);flower(x+b*cos(a),y,z+b*sin(a)*.65,[white,'#ffca2b',white,'#ff7b67'][i%4],.55+rnd()*.48)}
}
function fence(x,z,n,yaw){
 group([x,.54,z],yaw,()=>{
 for(let i=0;i<n;i++){box(cream,i*.46,.42,0,.235,.83,.13,.046);ball(cream,i*.46,.796,0,.118,.103,.066)}
 for(let h of [.245,.568])box('#f5dbad',.23*(n-1),h,-.078,n*.46,.128,.105)
 })}
function cottage(x,z,yaw){
 group([x,.59,z],yaw,()=>{
 let roof=style.roof||'#ed6040',base='#ffe5ac';
 box(base,0,.96,0,2.86,1.95,2.39,.105);
 box('#cd7746',0,.12,0,2.94,.23,2.47,.04);
 box(cream,0,1.032,0,2.88,1.72,2.42,.06);
 // gable, round loft window, ridge and individually scalloped tiles
 for(let i=0;i<17;i++)box(base,0,1.87+.073*i,0,2.83-.163*i,.086,2.38,0);
 for(let s of [-1,1]){
 group([0,3.14,0],roll(-s*.72),()=>{
 box('#ad5139',1.11*s,-.06,0,2.32,.19,2.96,.06);
 for(let j=0;j<5;j++)for(let i=0;i<10;i++){
 let a=(j+.5)*.45*s,t=(i-4.5)*.301;
 box(roof,a,.173-j*.025,t,.554,.177,.334,.082)}
 box('#fff3d2',1.12*s,-.047,1.523,2.4,.216,.147,.069)
 })
 }
 for(let i=0;i<10;i++)tube(roof,[0,3.373,-1.55+i*.31],[0,3.361,-1.22+i*.31],.148,.167);
 box('#bf6442',.86,2.871,-.56,.47,1.43,.47,.046);
 box('#ffd39d',.86,3.42,-.56,.5,.1,.5);box('#aa5844',.86,3.58,-.56,.607,.22,.607,.05);
 puff(.86,3.702,-.56);
 tube('#4b989f',[0,2.39,1.18],[0,2.39,1.25],.285,.285,26);
 ring('#c17a45',[0,2.39,1.26],.29,.06,true);
 for(let k of [-1,1])box(cream,0,2.39,1.26,k>0?.55:.044,k>0?.044:.55,.056);
 for(let [r,c,d] of [[.478,oak,1.214],[.392,teal,1.282]]){
 box(c,-.44,.66,d,r*2,1.21,.108,.04);
 tube(c,[-.44,1.23,d-.053],[-.44,1.23,d+.053],r,r,28)}
 ball(yellow,-.199,.76,1.381,.075);ring(cream,[-.44,1.27,1.346],.15,.028,true);ball('#94e7ed',-.44,1.27,1.336,.138,.137,.014);
 for(let s of [-1,1]){
 group([1.444*s,.84,.1],PI/2*s,()=>windowAt(0,.2,0));
 box(oak,s*1.335,1,1.18,.127,1.749,.128)
 }
 function windowAt(a,b,d){
 box(wood,a,b,d,.864,.925,.12,.06);box('#76c8d6',a,b,d+.06,.733,.79,.06);
 for(let j of [0,1])box(cream,a,b,d+.117,j?.762:.06,j?.061:.825,.07);
 box(oak,a,b-.448,d+.063,1.02,.112,.28)
 }
 windowAt(.705,1.045,1.218);
 box('#995035',.693,.489,1.412,.953,.202,.292);
 for(let i=0;i<7;i++)ball(i%2?'#fff3ce':'#ff7964',.34+i*.118,.665+rnd()*.08,1.454,.098);
 box('#e6ab69',-.436,.12,1.444,1.119,.268,.47,.06);
 box('#f6c584',-.436,.042,1.756,1.316,.152,.35,.044);
 signal('home',[-.33,3.58,.72],'HouseHeart')
 },.94)
}

function dock(x,z,yaw){
 group([x,0,z],yaw,()=>{
 for(let i=0;i<9;i++){
 box(i%2?'#da9559':'#e4a464',0,.362,i*.341,1.48+rnd()*.066,.165,.32,.046);
 for(let s of [-1,1])ball('#955438',s*.554,.443,i*.341,.026,.011,.026,5)
 }
 for(let i of [.11,1.43,2.69])for(let s of [-1,1]){
 cyl('#aa6237',s*.707,-.12,i,.116,.854);
 cyl('#efb56d',s*.707,.729,i,.112,.038);
 for(let j=0;j<2;j++)ring(cream,[s*.707,.55+.075*j,i],.12,.035,false,12)
 }
 ring('#fd5935',[-.736,.73,1.471],.335,.099,true);
 for(let i of [-1,1])for(let j of [-1,1])ball(white,-.736+.239*i,.73+.234*j,1.471,.111,.109,.105);
 
 })
}
function gull(x,y,z,s=1){
 group([x,y,z],x>0?-.77:.84,()=>{
 for(let i of [-1,1])line('#f99423',[i*.061,0,0],[i*.064,.144,0],.021);
 ball(white,0,.241,0,.158,.139,.227);ball(white,0,.391,.121,.125);
 for(let i of [-1,1]){ball('#34393b',i*.084,.425,.201,.023);ball('#97a9c9',i*.105,.255,-.058,.074,.099,.183)}
 ball('#ff9f04',0,.366,.265,.059,.042,.097)
 },s)
}
function boat(x,z,a,s,mode=3){
 group([x,0,z],a,()=>{
 ball('#a95a30',0,.18,0,1.01,.277,.48,20,.68);
 ball('#fff4da',0,.28,0,1.023,.216,.503,20,.68);
 ball(style.stripe,0,.403,0,.96,.107,.455);
 cyl(wood,0,.45,0,.044,1.96);
 for(let i of [1,-1]){
 let co=rgb(i==1?white:style.stripe);
 grid(1,10,(u,v)=>vtx([i*(.069+u*(i==1?.87:.708)*(1-v)),.693+v*(i==1?1.468:1.218),sin(PI*u)*.205*(1-v)],[0,.27,1],co))}
 box(red,.193,2.302,0,.401,.216,.045)
 },s,mode)
}
function mail(){
 cyl(wood,0,0,0,.086,.895);box(red,0,.919,0,.551,.365,.526,.094);
 tube(red,[-.272,1.049,0],[.272,1.049,0],.255,.255,18);
 box('#8e3426',0,1.088,.253,.357,.078,.036);
 box(cream,0,.902,.27,.267,.103,.035);
 box(wood,.279,1.199,0,.055,.493,.05);
 box('#fdc13e',.304,1.429,.09,.044,.173,.232)
}
function picnic(){
 group([0,.031,0],-.075,()=>{
 box('#fff3c6',0,-.01,0,2.061,.058,1.491,.045);
 for(let i=0;i<9;i++)for(let j=0;j<7;j++)if(i%2||j%2)box(i%2&&j%2?'#ff715d':'#ffac91',(i-4)*.227,.02,(j-3)*.211,.228,.012,.211,0);
 box('#cc8145',.41,.26,-.199,.736,.445,.52,.068);
 ring('#a85e37',[.41,.487,-.199],.264,.036,true);box('#f2ba6a',.41,.459,-.199,.803,.1,.559);
 for(let i=0;i<4;i++)box('#efa659',.41,.136+.067*i,-.199,.759,.03,.54,.013);
 ball('#ffaf42',-.332,.106,.083,.345,.08,.349);ball(cream,-.332,.143,.083,.329,.072,.328);
 for(let k=0;k<3;k++)ball(k==2?red:'#ff9e2b',-.339+cos(k*2.09)*.151,.275,.064+sin(k*2.09)*.135,.121);
 cyl('#437abf',.308,.035,.327,.113,.229,.125);cyl('#823e22',.308,.262,.327,.1,.01)
 })
}
function parasol(){
 cyl(wood,0,-.02,0,.055,2.24);
 for(let i=0;i<10;i++){
 let co=rgb(i%2===0?white:style.stripe||'#ffaa29');
 grid(6,7,(u,v)=>{let a=TAU*(i+u)/10,r=v*1.193;vtx([r*cos(a),2.25-.532*v**1.6-.121*(1-abs(2*u-1)**2)*v**8,r*sin(a)],unit([v*cos(a)*.7,1,v*sin(a)*.7]),co)})
 }ball(cream,0,2.27,0,.087)
}
function easel(){
 for(let i of [-1,1])tube(wood,[i*.43,0,.19],[0,1.51,0],.053);
 tube(wood,[0,0,-.498],[0,1.51,0],.055);
 group([0,.97,.129],tilt(-.136),()=>{
 box(oak,0,-.463,.025,1.191,.106,.231);
 box(cream,0,0,0,1.056,.871,.115);
 box('#8dd6fd',0,0,.063,.916,.743,.028);
 ball('#ffbb32',.203,.162,.098,.112,.112,.028);
 ball('#59b672',-.113,-.164,.092,.334,.197,.021);
 ball('#287ea1',0,-.263,.111,.457,.104,.021)
 })
}
function cafe(){
 cyl(wood,0,0,0,.097,.694);cyl(oak,0,.62,0,.691,.134,.69,30);
 for(let s of [-1,1]){
 cyl(cream,s*.361,.75,0,.128,.218,.151);cyl(dark,s*.361,.968,0,.124,.009);
 ring(cream,[s*.509,.864,0],.075,.024,true,12);
 cyl(wood,s*.821,0,.536,.087,.422);cyl(oak,s*.821,.411,.536,.314,.116)}
}
function chair(){
 for(let i of [-1,1])for(let j of [-1,1])box(wood,i*.612,.235,j*.243,.111,.469,.12);
 for(let h of [.634,.908])box(oak,0,h,-.288,1.759,.228,.102);
 for(let d of [-.222,.056,.329])box('#ecad65',0,.45,d,1.752,.126,.25)
}
function music(){
 box(wood,0,.289,0,1.271,.577,.617,.077);box('#f7b259',0,.55,0,1.341,.134,.664,.052);
 cyl('#242e44',-.079,.599,0,.296,.061);cyl('#ffb233',-.079,.657,0,.092,.016);
 for(let i of [-1,1]){ball('#4b3931',i*.354,.271,.299,.201,.204,.052);ring('#da864d',[i*.354,.271,.342],.147,.019,true,14)}
}
function lantern(){
 cyl('#834a2e',0,0,0,.06,1.429);ball('#ffce52',0,1.555,0,.206,.241,.206);cyl('#286769',0,1.74,0,.268,.251,.019)
}
function height(x,z){let dx=x+.087,dz=z+.44;return hypot(dx/5.24,dz/3.93)<blob(Math.atan2(dz/3.93,dx/5.24))*.977?.598:.326}
// The basket on my beach, where skipped stones end up. Three show at most; the marker counts the rest. A lone one sits in the middle.
const BASKET=[-1.75,.33,3.72],SLOTS=[[-.37,.98,.2,-.2],[.37,1,.22,.2],[0,1.36,-.12,.03]],
 heartStone=mode=>group([0,0,0],tilt(.95),()=>heart('#fc5561',.36,1,16),1,mode);
function basket(n){
 const [x,y,z]=BASKET;
 ball('#e3bd7c',x,y+.012,z+.03,.84,.02,.56,24);
 cyl('#a86b34',x,y+.02,z,.56,.52,.7,32);
 for(let i=0;i<8;i++)ring(i%2?'#c98a4b':'#e6b06d',[x,y+.06+i*.068,z],.58+i*.021,.052);
 ring('#f3c78c',[x,y+.61,z],.765,.075);
 const arc=i=>{const a=PI*i/18;return [x-.75*cos(a),y+.61+1.22*sin(a),z-.1]};
 for(let i=0;i<18;i++)line(i%2?'#d79a58':'#eab877',arc(i),arc(i+1),.058);
 for(const [sx,sy,sz,a] of n===1?[[0,1.02,.2,0]]:SLOTS.slice(0,n))group([x+sx,y+sy,z+sz],a,()=>heartStone(0))
}
// A treasure chest washes up while there is one to open, and hops until it is.
const CHEST=[2.3,.33,3.52];
function chest(){
 group(CHEST,-.28,()=>{
  box('#b8672f',0,.2,0,.86,.4,.56,.05);box('#d18443',0,.49,0,.9,.22,.6,.1);
  for(const x of [-.3,.3]){box('#f7c548',x,.2,0,.1,.43,.6,.03);box('#f7c548',x,.49,0,.1,.25,.64,.05)}
  box('#f7c548',0,.38,.3,.2,.2,.06,.03);ball('#7a451f',0,.37,.335,.035)
 },1.2,5)
}
// Three shrinking hops, a rest, then again: [height, squash].
function chestHop(ts){
 if(calm.matches)return [0,0];
 const beat=ts%2700/390,i=Math.floor(beat),u=beat-i;
 return i>2?[0,0]:[[.6,.4,.22][i]*4*u*(1-u),.17*max(0,1-min(u,1-u)/.17)]
}
function rock(x,y,z,r){
 group([x,y,z],rnd()*TAU,()=>ball(['#9398a4','#a1a2a1','#b5b5ac','#85939d'][round(rnd()*3)],0,.131*r,0,r,.734*r,r*.85,10,.69))
}
function star(x,z,r){
 group([x,.341,z],rnd()*TAU,()=>{
 for(let i=0;i<5;i++){let a=i/5*TAU;tube('#ff7650',[0,0,0],[r*cos(a),.015,r*sin(a)],.092,.021,7)}
 })
}

// Radii, half-height, depth, slant, shape exponent, base tone, mineral inclusions
const minerals=[
 [.81,.51,.59,-.055,.80,'#f5e4cb','#dba971'],
 [.54,.83,.47,-.035,.45,'#495365','#e6dbce'],
 [.79,.61,.56,.16,.65,'#dd954f','#ffdb93'],
 [.75,.65,.60,.02,.79,'#494853','#2a2b35'],
 [.84,.52,.60,-.05,.81,'#dd875d','#ffe5b5'],
 [.80,.54,.59,.06,.76,'#91a39b','#aecf42'],
 [.78,.60,.58,-.03,.78,'#e8b0aa','#f8e6da'],
 [.69,.71,.63,0,.93,'#f5e4cb','#dba971'],
 [.68,.60,.54,-.03,.5,'#f5e4cb','#dba971']
]
let eyeLine=0
// The surface of every stone is painted per pixel in the shader, so it stays sharp up close.
// Codes 0 to 6 are the members' own pebbles, then basalt, granite, marble, sandstone, rose quartz, jade, amethyst and lapis lazuli. 15 is the heart that gets thrown.
const stoneTag=code=>1.3+code*.0125,stoneBase=[...minerals.slice(0,7).map(m=>m[5]),'#737883','#e4e0dc','#f3f1ed','#e0ab74','#f3c0be','#8fd6b2','#b79be0','#3d70bf'];
// Shape and color follow the member unless they picked their own.
function pebble(who,{hat,glasses,shape,rock},sad=false){
 const i=shape??who,[rx,h,rz,lean,p]=minerals[i],code=rock?6+rock:who,tone=rgb(stoneBase[code])
 const signed=x=>Math.sign(x)*pow(abs(x),p),cap=hat===4,rollHat=[-.04,-.11,.106,.07,-.06,.06,-.05,0,-.04][i]
 const center=h*.978+.022,faceY=i===1?-.05:-.095
 const noise=(a,b)=>sin(a*3+b*6.1+i)*.5+sin(a*5-b*3)*.28+sin(2*a+3*b)*.22
 const seam=(a)=>.41+rollHat*cos(a)+.045*sin(a)
 const roundAt=v=>pow(max(0,1-pow(abs(v),2/p)),p/2)
 function crossPt(a,t,bump=true){
  const v=roundAt(t),sx=signed(cos(a)),sz=signed(sin(a)),q=v*(1+(bump?(.036*noise(a,t)+.019*sin(7*a+4*t)):0))
  return [rx*sx*q+lean*t,h*t,rz*sz*q]
 }
 const slant=-.35
 group([0,center,0],tilt(slant),()=>{
  const gap=i===1?.181:.217,ox=.149,oy=.15
  const rockTag=mat;mat=stoneTag(code)
  grid(75,116,(u,v)=>{
   let a=u*TAU,t=signed(sin((v-.5)*PI))
   if(cap)t=min(t,seam(a)+.025)
   const [x,y,z]=crossPt(a,t),nx=cos(a),nz=sin(a)
   const norm=x=>Math.sign(x)*pow(abs(x),2-p)
   let n=unit([norm(nx)*roundAt(t)/rx,Math.sign(t)*pow(abs(t),2/p-1)/h-lean*nx,norm(nz)*roundAt(t)/rz])
   // Slip the upper stone under the cap cuff, including slanted and flat-topped stones.
   let uX=x,uZ=z
   if((hat===1||hat===5||hat===3)&&t>.12){
    const c=cos(rollHat),s=sin(rollHat),a1=x-lean*.82,b1=y-h*.91
    let X=a1*c+b1*s,Y=b1*c-a1*s
    const enter=hat===1?-.146:hat===3?-.098:-.174
    const w=clamp((Y-enter+.092)/.087,0,1),rad=hypot(X/rx,z/rz)
    const shrink=mix(1,min(1,hat===3?.479/max(.001,hypot(X,z)):(hat===1?.902:.946)/max(.001,rad)),w)
    X*=shrink;uZ*=shrink;uX=lean*.82+X*c-Y*s
   }
   vtx([uX,y,uZ],n,[x,y,z])
  })
  mat=rockTag
  // Measure each stone surface independently. The lip, glaze and pupil share the same curved seat.
  function frontDepth(x,y){
   let lo=0,hi=PI,t=clamp(y/h,-.985,.985)
   for(let j=0;j<11;j++){
    let a=(lo+hi)*.5
    if(crossPt(a,t)[0]>x)lo=a;else hi=a
   }
   return crossPt((lo+hi)*.5,t)[2]
  }
  const faceX=lean*faceY,ey=h*faceY,eyeDepth=frontDepth(faceX+gap,ey)
  eyeLine=center+ey*cos(slant)-eyeDepth*sin(slant)
  for(const side of [-1,1]){
   const ex=gap*side+faceX,ze=frontDepth(ex,ey)
   const ax=clamp((frontDepth(ex+.092,ey)-frontDepth(ex-.092,ey))/.184,-.265,.265)
   const ay=clamp((frontDepth(ex,ey+.086)-frontDepth(ex,ey-.086))/.172,-.151,.151)
   const radial=(x,y)=>sqrt((x/ox)**2+(y/oy)**2)
   const bed=(x,y)=>ze+ax*x+ay*y-.68*(x*x+y*y)
   const glaze=(x,y)=>bed(x,y)+.061-.055*pow(radial(x,y),2)
   group([ex,ey,0],0,()=>{
    const profile=[
     [1.03,-.012,tone,.2],[1.0,.006,tone.map(c=>c*.86),.45],[.965,.013,rgb('#efe5d3'),.6],[.9,.02,rgb('#fbf4e4'),.55],[.771,.029,rgb('#fffaec'),.5],
     [.545,.04,rgb('#fffdf2'),.36],[.27,.048,rgb('#fffef7'),.18],[0,.05,rgb('#fffef7'),0]]
    grid(profile.length-1,40,(u,v,j)=>{
     const a=u*TAU,[r,d,c,n]=profile[j],x=ox*r*cos(a),y=oy*r*sin(a)
     const ambient=j<2?1:1-.07*max(0,sin(a))*pow(r,2)
     vtx([x,y,bed(x,y)+d],unit([n*cos(a)-ax*.31,n*sin(a)-ay*.31,sqrt(1-n*n)]),mul(c,ambient))
    })
    // The ink follows the convex porcelain instead of forming a second protruding sphere.
    const px=.022,py=.009
    grid(9,36,(u,v,j)=>{
     const a=u*TAU,r=1-v,x=px+.088*r*cos(a),y=py+.089*r*sin(a)
     const c='#2a2321',warm=0
     vtx([x,y,glaze(x,y)+.0048+.006*(1-r*r)],unit([5*x,5*y,1]),add(rgb(c),[warm,warm*.67,warm*.34]))
    })
    // A single, soft pinprick in the dark pupil.
    ball('#e0ded6',-.003,.045,glaze(-.003,.045)+.013,.016,.016,.007,14)
   },1,1.25)
   if(glasses){
    const r=gap*.956,zr=rz+.128
    ring('#784322',[ex,ey,zr],r,.027,true,48);ring('#f6be60',[ex,ey+.006,zr+.014],r,.017,true,48)
    line('#71412b',[ex+side*r,ey,zr],[side*rx*.968,ey+.03,.059],.019)
    box('#efd085',ex+side*r,ey,zr+.021,.054,.036,.022,.008)
   }
  }
  // Lifted inner brows for the moment a stone is let go.
  if(sad)for(const side of [-1,1]){
   const at=(x,y)=>{const u=faceX+side*x,v=ey+y;return [u,v,frontDepth(u,v)+.028]},ink=dot(tone,[.3,.59,.11])<.42?'#d8cdbd':'#2b211e'
   line(ink,at(gap-.085,.215),at(gap+.1,.15),.017)
  }
  if(glasses)line('#9d5730',[faceX-.049,ey+.008,rz+.139],[faceX+.049,ey+.008,rz+.139],.023)
  // The hat replaces the entire cap of the head. Stitching and brim use its actual cross section.
  function wrap(rows,edge){
   grid(rows.length-1,64,(u,v,j)=>{
    const a=TAU*u,[r,d,tint,ny]=rows[j],cut=mix(edge(0)-rollHat,edge(a),min(1,r*1.55)),[x,y,z]=crossPt(a,cut,false)
    const ang=cos(a),front=sin(a)
    vtx([(x-lean*cut)*r+lean*cut,y+d,z*r],unit([ang*sqrt(1-ny*ny),ny,front*sqrt(1-ny*ny)]),rgb(tint))
   })
  }
  mat=1.09375
  if(cap){
   const khaki='#cd9651',straw='#ffdc94',olive='#546432'
   const profile=[[.937,-.004,'#513922',-.9],[1.03,-.023,'#865231',-.9],[1.169,-.075,'#b57638',-.65],[1.201,-.057,'#9a592f',-.27],[1.207,-.031,khaki,.25],[1.193,-.017,straw,.65],[1.159,-.009,'#d49d55',.75],[1.15,-.003,'#fbd897',.8],[1.05,.056,khaki,.81],[1.01,.068,'#915329',.71],[1.009,.073,'#32361e',.15],[.997,.094,olive,.16],[.98,.179,'#778049',.16],[.968,.198,'#383d20',.16],[.961,.205,'#af773a',.21],[.948,.221,straw,.18],[.873,.358,khaki,.29],[.835,.421,'#f6cf90',.51],[.823,.43,'#bb7d40',.52],[.807,.449,'#ffda98',.57],[.707,.519,'#eebc79',.72],[.556,.548,'#f5ca88',.92],[.374,.566,'#efbe79',.97],[.039,.575,'#ffdc96',1],[0,.576,khaki,1]]
   wrap(profile,seam)
   const cloth=(a,r,dy)=>{
    const cut=seam(a),[x,y,z]=crossPt(a,cut,false)
    return [(x-lean*cut)*r+lean*cut,y+dy,z*r]
   }
   for(let j=0;j<46;j++){
    const a=j*TAU/46
    tube('#ffe3a8',cloth(a,1.14,.008),cloth(a+.065,1.14,.008),.006,.006,5)
   }
   for(let j=0;j<6;j++){
    const a=TAU*j/6+.042
    for(let k=14;k<17;k++){
     const [r,d]=profile[k],[n,e]=profile[k+1]
     tube('#b5793c',cloth(a,r+.005,d),cloth(a,n+.005,e),.007,.007,6)
    }
   }
   const loc=cloth(.94,.998,.135)
   group(loc,.443,()=>{
    ball('#713f28',0,0,0,.085,.085,.039,20)
    ball('#efab45',0,.004,.016,.063,.062,.037,20)
    ball('#ffe39c',-.014,.024,.052,.022,.02,.01,12)
   })
  }
  if(hat===9){
   const edge=a=>.398+.079*cos(a)*[.4,-1,1,.5,-.4,.7,.4,.3,.4][i]
   const rib=[[0,.004,'#16413e'],[.037,.024,'#024338'],[.084,.033,'#009378'],[.19,.036,'#029c83'],[.197,.038,'#ffeaba'],[.316,.038,'#fff9e6'],[.325,.036,'#057a62'],[.664,.036,'#00a584'],[.675,.038,'#fbeed0'],[.796,.038,'#fffdea'],[.805,.036,'#04826e'],[.924,.033,'#06a684'],[.978,.024,'#006758'],[1,.004,'#094c42']]
   grid(rib.length-1,112,(u,v,j)=>{
    const [f,offset,c]=rib[j],a=u*TAU,t=edge(a)+(f-.5)*.193/h,[x,y,z]=crossPt(a,t)
    vtx([x+offset*cos(a),y,z+offset*sin(a)],unit([cos(a),t+2*(f-.5),sin(a)]),mul(rgb(c),1+.033*cos(u*TAU*56)))
   })
   let a=2.388,[x,y,z]=crossPt(a,edge(a))
   group([x-.032,y,z+.028],-.665,()=>{box('#006350',0,0,0,.087,.202,.035,.01);box('#edfff3',0,.011,.019,.046,.028,.01,.004)})
  }
  function leafBlade(side,size,color){
   group([0,0,0],roll(side*.493),()=>{
    const pt=u=>[side*u*size,.063*sin(u*PI),.066*pow(max(0,sin(u*PI)),.63)]
    grid(12,32,(u,v)=>{
     const a=TAU*v,r=pow(max(0,sin(u*PI)),.63)
     const n=unit([side*(2*u-1)*.59,cos(a),sin(a)])
     vtx([side*u*size,.063*sin(u*PI)+r*.101*cos(a),r*.066*sin(a)],n,mul(rgb(color),.81+.255*(1-u)+.08*cos(a)))
    })
    for(let j=0;j<8;j++)tube('#bce964',pt(j/9),pt((j+1)/9),.009,.007,5)
   })
  }
  group([lean*.82,h*.91,0],roll(rollHat),()=>{
   if(hat===0){
    tube('#448027',[0,-.038,0],[.016,.224,0],.046,.031)
    group([.016,.19,0],0,()=>{leafBlade(-1,.472,'#96ce35');leafBlade(1,.51,'#56b638')})
   }else if(hat===1){
    const roomy=i===8?1.1:1,w=rx*.988*roomy,b=rz*1.058*roomy
    const crown=(a,u,f=1)=>[w*f*cos(a)*cos(u*PI*.5),-.143+.486*sin(u*PI*.5),b*f*sin(a)*cos(u*PI*.5)]
    grid(19,72,(v,u)=>{
     const a=v*TAU
     vtx(crown(a,u),unit([cos(a),2.1*Math.tan(u*PI*.5),sin(a)]),mul(rgb('#f34738'),(.94+.072*sin(a*3)**2)*(1-.35*max(0,1-u*9))))
    })
    grid(4,72,(v,u)=>{
     const a=TAU*v,step=round(u*4),r=[.73,.94,.99,1,.995][step],y=[-.164,-.16,-.151,-.112,-.074][step]
     vtx([w*r*cos(a),y,b*r*sin(a)],unit([cos(a),u<.49?-.81:.14,sin(a)]),rgb(['#6e2423','#842223','#9c2921','#cc3427','#ed4938'][step]))
    })
    for(let j=0;j<6;j++){
     const a=j*TAU/6+PI*.5
     for(let k=0;k<11;k++)tube('#b9322b',crown(a,k/11,1.002),crown(a,(k+1)/11,1.002),.008,.008,6)
     const b=crown(a+PI/6,.485,1.012)
     ball('#b22129',...b,.019,.02,.017,10)
    }
    ball('#a81e2a',0,.35,0,.067,.038,.067)
    const bill=(u,v,y=0)=>{
     const f=2*u-1,t=sqrt(max(0,1-f*f))
     return [w*.971*f,-.071-.101*f*f-.087*v+y,b*(.936*t+.585*t**.58*v)]
    }
    grid(7,56,(u,v)=>vtx(bill(u,v),unit([(u-.5)*.72,.9,.14]),rgb(v>.94?'#c93630':'#f94436')))
    for(let j=0;j<45;j++){
     tube('#ac2921',bill(j/45,1,-.022),bill((j+1)/45,1,-.022),.024,.024,7)
     if(j%2)tube('#ff9872',bill(j/45,.79,.006),bill((j+1)/45,.79,.006),.006,.006,5)
    }
    group([0,.105,b*.879],tilt(-.495),()=>{
     box('#ffe6be',0,0,0,.217,.137,.043,.019);ball('#be3123',0,.006,.025,.061,.032,.01)
    })
   }else if(hat===2){
    ball('#ff8616',0,.157,0,.242,.215,.239,30,.89)
    cyl('#5f8131',0,.339,0,.033,.108,.016,9)
    group([0,.383,0],roll(-.28),()=>leafBlade(1,.304,'#6ba433'))
   }else if(hat===3){
    cyl('#cfb99f',0,-.111,0,.511,.359,.49,40);cyl('#fff9e9',0,-.105,0,.54,.31,.511,48)
    ring('#fff3d7',[0,-.094,0],.532,.022);ring('#d5a665',[0,-.066,0],.542,.009)
    for(let n=0;n<16;n++){const a=n*TAU/16;tube('#eadbc4',[.537*cos(a),-.036,.537*sin(a)],[.512*cos(a),.206,.512*sin(a)],.011,.016,7)}
    for(let n=0;n<7;n++)ball(white,.364*cos(n*TAU/7),.314,.35*sin(n*TAU/7),.267,.259,.238,21)
    ball(white,0,.397,0,.404,.331,.353,22)
   }else if(hat===5){
    grid(24,112,(u,v)=>{
     let a=u*TAU,b=v*PI*.5,r=pow(cos(b),.86)*(1+.009*cos(a*56))
     vtx([rx*r*cos(a),-.088+.558*sin(b),rz*r*sin(a)],unit([cos(a),1.53*Math.tan(b),sin(a)]),mul(rgb('#f46c37'),.965+.067*cos(a*56)))
    })
    const rib=[[-.176,.99,'#982a16'],[-.161,1.029,'#c34a20'],[-.132,1.044,'#ff833c'],[.028,1.05,'#fc7530'],[.048,1.028,'#ff9947'],[.052,.954,'#ad341c']]
    grid(rib.length-1,144,(u,v,j)=>{
     const a=u*TAU,[y,w,c]=rib[j],r=w+.009*cos(a*48)
     vtx([rx*r*cos(a),y,rz*r*sin(a)],unit([cos(a),j===0?-.74:j===4?.53:.13,sin(a)]),mul(rgb(c),.986+.118*cos(a*48)))
    })
    group([rx*.42,-.054,rz*.96],.34,()=>{box(cream,0,0,0,.151,.168,.038,.019);box('#cb512b',0,0,.022,.069,.033,.023,.011)})
    ball('#fad8ad',0,.516,0,.14,.14,.14,22)
    for(let j=0;j<12;j++)ball(cream,.124*cos(j*2.4),.507+.096*sin(j*1.12),.092*sin(j*2.4),.043)
   }else if(hat===6){
    group([.16,.041,.349],tilt(.18),()=>{
     for(let j=0;j<8;j++)group([0,0,0],roll(j*TAU/8),()=>ball(white,.187,0,0,.158,.088,.082,16))
     ball('#ef9a17',0,0,.041,.132,.133,.1);ball('#ffd34a',0,.009,.072,.114,.119,.086)
    })
   }else if(hat===7){
    cyl('#ffd55a',0,-.12,0,.379,.802,.014,36)
    ring('#ef9741',[0,-.102,0],.374,.024)
    for(let j=0;j<3;j++){const y=.016+j*.196,r=.329-j*.089;cyl(['#43b4a2','#f45155','#65b7ec'][j],0,y,0,r,.093,r-.042,32)}
    ball(red,0,.681,0,.105)
   }
  })
  if(hat===8){
   grid(54,14,(u,v)=>{
    const a=u*PI,b=v*TAU,c=cos(a),d=sin(a)
    vtx([(rx+.074)*signed(c)+.062*c*cos(b),(h+.093)*signed(d)+.061*d*cos(b),.084*sin(b)],unit([c*cos(b),d*cos(b),sin(b)]),rgb(cos(b)>.25?'#397cc4':'#1e3558'))
   })
   for(let s of [-1,1]){
    const ear=(off,l,r,c)=>tube(c,[s*(rx+off),0,0],[s*(rx+off+l),0,0],r,r,32)
    ear(-.072,.136,.205,'#1b2841');ear(.059,.051,.234,'#28569b');ear(.106,.084,.216,'#497dca');ear(.188,.024,.173,'#284e88')
    ear(.209,.019,.119,'#5fa2ed');ear(.222,.018,.052,'#ffca56')
    box('#b1dafa',s*(rx+.064),.148,.152,.053,.11,.052,.018)
   }
  }
  mat=rockTag
 })
}

function panes(x,y,z,w,h){
 box(wood,x,y,z,w+.1,h+.1,.097)
 box('#76c8d6',x,y,z+.06,w,h,.044)
 for(const s of [0,1])box(cream,x,y,z+.09,s?w:.052,s?.047:h,.048)
}
function gallery(){
 box('#f1e2ce',0,.12,0,3.59,.26,2.38,.1)
 box(white,0,.926,0,3.32,1.64,2.13,.06)
 box('#e1e6d7',-.7,1.89,-.44,1.934,1.046,1.152,.078)
 box(white,-.7,2.393,-.44,2.001,.152,1.241,.056)
 box('#467983',-.7,1.995,.142,1.141,.377,.055)
 box(white,0,1.81,0,3.67,.186,2.527,.066)
 box('#494846',.427,.917,1.069,2.17,1.577,.067)
 for(let s=0;s<3;s++)box(s===0?'#26595f':'#78b4bd',-.245+.677*s,.94,1.122,.607,1.45,.056)
 box(yellow,-.068,.894,1.169,.047,.316,.056)
 for(let s of [-1,1])box(cream,1.56*s,.86,1.104,.147,1.638,.219)
 box('#dddacc',-.228,.116,1.414,1.31,.174,.58)
 box(dark,-1.071,1.01,1.106,.815,.961,.06)
 box('#ffe298',-1.071,1.01,1.15,.729,.875,.055)
 ball('#fd693a',-1.156,1.134,1.203,.239,.234,.049);box(teal,-.953,.818,1.187,.389,.308,.054)
 group([1.673,.898,-.26],PI/2,()=>panes(0,.154,0,.84,.74))
}
function lighthouse(){
 cyl('#f3e4ca',0,0,0,.923,.197,.9,36)
 for(let j=0;j<5;j++)cyl(j%2?'#ee5342':cream,0,j*.493+.186,0,.74-j*.066,.496,.74-(j+1)*.066,32)
 cyl('#273a52',0,2.64,0,.612,.173,.623,32)
 for(let j=0;j<8;j++){
  const a=TAU*j/8
  cyl('#445363',.467*cos(a),2.776,.467*sin(a),.034,.566)
 }
 ring('#343f5a',[0,2.851,0],.589,.043);cyl('#ffcb55',0,2.765,0,.371,.539,.361)
 cyl('#ef543b',0,3.28,0,.638,.44,.054,36);ball('#f8b337',0,3.734,0,.12)
 box('#29475c',0,.547,.69,.465,.65,.102,.045);ball(yellow,.12,.517,.75,.048)
}
function tent(){
 const linen='#ffcd7b',hemp='#ad6f3f'
 for(let side of [-1,1]){
  group([0,2.296,0],roll(side*1.018),()=>box(side<0?'#ffe097':'#efa952',-side*1.359,0,0,2.736,.108,2.478,.042))
  for(const z of [-1.23,1.23])tube(hemp,[side*1.456,.042,z],[-side*.31,2.783,z],.071,.076)
  for(let z of [-.83,.83]){tube(cream,[side*.759,1.194,z],[side*1.827,.14,z],.018);cyl(hemp,side*1.815,0,z,.052,.243)}
 }
 for(let i=0;i<2;i++){
  const c=rgb(i?linen:'#7f452f')
  grid(1,2,(u,v)=>vtx([(u-.5)*(1-v)*2.794,2.217*v+.032,i?-1.169:.81],[0,0,i?-1:1],c))
 }
 for(let s of [-1,1]){
  const c=rgb('#ffdb8d');grid(1,2,(u,v)=>vtx([s*(1-v)*(1.38-.54*u),2.198*v+.031,1.173],[0,0,1],c))
 }
 tube(hemp,[0,2.36,-1.37],[0,2.36,1.37],.078)
 box('#e08936',0,.21,1.017,1.337,.393,.586,.176);box('#f8d782',0,.24,1.132,.328,.385,.552,.139)
 ring(cream,[0,2.431,1.233],.13,.042,true,16)
}
function fitness(){
 const graphite='#314053',metal='#8ca9a9',mint='#24b6ae'
 box('#f7dbab',0,.091,0,4.22,.197,2.497,.076)
 box('#658f95',-.535,.212,0,2.64,.097,1.88,.045)
 for(let i of [-1,1])box(cream,-.51+1.36*i,1.303,-.742,.26,2.54,.293,.058)
 box('#ffe2aa',-.541,1.39,-.814,2.582,2.38,.127)
 box('#237d80',-.52,2.53,-.521,3.43,.226,1.481,.075)
 box(mint,-.52,2.682,-.521,3.53,.163,1.566,.054)
 box('#f58430',-.51,1.961,-.682,1.077,.113,.12)
 for(let s of [-1,1])box('#f58430',-.51+s*.473,1.961,-.682,.194,.492,.129,.061)
 for(let side of [-1,1]){
  let x=-.54+side*.69
  cyl(metal,x,.232,.102,.068,1.081)
  box(graphite,x,.307,.102,.204,.141,.863)
  for(let j=0;j<2;j++){let x1=-.54+side*(.92+.164*j);tube(j?'#ff9c35':graphite,[x1-.072,1.302,.108],[x1+.072,1.302,.108],.43-.082*j)}
 }
 tube(graphite,[-1.903,1.301,.108],[.831,1.301,.108],.067)
 box('#213644',-.53,.643,.521,.556,.158,1.293,.07)
 for(let s of [-1,1])box(metal,-.53,.406,.514+.433*s,.22,.342,.153)
 for(let z of [-.84,.682]){cyl(graphite,1.596,.155,z,.078,2.064);cyl(cream,1.596,.176,z,.184,.21)}
 tube(wood,[1.596,2.19,-.84],[1.596,2.19,.682],.071)
}
let vent=[0,0,0]
// A flat round facing the front
const disc=(c,x,y,z,r,d=.06)=>tube(c,[x,y,z],[x,y,z+d],r,r,40);
function awning(x,y,z,w,colors,n=8){
 for(let j=0;j<n;j++){const c=colors[j%2],u=x+(j-(n-1)/2)*w/n;group([u,y,z],tilt(.42),()=>box(c,0,0,0,w/n+.004,.085,.66));ball(c,u,y-.165,z+.3,w/n/2,.12,.045,12,.74)}
}
function records(){
 box('#3d5f93',0,.1,0,3.16,.22,2.26,.05);box('#5d86bd',0,1.03,0,3,1.72,2.1,.07);box(cream,0,1.95,0,3.2,.2,2.3,.06);box('#3d5f93',0,2.09,0,2.96,.14,2.06,.04)
 // The record on the roof
 box(wood,0,2.27,.42,.62,.26,.4,.05);disc('#22283a',0,3.12,.36,.86,.13)
 for(const r of [.72,.6,.48])ring('#3b445c',[0,3.12,.5],r,.012,true,48)
 disc('#ff8a5c',0,3.12,.45,.33,.06);disc(cream,0,3.12,.49,.07,.04)
 panes(-.62,1.02,1.05,1.36,1.02);for(let j=0;j<6;j++)box(['#ff7a5c','#ffc64a','#fff3d6','#58b7a4','#f2a6b4','#8fb6e8'][j],-1.14+j*.208,.72,1.15,.17,.3,.05,.01)
 box('#2c4873',.92,.86,1.06,.72,1.36,.09,.03);box('#76c8d6',.92,1.12,1.11,.48,.62,.04);ball(yellow,.67,.78,1.15,.05)
 awning(0,1.79,1.28,2.9,['#fff4de','#ff8a5c'],9)
 for(const s of [-1,1])group([s*1.72,0,.72],0,()=>{box('#4b3931',0,.42,0,.44,.84,.42,.05);for(const [y,r] of [[.27,.145],[.6,.095]]){disc('#1f2433',0,y,.2,r,.03);disc('#ffb95a',0,y,.22,r*.42,.03)}})
}
function wardrobe(){
 box('#b9beb2',0,.1,0,3.3,.22,2.3,.05);box('#e3e7dc',0,1.13,0,3.14,1.94,2.14,.05);box('#fbfaf3',0,2.18,0,3.36,.2,2.36,.05);box('#47535f',0,1.0,1.05,2.78,1.56,.07,.03)
 box('#76c8d6',-.62,1.0,1.09,1.36,1.38,.05);box('#76c8d6',.84,1.0,1.09,.86,1.38,.05);box(cream,1.2,.95,1.15,.04,.42,.05)
 // Clothes in the window
 for(const [x,c,d] of [[-.98,'#2f4468','#f7f3e8'],[-.32,'#e9d9b4','#8a9b86']]){cyl('#8d6a48',x,.33,1.16,.024,.5);box(c,x,1.13,1.17,.4,.5,.12,.05);for(const s of [-1,1])group([x+s*.23,1.17,1.17],roll(s*.32),()=>box(c,0,-.05,0,.13,.44,.11,.04));box(d,x,1.13,1.24,.11,.46,.03,.01);ball('#c99b6d',x,1.44,1.17,.07)}
 // A hanger for a sign
 const at=(a,b)=>line('#c8874c',a,b,.055);at([-.62,2.5,.5],[.62,2.5,.5]);at([-.62,2.5,.5],[0,2.92,.5]);at([.62,2.5,.5],[0,2.92,.5]);at([0,2.92,.5],[0,3.06,.5])
 for(let j=0;j<8;j++){const p=j=>{const a=-PI*.5+j*PI*1.32/8;return [.12*cos(a),3.18+.12*sin(a),.5]};line('#8b96a1',p(j),p(j+1),.028)}
 for(const s of [-1,1])cyl('#8b96a1',s*.45,2.24,.5,.024,.26)
}
function rack(){
 for(const s of [-1,1]){cyl('#8b96a1',s*.66,0,0,.032,1.34);box('#6f7a85',s*.66,.03,0,.08,.06,.5,.02)}
 tube('#8b96a1',[-.72,1.34,0],[.72,1.34,0],.032,.032);
 for(const [x,c,l] of [[-.42,'#fbf8ee',.56],[-.14,'#30476d',.66],[.14,'#e8b9a7',.5],[.42,'#8fa28d',.62]]){box(c,x,1.2-l/2,0,.12,l,.5,.045);box('#c8874c',x,1.24,0,.03,.06,.26,.01)}
}
function coffee(){
 box('#9a6238',0,.1,0,3.06,.22,2.26,.05);box('#fbf1df',0,1.03,0,2.9,1.72,2.1,.07);for(const s of [-1,1])box('#c08a55',s*1.42,1.02,0,.16,1.76,2.16,.04)
 box('#c98f8f',0,1.98,0,3.18,.2,2.36,.07);box('#b47676',0,2.11,0,2.7,.12,1.96,.05)
 // The cup on the roof steams like a chimney
 cyl('#fffaf0',0,2.16,.1,.86,.07,.82,40);cyl('#fffaf0',0,2.22,.1,.46,.82,.66,40);ring('#f0a9a9',[0,2.86,.1],.628,.035,false,48);cyl('#6f4326',0,3.036,.1,.585,.02,.585,40);ring('#fffaf0',[0,3.03,.1],.63,.04,false,48)
 ring('#fffaf0',[.78,2.62,.1],.235,.068,true,30);puff(0,3.2,.1)
 panes(-.55,1.1,1.05,1.42,.86);box(oak,-.55,.6,1.24,1.66,.09,.44);for(const [x,c] of [[-1.0,'#f0a9a9'],[-.5,'#fffaf0'],[-.1,'#8fc2b4']]){cyl(c,x,.645,1.28,.075,.14,.09);cyl('#6f4326',x,.78,1.28,.078,.006)}
 box('#9a6238',.92,.88,1.06,.74,1.4,.09,.04);box('#76c8d6',.92,1.14,1.11,.5,.62,.04);ball(yellow,.66,.8,1.15,.05)
 awning(0,1.8,1.27,2.86,['#fffaf0','#e58f8f'],9)
}
function cinema(){
 box('#4a3b63',0,.08,-.2,3.5,.18,1.3,.05)
 for(const s of [-1,1]){box('#6d5591',s*1.52,1.4,-.35,.2,2.66,.3,.05);line('#4a3b63',[s*1.52,.2,-.35],[s*1.52,1.3,-.95],.06)}
 box('#5a4579',0,1.72,-.36,3.24,2.02,.16,.05);box('#fdf8ec',0,1.74,-.26,2.98,1.76,.07,.03)
 // The film: a lit evening sky, a hill and two pebbles. It glows after dark.
 box('#76c8d6',0,1.86,-.215,2.8,1.36,.04,0);disc('#fff3c4',.8,2.2,-.2,.2,.03);box('#5a78b8',0,1.13,-.19,2.8,.3,.05,0)
 for(const [x,c,r] of [[-.42,'#f3bab7',.27],[.12,'#9be0bf',.21]]){ball(c,x,1.36,-.16,r,r*.74,.06,20);for(const s of [-1,1])ball('#2b2423',x+s*r*.3+.03,1.4,-.1,.028,.034,.016,8)}
 box('#8b6fb8',0,2.84,-.34,3.4,.24,.24,.06);for(let j=0;j<11;j++)ball(j%2?'#ffd76a':'#ff9d7a',-1.5+j*.3,2.84,-.2,.062)
 // Ticket stand
 group([-1.22,0,.62],.12,()=>{box('#ff8a5c',0,.42,0,.72,.84,.5,.05);box('#fff4de',0,.88,0,.84,.09,.62,.03);for(const s of [-1,1])cyl('#fff4de',s*.33,.9,0,.028,.52);awning(0,1.5,.04,.86,['#fff4de','#ff8a5c'],5);cyl('#ff6a5a',.15,.92,.06,.09,.17,.125);for(let j=0;j<7;j++)ball('#fff0c2',.15+.07*cos(j*2.4),1.11+.03*(j%2),.06+.07*sin(j*2.4),.05)})
}
// A house shaped like a kennel, for someone who lives with a dog
function kennel(){
 const wall='#f8e8c8',tile='#d9777f'
 box('#a9683c',0,.1,0,3.0,.22,2.3,.05);box(wall,0,1.0,0,2.8,1.7,2.1,.07)
 for(let i=0;i<15;i++)box(wall,0,1.86+.075*i,0,2.72-.18*i,.09,2.06,0)
 for(const s of [-1,1])group([0,3.12,0],roll(-s*.7),()=>{
  box('#a9525b',1.02*s,-.06,0,2.14,.17,2.62,.05)
  for(let j=0;j<4;j++)for(let i=0;i<8;i++)box((i+j)%2?tile:'#e58c92',(j+.5)*.51*s,.1-j*.018,(i-3.5)*.33,.56,.13,.34,.06)
  box(cream,1.02*s,-.03,1.33,2.2,.2,.13,.05)
 })
 for(let i=0;i<8;i++)tube(tile,[0,3.24,-1.36+i*.34],[0,3.23,-1.0+i*.34],.12,.135)
 // Round doorway and a bone above it
 for(const [r,c,z] of [[.66,'#c98a4e',1.04],[.54,'#5d3a2a',1.09]]){box(c,0,.62,z,r*2,1.0,.07,.02);disc(c,0,1.1,z-.035,r,.07)}
 box('#e9a0a6',0,.26,1.35,.98,.07,.5,.03)
 line(cream,[-.26,2.2,1.12],[.26,2.2,1.12],.085);for(const s of [-1,1])for(const t of [-1,1])ball(cream,s*.32,2.2+t*.09,1.12,.115,.105,.09)
 for(const s of [-1,1])panes(s*1.03,1.12,1.05,.5,.56)
}
function puppy(){
 const fur='#f3e2c2',ear='#dcbf8e',ink='#2d2422'
 ball(fur,0,.36,-.08,.33,.36,.38,20);for(const s of [-1,1]){ball(fur,s*.17,.13,.2,.1,.13,.15);ball(fur,s*.24,.15,-.2,.15,.15,.2)}
 ball(fur,0,.83,.12,.34,.31,.31,22);ball('#fff4de',0,.75,.37,.17,.13,.13,16)
 for(const [x,y,z,r] of [[-.13,1.09,.1,.12],[.1,1.11,.12,.13],[0,1.1,0,.13],[-.22,.47,.16,.11],[.2,.45,.18,.11],[0,.5,.24,.13]])ball(fur,x,y,z,r)
 for(const s of [-1,1]){group([s*.31,.86,.06],roll(s*.28),()=>ball(ear,0,-.12,0,.1,.25,.15,16));ball(ink,s*.125,.88,.4,.036,.042,.03,10);ball(white,s*.125+.012,.895,.428,.011)}
 ball(ink,0,.8,.495,.056,.042,.04,12);for(const s of [-1,1])line(ink,[0,.745,.5],[s*.055,.705,.485],.009)
 ball('#f08a8a',0,.68,.475,.04,.05,.03);ring('#e2574c',[0,.56,.06],.215,.034);ball(yellow,0,.53,.29,.045)
 group([0,.5,-.42],tilt(.5),()=>ball(fur,0,.1,0,.1,.19,.1))
}
// A low stone house under a roped straw roof
function stonehouse(){
 const shades=['#6f737d','#7d818b','#61656f','#8a8e97']
 box('#565a63',0,.62,0,3.1,1.24,2.1,.12)
 const wall=(n,at)=>{for(let j=0;j<4;j++)for(let i=0;i<n;i++){const [x,z]=at((i+(j%2?.5:0)+.1*rnd())/n);ball(shades[Math.floor(rnd()*4)],x,.17+j*.31,z,.19+rnd()*.035,.165,.13,10,.75)}}
 wall(9,u=>[-1.48+u*2.96,1.05]);for(const s of [-1,1])wall(6,u=>[s*1.55,-.95+u*1.9])
 const roof=(u,v,g=0)=>{const a=u*TAU,t=v*PI*.5,p=x=>Math.sign(x)*pow(abs(x),.7);return [(1.95+g)*p(cos(a))*pow(cos(t),.62),1.2+(.98+g)*pow(sin(t),.9),(1.52+g)*p(sin(a))*pow(cos(t),.62)]}
 grid(14,56,(u,v)=>{const p=roof(u,v),n=unit([p[0]/3.8,.18+1.5*v,p[2]/2.3]);vtx(p,n,mul(rgb('#e6bd6b'),.93+.09*sin(u*TAU*28)*(1-v)))})
 grid(1,56,(u,v)=>{const p=roof(u,0);vtx([p[0]*mix(1,.72,v),1.2-.02*v,p[2]*mix(1,.72,v)],[0,-1,0],rgb('#a87a3a'))})
 for(let k=0;k<12;k++)for(let j=0;j<6;j++)tube('#b0803f',roof(k/12,j/6,.018),roof(k/12,(j+1)/6,.018),.022,.022,6)
 for(const v of [.16,.42])for(let k=0;k<36;k++)tube('#b0803f',roof(k/36,v,.018),roof((k+1)/36,v,.018),.022,.022,6)
 box('#8a5631',.1,.6,1.12,.92,1.14,.16,.03);box('#c98a4e',.1,.58,1.2,.74,1.02,.05,.02);line('#8a5631',[.1,.1,1.235],[.1,1.08,1.235],.018);for(const s of [-1,1])ball('#f0c15a',.1+s*.09,.6,1.25,.032)
 for(const x of [-.98,1.08])group([x,.68,1.12],0,()=>{box('#8a5631',0,0,0,.66,.6,.14,.03);box('#76c8d6',0,0,.07,.52,.46,.05,0);for(const s of [0,1])box(cream,0,0,.1,s?.52:.035,s?.035:.46,.03,.005)})
}
// A guardian carved from basalt beside a low wall and a crate of tangerines
function guardian(){
 const g='#747883',d='#5b5f69'
 for(let i=0;i<7;i++)for(let j=0;j<2;j++)ball(['#6f737d','#7d818b','#61656f'][(i+j)%3],-1.0+i*.31+(j?.14:0),.14+j*.24,-.42,.2,.155,.17,10,.75)
 cyl(g,-.3,0,.12,.25,.72,.27,26);ball(g,-.3,.92,.12,.29,.33,.27,24);cyl(d,-.3,1.1,.12,.31,.07,.3,26);ball(g,-.3,1.2,.12,.24,.17,.23,20)
 for(const s of [-1,1]){ball('#92969f',-.3+s*.105,.96,.355,.068,.075,.035,14);ball('#3d4048',-.3+s*.105,.955,.382,.03,.036,.02,10);ball(d,-.3+s*.3,.92,.1,.05,.11,.07)}
 ball(d,-.3,.86,.39,.06,.09,.05,12);line('#4a4d55',[-.36,.73,.37],[-.24,.73,.37],.014)
 for(const [s,y] of [[-1,.5],[1,.38]])tube(d,[-.3+s*.25,y,.2],[-.3-s*.03,y+.01,.4],.058,.05,10)
 box('#c98a4e',.52,.15,.16,.62,.28,.46,.03);for(let i=0;i<9;i++)ball(i%4?'#ff9526':'#ffab3d',.34+(i%3)*.18,.31+(i>6?.08:0),.02+Math.floor(i/3)*.14,.095,.085,.095,14)
}
function car(){
 box('#e4574c',0,.36,0,1.66,.32,.78,.13);box('#e4574c',-.06,.6,0,.98,.26,.7,.12);box('#76c8d6',-.06,.64,0,.84,.2,.73,.05);box('#fff4de',0,.31,0,1.7,.07,.8,.03)
 for(const x of [-.5,.5])for(const s of [-1,1]){tube('#2a2d38',[x,.19,s*.3],[x,.19,s*.42],.19,.19,22);tube('#e8edf0',[x,.19,s*.42],[x,.19,s*.435],.09,.09,16)}
 for(const s of [-1,1]){ball('#fff3c4',.83,.4,s*.25,.05,.075,.075);ball('#ffb0a0',-.83,.4,s*.27,.03,.05,.08)}
}
function puff(x,y,z){
 vent=place([x,y,z])
 for(let q=0;q<4;q++)group([x,y,z],0,()=>ball(white,0,0,0,.064+q*.014),1,8+q)
}
function bread(){
 box('#c37043',0,1.01,0,3.043,2.02,2.301,.086)
 box('#ffe1a0',0,1.236,0,3.079,1.746,2.329,.071)
 for(let j=0;j<18;j++){
  let a=PI*j/18,b=PI*(j+1)/18
  for(let z of [-1.15,1.151]){
   let c=rgb('#ffdb92')
   grid(1,1,(u,v)=>vtx([1.53*cos(mix(a,b,u))*v,1.967+sin(mix(a,b,u))*v,z],[0,0,Math.sign(z)],c))
  }
  group([1.615*cos(a+.0873),1.973+1.082*sin(a+.0873),0],roll(Math.atan2(1.082*cos(a+.0873),-1.615*sin(a+.0873))),()=>box(j%2?'#e86335':'#f17138',0,0,0,.301,.177,2.719,.041))
 }
 box('#ae5840',1.002,2.791,-.693,.493,1.358,.484,.048);box(cream,1,3.45,-.696,.675,.177,.636,.057);puff(1,3.581,-.69)
 box('#813f27',-.23,1.021,1.183,2.201,1.825,.19,.05)
 for(let s of [.265,.831,1.35]){
  box(oak,-.23,s,1.408,2.131,.079,.536)
  for(let j=0;j<3;j++){
   let x=-.907+.676*j
   ball(j===1?'#ffbe46':'#eb8931',x,s+.178,1.445,.271,.161,.199)
   for(let i of [-1,0,1])ball('#ffea9c',x+i*.081,s+.289,1.541,.023,.036,.035)
  }
 }
 for(let j=0;j<8;j++){
  let c=j%2?'#fff4de':'#ff9826',x=-1.29+j*.308
  group([x,1.941,1.512],tilt(.401),()=>box(c,0,0,0,.309,.094,.77))
  ball(c,x,1.756,1.866,.156,.138,.049,12,.74)
 }
 panes(1.204,1.201,1.165,.349,.686)
 ball(oak,0,2.538,1.227,.572,.249,.114)
 for(let j of [-1,0,1])group([.211*j,2.544,1.33],roll(-.54),()=>box(cream,0,0,0,.068,.212,.064))
}
function field(){
 for(let j=0;j<21;j++){
  const x=j%7*.177,z=Math.floor(j/7)*.26,h=.574+rnd()*.409
  tube('#ba8033',[x,0,z],[x+.049,h,z],.023,.019,6)
  for(let k=0;k<4;k++)ball(k%2?'#eda72a':'#ffcf48',x+.049+(k%2?-.04:.04),h+k*.078,z,.057,.086,.057,7)
 }
}
function hydrangea(){
 cyl('#d57640',0,0,0,.276,.433,.384);cyl(oak,0,.358,0,.415,.095)
 for(let j=0;j<7;j++)ball('#4eaa46',.282*cos(j),.49,.282*sin(j),.183,.118,.174)
 for(let j=0;j<6;j++)ball(j%2?'#9c9def':'#728edd',.207*cos(j),.749+.128*sin(j*3),.222*sin(j),.214,.185,.204)
}
function fire(){
 for(let j=0;j<9;j++)ball('#9c9385',.461*cos(j*TAU/9),.093,.461*sin(j*TAU/9),.147,.114,.147)
 for(let s of [-1,1])tube(wood,[-.29,.181,s*.206],[.29,.19,-s*.206],.109)
 for(let i=0;i<5;i++){let a=i*2.39,h=.54+.422*cos(i*.92);tube(i%2?'#ff7b26':'#ffb122',[.188*cos(a),.246,.189*sin(a)],[.137*sin(a),.348+h*.703,0],.215,.014)}
}

const gardens=[
 [[-3.81,-.91,.86,0],[-2.84,-2.375,.84,1],[-1.83,-2.98,.96,1],[.25,-3.02,.96,1],[1.57,-2.696,.76,1],[3.27,-1.775,.88,2],[4.14,-.494,.621,1]],
 [[-3.88,-1.01,.83,1],[-2.696,-2.512,.676,1],[.176,-2.793,.795,2],[1.5,-2.984,.67,1],[3.644,-1.231,.876,1]],
 [[-3.32,-1.647,.81,0],[-1.854,-2.535,.739,1],[-.621,-3.205,.872,1],[.71,-2.903,.712,0],[3.711,-1.171,.695,0]],
 [[-4.051,-.354,.814,1],[-3.129,-1.576,1.024,1],[-2.033,-2.789,.93,1],[-.496,-3.074,1.048,1],[1.163,-2.677,.836,1],[2.825,-2.22,1.064,1],[3.844,-.965,.86,1]],
 [[-3.855,-.783,.818,0],[-2.701,-2.073,.981,0],[-1.269,-2.97,.842,1],[.741,-2.867,.888,0],[3.18,-1.791,.924,0],[4.077,-.445,.656,0]],
 [[-3.827,-.918,.851,0],[-2.54,-2.395,.793,1],[-1.157,-2.947,.89,1],[1.43,-2.447,.913,1],[3.627,-1.471,.937,0],[4.256,-.061,.671,1]]
,
 [[-3.9,-.8,.8,2],[-2.86,-2.2,.95,0],[-1.7,-2.98,.88,1],[.35,-3.0,.92,0],[1.75,-2.62,.84,2],[3.35,-1.7,.9,1],[4.12,-.5,.62,0]],
 [[-3.95,-.9,.78,1],[-2.8,-2.42,.86,1],[-1.2,-3.02,.8,2],[.7,-2.98,.86,1],[2.5,-2.35,.92,1],[3.75,-1.2,.8,2]],
 [[-3.9,-.82,.84,0],[-2.75,-2.25,.96,2],[-1.4,-3.0,.9,0],[.6,-3.02,.84,2],[2.35,-2.42,.95,0],[3.62,-1.4,.85,0],[4.2,-.2,.6,2]],
 [[-3.95,-.95,.9,1],[-2.95,-2.1,.98,1],[-1.75,-2.95,1,1],[.0,-3.1,.95,1],[1.6,-2.8,.98,1],[3.0,-2.1,.92,1],[4.0,-.85,.8,1]],
 [[-3.9,-.85,.86,0],[-2.8,-2.25,.9,2],[-1.45,-3.02,.9,1],[.45,-3.0,.94,0],[1.95,-2.58,.84,1],[3.4,-1.6,.92,2],[4.15,-.4,.62,1]],
 [[-3.92,-.85,.8,0],[-2.8,-2.2,.88,0],[-1.45,-2.98,.86,0],[.5,-3.05,.9,0],[2.0,-2.6,.84,0],[3.35,-1.7,.88,0],[4.12,-.5,.62,0]]]
// Islands 0 to 5 belong to the first members, 6 and up to those with ids from 7.
const islandOf=id=>id>6?id-1:id
const buildings=[[-1.008,-1.249,.258,.891],[-1.156,-1.426,.205,.97],[2.135,-1.282,-.255,.963],[-.849,-1.113,.29,.913],[-.588,-1.337,.16,.902],[-.181,-1.329,.279,.944],[-1.02,-1.28,.25,.93],[-1.0,-1.36,.22,.92],[-.98,-1.27,.24,.93],[-.72,-1.42,.16,.94],[-1.0,-1.3,.25,.93],[-1.0,-1.28,.2,.96]]
// Footprint and height of each prop, in the order of the picture sheet
const radius=[.761,.596,.935,.425,1.014,.605,.348,.602,.512,.397,.523,1.176,.3]
const objectTall=[1.018,2.522,1.115,.348,.682,2.275,1.392,.726,1.454,1.06,.916,2.119,1.99]
const botanics=[
 ['#baDF60','#ed6040','#ffba28'],['#c7db84','#e35341','#ed7460'],['#badd5f','#5b9fd8','#379cdd'],
 ['#92c565','#c77c44','#e99129'],['#c5dc60','#f9753b','#f89f24'],['#a1d876','#178e90','#08b6a3']
,
 ['#b4dd62','#5d86bd','#5d86bd'],['#bcd77c','#e3e7dc','#8fa28d'],['#c3e06a','#c98f8f','#f0a9a9'],['#a5d271','#8b6fb8','#8b6fb8'],
 ['#badd62','#d9777f','#e9a0a6'],['#b3d85f','#e6bd6b','#ff9a3c']]
// Every boat waits on the left of its island, so each voyage heads right.
const moorings=[[-4.545,5.625,.38],[-5.1,4.95,.42],[-5.15,4.9,.489],[-5.1,5,.45],[-5.05,5.05,.4],[-5.1,4.95,.43],[-5.1,4.95,.42],[-5.12,4.95,.45],[-5.08,5,.4],[-5.1,4.98,.44],[-5.1,4.95,.43],[-5.1,4.98,.41]]
const ground=.598
const grove=(x,z,s,kind)=>group([0,0,0],0,()=>tree(x,ground-.04,z,s,kind),1,6+rnd()*.85)
function strip(){
 // Two track lanes fit just inside the grass lip. The staggered start sits by the lighthouse.
 const band=(r1,r2,c,y)=>grid(1,154,(u,v)=>{
   const a=u*TAU,b=blob(a)*mix(r1,r2,v)
   vtx([-.087+5.24*b*cos(a),y,-.44+3.93*b*sin(a)],[0,1,0],rgb(c))
 })
 band(.735,.918,'#e87752',.614)
 for(let r of [.736,.827,.912])band(r,r+.007,'#fff7d6',.62)
 for(let j=0;j<8;j++){
  const a=.656+j*.032
  for(let q=0;q<2;q++){
   const b=blob(a)*(.76+.094*q),x=-.087+5.24*b*cos(a),z=-.44+3.93*b*sin(a)
   group([x,.625,z],-a,()=>box((j+q)%2?'#b55237':white,0,0,0,.121,.01,.163,0))
  }
 }
}
function world(i,color){
 isle=i;seed=987+i*1583;V=[];I=[];mat=0;marks=[]
 const [grass,roof,stripe]=botanics[i]
 style={roof:color||roof,stripe};spots={}
 land([[0,-.18,'#d29845',-1],[1,-.149,'#df9e50',0],[1,.066,'#e4aa5d',.08],[.985,.233,'#ffcb78',.61],[.945,.327,'#ffe39c',1],[0,.327,'#ffe39c',1]],5.84,4.89)
 land([[0,.31,'#c79243',-1],[1,.317,'#bd8938',0],[1,.389,'#96be3d',.06],[.993,.506,'#a2d33e',.5],[.967,.589,grass,.9],[.922,.598,grass,1],[0,.598,grass,1]],5.24,3.93,-.087,-.44)
 for(let j=0;j<217;j++){
  const a=rnd()*TAU,r=sqrt(rnd()),x=cos(a)*5.59*r*blob(a),z=sin(a)*4.55*r*blob(a),y=height(x,z),s=.02+rnd()*.067
  ball(y>.5?(j%2?'#d8eb7b':'#88c64e'):(j%2?'#f9bf6b':'#fff2bd'),x,y+.002,z,s*.86,.011,s*.656,5)
 }
 const [bx,bz,rot,sz]=buildings[i]
 if(i===2)strip()
 for(let j=0;j<7;j++){
  const v=j/6,x=mix(bx-.15,1.176,v)+.16*sin(v*5.29),z=mix(.224,3.419,v),r=.318+rnd()*.133
  if(i===2&&j>=4)continue
  ball('#ffe7b7',x,height(x,z)+.005,z,r,.057,r*.648,14,.69)
 }
 if(i!==2){fence(-3.669,-1.911,4,.521);fence(.204,-3.206,5,-.152);fence(3.286,-1.833,4,-1.101)}
 for(const p of gardens[i])grove(...p)
 for(let [x,z,r] of [[-4.367,-.32,.55],[-4.02,.184,.47],[-3.58,.15,.365],[-2.844,-.343,.32],[1.537,-1.91,.601],[2.486,-1.866,.454],[3.906,-.198,.543],[4.359,.375,.356],[-3.707,1.82,.29],[-3.195,2.055,.292],[3.624,1.524,.402],[3.322,2.051,.241],[-1.631,2.721,.223]]){
  if(i===2&&z>-.41)continue
  if(i===5&&x>3.5&&z<.2)continue
  x+=rnd()*.154-.081;z+=rnd()*.195-.092
  bush(x,height(x,z)-.023,z,r,rnd()>.45?'#57b84c':'#86cb37')
 }
 if(!i)cottage(bx,bz,rot)
 else{
  group([bx,ground,bz],rot,[null,gallery,lighthouse,tent,bread,fitness,records,wardrobe,coffee,cinema,kennel,stonehouse][i],sz)
  signal('home',[bx,ground+[0,2.62,3.95,2.75,2.95,2.75,4.05,3.35,3.3,3.05,3.4,2.35][i]*sz,bz],'HouseHeart')
 }
 if(i===1)group([1.715,ground,-1.284],-.236,()=>{box('#fff2d3',0,.107,0,1.372,.237,.849,.054);ring('#f95b36',[0,.991,0],.69,.141,true)})
 if(i===4)group([1.571,ground,-1.143],-.25,field)
 if(i===3){group([1.295,ground,-1.119],0,lantern);group([1.971,ground,-.86],-.421,()=>{cyl(wood,0,0,0,.381,.564);cyl('#f8bc78',0,.561,0,.369,.035)})}
 if(i===6)group([1.75,ground,-1.0],-.3,()=>{for(const [x,z,c] of [[-.36,0,'#c98a4e'],[.42,.1,'#b8763f']]){box(c,x,.2,z,.66,.4,.5,.03);for(let j=0;j<6;j++)group([x-.22+j*.088,.4,z],roll(-.12),()=>box(['#ff7a5c','#ffc64a','#58b7a4','#f2a6b4','#8fb6e8','#fff3d6'][j],0,0,0,.045,.42,.42,.005))}})
 if(i===7)group([1.78,ground,-.98],-.3,rack)
 if(i===8)group([1.72,ground,-1.05],-.25,()=>{cyl(wood,0,0,0,.06,.72);cyl(oak,0,.7,0,.44,.07,.44,28);cyl('#fffaf0',-.12,.77,.06,.09,.15,.11);cyl('#6f4326',-.12,.915,.06,.1,.006);box('#c98f8f',.15,.79,-.03,.2,.05,.27,.01);box('#8fc2b4',.16,.84,-.02,.19,.05,.25,.01)})
 if(i===9)group([2.1,ground,-.72],-.42,car)
 if(i===10)group([1.62,ground,-.5],-.12,()=>{puppy();cyl('#6fb7d8',.62,0,.22,.19,.13,.23,26);cyl('#8a5631',.62,.12,.22,.17,.02);ball('#ff6f5e',-.62,.12,.34,.12);ball(white,-.62,.14,.43,.05,.05,.03)})
 if(i===11)group([1.75,ground,-.86],-.16,guardian)
 if(i===5)group([2.24,ground,-.864],-.28,()=>{for(let s of [-1,0,1]){cyl('#fb613c',0,0,.72*s,.188,.54,.033);cyl(white,0,.212,s*.72,.129,.094,.098)}})
 for(let [x,z,n,r] of [[-3.944,.873,6,.458],[-2.412,2.39,6,.575],[3.56,.468,7,.491],[2.968,2.086,5,.441],[-1.121,2.978,5,.319],[.864,-1.028,6,.439]]){
  if(i===2&&abs(x)>2)continue
  blooms(x+rnd()*.253-.146,z+rnd()*.162-.053,n,r)
 }
 dock(1.263,3.623,-.354)
 // Stable per-island seeds keep the shoreline intact through edits.
 const coast=(a,r)=>[cos(a)*5.84*r*blob(a),sin(a)*4.89*r*blob(a)]
 for(let a of [.28,.774,2.172,2.67,3.516,4.031,5.589]){
  const [x,z]=coast(a+(rnd()-.5)*.32,.913)
  const r=.255+rnd()*.207
  rock(x,.331,z,r)
  if(r>.34)rock(x-.348,.325,z+.287,r*.635)
 }
 for(let a of [.561,1.887,2.453,3.309,5.545]){let [x,z]=coast(a+(rnd()-.5)*.19,.898);if(!i&&a===1.887){x+=1.2;z+=.12}star(x,z,.193+rnd()*.094)}
 const birdAt=[[0,1],[0,2],[1,3],[0,3],[1,2],[0,1,2]][i%6]
 for(let j=0;j<4;j++){
  const a=[.196,2.835,3.849,5.714][j]+(rnd()-.5)*.39
  const [x,z]=coast(a,1.118+rnd()*.036),r=.484+rnd()*.172
  rock(x,-.022,z,r)
  for(const d of [-1,1])rock(x+.21*cos(a)-.58*d*sin(a),-.042,z+.263*sin(a)+.58*d*cos(a),r*(.375+rnd()*.244))
  if(birdAt.includes(j))gull(x,r*.863-.067,z,1.27)
 }
 group([1.263,0,3.623],-.354,()=>gull([.467,-.183,.377,-.337,.439,-.149][i%6],.441,[2.317,2.149,.751,2.218,1.691,1.107][i%6],1.146))
 moored=part(()=>boat(0,0,0,1.026));homePin=spots.home
 landV=V.length;landI=I.length
}
function furniture(o){
 const [n,x,z,a]=o
 const drawers=[chair,()=>tree(0,0,0,.766,isle===3?1:2),cafe,()=>blooms(0,0,10,.506,0),picnic,parasol,mail,music,easel,hydrangea,fire,tent,lantern]
 group([x,ground+.019,z],a||0,drawers[n],n===11?.754:1,n===1?6.245:0)
}

// Put the props and the pebble on a finished island. Each prop keeps its vertex range so it can be dragged.
function furnish(items,open){
 V.length=landV;I.length=landI;mat=0;seed=2428;marks=[];spots={home:homePin};
 items.forEach((o,id)=>{
  const start=V.length;furniture(o);
  if(edit?.idx===id)group([o[1],ground,o[2]],0,()=>ring('#3188ff',[0,.075,0],max(.5,radius[o[0]]*.9),.04));
  marks.push({id,n:o[0],x:o[1],z:o[2],start,end:V.length})
 });
 // While editing, and in the preview, the photo and the song are marked whatever stands on my island.
 {
  const pin=(key,type,kinds)=>{const own=marks.filter(m=>!m.pin),taken=marks.filter(m=>m.pin),far=m=>min(9,...taken.map(t=>hypot(t.x-m.x,t.z-m.z)));
   const m=kinds.map(n=>own.find(m=>m.n===n)).find(Boolean)||guest&&key!=='mail'&&own.sort((a,b)=>far(b)-far(a))[0];if(m){m.pin=key;spots[key]={p:[m.x,ground+objectTall[m.n]+.3,m.z],type}}};
  // Every host has a daily photo and a song, whatever stands on the island.
  const guest=person.id||edit||open;
  if(!guest)pin('mail','Mail',[6]);pin('daily','Camera',[4,8]);pin('song','Music2',[7])
 }
 heroEye=statue(person,1.09)
}
// Pebbles are detailed, so shape each look once and stamp it wherever it stands.
const carved=new Map(),lookKey=({id,look:l})=>[id,l.hat,!!l.glasses,l.shape??id,l.rock||0].join('/');
function carve(p,sad=false){
 const key=lookKey(p)+'/'+sad;
 if(!carved.has(key)){
  if(carved.size>24)carved.clear();
  const old=[V,I,T,R,S,mat,eyeLine];
  let m;
  try{
   V=[];I=[];T=[0,0,0];R=axis;S=1;mat=1;pebble(p.id,p.look,sad);
   let top=0;for(let i=1;i<V.length;i+=10)top=max(top,V[i]);
   m={v:Float32Array.from(V),ind:Uint32Array.from(I),top,eye:eyeLine}
  }finally{[V,I,T,R,S,mat,eyeLine]=old}
  carved.set(key,m)
 }
 return carved.get(key)
}
function statue(p,s,sad){
 const {v,ind,eye}=carve(p,sad),from=V.length/10;
 for(let i=0;i<v.length;i+=10)V.push(v[i]*s,v[i+1]*s,v[i+2]*s,v[i+3],v[i+4],v[i+5],v[i+6],v[i+7],v[i+8],v[i+9]);
 for(const n of ind)I.push(from+n);
 return eye*s
}

const vs=`#version 300 es
precision highp float;
layout(location=0) in vec3 p;
layout(location=1) in vec3 n;
layout(location=2) in vec3 c;
layout(location=3) in float tag;
uniform mat4 view, light;
uniform vec4 actor;
uniform float time,squash,grow;
uniform vec4 vessel;
uniform vec4 crate;
uniform float crush;
uniform vec2 lids;
uniform vec3 vent;
out vec3 pos,N,col,uv,localPoint;
out float mode;
void main(){
 pos=p;N=n;mode=tag;col=c;localPoint=p;
 if(tag>=1.&&tag<1.5){
  float s=sin(actor.w),d=cos(actor.w);
  mat2 r=mat2(d,-s,s,d);
  pos.xz=r*p.xz;N.xz=r*n.xz;
  if(tag==1.25){
   pos.y=mix(pos.y,lids.x+.014*abs(p.x),lids.y*.955);
   col=mix(col,vec3(.172,.108,.087),smoothstep(.66,.96,lids.y));
  }
  pos.y*=(1.+.011*sin(3.*time))*(1.-squash);pos=pos*grow+actor.xyz;
 }
 if(tag==3.){
  float s=sin(vessel.w),d=cos(vessel.w);mat2 r=mat2(d,-s,s,d);
  pos.xz=r*p.xz;N.xz=r*n.xz;
  pos+=vessel.xyz;
  pos.y+=.056*sin(time*1.61)+.043*cos(time*1.63)*p.x;
 }
 if(tag==5.){
  pos.xz=crate.xz+(p.xz-crate.xz)*(1.+crush*.55);
  pos.y=crate.y+(p.y-crate.y)*(1.-crush)+crate.w;
 }
 if(tag>=6. && tag<7.){
  float a=fract(tag)*6.283;
  pos.x+=(.061*sin(time*1.63+a)+.028*sin(2.05*time+a*.61))*smoothstep(.62,3.32,p.y);
  pos.z+=.037*sin(time*1.26+a)*smoothstep(.68,3.46,p.y);
 }
 if(tag>=8. && tag<=11.){
  float t=fract((tag-8.)*.25+time*.273);
  pos=vent+(p-vent)*smoothstep(0.,.13,t)*(1.-smoothstep(.74,1.,t))*(.75+t*1.36);
  pos+=vec3(.43*t*t+.064*t*sin(time*2.06+tag),.057+t*1.295,-.16*t);
  col=mix(vec3(1.),vec3(.89,.953,.97),t);
 }
 uv=(light*vec4(pos,1.)).xyz*.5+.5;
 gl_Position=view*vec4(pos,1.);
}`
const fs=`#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 pos,N,col,uv,localPoint;
in float mode;
out vec4 color;
uniform vec3 sun,cam;
uniform float time;
uniform sampler2DShadow shadow;
uniform vec4 rip[8];
uniform vec3 islet,drop;
uniform float mood;
uniform vec3 sky[7];
uniform vec3 air;
// Colors of the hour: four sea tones, wave light, then a tint and lift for everything.
vec3 hour(vec3 c){return c*sky[5]+sky[6];}
// Dusk settles over the whole scene when a stone is let go.
vec3 dusk(vec3 c){float l=dot(c,vec3(.3,.59,.11));return mix(c,mix(vec3(l),c,.8)*vec3(.71,.69,.9)+vec3(.035,.02,.06),mood);}
float hash(vec2 p){vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
float noise(vec2 p){
vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
// Woven light on the water, fixed to the sea while the camera turns.
vec2 cellSeed(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.xx+p3.yz)*p3.zy);
}
float caustic(vec2 p,float t){
 vec2 q=p*vec2(.79,.887)+vec2(-.067,.033)*t;
 vec2 s=q;
 q+=.144*sin(vec2(s.y*2.69+s.x*.68,s.x*2.46-s.y*.64)+vec2(t*.28,t*.27));
 q+=.068*sin(vec2(s.y*5.6+s.x*2.27,s.x*4.83-s.y*2.6)+vec2(-t*.41,t*.31));
 q+=.032*sin(vec2(s.x*8.77+s.y*5.1,s.y*9.2-s.x*3.23)+t*.44);
 vec2 cell=floor(q),f=fract(q);
 vec3 d=vec3(9.);
 float phase=t*.37;
 for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
   vec2 k=vec2(float(i),float(j)),r=cellSeed(k+cell);
   vec2 v=k+.5+.51*(r-.5)+.151*sin(6.283*r.yx+vec2(phase,phase*.84))-f;
   float b=dot(v,v);
   d=vec3(min(d.x,b),min(d.y,max(d.x,b)),min(d.z,max(d.y,b)));
 }
 vec2 edge=(d.yz-d.xx);
 float aa=clamp(length(fwidth(s)),.001,.13);
 float spread=.003+aa*aa*.4;
 vec2 light=exp(-edge*edge/spread)*.65*sqrt(.003/spread)+.35*exp(-edge*edge/.047);
 float ripple=.64+.19*sin(p.y*2.93+1.84*p.x-t*.61)+.16*sin(p.y*3.19-p.x*3.12+t*.45);
 return (light.x+.77*light.y)*ripple;
}
float hash31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float noise3(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);
 return mix(mix(mix(hash31(i),hash31(i+e.yxx),f.x),mix(hash31(i+e.xyx),hash31(i+e.yyx),f.x),f.y),mix(mix(hash31(i+e.xxy),hash31(i+e.yxy),f.x),mix(hash31(i+e.xyy),hash31(i+e.yyy),f.x),f.y),f.z);}
float cloud(vec3 p){return noise3(p)*.53+noise3(p*2.07+7.)*.29+noise3(p*4.31+3.)*.18-.5;}
// Distance to the nearest scattered grain, and a number that belongs to it.
vec2 grain3(vec3 p){
 vec3 c=floor(p);vec2 best=vec2(9.);
 for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){
  vec3 q=c+vec3(i,j,k);float d=length(q+vec3(hash31(q+.3),hash31(q+17.7),hash31(q+41.1))-p);
  if(d<best.x)best=vec2(d,hash31(q+71.9));
 }
 return best;}
float vein(float v,float w){return 1.-smoothstep(w*.3,w+fwidth(v),abs(v));}
float wavy(vec3 p){return sin(p.x*4.1+p.z*2.3)*.5+sin(p.y*5.3-p.x*2.7)*.3+sin(p.z*6.1+p.y*3.1)*.2;}
// Shallow dimples of the basalt, placed by hand away from the face.
const vec4 pits[12]=vec4[12](vec4(-.62,.55,.56,.13),vec4(-.3,.78,.55,.09),vec4(.35,.74,.57,.12),vec4(.66,.42,.62,.08),vec4(.82,.12,.55,.12),vec4(-.85,.1,.5,.1),vec4(-.55,-.6,.58,.11),vec4(.5,-.62,.6,.09),vec4(.02,.62,.78,.07),vec4(-.9,.3,-.2,.13),vec4(.7,.4,-.6,.14),vec4(0,.5,-.86,.13));
vec3 stone(int k,vec3 p){
 vec3 q=p+40.;float w=wavy(p),m=cloud(q*2.6),fine=cloud(q*19.),dust=noise3(q*74.)-.5;
 dust*=1.-smoothstep(.35,1.,length(fwidth(p))*74.);
 vec3 c;
 if(k<7){
  float t;
  if(k==0){t=p.y/.51;float v=t+p.x*.85+.17*m+.05*fine;c=mix(vec3(.961,.894,.796),vec3(.859,.655,.443),.58*vein(v+.04,.085)+.32*vein(v-.13,.035)+.16*vein(v+.3,.02));}
  else if(k==1){t=p.y/.83;float v=t+p.x*.85+.16*m+.05*fine;c=mix(vec3(.286,.325,.396),vec3(.902,.859,.808),.88*vein(v+.43,.09)+.4*vein(v+.24,.03)+.3*vein(v+.6,.015));}
  else if(k==2){t=p.y/.61;c=mix(vec3(.867,.584,.31),vec3(1.,.859,.576),.56*vein(t-.62*p.x-.2*m-.25,.13)+.38*vein(t-.66*p.x-.16*m+.25,.1)+.25*vein(t-.6*p.x-.18*m-.02,.03));}
  else if(k==3){c=mix(vec3(.302,.298,.345),vec3(.17,.175,.21),.42*smoothstep(-.12,.26,cloud(q*6.)));}
  else if(k==4){vec2 g=grain3(vec3(p.x*6.+.9*p.y,p.y*13.,p.z*6.)+40.);c=mix(vec3(.867,.529,.365),vec3(1.,.898,.71),g.y<.42?.78*(1.-smoothstep(.16,.25,g.x+.12*fine)):0.);}
  else if(k==5){t=p.y/.54;c=mix(vec3(.569,.639,.608),vec3(.682,.812,.259),.9*smoothstep(.12,.5,t+.55*m+.16*fine));}
  else{t=p.y/.6;c=mix(vec3(.91,.69,.667),vec3(.973,.902,.855),.64*vein(t+.5*p.x+.2*m+.1,.1)+.36*vein(t+.5*p.x+.15*m-.3,.04));}
  return c*(1.+.14*fine+.05*m)+.035*dust;
 }
 if(k==15)return mix(vec3(.98,.27,.33),vec3(1.,.38,.41),clamp(.5+.55*w+.9*m,0.,1.))*(1.+.13*fine)+.05*dust;
 if(k==7){
  c=mix(vec3(.42,.435,.478),vec3(.49,.506,.549),clamp(.5+.6*wavy(p*1.3),0.,1.))*(1.+.2*fine);
  vec3 r=normalize(p);
  for(int i=0;i<12;i++){
   vec3 e=r-pits[i].xyz;float d=length(e)/pits[i].w+.5*fine,up=e.y/pits[i].w;
   c=mix(c,vec3(.325,.337,.376)*(1.-.12*up),.85*(1.-smoothstep(.62,.92,d)));
   c+=.075*(1.-smoothstep(0.,.17,abs(d-1.)))*smoothstep(.1,-.8,up);
  }
  return c+.05*dust;
 }
 if(k==8){
  c=mix(vec3(.87,.858,.843),vec3(.925,.91,.89),clamp(.5+.6*w,0.,1.))*(1.+.09*fine);
  vec2 g=grain3(p*6.4+40.);float face=p.z>0.?clamp(2.5-2.*length(vec2(p.x/.42,(p.y+.05)/.24)),0.,1.):0.;
  vec3 dot3=g.y<.13?vec3(.62,.635,.67):g.y<.27?vec3(.9,.73,.68):vec3(1.);
  if(g.y<.45)c=mix(c,dot3*(1.+.12*fine),.85*(1.-face)*(1.-smoothstep(.13,.19,g.x+.28*fine)));
  return c+.05*dust;
 }
 if(k==9){
  float v=p.x*.8+p.y*1.1+w*.42+.05*m+.035*fine,u=p.y-p.x*.6+w*.3+.06*m+.03*fine;
  c=mix(vec3(.969,.957,.937),vec3(.875,.871,.875),clamp(.5+.5*w+.7*m,0.,1.));
  c=mix(c,vec3(.78,.79,.82),.5*vein(v-.12,.11));
  c=mix(c,vec3(.52,.54,.59),max(max(.85*vein(v-.12,.024+.02*m),.62*vein(v+.47,.016)),max(.42*vein(u+.1,.014),.3*vein(u-.31+.1*m,.008))));
  return c+.012*dust;
 }
 if(k==10){
  float v=(p.y+wavy(vec3(p.x,0.,p.z))*.07+.03*m)*15.+p.x*1.6,h=.5+.5*sin(v*.37+1.);
  c=mix(vec3(.937,.788,.565),vec3(.847,.604,.384),.85*(.5+.5*sin(v)));
  c=mix(c,vec3(.753,.435,.29),h>.72?(h-.72)*2.6:0.);
  c*=1.+.045*sin(v*4.3+3.*m)+.03*sin(v*9.7+5.*m);
  return c*(1.+.12*fine)+.085*dust;
 }
 if(k==11){
  float x=wavy(vec3(p.x*1.2,p.y*1.2,p.z)),v=p.x*.7-p.y+x*.36+.05*m+.03*fine;
  c=mix(vec3(.941,.702,.706),vec3(.984,.863,.847),clamp(.5+.6*x+.6*m,0.,1.));
  c=mix(c,vec3(1.,.957,.941),max(max(.45*vein(v,.075),.9*vein(v,.022)),.35*vein(v+.33+.12*m,.01)));
  return c*(1.+.05*fine)+.012*dust;
 }
 if(k==12){
  float v=p.y*1.5+p.x*.75+.16*sin(p.x*3.1+p.z*2.)+.07*sin(p.x*7.+p.y*3.)+.05*m;
  c=mix(vec3(.639,.875,.753),vec3(.435,.78,.616),clamp(.5+.55*sin(v*2.3+.4)+.5*m,0.,1.));
  return mix(c,vec3(.89,.969,.91),max(max(.32*vein(v-.62,.13),.42*vein(v-.62,.035)),max(.22*vein(v+.42,.09),.3*vein(v+.42,.02))));
 }
 if(k==13){
  float v=p.y*1.2-p.x*.6+.12*sin(p.x*3.4+p.z*2.)+.05*m+.02*fine;
  c=mix(vec3(.624,.502,.824),vec3(.851,.776,.953),clamp(.5+.62*sin(v*2.1+.7)+.5*m,0.,1.));
  c=mix(c,vec3(.96,.933,.992),max(max(.3*vein(v-.42,.07),.75*vein(v-.42,.02)),max(.55*vein(v-.55,.012),.3*vein(v+.25+.1*m,.009))));
  return c*(1.+.06*fine)+.012*dust;
 }
 float v=p.x*.7+p.y+w*.4-.1+.05*m+.03*fine;vec2 g=grain3(p*13.+40.);
 c=mix(vec3(.184,.373,.682),vec3(.29,.514,.812),clamp(.5+.6*w+1.1*m,0.,1.))*(1.+.16*fine);
 c=mix(c,vec3(.859,.91,.969),max(.28*vein(v,.07),.62*vein(v,.02)));
 if(g.y>.86)c=mix(c,vec3(.96,.8,.42)*(1.+.3*fine),1.-smoothstep(.22,.31,g.x+.35*fine));
 return c+.02*dust;
}
float shadowed(float bias){
if(min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))<.01)return 1.;
float a=0.;
for(int i=0;i<16;i++){float f=float(i);float b=f*2.4;
a+=texture(shadow,vec3(uv.xy+vec2(cos(b),sin(b))*sqrt(f)*.00113,uv.z-bias));}
return a/16.;
}
void main(){
 if(mode>3.5&&mode<4.5){
 vec2 p=pos.xz;float t=time*.2;
 vec2 u=p/vec2(5.84,4.89);float a=atan(u.y,u.x);
 float dist=length(u)/(1.+.045*sin(a*3.+.3)+.041*cos(5.*a-.5)+.014*sin(9.*a));
 float wave=noise(p*2.+t*.24)*.052+.021*sin(a*26.+t*3.);
 float d=dist+wave;
 // Close to the island the tones roll in soft bands. Farther out they break into uneven patches,
 // so a wide view never shows the same stripe twice.
 float open=smoothstep(1.5,3.1,d);
 vec2 lay=mat2(.86,.51,-.51,.86)*p;
 float patchy=noise(lay*vec2(.095,.075)+t*.03)*.5+noise(lay.yx*vec2(.17,.21)+vec2(11.,4.)-t*.04)*.32+noise(p*.43+7.)*.18;
 vec3 sea=mix(sky[0],sky[1],.56+.42*mix(sin(p.y*.49+p.x*.14),clamp((patchy-.5)*5.4,-1.,1.),open));
 sea=mix(sea,sky[2],.7*(1.-smoothstep(1.,1.97,d)));
 sea=mix(sea,sky[3],1.-smoothstep(1.03,1.31,d));
 sea=mix(sea,vec3(.94,1.,.972),1.-smoothstep(1.044,1.078,d));
 sea+=vec3(.048,.03,.02)*(noise(p*.91+t*.175)-.5)*2.;
 float surf=abs(d-1.145-.035*sin(t*2.7+a*7.));
 sea+=.157*(1.-smoothstep(.003,.012,surf))*smoothstep(.4,.55,noise(p*1.23));
 vec2 b=p*vec2(1.3,3.7);b.x+=.37*sin(b.y*.95+t);b.y+=.26*sin(p.x*3.+t);
 float w=noise(b+vec2(0,t*.32));
 // Slow swell with soft-edged light, so the water drifts instead of flickering.
 sea*=1.+.028*(1.-.7*open)*sin(p.y*.72+p.x*.21+t*2.1+1.4*sin(p.x*.17-t*.8));
 sea+=sky[4]*.05*smoothstep(.6,.9,w);
 vec2 bent=p+.073*sin(vec2(2.35*p.y,2.51*p.x)+time*.4)+.042*sin(p.yx*4.6-time*.5);
 // The weave stretches and tightens across the open sea instead of repeating at one size.
 bent+=open*2.6*(vec2(noise(lay*.19+3.),noise(lay*.19+vec2(21.,8.)))-.5);
 float lace=caustic(bent,time*.75);
 // The weave thins out into deeper water and fades at the sand, so the sea stays clear.
 lace*=(.62+.38*noise(p*.42+time*.03))*smoothstep(1.03,1.2,d)*mix(1.,.3+1.15*smoothstep(.25,.75,noise(lay*vec2(.14,.1)+vec2(5.,17.)+time*.012)),open);
 sea+=sky[4]*(vec3(.25,.13,.11)*lace+.25*pow(max(0.,lace-.5),2.));
 if(islet.z>0.){
 vec2 q=(p-islet.xy)/vec2(1.72,1.36);float b2=atan(q.y,q.x);
 float e=length(q)/(1.+.045*sin(b2*3.+.3)+.041*cos(5.*b2-.5)+.014*sin(9.*b2))+wave*1.6;
 sea=mix(sea,vec3(.56,.954,.918),1.-smoothstep(1.1,1.75,e));
 sea=mix(sea,vec3(.94,1.,.972),1.-smoothstep(1.1,1.2,e));
 }
 for(int i=0;i<8;i++){
 vec4 r=rip[i];if(r.w<=0.||r.z>1.6)continue;
 float far=length(p-r.xy),fade=r.w*(1.-r.z/1.6);
 for(int j=0;j<2;j++){float R=(r.z-float(j)*.2)*1.55;if(R>0.)sea+=.42*fade*(1.-smoothstep(0.,.075+.05*r.z,abs(far-R)));}
 }
 sea*=1.-.3*drop.z*(1.-smoothstep(.12,.42,length((p-drop.xy)*vec2(1.,1.15))));
 if(dist<1.8)sea*=mix(vec3(.49,.82,.876),vec3(1.),shadowed(.0035));
 color=vec4(dusk(hour(sea)),1.);return;
 }
 int kind=mode>1.295&&mode<1.5?int(floor((mode-1.3)/.0125+.5)):-1;
 vec3 hue=col;if(kind>=0)hue=stone(kind,col);
 vec3 n=normalize(N);float l=dot(n,sun);
 float vis=shadowed(.0014+.0027*(1.-max(0.,l)));
 float bright=.774+.112*n.y+.215*max(l,0.)*vis-.114*(1.-vis);
 vec3 paint=mix(vec3(dot(hue,vec3(.3,.59,.11))),hue,air.x);
 vec3 base=paint*bright+(.069*vec3(.35,.66,1.))*(1.-vis*max(l,0.));
 base+=.071*pow(max(0.,dot(n,normalize(cam+sun))),23.)*vis;
 base+=.061*pow(1.-clamp(dot(n,cam),0.,1.),3.)*max(0.,n.y+.3);
 if(mode>1.015&&mode<1.15){
   vec2 surf=vec2(localPoint.x+.48*localPoint.z,localPoint.y-.32*localPoint.z);
   float grain=noise(surf*96.)-.5;
   float detail=1.-smoothstep(1.06,2.81,length(fwidth(surf))*69.);
   if(mode<1.055){
    base+=detail*(.066*grain+.029*(noise(surf*53.)-.5)); 
   }else{
    base=base*vec3(1.04,1.02,.97)+.054*grain*detail;
    base+=.022*detail*sin(surf.x*292.)*cos(surf.y*231.);
   }
  }
  // Polished stone: a clear glow from within, a soft window light and a bright rim.
  if(kind==12){
   float rim=pow(1.-clamp(dot(n,cam),0.,1.),2.2);
   base=mix(base,hue*1.03,.3);
   base+=vec3(.05,.10,.08)*rim+hue*.07*smoothstep(.2,-.8,n.y);
   vec3 h1=normalize(cam+sun),h2=normalize(cam+normalize(vec3(.75,.55,.6)));
   base+=.46*smoothstep(.972,.996,dot(n,h1))*vis+.12*pow(max(0.,dot(n,h1)),20.);
   base+=.06*smoothstep(.95,.995,dot(n,h2));
  }
  if(mode>1.205&&mode<1.29){
   float glaze=pow(max(0.,dot(n,normalize(cam+sun))),36.);
   float gloss=mix(.057,.11,smoothstep(.28,.66,hue.g));
   base=hue*(.811+.148*max(0.,l)+.09*n.y)+gloss*vis*glaze+vec3(.023,.019,.011);
  }
 // Window panes light up after dark.
 float pane=air.y*(1.-smoothstep(.0,.03,distance(hue,vec3(.463,.784,.839))));
 color=vec4(dusk(mix(hour(base),vec3(1.,.80,.46),pane)),1.);
}`
// Seven colors, then saturation, window light and the height of the sun.
const HOURS={
 day:[[.18,.73,.80],[.42,.87,.89],[.50,.905,.895],[.77,.97,.93],[.9,.9,.9],[1.012,1.008,.99],[0,0,0],[.88,0,1.024]],
 dusk:[[.37,.50,.70],[.70,.64,.74],[.78,.71,.74],[.97,.86,.78],[1.25,.88,.58],[1.07,.90,.85],[.03,.01,.02],[.86,.55,.68]],
 night:[[.15,.34,.52],[.23,.45,.62],[.30,.54,.67],[.50,.69,.76],[.55,.66,.78],[.70,.77,.95],[0,0,.01],[.78,1,1.024]]
};
let sky=HOURS.day,skyFrom=HOURS.day,skyTo=HOURS.day,skyAt=-1e4;
const blend=(a,b,u)=>a.map((row,i)=>row.map((v,j)=>mix(v,b[i][j],u)));
function setSky(a,b,u,now){
 const next=blend(HOURS[a],HOURS[b],u);
 if(String(next)===String(skyTo))return;
 skyFrom=sky;skyTo=next;skyAt=now?-1e4:performance.now();changed=true
}
function stepSky(ts){
 if(sky===skyTo)return;
 const u=clamp((ts-skyAt)/1600,0,1);sky=u===1?skyTo:blend(skyFrom,skyTo,u*u*(3-2*u));
 lightCam=basis(-.978,sky[7][2]);lm=matrix(lightCam,.095,.095,0,0);dirty=changed=true
}
function basis(yaw,el){
 let front=[sin(yaw)*cos(el),sin(el),cos(yaw)*cos(el)],right=[cos(yaw),0,-sin(yaw)];return [right,cross(front,right),front]
}
// Far is how deep the view reaches. The island view needs more, so the sea never ends at a low angle.
function matrix(b,w,h,cx,cy,far=51){
 return [...axis.flatMap((_,i)=>[b[0][i]*w,b[1][i]*h,-b[2][i]/far,0]),cx,cy,0,1]
}
let can,g,main,depth,buf,ind,fb,lightCam=basis(-.978,1.024),lm=matrix(lightCam,.095,.095,0,0),len=0,dirty=true,stage,markers;
function setup(canvas){
 can=canvas;g=can.getContext('webgl2',{antialias:true,alpha:false,preserveDrawingBuffer:true});
 if(!g)return;
 function prog(frag){
 let p=g.createProgram();for(let [mode,src] of [[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,frag]]){
 let sh=g.createShader(mode);g.shaderSource(sh,src);g.compileShader(sh);if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));g.attachShader(p,sh)}
 g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));return p}
 main=prog(fs);depth=prog('#version 300 es\nprecision highp float;void main(){}');
 g.enable(g.DEPTH_TEST);buf=g.createBuffer();ind=g.createBuffer();
 g.bindBuffer(g.ARRAY_BUFFER,buf);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ind);
 for(let k=0;k<4;k++){g.enableVertexAttribArray(k);g.vertexAttribPointer(k,k==3?1:3,g.FLOAT,false,40,k*12)}
 let tex=g.createTexture();g.bindTexture(g.TEXTURE_2D,tex);
 g.texImage2D(g.TEXTURE_2D,0,g.DEPTH_COMPONENT24,2048,2048,0,g.DEPTH_COMPONENT,g.UNSIGNED_INT,null);
 for(let [key,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE],[g.TEXTURE_COMPARE_FUNC,g.LEQUAL]])g.texParameteri(g.TEXTURE_2D,key,v);
 fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,tex,0);
 g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);g.bindFramebuffer(g.FRAMEBUFFER,null);
}
function upload(){
 len=I.length;mat=4;box(white,0,-.051,0,900,.1,900,0);mat=0;base=I.length;solid=V.length;game=trip=shore=null;
 if(g)sendMesh();
 dirty=true
}

let base=0,solid=0,game=null,trip=null;
function sendMesh(){g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(I),g.STATIC_DRAW)}
// Drop the props of an earlier scene and keep only the island.
function clearProps(){V.length=solid;I.length=base;game=trip=shore=null}

// New stones come skipping in from the open sea and hop into the basket.
let shore=null,leap=[0,0];
function arrive(have,count,fn){
 if(!g||game||trip)return false;
 clearProps();mat=0;const range=part(()=>heartStone(1));mat=0;sendMesh();
 const now=performance.now(),stones=Array.from({length:count},(_,i)=>{
  const [sx,sy,sz,a]=SLOTS[min(2,have+i)],to=add(BASKET,[sx,sy,sz]),side=i%2?.5:0;
  const pts=[13,10.6,8.75,7.3,6.2,5.35].map((z,j)=>[mix(.5-side,BASKET[0]+.15,j/5),0,z]);let t=i*1000;
  const legs=pts.slice(1).map((b,j)=>{const time=390-j*38,leg={a:pts[j],b,t,time,high:.95-j*.13};t+=time;return leg});
  legs.push({a:pts[5],b:to,t,time:560,high:1.15,last:true});
  return {legs,i:0,a,p:pts[0],angle:0}
 });
 shore={range,stones,start:now,rips:[],fn,left:count};changed=true;return true
}
function stepShore(ts){
 const s=shore,at=ts-s.start;changed=dirty=true;
 for(const o of s.stones){
  while(o.i<o.legs.length&&at>=o.legs[o.i].t+o.legs[o.i].time){
   const leg=o.legs[o.i++];o.p=leg.b;
   if(leg.last){o.angle=o.a;s.left--;s.over=ts;s.fn('in')}
   else{s.rips.unshift({p:leg.b,t:performance.now(),power:1.1-o.i*.1});s.rips.length=min(8,s.rips.length);s.fn('skip',o.i)}
  }
  const leg=o.legs[o.i];if(!leg||at<leg.t)continue;
  const u=(at-leg.t)/leg.time;o.shown=true;
  o.p=leg.a.map((v,i)=>mix(v,leg.b[i],u));o.p[1]+=leg.high*4*u*(1-u);
  o.angle=leg.last?mix(0,o.a,u):.4*sin(at*.012)
 }
 if(!s.left&&ts-s.over>900){shore=null;s.fn('done')}
}

// Sailing: the boat calls at my pier, my pebble hops aboard, and it drops anchor off the next island.
const BERTH=[-2.35,0,7.7],PIER=[.72,.45,5.1],SEAT=[-.9,.8,.38],ANCHOR=[-1.7,0,10.7];
// A boat keeps the sail color of its owner at every island.
function sailBoat(p){const old=style;style={...old,stripe:botanics[islandOf(p.id)][2]};boat(0,0,0,1.95,1);style=old}
function startTrip(p,phase,home,fn){
 if(!g)return false;
 clearProps();if(phase!=='stay')controls('reset');
 mat=0;
 const parts={boat:part(()=>sailBoat(p)),me:figure(p)};
 mat=0;sendMesh();
 trip={parts,phase,home,fn,start:performance.now(),rips:[],wake:0,boat:home?BERTH.slice():ANCHOR.slice(),me:home?PIER.slice():add(ANCHOR,SEAT),face:.45,yaw:-.28};
 dirty=changed=true;return true
}
function settle(){if(trip){trip.phase='stay';trip.boat=ANCHOR.slice();trip.me=add(ANCHOR,SEAT);trip.face=.45;dirty=changed=true}}
// Keep the island and the boat in front of it clear of the bottom buttons.
function offshore(mob){
 const near=k/zoom,fit=mob?1:min(1,(H-222)/11.35/near),mid=cy-dy;
 k*=fit;cy+=min(0,H-(mob?106:112)-6.95*near*fit-mid)
}
function stepTrip(ts,mob){
 const s=trip;if(!(s.phase==='leave'&&s.home))offshore(mob);
 if(s.phase==='stay')return;
 const t=(ts-s.start)/1000,at=(a,b)=>clamp((t-a)/(b-a),0,1),soft=u=>u*u*(3-2*u),path=(ps,u)=>{const n=ps.length-1,i=min(n-1,Math.floor(u*n)),f=u*n-i;return ps[i].map((x,j)=>mix(x,ps[i+1][j],f))};
 const seat=()=>add(s.boat,SEAT),leap=(a,b,u,h)=>{const p=a.map((x,i)=>mix(x,b[i],u));p[1]+=h*4*u*(1-u);return p};
 let moving=false;
 if(s.phase==='leave'){
  const off=s.home?1.8:.15,from=s.home?BERTH:ANCHOR,go=at(off,off+1.25);
  if(s.home){
   const call=soft(at(0,1.15)),q=1-call,walk=at(.05,1.05),hop=at(1.2,1.62);
   const [x,z]=moorings[isle];s.grow=mix(.526,1,call);
   s.boat=[x*q*q+2*q*call*-4.9+call*call*BERTH[0],0,z*q*q+2*q*call*7.4+call*call*BERTH[2]];
   s.me=path([HOST,[.32,.6,1.95],[.75,.6,2.6],[1.18,.5,3.35],[.98,.45,4.25],PIER],walk);s.me[1]+=.34*abs(sin(walk*PI*5));s.face=.75;
   if(hop>0){s.me=hop<1?leap(PIER,seat(),hop,.85):seat();s.face=.4}
   moving=t<1.1
  }
  if(go>0||!s.home){s.boat=[from[0]+12.5*go*go,0,from[2]+2.6*go*go];s.me=seat();moving=moving||go>0}
  const pan=soft(at(off-.05,off+1.25));k*=1+.1*pan;cx-=k*3.5*pan;cy-=k*(.5+1.1*pan)*(s.home?1:.35);
  if(t>off+.82&&!s.faded){s.faded=true;s.fn('fade')}
  if(go===1&&!s.done){s.done=true;s.fn('done')}
 }else{
  // Glide in from the left and stop within throwing distance.
  const come=1-pow(1-at(0,1.9),2.4),near=soft(at(0,1.9));
  s.boat=[mix(-10.5,ANCHOR[0],come),0,mix(13,ANCHOR[2],come)];s.me=seat();moving=t<1.6;
  k*=mix(.92,1,near);cx+=k*1.2*(1-near);
  if(t>2.05&&!s.done){s.done=true;s.fn('done');return}
 }
 if(trip!==s)return;
 if(moving&&ts-s.wake>150){s.wake=ts;s.rips.unshift({p:[s.boat[0]-1.4,0,s.boat[2]+.1],t:ts,power:.55});s.rips.length=min(8,s.rips.length)}
 dirty=changed=true
}
function drawTrip(u,ts){
 const s=trip,sway=.05*sin(ts*.0021),put=(name,p,a)=>puppet(u,s.parts[name],p,a);
 // The moored boat is smaller, so it grows a little as it comes to the pier.
 g.uniform1f(u('grow'),s.grow||1);put('boat',[s.boat[0],s.boat[1]+sway,s.boat[2]],s.yaw);g.uniform1f(u('grow'),1);
 const aboard=hypot(s.me[0]-s.boat[0]-SEAT[0],s.me[2]-s.boat[2]-SEAT[2])<.05;
 if(!(s.phase==='leave'&&s.home))put('me',[s.me[0],s.me[1]+(aboard?sway:0),s.me[2]],s.face)
}
// The skipping scene continues from the anchored boat: my pebble throws from the very spot where the boat dropped anchor.
const DECK=add(ANCHOR,SEAT),HAND=[-3.82,1.2,11.72],SHORE=[-2.9,0,5.2],HOST=[0,.598,1.322],SUNK=[-3.5,0,7.3];
function part(f){const from=I.length;f();return [from,I.length-from]}
function figure(p,sad){let eye;const range=part(()=>{eye=statue(p,.98,sad)});range.eye=eye;return range}
// Draw one movable part. Pebbles also need the height of their own eyelids.
function puppet(u,range,p,a,shut=0){
 g.uniform4f(u('actor'),...p,a);if(range.eye)g.uniform2f(u('lids'),range.eye,max(lastBlink,shut));
 g.drawElements(g.TRIANGLES,range[1],g.UNSIGNED_INT,range[0]*4)
}
function startThrow(p,fn,back=false){
 if(!g)return false;
 clearProps();
 controls('reset');hero=HOST.slice();target=hero.slice();greeting=null;
 const parts={};
 mat=0;seed=431;
 parts.boat=part(()=>sailBoat(p));
 parts.me=figure(p);parts.sad=figure(p,true);
 parts.cloud=part(()=>group([0,0,0],0,()=>{
  for(let [x,y,z,r,c] of [[0,0,0,.62,'#dfe5f2'],[-.62,-.08,.05,.45,'#cfd7ea'],[.64,-.1,0,.47,'#c9d2e8'],[-.28,.3,-.05,.45,'#eef1f8'],[.32,.25,0,.4,'#e6ebf5']])ball(c,x,y,z,r,r*.74,r*.8,16)
 },1,1));
 parts.rain=part(()=>group([0,0,0],0,()=>ball('#ffffff',0,0,0,.042,.19,.042,6),1,1));
 parts.stone=part(()=>group([0,0,0],0,()=>{
  // It leans toward the viewer, so the heart is seen from the front.
  group([0,.22,0],tilt(.62),()=>heart('#fc5561',.54,1),1,stoneTag(15))
 },1,1));
 parts.drop=part(()=>group([0,0,0],0,()=>ball('#effdff',0,0,0,.085,.085,.085,6),1,1));
 mat=0;sendMesh();
 game={parts,fn,back,born:performance.now(),boat:ANCHOR.slice(),me:add(ANCHOR,SEAT),charge:0,drops:[],rips:[],cam:null,stone:[...HAND],spin:0,flight:null,turn:0,hop:-1e4,shot:'aim',sunk:false};
 dirty=changed=true;return true
}
// Bounce points shorten toward the far end, as a real skipping stone does.
function hops(a,b,n){
 const step=Array.from({length:n-1},(_,i)=>pow(.87,i)),sum=step.reduce((x,y)=>x+y,0)||1;let s=0;
 return [a,...step.map(v=>{s+=v/sum;return a.map((x,i)=>mix(x,b[i],s))})]
}
function launch({skips=1,reach=1,back=false,land=true,speed=1}){
 if(!game)return;
 const me=[DECK[0]-.62,.98,DECK[2]+.5],host=[-.82,.61,1.95];
 const near=[-3.6,0,9.3],bay=[-3.2,0,9.4];
 const from=back?[-.82,.61,1.95]:game.stone.slice(),end=near.map((x,i)=>mix(x,SHORE[i],reach));
 const pier=[-2.8,0,5.6],pts=back?hops(pier,bay.map((x,i)=>mix(pier[i],x,reach)),skips):hops(near,end,skips);
 const legs=[];let at=from,t=0;
 pts.forEach((p,i)=>{const d=hypot(p[0]-at[0],p[2]-at[2]),time=i?.17+.13*d:back?.62:.3;legs.push({a:at,b:p,t,time,high:i?.2+.36*d:back?.85:.12});t+=time;at=p});
 if(land){legs.push({a:at,b:back?me:host,t,time:.6,high:1.25,last:true})}
 for(const leg of legs){leg.t/=speed;leg.time/=speed}
 if(back&&game.charge)jump=performance.now();
 game.flight={legs,i:0,start:performance.now(),back,land};game.sunk=false;game.shot=back?'back':'fly';game.charge=0;changed=true
}
// Let go: the host turns away, the stone sinks, and a small cloud finds my islet at dusk.
function decline(){if(game){game.sad={t:performance.now()};game.shot='host';changed=true}}
function stepSad(ts,dt){
 const s=game,q=s.sad,t=(ts-q.t)/1000,soft=(a,b)=>{const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)},sea=SUNK;
 s.away=soft(.35,.85);s.mood=soft(.55,1.6);s.cloud=soft(2.35,3.05);s.droop=soft(2.75,3.2);
 if(t>.35&&!q.hop){q.hop=true;jump=performance.now()}
 const u=clamp((t-1)/.65,0,1);
 s.stone=[-.82,.61,1.95].map((x,i)=>mix(x,sea[i],u));s.stone[1]+=1.15*4*u*(1-u);s.spin+=dt*(u<1?3:1);
 if(u===1){
  if(!q.plop){q.plop=true;splash(sea,2);s.fn('plop',1,sea)}
  s.stone[1]=-.9*clamp((t-1.65)/.35,0,1);s.sunk=true;
  if(t>1.95&&!q.bubble){q.bubble=true;splash(sea,.5,true)}
 }
 s.shot=t<1?'host':t<2.2?'sink':'home';s.turn=soft(2.2,2.7);
 if(s.cloud>.9&&ts-(q.wet||0)>190){q.wet=ts;const a=ts*.0137;splash([DECK[0]+cos(a)*2.7,0,DECK[2]+sin(a)*1.7],.3,true)}
 if(t>4.7&&!q.done){q.done=true;s.fn('land')}
 dirty=true
}
function splash(p,power,calm=false){
 const now=performance.now();
 game.rips.unshift({p,t:now,power});game.rips.length=min(8,game.rips.length);
 if(!calm)for(let i=0;i<5+round(power*5);i++){const a=i*2.4+p[2],s=.6+(i%3)*.32;game.drops.push({p,t:now,v:[cos(a)*s,(1.5+(i%4)*.42)*(.7+power*.5),sin(a)*s]})}
}
function stepThrow(ts,dt,mob){
 const f=game.flight,s=game;
  if(s.sad){stepSad(ts,dt);if(game!==s)return}
 else if(f){
  while(f.i<f.legs.length&&ts-f.start>=(f.legs[f.i].t+f.legs[f.i].time)*1000){
   const leg=f.legs[f.i++],end=f.i===f.legs.length;s.stone=leg.b.slice();
   if(!leg.last){splash(leg.b,end?1.3:.75);s.fn('skip',f.i,leg.b)}
   if(end){
    f.over=ts;
    if(f.land){if(f.back){s.hop=ts}else jump=performance.now();s.shot=f.back?'home':'host'}else s.sunk=true;
    s.fn(f.land?'land':'sink');if(game!==s)return
   }
  }
  const leg=f.legs[f.i];
  if(leg){
   const u=clamp(((ts-f.start)/1000-leg.t)/leg.time,0,1);
   s.stone=leg.a.map((x,i)=>mix(x,leg.b[i],u));s.stone[1]+=leg.high*4*u*(1-u);s.spin+=dt*15;
  }else if(s.sunk)s.stone[1]=-1.1*clamp((ts-f.over)/420,0,1);
  if(f.back&&f.over)s.turn=min(1,s.turn+dt*2.6);
  dirty=true
 }else{
  s.stone=s.back?[-.82-.1*s.charge,.61+.12*abs(sin(ts*.006))*(1-s.charge)+.12*s.charge,1.95-.4*s.charge]:[HAND[0]-.1*s.charge,HAND[1]+.05*sin(ts*.004)+.12*s.charge,HAND[2]+.45*s.charge];s.spin+=dt*(.7+s.charge*11)
 }
 s.drops=s.drops.filter(d=>ts-d.t<620);
 // Frame both shores while aiming, then travel with the stone.
 const room=max(210,H-(mob?286:318)),wideK=min(W/12.9,room/12.4),up=p=>dot(p,basisNow[1]);
 const aim={x:-.75,u:-1.72,k:wideK,y:(mob?116:138)+room/2},mid=H*.5;
 const goal={aim,fly:{x:s.stone[0]*.8,u:mix(aim.u,up(s.stone),.62),k:wideK*1.28,y:mid},host:{x:-.2,u:.45,k:wideK*1.62,y:mid},home:{x:DECK[0]+.5,u:up(DECK)+.9,k:wideK*1.72,y:mid}};
 goal.back=goal.fly;goal.sink={x:-1.9,u:up(SUNK)+.9,k:wideK*1.75,y:mid};
 if(s.sad)goal.home={x:DECK[0]+.4,u:up(DECK)+1.3,k:wideK*2.05,y:mid};const to=goal[s.shot];
 if(!s.cam)s.cam={x:0,u:0,k:k,y:cy};
 const ease=1-Math.exp(-dt*(s.shot==='aim'?4.2:5.2));
 for(const key in to)s.cam[key]=mix(s.cam[key],to[key],ease);
 k=s.cam.k;cx=W*.5-k*s.cam.x;cy=s.cam.y+k*s.cam.u
}
function drawThrow(u,ts){
 const s=game,part=(name,p,a)=>puppet(u,s.parts[name],p,a,name==='sad'?.42*s.droop:0);
 const sway=.05*sin(ts*.0021),turned=clamp((ts-s.born)/600,0,1);part('boat',[s.boat[0],sway,s.boat[2]],-.28);
 const face=mix(.45,Math.atan2(HOST[0]-DECK[0],HOST[2]-DECK[2]),turned),since=s.flight&&!s.flight.back?clamp((ts-s.flight.start)/480,0,1):1;
 const lift=.5*sin(PI*clamp((ts-s.hop)/460,0,1))+.32*sin(PI*since)*(since<1);
 g.uniform1f(u('squash'),.17*(s.droop||0));
 part(s.droop>.25?'sad':'me',[s.me[0]-.08*s.charge,s.me[1]+lift+sway,s.me[2]+.12*s.charge],face-.5*s.charge+(since<1?TAU*since:0)-(face-.1)*s.turn);
 g.uniform1f(u('squash'),0);
 if(s.cloud){
  const top=[DECK[0]-3.6*(1-s.cloud),3.05+.07*sin(ts*.002),DECK[2]+.25];part('cloud',top,0);
  if(s.cloud>.9)for(let i=0;i<22;i++){const fall=(ts*.0011+i*.383)%1,a=i*2.4;part('rain',[top[0]+cos(a)*(.3+.13*(i%6)),mix(2.65,.85,fall),top[2]+.35+sin(a)*(.2+.09*(i%5))],0)}
 }
 if(!s.sunk||s.stone[1]>-.6)part('stone',s.stone,yaw+.42*sin(s.spin));
 for(const d of s.drops){const t=(ts-d.t)/1000,p=[d.p[0]+d.v[0]*t,d.p[1]+.05+d.v[1]*t-4.4*t*t,d.p[2]+d.v[2]*t];if(p[1]>-.08)part('drop',p,0)}
}
function blocked(x,z,r=.24){
 const [bx,bz,a,s]=buildings[isle],vx=x-bx,vz=z-bz
 const px=abs(cos(a)*vx-sin(a)*vz),pz=abs(sin(a)*vx+cos(a)*vz)
 const [bw,bd]=[[1.462,1.154],[1.651,1.08],[.68,.68],[1.388,1.084],[1.52,1.144],[1.947,1.017],[1.95,1.2],[1.66,1.15],[1.55,1.15],[1.78,1.0],[1.55,1.15],[1.95,1.35]][isle]
 return px<bw*s+r&&pz<bd*s+r || gardens[isle].some(([x0,z0])=>hypot(x-x0,z-z0)<.176+r) ||
  (isle===1&&hypot(x-1.715,z+1.284)<.613+r)||(isle>5&&hypot(x-[1.75,1.78,1.72,2.1,1.62,1.75][isle-6],z+[1,.98,1.05,.72,.5,.86][isle-6])<[.7,.68,.45,.85,.7,.85][isle-6]+r)
}
function inYard(x,z,r=0){
 const a=(x+.087)/5.24,b=(z+.44)/3.93
 return hypot(a,b)<blob(Math.atan2(b,a))*.963-r/4.45
}
function walkable(x,z){
 return inYard(x,z,.074)&&!blocked(x,z,.336)&&!marks.some(m=>![3,4,5].includes(m.n)&&hypot(x-m.x,z-m.z)<radius[m.n]*.66+.244)
}
function snapTo(x,z,rule){
 if(rule(x,z))return [x,z]
 for(let r=.122;r<3.07;r+=.125)for(let j=0;j<30;j++){
  const xx=x+r*sin(TAU*j/30),zz=z+r*cos(TAU*j/30)
  if(rule(xx,zz))return [xx,zz]
 }
 return null
}
// Follow open lawn around the cottage and the larger props.
function route(to){
 let [x,z]=[hero[0],hero[2]],end=snapTo(...to,walkable)
 if(!end)return []
 const clear=(from,b)=>{
  const n=Math.ceil(hypot(...sub(b,from))/.14)
  for(let i=1;i<n;i++)if(!walkable(mix(from[0],b[0],i/n),mix(from[1],b[1],i/n)))return false
  return true
 }
 if(clear([x,z],end))return [end]
 const queue=[[x,z,-1]],seen=new Set();let best=0,dist=1e3
 for(let i=0;i<queue.length&&i<1600;i++){
  let [a,b]=queue[i],d=hypot(a-end[0],b-end[1])
  if(d<dist){dist=d;best=i}
  if(d<.24&&clear([a,b],end))break
  for(let j=0;j<8;j++){
   const u=a+.22*round(sin(j*PI/4)),v=b+.22*round(cos(j*PI/4)),key=round(u*10)*1000+round(v*10)
   if(!seen.has(key)&&walkable(u,v)){seen.add(key);queue.push([u,v,i])}
  }
 }
 let points=dist<.32?[end]:[]
 for(let at=best;at>0;at=queue[at][2])points.unshift(queue[at].slice(0,2))
 for(let i=0;i<points.length;i++)while(i+1<points.length&&clear(i?points[i-1]:[x,z],points[i+1]))points.splice(i,1)
 return points
}
let greeting=null;
let yaw=0,el=.617,zoom=1,dx=0,dy=0,W,H,k,cx,cy,basisNow,hero=[0,.598,1.322],target=hero.slice(),path=[],near=0,closer=false,spin=0,twirl=0,jump=-1e4,lifted=false,visible=false,was=0,changed=true;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
let lastBlink=0,blinkAt=performance.now()+1900;
function eyelids(ts){
 if(calm.matches||ts<blinkAt)return 0;
 const t=ts-blinkAt;if(t>=237){blinkAt=ts+3000+Math.random()*3200;return 0}
 const u=t<79?t/79:t<120?1:1-(t-120)/117;return u*u*(3-2*u)
}
function size(){
 W=can.clientWidth;H=can.clientHeight;if(!W||!H)return;
 let dpi=min(2,window.devicePixelRatio||1,1750/W);can.width=round(W*dpi);can.height=round(H*dpi);changed=true
}
function project(p){return [cx+k*dot(p,basisNow[0]),cy-k*dot(p,basisNow[1])]}
function inverse(x,y,h){
 let a=(x-cx)/k,b=(y-cy+k*h*cos(el))/(k*sin(el));return [a*cos(yaw)+b*sin(yaw),b*cos(yaw)-a*sin(yaw)]
}
function draw(ts){
 requestAnimationFrame(draw);if(!visible||!W||!H||document.hidden)return;
 let t=ts*.001,dt=min(.09,t-was),dist=hypot(hero[0]-target[0],hero[2]-target[2]);
 if(dist<.02&&path.length){const [x,z]=path.shift();target=[x,ground,z];dist=hypot(hero[0]-x,hero[2]-z)}
 if(game||trip&&trip.phase!=='stay')changed=true;
 // Three shrinking hops, a short rest, then again.
 let hop=0;
 if(greeting!==null){
  const beat=max(0,ts-greeting)%2300/400,i=Math.floor(beat);
  if(i<3)hop=[.46,.32,.18][i]*sin(PI*(beat-i));
  if(i<4)changed=true
 }
 stepSky(ts);
 // The water idles under an open sheet, where it is only a blur.
 const idle=can.closest('[inert]')?.4:g?.032:.1;
 if(!changed&&t-was<idle&&dist<.005)return;
 if(!g&&!changed&&dist<.005&&ts-jump>580)return;
 changed=false;was=t;const blink=lastBlink=eyelids(ts);
 let mob=W<781,editor=!!edit,th=editor?(mob?214:190):0;
 k=min(W/(mob?13.64:17.88),(H-th)/(mob?11:10.94))*zoom;
 basisNow=basis(yaw,el);cx=W*.5+dx;cy=(H-th)*(mob?.555:.533)+k*.24+dy;
 // While dressing, a drag turns the pebble itself. It faces front again afterwards.
 if(closer){if(abs(twirl)>.02&&!active.size){spin+=twirl*dt;twirl*=Math.exp(-dt*4.2);changed=dirty=true}}
 else if(spin){twirl=0;spin=Math.atan2(sin(spin),cos(spin));spin-=spin*min(1,dt*8);if(abs(spin)<.004)spin=0;changed=dirty=true}
 // The dressing tab leans in on the pebble.
 if(closer||near>.001){near+=((closer?1:0)-near)*min(1,dt*6);if(!closer&&near<.002)near=0;if(abs(near-(closer?1:0))>.002)changed=true;
  const big=k*mix(1,2.5,near),mid=add(hero,[0,.62,0]);cx=mix(cx,W*.5-big*dot(mid,basisNow[0]),near);cy=mix(cy,(H-th)*.56+big*dot(mid,basisNow[1]),near);k=big}
 if(game){offshore(mob);stepThrow(ts,dt,mob)}
 if(trip)stepTrip(ts,mob);
 if(shore)stepShore(ts);
 const before=leap[0];leap=spots.chest?chestHop(ts):[0,0];if(leap[0]||before||leap[1])changed=dirty=true;
 if(dist>.004){let m=min(1,dt*4.7/dist);hero[0]=mix(hero[0],target[0],m);hero[2]=mix(hero[2],target[2],m);dirty=true}
 hero[1]=height(hero[0],hero[2])+.233*abs(sin(13*t))*min(1,dist*2)+.4*sin(PI*clamp((ts-jump)/490,0,1))+hop;
 // Redraw the shadow through every hop, or the pebble lands inside its own old shadow.
 const aloft=hop>0||ts-jump<490;if(aloft||lifted)dirty=true;lifted=aloft;
 if(trip?.phase==='leave'&&trip.home)hero=target=trip.me.slice();
 if(g){
 let view=matrix(basisNow,2*k/W,2*k/H,cx*2/W-1,1-cy*2/H,420);
 function render(p,m,n){
 let u=l=>g.getUniformLocation(p,l);
 g.useProgram(p);g.uniformMatrix4fv(u('view'),false,m);g.uniformMatrix4fv(u('light'),false,lm);
 g.uniform4f(u('actor'),...hero,trip?.phase==='leave'&&trip.home?trip.face:yaw+.13+spin+(game?.away||0)*PI);g.uniform1f(u('mood'),game?.mood||0);g.uniform1f(u('squash'),0);g.uniform4f(u('crate'),...CHEST,leap[0]);g.uniform1f(u('crush'),leap[1]);g.uniform1f(u('grow'),1);g.uniform2f(u('lids'),heroEye,blink);g.uniform4f(u('vessel'),moorings[isle][0],0,moorings[isle][1],moorings[isle][2]);g.uniform3fv(u('vent'),vent);g.uniform3fv(u('sky'),sky.slice(0,7).flat());g.uniform3fv(u('air'),sky[7]);g.uniform1f(u('time'),t);g.uniform3fv(u('sun'),lightCam[2]);g.uniform3fv(u('cam'),basisNow[2]);g.clear(g.DEPTH_BUFFER_BIT|g.COLOR_BUFFER_BIT);g.uniform3f(u('islet'),90,90,game||trip?.rips.length?1:0);
 const low=shore?.stones.find(o=>o.shown&&o.i<o.legs.length&&!o.legs[o.i].last);
 if(!game)g.uniform3f(u('drop'),low?low.p[0]:0,low?low.p[2]:0,low?clamp(1.15-low.p[1]*.4,.25,1):0);
 if(game){
  g.uniform3f(u('drop'),game.stone[0],game.stone[2],game.stone[1]>0?clamp(1.15-game.stone[1]*.4,.25,1):0);
 }
 const rips=(game||trip||shore)?.rips||[];
 g.uniform4fv(u('rip'),new Float32Array(Array.from({length:8},(_,i)=>{const r=rips[i];return r?[r.p[0],r.p[2],max(0,ts-r.t)/1000,r.power]:[0,0,0,0]}).flat()));
 // My moored boat is the one that sails, so leave it out of the scenery then.
 const skip=trip?.phase==='leave'&&trip.home?moored:[n,0];
 g.drawElements(g.TRIANGLES,skip[0],g.UNSIGNED_INT,0);
 if(skip[1])g.drawElements(g.TRIANGLES,n-skip[0]-skip[1],g.UNSIGNED_INT,(skip[0]+skip[1])*4);
 if(game)drawThrow(u,ts);
 if(trip)drawTrip(u,ts);
 if(shore)for(const o of shore.stones)if(o.shown)puppet(u,shore.range,o.p,o.angle)
 }
 if(dirty){g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,2048,2048);render(depth,lm,len);g.bindFramebuffer(g.FRAMEBUFFER,null);dirty=false}
 g.clearColor(...mul(sky[1],1),1);g.viewport(0,0,can.width,can.height);render(main,view,base);g.clearColor(0,0,0,0)
 }else cpuDraw();
 const tips=[];
 if(spots.wheel)spots.wheel.p=trip&&person.id?add(trip.boat,[1.95,.55,-.2]):mooredMast();
 for(let e of markers.children){
 let p=e.dataset.pin==='me'?add(hero,[0,.74,0]):spots[e.dataset.pin]?.p;if(!p)continue;
 if(e.dataset.pin==='chest')p=add(p,[0,leap[0],0]);
 let [x,y]=project(p);
 // Lift a marker that would sit on top of another one.
 if(!['me','gift','chest'].includes(e.dataset.pin)){for(const [a,b] of tips)y-=max(0,40-abs(y-b))*clamp((40-abs(x-a))/10,0,1)*(y<=b+6?1:0);tips.push([x,y])}
 e.style.left=x+'px';e.style.top=y+'px';
 if(e.dataset.pin==='me'){e.style.width=max(44,k*1.51)+'px';e.style.height=max(45,k*1.61)+'px'}
 }
}

// Fallback for browsers without WebGL2. Rasterize the same scene with a depth buffer.
function cpuDraw(){
 raster(can,V,I,len,basisNow,k,cx,cy,can.width/W,yaw,hero);
}
// The island fallback and profile reveal share geometry, lighting and depth tests.
function raster(canvas,v,I,len,basisNow,k,cx,cy,scale,yaw,hero){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 let image=ctx.createImageData(w,h),pixels=image.data,points=new Float32Array(v.length/2),zbuf=new Float32Array(w*h).fill(-1e5);
 for(let i=0,j=0;i<v.length;i+=10,j+=5){
 let x=v[i],y=v[i+1],z=v[i+2],tag=v[i+9],nx=v[i+3],ny=v[i+4],nz=v[i+5];
 if(tag===3){let [a,zc,ang]=moorings[isle],b=0;[x,y,z]=[x*cos(ang)+z*sin(ang)+a,y+b,-x*sin(ang)+z*cos(ang)+zc]}
  if(tag===1.25&&canvas===can){y=mix(y,heroEye,lastBlink*.95)}if(tag>=6&&tag<7){x+=.075*sin(was*1.63+tag*6.283)*clamp((y-.6)/2.7,0,1)}if(tag>=8&&tag<=11){let q=((tag-8)*.25+was*.273)%1;y+=1.3*q;x+=.39*q*q}
  if(tag>=1&&tag<1.5){let c=cos(yaw),s=sin(yaw);[x,y,z]=[x*c+z*s+hero[0],y+hero[1],-x*s+z*c+hero[2]];[nx,nz]=[nx*c+nz*s,-nx*s+nz*c]}
 let l=.744+.128*ny+.238*max(0,-nx*.466+ny*.82+nz*.32);
 for(let d=0;d<3;d++){let b=basisNow[d],n=x*b[0]+y*b[1]+z*b[2];points[j+d]=d==2?n:(d?cy-k*n:cx+k*n)*scale}
 points[j+3]=l;points[j+4]=i;
 }
 for(let t=0;t<len;t+=3){
 let a=I[t]*5,b=I[t+1]*5,c=I[t+2]*5,p=points,x=p[a],y=p[a+1],x1=p[b],y1=p[b+1],x2=p[c],y2=p[c+1],left=max(0,Math.ceil(min(x,x1,x2))),right=min(w-1,max(x,x1,x2)),bottom=min(h-1,max(y,y1,y2)),up=max(0,Math.ceil(min(y,y1,y2)));
 let d=(y1-y2)*(x-x2)+(x2-x1)*(y-y2);if(abs(d)<.0001)continue;
 for(let j=up;j<=bottom;j++)for(let i=left;i<=right;i++){
 let r=((y1-y2)*(i-x2)+(x2-x1)*(j-y2))/d,s=((y2-y)*(i-x2)+(x-x2)*(j-y2))/d,u=1-r-s;if(r<-.0001||s<-.0001||u<-.0001)continue;
 let m=j*w+i,depth=r*p[a+2]+s*p[b+2]+u*p[c+2];if(depth<zbuf[m])continue;zbuf[m]=depth;
 let light=(r*p[a+3]+s*p[b+3]+u*p[c+3])*255;const plain=v[p[a+4]+9]>1.29&&v[p[a+4]+9]<1.5&&rgb(stoneBase[round((v[p[a+4]+9]-1.3)/.0125)]);
 for(let e=0;e<3;e++)pixels[m*4+e]=(plain?plain[e]:v[p[a+4]+6+e]*r+v[p[b+4]+6+e]*s+v[p[c+4]+6+e]*u)*light+6;
 pixels[m*4+3]=255
 }}
 ctx.putImageData(image,0,0)
}


// Fit any pebble, hat included, into a square picture.
const frameOf=(m,w)=>{const s=min(w*.508,.837*w/(m.top+.061));return [s,w*.531+m.top*s*.475]};
// Draw one pebble into a small canvas with the island's own light and materials, smoothed at the edges.
let studio=null;
function setStudio(w){
 if(!studio){
  studio={vao:g.createVertexArray(),v:g.createBuffer(),i:g.createBuffer(),soft:g.createFramebuffer(),flat:g.createFramebuffer(),color:g.createRenderbuffer(),deep:g.createRenderbuffer(),out:g.createRenderbuffer(),w:0};
  g.bindVertexArray(studio.vao);g.bindBuffer(g.ARRAY_BUFFER,studio.v);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,studio.i);
  for(let k=0;k<4;k++){g.enableVertexAttribArray(k);g.vertexAttribPointer(k,k==3?1:3,g.FLOAT,false,40,k*12)}
 }
 if(studio.w!==w){
  const many=min(4,g.getParameter(g.MAX_SAMPLES));studio.w=w;
  for(const [box,type,n] of [[studio.color,g.RGBA8,many],[studio.deep,g.DEPTH_COMPONENT24,many],[studio.out,g.RGBA8,0]]){g.bindRenderbuffer(g.RENDERBUFFER,box);g.renderbufferStorageMultisample(g.RENDERBUFFER,n,type,w,w)}
  g.bindFramebuffer(g.FRAMEBUFFER,studio.soft);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.RENDERBUFFER,studio.color);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,studio.deep);
  g.bindFramebuffer(g.FRAMEBUFFER,studio.flat);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.RENDERBUFFER,studio.out)
 }
}
function pose(canvas,p,camera,angle=0,lift=0,shut=0){
 const m=carve(p),w=canvas.width,[s,y]=frameOf(m,w);
 if(!g||g.isContextLost())return raster(canvas,m.v,m.ind,m.ind.length,camera,s,w*.5,y-w*lift,1,angle,[0,0,0]);
 setStudio(w);g.bindVertexArray(studio.vao);g.bindBuffer(g.ARRAY_BUFFER,studio.v);
 if(studio.mesh!==m){g.bufferData(g.ARRAY_BUFFER,m.v,g.STATIC_DRAW);g.bufferData(g.ELEMENT_ARRAY_BUFFER,m.ind,g.STATIC_DRAW);studio.mesh=m}
 g.useProgram(main);const u=l=>g.getUniformLocation(main,l),day=HOURS.day,sun=basis(-.978,day[7][2])[2];
 g.uniformMatrix4fv(u('view'),false,matrix(camera,2*s/w,2*s/w,0,1-2*(y-w*lift)/w));
 // Point the shadow map away, so nothing on the island shades the portrait.
 g.uniformMatrix4fv(u('light'),false,[0,0,0,0,0,0,0,0,0,0,0,0,9,9,9,1]);
 g.uniform4f(u('actor'),0,0,0,angle);g.uniform1f(u('mood'),0);g.uniform1f(u('squash'),0);g.uniform1f(u('grow'),1);g.uniform2f(u('lids'),m.eye,shut);g.uniform1f(u('time'),0);
 g.uniform3fv(u('sky'),day.slice(0,7).flat());g.uniform3fv(u('air'),[day[7][0],0,1]);g.uniform3fv(u('sun'),sun);g.uniform3fv(u('cam'),camera[2]);
 g.bindFramebuffer(g.FRAMEBUFFER,studio.soft);g.viewport(0,0,w,w);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.drawElements(g.TRIANGLES,m.ind.length,g.UNSIGNED_INT,0);
 g.bindFramebuffer(g.READ_FRAMEBUFFER,studio.soft);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,studio.flat);g.blitFramebuffer(0,0,w,w,0,0,w,w,g.COLOR_BUFFER_BIT,g.NEAREST);
 g.bindFramebuffer(g.FRAMEBUFFER,studio.flat);const raw=new Uint8Array(w*w*4);g.readPixels(0,0,w,w,g.RGBA,g.UNSIGNED_BYTE,raw);
 g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindVertexArray(null);g.bindBuffer(g.ARRAY_BUFFER,buf);changed=true;
 const ctx=canvas.getContext('2d'),image=ctx.createImageData(w,w),to=image.data;
 for(let row=0;row<w;row++)to.set(raw.subarray((w-1-row)*w*4,(w-row)*w*4),row*w*4);
 for(let n=3;n<to.length;n+=4)if(to[n]&&to[n]<255)for(let d=1;d<4;d++)to[n-d]=min(255,to[n-d]*255/to[n]);
 ctx.putImageData(image,0,0)
}
// The wardrobe model: drag to turn it around, double tap to face front. It blinks while it waits.
function turntable(canvas,p,state){
 let drag=null,speed=0,seen=null,was=performance.now(),nextBlink=was+1500;
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,fx:e.clientX,fy:e.clientY};speed=0};
 canvas.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;
  const x=(e.clientX-drag.x)*.013;state.angle+=x;speed=mix(speed,x*60,.4);
  state.tilt=clamp(state.tilt+(e.clientY-drag.y)*.005,-.12,.95);drag.x=e.clientX;drag.y=e.clientY
 };
 let tapped=0;
 canvas.onpointerup=canvas.onpointercancel=e=>{
  if(drag?.id!==e.pointerId)return;
  const tap=e.type==='pointerup'&&hypot(e.clientX-drag.fx,e.clientY-drag.fy)<7;drag=null;if(!tap)return;
  if(e.timeStamp-tapped<340){state.angle=Math.atan2(sin(state.angle),cos(state.angle));state.home=true;speed=0}tapped=e.timeStamp
 };
 canvas.onkeydown=e=>{const by={ArrowLeft:-.35,ArrowRight:.35}[e.key];if(by){e.preventDefault();state.angle+=by}};
 function frame(now){
  if(!canvas.isConnected)return;requestAnimationFrame(frame);
  const dt=min(.05,(now-was)/1000);was=now;
  if(drag)state.home=false;else if(state.home){const q=min(1,dt*9);state.angle-=state.angle*q;state.tilt+=(.241-state.tilt)*q;if(abs(state.angle)<.002)state.home=false}
  else if(abs(speed)>.02){state.angle+=speed*dt;speed*=Math.exp(-dt*4.2)}
  let shut=0;if(!calm.matches&&now>nextBlink){const q=(now-nextBlink)/210;if(q>1)nextBlink=now+2600+Math.random()*2800;else shut=sin(PI*q)}
  const view=[state.angle.toFixed(3),state.tilt.toFixed(3),shut.toFixed(2)].join();if(view===seen)return;seen=view;
  pose(canvas,p,basis(-.075,state.tilt),state.angle,0,shut)
 }
 pose(canvas,p,basis(-.075,state.tilt),state.angle);requestAnimationFrame(frame)
}
const stills=new Map();
// The prize lantern has no picture in the sheet, so take one of the model itself.
function propPicture(n,out=300,w=out*2){
 if(!stills.has('prop'+n)){
  const old=[V,I,mat],canvas=document.createElement('canvas');canvas.width=canvas.height=w;let v,ind;
  try{V=[];I=[];mat=0;const at=isle;isle=max(0,isle);style=style||{stripe:'#ffba28'};furniture([n,0,0,0]);isle=at;v=V;ind=I}finally{[V,I,mat]=old}
  const s=w*.8/objectTall[n];raster(canvas,v,ind,ind.length,basis(.5,.3),s,w*.5,w*.93+ground*s*.95,1,0,[0,0,0]);
  // Drawn at twice the size and brought down, so the edges come out smooth.
  const small=document.createElement('canvas'),c=small.getContext('2d');small.width=small.height=out;c.imageSmoothingQuality='high';c.drawImage(canvas,0,0,out,out);stills.set('prop'+n,small.toDataURL())
 }
 return stills.get('prop'+n)
}
// Render each actual island pebble turning from a rear three-quarter view.
function turnPortrait(canvas,p,start){
 const camera=basis(0,.23);
 let last=-100;
 function frame(now){
  if(!canvas.isConnected)return;
  const ms=max(0,now-start);
  if(ms<1140)requestAnimationFrame(frame);
  if(ms-last<31&&ms<1140)return;
  last=ms;
  const u=clamp((ms-110)/710,0,1);
  const a=2.88*(1-u*u*(3-2*u))-.18*sin(PI*u)*u*2;
  const lift=.053*sin(PI*u);
  pose(canvas,p,camera,a,lift)
 }
 frame(start)
}
// Decorating: find the prop under a finger and the nearest free patch of lawn.
let held=null;
function pick([x,y]){
 return marks.map(m=>{const [a,b]=project([m.x,ground+objectTall[m.n]*.47,m.z]);
  return [m,hypot((x-a)/max(20,k*radius[m.n]),(y-b)/max(20,k*(objectTall[m.n]*.46+radius[m.n]*.36)))]}).filter(v=>v[1]<1).sort((a,b)=>a[1]-b[1])[0]?.[0]
}
function placeable(n,x,z,skip,items=edit.items){
 if(hypot(x/5.67,z/4.55)>=1)return null;
 return snapTo(x,z,(a,b)=>inYard(a,b,radius[n]*.47)&&!blocked(a,b,radius[n]*.5)&&hypot(a-HOST[0],b-HOST[2])>.417+radius[n]*.487&&items.every((o,i)=>i===skip||hypot(o[1]-a,o[2]-b)>(radius[n]+radius[o[0]])*.52))
}
// A free place under a screen point, or near an island point when from is given.
function spot(n,x,y,skip,from){
 if(from)return placeable(n,...from,skip);
 if(!basisNow)return null;
 const r=can.getBoundingClientRect();return placeable(n,...inverse(x-r.left,y-r.top,ground),skip)
}
function shift(id,x,z,up=0){
 const m=marks.find(p=>p.id===id);if(!m)return;
 const delta=[x-m.x,up-(m.up||0),z-m.z],out=new Float32Array(m.end-m.start);
 for(let i=m.start;i<m.end;i+=10)for(let d=0;d<3;d++)V[i+d]+=delta[d];
 for(let i=0;i<out.length;i++)out[i]=V[m.start+i];
 m.x=x;m.z=z;m.up=up;if(g)g.bufferSubData(g.ARRAY_BUFFER,4*m.start,out);
 dirty=changed=true
}
// Older layouts were made around another house, so nudge every prop onto free lawn.
function settleItems(items){
 const at=isle,out=[];isle=0;
 for(const [n,x,z,a] of items){const p=placeable(n,x,z,-1,out);if(p)out.push([n,...p,a||0])}
 isle=at;return out
}

const pinNames={home:'섬 프로필',daily:'일상 사진',mail:'우편함',song:'요즘 빠진 것',me:'돌멩이',gift:'도착한 물수제비',chest:'보물상자',wheel:'항해 설정'};
let active=new Map(),action,moved=false,span=0;
function local(e){let r=can.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function controls(cmd){
 if(cmd==='reset'){closer=false;zoom=1;yaw=0;el=.617;dx=dy=0}
 if(cmd==='left')yaw-=.54;
 if(cmd==='right')yaw+=.54;
 if(cmd==='in'||cmd==='out')zoom=clamp(zoom*(cmd==='in'?1.21:.824),.65,2.59);
 changed=dirty=true
}
function init(canvas,holder,fn){
 try{setup(canvas)}catch(error){let fresh=canvas.cloneNode(false);canvas.replaceWith(fresh);can=canvas=fresh;g=null}markers=holder;action=fn;
 new ResizeObserver(size).observe(can);
 can.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.001),.65,2.59);changed=true},{passive:false});
 can.oncontextmenu=e=>e.preventDefault();
 can.onpointerdown=e=>{can.setPointerCapture(e.pointerId);active.set(e.pointerId,local(e));moved=active.size>1;span=0;can.classList.add('grab');
  if(moved&&held){held=null;action('drop',null)}
  else if(edit&&!moved&&e.button!==2){const p=local(e),m=pick(p);if(m){const at=inverse(...p,ground);held={id:m.id,n:m.n,dx:m.x-at[0],dz:m.z-at[1]}}}
 };
 can.onpointermove=e=>{
 if(!active.has(e.pointerId))return;
 if(held){
  const p=local(e);if(!held.moved){if(hypot(...sub(p,active.get(e.pointerId)))<6)return;held.moved=moved=true;action('lift',held.id)}
  const [x,z]=inverse(...p,ground);held.spot=placeable(held.n,x+held.dx,z+held.dz,held.id);
  if(!action('hover',{x:e.clientX,y:e.clientY})&&held.spot)shift(held.id,...held.spot,.113);
  return
 }
 let pos=local(e),[x,y]=sub(pos,active.get(e.pointerId));
 if(!moved&&hypot(x,y)<4)return;
 moved=true;active.set(e.pointerId,pos);
 if(active.size>=2){
 let s=hypot(...sub(...Array.from(active.values()).slice(0,2)));if(span)zoom=clamp(zoom*s/span,.65,2.59);span=s;
 dx=clamp(dx+x/2,-W*.48,W*.48);dy=clamp(dy+y/2,-H*.48,H*.48)
 }else if(e.shiftKey||e.buttons===2){dx=clamp(dx+x,-W*.48,W*.48);dy=clamp(dy+y,-H*.48,H*.48)}
 else if(closer){spin+=x*.012;twirl=mix(twirl,x*.72,.4);el=clamp(el+y*.004,.29,1.186)}
 else{yaw-=x*.008;el=clamp(el+y*.004,.29,1.186)}
 changed=dirty=true
 };
 can.onpointercancel=()=>{active.clear();if(held){held=null;action('drop',null)}can.classList.remove('grab')};
 can.onpointerup=e=>{
 active.delete(e.pointerId);can.classList.remove('grab');
 const h=held;held=null;if(h?.moved)return action('drop',{id:h.id,spot:h.spot,x:e.clientX,y:e.clientY});
 if(moved||!basisNow)return;
 let p=local(e),xz=inverse(...p,.598),[x,z]=xz;
 let inside=hypot(x/5.57,z/4.48)<blob(Math.atan2(z/4.48,x/5.57));
 if(edit){
  if(h)return action('select',h.id);
  const [a,b]=project(add(hero,[0,.65,0]));
  return action(hypot(a-p[0],b-p[1])<max(24,k*.8)?'stone':'select',-1)
 }
 for(const key of ['gift','chest'])if(spots[key]&&hypot(...sub(project(spots[key].hit),p))<max(26,k*.8))return action(key);
 for(let [key,s] of Object.entries(spots)){if(s.hit)continue;let screen=project(s.p);if(hypot(screen[0]-p[0],screen[1]+k*(key==='home'?1.85:.85)-p[1])<k*(key==='home'?1.41:.638))return action(key)}
 if(hypot(...sub(project([moorings[isle][0],.9,moorings[isle][1]]),p))<k*1.16)return action('sail');
 if(trip&&spots.wheel&&hypot(...sub(project(add(trip.boat,[0,1.2,0])),p))<k*1.9)return action('wheel');
 if(inside){
 const way=route([x,z]);
 if(way.length){path=way;target=hero.slice();jump=performance.now();changed=true}
 }else action('water',p)
 };
 canvas.onkeydown=e=>{let cmd={ArrowLeft:'left',ArrowRight:'right','+':'in','-':'out',Home:'reset'}[e.key];if(cmd)controls(cmd)};
 requestAnimationFrame(draw)
}
// Keep the finished land and rebuild only what stands on it, unless the island changes.
function draw3d(data,who,ed){
 person=who;edit=ed;closer=!!ed?.wear;
 const key=who.id+'/'+(data.roof||'');
 if(key!==landKey){world(islandOf(who.id),data.roof);landV=V.length;landI=I.length;landKey=key}
 furnish(data.items,data.guest);
 if(data.stones!=null){
  basket(min(3,data.stones));
  const [x,y,z]=BASKET;if(!ed)spots.gift={p:data.fresh?[x,y,z+.72]:[x+.86,y+.98,z+.1],hit:[x,y+.7,z],type:'',quiet:!data.stones}
 }
 if(data.box){chest();if(!ed)spots.chest={p:add(CHEST,[.62,1,.1]),hit:add(CHEST,[0,.4,0]),type:''}}
 // At home the house opens decorating. On other islands only their photo and their song are marked.
 // My own island stays free of pins until I edit it, though its things still answer a tap.
 delete spots.mail;
 if(ed||who.id||data.guest)delete spots.home;else for(const key of ['home','daily','song'])if(spots[key])spots[key].quiet=true;
 // My boat carries the wheel: at my pier, and off an island I sailed to.
 if(!ed&&!data.guest&&(!who.id||data.sailed))spots.wheel={p:mooredMast(),type:'ShipWheel'};
 upload()
}
const mooredMast=()=>[moorings[isle][0],2.35,moorings[isle][1]];
function drawPins(){
 const list=edit?(edit.wear||edit.idx>=0?{}:{daily:spots.daily,song:spots.song}):{...spots,me:{type:''}};
 markers.innerHTML=Object.entries(list).filter(([,s])=>s&&!s.quiet).map(([key,s])=>'<button class="pin '+key+'" aria-label="'+pinNames[key]+'" title="'+pinNames[key]+'" data-pin="'+key+'">'+(s.type?icon(s.type,21):'')+'</button>').join('');
}
function show(data,who,ed,reset){
 visible=true;greeting=null;if(reset){controls('reset');hero=HOST.slice();target=hero.slice();path=[];near=0}
 draw3d(data,who,ed);
 drawPins();
 // Pins answer a little beyond their edge, so a tap goes to whichever one is really closest.
 const nearest=e=>{
  const hit=e.target.closest('[data-pin]');if(!hit||!e.detail||e.target.closest('.pinSay'))return hit;
  let best=hit,least=1/0;
  for(const el of markers.children){
   const r=el.getBoundingClientRect(),out=Math.hypot(max(0,r.left-e.clientX,e.clientX-r.right),max(0,r.top-e.clientY,e.clientY-r.bottom));
   const d=out*100+(el.dataset.pin==='me'?50:0)+Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)*.1;
   if(d<least){least=d;best=el}
  }
  return best
 };
 markers.onclick=e=>{let el=nearest(e);if(el){jump=performance.now();changed=true;action(el.dataset.pin)}};
 size()
}
function endThrow(){if(!game)return;game=null;controls('reset');hero=HOST.slice();target=hero.slice();path=[]}
return {turntable,topOf(i){const m=marks[i];return m&&basisNow?project([m.x,ground+objectTall[m.n]+.3,m.z]):null},propPicture,spot,shift,settleItems,
 rebuild(data,who,ed){draw3d(data,who,ed);if(ed)drawPins();changed=true},setSky,init,show,controls,turnPortrait,view(){return {yaw,el,zoom,dx,dy,fingers:active.size}},startThrow,launch,decline,endThrow,charge(v){if(game)game.charge=v},aim(){if(game){game.flight=null;game.sunk=false;game.shot='aim'}},at(p){return project(p)},startTrip,arrive,arriving:()=>!!shore,settle,greet(on){greeting=on?performance.now():null;changed=true},hide(){greeting=game=trip=shore=null;visible=false}}
})();
