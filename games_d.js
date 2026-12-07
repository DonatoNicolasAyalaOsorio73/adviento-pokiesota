/* Extras: efectos, música original, laberinto con monstruos, Monitos Árticos y el cuento de decisiones */
(function(){
'use strict';
const {h,shuffle,rnd,clamp,DIR}=G;const TAU=Math.PI*2;

/* ---------- Efectos: partículas y temblor ---------- */
let lastPt=[innerWidth/2,innerHeight/2];
addEventListener('pointerdown',e=>{lastPt=[e.clientX,e.clientY];},true);
G.burst=function(x=lastPt[0],y=lastPt[1],set=['#ff6b9d','#ffd166','#7fe0c0','#8fd0ff','#c9b8ff'],n=10){
  for(let i=0;i<n;i++){const s=h('span',{class:'fx'+(i%3===0?' st':'')});s.style.setProperty('--c',set[i%set.length]);const a=Math.random()*Math.PI*2,d=40+Math.random()*60;
    s.style.cssText+=`;left:${x}px;top:${y}px;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d-30}px;--r:${(Math.random()-.5)*120}deg;animation-delay:${Math.random()*60}ms`;
    document.body.append(s);setTimeout(()=>s.remove(),900);}
};
G.shake=function(){const s=document.getElementById('stage');if(!s)return;s.classList.remove('shk');void s.offsetWidth;s.classList.add('shk');};
const ok0=G.sfx.ok,bad0=G.sfx.bad;
G.sfx.ok=()=>{ok0();G.burst();G.sfx.vib(10);};
G.sfx.bad=()=>{bad0();G.shake();G.sfx.vib(25);};

/* ---------- Música original de fondo (WebAudio) ---------- */
const STY={
  cute:{bpm:112,scale:[0,2,4,7,9],root:60,wave:'triangle',bass:'sine',vol:.035},
  suspense:{bpm:78,scale:[0,1,3,6,7],root:52,wave:'sine',bass:'sawtooth',vol:.03},
  action:{bpm:138,scale:[0,3,5,7,10],root:57,wave:'square',bass:'triangle',vol:.022},
  dream:{bpm:84,scale:[0,2,4,7,11],root:62,wave:'sine',bass:'sine',vol:.035}};
let mTimer=0,mEl=null,cache={};
try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}
function renderLoop(name){if(cache[name])return cache[name];const s=STY[name],SR=22050,spb=60/s.bpm/2,steps=64,len=Math.floor(spb*steps*SR),buf=new Float32Array(len);
  const pat=Array.from({length:steps},(_,i)=>i%2&&Math.random()<.35?-1:rnd(s.scale.length)+(Math.random()<.25?5:0));
  const wav=(type,ph)=>{const x=ph%1;return type==='square'?(x<.5?.6:-.6):type==='sawtooth'?(2*x-1)*.6:type==='triangle'?(1-4*Math.abs(x-.5)):Math.sin(ph*2*Math.PI);};
  const note=(midi,start,dur,type,vol)=>{const f=440*Math.pow(2,(midi-69)/12),a=Math.floor(start*SR),n=Math.floor(dur*SR);for(let i=0;i<n&&a+i<len;i++){const t=i/SR,env=Math.min(1,t*80)*Math.exp(-t*3/dur);buf[a+i]+=wav(type,f*t)*vol*env;}};
  for(let i=0;i<steps;i++){const n=pat[i];if(n>=0){const deg=n%5,oct=n>=5?12:0;note(s.root+s.scale[deg]+oct,i*spb,spb*1.8,s.wave,.22);}
    if(i%8===0)note(s.root-24+[0,5,7,3][(i/8)%4],i*spb,spb*7.5,s.bass,.3);
    if(i%4===0)note(s.root-12+[0,5,7,3][(i/8|0)%4]+s.scale[2],i*spb,spb*3,'sine',.12);
    if(name==='action'&&i%2===0){const a=Math.floor(i*spb*SR);for(let k=0;k<SR*.04&&a+k<len;k++)buf[a+k]+=(Math.random()*2-1)*.12*(1-k/(SR*.04));}
    if(name==='suspense'&&i%8===4)note(40,i*spb,.6,'sine',.4);}
  let mx=0;for(const v of buf)mx=Math.max(mx,Math.abs(v));const k=mx>0?.8/mx:1;
  const dv=new DataView(new ArrayBuffer(44+len*2));const ws=(o,t)=>[...t].forEach((ch,i)=>dv.setUint8(o+i,ch.charCodeAt(0)));
  ws(0,'RIFF');dv.setUint32(4,36+len*2,true);ws(8,'WAVE');ws(12,'fmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,SR,true);dv.setUint32(28,SR*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);ws(36,'data');dv.setUint32(40,len*2,true);
  for(let i=0;i<len;i++)dv.setInt16(44+i*2,clamp(buf[i]*k,-1,1)*32767,true);
  const blob=new Blob([dv.buffer],{type:'audio/wav'});G.music._blob=blob;return cache[name]=URL.createObjectURL(blob);}
function webLoop(name){const s=STY[name];let st=0;const pat=Array.from({length:32},(_,i)=>i%2&&Math.random()<.35?-1:rnd(s.scale.length));const spb=60/s.bpm/2;
  mTimer=setInterval(()=>{if(G.muted||document.hidden)return;const i=st++%32,n=pat[i];if(n>=0)G.tone(440*Math.pow(2,(s.root+s.scale[n%5]-69)/12),spb*1.6,s.wave,.08);if(i%8===0)G.tone(440*Math.pow(2,(s.root-24-69)/12),spb*7,s.bass,.1);},spb*1000);}
G.music={
  start(name){this.stop();G.audio();if(!STY[name])return;
    try{if(!mEl){mEl=new Audio();mEl.loop=true;mEl.setAttribute('playsinline','');}mEl.src=renderLoop(name);mEl.volume=.5;mEl.muted=G.muted;
      const p=mEl.play();if(p&&p.catch)p.catch(()=>webLoop(name));}catch(e){webLoop(name);}},
  stop(){clearInterval(mTimer);mTimer=0;if(mEl){try{mEl.pause();}catch(e){}}},
  mute(m){if(mEl)mEl.muted=m;},_r:renderLoop
};

/* ===== 3. LABERINTO CON SOMBRAS, TRAMPAS Y LLAVE ===== */
G.games.darkmaze=cx=>{
  const cols=cx.opts.cols||11,rows=cx.opts.rows||14,NG=cx.opts.ghosts??2,NS=cx.opts.spikes??5,LIVES=cx.opts.lives||4;
  const cell=G.fit(cols,rows,490,36),W=cols*cell,H=rows*cell;
  const wall=Array.from({length:rows},()=>Array.from({length:cols},()=>({U:1,R:1,D:1,L:1})));
  const seen=Array.from({length:rows},()=>Array(cols).fill(false)),opp={U:'D',D:'U',L:'R',R:'L'};
  const inb=(r,c)=>r>=0&&c>=0&&r<rows&&c<cols;
  const open=(r,c,d)=>{const nr=r+DIR[d][0],nc=c+DIR[d][1];wall[r][c][d]=0;wall[nr][nc][opp[d]]=0;};
  {const st=[[0,0]];seen[0][0]=true;while(st.length){const[r,c]=st[st.length-1];
    const nb=shuffle(Object.keys(DIR)).filter(d=>{const nr=r+DIR[d][0],nc=c+DIR[d][1];return inb(nr,nc)&&!seen[nr][nc];});
    if(!nb.length){st.pop();continue;}const d=nb[0];open(r,c,d);seen[r+DIR[d][0]][c+DIR[d][1]]=true;st.push([r+DIR[d][0],c+DIR[d][1]]);}}
  // trenzar: abrir callejones para crear caminos alternos
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const w=wall[r][c];const closed=Object.keys(DIR).filter(d=>w[d]);
    if(closed.length===3&&Math.random()<.6){const ds=closed.filter(d=>inb(r+DIR[d][0],c+DIR[d][1]));if(ds.length)open(r,c,ds[rnd(ds.length)]);}}
  const bfs=(sr,sc)=>{const D=Array.from({length:rows},()=>Array(cols).fill(-1));D[sr][sc]=0;let q=[[sr,sc]];
    while(q.length){const nq=[];for(const[r,c]of q)for(const d in DIR){if(wall[r][c][d])continue;const nr=r+DIR[d][0],nc=c+DIR[d][1];if(D[nr][nc]<0){D[nr][nc]=D[r][c]+1;nq.push([nr,nc]);}}q=nq;}return D;};
  const D0=bfs(0,0);let cat=[0,0];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)if(D0[r][c]>D0[cat[0]][cat[1]])cat=[r,c];
  const DC=bfs(cat[0],cat[1]);let key=[0,0],kb=-1;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const v=Math.min(D0[r][c],DC[r][c])+Math.random()*3;if(v>kb){kb=v;key=[r,c];}}
  const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
  const free=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){if(D0[r][c]<4||eq([r,c],cat)||eq([r,c],key))continue;free.push([r,c]);}
  const pool=shuffle(free);
  const spikes=pool.slice(0,NS).map(([r,c],i)=>({r,c,ph:i*430}));
  const ghostSpawn=pool.slice(NS).filter(([r,c])=>D0[r][c]>=10).slice(0,NG);
  let ghosts=ghostSpawn.map(([r,c])=>({r,c,x:c*cell+cell/2,y:r*cell+cell/2,last:null,chase:false}));
  const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c;};
  const mz=mk(),tmp=mk(),mask=mk(),main=mk();main.className='dark';
  const mc=mz.getContext('2d'),tc=tmp.getContext('2d'),kc=mask.getContext('2d'),c=main.getContext('2d');
  mc.fillStyle='#2b3c6b';mc.fillRect(0,0,W,H);
  for(let r=0;r<rows;r++)for(let k=0;k<cols;k++)if((r+k)%2){mc.fillStyle='#30437a';mc.fillRect(k*cell,r*cell,cell,cell);}
  mc.strokeStyle='#a9d6ff';mc.lineWidth=Math.max(2,cell/8);mc.lineCap='round';mc.beginPath();
  for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const w=wall[r][k],x=k*cell,y=r*cell;
    if(w.U){mc.moveTo(x,y);mc.lineTo(x+cell,y);}if(w.L){mc.moveTo(x,y);mc.lineTo(x,y+cell);}
    if(w.D){mc.moveTo(x,y+cell);mc.lineTo(x+cell,y+cell);}if(w.R){mc.moveTo(x+cell,y);mc.lineTo(x+cell,y+cell);}}
  mc.stroke();
  let p=[0,0],px=cell/2,py=cell/2,steps=0,raf=0,alive=true,lives=LIVES,hasKey=false,inv=0,hurtFx=0,t0=performance.now(),beat=0;
  const R=cell*2.9;
  const spikeOn=(s,t)=>((t+s.ph)%2800)<1000;const spikeWarn=(s,t)=>{const k=(t+s.ph)%2800;return k>2300;};
  const info=()=>cx.say(`Vidas ${'♥'.repeat(lives)}${'♡'.repeat(Math.max(0,LIVES-lives))} · ${hasKey?'Tienes la llave':'Busca la llave'} · Pasos ${steps}`);
  function hurt(why){if(inv>performance.now()||!alive)return;lives--;G.sfx.bad();G.watch('hurt',{why});hurtFx=1;inv=performance.now()+1400;
    if(lives<=0){alive=false;cx.lose(why==='ghost'?'Te atrapó una sombra':'Pisaste las púas','Las sombras te persiguen cuando te ven de cerca: usa los caminos alternos para perderlas. Las púas suben y bajan, espera su ritmo.');info();return;}
    cx.toast(why==='ghost'?'¡Una sombra te tocó! Vuelves al inicio':'¡Auch, púas! Vuelves al inicio');
    p=[0,0];ghosts=ghostSpawn.map(([r,c])=>({r,c,x:c*cell+cell/2,y:r*cell+cell/2,last:null,chase:false}));info();}
  function check(){const t=performance.now()-t0;
    if(ghosts.some(g=>g.r===p[0]&&g.c===p[1]))return hurt('ghost');
    if(spikes.some(s=>s.r===p[0]&&s.c===p[1]&&spikeOn(s,t)))return hurt('spike');
    if(!hasKey&&eq(p,key)){hasKey=true;G.sfx.ok();G.watch('key');cx.toast(' ¡Llave! Ahora busca la jaula del gato');info();}
    if(hasKey&&!eq(p,cat)){const Dc=bfs(p[0],p[1]);if(Dc[cat[0]][cat[1]]>0&&Dc[cat[0]][cat[1]]<=3)G.prank(window.PRANKS.darkmaze,()=>{let best=cat,bd=-1;for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const v=Dc[r][k];if(v>bd&&v<=14){bd=v;best=[r,k];}}cat=best;});}
    if(eq(p,cat)){if(!hasKey){if(!check.warned){check.warned=1;cx.toast('La jaula está cerrada. Necesitas la llave');}}
      else{alive=false;setTimeout(cx.win,700);}}}
  function step(d){if(!alive)return;const[r,k]=p;if(wall[r][k][d])return;p=[r+DIR[d][0],k+DIR[d][1]];steps++;G.sfx.tap();info();check();}
  if(window.__T)window.__T.st={wall,get p(){return p},get ghosts(){return ghosts},spikes,spikeOn,get t(){return performance.now()-t0},get key(){return key},get cat(){return cat},get hasKey(){return hasKey},step,rows,cols,DIR,get alive(){return alive},get lives(){return lives}};
  const gi=setInterval(()=>{if(!alive||G.paused)return;const DP=bfs(p[0],p[1]);
    ghosts.forEach(g=>{const dist=DP[g.r][g.c];g.chase=dist>=0&&dist<=4;
      const opts=Object.keys(DIR).filter(d=>!wall[g.r][g.c][d]);let d;
      if(g.chase&&Math.random()<.75){d=opts.reduce((b,o)=>{const v=DP[g.r+DIR[o][0]][g.c+DIR[o][1]];return(b===null||v<DP[g.r+DIR[b][0]][g.c+DIR[b][1]])?o:b;},null);}
      else{const nb=opts.filter(o=>o!==opp[g.last]);d=(nb.length?nb:opts)[rnd((nb.length?nb:opts).length)];}
      {const nr=g.r+DIR[d][0],nc=g.c+DIR[d][1];if(D0[nr][nc]>=2){g.r=nr;g.c=nc;g.last=d;}}});
    const near=Math.min(99,...ghosts.map(g=>DP[g.r][g.c]));
    if(near<=2)G.watch('near');if(near<=4&&performance.now()-beat>650){beat=performance.now();G.tone(60,.12,'sine',.18);G.tone(52,.12,'sine',.14,.16);}
    check();},cx.opts.ghostMs||700);
  const si=setInterval(()=>{if(alive&&!G.paused)check();},150);
  function light(ctx2,x,y,r,a){const g=ctx2.createRadialGradient(x,y,r*.15,x,y,r);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(1,'rgba(255,255,255,0)');ctx2.fillStyle=g;ctx2.fillRect(0,0,W,H);}
  const vis=(x,y)=>clamp(1.25-Math.hypot(x-px,y-py)/R,0,1);
  function frame(now){const t=performance.now()-t0;
    px+=((p[1]*cell+cell/2)-px)*.35;py+=((p[0]*cell+cell/2)-py)*.35;
    kc.globalCompositeOperation='source-over';light(kc,px,py,R*1.05,1);
    c.fillStyle='#0a1128';c.fillRect(0,0,W,H);
    tc.globalCompositeOperation='source-over';tc.clearRect(0,0,W,H);tc.drawImage(mz,0,0);tc.globalCompositeOperation='destination-in';tc.drawImage(mask,0,0);
    c.globalAlpha=.6;c.drawImage(tmp,0,0);c.globalAlpha=.16;c.drawImage(mz,0,0);c.globalAlpha=1;
    tc.globalCompositeOperation='source-over';tc.clearRect(0,0,W,H);tc.drawImage(mz,0,0);tc.globalCompositeOperation='destination-in';light(tc,px,py,R,1);
    c.drawImage(tmp,0,0);
    const fk=1+Math.sin(t/90)*.02+Math.sin(t/37)*.015;
    const wg=c.createRadialGradient(px,py,0,px,py,R*1.15*fk);wg.addColorStop(0,'rgba(255,214,120,.28)');wg.addColorStop(.6,'rgba(255,180,90,.08)');wg.addColorStop(1,'rgba(255,180,90,0)');c.fillStyle=wg;c.fillRect(0,0,W,H);
    const beacon=(bx,by,col)=>{const a=.25+.2*Math.sin(t/260);const bg=c.createRadialGradient(bx,by,0,bx,by,cell*.9);bg.addColorStop(0,col.replace('A',a));bg.addColorStop(1,col.replace('A',0));c.fillStyle=bg;c.fillRect(bx-cell,by-cell,cell*2,cell*2);};
    if(!hasKey)beacon(key[1]*cell+cell/2,key[0]*cell+cell/2,'rgba(255,207,51,A)');else beacon(cat[1]*cell+cell/2,cat[0]*cell+cell/2,'rgba(255,107,157,A)');
    // púas
    spikes.forEach(s=>{const x=s.c*cell+cell/2,y=s.r*cell+cell/2,a=vis(x,y);if(!a)return;const on=spikeOn(s,t);c.globalAlpha=a;
      const wn=!on&&spikeWarn(s,t);c.fillStyle=on?'#ff6b9d':wn?'#ffb3c6':'#7a86b8';const k=cell*(on?.32:wn?.22:.12);
      for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(x+i*cell*.24-cell*.1,y+cell*.22);c.lineTo(x+i*cell*.24,y+cell*.22-k*1.6);c.lineTo(x+i*cell*.24+cell*.1,y+cell*.22);c.fill();}c.globalAlpha=1;});
    // llave
    if(!hasKey){const x=key[1]*cell+cell/2,y=key[0]*cell+cell/2+Math.sin(t/300)*2,a=vis(x,y);if(a){c.globalAlpha=a;c.strokeStyle='#ffcf33';c.fillStyle='#ffcf33';c.lineWidth=cell*.09;c.beginPath();c.arc(x-cell*.14,y,cell*.13,0,TAU);c.stroke();c.fillRect(x-cell*.02,y-cell*.04,cell*.3,cell*.08);c.fillRect(x+cell*.18,y,cell*.06,cell*.12);c.globalAlpha=1;}}
    // gato en jaula
    {const x=cat[1]*cell+cell/2,y=cat[0]*cell+cell/2,a=vis(x,y);if(a){c.globalAlpha=a;const cs=cell*.32;c.fillStyle='#05060c';c.beginPath();c.ellipse(x,y+cs*.3,cs,cs*.85,0,0,7);c.fill();
      c.beginPath();c.moveTo(x-cs*.9,y-cs*.2);c.lineTo(x-cs*.6,y-cs*1.15);c.lineTo(x-cs*.1,y-cs*.45);c.moveTo(x+cs*.9,y-cs*.2);c.lineTo(x+cs*.6,y-cs*1.15);c.lineTo(x+cs*.1,y-cs*.45);c.fill();
      c.fillStyle='#ffd84a';c.beginPath();c.ellipse(x-cs*.38,y-cs*.05,cs*.2,cs*.28,0,0,7);c.ellipse(x+cs*.38,y-cs*.05,cs*.2,cs*.28,0,0,7);c.fill();
      if(!hasKey){c.strokeStyle='#d6c38a';c.lineWidth=2;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(x+i*cell*.17,y-cell*.42);c.lineTo(x+i*cell*.17,y+cell*.42);c.stroke();}}c.globalAlpha=1;}}
    // sombras
    ghosts.forEach(g=>{g.x+=((g.c*cell+cell/2)-g.x)*.18;g.y+=((g.r*cell+cell/2)-g.y)*.18;const a=vis(g.x,g.y);const bob=Math.sin(t/180+g.r)*2;
      if(a){c.globalAlpha=a;c.fillStyle=g.chase?'#9b7bff':'#d9d2ff';const s=cell*.36;c.beginPath();c.arc(g.x,g.y-s*.2+bob,s,Math.PI,0);
        for(let i=0;i<=4;i++)c.lineTo(g.x+s-i*s/2,g.y+s*.7+bob+(i%2?-s*.25:0));c.closePath();c.fill();c.globalAlpha=1;}
      if(g.chase||a){c.fillStyle=g.chase?'#ff3b6b':'#3d3869';c.globalAlpha=Math.max(a,g.chase?.75:0);c.beginPath();c.arc(g.x-cell*.12,g.y-cell*.08+bob,cell*.06,0,7);c.arc(g.x+cell*.12,g.y-cell*.08+bob,cell*.06,0,7);c.fill();c.globalAlpha=1;}});
    // jugadora
    const blink=inv>performance.now()&&Math.floor(t/100)%2;
    if(!blink){c.fillStyle='#ffe9a3';c.shadowColor='#ffd166';c.shadowBlur=14;c.beginPath();c.arc(px,py,cell*.22,0,7);c.fill();c.shadowBlur=0;
      c.fillStyle='#3d3869';c.beginPath();c.arc(px-cell*.07,py-cell*.02,cell*.03,0,7);c.arc(px+cell*.07,py-cell*.02,cell*.03,0,7);c.fill();}
    if(hurtFx>0){c.fillStyle=`rgba(255,60,110,${hurtFx*.35})`;c.fillRect(0,0,W,H);hurtFx=Math.max(0,hurtFx-.04);}
    raf=requestAnimationFrame(frame);}
  const wrap=h('div',{class:'board nopad'});wrap.append(main);cx.host.append(wrap);
  const pad=G.dpad(step);cx.host.append(pad);
  cx.on(G.bindSwipe(main,step,18));cx.on(G.bindKeys(step));cx.on(()=>{cancelAnimationFrame(raf);clearInterval(gi);clearInterval(si);pad._stop();});
  info();frame();
};

/* ===== 10. MONITOS ÁRTICOS (atrapa plátanos) ===== */
G.games.monkeys=cx=>{
  const goal=cx.opts.goal||30,LIVES=cx.opts.lives||4,HAZ=cx.opts.haz||.24,SPD=cx.opts.spd||1,WIND=cx.opts.wind||0;
  const W=Math.min(innerWidth-30,360),H=clamp(innerHeight-330,330,540);
  const cv=h('canvas',{width:W*2,height:H*2,style:`width:${W}px;height:${H}px;touch-action:none`}),c=cv.getContext('2d');c.scale(2,2);
  let mx=W/2,tx=W/2,items=[],score=0,lives=LIVES,started=false,ended=false,raf=0,last=0,spawnT=0,combo=0,shield=0,fx=[],tilt=0,snow=Array.from({length:40},()=>({x:Math.random()*W,y:Math.random()*H,v:10+Math.random()*25,r:1+Math.random()*2}));
  const set=e=>{const r=cv.getBoundingClientRect();tx=clamp(e.clientX-r.left,24,W-24);};if(window.__T)window.__T.st={get items(){return items},set tx(v){tx=v},get mx(){return mx},W,H};
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);set(e);});cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')set(e);});
  const kd=e=>{if(e.key==='ArrowLeft')tx=clamp(tx-60,24,W-24);if(e.key==='ArrowRight')tx=clamp(tx+60,24,W-24);};addEventListener('keydown',kd);
  const info=()=>cx.say(`Plátanos ${score}/${goal} · Vidas ${'♥'.repeat(lives)}${'♡'.repeat(Math.max(0,LIVES-lives))}${shield?' · Escudo':''}${combo>=5?' · Racha '+combo:''}`);
  function spawn(){const lv=score/goal,r=Math.random(),haz=HAZ+lv*.14;
    const k=r<.06?'gold':r<.06+haz*.55?'snow':r<.06+haz?'ice':'ban';
    items.push({k,x:20+Math.random()*(W-40),y:-20,v:((k==='ice'?230:140)+lv*120+Math.random()*40)*SPD,vx:WIND&&lv>.35?(Math.random()-.5)*WIND*90*lv:0,w:Math.random()*6,s:k==='snow'?14:12});}
  function pop(x,y,t,col){fx.push({x,y,t,col,a:1});}
  function drawMonkey(x,y){c.save();c.translate(x,y);c.rotate(tilt);
    c.fillStyle='#8a5a3c';c.beginPath();c.arc(-20,-4,9,0,7);c.arc(20,-4,9,0,7);c.fill();
    c.fillStyle='#f3c9a6';c.beginPath();c.arc(-20,-4,5,0,7);c.arc(20,-4,5,0,7);c.fill();
    c.fillStyle='#8a5a3c';c.beginPath();c.arc(0,0,20,0,7);c.fill();
    c.fillStyle='#f3c9a6';c.beginPath();c.ellipse(0,5,14,11,0,0,7);c.fill();
    c.fillStyle='#3d3869';c.beginPath();c.arc(-7,-2,2.6,0,7);c.arc(7,-2,2.6,0,7);c.fill();
    c.fillStyle='#ff9fbf';c.beginPath();c.ellipse(-12,6,4,2.4,0,0,7);c.ellipse(12,6,4,2.4,0,0,7);c.fill();
    c.strokeStyle='#3d3869';c.lineWidth=2;c.lineCap='round';c.beginPath();c.arc(0,6,4,.2,Math.PI-.2);c.stroke();
    c.fillStyle='#ff6b9d';c.fillRect(-16,-24,32,7);c.beginPath();c.arc(0,-26,6,0,7);c.fillStyle='#fff';c.fill(); // gorrito
    if(shield){c.strokeStyle='#8fd0ff';c.globalAlpha=.6+Math.sin(last/90)*.3;c.lineWidth=3;c.beginPath();c.arc(0,0,30,0,7);c.stroke();c.globalAlpha=1;}
    c.restore();}
  function drawItem(it){c.save();c.translate(it.x,it.y);c.rotate(Math.sin(it.w)*.5);
    if(it.k==='ban'||it.k==='gold'){c.fillStyle=it.k==='gold'?'#ffcf33':'#ffe066';c.strokeStyle=it.k==='gold'?'#e09b00':'#c9a227';c.lineWidth=2;
      c.beginPath();c.moveTo(-12,-4);c.quadraticCurveTo(0,16,13,-6);c.quadraticCurveTo(0,6,-12,-4);c.fill();c.stroke();
      c.fillStyle='#7a5a2a';c.fillRect(11,-9,3,4);if(it.k==='gold'){c.fillStyle='#fff';c.globalAlpha=.8;c.fillText('✦',-4,-8);}}
    else if(it.k==='snow'){c.fillStyle='#fff';c.strokeStyle='#b8d6ff';c.lineWidth=2;c.beginPath();c.arc(0,0,13,0,7);c.fill();c.stroke();
      c.fillStyle='#3d3869';c.beginPath();c.arc(-4,-2,1.8,0,7);c.arc(4,-2,1.8,0,7);c.fill();c.strokeStyle='#3d3869';c.beginPath();c.moveTo(-4,5);c.lineTo(4,5);c.stroke();}
    else{c.fillStyle='#bfe8ff';c.strokeStyle='#6fb3e6';c.lineWidth=2;c.beginPath();c.moveTo(-7,-14);c.lineTo(7,-14);c.lineTo(0,16);c.closePath();c.fill();c.stroke();}
    c.restore();}
  function frame(ts){const dt=G.paused?0:Math.min(.04,(ts-(last||ts))/1000);last=ts;
    const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#2c2a6b');sky.addColorStop(.6,'#6a5fc4');sky.addColorStop(1,'#cfe6ff');c.fillStyle=sky;c.fillRect(0,0,W,H);
    for(let i=0;i<3;i++){c.strokeStyle=['#7dffcf55','#ff9fe055','#9fd0ff55'][i];c.lineWidth=18;c.beginPath();for(let x=0;x<=W;x+=12)c.lineTo(x,60+i*22+Math.sin(x/50+ts/900+i)*14);c.stroke();}
    snow.forEach(s=>{s.y+=s.v*dt;if(s.y>H){s.y=-4;s.x=Math.random()*W;}c.fillStyle='#ffffffaa';c.beginPath();c.arc(s.x,s.y,s.r,0,7);c.fill();});
    c.fillStyle='#eaf6ff';c.beginPath();c.ellipse(W/2,H+10,W*.75,46,0,0,7);c.fill();
    if(started&&!ended){
      const lv=score/goal;spawnT-=dt;if(spawnT<=0){spawn();spawnT=Math.max(.38,.85-lv*.45)*(.7+Math.random()*.6);}
      const pmx=mx;mx+=(tx-mx)*Math.min(1,dt*14);tilt=clamp((mx-pmx)*.03,-.35,.35);
      const my=H-46;
      items.forEach(it=>{it.y+=it.v*dt;if(it.vx){it.x+=it.vx*dt;if(it.x<16||it.x>W-16)it.vx*=-1;}it.w+=dt*4;
        if(!it.gone&&Math.abs(it.x-mx)<28&&Math.abs(it.y-my)<26){it.gone=true;
          if(it.k==='ban'){score++;combo++;G.tone(660+combo*20,.06,'triangle',.08);pop(it.x,it.y,'+1','#ffd84a');if(combo%8===0){cx.toast(' ¡Combo! Los monitos bailan');}}
          else if(it.k==='gold'){score+=3;combo++;shield=1;G.sfx.ok();G.watch('gold');pop(it.x,it.y,'+3','#ffcf33');}
          else{if(shield){shield=0;G.tone(900,.1,'sine',.1);pop(it.x,it.y,'¡Bloqueado!','#8fd0ff');}else{lives--;combo=0;G.sfx.bad();G.watch('hit');pop(it.x,it.y,'¡Auch!','#ff6b9d');}}
          info();
          if(score>=goal-3&&score<goal)G.prank(window.PRANKS.monkeys,()=>{for(let k=0;k<4;k++)items.push({k:'snow',x:30+Math.random()*(W-60),y:-20-k*70,v:190,w:0,s:14});});
          if(score>=goal){ended=true;setTimeout(cx.win,600);}
          else if(lives<=0){ended=true;cx.lose('Los monitos se congelaron','Los copos con carita y los carámbanos quitan vidas. El plátano dorado te da un escudo.');}}
        if(!it.gone&&it.y>H+20){it.gone=true;if(it.k==='ban'&&combo){combo=0;info();}}});
      items=items.filter(it=>!it.gone);}
    items.forEach(drawItem);drawMonkey(mx,H-46);
    fx.forEach(f=>{f.y-=40*dt;f.a-=dt*1.4;c.globalAlpha=Math.max(0,f.a);c.fillStyle=f.col;c.font='800 16px Nunito,sans-serif';c.textAlign='center';c.fillText(f.t,f.x,f.y);c.globalAlpha=1;});fx=fx.filter(f=>f.a>0);
    raf=requestAnimationFrame(frame);}
  const wrap=h('div',{class:'board nopad'},cv);
  const veil=h('div',{class:'veil'},h('h3',{},'Monitos Árticos'),h('p',{},`Arrastra el dedo para mover al mono. Atrapa ${goal} plátanos y esquiva los copos y carámbanos. Pon 505 de fondo y que fluya.`),
    h('button',{class:'btn primary',onclick:()=>{G.audio();started=true;veil.remove();info();}},'¡A bailar!'));
  wrap.append(veil);cx.host.append(wrap);cx.on(()=>{cancelAnimationFrame(raf);removeEventListener('keydown',kd);});
  raf=requestAnimationFrame(frame);
};

/* ===== 22. CUENTO DE DECISIONES: Las lámparas de San Lucerito (historia original) ===== */
const BUTTERFLY='<svg viewBox="0 0 40 32"><path d="M20 16C14 2 2 2 3 10c1 6 9 7 17 6z" fill="#9fd8ff"/><path d="M20 16c6-14 18-14 17-6-1 6-9 7-17 6z" fill="#ffb3d9"/><path d="M20 16c-6 2-13 6-11 11 2 4 8 0 11-11zM20 16c6 2 13 6 11 11-2 4-8 0-11-11z" fill="#c9b8ff"/><rect x="19" y="8" width="2" height="18" rx="1" fill="#3d3869"/></svg>';
G.games.story=cx=>{
  const F={};const log=[];let timer=0,typing=0;
  const S={
    s1:{bg:'rain',t:'En San Lucerito las lámparas de la calle se encienden solas cuando alguien dice la verdad. Por eso, de noche, el pueblo casi siempre está a oscuras. Esa tarde, en el mercado, caía un aguacero tibio que olía a guayaba, y una señora que vendía faroles de papel tiritaba debajo de su puesto.',
      c:[{t:'Prestarle tu sombrilla',f:'farol',n:'s2',log:'Le prestaste tu sombrilla a la señora de los faroles',after:'La señora sonríe sin dientes y te regala un farol que, según ella, «solo se apaga cuando uno se rinde».'},
         {t:'Seguir de largo, que ya es tarde',n:'s2',log:'Seguiste de largo en el mercado',after:'Llegas seca a casa. Detrás de ti, algo se apaga en el mercado.'}]},
    s2:{bg:'warm',t:'La tía Odilia tiene ochenta y siete relojes y ninguno marca la misma hora. Dice que así el tiempo no logra encontrarla. Te pide que le des cuerda a uno, mientras ella va por café. En la vitrina brilla una llave dorada que nunca te ha dejado tocar.',
      c:[{t:'Darle cuerda al reloj de cucú',f:'cucu',n:'s3',log:'Le diste cuerda al reloj de cucú',after:'El cucú sale, te mira muy serio y dice: «nueve y nueve». Luego se esconde, avergonzado.'},
         {t:'Guardarte la llave dorada en el bolsillo',f:'llave',n:'s3',log:'Te guardaste la llave dorada',after:'La llave está fría. Por un segundo, todos los relojes de la casa dejan de hacer tic-tac.'}]},
    s3:{bg:'kitchen',t:'Botón, el gato de la casa, lleva tres días sin hablarle a nadie. Es un gato muy orgulloso y tiene la cola en forma de signo de interrogación. Te mira desde la nevera como si tú le debieras plata.',
      c:[{t:'Contarle tu peor chiste',f:'boton',n:'s4',log:'Le contaste un chiste malo a Botón',after:'«¿Qué le dice un gato a otro? Miau-ravilloso verte». Botón suspira, baja de la nevera y decide seguirte. Por lástima, aclara.'},
         {t:'Dejarlo, ya se le pasará',n:'s4',log:'Dejaste a Botón en paz',after:'Botón te da la espalda con mucha dignidad.'}]},
    s4:{bg:'dark',tap:{n:14,secs:4.5,label:'¡Toca muy rápido para sostener la puerta!'},t:'De repente el viento abre la puerta de golpe. Sobre la mesa hay un sobre con tu nombre escrito a mano y el viento ya lo está levantando.',
      win:{f:'carta',n:'s5',log:'Sostuviste la puerta y salvaste la carta',txt:'¡Lo lograste! La puerta se cierra y la carta queda en tu mano. Huele a lluvia y a alguien que te quiere.'},
      fail:{n:'s5',log:'El viento se llevó la carta',txt:'El viento gana. La carta sale volando por la ventana como una paloma con prisa.'}},
    s5:{bg:'warm',auto:()=>F.llave?null:{n:'s6',txt:'La tía Odilia se quedó dormida con un reloj en cada mano. Ronca exactamente a las nueve y nueve.'},
      t:'La tía Odilia vuelve con el café, mira la vitrina vacía y luego te mira a ti por encima de los lentes: «¿Alguien tocó mi llave?».',
      c:[{t:'Decirle la verdad',f:'verdad',n:'s6',log:'Le dijiste la verdad a la tía',after:'La tía se ríe: «Llévala. Es para la puerta del fondo». Y en la calle, una lámpara se enciende.'},
         {t:'Decir que fue Botón',f:'mentira',n:'s6',log:'Culpaste a Botón',fx:()=>{if(F.boton){delete F.boton;}},after:()=>'La tía regaña al gato.'+(log.some(l=>l.includes('chiste'))?' Botón te mira traicionado y se va a dormir al techo. Ya no te va a seguir.':' Botón ni se inmuta, pero lo anota en su libreta mental.')}]},
    s6:{bg:'hall',auto:()=>F.farol?{n:'s7',txt:'Al fondo de la casa aparece un pasillo que ayer no estaba. Está oscurísimo, pero tu farol de papel se enciende solo y te muestra el camino.'}
      :F.boton?{n:'s7',txt:'Al fondo de la casa aparece un pasillo que ayer no estaba. No ves nada, pero los ojos de Botón brillan como dos linternas y caminan delante de ti.'}
      :F.verdad?{n:'s7',txt:'Al fondo de la casa aparece un pasillo que ayer no estaba. Como dijiste la verdad, las lámparas del techo se encienden una por una para que pases.'}
      :{lose:['Final: el pasillo sin luz','Ni farol, ni gato, ni una verdad que encendiera las lámparas. Te quedaste en el pasillo esperando que amaneciera, y en San Lucerito amanece muy tarde. Pista: ayudar a alguien en el mercado, hacer reír a Botón o decir la verdad te dan luz.']}},
    s7:{bg:'door',t:()=>'Al final hay una puerta azul con una cerradura en forma de boca. Encima dice: «Ábreme con una llave, con una verdad o con la hora exacta».'+(F.carta?' La carta te tiembla en el bolsillo.':''),
      c:()=>{const o=[];if(F.llave)o.push({t:'Usar la llave dorada',n:F.mentira?'bad2':'end',log:'Usaste la llave dorada'});
        o.push({t:'Decir en voz alta: «Me da miedo lo que hay detrás»',n:F.mentira?'bad3':'end',log:'Dijiste una verdad frente a la puerta'});
        o.push({t:'Decir la hora: «Son las nueve y nueve»',n:F.cucu?'end':'bad1',log:'Dijiste la hora'});
        o.push({t:'Decir la hora: «Son las doce en punto»',n:'bad1',log:'Dijiste las doce'});
        if(F.carta)o.push({t:'Abrir la carta primero',n:'letter'});return shuffle(o);}},
    letter:{bg:'door',t:'La carta dice, con letra redonda: «Si estás leyendo esto, llegaste hasta la puerta. No necesitas llave. Solo di algo que sea verdad». Abajo hay un corazón dibujado con mucha seriedad.',
      c:[{t:'Decir: «Estoy feliz de estar aquí»',n:'end',log:'Leíste la carta y dijiste la verdad'}]},
    bad1:{lose:['Final: la hora equivocada','La boca de la cerradura se ríe tanto que se le cae un tornillo, pero no abre. Pista: alguien en casa de la tía sabe qué hora es.']},
    bad2:{lose:['Final: la llave que se derritió','La llave se derrite como mantequilla en la cerradura. En San Lucerito las cosas tomadas con mentiras no abren puertas. Pista: lo que le dijiste a la tía importa.']},
    bad3:{lose:['Final: la puerta desconfiada','La puerta te escucha, pero no te cree: hoy ya dijiste una mentira. Pista: con la tía, la verdad abre más de lo que parece.']},
    end:{bg:'gold',end:true,t:()=>'La puerta se abre con un suspiro. Adentro está el cuarto donde San Lucerito guarda todo lo que la gente no se atreve a decir en voz alta. En el centro hay una cajita con tu nombre.'+(F.boton?' Botón se sienta a tu lado y, por primera vez en tres días, ronronea.':'')+(F.farol?' Tu farol de papel brilla más que nunca.':'')+' Y entonces, en todo el pueblo, se encienden todas las lámparas a la vez.'}
  };
  const box=h('div',{class:'story'}),scene=h('div',{class:'st-scene'}),txt=h('p',{class:'st-text'}),ch=h('div',{class:'st-choices'}),bar=h('div',{class:'st-timer'},h('i'));
  for(let i=0;i<6;i++){const b=h('span',{class:'bfly',style:`--d:${i*1.7}s;--x:${8+i*16}%`});b.innerHTML=BUTTERFLY;scene.append(b);}
  scene.append(txt,bar,ch);box.append(scene);cx.host.append(box);
  const val=v=>typeof v==='function'?v():v;
  function type(s,done){clearTimeout(typing);txt.textContent='';let i=0;txt.onclick=()=>{i=s.length;};
    txt.textContent=s;txt.classList.remove('fade');void txt.offsetWidth;txt.classList.add('fade');typing=setTimeout(done,Math.min(1400,300+s.length*3));}
  const recap=()=>log.length?'\n\nTu camino: '+log.join(' → '):'';
  function go(id,extra){clearInterval(timer);bar.classList.remove('on');const sc=S[id];
    if(sc.lose){cx.lose(sc.lose[0],sc.lose[1]+recap());return;}
    if(sc.auto){const r=sc.auto();if(r){if(r.lose){cx.lose(r.lose[0],r.lose[1]+recap());return;}go(r.n,(extra?extra+'':'')+r.txt);return;}}
    box.dataset.bg=sc.bg;ch.innerHTML='';scene.classList.remove('in');void scene.offsetWidth;scene.classList.add('in');
    cx.say(sc.end?' Final feliz':' Cada decisión cambia lo que viene');
    type((extra?extra+'\n\n':'')+val(sc.t),()=>{
      if(sc.end){G.sfx.ok();ch.append(h('p',{class:'st-recap'},'Tu efecto mariposa: '+log.join(' → ')));setTimeout(cx.win,3200);return;}
      if(sc.tap){let n=0;const need=sc.tap.n;const btn=h('button',{class:'st-tap'},h('b',{},sc.tap.label),h('span',{},`0 / ${need}`));ch.append(btn);
        bar.classList.add('on');bar.firstChild.style.animationDuration=sc.tap.secs+'s';const t0=performance.now();
        btn.addEventListener('pointerdown',e=>{e.preventDefault();n++;btn.lastChild.textContent=`${n} / ${need}`;btn.style.setProperty('--p',n/need);G.tone(300+n*30,.04,'square',.05);G.sfx.vib(8);
          if(n>=need){clearTimeout(timer);const w=sc.win;F[w.f]=1;log.push(w.log);G.sfx.ok();go(w.n,w.txt);}});
        timer=setTimeout(()=>{if(n<need){log.push(sc.fail.log);G.sfx.bad();go(sc.fail.n,sc.fail.txt);}},sc.tap.secs*1000);return;}
      val(sc.c).forEach((o,i)=>{const b=h('button',{class:'st-ch',style:`animation-delay:${i*90}ms`},o.t);
        b.onclick=()=>{if(o.f)F[o.f]=1;if(o.fx)o.fx();if(o.log)log.push(o.log);G.sfx.tap();if(o.f&&id!=='s7')cx.toast(' Esto tendrá consecuencias…');go(o.n,val(o.after));};ch.append(b);});});}
  cx.on(()=>{clearInterval(timer);clearTimeout(timer);clearInterval(typing);});
  go('s1');
};
})();
