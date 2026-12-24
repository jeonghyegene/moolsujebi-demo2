// Every sound is played on the spot from a few small voices, so there are no files to load.
// Notes stay on one major pentatonic scale, which keeps anything that overlaps in tune.
const Sound=(()=>{
let a=null,out=null,wet=null,scene=null,rest=0;
const C5=523.25,scale=[0,2,4,7,9],note=n=>C5*2**((Math.floor(n/5)*12+scale[(n%5+5)%5])/12);
function build(ctx){
 a=ctx;out=a.createGain();out.gain.value=1.9;
 const soft=a.createDynamicsCompressor();soft.threshold.value=-16;soft.ratio.value=5;soft.attack.value=.004;soft.release.value=.18;out.connect(soft).connect(a.destination);
 // A short, airy room, as if out on open water.
 const n=Math.ceil(a.sampleRate*1.1),b=a.createBuffer(2,n,a.sampleRate);
 for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3.4}
 const room=a.createConvolver(),level=a.createGain();room.buffer=b;level.gain.value=.2;wet=a.createGain();wet.connect(room).connect(level).connect(out)
}
function wake(){
 if(state.mute)return;
 try{if(!a)build(new (window.AudioContext||window.webkitAudioContext)());if(a.state!=='running')a.resume?.()?.catch?.(()=>{});nap()}catch{}
}
const send=(node,to,echo)=>{node.connect(to);if(echo)node.connect(wet)};
// One decaying partial, optionally sliding in pitch.
function ping(from,to,at,time,level,{type='sine',bus=out,echo=true,attack=.004,slide=time}={}){
 const o=a.createOscillator(),v=a.createGain();o.type=type;
 o.frequency.setValueAtTime(from,at);if(to!==from)o.frequency.exponentialRampToValueAtTime(to,at+slide);
 v.gain.setValueAtTime(.0001,at);v.gain.exponentialRampToValueAtTime(level,at+attack);v.gain.exponentialRampToValueAtTime(.0001,at+time);
 o.connect(v);send(v,bus,echo);o.start(at);o.stop(at+time+.03)
}
// Wooden toy marimba, glass bell and a water drop.
const wood=(f,at,level=.2,bus)=>{ping(f,f,at,.42,level,{bus});ping(f*3.93,f*3.93,at,.09,level*.32,{bus})},
bell=(f,at,level=.12,time=1.1,bus)=>{ping(f,f,at,time,level,{bus});ping(f*2.76,f*2.76,at,time*.42,level*.26,{bus})},
drop=(f,at,level=.2,bus)=>ping(f*.62,f*1.5,at,.26,level,{bus,slide:.1}),
tok=(at,level=.2,f=310,bus)=>{ping(f,f*.62,at,.075,level,{type:'triangle',bus,echo:false})};
function air(at,time,level,from,to,{q=.9,type='bandpass',swell=.5,bus=out}={}){
 const n=Math.ceil(a.sampleRate*time),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
 const s=a.createBufferSource(),f=a.createBiquadFilter(),v=a.createGain();s.buffer=b;f.type=type;f.Q.value=q;
 f.frequency.setValueAtTime(from,at);f.frequency.exponentialRampToValueAtTime(to,at+time);
 v.gain.setValueAtTime(.0001,at);v.gain.exponentialRampToValueAtTime(level,at+Math.max(.004,time*swell));v.gain.exponentialRampToValueAtTime(.0001,at+time);
 s.connect(f).connect(v).connect(bus);s.start(at)
}
// Longer scenes get a line of their own, so leaving early fades them out.
function hush(time=.18){if(!scene)return;const v=scene.gain,t=a.currentTime;scene=null;v.cancelScheduledValues(t);v.setValueAtTime(v.value,t);v.linearRampToValueAtTime(0,t+time)}
function stage(){hush();scene=a.createGain();scene.connect(out);return scene}
const sounds={
 // Two bells, three little steps along the pier, a hop aboard, and the sea opens up.
 sail(t,home){
  const bus=stage(),go=home?1.75:.1;
  if(home){bell(note(4),t,.09,.8,bus);bell(note(7),t+.17,.09,.9,bus);[.42,.63,.84].forEach((d,i)=>tok(t+d,.15,290+i*26,bus));drop(note(3),t+1.2,.17,bus);tok(t+1.6,.2,210,bus)}
  air(t+go,1.7,.2,420,1500,{q:.6,swell:.55,bus});air(t+go+.25,1.4,.06,2400,5200,{q:.7,swell:.5,bus});
  [0,2,3,5].forEach((n,i)=>wood(note(n),t+go+.05+i*.135,.17,bus))
 },
 // Gliding in: the wash settles and the bell answers.
 arrive(t){const bus=stage();air(t,1.9,.17,1400,360,{q:.6,swell:.18,bus});wood(note(3),t+1.35,.14,bus);bell(note(5),t+1.52,.1,1.2,bus);drop(note(0),t+1.8,.13,bus)},
 charge(t,n){ping(note(n-3),note(n-3)*1.02,t,.11,.12,{type:'triangle',echo:false})},
 toss(t){air(t,.34,.3,500,2600,{q:1.1,swell:.35});ping(260,720,t,.24,.14,{slide:.17})},
 // Each skip climbs one step, so a good throw plays a tune.
 skip(t,n=1){const f=note(Math.min(n,12)-1);drop(f,t,.3);wood(f*2,t+.03,.13);air(t,.16,.1,3200,1500,{swell:.04})},
 land(t){[4,5,7,9].forEach((n,i)=>wood(note(n),t+i*.085,.16));bell(note(12),t+.36,.06,1.2);tok(t,.16,250)},
 plop(t){ping(330,92,t,.2,.34,{slide:.17});drop(220,t+.14,.22);drop(300,t+.31,.1);air(t,.36,.15,1500,500,{swell:.03})},
 sink(t){[4,2,0].forEach((n,i)=>wood(note(n-5),t+.02+i*.11,.12));sounds.plop(t+.3)},
 // A small cloud: soft patter and four slow music box notes. Sorry rather than sad.
 rain(t){
  const bus=stage(),start=t+.75;
  air(start,2.7,.045,5200,4200,{q:.4,swell:.25,bus});air(start+.1,2.5,.05,900,700,{q:.5,swell:.3,bus});
  for(let i=0;i<34;i++){const at=start+.12+i*.066+Math.random()*.05;ping(1500+Math.random()*1500,1000+Math.random()*600,at,.045,.012+Math.random()*.022,{bus,slide:.03})}
  [4,3,2,-1].forEach((n,i)=>bell(note(n),start+.3+i*.42,.075,1.3,bus))
 },
 reply(t){[2,3,5,7].forEach((n,i)=>bell(note(n),t+i*.09,.085,.9));tok(t,.18,240)},
 // Two voices that meet on one chord.
 match(t){[0,2,3].forEach((n,i)=>wood(note(n),t+i*.13,.15));[7,6,5].forEach((n,i)=>bell(note(n),t+.065+i*.13,.075,.8));[0,2,3,5].forEach(n=>wood(note(n),t+.5,.1));[5,7,9].forEach((n,i)=>bell(note(n),t+.5+i*.03,.06,1.7));[10,12].forEach((n,i)=>bell(note(n),t+.82+i*.12,.035,1.2))},
 basket(t){tok(t,.22,230);tok(t+.07,.11,300);bell(note(5),t+.05,.09,.8);bell(note(7),t+.15,.07,.9)},
 treasure(t){tok(t,.2,170);ping(180,240,t+.03,.16,.05,{type:'triangle'});[0,2,3,5,7,8,10].forEach((n,i)=>bell(note(n),t+.16+i*.06,.07,.9));wood(note(5),t+.62,.12);wood(note(7),t+.62,.1)}
};
// Nothing lasts longer than five seconds, so the audio engine sleeps once it has been quiet for a while.
function nap(){clearTimeout(rest);rest=setTimeout(()=>{if(a?.state==='running')a.suspend?.()?.catch?.(()=>{})},9000)}
function play(name,...args){
 if(state.mute||!a)return;
 nap();
 if(a.state==='running')return sounds[name](a.currentTime+.01,...args);
 // The first tap both wakes the sound and asks for one; anything later than a moment is stale.
 const asked=performance.now();a.resume?.()?.then?.(()=>{if(performance.now()-asked<350)sounds[name](a.currentTime+.01,...args)}).catch?.(()=>{})
}
document.addEventListener('click',wake,true);
return {wake,play,hush,build,names:Object.keys(sounds)}
})();
