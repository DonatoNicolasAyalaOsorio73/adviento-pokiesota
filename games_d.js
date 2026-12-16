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
  const AV=G.avail();const W=Math.min(AV.w-24,380),H=clamp(AV.h-24,280,560);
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
  const F={};const log=[];let timer=0,typing=0,lamps=cx.opts.lamps||3;const LMAX=5;
  const S={
    s1:{bg:'rain',t:'En San Lucerito las lámparas de la calle se encienden solas cuando alguien dice la verdad, y por eso, desde que el pueblo tiene memoria, las noches son tan oscuras que los gallos cantan dos veces por si acaso. Aquella tarde llovía un aguacero tibio que olía a guayaba madura, un aguacero tan antiguo que los viejos aseguraban haberlo visto caer igualito el día en que se casaron, y en una esquina del mercado Doña Clementina, la de los faroles de papel, tiritaba debajo de su puesto con la paciencia de quien ha esperado cosas peores.\n\n—Niña —te dijo sin mirarte, como si te conociera desde antes de que nacieras—, te regalo un farol si me adivinas una cosa que todo el mundo tiene en la casa y nadie ha visto nunca quieta.',
      q:{t:'«Tengo agujas y no coso, tengo números y no soy cuenta, y ando sin pies desde que me hicieron.» ¿Qué es?',o:['Un reloj','Una brújula','Un calendario','Una máquina de coser'],ok:0,
        good:'Doña Clementina se rió con una risa de lata vieja y te puso en las manos un farol de papel que, según ella, «solo se apaga cuando una se rinde». Luego bajó la voz: —Ve a donde tu tía Odilia. Sus relojes andan diciendo cosas.',f:'farol',lamp:1,log:'Adivinaste el acertijo del reloj y Doña Clementina te dio un farol',
        bad:['Doña Clementina negó con la cabeza tan despacio que la lluvia alcanzó a caer tres veces sobre su sombrero. —Piénsalo mejor. Esa cosa nunca se cansa de contar.','—Frío, frío como el agua de enero —dijo, y una lámpara de la calle, que estaba a punto de encenderse, cambió de opinión.']}},
    s2:{bg:'warm',t:'La tía Odilia tenía ochenta y siete relojes y ninguno marcaba la misma hora, porque decía que así el tiempo, que es un animal de costumbres, nunca lograba encontrarla en la casa. Los había heredado de un abuelo que se pasó la vida tratando de arreglar uno solo y murió convencido de que los relojes no se dañan: se ponen tristes. La tía te recibió con una taza de chocolate tan espeso que la cuchara se quedaba parada, y antes de dejarte sentar te puso a prueba, como hacía con todos los que entraban a su casa por primera vez en el año.\n\n—El reloj del comedor se adelanta cinco minutos cada hora —dijo, soplando el chocolate—. Lo puse en hora al mediodía en punto.',
      q:{t:'¿Qué hora marca ese reloj cuando de verdad son las tres de la tarde?',o:['Las tres y cuarto','Las tres en punto','Las tres y cinco','Las tres y media'],ok:0,
        good:'—Eso —dijo la tía, satisfecha, y te dejó darle cuerda al reloj de cucú, que no se había abierto en once años. El pajarito salió, te miró con una seriedad de notario y dijo con toda claridad: «nueve y nueve». Después se escondió, avergonzado de haber hablado delante de una visita.',f:'cucu',log:'Resolviste el acertijo del reloj del comedor y el cucú te dijo «nueve y nueve»',
        bad:['La tía Odilia dejó la taza en el plato con un ruido que hizo callar a los ochenta y siete relojes al mismo tiempo. —Son tres horas, mija. Tres veces cinco.','—No, no —dijo la tía—. Ese reloj miente, pero miente con orden. Cuenta cuántas horas pasaron desde el mediodía.']}},
    s2b:{bg:'warm',t:'Mientras la tía iba a la cocina por más chocolate, viste brillar en la vitrina una llave dorada que nunca te había dejado tocar. Era una llave pequeña, tibia como un huevo recién puesto, y tenía grabada una boca sonriente en lugar de dientes. Se decía en la familia que abría una puerta que no estaba en ninguna parte, y que el último en usarla había sido el abuelo de los relojes, una noche en que volvió de quién sabe dónde con el pelo blanco y una sonrisa que no se le borró en cuarenta años.',
      c:[{t:'Guardarte la llave en el bolsillo',f:'llave',n:'s3',log:'Te guardaste la llave dorada sin pedir permiso',after:'La llave estaba fría al contrario de lo que parecía. Por un segundo largo, todos los relojes de la casa se quedaron callados, como si te hubieran visto.'},
         {t:'Dejarla donde está',n:'s3',log:'Dejaste la llave en la vitrina',after:'La dejaste en su sitio. Uno de los relojes, el más viejo, dio una campanada fuera de hora, que en el idioma de los relojes quiere decir gracias.'}]},
    s3:{bg:'kitchen',t:'Botón, el gato de la casa, llevaba tres días sin hablarle a nadie, que en un gato de San Lucerito es una ofensa grave, porque allá los gatos hablan, aunque solo los jueves y solo con quien les cae bien. Estaba acostado encima de la nevera con la cola en forma de signo de interrogación y una expresión de acreedor antiguo, como si toda la familia le debiera una explicación desde hacía varias generaciones.\n\n—Hablaré contigo —dijo por fin, sin abrir los ojos— si me dices qué es lo que te sigue a todas partes y nunca ha dicho una palabra.',
      q:{t:'«Camino contigo todo el día y nunca hablo; de noche me voy sin despedirme; si me pisas, no me duele.» ¿Qué es?',o:['Tu sombra','El eco','Un perro','El viento'],ok:0,
        good:'Botón abrió un ojo, después el otro, y bajó de la nevera con una dignidad de obispo. —Bien. Te acompañaré, pero que conste que es por lástima —dijo, y se te puso al lado con los ojos encendidos como dos linternas pequeñas.',f:'boton',lamp:1,log:'Resolviste el acertijo de Botón y el gato decidió acompañarte',
        bad:['Botón suspiró por la nariz. —El eco habla, niña. Y el viento no te sigue: te despeina.','El gato se dio la vuelta en la nevera y te dio la espalda con mucha ceremonia. Vas a tener que pensarlo mejor.']}},
    s4:{bg:'dark',tap:{n:14,secs:4.5,label:'¡Toca muy rápido para sostener la puerta!'},t:'Entonces sopló un viento que no venía de ninguna parte, un viento con olor a mar y a papel viejo, y abrió de golpe la puerta del patio. Sobre la mesa había un sobre con tu nombre escrito a mano, en una letra que no conocías y que sin embargo te pareció familiar, y el viento ya lo estaba levantando como una paloma que se acuerda de que tiene prisa.',
      win:{f:'carta',n:'s5',log:'Sostuviste la puerta y salvaste la carta',txt:'La puerta se cerró con un golpe sordo y la carta se quedó temblando en tu mano. Olía a lluvia, a jabón de coco y a alguien que te quiere desde hace mucho tiempo.'},
      fail:{n:'s5',log:'El viento se llevó la carta',txt:'El viento ganó. La carta salió por la ventana dando vueltas, y desde la calle alguien gritó que había visto pasar volando un sobre con un nombre que no era el suyo.'}},
    s5:{bg:'door',auto:()=>F.carta?null:{n:'s6',txt:'Sin la carta, lo único que te quedó fue el olor a jabón de coco y la sensación de que alguien, en algún lugar, había escrito algo importante para ti.'},
      t:'La carta la había traído el cartero Anselmo, que en San Lucerito tenía fama de entregar las cartas antes de que la gente las escribiera, y por eso a nadie le extrañó que viniera escrita al revés, de derecha a izquierda, como se escriben las cosas que se ven en los espejos. Decía, con letra redonda y muy seria:\n\n«ÚCUC LED AROH AL NOC ERBA ES ATREUP AL»',
      q:{t:'Léela al derecho. ¿Con qué se abre la puerta?',o:['Con la hora del cucú','Con la llave dorada','Con un grito muy fuerte','Con una moneda de oro'],ok:0,
        good:'Lo leíste en voz alta y una lámpara de la calle, del otro lado de la ventana, se encendió sola. «La puerta se abre con la hora del cucú.» Debajo había un corazón dibujado con mucha seriedad, como quien firma un contrato.',f:'leida',lamp:1,log:'Descifraste la carta al revés',
        bad:['Lo leíste otra vez, más despacio, y las letras se reacomodaron con timidez. Léela de la última a la primera.','Botón, si estaba contigo, carraspeó. Si no, carraspeó la casa. En todo caso, no era eso.']}},
    s6:{bg:'warm',auto:()=>F.llave?null:{n:'s7',txt:'La tía Odilia volvió con el chocolate, se sentó frente a sus relojes y se quedó dormida con uno en cada mano. Roncaba exactamente a las nueve y nueve.'},
      t:'La tía Odilia volvió con el chocolate, miró la vitrina vacía y después te miró a ti por encima de los lentes, con esa mirada que en la familia llamaban la de los inventarios, porque con ella sabía cuántas cucharas faltaban en una casa sin necesidad de contarlas.\n\n—¿Alguien tocó mi llave?',
      c:[{t:'Decirle la verdad',f:'verdad',n:'s7',log:'Le dijiste la verdad a la tía',after:'La tía se rió con la boca cerrada. —Llévala. Es para la puerta del fondo, la que no está. —Y en la calle se encendió una lámpara, y luego otra, como si se hubieran pasado el chisme.',lamp:1},
         {t:'Decir que fue Botón',f:'mentira',n:'s7',log:'Culpaste a Botón',fx:()=>{if(F.boton){delete F.boton;}},after:()=>'La tía regañó al gato con un discurso de media hora sobre la honradez de los antepasados.'+(log.some(l=>l.includes('Botón decidió'))?' Botón te miró como se mira a un pariente que vendió la casa, y se fue a dormir al techo. Ya no te va a seguir.':' Botón ni se inmutó, pero lo anotó en la libreta mental donde los gatos anotan las cosas para siempre.'),lamp:-1}]},
    s7:{bg:'hall',t:'Al fondo de la casa apareció un pasillo que la víspera no estaba, porque en casa de la tía Odilia los pasillos aparecían y desaparecían según el humor de los relojes. Era tan largo que al final se veía la noche aunque fuera de día, y en la entrada estaba sentado el boticario Teodomiro Rosales, que vendía remedios para el olvido y nunca se acordaba de cobrarlos.\n\n—Para pasar —dijo, ofreciéndote un caramelo de menta que llevaba en el bolsillo desde el siglo pasado— tienes que decirme qué cosa se hace más grande mientras más le quitas.',
      q:{t:'«Mientras más le quitas, más grande se vuelve.» ¿Qué es?',o:['Un hueco','Una deuda','Una vela','Un secreto'],ok:0,
        good:'El boticario se dio una palmada en la frente que sonó a puerta. —¡Un hueco! Eso mismo le dije a tu bisabuelo y no le atinó en tres días. Sigue, sigue, que el pasillo se cansa.',lamp:1,log:'Resolviste el acertijo del boticario',
        bad:['—Una vela se hace más chiquita, niña —dijo el boticario con una tristeza muy antigua—. Piénsalo con las manos: qué pasa cuando cavas.','—La deuda crece cuando no le quitas nada, que es otra cosa —dijo, y se le olvidó lo que estaba diciendo.']}},
    s8:{bg:'hall',auto:()=>F.farol?{n:'s9',txt:'El pasillo estaba oscurísimo, pero el farol de Doña Clementina se encendió solo, con una luz amarilla de las que no se rinden, y te fue mostrando el camino baldosa por baldosa.'}
      :F.boton?{n:'s9',txt:'El pasillo estaba oscurísimo, pero los ojos de Botón brillaban como dos linternas y caminaron delante de ti sin una sola duda.'}
      :F.verdad?{n:'s9',txt:'El pasillo estaba oscurísimo, pero como habías dicho la verdad, las lámparas del techo se fueron encendiendo una por una para que pasaras.'}
      :{lose:['Final: el pasillo sin luz','Ni farol, ni gato, ni una verdad que encendiera las lámparas. Te quedaste en el pasillo esperando que amaneciera, y en San Lucerito amanece muy tarde. Pista: los acertijos del mercado y de la cocina dan compañía, y decir la verdad da luz.']}},
    s9:{bg:'door',t:()=>'Al final había una puerta azul, de un azul tan intenso que parecía recién pintada aunque tenía cien años, con una cerradura en forma de boca. Encima, alguien había escrito con tiza: «Ábreme con una llave, con una verdad o con la hora exacta».'+(F.leida?' Te acordaste de la carta al revés.':'')+(F.llave?' La llave dorada te pesaba en el bolsillo como si tuviera opinión.':''),
      c:()=>{const o=[];if(F.llave)o.push({t:'Usar la llave dorada',n:F.mentira?'bad2':'end',log:'Usaste la llave dorada'});
        o.push({t:'Decir en voz alta: «Me da miedo lo que hay detrás»',n:F.mentira?'bad3':'end',log:'Dijiste una verdad frente a la puerta'});
        o.push({t:'Decir la hora: «Son las nueve y nueve»',n:F.cucu?'end':'bad1',log:'Dijiste la hora del cucú'});
        o.push({t:'Decir la hora: «Son las doce en punto»',n:'bad1',log:'Dijiste las doce'});
        o.push({t:'Decir la hora: «Son las tres y cuarto»',n:'bad1',log:'Dijiste las tres y cuarto'});return shuffle(o);}},
    bad1:{lose:['Final: la hora equivocada','La boca de la cerradura se rió tanto que se le cayó un tornillo, pero no abrió. Pista: en casa de la tía hay un pajarito que sabe la hora exacta.']},
    bad2:{lose:['Final: la llave que se derritió','La llave se derritió como mantequilla en la cerradura. En San Lucerito las cosas tomadas con mentiras no abren puertas. Pista: lo que le dijiste a la tía importa.']},
    bad3:{lose:['Final: la puerta desconfiada','La puerta te escuchó, pero no te creyó: ese día ya habías dicho una mentira. Pista: con la tía, la verdad abre más de lo que parece.']},
    end:{bg:'gold',end:true,t:()=>'La puerta se abrió con un suspiro largo, el suspiro de quien ha guardado un secreto demasiado tiempo. Adentro estaba el cuarto donde San Lucerito guarda todo lo que la gente no se atreve a decir en voz alta: un «te extraño» de 1911, un «perdón» que nunca llegó a su destino, una docena de «te quiero» dichos en voz tan baja que se quedaron flotando como polvo de luz.'+(F.boton?' Botón se sentó a tu lado y, por primera vez en tres días, ronroneó.':'')+(F.farol?' Tu farol de papel brillaba más que nunca.':'')+' En el centro había una cajita con tu nombre, y dentro, una sola frase escrita con la letra redonda de la carta: «Una luz que se guarda para uno solo se apaga; la que se comparte dura todo el invierno». Y entonces, en todo el pueblo, se encendieron todas las lámparas a la vez.'}
  };
  const box=h('div',{class:'story'}),scene=h('div',{class:'st-scene'}),meter=h('div',{class:'st-lamps'}),txt=h('p',{class:'st-text'}),ch=h('div',{class:'st-choices'}),bar=h('div',{class:'st-timer'},h('i'));
  for(let i=0;i<6;i++){const b=h('span',{class:'bfly',style:`--d:${i*1.7}s;--x:${8+i*16}%`});b.innerHTML=BUTTERFLY;scene.append(b);}
  scene.append(meter,txt,bar,ch);box.append(scene);cx.host.append(box);
  const showL=()=>{meter.innerHTML='';for(let i=0;i<LMAX;i++)meter.append(h('span',{class:i<lamps?'on':''},'🏮'));};showL();
  const val=v=>typeof v==='function'?v():v;
  function type(s,done){clearTimeout(typing);txt.textContent=s;txt.classList.remove('fade');void txt.offsetWidth;txt.classList.add('fade');scene.scrollTop=0;typing=setTimeout(done,Math.min(1600,300+s.length*2));}
  const recap=()=>log.length?'\n\nTu camino: '+log.join(' → '):'';
  function lamp(d){if(!d)return;lamps=Math.max(0,Math.min(LMAX,lamps+d));showL();meter.classList.remove('pulse');void meter.offsetWidth;meter.classList.add('pulse');
    if(d>0){G.tone(880,.12,'triangle',.06);G.tone(1175,.15,'triangle',.05,.08);}else G.tone(220,.25,'sine',.06);}
  function riddle(id,sc){const q=sc.q;const qb=h('div',{class:'st-q'},h('small',{},'Acertijo'),h('b',{},q.t));ch.append(qb);let miss=0;
    q.o.map((t,k)=>({t,k})).sort(()=>Math.random()-.5).forEach((o,i)=>{const b=h('button',{class:'st-ch',style:`animation-delay:${i*90}ms`},o.t);
      b.onclick=()=>{if(b.disabled)return;if(o.k===q.ok){G.sfx.ok();if(q.f)F[q.f]=1;if(q.log)log.push(q.log);lamp(q.lamp||0);G.watch('riddle_ok',{id});go(sc.next||nextOf(id),q.good);}
        else{b.disabled=true;b.classList.add('wrong');lamp(-1);G.sfx.bad();G.watch('riddle_bad',{id});const bt=q.bad[miss++%q.bad.length];const p=h('p',{class:'st-bad'},bt);ch.querySelectorAll('.st-bad').forEach(e=>e.remove());qb.after(p);p.scrollIntoView&&p.scrollIntoView({block:'nearest',behavior:'smooth'});
          if(lamps<=0)setTimeout(()=>cx.lose('Final: San Lucerito a oscuras','Se apagaron todas tus lámparas. En San Lucerito la luz se gana adivinando con calma y diciendo la verdad.'+recap()),900);}};ch.append(b);});}
  const ORDER=['s1','s2','s2b','s3','s4','s5','s6','s7','s8','s9'];const nextOf=id=>ORDER[ORDER.indexOf(id)+1];
  function go(id,extra){clearInterval(timer);bar.classList.remove('on');const sc=S[id];
    if(sc.lose){cx.lose(sc.lose[0],sc.lose[1]+recap());return;}
    if(sc.auto){const r=sc.auto();if(r){if(r.lose){cx.lose(r.lose[0],r.lose[1]+recap());return;}go(r.n,(extra?extra+'\n\n':'')+r.txt);return;}}
    box.dataset.bg=sc.bg;ch.innerHTML='';scene.classList.remove('in');void scene.offsetWidth;scene.classList.add('in');
    cx.say(sc.end?' Final feliz':` Lámparas encendidas: ${lamps}`);
    type((extra?extra+'\n\n':'')+val(sc.t),()=>{
      if(sc.end){G.sfx.ok();ch.append(h('p',{class:'st-recap'},'Tu efecto mariposa: '+log.join(' → ')));setTimeout(cx.win,5200);return;}
      if(sc.q)return riddle(id,sc);
      if(sc.tap){let n=0;const need=sc.tap.n;const btn=h('button',{class:'st-tap'},h('b',{},sc.tap.label),h('span',{},`0 / ${need}`));ch.append(btn);
        bar.classList.add('on');bar.firstChild.style.animationDuration=sc.tap.secs+'s';
        btn.addEventListener('pointerdown',e=>{e.preventDefault();n++;btn.lastChild.textContent=`${n} / ${need}`;btn.style.setProperty('--p',n/need);G.tone(300+n*30,.04,'square',.05);G.sfx.vib(8);
          if(n>=need){clearTimeout(timer);const w=sc.win;F[w.f]=1;log.push(w.log);G.sfx.ok();go(w.n,w.txt);}});
        timer=setTimeout(()=>{if(n<need){log.push(sc.fail.log);G.sfx.bad();go(sc.fail.n,sc.fail.txt);}},sc.tap.secs*1000);return;}
      val(sc.c).forEach((o,i)=>{const b=h('button',{class:'st-ch',style:`animation-delay:${i*90}ms`},o.t);
        b.onclick=()=>{if(o.f)F[o.f]=1;if(o.fx)o.fx();if(o.log)log.push(o.log);lamp(o.lamp||0);G.sfx.tap();if(o.f&&id!=='s9')cx.toast(' Esto tendrá consecuencias…');go(o.n,val(o.after));};ch.append(b);});});}
  cx.on(()=>{clearInterval(timer);clearTimeout(timer);clearTimeout(typing);});
  go('s1');
};
})();
