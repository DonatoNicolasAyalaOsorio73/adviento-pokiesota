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
  const {bpm=104,steps=96,need=.78}=cx.opts,spb=60/bpm/2,TRAVEL=1.45,LEAD=2.2;
  const W=Math.min(innerWidth-30,360),H=clamp(innerHeight-360,300,520),hitY=H-74,LW=W/4;
  const notes=[];let last=-1;
  for(let i=4;i<steps;i++){
    const on=i%2===0?Math.random()<.8:Math.random()<.4;if(!on)continue;
    let l=rnd(4);if(l===last&&Math.random()<.6)l=(l+1+rnd(3))%4;notes.push({t:i*spb,l,done:0});last=l;
    if(i%4===0&&Math.random()<.14){const l2=(l+1+rnd(3))%4;notes.push({t:i*spb,l:l2,done:0});}}
  const cv=h('canvas',{width:W*2,height:H*2,style:`width:${W}px;height:${H}px;touch-action:none`});const c=cv.getContext('2d');c.scale(2,2);
  const total=notes.length;let missN=0,t0=0,hits=0,perf=0,combo=0,msg='',msgT=0,started=false,ended=false,raf=0,lastBeat=-1,flash=[0,0,0,0];
  const LC=['#ff8fab','#ffd166','#80ed99','#6fbcff'],FQ=[392,466,523,622];
  const now=()=>(performance.now()-t0)/1000-LEAD;
  function judge(l){if(!started||ended)return;flash[l]=1;
    let best=null;for(const n of notes){if(n.l!==l||n.done)continue;const d=Math.abs(n.t-now());if(d<=.2&&(!best||d<Math.abs(best.t-now())))best=n;}
    if(!best){G.tone(140,.06,'square',.04);return;}
    const d=Math.abs(best.t-now());best.done=d<=.09?2:1;hits++;combo++;if(combo===10||combo===25)G.watch('streak');if(d<=.09)perf++;
    msg=d<=.09?'¡Crujiente!':'Bien';msgT=.5;G.tone(FQ[l],.14,'triangle',.12);}
  if(window.__T)window.__T.st={notes,judge:l=>judge(l),now:()=>now()};cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();judge(clamp(Math.floor((e.clientX-r.left)/(r.width/4)),0,3));});
  const keys={d:0,f:1,j:2,k:3};const kd=e=>{if(keys[e.key]!==undefined)judge(keys[e.key]);};addEventListener('keydown',kd);
  let lastF=performance.now();
  function frame(){
    const nowF=performance.now();if(G.paused&&started)t0+=nowF-lastF;lastF=nowF;
    const t=now();
    if(started&&!ended){
      const bi=Math.floor(t/(spb*2));if(bi!==lastBeat&&bi>=0){lastBeat=bi;G.tone(bi%4===0?110:165,.1,'sine',.1);if(bi%2===0)G.tone([262,330,392,330][(bi/2|0)%4],.2,'sine',.04);}
      for(const n of notes)if(!n.done&&t-n.t>.2){n.done=-1;combo=0;msg='Fallo';msgT=.4;missN=(missN||0)+1;if(missN%5===0)G.watch('miss');}
      if(t>notes[notes.length-1].t+.8){ended=true;const ratio=hits/total;
        setTimeout(()=>{if(ratio>=need)cx.win();else cx.lose(`Acertaste ${Math.round(ratio*100)}%`,`Necesitas ${Math.round(need*100)}%. Toca justo cuando la miga cruza la línea.`);},200);}}
    c.clearRect(0,0,W,H);
    for(let l=0;l<4;l++){c.fillStyle=l%2?'#f2f8ff':'#e4f0ff';c.fillRect(l*LW,0,LW,H);
      if(flash[l]>0){c.fillStyle=LC[l]+Math.floor(flash[l]*90).toString(16).padStart(2,'0');c.fillRect(l*LW,0,LW,H);flash[l]=Math.max(0,flash[l]-.06);}}
    c.fillStyle='#3d3869';c.fillRect(0,hitY-2,W,4);
    for(const n of notes){if(n.done>0)continue;const y=hitY*(1-(n.t-t)/TRAVEL);if(y<-30||y>H+30)continue;
      const x=n.l*LW+LW/2,s=LW*.36;c.globalAlpha=n.done===-1?.3:1;
      c.fillStyle=LC[n.l];c.strokeStyle='#3d3869';c.lineWidth=3;c.beginPath();c.roundRect(x-s,y-s*.8,s*2,s*1.6,12);c.fill();c.stroke();
      c.fillStyle='#fff8';[[-.4,-.3],[.2,.2],[.45,-.35]].forEach(([a,b])=>{c.beginPath();c.arc(x+a*s,y+b*s,3,0,7);c.fill();});c.globalAlpha=1;}
    for(let l=0;l<4;l++){c.fillStyle=LC[l];c.strokeStyle='#3d3869';c.lineWidth=3;c.beginPath();c.arc(l*LW+LW/2,hitY,LW*.3,0,7);c.stroke();}
    if(msgT>0){c.fillStyle='#ff6b9d';c.font='800 22px Figtree,sans-serif';c.textAlign='center';c.fillText(msg,W/2,hitY-60);msgT-=1/60;}
    c.fillStyle='#3d3869';c.font='700 14px Figtree,sans-serif';c.textAlign='left';c.fillText(`Racha ${combo}`,10,22);c.textAlign='right';c.fillText(`${hits}/${total}`,W-10,22);
    if(started&&!ended)cx.say(`Aciertos: ${Math.round(hits/Math.max(1,notes.filter(n=>n.done).length)*100)}% · Meta ${Math.round(need*100)}%`);
    raf=requestAnimationFrame(frame);
  }
  const wrap=h('div',{class:'board nopad'},cv);
  const start=h('div',{class:'veil'},h('h3',{},'Pastel crujiente'),h('p',{},'Toca el carril cuando la miga cruce la línea. Necesitas acertar '+Math.round(need*100)+'%.'),
    h('button',{class:'btn primary',onclick:()=>{G.audio();started=true;t0=performance.now();start.remove();}},'Empezar'));
  wrap.append(start);cx.host.append(wrap);cx.on(()=>{cancelAnimationFrame(raf);removeEventListener('keydown',kd);});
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
