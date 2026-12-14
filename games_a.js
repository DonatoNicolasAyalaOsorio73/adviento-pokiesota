/* Retos 1 a 8: memoria, deslizante, laberinto a oscuras, dados 3D, Rush Hour, luces, Chomp, Sokoban */
(function(){
'use strict';
const {h,svg,shuffle,rnd,clamp,DIR}=G;
G.fit=(cols,rows,reserve,max=44,pad=false)=>{const st=document.getElementById('stage');const extra=Math.max(0,reserve-330);
  // con flechas debajo: se descuenta su alto real (una fila en pantallas bajas, cruz en las altas)
  const short=matchMedia('(max-height:720px)').matches;const padH=pad===2?(short?110:124):pad?(short?62:124):0;
  const hAv=pad?G.avail().h-padH-24:st&&st.clientHeight>120?st.clientHeight-extra-30:innerHeight-reserve;const wAv=(st&&st.clientWidth?st.clientWidth:innerWidth)-34;
  return Math.max(14,Math.floor(Math.min(wAv/cols,hAv/rows,max)));};

/* ===== 1. MEMORIA ===== */
G.games.memory=cx=>{
  const {cols=4,rows=5,errors=10}=cx.opts,pairs=cols*rows/2;
  const deck=shuffle([...Array(pairs).keys(),...Array(pairs).keys()]);
  let first=null,lock=false,matched=0,left=errors;
  const grid=h('div',{class:'board mem',style:`--c:${cols};--r:${rows}`});
  const upd=()=>cx.say(`Errores que te quedan: ${left}`);
  deck.forEach(f=>{
    const pic=h('div',{class:'face pic'});pic.innerHTML=G.catFace(f);
    const card=h('button',{class:'card','aria-label':'Carta boca abajo'},h('div',{class:'in'},h('div',{class:'face cover'}),pic));
    card.dataset.f=f;
    card.addEventListener('click',()=>{
      if(lock||card.classList.contains('up'))return;
      G.sfx.tap();card.classList.add('up');
      if(first===null){first=card;return;}
      const a=first,b=card;first=null;lock=true;
      if(a.dataset.f===b.dataset.f){
        setTimeout(()=>{a.classList.add('ok');b.classList.add('ok');G.sfx.ok();lock=false;matched++;if(matched===pairs)cx.win();},380);
      }else{
        left--;upd();
        setTimeout(()=>{G.sfx.bad();a.classList.remove('up');b.classList.remove('up');lock=false;
          if(left<0)cx.lose('Se acabaron los errores','Memoriza mejor las posiciones y vuelve a intentarlo.');},800);
      }
    });
    grid.append(card);
  });
  upd();cx.host.append(grid);
};

/* ===== 2. ROMPECABEZAS DESLIZANTE (hámster) ===== */
function drawHamster(c){
  const g=c.createLinearGradient(0,0,0,360);g.addColorStop(0,'#ffe3ec');g.addColorStop(1,'#cfe6ff');
  c.fillStyle=g;c.fillRect(0,0,360,360);
  for(let i=0;i<14;i++){c.save();c.translate((i*97)%340+10,(i*61)%330+14);c.rotate(i);c.fillStyle='#c9a46a';c.beginPath();c.ellipse(0,0,7,3.4,0,0,7);c.fill();c.restore();}
  const el=(x,y,rx,ry,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();};
  el(92,88,36,36,'#e8964f');el(268,88,36,36,'#e8964f');el(92,92,22,22,'#ffb8c6');el(268,92,22,22,'#ffb8c6');
  el(180,205,150,140,'#f2b36b');
  c.save();c.beginPath();c.ellipse(180,205,150,140,0,0,7);c.clip();el(180,300,160,110,'#fff0dc');c.restore();
  el(180,236,92,66,'#fff0dc');
  el(78,238,38,34,'#ffb3c1');el(282,238,38,34,'#ffb3c1');
  el(128,184,15,17,'#2b2438');el(232,184,15,17,'#2b2438');el(123,178,5,5,'#fff');el(227,178,5,5,'#fff');
  el(180,218,13,9,'#ff7a93');
  c.strokeStyle='#2b2438';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(180,226);c.lineTo(180,238);c.moveTo(180,238);c.quadraticCurveTo(166,254,152,244);c.moveTo(180,238);c.quadraticCurveTo(194,254,208,244);c.stroke();
  c.lineWidth=2;c.strokeStyle='#7a5a3a88';[[-1,0],[-1,1],[1,0],[1,1]].forEach(([s,k])=>{c.beginPath();c.moveTo(180+s*50,228+k*14);c.lineTo(180+s*118,214+k*30);c.stroke();});
  c.save();c.translate(180,318);c.rotate(-.3);el(0,0,26,13,'#d9b56e');c.strokeStyle='#8a6a2e';c.lineWidth=2;c.beginPath();c.moveTo(-18,0);c.lineTo(18,0);c.moveTo(-12,-6);c.lineTo(12,-6);c.stroke();c.restore();
}
G.games.sliding=cx=>{
  const n=cx.opts.n||4,B=n*n-1;
  const cv=document.createElement('canvas');cv.width=cv.height=360;drawHamster(cv.getContext('2d'));
  const url=cv.toDataURL();
  let grid=[...Array(n*n).keys()],moves=0,done=false;
  const sh=()=>{let bi=B,prev=-1;for(let k=0;k<220;k++){const r=bi/n|0,c=bi%n,opts=[];
      if(r>0)opts.push(bi-n);if(r<n-1)opts.push(bi+n);if(c>0)opts.push(bi-1);if(c<n-1)opts.push(bi+1);
      const cand=opts.filter(o=>o!==prev),t=cand[rnd(cand.length)];grid[bi]=grid[t];grid[t]=B;prev=bi;bi=t;}};
  do{grid=[...Array(n*n).keys()];sh();}while(grid.every((v,i)=>v===i));
  const board=h('div',{class:'board slide',style:`--n:${n}`}),field=h('div',{class:'field'});board.append(field);
  const tiles=[];
  for(let v=0;v<B;v++){
    const t=h('button',{class:'tile','aria-label':'Ficha '+(v+1),style:`background-image:url(${url});background-size:${n*100}% ${n*100}%;background-position:${(v%n)/(n-1)*100}% ${(v/n|0)/(n-1)*100}%`},h('i',{},v+1));
    t.addEventListener('click',()=>{if(done)return;const idx=grid.indexOf(v);shift(idx);});
    tiles[v]=t;field.append(t);
  }
  function shift(idx){
    const bi=grid.indexOf(B),r=idx/n|0,c=idx%n,br=bi/n|0,bc=bi%n;
    if(r!==br&&c!==bc)return;
    const step=r===br?(c<bc?1:-1):(r<br?n:-n);let cur=bi;
    while(cur!==idx){const nx=cur-step;grid[cur]=grid[nx];cur=nx;}
    grid[idx]=B;moves++;G.sfx.tap();render();
    if(grid.every((v,i)=>v===i)){done=true;field.classList.add('solved');setTimeout(cx.win,900);}
  }
  function render(){grid.forEach((v,i)=>{if(v===B)return;tiles[v].style.transform=`translate(${(i%n)*100}%,${(i/n|0)*100}%)`;});cx.say(`Movimientos: ${moves}`);}
  cx.host.append(board);
  const prev=h('img',{class:'peek',src:url,alt:'Imagen de referencia'});
  cx.host.append(h('div',{class:'row'},h('button',{class:'btn sm ghost',onpointerdown:()=>prev.classList.add('show'),onpointerup:()=>prev.classList.remove('show'),onpointerleave:()=>prev.classList.remove('show')},'Mantén para ver la imagen')),prev);
  render();
};

/* ===== 3. LABERINTO A OSCURAS (gato negro) ===== */
G.games.darkmaze_old=cx=>{
  const cols=cx.opts.cols||11,rows=cx.opts.rows||14,cell=G.fit(cols,rows,400,38),W=cols*cell,H=rows*cell;
  const wall=Array.from({length:rows},()=>Array.from({length:cols},()=>({U:1,R:1,D:1,L:1})));
  const seen=Array.from({length:rows},()=>Array(cols).fill(false));
  const opp={U:'D',D:'U',L:'R',R:'L'};
  (function carve(){const st=[[0,0]];seen[0][0]=true;
    while(st.length){const[r,c]=st[st.length-1];
      const nb=shuffle(Object.keys(DIR)).filter(d=>{const nr=r+DIR[d][0],nc=c+DIR[d][1];return nr>=0&&nc>=0&&nr<rows&&nc<cols&&!seen[nr][nc];});
      if(!nb.length){st.pop();continue;}
      const d=nb[0],nr=r+DIR[d][0],nc=c+DIR[d][1];wall[r][c][d]=0;wall[nr][nc][opp[d]]=0;seen[nr][nc]=true;st.push([nr,nc]);}})();
  // celda más lejana para el gato
  const dist=Array.from({length:rows},()=>Array(cols).fill(-1));dist[0][0]=0;let q=[[0,0]],far=[0,0];
  while(q.length){const nq=[];for(const[r,c]of q){far=[r,c];for(const d in DIR){if(wall[r][c][d])continue;const nr=r+DIR[d][0],nc=c+DIR[d][1];if(dist[nr][nc]<0){dist[nr][nc]=dist[r][c]+1;nq.push([nr,nc]);}}}q=nq;}
  const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c;};
  const mz=mk(),tmp=mk(),mask=mk(),main=mk();main.className='dark';
  const mc=mz.getContext('2d'),tc=tmp.getContext('2d'),kc=mask.getContext('2d'),c=main.getContext('2d');
  mc.fillStyle='#2b3c6b';mc.fillRect(0,0,W,H);mc.strokeStyle='#a9d6ff';mc.lineWidth=Math.max(2,cell/9);mc.lineCap='round';mc.beginPath();
  for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const w=wall[r][k],x=k*cell,y=r*cell;
    if(w.U){mc.moveTo(x,y);mc.lineTo(x+cell,y);}if(w.L){mc.moveTo(x,y);mc.lineTo(x,y+cell);}
    if(r===rows-1&&w.D){mc.moveTo(x,y+cell);mc.lineTo(x+cell,y+cell);}if(k===cols-1&&w.R){mc.moveTo(x+cell,y);mc.lineTo(x+cell,y+cell);}
    if(w.D&&r<rows-1){mc.moveTo(x,y+cell);mc.lineTo(x+cell,y+cell);}if(w.R&&k<cols-1){mc.moveTo(x+cell,y);mc.lineTo(x+cell,y+cell);}}
  mc.stroke();
  let p=[0,0],px=cell/2,py=cell/2,steps=0,raf=0,alive=true;const R=cell*2.3;
  const cat=[far[0]*cell+cell/2,far[1]*cell+cell/2]; // [y,x]
  function step(d){if(!alive)return;const[r,k]=p;if(wall[r][k][d])return;p=[r+DIR[d][0],k+DIR[d][1]];steps++;cx.say(`Pasos: ${steps} · Encuentra al gato negro`);G.sfx.tap();
    if(p[0]===far[0]&&p[1]===far[1]){alive=false;setTimeout(cx.win,700);}}
  function light(ctx2,x,y,r,a){const g=ctx2.createRadialGradient(x,y,r*.15,x,y,r);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(1,'rgba(255,255,255,0)');ctx2.fillStyle=g;ctx2.fillRect(0,0,W,H);}
  function frame(){
    px+=((p[1]*cell+cell/2)-px)*.28;py+=((p[0]*cell+cell/2)-py)*.28;
    kc.globalCompositeOperation='source-over';light(kc,px,py,R*1.05,1);
    c.fillStyle='#0a1128';c.fillRect(0,0,W,H);
    tc.globalCompositeOperation='source-over';tc.clearRect(0,0,W,H);tc.drawImage(mz,0,0);tc.globalCompositeOperation='destination-in';tc.drawImage(mask,0,0);
    c.globalAlpha=.42;c.drawImage(tmp,0,0);c.globalAlpha=1;
    tc.globalCompositeOperation='source-over';tc.clearRect(0,0,W,H);tc.drawImage(mz,0,0);tc.globalCompositeOperation='destination-in';light(tc,px,py,R,1);
    c.drawImage(tmp,0,0);
    const dd=Math.hypot(cat[1]-px,cat[0]-py);
    if(dd<R*.95){c.globalAlpha=clamp(1.2-dd/R,0,1);const cs=cell*.34;c.fillStyle='#05060c';c.beginPath();c.ellipse(cat[1],cat[0]+cs*.3,cs,cs*.85,0,0,7);c.fill();
      c.beginPath();c.moveTo(cat[1]-cs*.9,cat[0]-cs*.2);c.lineTo(cat[1]-cs*.6,cat[0]-cs*1.15);c.lineTo(cat[1]-cs*.1,cat[0]-cs*.45);c.moveTo(cat[1]+cs*.9,cat[0]-cs*.2);c.lineTo(cat[1]+cs*.6,cat[0]-cs*1.15);c.lineTo(cat[1]+cs*.1,cat[0]-cs*.45);c.fill();
      c.fillStyle='#ffd84a';c.beginPath();c.ellipse(cat[1]-cs*.38,cat[0]-cs*.05,cs*.2,cs*.28,0,0,7);c.ellipse(cat[1]+cs*.38,cat[0]-cs*.05,cs*.2,cs*.28,0,0,7);c.fill();c.globalAlpha=1;}
    c.fillStyle='#ffe9a3';c.shadowColor='#ffd166';c.shadowBlur=14;c.beginPath();c.arc(px,py,cell*.2,0,7);c.fill();c.shadowBlur=0;
    if(alive||true)raf=requestAnimationFrame(frame);
  }
  const wrap=h('div',{class:'board nopad'});wrap.append(main);cx.host.append(wrap);
  const pad=G.dpad(step);cx.host.append(pad);
  cx.on(G.bindSwipe(main,step,18));cx.on(G.bindKeys(step));cx.on(()=>{cancelAnimationFrame(raf);pad._stop();});
  cx.say('Pasos: 0 · Encuentra al gato negro');frame();
};

/* ===== 4. DADOS EN 3D ===== */
G.games.dice=cx=>{
  const GOALS=[
    {t:'Un trío: 3 dados iguales',f:c=>Math.max(...c.cnt)>=3},
    {t:'Escalera de 4: cuatro números seguidos',f:c=>[1,2,3].some(s=>[0,1,2,3].every(k=>c.cnt[s+k-1]>0))},
    {t:'Dos pares: dos números repetidos',f:c=>c.cnt.filter(x=>x>=2).length>=2||Math.max(...c.cnt)>=4},
    {t:'Full house: un trío y un par',f:c=>c.cnt.includes(3)&&c.cnt.includes(2)},
    {t:'Póker: 4 dados iguales',f:c=>Math.max(...c.cnt)>=4}];
  const POS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
  const ORI={1:[0,0],2:[-90,0],3:[0,-90],4:[0,90],5:[90,0],6:[0,180]};
  const FACE={front:1,back:6,right:3,left:4,top:2,bottom:5};
  const LV=cx.opts.lives||3;let round=0,lives=LV,rolls=3,vals=[1,2,3,4,5],held=[0,0,0,0,0],busy=false,rolled=false,ang=[0,1,2,3,4].map(()=>[0,0]);
  const goalEl=h('p',{class:'goal'}),area=h('div',{class:'dice'}),rollBtn=h('button',{class:'btn primary'},'Lanzar');
  const dice=[0,1,2,3,4].map(i=>{
    const cube=h('div',{class:'cube'});
    for(const k in FACE){const f=h('div',{class:'face '+k});for(let j=0;j<9;j++)f.append(h('i',{class:POS[FACE[k]].includes(j)?'p':''}));cube.append(f);}
    const d=h('button',{class:'die','aria-label':'Dado '+(i+1)},cube,h('em',{},'FIJO'));
    d.addEventListener('click',()=>{if(busy||!rolled||rolls===0)return;held[i]^=1;d.classList.toggle('held',!!held[i]);G.sfx.tap();});
    area.append(d);return d;});
  function setAng(i,v,spin){const[bx,by]=ORI[v];let[cx0,cy0]=ang[i];
    const nx=bx+360*(Math.ceil((cx0-bx)/360)+(spin?1+rnd(2):0)),ny=by+360*(Math.ceil((cy0-by)/360)+(spin?1+rnd(2):0));
    ang[i]=[nx,ny];dice[i].firstChild.style.transform=`rotateX(${nx}deg) rotateY(${ny}deg)`;}
  const counts=()=>{const cnt=[0,0,0,0,0,0];vals.forEach(v=>cnt[v-1]++);return{cnt};};
  const info=()=>{cx.say(`Ronda ${round+1} de ${GOALS.length} · Vidas ${'♥'.repeat(lives)}${'♡'.repeat(Math.max(0,LV-lives))} · Lanzamientos: ${rolls}`);goalEl.textContent='Objetivo: '+GOALS[round].t;rollBtn.textContent=rolls?`Lanzar (${rolls})`:'Sin lanzamientos';};
  function newTurn(){rolls=3;held=[0,0,0,0,0];rolled=false;dice.forEach(d=>d.classList.remove('held','win'));info();}
  rollBtn.addEventListener('click',async()=>{
    if(busy||rolls===0)return;busy=true;rolled=true;rolls--;G.sfx.tap();
    vals=vals.map((v,i)=>held[i]?v:1+rnd(6));vals.forEach((v,i)=>{if(!held[i])setAng(i,v,true);});
    for(let k=0;k<4;k++){G.tone(300+k*60,.05,'square',.04,k*.1);}
    info();await G.sleep(950);busy=false;
    if(GOALS[round].f(counts())){
      G.sfx.ok();dice.forEach(d=>d.classList.add('win'));await G.sleep(900);round++;
      if(round>=GOALS.length){cx.win();return;}
      newTurn();
    }else if(rolls===0){
      G.sfx.bad();lives--;
      if(lives<=0){info();cx.lose('Te quedaste sin vidas','Fija los dados que te sirven y relanza el resto.');return;}
      cx.say(`No salió. Te quedan ${lives} vidas.`);await G.sleep(1100);newTurn();
    }
  });
  vals.forEach((v,i)=>setAng(i,v,false));
  cx.host.append(goalEl,h('div',{class:'board dicebox'},area),rollBtn,h('p',{class:'tip'},'Toca un dado para fijarlo antes de volver a lanzar.'));
  newTurn();
};

/* ===== 5. RUSH HOUR: Don Quesito atrapado en la tabla de la cocina ===== */
/* Arte vectorial de cada pieza: Don Quesito (queso con huecos y carita) y comida que estorba. */
const RHART=(()=>{let n=0;
  const sh=id=>`<filter id="${id}" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#5a3a12" flood-opacity=".35"/></filter>`;
  const cheese=(W,H)=>{const i='q'+(n++);return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>${sh(i+'s')}
    <linearGradient id="${i}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd84d"/><stop offset="1" stop-color="#f2a91a"/></linearGradient>
    <linearGradient id="${i}t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ffe174"/></linearGradient>
    <radialGradient id="${i}h" cx=".42" cy=".35" r=".7"><stop offset="0" stop-color="#c9790a"/><stop offset=".7" stop-color="#e59a17"/><stop offset="1" stop-color="#f7c43b"/></radialGradient></defs>
    <g filter="url(#${i}s)"><path d="M10 86 L190 86 L190 26 L10 52 Z" fill="url(#${i}f)" stroke="#b8730c" stroke-width="3" stroke-linejoin="round"/>
    <path d="M10 52 L190 26 L178 13 L22 42 Z" fill="url(#${i}t)" stroke="#b8730c" stroke-width="3" stroke-linejoin="round"/>
    <path d="M190 26 L178 13 L178 74 L190 86 Z" fill="#e8a01a" stroke="#b8730c" stroke-width="2" stroke-linejoin="round" opacity=".9"/>
    <ellipse cx="140" cy="62" rx="11" ry="9" fill="url(#${i}h)"/><ellipse cx="168" cy="44" rx="7" ry="6" fill="url(#${i}h)"/><ellipse cx="116" cy="76" rx="6" ry="5" fill="url(#${i}h)"/><ellipse cx="172" cy="72" rx="5" ry="5" fill="url(#${i}h)"/><ellipse cx="22" cy="74" rx="5" ry="6" fill="url(#${i}h)"/>
    <ellipse cx="95" cy="31" rx="9" ry="3" fill="#e9b23a"/><ellipse cx="150" cy="22" rx="6" ry="2.2" fill="#e9b23a"/>
    <path d="M30 58 L180 36" stroke="#fff8d0" stroke-width="3" opacity=".7" stroke-linecap="round"/>
    <g class="qface"><ellipse cx="52" cy="62" rx="9" ry="11" fill="#fff" stroke="#5b3a0a" stroke-width="2"/><ellipse cx="82" cy="58" rx="9" ry="11" fill="#fff" stroke="#5b3a0a" stroke-width="2"/>
    <circle class="qp" cx="54" cy="64" r="5" fill="#2b1a05"/><circle class="qp" cx="84" cy="60" r="5" fill="#2b1a05"/><circle cx="56" cy="61" r="1.8" fill="#fff"/><circle cx="86" cy="57" r="1.8" fill="#fff"/>
    <ellipse cx="42" cy="77" rx="6" ry="3.5" fill="#ff8a7a" opacity=".6"/><ellipse cx="96" cy="72" rx="6" ry="3.5" fill="#ff8a7a" opacity=".6"/>
    <path class="qm" d="M60 76 Q68 83 76 74" fill="none" stroke="#5b3a0a" stroke-width="2.6" stroke-linecap="round"/>
    <path class="qsweat" d="M104 40 q6 9 0 13 q-6 -4 0 -13z" fill="#8fd3ff" stroke="#3b8fd0" stroke-width="1.2"/></g>
    <g class="qdrip" fill="#f5b21c" stroke="#b8730c" stroke-width="1.5"><path d="M40 86 q4 10 0 13 q-4 -3 0 -13z"/><path d="M128 86 q5 13 0 16 q-5 -3 0 -16z"/><path d="M170 86 q3 7 0 9 q-3 -2 0 -9z"/></g></g></svg>`;};
  const sausage=(W,H,col1,col2,tie)=>{const i='s'+(n++);return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>${sh(i+'s')}<linearGradient id="${i}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col1}"/><stop offset="1" stop-color="${col2}"/></linearGradient></defs>
    <g filter="url(#${i}s)"><rect x="12" y="20" width="${W-24}" height="${H-40}" rx="${(H-40)/2}" fill="url(#${i}g)" stroke="#5a1a10" stroke-width="3"/>
    <path d="M${30} 32 H${W-30}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".4"/>${[...Array(Math.round(W/60))].map((_,k)=>`<circle cx="${40+k*55}" cy="${H/2+8}" r="2.5" fill="#fff" opacity=".35"/>`).join('')}
    ${tie?`<path d="M12 ${H/2} l-8 -6 M12 ${H/2} l-8 6 M${W-12} ${H/2} l8 -6 M${W-12} ${H/2} l8 6" stroke="#d8c3a0" stroke-width="3" stroke-linecap="round"/>`:''}</g></svg>`;};
  const cucumber=(W,H)=>{const i='c'+(n++);return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>${sh(i+'s')}<linearGradient id="${i}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc95a"/><stop offset="1" stop-color="#2f7a2a"/></linearGradient></defs>
    <g filter="url(#${i}s)"><rect x="10" y="18" width="${W-20}" height="${H-36}" rx="${(H-36)/2}" fill="url(#${i}g)" stroke="#1f5a1c" stroke-width="3"/><path d="M26 34 H${W-26}" stroke="#c8f0a8" stroke-width="5" stroke-linecap="round" opacity=".55"/>
    ${[...Array(Math.round(W/22))].map((_,k)=>`<circle cx="${24+k*20}" cy="${H/2+(k%2?8:-2)}" r="2.2" fill="#1f5a1c" opacity=".55"/>`).join('')}<ellipse cx="${W-14}" cy="${H/2}" rx="6" ry="${(H-40)/2}" fill="#d8f5b0" stroke="#1f5a1c" stroke-width="2"/></g></svg>`;};
  const bread=(W,H)=>{const i='b'+(n++);return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>${sh(i+'s')}<linearGradient id="${i}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c47a"/><stop offset=".6" stop-color="#d98d3a"/><stop offset="1" stop-color="#a85f1f"/></linearGradient></defs>
    <g filter="url(#${i}s)"><rect x="8" y="16" width="${W-16}" height="${H-32}" rx="${(H-32)/2}" fill="url(#${i}g)" stroke="#7a4512" stroke-width="3"/>
    ${[...Array(Math.max(2,Math.round(W/60)))].map((_,k,a)=>{const x=W*(k+1)/(a.length+1);return `<path d="M${x-14} ${H/2+10} Q${x} ${H/2-4} ${x+14} ${H/2-12}" stroke="#fbe2b0" stroke-width="6" stroke-linecap="round" fill="none"/>`;}).join('')}
    ${[...Array(Math.round(W/14))].map((_,k)=>`<circle cx="${18+k*13}" cy="${24+(k*7)%10}" r="1.3" fill="#fff6dc"/>`).join('')}</g></svg>`;};
  const pin=(W,H)=>{const i='p'+(n++);return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>${sh(i+'s')}<linearGradient id="${i}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c48c"/><stop offset="1" stop-color="#b57a3e"/></linearGradient></defs>
    <g filter="url(#${i}s)"><rect x="8" y="38" width="40" height="24" rx="12" fill="url(#${i}g)" stroke="#6e4218" stroke-width="3"/><rect x="${W-48}" y="38" width="40" height="24" rx="12" fill="url(#${i}g)" stroke="#6e4218" stroke-width="3"/>
    <rect x="42" y="18" width="${W-84}" height="64" rx="14" fill="url(#${i}g)" stroke="#6e4218" stroke-width="3"/>${[...Array(5)].map((_,k)=>`<path d="M${60+k*(W-120)/5} 24 q10 26 0 52" stroke="#9a6430" stroke-width="1.5" fill="none" opacity=".45"/>`).join('')}<path d="M52 28 H${W-52}" stroke="#fff" stroke-width="4" opacity=".35" stroke-linecap="round"/></g></svg>`;};
  const milk=(W,H)=>{const i='m'+(n++);return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>${sh(i+'s')}<linearGradient id="${i}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9e4f2"/></linearGradient></defs>
    <g filter="url(#${i}s)"><path d="M18 40 L50 12 L82 40 Z" fill="#e8eef8" stroke="#4b6a9a" stroke-width="3" stroke-linejoin="round"/><rect x="18" y="40" width="64" height="${H-56}" rx="6" fill="url(#${i}g)" stroke="#4b6a9a" stroke-width="3"/>
    <rect x="18" y="${H*.42}" width="64" height="${H*.22}" fill="#5aa0e6"/><text x="50" y="${H*.42+H*.15}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="15" fill="#fff">LECHE</text>
    <ellipse cx="36" cy="${H*.3}" rx="8" ry="6" fill="#2b2b3a"/><ellipse cx="64" cy="${H*.74}" rx="9" ry="7" fill="#2b2b3a"/><rect x="44" y="6" width="12" height="9" rx="2" fill="#5aa0e6" stroke="#4b6a9a" stroke-width="2"/></g></svg>`;};
  const jar=(W,H,jam)=>{const i='j'+(n++);return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>${sh(i+'s')}<linearGradient id="${i}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${jam}"/><stop offset=".5" stop-color="${jam}" stop-opacity=".75"/><stop offset="1" stop-color="${jam}"/></linearGradient>
    <pattern id="${i}p" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#fff"/><rect width="6" height="6" fill="#e63950"/><rect x="6" y="6" width="6" height="6" fill="#e63950"/></pattern></defs>
    <g filter="url(#${i}s)"><rect x="16" y="30" width="68" height="${H-44}" rx="16" fill="url(#${i}g)" stroke="#6a1a28" stroke-width="3"/><rect x="22" y="${H*.5}" width="56" height="${H*.22}" rx="5" fill="#fff8ec" stroke="#b8a080" stroke-width="1.5"/>
    <path d="M28 40 V${H-30}" stroke="#fff" stroke-width="6" opacity=".35" stroke-linecap="round"/><path d="M12 14 h76 v18 h-76 z" fill="url(#${i}p)" stroke="#8a1a2a" stroke-width="2.5"/></g></svg>`;};
  const bottle=(W,H,col,cap,label)=>{const i='k'+(n++);return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>${sh(i+'s')}<linearGradient id="${i}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${col}"/><stop offset=".35" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".45" stop-color="${col}"/><stop offset="1" stop-color="${col}"/></linearGradient></defs>
    <g filter="url(#${i}s)"><rect x="38" y="6" width="24" height="22" rx="5" fill="${cap}" stroke="#333" stroke-width="2.5"/><path d="M40 28 h20 l8 30 q14 8 14 26 V${H-14} q0 8 -8 8 H26 q-8 0 -8 -8 V84 q0 -18 14 -26 Z" fill="url(#${i}g)" stroke="#3a1010" stroke-width="3" stroke-linejoin="round"/>
    <rect x="22" y="${H*.45}" width="56" height="${H*.2}" rx="4" fill="#fff" stroke="#c9b8a0" stroke-width="1.5"/><text x="50" y="${H*.45+H*.13}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="12" fill="${col}">${label}</text></g></svg>`;};
  return (k,i)=>{const L=k.len*100;if(i===0)return cheese(L,100);
    if(k.h){if(k.len===3)return (i%2?bread(L,100):pin(L,100));return [sausage(L,100,'#d9503a','#8a2414',true),cucumber(L,100),bread(L,100),sausage(L,100,'#f1a3a0','#c0605a',false)][i%4];}
    if(k.len===3)return [bottle(100,L,'#d62f2f','#f4f4f4','SALSA'),bottle(100,L,'#ff9a1f','#2f9a4a','JUGO')][i%2];
    return [milk(100,L),jar(100,L,'#b81d3a'),jar(100,L,'#e0a020'),jar(100,L,'#6a2c9a')][(i*5)%4];};})();
const RUSH=[
  {min:18,cars:[[2,0,2,1],[3,1,2,0],[5,3,2,1],[2,4,3,0],[1,2,2,0],[0,1,3,1],[5,1,2,1],[4,0,2,0],[4,2,2,1],[0,4,2,0]]},
  {min:25,cars:[[2,0,2,1],[1,3,3,0],[4,5,2,0],[3,0,2,1],[5,1,3,1],[3,4,2,1],[0,1,3,1],[4,0,3,1],[0,0,2,0],[2,2,2,0],[0,4,2,0]]}];
G.games.rushhour=cx=>{
  const N=6,COL=['#8ecae6','#ffb4a2','#b8e0d2','#cdb4db','#f4a261','#a0c4ff','#caffbf','#ffc6ff','#bdb2ff'];
  const holder=h('div',{class:'rhwrap'});cx.host.append(holder);
  let level=0;
  function load(){
    holder.innerHTML='';const L=RUSH[level];
    const cars=L.cars.map(([r,c,len,hz])=>({r,c,len,h:!!hz}));let moves=0,over=false;let heat=(cx.opts.melt||[150,210])[level],warned=false;
    const melt=h('div',{class:'melt'},h('i'));holder.append(melt);
    const mt=setInterval(()=>{if(over||G.paused)return;heat--;melt.firstChild.style.width=(heat/((cx.opts.melt||[150,210])[level])*100)+'%';melt.classList.toggle('hot',heat<30);holder.classList.toggle('melting',heat<30);holder.classList.toggle('worried',heat<60);
      if(heat===30&&!warned){warned=true;G.watch('hot');cx.toast('¡Don Quesito se está derritiendo!');}
      if(heat<=0){over=true;clearInterval(mt);cx.lose('Don Quesito se derritió','Quedó un charquito amarillo muy triste. Piensa antes de mover: los bloques verticales suelen ser la clave.');}},1000);cx.on(()=>clearInterval(mt));
    const rh=h('div',{class:'rh'}),exit=h('div',{class:'exit'},h('i'),h('span',{},'SALIDA'));holder.append(h('div',{class:'rhbox'},rh,exit));
    for(let i=0;i<N*N;i++)rh.append(h('b',{class:'gc'}));
    const els=cars.map((k,i)=>{const e=h('div',{class:'car rhart'+(i===0?' target':'')+(k.h?' hz':' vt')});e.innerHTML=RHART(k,i);rh.append(e);return e;});
    const cell=()=>rh.clientWidth/N;
    const place=(i,fr,fc)=>{const k=cars[i],e=els[i];e.style.left=fc/N*100+'%';e.style.top=fr/N*100+'%';e.style.width=(k.h?k.len:1)/N*100+'%';e.style.height=(k.h?1:k.len)/N*100+'%';};
    cars.forEach((k,i)=>place(i,k.r,k.c));
    if(window.__T)window.__T.st={cars,N,els,get level(){return level}};
    const grid=()=>{const g=Array.from({length:N},()=>Array(N).fill(-1));cars.forEach((k,i)=>{for(let j=0;j<k.len;j++)g[k.h?k.r:k.r+j][k.h?k.c+j:k.c]=i;});return g;};
    cars.forEach((k,i)=>{
      const e=els[i];e.style.touchAction='none';let d=null;
      e.addEventListener('pointerdown',ev=>{if(over)return;e.setPointerCapture(ev.pointerId);const g=grid();
        let lo=0,hi=0;const pos=k.h?k.c:k.r;
        for(let s=1;;s++){const p=pos-s;if(p<0)break;const r=k.h?k.r:p,c=k.h?p:k.c;if(g[r][c]!==-1)break;lo=s;}
        for(let s=1;;s++){const p=pos+k.len-1+s;if(p>=N)break;const r=k.h?k.r:p,c=k.h?p:k.c;if(g[r][c]!==-1)break;hi=s;}
        d={x:ev.clientX,y:ev.clientY,lo,hi,pos,off:0};e.classList.add('drag');});
      e.addEventListener('pointermove',ev=>{if(!d)return;const raw=(k.h?ev.clientX-d.x:ev.clientY-d.y)/cell();d.off=clamp(raw,-d.lo,d.hi);
        place(i,k.h?k.r:d.pos+d.off,k.h?d.pos+d.off:k.c);});
      const end=()=>{if(!d)return;const o=Math.round(d.off);e.classList.remove('drag');
        if(k.h)k.c=d.pos+o;else k.r=d.pos+o;place(i,k.r,k.c);
        if(o!==0){moves++;G.sfx.tap();cx.say(`Movimientos: ${moves} · Mínimo posible: ${L.min}`);if(moves%4===0)G.watch('move',{n:moves,min:L.min});if(moves===L.min*2)G.watch('over',{n:moves,min:L.min});}
        d=null;
        if(cars[0].c+cars[0].len===N&&!over){over=true;clearInterval(mt);e.classList.add('out');G.sfx.ok();setTimeout(()=>{level++;if(level>=RUSH.length)cx.win();else{cx.say('¡Nivel 2! Este atasco es de los feos: 25 movimientos como mínimo.');G.watch('lvl2');setTimeout(load,900);}},800);}};
      e.addEventListener('pointerup',end);e.addEventListener('pointercancel',end);
    });
    cx.say(`Nivel ${level+1} de ${RUSH.length} · Movimientos: 0 · Mínimo: ${L.min}`);
  }
  load();
};

/* ===== 6. LUCES (estuche de 24 ranuras / árbol) ===== */
G.games.lightsout=cx=>{
  const {cols=4,rows=6,theme='slots'}=cx.opts;let on,moves=0,over=false;
  const sz=G.fit(cols,rows,380,64);
  const mk=()=>{on=Array.from({length:rows},()=>Array(cols).fill(0));
    const press=(r,c)=>{[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const y=r+a,x=c+b;if(y>=0&&x>=0&&y<rows&&x<cols)on[y][x]^=1;});};
    do{on=Array.from({length:rows},()=>Array(cols).fill(0));for(let i=0;i<rows*cols;i++)if(Math.random()<.5)press(rnd(rows),rnd(cols));}while(on.flat().filter(Boolean).length<Math.ceil(rows*cols*.35));};
  mk();
  const board=h('div',{class:'board ls '+theme,style:`--c:${cols};--s:${sz}px`});
  const btns=on.map((row,r)=>row.map((_,c)=>{const b=h('button',{class:'slot','aria-label':`Ranura ${r+1}-${c+1}`},h('i',{}));
    b.addEventListener('click',()=>{if(over)return;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,k])=>{const y=r+a,x=c+k;if(y>=0&&x>=0&&y<rows&&x<cols)on[y][x]^=1;});moves++;G.sfx.tap();render();
      if(!on.flat().some(Boolean)){over=true;G.sfx.ok();setTimeout(cx.win,700);}});
    board.append(b);return b;}));
  function render(){btns.forEach((row,r)=>row.forEach((b,c)=>b.classList.toggle('lit',!!on[r][c])));cx.say(`Movimientos: ${moves} · Encendidas: ${on.flat().filter(Boolean).length}`);}
  cx.host.append(board);
  cx.host.append(h('p',{class:'tip'},theme==='tree'?'Tocar una luz cambia ella y sus cuatro vecinas. Apágalas todas.':'Tocar una ranura cambia ella y sus cuatro vecinas. Deja todas vacías.'));
  render();
};

/* ===== 7. CHOMP (chocolate) ===== */
G.games.chomp=cx=>{
  const {cols=7,rows=4,err=.2}=cx.opts;const memo=new Map();
  const eat=(hh,r,c)=>{const n=hh.slice();for(let j=c;j<cols;j++)n[j]=Math.min(n[j],r);return n;};
  const losing=hh=>{const k=hh.join();if(memo.has(k))return memo.get(k);let res=true;
    outer:for(let c=0;c<cols;c++)for(let r=0;r<hh[c];r++){if(!r&&!c)continue;if(losing(eat(hh,r,c))){res=false;break outer;}}
    memo.set(k,res);return res;};
  const only=hh=>hh[0]===1&&hh.slice(1).every(v=>v===0);
  let H=Array(cols).fill(rows),turn='you',over=false;
  const board=h('div',{class:'board choc',style:`--c:${cols}`});
  const cells=[];
  for(let r=rows-1;r>=0;r--)for(let c=0;c<cols;c++){
    const b=h('button',{class:'sq'+(!r&&!c?' bitter':''),'aria-label':!r&&!c?'Cuadro amargo':'Cuadro'},!r&&!c?h('span',{},'amargo'):null);
    b.addEventListener('click',()=>{if(over||turn!=='you')return;
      if(!r&&!c){over=true;b.classList.add('boom');G.sfx.bad();cx.lose('Comiste el cuadro amargo','Deja siempre el amargo para el final… del otro jugador.');return;}
      if(r>=H[c])return;
      G.sfx.pop();H=eat(H,r,c);paint();
      if(only(H)){over=true;G.sfx.ok();setTimeout(cx.win,600);return;}
      turn='ai';cx.say('La máquina está pensando…');setTimeout(ai,750);});
    cells.push({r,c,b});board.append(b);}
  function ai(){
    const mv=[];for(let c=0;c<cols;c++)for(let r=0;r<H[c];r++)if(r||c)mv.push([r,c]);
    const good=mv.filter(([r,c])=>losing(eat(H,r,c)));
    const m=(good.length&&Math.random()>err)?good[rnd(good.length)]:mv[rnd(mv.length)];
    H=eat(H,m[0],m[1]);paint();G.sfx.pop();
    if(only(H)){over=true;setTimeout(()=>cx.lose('Te dejó el cuadro amargo','Cuando queden pocas filas, busca dejarle a la máquina una forma en L simétrica.'),500);return;}
    turn='you';cx.say('Tu turno: elige un cuadro. Se come todo lo de arriba y a la derecha.');}
  function paint(){cells.forEach(({r,c,b})=>b.classList.toggle('gone',r>=H[c]));}
  cx.host.append(board);cx.say('Tu turno: elige un cuadro. Se come todo lo de arriba y a la derecha.');
};

/* ===== 8. SOKOBAN (rata y queso) ===== */
const SOKO=["#######","#    ##","# $   #","# ##  #","#.@#$ #","#. .$ #","#######"];
G.games.sokoban=cx=>{
  const rowsT=SOKO,R=rowsT.length,C=rowsT[0].length;let wall=[],goals=[],boxes=[],pl=[0,0],hist=[],moves=0,over=false;
  rowsT.forEach((s,r)=>{wall[r]=[];[...s].forEach((ch,c)=>{wall[r][c]=ch==='#';if(ch==='.'||ch==='*'||ch==='+')goals.push(r+','+c);if(ch==='$'||ch==='*')boxes.push([r,c]);if(ch==='@'||ch==='+')pl=[r,c];});});
  const sz=G.fit(C,R,420,60,2);
  const board=h('div',{class:'board sk',style:`--c:${C};--s:${sz}px`});
  const cells=[];for(let r=0;r<R;r++)for(let c=0;c<C;c++){const e=h('div',{class:'k '+(wall[r][c]?'wall':'floor')});if(goals.includes(r+','+c))e.classList.add('goal');cells.push(e);board.append(e);}
  const rat=h('div',{class:'rat'});rat.innerHTML='<svg viewBox="0 0 40 40"><circle cx="10" cy="9" r="7" fill="#e5a6b5"/><circle cx="30" cy="9" r="7" fill="#e5a6b5"/><ellipse cx="20" cy="23" rx="15" ry="14" fill="#b9bfd0"/><circle cx="14" cy="20" r="2.6" fill="#2b2438"/><circle cx="26" cy="20" r="2.6" fill="#2b2438"/><ellipse cx="20" cy="28" rx="3.4" ry="2.4" fill="#ff8fab"/><path d="M5 26l8 1M5 31l8-2M35 26l-8 1M35 31l-8-2" stroke="#7b8296" stroke-width="1.3"/></svg>';
  const boxEls=boxes.map(()=>h('div',{class:'cheese'}));
  [rat,...boxEls].forEach(e=>{e.style.width=e.style.height=sz+'px';board.append(e);});
  const put=(e,r,c)=>{e.style.transform=`translate(${c*sz}px,${r*sz}px)`;};
  function render(){put(rat,pl[0],pl[1]);boxes.forEach((b,i)=>{put(boxEls[i],b[0],b[1]);boxEls[i].classList.toggle('ok',goals.includes(b[0]+','+b[1]));});cx.say(`Movimientos: ${moves}`);}
  function mv(d){if(over)return;const[dr,dc]=DIR[d],nr=pl[0]+dr,nc=pl[1]+dc;if(wall[nr][nc])return;
    const bi=boxes.findIndex(b=>b[0]===nr&&b[1]===nc);
    hist.push({pl:pl.slice(),boxes:boxes.map(b=>b.slice()),moves});
    if(bi>=0){const br=nr+dr,bc=nc+dc;if(wall[br][bc]||boxes.some(b=>b[0]===br&&b[1]===bc)){hist.pop();G.sfx.bad();return;}boxes[bi]=[br,bc];
      if(goals.includes(br+','+bc))G.watch('placed');else{const wv=(r,c)=>wall[r][c];if((wv(br-1,bc)||wv(br+1,bc))&&(wv(br,bc-1)||wv(br,bc+1)))G.watch('corner');else G.watch('push');}}
    pl=[nr,nc];moves++;G.sfx.tap();render();
    if(boxes.every(b=>goals.includes(b[0]+','+b[1]))){over=true;G.sfx.ok();setTimeout(cx.win,700);}}
  function undo(){const s=hist.pop();if(!s)return;G.watch('undo');pl=s.pl;boxes=s.boxes;moves=s.moves;render();}
  cx.host.append(board);
  const pad=G.dpad(mv,{repeat:false});if(window.__T)window.__T.st={get wall(){return wall},get boxes(){return boxes},get goals(){return goals},get pl(){return pl},mv,R,C};
  cx.host.append(h('div',{class:'row'},pad,h('button',{class:'btn sm',onclick:undo},'Deshacer')));
  cx.on(G.bindSwipe(board,mv,18));cx.on(G.bindKeys(mv));cx.on(()=>pad._stop());render();
};
})();
