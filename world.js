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
function ball(c,x,y,z,a,b=a,d=a,q=0,shape=1){
 let co=rgb(c);q=q||(a>.47?18:a>.16?12:8);
 grid(round(q*.65),q,(u,v)=>{
 let t=(v-.5)*PI,w=u*TAU,pt=[cos(w)*cos(t),sin(t),sin(w)*cos(t)],p=pt.map(i=>Math.sign(i)*pow(abs(i),shape)),n=pt.map(i=>Math.sign(i)*pow(abs(i),2-shape));
 vtx([x+a*p[0],y+b*p[1],z+d*p[2]],unit([n[0]/a,n[1]/b,n[2]/d]),co)})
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
 for(let j=0;j<3;j++)group([.85+j*.23,3.96+j*.4,-.59],0,()=>ball(white,0,0,0,.124+j*.036),1,2);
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

function stone(c,hat,sad=false){
 const eye='#302b32';
 group([0,.564,0],tilt(-.28),()=>{
 ball(c,0,0,0,.727,.595,.562,32,.79);
 for(let i of [-1,1]){
 ball(eye,.227*i,.062,.547,.055,.086,.028,12);
 ball('#ff9e90',.404*i,-.05,.492,.096,.05,.024,12);
 ball(white,.227*i-.013,.093,.574,.014)
 }
 const lip=v=>sad?-.045-.005*(v-3)**2:-.065+.005*(v-3)**2;
 for(let i=0;i<6;i++)line(eye,[(i-3)*.028,lip(i),.562],[(i-2)*.028,lip(i+1),.562],.014);
 if(sad)for(let i of [-1,1])line(eye,[i*.15,.2,.535],[i*.275,.165,.515],.015);
 if(hat===0){
 line('#598f30',[0,.53,0],[.025,.819,0],.035);
 for(let s of [-1,1])group([.023+s*.204,.855+s*.033,0],roll(s*.456),()=>ball(s>0?'#6ac52f':'#a2d630',0,0,0,.274,.108,.137))
 }else if(hat===1){
 for(let i of [-1,1])ring(eye,[i*.24,.046,.567],.19,.023,true);box(eye,0,.064,.578,.1,.042,.04)
 }else if(hat===2){
 ball('#ff8522',0,.675,0,.202,.181,.185);ball('#5da438',.1,.854,0,.138,.054,.081)
 }else if(hat===3){
 ring('#3075b6',[0,.01,0],.648,.047,true);
 for(let s of [-1,1])ball('#4786ce',s*.686,.037,0,.132,.217,.205)
 }else{
 ball('#f15a4f',0,.486,0,.541,.246,.475);ball('#e84634',0,.446,.372,.529,.057,.349)
 }
 })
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
 gull(.52,.443,2.28,1.1)
 })
}
function gull(x,y,z,s=1){
 group([x,y,z],-.77,()=>{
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
 ball('#eb8050',0,.403,0,.96,.107,.455);
 cyl(wood,0,.45,0,.044,1.96);
 for(let i of [1,-1]){
 let co=rgb(i==1?white:'#ffaf32');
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
function deco(o,i){
 let [k,x,z,a=0]=o,y=height(x,z);
 group([x,y,z],a,()=>{
 let obj={bench:chair,parasol,coffee:cafe,art:easel,picnic,music,light:lantern,tree:()=>tree(0,0,0,.78,2),flowers:()=>blooms(0,0,8,.46,0),pine:()=>tree(0,0,0,.73,1),mail};
 obj[k]();let h={tree:2.7,pine:2.58,mail:1.31,parasol:2.52,flowers:.41,music:.81,picnic:.91,art:1.65,light:2.1,coffee:1.18,bench:1.05}[k];
 if(edit){where[i]=place([0,h*.52,0]);if(edit.idx===i)ring('#3188ff',[0,.078,0],.86,.043)}
 else if(k==='art'||k==='picnic'&&!spots.daily)signal('daily',[0,h+.41,0],'Camera');
 else if(k==='music')signal('song',[0,h+.41,0],'Music2');
 else if(k==='mail')signal('mail',[0,h+.323,0],'Mail')
 })
}
function height(x,z){let dx=x+.087,dz=z+.44;return hypot(dx/5.24,dz/3.93)<blob(Math.atan2(dz/3.93,dx/5.24))*.977?.598:.326}
function rock(x,y,z,r){
 group([x,y,z],rnd()*TAU,()=>ball(['#9398a4','#a1a2a1','#b5b5ac','#85939d'][round(rnd()*3)],0,.131*r,0,r,.734*r,r*.85,10,.69))
}
function star(x,z,r){
 group([x,.341,z],rnd()*TAU,()=>{
 for(let i=0;i<5;i++){let a=i/5*TAU;tube('#ff7650',[0,0,0],[r*cos(a),.015,r*sin(a)],.092,.021,7)}
 })
}
function world(data,who,editing){
 style=data;person=who;edit=editing;seed=987;V=[];I=[];spots={};where={};sat=[];
 land([[0,-.18,'#d29845',-1],[1,-.149,'#df9e50',0],[1,.066,'#e4aa5d',.08],[.985,.233,'#ffcb78',.61],[.945,.327,'#ffe39c',1],[0,.327,'#ffe39c',1]],5.84,4.89);
 let grass=style.grass||'#a5d956';
 land([[0,.31,'#c79243',-1],[1,.317,'#bd8938',0],[1,.389,'#96be3d',.06],[.993,.506,'#a2d33e',.5],[.967,.589,grass,.9],[.922,.598,grass,1],[0,.598,grass,1]],5.24,3.93,-.087,-.44);
 for(let k=0;k<204;k++){
 let a=rnd()*TAU,r=sqrt(rnd()),x=cos(a)*5.59*r*blob(a),z=sin(a)*4.55*r*blob(a);
 let y=height(x,z),s=.02+rnd()*.071;
 ball(y>.5?(k%2?'#c9e763':'#88ca4e'):(k%2?'#f9bf6b':'#fff2bd'),x,y+.002,z,s*.86,.011,s*.656,5)
 }
 // Stepping stones from the front door down to the sea
 for(let [x,z,r] of [[-1.2,.46,.45],[-.87,.889,.364],[-.228,1.349,.561],[.318,1.886,.443],[.69,2.436,.376],[1.03,2.917,.399],[1.236,3.421,.333]]){
 ball('#ffe4ab',x,height(x,z)+.003,z,r,.042,r*.636,14,.68)}
 fence(-3.47,-2.06,5,.43);fence(.12,-2.76,7,-.175);fence(3.54,-1.989,4,-1.07);
 for(let [x,z,s,k] of [[-3.584,-.961,.96,0],[-2.94,-2.067,.883,1],[-2.068,-2.56,1.105,1],[.25,-2.89,1.112,1],[1.55,-2.67,.93,1],[2.94,-1.922,.99,style.tree||0],[4.01,-.765,.722,1]])tree(x,.58,z,s,k);
 for(let [x,z,r] of [[-4.45,-.438,.64],[-4.008,.18,.481],[-3.48,.295,.466],[-2.691,.31,.438],[.123,-.376,.466],[.912,-1.199,.705],[2.212,-1.82,.63],[3.829,-.31,.442],[4.395,-.062,.561],[-3.875,1.43,.383],[-3.5,1.817,.326],[-2.79,2.131,.448],[3.723,1.791,.58],[3.313,2.037,.348],[-1.48,2.979,.302]])bush(x,height(x,z)-.023,z,r,rnd()>.45?'#57b84c':'#86cb37');
 cottage(-1.265,-1.156,.316);
 for(let [x,z,n,r] of [[-3.13,.705,11,.826],[-2.125,2.27,9,.708],[.514,.073,8,.619],[3.58,.221,7,.558],[3.557,2.103,8,.48],[-1.023,2.966,6,.407],[1.845,-1.229,8,.609]])blooms(x,z,n,r);
 dock(1.263,3.623,-.354);
 for(let [x,z,r] of [[-5.223,1.817,.51],[-4.652,2.219,.293],[4.89,.816,.428],[4.563,1.347,.298],[4.726,-1.49,.409],[3.247,3.57,.315],[-2.95,3.644,.269]])rock(x,.324,z,r);
 for(let [x,z,r] of [[-6.747,1.02,.612],[-6.084,1.533,.385],[-7.008,1.931,.223],[5.926,2.536,.743],[6.769,2.354,.382],[6.427,3.225,.226],[5.289,-3.66,.453],[5.732,-3.37,.224],[-3.43,5.166,.296]])rock(x,-.087,z,r);
 gull(-6.684,.443,1,1.33);gull(5.923,.551,2.564,1.142);
 moored=part(()=>boat(-7.469,-1.394,.731,.926));
 for(let [x,z] of [[-1.679,3.861],[3.79,2.984],[-4.001,2.801],[5.268,-.291]])star(x,z,.255);
 style.items.forEach(deco);
 group([0,0,0],0,()=>stone(person.color,person.hat),1.08,1)
}

const vs=`#version 300 es
precision highp float;
layout(location=0) in vec3 p;
layout(location=1) in vec3 n;
layout(location=2) in vec3 c;
layout(location=3) in float tag;
uniform mat4 view, light;
uniform vec4 actor;
uniform float time,squash;
out vec3 pos,N,col,uv;
out float mode;
void main(){
 pos=p;N=n;mode=tag;col=c;
 if(tag==1.){
 float s=sin(actor.w),d=cos(actor.w);
 mat2 r=mat2(d,-s,s,d);pos.xz=r*p.xz;N.xz=r*n.xz;pos.y*=(1.+.018*sin(3.*time))*(1.-squash);pos+=actor.xyz;
 }
 if(tag==2.){pos.x+=.09*sin(time*2.+p.y);pos.y+=.054*cos(1.8*time+p.y);}
 if(tag==3.){pos.y+=.068*sin(time*1.9)+.04*cos(2.*time)*(pos.x+7.45);}
 uv=(light*vec4(pos,1.)).xyz*.5+.5;
 gl_Position=view*vec4(pos,1.);
}`
const fs=`#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 pos,N,col,uv;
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
float shadowed(float bias){
if(min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))<.01)return 1.;
float a=0.;
for(int i=0;i<16;i++){float f=float(i);float b=f*2.4;
a+=texture(shadow,vec3(uv.xy+vec2(cos(b),sin(b))*sqrt(f)*.00113,uv.z-bias));}
return a/16.;
}
void main(){
 if(mode>3.5){
 vec2 p=pos.xz;float t=time*.2;
 vec2 u=p/vec2(5.84,4.89);float a=atan(u.y,u.x);
 float dist=length(u)/(1.+.045*sin(a*3.+.3)+.041*cos(5.*a-.5)+.014*sin(9.*a));
 float wave=noise(p*2.+t*.24)*.052+.021*sin(a*26.+t*3.);
 float d=dist+wave;
 vec3 sea=mix(sky[0],sky[1],.56+.42*sin(p.y*.49+p.x*.14));
 sea=mix(sea,sky[2],.7*(1.-smoothstep(1.,1.97,d)));
 sea=mix(sea,sky[3],1.-smoothstep(1.03,1.31,d));
 sea=mix(sea,vec3(.94,1.,.972),1.-smoothstep(1.044,1.078,d));
 sea+=vec3(.048,.03,.02)*(noise(p*.91+t*.175)-.5)*2.;
 float surf=abs(d-1.145-.035*sin(t*2.7+a*7.));
 sea+=.157*(1.-smoothstep(.003,.012,surf))*smoothstep(.4,.55,noise(p*1.23));
 vec2 b=p*vec2(1.3,3.7);b.x+=.37*sin(b.y*.95+t);b.y+=.26*sin(p.x*3.+t);
 float w=noise(b+vec2(0,t*.32));
 // Slow swell with soft-edged light, so the water drifts instead of flickering.
 sea*=1.+.028*sin(p.y*.72+p.x*.21+t*2.1+1.4*sin(p.x*.17-t*.8));
 sea+=sky[4]*(.095*smoothstep(.58,.88,w)+.135*smoothstep(.82,.95,w));
 if(islet.z>0.){
 vec2 q=(p-islet.xy)/vec2(1.72,1.36);float b2=atan(q.y,q.x);
 float e=length(q)/(1.+.045*sin(b2*3.+.3)+.041*cos(5.*b2-.5)+.014*sin(9.*b2))+wave*1.6;
 sea=mix(sea,vec3(.56,.954,.918),1.-smoothstep(1.1,1.75,e));
 sea=mix(sea,vec3(.94,1.,.972),1.-smoothstep(1.1,1.2,e));
 for(int i=0;i<8;i++){
 vec4 r=rip[i];if(r.w<=0.||r.z>1.6)continue;
 float far=length(p-r.xy),fade=r.w*(1.-r.z/1.6);
 for(int j=0;j<2;j++){float R=(r.z-float(j)*.2)*1.55;if(R>0.)sea+=.42*fade*(1.-smoothstep(0.,.075+.05*r.z,abs(far-R)));}
 }
 sea*=1.-.3*drop.z*(1.-smoothstep(.12,.42,length((p-drop.xy)*vec2(1.,1.15))));
 }
 if(dist<1.8)sea*=mix(vec3(.49,.82,.876),vec3(1.),shadowed(.0035));
 color=vec4(dusk(hour(sea)),1.);return;
 }
 vec3 n=normalize(N);float l=dot(n,sun);
 float vis=shadowed(.0014+.0027*(1.-max(0.,l)));
 float bright=.774+.112*n.y+.215*max(l,0.)*vis-.114*(1.-vis);
 vec3 paint=mix(vec3(dot(col,vec3(.3,.59,.11))),col,air.x);
 vec3 base=paint*bright+(.069*vec3(.35,.66,1.))*(1.-vis*max(l,0.));
 base+=.071*pow(max(0.,dot(n,normalize(cam+sun))),23.)*vis;
 base+=.061*pow(1.-clamp(dot(n,cam),0.,1.),3.)*max(0.,n.y+.3);
 // Window panes light up after dark.
 float pane=air.y*(1.-smoothstep(.0,.03,distance(col,vec3(.463,.784,.839))));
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
function matrix(b,w,h,cx,cy){
 return [...axis.flatMap((_,i)=>[b[0][i]*w,b[1][i]*h,-b[2][i]/51,0]),cx,cy,0,1]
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
 len=I.length;mat=4;box(white,0,-.051,0,84,.1,84,0);mat=0;base=I.length;solid=V.length;game=trip=null;
 if(g)sendMesh();
 dirty=true
}
let base=0,solid=0,moored=[0,0],game=null,trip=null;
function sendMesh(){g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(I),g.STATIC_DRAW)}
// Drop the props of an earlier scene and keep only the island.
function clearProps(){V.length=solid;I.length=base;game=trip=null}

// Sailing: the boat calls at my pier, my pebble hops aboard, and it drops anchor off the next island.
const BERTH=[-2.35,0,7.7],PIER=[.72,.45,5.1],SEAT=[-.9,.8,.38],ANCHOR=[-1.7,0,9.5],AFAR=[.75,0,12.2];
function startTrip(p,phase,home,fn){
 if(!g)return false;
 clearProps();if(phase!=='stay')controls('reset');
 mat=0;
 const parts={boat:part(()=>boat(0,0,0,1.95,1)),me:part(()=>group([0,0,0],0,()=>stone(p.color,p.hat),.98,1))};
 mat=0;sendMesh();
 trip={parts,phase,home,fn,start:performance.now(),rips:[],wake:0,boat:home?BERTH.slice():ANCHOR.slice(),me:home?PIER.slice():add(ANCHOR,SEAT),face:.45,yaw:-.28};
 dirty=changed=true;return true
}
function settle(){if(trip){trip.phase='stay';trip.boat=ANCHOR.slice();trip.me=add(ANCHOR,SEAT);trip.face=.45;dirty=changed=true}}
// Keep the island and the boat in front of it clear of the bottom buttons.
function offshore(mob){
 const near=k/zoom,fit=mob?1:min(1,(H-150)/10.6/near),mid=cy-dy;
 k*=fit;cy+=min(0,H-(mob?106:112)-6.2*near*fit-mid)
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
   s.boat=[-7.47*q*q+2*q*call*-7+call*call*BERTH[0],0,-1.39*q*q+2*q*call*9.4+call*call*BERTH[2]];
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
 const s=trip,sway=.05*sin(ts*.0021),put=(name,p,a)=>{g.uniform4f(u('actor'),...p,a);g.drawElements(g.TRIANGLES,s.parts[name][1],g.UNSIGNED_INT,s.parts[name][0]*4)};
 put('boat',[s.boat[0],s.boat[1]+sway,s.boat[2]],s.yaw);
 const aboard=hypot(s.me[0]-s.boat[0]-SEAT[0],s.me[2]-s.boat[2]-SEAT[2])<.05;
 if(!(s.phase==='leave'&&s.home))put('me',[s.me[0],s.me[1]+(aboard?sway:0),s.me[2]],s.face)
}
// The skipping scene continues from the anchored boat: it drifts back a little and my pebble throws from the deck.
const DECK=add(AFAR,SEAT),HAND=[-1.02,1.22,13],SHORE=[-.78,0,5.62],HOST=[0,.598,1.322];
function part(f){const from=I.length;f();return [from,I.length-from]}
function startThrow(p,fn,back=false){
 if(!g)return false;
 clearProps();
 controls('reset');hero=HOST.slice();target=hero.slice();greeting=null;
 const parts={};
 mat=0;seed=431;
 parts.boat=part(()=>boat(0,0,0,1.95,1));
 parts.me=part(()=>group([0,0,0],0,()=>stone(p.color,p.hat),.98,1));
 parts.sad=part(()=>group([0,0,0],0,()=>stone(p.color,p.hat,true),.98,1));
 parts.cloud=part(()=>group([0,0,0],0,()=>{
  for(let [x,y,z,r,c] of [[0,0,0,.62,'#dfe5f2'],[-.62,-.08,.05,.45,'#cfd7ea'],[.64,-.1,0,.47,'#c9d2e8'],[-.28,.3,-.05,.45,'#eef1f8'],[.32,.25,0,.4,'#e6ebf5']])ball(c,x,y,z,r,r*.74,r*.8,16)
 },1,1));
 parts.rain=part(()=>group([0,0,0],0,()=>ball('#ffffff',0,0,0,.042,.19,.042,6),1,1));
 parts.stone=part(()=>group([0,0,0],0,()=>{
  ball('#8fa5b8',0,.1,0,.5,.15,.42,16);
  for(let s of [-1,1])ball(red,s*.09,.235,-.04,.12,.045,.112,10);
  ball(red,0,.233,.06,.1,.045,.12,10)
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
 const near=[-2.5,0,10.2],bay=[-1.95,0,10.4];
 const from=back?[-.82,.61,1.95]:game.stone.slice(),end=near.map((x,i)=>mix(x,SHORE[i],reach));
 const pts=back?hops([-.84,0,6.1],bay,skips):hops(near,end,skips);
 const legs=[];let at=from,t=0;
 pts.forEach((p,i)=>{const d=hypot(p[0]-at[0],p[2]-at[2]),time=i?.17+.13*d:back?.62:.3;legs.push({a:at,b:p,t,time,high:i?.2+.36*d:back?.85:.12});t+=time;at=p});
 if(land){legs.push({a:at,b:back?me:host,t,time:.6,high:1.25,last:true})}
 for(const leg of legs){leg.t/=speed;leg.time/=speed}
 game.flight={legs,i:0,start:performance.now(),back,land};game.sunk=false;game.shot=back?'back':'fly';game.charge=0;changed=true
}
// Let go: the host turns away, the stone sinks, and a small cloud finds my islet at dusk.
function decline(){if(game){game.sad={t:performance.now()};game.shot='host';changed=true}}
function stepSad(ts,dt){
 const s=game,q=s.sad,t=(ts-q.t)/1000,soft=(a,b)=>{const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)},sea=[-.95,0,7.1];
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
 const f=game.flight,s=game,q=clamp((ts-s.born)/950,0,1),ease1=q*q*(3-2*q);
 s.boat=ANCHOR.map((x,i)=>mix(x,AFAR[i],ease1));s.me=add(s.boat,SEAT);
 if(q<1){dirty=true;if(ts-(s.wake||0)>170){s.wake=ts;splash([s.boat[0]+.4,0,s.boat[2]-1],.35,true)}}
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
  s.stone=s.back?[-.82,.61+.12*abs(sin(ts*.006)),1.95]:[HAND[0]-.1*s.charge+s.boat[0]-AFAR[0],HAND[1]+.05*sin(ts*.004)+.12*s.charge,HAND[2]+.45*s.charge+s.boat[2]-AFAR[2]];s.spin+=dt*(.7+s.charge*11)
 }
 s.drops=s.drops.filter(d=>ts-d.t<620);
 // Frame both shores while aiming, then travel with the stone.
 const room=max(210,H-(mob?232:250)),wideK=min(W/12.9,room/12.4),up=p=>dot(p,basisNow[1]);
 const aim={x:-.75,u:-1.72,k:wideK,y:(mob?62:70)+room/2},mid=H*.5;
 const goal={aim,fly:{x:s.stone[0]*.8,u:mix(aim.u,up(s.stone),.62),k:wideK*1.28,y:mid},host:{x:-.2,u:.45,k:wideK*1.62,y:mid},home:{x:DECK[0]+.5,u:up(DECK)+.9,k:wideK*1.72,y:mid}};
 goal.back=goal.fly;goal.sink={x:-.7,u:up([-.95,0,7.1])+.9,k:wideK*1.75,y:mid};
 if(s.sad)goal.home={x:DECK[0]+.4,u:up(DECK)+1.3,k:wideK*2.05,y:mid};const to=goal[s.shot];
 if(!s.cam)s.cam={x:0,u:0,k:k,y:cy};
 const ease=1-Math.exp(-dt*(s.shot==='aim'?4.2:5.2));
 for(const key in to)s.cam[key]=mix(s.cam[key],to[key],ease);
 k=s.cam.k;cx=W*.5-k*s.cam.x;cy=s.cam.y+k*s.cam.u
}
function drawThrow(u,ts){
 const s=game,part=(name,p,a)=>{g.uniform4f(u('actor'),...p,a);g.drawElements(g.TRIANGLES,s.parts[name][1],g.UNSIGNED_INT,s.parts[name][0]*4)};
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
 if(!s.sunk||s.stone[1]>-.6)part('stone',s.stone,s.spin);
 for(const d of s.drops){const t=(ts-d.t)/1000,p=[d.p[0]+d.v[0]*t,d.p[1]+.05+d.v[1]*t-4.4*t*t,d.p[2]+d.v[2]*t];if(p[1]>-.08)part('drop',p,0)}
}
let greeting=null;
let yaw=0,el=.617,zoom=1,dx=0,dy=0,W,H,k,cx,cy,basisNow,hero=[0,.598,1.322],target=hero.slice(),jump=-1e4,lifted=false,visible=false,was=0,changed=true;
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
 changed=false;was=t;
 let mob=W<781,editor=!!edit,th=editor?(mob?168:149):0;
 k=min(W/(mob?13.64:17.88),(H-th)/(mob?11:10.94))*zoom;
 basisNow=basis(yaw,el);cx=W*.5+dx;cy=(H-th)*(mob?.555:.533)+k*.24+dy;
 if(game){offshore(mob);stepThrow(ts,dt,mob)}
 if(trip)stepTrip(ts,mob);
 if(dist>.004){let m=min(1,dt*4.41/dist);hero[0]=mix(hero[0],target[0],m);hero[2]=mix(hero[2],target[2],m);dirty=true}
 hero[1]=height(hero[0],hero[2])+.233*abs(sin(13*t))*min(1,dist*2)+.4*sin(PI*clamp((ts-jump)/490,0,1))+hop;
 // Redraw the shadow through every hop, or the pebble lands inside its own old shadow.
 const aloft=hop>0||ts-jump<490;if(aloft||lifted)dirty=true;lifted=aloft;
 if(trip?.phase==='leave'&&trip.home)hero=target=trip.me.slice();
 if(g){
 let view=matrix(basisNow,2*k/W,2*k/H,cx*2/W-1,1-cy*2/H);
 function render(p,m,n){
 let u=l=>g.getUniformLocation(p,l);
 g.useProgram(p);g.uniformMatrix4fv(u('view'),false,m);g.uniformMatrix4fv(u('light'),false,lm);
 g.uniform4f(u('actor'),...hero,trip?.phase==='leave'&&trip.home?trip.face:yaw+.13+(game?.away||0)*PI);g.uniform1f(u('mood'),game?.mood||0);g.uniform1f(u('squash'),0);g.uniform3fv(u('sky'),sky.slice(0,7).flat());g.uniform3fv(u('air'),sky[7]);g.uniform1f(u('time'),t);g.uniform3fv(u('sun'),lightCam[2]);g.uniform3fv(u('cam'),basisNow[2]);g.clear(g.DEPTH_BUFFER_BIT|g.COLOR_BUFFER_BIT);g.uniform3f(u('islet'),90,90,game||trip?.rips.length?1:0);
 if(!game)g.uniform3f(u('drop'),0,0,0);
 if(game){
  g.uniform3f(u('drop'),game.stone[0],game.stone[2],game.stone[1]>0?clamp(1.15-game.stone[1]*.4,.25,1):0);
 }
 const rips=(game||trip)?.rips;
 if(rips)g.uniform4fv(u('rip'),new Float32Array(Array.from({length:8},(_,i)=>{const r=rips[i];return r?[r.p[0],r.p[2],max(0,ts-r.t)/1000,r.power]:[0,0,0,0]}).flat()));
 // My moored boat is the one that sails, so leave it out of the scenery then.
 const skip=trip?.phase==='leave'&&trip.home?moored:[n,0];
 g.drawElements(g.TRIANGLES,skip[0],g.UNSIGNED_INT,0);
 if(skip[1])g.drawElements(g.TRIANGLES,n-skip[0]-skip[1],g.UNSIGNED_INT,(skip[0]+skip[1])*4);
 if(game)drawThrow(u,ts);
 if(trip)drawTrip(u,ts)
 }
 if(dirty){g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,2048,2048);render(depth,lm,len);g.bindFramebuffer(g.FRAMEBUFFER,null);dirty=false}
 g.viewport(0,0,can.width,can.height);render(main,view,base)
 }else cpuDraw();
 for(let e of markers.children){
 let p=e.dataset.pin==='me'?add(hero,[0,.74,0]):spots[e.dataset.pin]?.p;if(!p)continue;
 let [x,y]=project(p);e.style.left=x+'px';e.style.top=y+'px';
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
 if(tag===1){let c=cos(yaw),s=sin(yaw);[x,y,z]=[x*c+z*s+hero[0],y+hero[1],-x*s+z*c+hero[2]];[nx,nz]=[nx*c+nz*s,-nx*s+nz*c]}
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
 let light=(r*p[a+3]+s*p[b+3]+u*p[c+3])*255;
 for(let e=0;e<3;e++)pixels[m*4+e]=v[p[a+4]+6+e]*light+6;
 pixels[m*4+3]=255
 }}
 ctx.putImageData(image,0,0)
}
// Render each actual island pebble turning from a rear three-quarter view.
function turnPortrait(canvas,p,start){
 const oldV=V,oldI=I;
 let verts,indices;
 try{
  V=[];I=[];group([0,0,0],0,()=>stone(p.color,p.hat),1,1);
  verts=Float32Array.from(V);indices=Uint32Array.from(I)
 }finally{V=oldV;I=oldI}
 const camera=basis(0,.23),w=canvas.width;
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
  raster(canvas,verts,indices,indices.length,camera,w*(p.hat===0?.458:.497),w*.5,w*(.835-lift),1,a,[0,0,0])
 }
 frame(start)
}

const pinNames={home:'섬 프로필',daily:'일상 사진',mail:'우편함',song:'요즘 빠진 것',me:'조약돌'};
let active=new Map(),action,moved=false,span=0;
function local(e){let r=can.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function controls(cmd){
 if(cmd==='reset'){zoom=1;yaw=0;el=.617;dx=dy=0}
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
 can.onpointerdown=e=>{can.setPointerCapture(e.pointerId);active.set(e.pointerId,local(e));moved=active.size>1;span=0;can.classList.add('grab')};
 can.onpointermove=e=>{
 if(!active.has(e.pointerId))return;
 let pos=local(e),[x,y]=sub(pos,active.get(e.pointerId));
 if(!moved&&hypot(x,y)<4)return;
 moved=true;active.set(e.pointerId,pos);
 if(active.size>=2){
 let s=hypot(...sub(...Array.from(active.values()).slice(0,2)));if(span)zoom=clamp(zoom*s/span,.65,2.59);span=s;
 dx=clamp(dx+x/2,-W*.48,W*.48);dy=clamp(dy+y/2,-H*.48,H*.48)
 }else if(e.shiftKey||e.buttons===2){dx=clamp(dx+x,-W*.48,W*.48);dy=clamp(dy+y,-H*.48,H*.48)}
 else{yaw-=x*.008;el=clamp(el+y*.004,.29,1.186)}
 changed=dirty=true
 };
 can.onpointercancel=()=>{active.clear();can.classList.remove('grab')};
 can.onpointerup=e=>{
 active.delete(e.pointerId);can.classList.remove('grab');if(moved||!basisNow)return;
 let p=local(e),xz=inverse(...p,.598),[x,z]=xz;
 let inside=hypot(x/5.57,z/4.48)<blob(Math.atan2(z/4.48,x/5.57));
 if(edit){
 let near=Object.entries(where).map(([i,v])=>[+i,hypot(...sub(project(v),p))]).sort((a,b)=>a[1]-b[1])[0];
 if(near&&near[1]<max(19,k*.54)&&!edit.add)return action('select',near[0]);
 return action('place',inside?xz:null)
 }
 for(let [key,s] of Object.entries(spots)){let screen=project(s.p);if(hypot(screen[0]-p[0],screen[1]+k*(key==='home'?1.85:.85)-p[1])<k*(key==='home'?1.41:.638))return action(key)}
 if(hypot(...sub(project([-7.47,.76,-1.39]),p))<k*1.16)return action('sail');
 if(inside){
 if(height(x,z)<.5)[x,z]=inverse(...p,.326);
 target=[x,height(x,z),z];jump=performance.now();changed=true
 }else action('water',p)
 };
 canvas.onkeydown=e=>{let cmd={ArrowLeft:'left',ArrowRight:'right','+':'in','-':'out',Home:'reset'}[e.key];if(cmd)controls(cmd)};
 requestAnimationFrame(draw)
}
function show(style,person,ed,reset){
 visible=true;greeting=null;if(reset){controls('reset');hero=[0,.598,1.322];target=hero.slice()}
 world(style,person,ed);upload();
 markers.innerHTML=ed?'':Object.entries({...spots,me:{type:''}}).map(([key,s])=>'<button class="pin '+key+'" aria-label="'+pinNames[key]+'" title="'+pinNames[key]+'" data-pin="'+key+'">'+(s.type?icon(s.type,21):'')+'</button>').join('');
 markers.onclick=e=>{let el=e.target.closest('[data-pin]');if(el){jump=performance.now();changed=true;action(el.dataset.pin)}};
 size()
}
function endThrow(){if(!game)return;game=null;controls('reset');hero=HOST.slice();target=hero.slice()}
return {setSky,init,show,controls,turnPortrait,startThrow,launch,decline,endThrow,charge(v){if(game)game.charge=v},aim(){if(game){game.flight=null;game.sunk=false;game.shot='aim'}},at(p){return project(p)},startTrip,settle,greet(on){greeting=on?performance.now():null;changed=true},hide(){greeting=game=trip=null;visible=false}}
})();
