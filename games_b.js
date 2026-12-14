/* Retos 9 a 16: tuberías, Hanói, ordenar slime, ritmo, Mastermind, buscaminas, nonograma, 2048 */
(function(){
'use strict';
const {h,svg,shuffle,rnd,clamp,DIR}=G;

/* ===== 9. TUBERÍAS (gorra bordada) ===== */
G.games.pipes=cx=>{
  const {cols=5,rows=7}=cx.opts,sz=G.fit(cols,rows,360,62);
  const BIT={U:1,R:2,D:4,L:8},OPP={U:'D',D:'U',L:'R',R:'L'};
  const base=Array.from({length:rows},()=>Array(cols).fill(0));
  const src=[rows>>1,cols>>1],vis=Array.from({length:rows},()=>Array(cols).fill(false));vis[src[0]][src[1]]=true;
  const list=[src.slice()];
  while(list.length){
    const i=Math.random()<.55?list.length-1:rnd(list.length),[r,c]=list[i];
    const nb=Object.keys(DIR).filter(d=>{const y=r+DIR[d][0],x=c+DIR[d][1];return y>=0&&x>=0&&y<rows&&x<cols&&!vis[y][x];});
    if(!nb.length){list.splice(i,1);continue;}
    const d=nb[rnd(nb.length)],y=r+DIR[d][0],x=c+DIR[d][1];
    base[r][c]|=BIT[d];base[y][x]|=BIT[OPP[d]];vis[y][x]=true;list.push([y,x]);
  }
  const rot=Array.from({length:rows},()=>Array(cols).fill(0)),turn=Array.from({length:rows},()=>Array(cols).fill(0));
  const rm=(m,k)=>{for(let i=0;i<(k&3);i++)m=((m<<1)&15)|((m>>3)&1);return m;};
  const cur=(r,c)=>rm(base[r][c],rot[r][c]);
  const power=()=>{const on=Array.from({length:rows},()=>Array(cols).fill(false));on[src[0]][src[1]]=true;const q=[src];
    while(q.length){const[r,c]=q.pop();for(const d in DIR){if(!(cur(r,c)&BIT[d]))continue;const y=r+DIR[d][0],x=c+DIR[d][1];
      if(y<0||x<0||y>=rows||x>=cols||on[y][x])continue;if(cur(y,x)&BIT[OPP[d]]){on[y][x]=true;q.push([y,x]);}}}return on;};
  do{for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){rot[r][c]=rnd(4);turn[r][c]=rot[r][c];}}while(power().flat().every(Boolean));
  const line={U:'M50 50V0',R:'M50 50H100',D:'M50 50V100',L:'M50 50H0'};
  const board=h('div',{class:'board pp',style:`--c:${cols};--s:${sz}px`});const els=[];let moves=0,over=false;
  for(let r=0;r<rows;r++){els[r]=[];for(let c=0;c<cols;c++){
    const s=svg('svg',{viewBox:'0 0 100 100'});
    for(const d in DIR)if(base[r][c]&BIT[d])s.append(svg('path',{d:line[d],class:'th'}));
    s.append(svg('circle',{cx:50,cy:50,r:13,class:'hub'}));
    if(r===src[0]&&c===src[1]){s.append(svg('circle',{cx:50,cy:50,r:30,class:'srcc'}),svg('circle',{cx:50,cy:50,r:11,fill:'#fff'}));}
    const b=h('button',{class:'pt','aria-label':'Pieza de hilo'},s);b.style.setProperty('--rot',turn[r][c]*90+'deg');
    b.addEventListener('click',()=>{if(over)return;rot[r][c]=(rot[r][c]+1)&3;turn[r][c]++;b.style.setProperty('--rot',turn[r][c]*90+'deg');moves++;G.sfx.tap();paint();
      if(power().flat().every(Boolean)){over=true;G.sfx.ok();setTimeout(cx.win,800);}});
    els[r][c]=b;board.append(b);}}
  let pmax=0;function paint(){const on=power();let n=0;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){els[r][c].classList.toggle('lit',on[r][c]);if(on[r][c])n++;}const fr=n/(rows*cols);if(fr>=.5&&pmax<.5)G.watch('half');if(fr>=.85&&pmax<.85&&fr<1)G.watch('almost');pmax=Math.max(pmax,fr);cx.say(`Conectadas: ${n} de ${rows*cols} · Giros: ${moves}`);}
  cx.host.append(board);cx.host.append(h('p',{class:'tip'},'Toca una pieza para girarla. Conecta todas con la aguja del centro. Cuidado con el gato travieso.'));paint();
  const mis=setInterval(()=>{if(over||G.paused||$p())return;const r=rnd(rows),c=rnd(cols);if(r===src[0]&&c===src[1])return;rot[r][c]=(rot[r][c]+1)&3;turn[r][c]++;els[r][c].style.setProperty('--rot',turn[r][c]*90+'deg');els[r][c].classList.add('cat-paw');setTimeout(()=>els[r][c].classList.remove('cat-paw'),700);G.tone(900,.06,'triangle',.06);G.watch('mischief');paint();},cx.opts.mischief||17000);cx.on(()=>clearInterval(mis));
  function $p(){return !!document.querySelector('.sheet,.dlg');}
};

/* ===== 10. TORRES DE HANÓI (gorila y plátanos) ===== */
G.games.hanoi=cx=>{
  const n=cx.opts.n||5;const pegs=[[...Array(n).keys()].map(i=>n-i),[],[]];let sel=-1,moves=0,over=false;
  const board=h('div',{class:'board hn'});const pe=[0,1,2].map(i=>{
    const b=h('button',{class:'peg','aria-label':'Poste '+(i+1)},h('span',{class:'rod'}),h('div',{class:'stack'}));
    b.addEventListener('click',()=>tap(i));board.append(b);return b;});
  function tap(i){
    if(over)return;
    if(sel<0){if(!pegs[i].length){G.sfx.bad();return;}sel=i;G.sfx.tap();draw();return;}
    if(sel===i){sel=-1;draw();return;}
    const d=pegs[sel][pegs[sel].length-1],top=pegs[i][pegs[i].length-1];
    if(top&&top<d){G.sfx.bad();pe[i].classList.add('shake');setTimeout(()=>pe[i].classList.remove('shake'),350);return;}
    pegs[sel].pop();pegs[i].push(d);sel=-1;moves++;G.sfx.pop();draw();
    if(pegs[2].length===n){over=true;G.sfx.ok();setTimeout(cx.win,700);}
  }
  function draw(){pe.forEach((p,i)=>{const st=p.querySelector('.stack');st.innerHTML='';
    pegs[i].forEach((s,k)=>{const top=k===pegs[i].length-1;st.append(h('i',{class:'dsc'+(sel===i&&top?' lift':''),style:`--w:${34+s*(62/n)}%;--k:${s}`}));});});
    cx.say(`Movimientos: ${moves} · Mínimo posible: ${2**n-1}`);}
  cx.host.append(board,h('p',{class:'tip'},'Lleva toda la pila de plátanos al tercer poste. Nunca pongas uno grande sobre uno pequeño.'));draw();
};

/* ===== 11. ORDENAR SLIME ===== */
G.games.watersort=cx=>{
  const COL=['#2ec4b6','#4cc9f0','#ffd166','#ff8fab','#b8a1ff','#2b59c3','#80ed99'],{colors=7,cap=4,empty=2}=cx.opts;
  let tubes=[];for(let i=0;i<colors;i++)tubes.push(Array(cap).fill(i));for(let i=0;i<empty;i++)tubes.push([]);
  const top=t=>t.length?t[t.length-1]:-1,run=t=>{let k=0;while(k<t.length&&t[t.length-1-k]===top(t))k++;return k;};
  for(let n=0,guard=0;n<260&&guard<6000;guard++){
    const B=tubes[rnd(tubes.length)];if(!B.length)continue;const A=tubes[rnd(tubes.length)];if(A===B)continue;
    const c=top(B),k=run(B),j=1+rnd(k);if(!(j<k||(j===k&&B.length===k)))continue;
    if(A.length&&top(A)===c)continue;if(A.length+j>cap)continue;
    for(let q=0;q<j;q++)A.push(B.pop());n++;}
  const solved=()=>tubes.every(t=>t.length===0||(t.length===cap&&t.every(v=>v===t[0])));
  if(solved()){cx.host.append(h('p',{},'Reiniciando…'));return G.games.watersort(cx);}
  let sel=-1,moves=0,hist=[],over=false;
  const box=h('div',{class:'tubes'});const te=tubes.map((_,i)=>{const b=h('button',{class:'tube','aria-label':'Tubo '+(i+1)});b.addEventListener('click',()=>tap(i));box.append(b);return b;});
  function tap(i){if(over)return;
    if(sel<0){if(!tubes[i].length)return;sel=i;G.sfx.tap();draw();return;}
    if(sel===i){sel=-1;draw();return;}
    const A=tubes[sel],B=tubes[i];const c=top(A),r=run(A);
    if(B.length&&top(B)!==c||B.length>=cap){G.sfx.bad();G.watch('wrong');sel=-1;draw();return;}
    hist.push(tubes.map(t=>t.slice()));const m=Math.min(r,cap-B.length);for(let q=0;q<m;q++)B.push(A.pop());
    sel=-1;moves++;G.sfx.pop();draw();if(B.length===cap&&B.every(v=>v===B[0]))G.watch('tube');if(solved()){over=true;G.sfx.ok();setTimeout(cx.win,700);}}
  function draw(){te.forEach((b,i)=>{b.innerHTML='';b.classList.toggle('sel',sel===i);
    tubes[i].forEach(v=>b.append(h('i',{class:'lay',style:`--c:${COL[v]};height:${100/cap}%`})));
    b.classList.toggle('full',tubes[i].length===cap&&tubes[i].every(v=>v===tubes[i][0]));});
    cx.say(`Movimientos: ${moves}`);}
  cx.host.append(h('div',{class:'board'},box),h('div',{class:'row'},h('button',{class:'btn sm',onclick:()=>{const s=hist.pop();if(s){tubes=s;sel=-1;draw();G.watch('undo');}}},'Deshacer')),h('p',{class:'tip'},'Vierte el slime solo sobre el mismo color o un tubo vacío.'));
  draw();
};

/* ===== 12. RITMO (pastel crujiente) ===== */
G.games.rhythm=cx=>{
  /* El vals del flan crujiente · juego de guitarra con 5 trastes.
     Melodía original (vals pastoral en Re mayor). Notas sostenidas, poder estelar, medidor de público y resultados. */
  const o=cx.opts||{};const bpm=o.bpm||112,need=o.need||.78,BEAT=60/bpm,TRAVEL=1.75,LEAD=2.8,NL=5;
  const M=[];const ph=(bar0,seq,star)=>seq.forEach(([b,bt,m,d])=>M.push([bar0+b,bt,m,d||1,star]));
  const A=[[0,0,66],[0,1,69],[0,2,74],[1,0,73,2],[1,2,69],[2,0,71],[2,1,67],[2,2,64],[3,0,66,3],
           [4,0,66],[4,1,69],[4,2,74],[5,0,76,2],[5,2,74],[6,0,73],[6,1,69],[6,2,71],[7,0,69,3]];
  const B=[[0,0,71],[0,1,73],[0,2,74],[1,0,76,2],[1,2,78],[2,0,76],[2,1,74],[2,2,73],[3,0,74,2],[3,2,71],
           [4,0,67],[4,1,69],[4,2,71],[5,0,69,2],[5,2,66],[6,0,64],[6,1,66],[6,2,67],[7,0,66,3]];
  const C=[[0,0,69],[0,1,74],[0,2,78],[1,0,76],[1,.5,74],[1,1,76],[1,2,74],[2,0,73],[2,1,74],[2,2,76],[3,0,69,3],
           [4,0,71],[4,1,74],[4,2,79],[5,0,78],[5,1,76],[5,1.5,78],[5,2,74],[6,0,76,2],[6,2,73],[7,0,74,3]];
  const Rn=[[0,0,74],[0,.5,73],[0,1,71],[0,1.5,69],[0,2,71],[1,0,73],[1,.5,74],[1,1,76],[1,2,74],[2,0,78],[2,.5,76],[2,1,74],[2,1.5,73],[2,2,71],[3,0,69,3],
           [4,0,66],[4,.5,67],[4,1,69],[4,1.5,71],[4,2,73],[5,0,74,2],[5,2,78],[6,0,76],[6,1,73],[6,2,69],[7,0,74,3]];
  ph(1,A);ph(9,B,1);ph(17,C);ph(25,A,1);ph(33,Rn);ph(41,C,1);
  const BARS=50,CH=[[62,66,69],[62,66,69],[67,71,74],[62,66,69],[62,66,69],[64,67,71],[57,61,64],[62,66,69]];
  const lane=m=>m<65?0:m<69?1:m<72?2:m<76?3:4;
  const notes=M.map(([b,bt,m,d,star])=>({t:(b*3+bt)*BEAT,m,d:d*BEAT,l:lane(m),done:0,star:!!star&&(bt===0),hold:d>=2}));
  notes.filter(n=>n.t>41*3*BEAT&&Math.abs((n.t/BEAT)%3)<.01).forEach(n=>{const l2=n.l>=2?n.l-2:n.l+2;notes.push({t:n.t,m:n.m+(l2<n.l?-5:4),d:n.d,l:l2,done:0,hold:n.hold,star:n.star});});
  notes.sort((a,b)=>a.t-b.t||a.l-b.l);const total=notes.length,END=BARS*3*BEAT;
  // ---- audio ----
  const ac=G.audio&&G.audio();const out=ac?ac.createGain():null;if(out){out.gain.value=G.muted?0:.9;out.connect(ac.destination);}
  const mf=m=>440*Math.pow(2,(m-69)/12);
  function pluck(t,m,v=.5,len=.9,bright=2600){if(!ac)return;const f=mf(m),g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(bright,t);lp.frequency.exponentialRampToValueAtTime(600,t+len);
    [[-4,'sawtooth',.5],[4,'sawtooth',.5],[0,'triangle',.8]].forEach(([dt,ty,a])=>{const os=ac.createOscillator();os.type=ty;os.frequency.value=f;os.detune.value=dt;const og=ac.createGain();og.gain.value=a;os.connect(og).connect(lp);os.start(t);os.stop(t+len+.1);});
    lp.connect(g).connect(out);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v*.22,t+.008);g.gain.exponentialRampToValueAtTime(0.0001,t+len);}
  function voice(m){if(!ac)return{stop(){}};const t=ac.currentTime,f=mf(m+12),g=ac.createGain(),o1=ac.createOscillator(),o2=ac.createOscillator(),lfo=ac.createOscillator(),lg=ac.createGain();o1.type='sine';o2.type='triangle';o1.frequency.value=f;o2.frequency.value=f;lfo.frequency.value=5.3;lg.gain.value=f*.007;lfo.connect(lg);lg.connect(o1.frequency);lg.connect(o2.frequency);
    const g2=ac.createGain();g2.gain.value=.25;o1.connect(g);o2.connect(g2).connect(g);g.connect(out);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(.085,t+.04);[o1,o2,lfo].forEach(x=>x.start(t));
    let st=false;return{stop(q){if(st)return;st=true;const e=ac.currentTime;g.gain.cancelScheduledValues(e);g.gain.setValueAtTime(g.gain.value,e);g.gain.exponentialRampToValueAtTime(0.0001,e+(q?.06:.25));[o1,o2,lfo].forEach(x=>x.stop(e+.3));}};}
  function sour(t,m){if(!ac)return;const f=mf(m),g=ac.createGain();g.connect(out);[.93,1.07,1.5].forEach(k=>{const os=ac.createOscillator();os.type='sawtooth';os.frequency.setValueAtTime(f*k,t);os.frequency.exponentialRampToValueAtTime(f*k*.82,t+.35);os.connect(g);os.start(t);os.stop(t+.4);});
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(.06,t+.01);g.gain.exponentialRampToValueAtTime(0.0001,t+.38);}
  function bass(t,m,len){if(!ac)return;const g=ac.createGain(),os=ac.createOscillator();os.type='triangle';os.frequency.value=mf(m-24);os.connect(g).connect(out);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(0.0001,t+len);os.start(t);os.stop(t+len+.05);}
  function shaker(t,v){if(!ac)return;const n=ac.createBufferSource(),b=ac.createBuffer(1,ac.sampleRate*.06|0,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);n.buffer=b;const hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=6000;const g=ac.createGain();g.gain.value=v*.05;n.connect(hp).connect(g).connect(out);n.start(t);}
  const backing=[];for(let b=0;b<BARS;b++){const ch=CH[b%8],t0=b*3*BEAT;backing.push([t0,'bass',ch[0],BEAT*2.6]);[1,2].forEach(k=>ch.forEach((m,i)=>backing.push([t0+k*BEAT+i*.012,'strum',m,BEAT*.9])));[0,1,2].forEach(k=>backing.push([t0+k*BEAT,'shk',k?.5:1]));}
  for(let i=-2;i<0;i++)backing.push([i*3*BEAT,'shk',1]);backing.sort((a,b)=>a[0]-b[0]);let bi=0;
  // ---- reloj ----
  let songStart=0,pausedAt=0,started=false,ended=false,raf=0;const clock=()=>ac?ac.currentTime:performance.now()/1000;const now=()=>(pausedAt||clock())-songStart;
  // ---- puntaje ----
  let hits=0,combo=0,best=0,miss=0,rock=.6,score=0,star=0,starOn=0,msg='',msgT=0;const down=[0,0,0,0,0],flash=[0,0,0,0,0],flames=[0,0,0,0,0],holding=[null,null,null,null,null],parts=[];
  const LC=['#3fd16b','#ff4d5e','#ffd23f','#3f9bff','#ff9a2e'],LD=['#1d7a3a','#a01e2c','#a08410','#1d4f9a','#a0561a'];
  const mult=()=>(combo>=30?4:combo>=20?3:combo>=10?2:1)*(starOn>0?2:1);
  function lose(){if(ended)return;ended=true;holding.forEach((hh,l)=>{if(hh){hh.v.stop(true);holding[l]=null;}});setTimeout(()=>cx.lose('El público te abucheó',`El medidor del público llegó a cero. Tocaste ${hits} de ${total} notas. Fíjate en el traste de la nota que viene y no en la que ya pasó.`),500);}
  function hurt(d){rock=Math.max(0,rock-d);if(rock<=0)lose();}
  function press(l){if(!started||ended)return;down[l]=1;flash[l]=1;const t=now();let bn=null;
    for(const n of notes){if(n.l!==l||n.done)continue;const d=Math.abs(n.t-t);if(d<=.15&&(!bn||d<Math.abs(bn.t-t)))bn=n;}
    if(!bn){sour(clock(),[60,64,67,71,76][l]);combo=0;msg='¡Desafinado!';msgT=.5;hurt(.035);G.watch('rhythm_wrong');return;}
    const d=Math.abs(bn.t-t);bn.done=1;hits++;combo++;best=Math.max(best,combo);score+=50*mult();rock=Math.min(1,rock+.03);flames[l]=1;
    pluck(clock(),bn.m,.55,.5);if(bn.hold){holding[l]={n:bn,v:voice(bn.m)};}else{const v=voice(bn.m);setTimeout(()=>v.stop(),Math.min(700,bn.d*1000*.9));}
    if(bn.star&&!starOn){star=Math.min(1,star+.12);}
    msg=d<=.05?'¡Perfecto!':'Bien';msgT=.4;if(combo===10||combo===20||combo===30)G.watch('streak',{n:combo});
    for(let k=0;k<12;k++)parts.push({x:fretX(l),y:hitY,vx:(Math.random()-.5)*200,vy:-80-Math.random()*240,l:.5,c:LC[l]});}
  function release(l){down[l]=0;const hh=holding[l];if(!hh)return;holding[l]=null;hh.v.stop();const t=now();if(t<hh.n.t+hh.n.d-.12){hh.n.broke=t;msg='Soltaste';msgT=.4;}}
  function useStar(){if(starOn>0||star<.5||!started||ended)return;starOn=8;star=0;msg='¡PODER ESTELAR!';msgT=1;G.tone(880,.2,'triangle',.08);G.tone(1320,.3,'triangle',.08,.1);G.watch('starpower');}
  // ---- geometría ----
  const AV=G.avail();const W=Math.min(AV.w-24,380),H=Math.max(340,Math.min(AV.h-24,600)),HUD=64,TOP=HUD+18,hitY=H-92,BOT=H-30;
  const TW=W*.24,BW=W*.96;
  const xAt=(l,y)=>{const k=(y-TOP)/(BOT-TOP);const w=TW+(BW-TW)*k;return W/2-w/2+w*(l+.5)/NL;};
  const wAt=y=>{const k=(y-TOP)/(BOT-TOP);return (TW+(BW-TW)*k)/NL;};
  const yOf=p=>TOP+(hitY-TOP)*Math.pow(Math.max(0,p),1.35);
  const fretX=l=>xAt(l,hitY);
  const DPR=Math.min(2,Math.max(1,G.Q?G.Q.pr()+.25:2));const cv=h('canvas',{width:W*DPR|0,height:H*DPR|0,style:`width:${W}px;height:${H}px;touch-action:none;border-radius:20px;display:block`});const c=cv.getContext('2d',{alpha:false});c.scale(DPR,DPR);
  const ptr=new Map();const laneOfX=(x,y)=>{if(y<HUD)return -1;let b=0,bd=1e9;for(let l=0;l<NL;l++){const d=Math.abs(x-xAt(l,Math.max(y,hitY-40)));if(d<bd){bd=d;b=l;}}return b;};
  const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();const[x,y]=pos(e);if(y<HUD&&x>W*.55){useStar();return;}const l=laneOfX(x,y);if(l<0)return;ptr.set(e.pointerId,l);try{cv.setPointerCapture(e.pointerId);}catch(_){}press(l);});
  const up=e=>{const l=ptr.get(e.pointerId);if(l===undefined)return;ptr.delete(e.pointerId);if(![...ptr.values()].includes(l))release(l);};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);window.addEventListener('pointerup',up,true);
  const K={a:0,s:1,d:2,f:3,g:4,1:0,2:1,3:2,4:3,5:4};const kd=e=>{if(e.repeat)return;if(e.key===' '){useStar();return;}const l=K[e.key];if(l!==undefined)press(l);};const ku=e=>{const l=K[e.key];if(l!==undefined)release(l);};
  addEventListener('keydown',kd);addEventListener('keyup',ku);
  if(window.__T)window.__T.st={notes,judge:press,release,now,useStar,get star(){return star;}};
  // ---- dibujo ----
  function face(x,y,t){const ok=rock>.5,mid=rock>.25;c.save();c.translate(x,y);const wob=Math.sin(t*Math.PI*2/BEAT)*.05;c.scale(1+wob,1-wob);
    c.fillStyle='#ffd27a';c.strokeStyle='#8a4a1e';c.lineWidth=2;c.beginPath();c.moveTo(-18,12);c.lineTo(-14,-10);c.quadraticCurveTo(0,-15,14,-10);c.lineTo(18,12);c.closePath();c.fill();c.stroke();
    c.fillStyle='#a0521e';c.beginPath();c.moveTo(-14,-10);c.quadraticCurveTo(0,-17,14,-10);c.quadraticCurveTo(8,-4,0,-6);c.quadraticCurveTo(-8,-3,-14,-10);c.fill();
    c.fillStyle='#3d2a3a';c.beginPath();c.arc(-5,1,1.8,0,7);c.arc(5,1,1.8,0,7);c.fill();c.strokeStyle='#3d2a3a';c.lineWidth=1.6;c.beginPath();if(ok)c.arc(0,4,4,.2,Math.PI-.2);else if(mid){c.moveTo(-3,7);c.lineTo(3,7);}else c.arc(0,10,3.5,Math.PI+.3,-.3);c.stroke();c.restore();}
  function gem(x,y,s,col,dark,isStar,ghost){c.globalAlpha=ghost?.3:1;c.fillStyle='#0008';c.beginPath();c.ellipse(x,y+s*.18,s,s*.5,0,0,7);c.fill();
    c.fillStyle=isStar?'#ffffff':'#f4f4f4';c.beginPath();c.ellipse(x,y,s,s*.5,0,0,7);c.fill();
    c.fillStyle=isStar?'#bfe8ff':col;c.beginPath();c.ellipse(x,y-s*.06,s*.82,s*.38,0,0,7);c.fill();c.fillStyle=isStar?'#7fc8ff':dark;c.beginPath();c.ellipse(x,y+s*.02,s*.4,s*.18,0,0,7);c.fill();
    c.fillStyle='#ffffffb0';c.beginPath();c.ellipse(x-s*.32,y-s*.2,s*.22,s*.08,-.2,0,7);c.fill();
    if(isStar){c.fillStyle='#fff';c.font=`900 ${s*.7|0}px sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('★',x,y-s*.04);c.textBaseline='alphabetic';}c.globalAlpha=1;}
  let lastF=performance.now();
  function frame(){const nf=performance.now(),dt=Math.min(.05,(nf-lastF)/1000);lastF=nf;
    if(started&&!ended){if(G.paused&&!pausedAt)pausedAt=clock();if(!G.paused&&pausedAt){songStart+=clock()-pausedAt;pausedAt=0;}}
    const t=now();
    if(started&&!ended&&!pausedAt){while(bi<backing.length&&backing[bi][0]<t+.25){const[bt,k,m,len]=backing[bi++];const at=songStart+bt;if(at<clock()-.05)continue;if(k==='bass')bass(at,m,len);else if(k==='strum')pluck(at,m-12,.2,len,1400);else shaker(at,m);}
      for(const n of notes)if(!n.done&&t-n.t>.15){n.done=-1;combo=0;miss++;msg='Fallo';msgT=.4;sour(clock(),n.m);hurt(.06);if(miss%4===0)G.watch('miss',{n:miss});}
      holding.forEach((hh,l)=>{if(!hh)return;const n=hh.n;if(t>=n.t+n.d){hh.v.stop();holding[l]=null;n.held=1;score+=25*mult();}else{score+=Math.round(60*dt*mult());flames[l]=Math.max(flames[l],.6);if(n.star&&!starOn)star=Math.min(1,star+dt*.04);}});
      if(starOn>0){starOn-=dt;if(starOn<=0)starOn=0;}
      if(t>END+.6&&!ended){ended=true;results();}}
    // fondo
    const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,starOn?'#0d1d4a':'#1d0f30');g.addColorStop(1,'#050208');c.fillStyle=g;c.fillRect(0,0,W,H);
    for(let i=0;i<6;i++){const a=t*.6+i;c.fillStyle=`hsla(${(i*60+t*30)%360},90%,65%,.07)`;c.beginPath();c.moveTo(W/2+Math.sin(a)*W*.3,TOP-30);c.lineTo(W*(i/5)-50,H);c.lineTo(W*(i/5)+50,H);c.fill();}
    // pista (diapasón)
    const L0=W/2-TW/2,R0=W/2+TW/2;const fg=c.createLinearGradient(0,TOP,0,BOT);fg.addColorStop(0,'#2a1a14');fg.addColorStop(1,'#4a2e20');c.fillStyle=fg;
    c.beginPath();c.moveTo(L0,TOP);c.lineTo(R0,TOP);c.lineTo(W/2+BW/2,BOT);c.lineTo(W/2-BW/2,BOT);c.closePath();c.fill();
    if(starOn){c.fillStyle='#3f9bff22';c.fill();}
    c.strokeStyle='#d8c8b8';c.lineWidth=3;c.beginPath();c.moveTo(L0,TOP);c.lineTo(W/2-BW/2,BOT);c.moveTo(R0,TOP);c.lineTo(W/2+BW/2,BOT);c.stroke();
    // trastes que bajan con el pulso
    const ph=((t/BEAT)%1+1)%1;for(let k=0;k<8;k++){const p=(k+1-ph)/8;const y=yOf(1-p);if(y<TOP||y>BOT)continue;const w=wAt(y)*NL;c.strokeStyle=`rgba(220,210,200,${.18+.25*(1-p)})`;c.lineWidth=k%3===((Math.floor(t/BEAT))%3)?2.5:1.2;c.beginPath();c.moveTo(W/2-w/2,y);c.lineTo(W/2+w/2,y);c.stroke();}
    // cuerdas
    for(let l=0;l<NL;l++){c.strokeStyle=down[l]?LC[l]:'#ffffff30';c.lineWidth=down[l]?2:1;c.beginPath();c.moveTo(xAt(l,TOP),TOP);c.lineTo(xAt(l,BOT),BOT);c.stroke();}
    // colas de notas sostenidas
    for(const n of notes){if(!n.hold||n.done===-1&&!n.broke)continue;const end=n.t+n.d;const pH=1-(Math.max(n.t,(n.done===1&&holding[n.l]&&holding[n.l].n===n)?t:n.t)-t)/TRAVEL,pT=1-(end-t)/TRAVEL;if(pT>1.05||pH<-.05)continue;if(n.held)continue;
      const y1=yOf(Math.min(1,pH)),y2=yOf(Math.max(0,pT));if(y1<=y2)continue;const act=holding[n.l]&&holding[n.l].n===n;const col=n.broke||n.done===-1?'#777':LC[n.l];
      c.strokeStyle=col;c.lineWidth=Math.max(3,wAt((y1+y2)/2)*.26);c.lineCap='round';c.beginPath();const steps=12;for(let i=0;i<=steps;i++){const y=y2+(y1-y2)*i/steps;const x=xAt(n.l,y)+(act?Math.sin(t*40+i)*2.2:0);i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();c.lineCap='butt';}
    // notas
    for(const n of notes){if(n.done===1)continue;const p=1-(n.t-t)/TRAVEL;if(p<-.02||p>1.12)continue;const y=yOf(Math.min(1.12,p));if(y>BOT)continue;gem(xAt(n.l,y),y,wAt(y)*.42,LC[n.l],LD[n.l],n.star,n.done===-1);}
    // trastes de golpe
    c.fillStyle='#0007';c.fillRect(W/2-wAt(hitY)*NL/2,hitY-3,wAt(hitY)*NL,6);
    for(let l=0;l<NL;l++){const x=fretX(l),s=wAt(hitY)*.44;c.fillStyle='#111';c.beginPath();c.ellipse(x,hitY+4,s*1.08,s*.62,0,0,7);c.fill();
      c.fillStyle=down[l]?LC[l]:'#2a2a2a';c.strokeStyle=LC[l];c.lineWidth=4;c.beginPath();c.ellipse(x,hitY,s,s*.55,0,0,7);c.fill();c.stroke();
      c.fillStyle=down[l]?'#ffffffaa':'#ffffff22';c.beginPath();c.ellipse(x,hitY-s*.12,s*.5,s*.2,0,0,7);c.fill();
      if(flames[l]>0){const fh=50*flames[l];const fgr=c.createLinearGradient(0,hitY-fh,0,hitY);fgr.addColorStop(0,'#fff0');fgr.addColorStop(.5,LC[l]+'cc');fgr.addColorStop(1,'#fff');c.fillStyle=fgr;c.beginPath();c.moveTo(x-s*.7,hitY);c.quadraticCurveTo(x-s*.2,hitY-fh*.6,x,hitY-fh);c.quadraticCurveTo(x+s*.2,hitY-fh*.6,x+s*.7,hitY);c.fill();flames[l]=Math.max(0,flames[l]-dt*3.5);}
      flash[l]=Math.max(0,flash[l]-dt*4);}
    for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.l-=dt;q.vy+=520*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;c.fillStyle=q.c;c.globalAlpha=Math.max(0,q.l*2);c.beginPath();c.arc(q.x,q.y,2.6,0,7);c.fill();c.globalAlpha=1;if(q.l<=0)parts.splice(i,1);}
    // franja inferior: zona para tocar
    c.fillStyle='#ffffff10';c.fillRect(0,BOT,W,H-BOT);c.fillStyle='#ffffff55';c.font='800 10px Nunito,sans-serif';c.textAlign='center';c.fillText('Toca y mantén el traste de cada nota',W/2,H-10);
    // HUD
    c.fillStyle='#000a';c.fillRect(0,0,W,HUD);c.strokeStyle='#ffffff22';c.beginPath();c.moveTo(0,HUD);c.lineTo(W,HUD);c.stroke();
    face(24,34,t);
    // medidor del público (rojo-amarillo-verde)
    const mx=88,my=46,mr=26;[['#ff4d5e',Math.PI,Math.PI*1.33],['#ffd23f',Math.PI*1.33,Math.PI*1.66],['#3fd16b',Math.PI*1.66,Math.PI*2]].forEach(([col,a0,a1])=>{c.strokeStyle=col;c.lineWidth=7;c.beginPath();c.arc(mx,my,mr,a0,a1);c.stroke();});
    const na=Math.PI+Math.PI*rock;c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(mx,my);c.lineTo(mx+Math.cos(na)*(mr-3),my+Math.sin(na)*(mr-3));c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(mx,my,3,0,7);c.fill();
    c.fillStyle='#ffffffaa';c.font='800 9px Nunito,sans-serif';c.textAlign='center';c.fillText('PÚBLICO',mx,my+12);
    // puntaje, multiplicador, racha y poder estelar
    c.textAlign='right';c.fillStyle='#fff';c.font='900 19px Nunito,sans-serif';c.fillText(String(score).padStart(7,'0'),W-12,22);
    const mu=mult();c.fillStyle=starOn?'#7fc8ff':mu>=4?'#ff4d5e':mu===3?'#ff9a2e':mu===2?'#ffd23f':'#fff';c.font='900 14px Nunito,sans-serif';c.fillText('×'+mu,W-12,40);
    c.fillStyle='#ffffffaa';c.font='800 11px Nunito,sans-serif';c.textAlign='left';c.fillText(`Racha ${combo}`,W-140,40);
    const sx=W-140,sy=49,sw=128,ready=star>=.5&&!starOn;c.fillStyle='#ffffff22';c.fillRect(sx+14,sy,sw-14,8);c.fillStyle=starOn?'#7fc8ff':'#bfe8ff';c.fillRect(sx+14,sy,(sw-14)*(starOn?starOn/8:star),8);
    c.strokeStyle=ready?'#fff':'#ffffff44';c.lineWidth=1.5;c.strokeRect(sx+14,sy,sw-14,8);c.fillStyle=ready?(Math.floor(t*4)%2?'#fff':'#7fc8ff'):'#ffffff77';c.font='900 12px sans-serif';c.fillText('★',sx,sy+9);
    if(ready){c.fillStyle='#fff';c.font='900 9px Nunito,sans-serif';c.textAlign='center';c.fillText('¡TOCA AQUÍ!',sx+14+(sw-14)/2,sy+7.5);}
    if(msgT>0){c.textAlign='center';c.font='900 22px Nunito,sans-serif';c.lineWidth=4;c.strokeStyle='#000a';const col=/Fallo|Desafinado|Soltaste/.test(msg)?'#ff6b8a':msg.includes('ESTELAR')?'#7fc8ff':'#ffe08a';c.strokeText(msg,W/2,TOP+40);c.fillStyle=col;c.fillText(msg,W/2,TOP+40);msgT-=dt;}
    if(started&&!ended)cx.say(`Notas ${hits}/${total} · ${Math.round(hits/total*100)}% · Meta ${Math.round(need*100)}%`);
    raf=requestAnimationFrame(frame);}
  function results(){holding.forEach((hh,l)=>{if(hh){hh.v.stop();holding[l]=null;}});const ratio=hits/total,pct=Math.round(ratio*100),stars=ratio>=.97?5:ratio>=.9?4:ratio>=.8?3:ratio>=.65?2:1;
    const ok=ratio>=need;const box=h('div',{class:'gh-res'},h('small',{},ok?'¡Canción completada!':'Canción incompleta'),h('h3',{},'El vals del potrillo'),h('div',{class:'gh-stars'},...[0,1,2,3,4].map(i=>h('span',{class:i<stars?'on':'',style:`animation-delay:${.2+i*.18}s`},'★'))),
      h('div',{class:'gh-row'},h('div',{},h('b',{},pct+'%'),h('small',{},'Notas')),h('div',{},h('b',{},String(score)),h('small',{},'Puntos')),h('div',{},h('b',{},String(best)),h('small',{},'Mejor racha'))));
    const btn=h('button',{class:'btn primary'},ok?'¡Recoger el flan!':'Ver resultado');btn.onclick=()=>{box.remove();if(ok)cx.win();else cx.lose(`Acertaste ${pct}%`,`Necesitas ${Math.round(need*100)}%. Tu mejor racha fue de ${best}. En las notas largas, mantén el dedo hasta que termine la cola.`);};box.append(btn);wrap.append(box);if(ok)G.sfx.ok();}
  const wrap=h('div',{class:'board nopad gh'},cv);
  const go=()=>{G.audio();try{G.music&&G.music.stop&&G.music.stop(400);}catch(e){}started=true;songStart=clock()+LEAD;};
  const start=h('div',{class:'veil'},h('h3',{},'El vals del flan crujiente'),h('p',{},`Cinco trastes de colores. Toca cada nota cuando llegue a su círculo. Las notas con cola se sostienen: mantén el dedo hasta que termine. Las notas con estrella llenan el poder estelar: cuando esté a la mitad, toca la barra de arriba a la derecha y tus puntos se duplican. Si el público llega a rojo, pierdes. Necesitas ${Math.round(need*100)}%.`),
    h('button',{class:'btn primary',onclick:()=>{start.remove();G.dialog([{who:'Chef Galleta',t:'¡Pokiesota! El flan solo se pone crujiente si le tocan su canción favorita mientras se hornea. Y la banda de la cocina se quedó sin guitarrista.'},{who:'Chef Galleta',t:'Los trastes van del verde al naranja, de la nota más grave a la más aguda. Las notas largas no se tocan: se sostienen.'},'Tú tocas, yo bailo. Si desafinas, el público abuchea. Sin presión.'],{mood:'cheer',done:go});}},'¡A tocar!'));
  wrap.append(start);cx.host.append(wrap);cx.on(()=>{cancelAnimationFrame(raf);removeEventListener('keydown',kd);removeEventListener('keyup',ku);window.removeEventListener('pointerup',up,true);holding.forEach(hh=>hh&&hh.v.stop(true));try{out&&out.disconnect();}catch(e){}});
  frame();
};

/* ===== 13. MASTERMIND (máscara) ===== */
G.games.mastermind=cx=>{
  const {slots=4,tries=9}=cx.opts,COL=['#e63946','#f4a261','#2a9d8f','#457b9d','#9b5de5','#f15bb5'],SYM=['▲','■','◆','★','♥','●'];
  const secret=Array.from({length:slots},()=>rnd(6));let cur=Array(slots).fill(-1),rows=[],over=false;
  const log=h('div',{class:'mm-log'}),curRow=h('div',{class:'mm-row cur'}),pal=h('div',{class:'mm-pal'});
  const peg=(v,cls='')=>h('span',{class:'mp '+cls,style:v>=0?`--c:${COL[v]}`:''},v>=0?SYM[v]:'');
  function drawCur(){curRow.innerHTML='';cur.forEach((v,i)=>{const b=h('button',{class:'mp slot','aria-label':'Casilla '+(i+1),style:v>=0?`--c:${COL[v]}`:''},v>=0?SYM[v]:'');b.addEventListener('click',()=>{cur[i]=-1;drawCur();});curRow.append(b);});
    const ok=h('button',{class:'btn primary sm',disabled:cur.includes(-1)},'Probar');ok.addEventListener('click',submit);curRow.append(ok);
    cx.say(`Intentos que te quedan: ${tries-rows.length}`);}
  COL.forEach((c,v)=>{const b=h('button',{class:'mp pal','aria-label':'Color '+SYM[v],style:`--c:${c}`},SYM[v]);b.addEventListener('click',()=>{const i=cur.indexOf(-1);if(i<0)return;cur[i]=v;G.sfx.tap();drawCur();});pal.append(b);});
  function submit(){
    if(over||cur.includes(-1))return;
    let black=0;const sc=[],gc=[];cur.forEach((v,i)=>{if(v===secret[i])black++;else{sc.push(secret[i]);gc.push(v);}});
    let white=0;gc.forEach(v=>{const k=sc.indexOf(v);if(k>=0){white++;sc.splice(k,1);}});
    const fb=h('div',{class:'fb'});for(let i=0;i<black;i++)fb.append(h('i',{class:'k'}));for(let i=0;i<white;i++)fb.append(h('i',{class:'w'}));
    const row=h('div',{class:'mm-row'},...cur.map(v=>peg(v)),fb);log.append(row);log.scrollTop=1e5;rows.push(cur.slice());
    if(black===slots){over=true;G.sfx.ok();setTimeout(cx.win,700);return;}
    G.sfx.tap();cur=Array(slots).fill(-1);
    if(rows.length>=tries){over=true;cx.lose('Se acabaron los intentos','El código era: '+secret.map(v=>SYM[v]).join(' ')+'. Pista: usa los círculos blancos para reubicar.');return;}
    drawCur();}
  cx.host.append(h('div',{class:'board mm'},log,curRow,pal),h('p',{class:'tip'},'Negro: color y lugar correctos. Blanco: color correcto en otro lugar. Los colores pueden repetirse.'));drawCur();
};

/* ===== 14. BUSCAMINAS (semillas de sandía) ===== */
G.games.minesweeper=cx=>{
  const {cols=8,rows=10,mines=12}=cx.opts,sz=G.fit(cols,rows,400,46);
  let shields=cx.opts.shields||0,mine=null,open=Array.from({length:rows},()=>Array(cols).fill(0)),flag=Array.from({length:rows},()=>Array(cols).fill(0)),over=false,flagMode=false,cnt;
  const board=h('div',{class:'board ms',style:`--c:${cols};--s:${sz}px`}),els=[];
  const nbs=(r,c)=>{const o=[];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const y=r+a,x=c+b;if(y>=0&&x>=0&&y<rows&&x<cols)o.push([y,x]);}return o;};
  function seed(r0,c0){mine=Array.from({length:rows},()=>Array(cols).fill(0));const ban=new Set([r0+','+c0,...nbs(r0,c0).map(p=>p.join())]);
    let n=0;while(n<mines){const r=rnd(rows),c=rnd(cols);if(mine[r][c]||ban.has(r+','+c))continue;mine[r][c]=1;n++;}
    cnt=mine.map((row,r)=>row.map((_,c)=>nbs(r,c).filter(([y,x])=>mine[y][x]).length));}
  function reveal(r,c){if(open[r][c]||flag[r][c])return;open[r][c]=1;if(mine[r][c])return;if(cnt[r][c]===0)nbs(r,c).forEach(([y,x])=>reveal(y,x));}
  function act(r,c){if(over)return;
    if(flagMode&&!open[r][c]){flag[r][c]^=1;G.sfx.tap();if(flag[r][c])G.watch('flag');draw();return;}
    if(!mine)seed(r,c);
    if(open[r][c]){const f=nbs(r,c).filter(([y,x])=>flag[y][x]).length;if(f===cnt[r][c])nbs(r,c).forEach(([y,x])=>{if(!flag[y][x])reveal(y,x);});}
    else{if(flag[r][c])return;const before=open.flat().filter(Boolean).length;reveal(r,c);if(open.flat().filter(Boolean).length-before>=10)G.watch('big');}
    G.sfx.pop();draw();
    let boom=false;for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(open[y][x]&&mine[y][x])boom=true;
    if(boom&&shields>0){shields--;for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(open[y][x]&&mine[y][x]){open[y][x]=0;flag[y][x]=1;}G.sfx.bad();G.watch('shield');cx.toast('¡El escudo te salvó! Ahí había una semilla');draw();return;}
    if(boom){over=true;G.sfx.bad();draw();setTimeout(()=>cx.lose('Pisaste una semilla','Los números dicen cuántas semillas hay alrededor. Marca las seguras con bandera.'),700);return;}
    let safe=0;for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(open[y][x]&&!mine[y][x])safe++;
    if(safe===rows*cols-mines){over=true;G.sfx.ok();setTimeout(cx.win,600);}}
  for(let r=0;r<rows;r++){els[r]=[];for(let c=0;c<cols;c++){const b=h('button',{class:'mc','aria-label':'Casilla'});b.addEventListener('contextmenu',e=>e.preventDefault());
    let timer=null,long=false;
    b.addEventListener('pointerdown',()=>{long=false;timer=setTimeout(()=>{long=true;if(!open[r][c]&&!over){flag[r][c]^=1;G.sfx.tap();G.sfx.vib(18);draw();}},420);});
    const clr=()=>clearTimeout(timer);b.addEventListener('pointerleave',clr);b.addEventListener('pointercancel',clr);
    b.addEventListener('pointerup',clr);
    b.addEventListener('click',()=>{if(long){long=false;return;}act(r,c);});
    els[r][c]=b;board.append(b);}}
  function draw(){let fl=0;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const b=els[r][c];b.className='mc';b.textContent='';
    if(flag[r][c]){fl++;}
    if(open[r][c]){b.classList.add('open');if(mine&&mine[r][c])b.classList.add('seed');else if(cnt[r][c]){b.textContent=cnt[r][c];b.classList.add('n'+cnt[r][c]);}}
    else if(flag[r][c])b.classList.add('flag');
    else if(over&&mine&&mine[r][c])b.classList.add('open','seed');}
    cx.say(`Semillas: ${mines-fl} · ${flagMode?'Modo bandera':'Modo cavar'}`);}
  const tg=h('button',{class:'btn sm',onclick:()=>{flagMode=!flagMode;tg.classList.toggle('on',flagMode);tg.textContent=flagMode?'Poniendo banderas':'Cavando';draw();}},'Cavando');
  cx.host.append(board,h('div',{class:'row'},tg),h('p',{class:'tip'},'Mantén pulsada una casilla para poner bandera. Toca un número para abrir sus vecinas.'));draw();
};

/* ===== 15. NONOGRAMA (toalla) ===== */
G.games.nonogram=cx=>{
  const SOL=['10111101','11100111','10011001','11011011','11100111','10111101','10100101','01111110'].map(r=>[...r].map(Number));
  const N=SOL.length,cl=l=>{const o=[];let n=0;for(const v of l){if(v)n++;else if(n){o.push(n);n=0;}}if(n)o.push(n);return o.length?o:[0];};
  const rc=SOL.map(cl),cc=Array.from({length:N},(_,c)=>cl(SOL.map(r=>r[c])));
  const st=Array.from({length:N},()=>Array(N).fill(0));let mode=1,paint=null,over=false;
  const sz=G.fit(N+2,N+3,380,40);
  const grid=h('div',{class:'board ng',style:`--n:${N};--s:${sz}px`});grid.append(h('i'));
  const ccE=cc.map(a=>h('div',{class:'cc'},...a.map(x=>h('b',{},x))));grid.append(...ccE);
  const cells=[],rcE=[];
  for(let r=0;r<N;r++){const re=h('div',{class:'rcl'},...rc[r].map(x=>h('b',{},x)));rcE.push(re);grid.append(re);cells[r]=[];
    for(let c=0;c<N;c++){const b=h('div',{class:'ncell','data-r':r,'data-c':c});cells[r][c]=b;grid.append(b);}}
  function apply(r,c,v){if(st[r][c]===v)return;st[r][c]=v;}
  function at(e){const el=document.elementFromPoint(e.clientX,e.clientY);return el&&el.classList.contains('ncell')?[+el.dataset.r,+el.dataset.c]:null;}
  grid.style.touchAction='none';
  grid.addEventListener('pointerdown',e=>{if(over)return;const p=at(e);if(!p)return;const[r,c]=p;paint=st[r][c]===mode?0:mode;apply(r,c,paint);G.sfx.tap();draw();});
  grid.addEventListener('pointermove',e=>{if(paint===null||over)return;const p=at(e);if(!p)return;const[r,c]=p;if(st[r][c]!==paint&&(st[r][c]===0||paint===0)){apply(r,c,paint);draw();}});
  const stop=()=>{paint=null;};addEventListener('pointerup',stop);cx.on(()=>removeEventListener('pointerup',stop));
  function draw(){let ok=true;
    for(let r=0;r<N;r++){const good=cl(st[r].map(v=>v===1?1:0)).join()===rc[r].join();if(good&&!rcE[r].classList.contains('good'))G.watch('row');rcE[r].classList.toggle('good',good);if(!good)ok=false;
      for(let c=0;c<N;c++){const b=cells[r][c];b.className='ncell'+(st[r][c]===1?' f':st[r][c]===2?' x':'');}}
    for(let c=0;c<N;c++){const good=cl(st.map(row=>row[c]===1?1:0)).join()===cc[c].join();ccE[c].classList.toggle('good',good);if(!good)ok=false;}
    cx.say(ok?'¡Cuadra!':'Los números en verde ya están completos.');
    if(ok&&!over){over=true;G.sfx.ok();setTimeout(cx.win,700);}}
  const tg=h('button',{class:'btn sm',onclick:()=>{mode=mode===1?2:1;tg.textContent=mode===1?'Pintando':'Marcando con X';tg.classList.toggle('on',mode===2);}},'Pintando');
  cx.host.append(grid,h('div',{class:'row'},tg),h('p',{class:'tip'},'Cada número es una racha de cuadros seguidos. Arrastra para pintar varios.'));draw();
};

/* ===== 16. 2048 (lingote de oro) ===== */
G.games.g2048=cx=>{
  const N=4,goal=cx.opts.goal||512;let mvc=0,tiles=[],uid=0,score=0,undos=3,stack=[],over=false;
  const board=h('div',{class:'board t48'});const field=h('div',{class:'field'});board.append(field);
  for(let i=0;i<16;i++)field.append(h('b',{class:'bg'}));
  const at=(r,c)=>tiles.find(t=>!t.dead&&t.r===r&&t.c===c);
  function mkEl(t){t.el=h('div',{class:'t2'},h('i',{}));field.append(t.el);paint(t);}
  function paint(t){t.el.firstChild.textContent=t.v;t.el.dataset.v=t.v>=2048?2048:t.v;t.el.style.left=t.c*25+'%';t.el.style.top=t.r*25+'%';}
  function spawn(){const free=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!at(r,c))free.push([r,c]);if(!free.length)return;
    const[r,c]=free[rnd(free.length)];const t={id:uid++,v:Math.random()<.9?2:4,r,c};tiles.push(t);mkEl(t);t.el.classList.add('new');}
  const snap=()=>tiles.filter(t=>!t.dead).map(t=>[t.v,t.r,t.c]);
  function restore(s){tiles.forEach(t=>t.el.remove());tiles=s.map(([v,r,c])=>{const t={id:uid++,v,r,c};mkEl(t);return t;});}
  function status(){cx.say(`Meta: lingote de ${goal} · Máximo: ${Math.max(...tiles.filter(t=>!t.dead).map(t=>t.v))} · Deshacer: ${undos}`);}
  function can(){for(let r=0;r<N;r++)for(let c=0;c<N;c++){const t=at(r,c);if(!t)return true;for(const d of[[0,1],[1,0]]){const o=at(r+d[0],c+d[1]);if(o&&o.v===t.v)return true;}}return false;}
  function move(dir){
    if(over)return;const[dr,dc]=DIR[dir],o=[0,1,2,3],rs=dr===1?o.slice().reverse():o,cs=dc===1?o.slice().reverse():o;
    const before=snap();let moved=false;const merged=new Set();
    for(const r of rs)for(const c of cs){const t=at(r,c);if(!t)continue;let nr=r,nc=c;
      for(;;){const tr=nr+dr,tc=nc+dc;if(tr<0||tc<0||tr>=N||tc>=N)break;const q=at(tr,tc);
        if(!q){nr=tr;nc=tc;continue;}
        if(q.v===t.v&&!merged.has(q.id)){t.dead=true;t.r=tr;t.c=tc;q.v*=2;merged.add(q.id);moved=true;t.el.style.left=tc*25+'%';t.el.style.top=tr*25+'%';setTimeout(()=>t.el.remove(),130);setTimeout(()=>{paint(q);if(q.v===64||q.v===128||q.v===256)G.watch('m'+q.v);q.el.classList.remove('bump');void q.el.offsetWidth;q.el.classList.add('bump');},120);}
        break;}
      if(!t.dead&&(nr!==r||nc!==c)){t.r=nr;t.c=nc;moved=true;paint(t);}}
    if(!moved)return;
    stack.push(before);if(stack.length>6)stack.shift();G.sfx.tap();mvc=(mvc||0)+1;if(mvc%20===0){setTimeout(()=>{if(!over){spawn();G.watch('mischief');cx.toast('¡El duende dejó un lingote extra!');status();}},260);}
    tiles=tiles.filter(t=>!t.dead);setTimeout(()=>{spawn();status();
      if(Math.max(...tiles.map(t=>t.v))>=goal/2)G.prank(window.PRANKS.g2048,()=>{spawn();spawn();});
      if(tiles.some(t=>t.v>=goal)){over=true;G.sfx.ok();setTimeout(cx.win,600);}
      else if(!can()){over=true;cx.lose('Sin movimientos','Mantén tu lingote mayor en una esquina y fusiona en cadena.');}},140);}
  spawn();spawn();status();
  cx.host.append(board,h('div',{class:'row'},h('button',{class:'btn sm',onclick:()=>{if(over||!undos||!stack.length)return;undos--;restore(stack.pop());status();G.watch('undo');}},'Deshacer')),h('p',{class:'tip'},'Desliza para mover. Dos lingotes iguales se fusionan.'));
  cx.on(G.bindSwipe(board,move,20));cx.on(G.bindKeys(move));
};
})();
