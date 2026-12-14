/* Retos 17 a 24: caja fuerte, sudoku, flow, hielo, ocarina, cuatro en línea, palabra, pesca y final */
(function(){
'use strict';
const {h,svg,shuffle,rnd,clamp,DIR}=G;

/* ===== 17. CAJA FUERTE (empuñaduras de limón) ===== */
G.games.dial=cx=>{
  const SOL=cx.opts.sol||[21,12,24];let val=[0,0,0],cur=0,tries=0,over=false,lastV=-1;
  const S=300,Cc=150,R=124;
  const sv=svg('svg',{viewBox:`0 0 ${S} ${S}`,class:'dialsvg','aria-label':'Dial de la caja fuerte'});
  sv.append(svg('circle',{cx:Cc,cy:Cc,r:142,fill:'#3d3869'}),svg('circle',{cx:Cc,cy:Cc,r:134,fill:'#fff'}));
  for(let i=0;i<40;i++){const a=i*9*Math.PI/180,big=i%5===0,r1=big?R-12:R-6;
    sv.append(svg('line',{x1:Cc+Math.sin(a)*r1,y1:Cc-Math.cos(a)*r1,x2:Cc+Math.sin(a)*R,y2:Cc-Math.cos(a)*R,stroke:'#3d3869','stroke-width':big?3:1.5,'stroke-linecap':'round'}));
    if(big)sv.append(svg('text',{x:Cc+Math.sin(a)*(R-26),y:Cc-Math.cos(a)*(R-26)+5,'text-anchor':'middle','font-size':'14','font-weight':'800',fill:'#3d3869'},i));}
  const knob=svg('g',{});
  knob.append(svg('circle',{cx:Cc,cy:Cc,r:62,fill:'#9be564',stroke:'#4c9b1c','stroke-width':4}));
  for(let i=0;i<10;i++){const a=i*36*Math.PI/180;knob.append(svg('circle',{cx:Cc+Math.sin(a)*48,cy:Cc-Math.cos(a)*48,r:6,fill:'#c8f49c',stroke:'#4c9b1c','stroke-width':2}));}
  knob.append(svg('path',{d:`M${Cc} ${Cc-62}L${Cc-9} ${Cc-100}L${Cc+9} ${Cc-100}Z`,fill:'#ff6b9d'}),svg('circle',{cx:Cc,cy:Cc,r:20,fill:'#f5ffe9',stroke:'#4c9b1c','stroke-width':3}));
  sv.append(knob);
  const read=svg('text',{x:Cc,y:Cc+9,'text-anchor':'middle','font-size':'26','font-weight':'800',fill:'#3d3869'},'0');sv.append(read);
  const setV=v=>{val[cur]=v;knob.setAttribute('transform',`rotate(${v*9} ${Cc} ${Cc})`);read.textContent=v;slots.forEach((s,i)=>s.firstChild.textContent=val[i]);};
  const angle=e=>{const r=sv.getBoundingClientRect(),x=e.clientX-(r.left+r.width/2),y=e.clientY-(r.top+r.height/2);return(Math.atan2(x,-y)*180/Math.PI+360)%360;};
  let drag=false;sv.style.touchAction='none';
  sv.addEventListener('pointerdown',e=>{if(over)return;drag=true;sv.setPointerCapture(e.pointerId);mv(e);});
  sv.addEventListener('pointermove',e=>{if(drag)mv(e);});
  sv.addEventListener('pointerup',()=>drag=false);sv.addEventListener('pointercancel',()=>drag=false);
  function mv(e){const v=Math.round(angle(e)/9)%40;if(v!==lastV){lastV=v;G.tone(900,.03,'square',.04);G.sfx.vib(6);}setV(v);clearMarks();}
  const slots=[0,1,2].map(i=>{const b=h('button',{class:'dslot'+(i===0?' sel':''),'aria-label':'Número '+(i+1)},h('b',{},'0'),h('small',{},['Primero','Segundo','Tercero'][i]));
    b.addEventListener('click',()=>{cur=i;slots.forEach((s,k)=>s.classList.toggle('sel',k===i));lastV=val[i];knob.setAttribute('transform',`rotate(${val[i]*9} ${Cc} ${Cc})`);read.textContent=val[i];});return b;});
  function clearMarks(){slots.forEach(s=>s.classList.remove('good','bad'));}
  const clues=cx.opts.clues||['Los tres números suman 57.','El primero es el doble del segundo, menos 3.','El tercero es múltiplo de 8.','Ningún número es cero.'];
  const test=h('button',{class:'btn primary',onclick:()=>{if(over)return;tries++;let ok=0;slots.forEach((s,i)=>{const g=val[i]===SOL[i];s.classList.toggle('good',g);s.classList.toggle('bad',!g);if(g)ok++;});
    if(ok===3){over=true;G.sfx.ok();setTimeout(cx.win,700);}else{G.sfx.bad();G.watch(ok===2?'two':'wrong',{n:tries});cx.say(`Intentos: ${tries} · Casillas correctas: ${ok} de 3`);}}},'Probar combinación');
  cx.host.append(h('ol',{class:'clues'},clues.map(t=>h('li',{},t))),h('div',{class:'dialbox'},sv),h('div',{class:'row'},slots),test);
  cx.say('Gira el dial con el dedo. Toca cada casilla para elegir qué número ajustas.');
};

/* ===== 18. SUDOKU 6x6 (escudo) ===== */
G.games.sudoku=cx=>{
  const N=6,BR=2,BC=3;
  const cands=(g,r,c)=>{const u=new Set();for(let i=0;i<N;i++){u.add(g[r][i]);u.add(g[i][c]);}const br=r-r%BR,bc=c-c%BC;for(let i=0;i<BR;i++)for(let j=0;j<BC;j++)u.add(g[br+i][bc+j]);return[1,2,3,4,5,6].filter(v=>!u.has(v));};
  function count(g,lim){let best=null,bc=9;for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!g[r][c]){const k=cands(g,r,c);if(k.length<bc){bc=k.length;best=[r,c,k];}}
    if(!best)return 1;let n=0;const[r,c,k]=best;for(const v of k){g[r][c]=v;n+=count(g,lim-n);g[r][c]=0;if(n>=lim)break;}return n;}
  function fill(g){for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!g[r][c]){for(const v of shuffle(cands(g,r,c))){g[r][c]=v;if(fill(g))return true;g[r][c]=0;}return false;}return true;}
  const sol=Array.from({length:N},()=>Array(N).fill(0));fill(sol);
  const puz=sol.map(r=>r.slice());let givens=36;
  for(const i of shuffle([...Array(36).keys()])){if(givens<=14)break;const r=i/6|0,c=i%6,v=puz[r][c];puz[r][c]=0;if(count(puz.map(x=>x.slice()),2)!==1)puz[r][c]=v;else givens--;}
  const g=puz.map(r=>r.slice()),fixed=puz.map(r=>r.map(v=>!!v));let sel=null,over=false;
  const sz=G.fit(N,N,400,58);
  const board=h('div',{class:'board sd',style:`--s:${sz}px`}),els=[];
  for(let r=0;r<N;r++){els[r]=[];for(let c=0;c<N;c++){const b=h('button',{class:'sc'+(fixed[r][c]?' fx':'')+(c%BC===BC-1&&c<N-1?' br':'')+(r%BR===BR-1&&r<N-1?' bb':''),'aria-label':`Fila ${r+1} columna ${c+1}`});
    b.addEventListener('click',()=>{sel=[r,c];draw();});els[r][c]=b;board.append(b);}}
  function conflict(r,c){const v=g[r][c];if(!v)return false;for(let i=0;i<N;i++){if(i!==c&&g[r][i]===v)return true;if(i!==r&&g[i][c]===v)return true;}
    const br=r-r%BR,bc=c-c%BC;for(let i=0;i<BR;i++)for(let j=0;j<BC;j++){const y=br+i,x=bc+j;if((y!==r||x!==c)&&g[y][x]===v)return true;}return false;}
  function draw(){let full=true,bad=false;for(let r=0;r<N;r++)for(let c=0;c<N;c++){const b=els[r][c],v=g[r][c];b.textContent=v||'';
    const k=conflict(r,c);if(k)bad=true;if(!v)full=false;
    b.classList.toggle('sel',!!sel&&sel[0]===r&&sel[1]===c);b.classList.toggle('conf',k);
    b.classList.toggle('peer',!!sel&&(sel[0]===r||sel[1]===c)&&!(sel[0]===r&&sel[1]===c));
    b.classList.toggle('same',!!sel&&!!v&&g[sel[0]][sel[1]]===v&&!(sel[0]===r&&sel[1]===c));}
    cx.say(bad?'Hay números repetidos en rojo.':'Cada fila, columna y recuadro lleva 1 a 6 sin repetir.');
    if(full&&!bad&&!over){over=true;G.sfx.ok();setTimeout(cx.win,700);}}
  function put(v){if(over||!sel||fixed[sel[0]][sel[1]])return;g[sel[0]][sel[1]]=v;G.sfx.tap();draw();}
  const pad=h('div',{class:'numpad'});for(let v=1;v<=6;v++)pad.append(h('button',{onclick:()=>put(v)},v));pad.append(h('button',{class:'er',onclick:()=>put(0)},'Borrar'));
  cx.host.append(board,pad);draw();
};

/* ===== 19. FLOW (antifaz) ===== */
G.games.flow=cx=>{
  const n=cx.opts.n||6,K=cx.opts.k||6,sz=G.fit(n,n,330,58),PAL=['#ff6b9d','#ffb100','#35b88f','#3d8bff','#9b5de5','#ff7a3d','#17a2b8','#8bc34a'];
  function ham(){for(let t=0;t<400;t++){const vis=Array.from({length:n},()=>Array(n).fill(false)),path=[[rnd(n),rnd(n)]];vis[path[0][0]][path[0][1]]=true;let steps=0;
      const nb=(r,c)=>Object.values(DIR).map(([a,b])=>[r+a,c+b]).filter(([y,x])=>y>=0&&x>=0&&y<n&&x<n&&!vis[y][x]);
      const dfs=()=>{if(path.length===n*n)return true;if(++steps>8000)return false;const[r,c]=path[path.length-1];
        const o=nb(r,c).map(p=>[p,nb(p[0],p[1]).length+Math.random()*.9]).sort((a,b)=>a[1]-b[1]);
        for(const[[y,x]]of o){vis[y][x]=true;path.push([y,x]);if(dfs())return true;path.pop();vis[y][x]=false;}return false;};
      if(dfs())return path;}
    return null;}
  let path=ham();while(!path)path=ham();const lens=Array(K).fill(n*n/K);
  for(let i=0;i<20;i++){const a=rnd(K),b=rnd(K);if(lens[a]>4&&lens[b]<9){lens[a]--;lens[b]++;}}
  const ends=[];let p0=0;lens.forEach(L=>{ends.push([path[p0][0]*n+path[p0][1],path[p0+L-1][0]*n+path[p0+L-1][1]]);p0+=L;});
  let paths=ends.map(e=>[]),own=Array(n*n).fill(-1),active=-1,over=false;
  const board=h('div',{class:'board fl',style:`--n:${n};--s:${sz}px`}),cells=[];
  for(let i=0;i<n*n;i++){const b=h('div',{class:'fc'});cells.push(b);board.append(b);}
  const endOf=i=>ends.findIndex(e=>e.includes(i));
  function recompute(){own.fill(-1);paths.forEach((p,k)=>p.forEach(i=>own[i]=k));}
  const done=k=>paths[k].length>1&&paths[k][0]===ends[k][0]&&paths[k][paths[k].length-1]===ends[k][1]||paths[k].length>1&&paths[k][0]===ends[k][1]&&paths[k][paths[k].length-1]===ends[k][0];
  function draw(){let ok=0,cov=0;cells.forEach((b,i)=>{const k=own[i],e=endOf(i);b.className='fc';b.style.removeProperty('--c');b.innerHTML='';
      if(k>=0){b.classList.add('on');b.style.setProperty('--c',PAL[k]);cov++;}
      if(e>=0){b.classList.add('end');b.style.setProperty('--c',PAL[e]);b.append(h('i'));}});
    paths.forEach((_,k)=>{if(done(k))ok++;});
    cx.say(`Parejas unidas: ${ok} de ${K} · Casillas llenas: ${cov} de ${n*n}`);
    if(ok===K&&cov===n*n&&!over){over=true;G.sfx.ok();setTimeout(cx.win,700);}}
  const idxOf=e=>{const a=cells[0].getBoundingClientRect(),z=cells[n*n-1].getBoundingClientRect(),cw=(z.right-a.left)/n,ch=(z.bottom-a.top)/n,c=Math.floor((e.clientX-a.left)/cw),rr=Math.floor((e.clientY-a.top)/ch);return(c<0||rr<0||c>=n||rr>=n)?-1:rr*n+c;};
  board.style.touchAction='none';
  board.addEventListener('pointerdown',e=>{if(over)return;const i=idxOf(e);if(i<0)return;board.setPointerCapture(e.pointerId);
    const en=endOf(i);if(en>=0){active=en;paths[en]=[i];}
    else if(own[i]>=0){active=own[i];const p=paths[active],at=p.indexOf(i);paths[active]=p.slice(0,at+1);}
    else return;G.sfx.tap();recompute();draw();});
  board.addEventListener('pointermove',e=>{if(active<0||over)return;const i=idxOf(e);if(i<0)return;const p=paths[active],last=p[p.length-1];if(i===last)return;
    const dr=Math.abs((i/n|0)-(last/n|0)),dc=Math.abs(i%n-last%n);if(dr+dc!==1)return;
    const at=p.indexOf(i);if(at>=0){paths[active]=p.slice(0,at+1);recompute();draw();return;}
    if(done(active))return;
    const en=endOf(i);if(en>=0&&en!==active)return;
    if(en===active&&i!==ends[active][1]&&i!==ends[active][0])return;
    if(own[i]>=0&&own[i]!==active){const o=paths[own[i]],at2=o.indexOf(i);paths[own[i]]=o.slice(0,at2);G.watch('cut');}
    p.push(i);G.sfx.pop();recompute();draw();if(done(active))G.watch('pair');});
  const end=()=>{active=-1;};board.addEventListener('pointerup',end);board.addEventListener('pointercancel',end);
  cx.host.append(board,h('p',{class:'tip'},'Une cada pareja de puntos con una línea y llena todas las casillas. Las líneas no pueden cruzarse.'));draw();
};

/* ===== 20. HIELO (barra de manteca) ===== */
G.games.ice=cx=>{
  const R=cx.opts.rows||9,C=cx.opts.cols||7;let rocks,start,goal,tries=0,OPT=0;
  const slide=(p,d)=>{let[r,c]=p;for(;;){const nr=r+DIR[d][0],nc=c+DIR[d][1];if(nr<0||nc<0||nr>=R||nc>=C||rocks.has(nr*C+nc))break;r=nr;c=nc;if(r*C+c===goal)break;}return[r,c];};
  for(;;){rocks=new Set();while(rocks.size<Math.round(R*C*.21))rocks.add(rnd(R*C));tries++;start=rnd(R*C);goal=rnd(R*C);if(rocks.has(start)||rocks.has(goal)||start===goal)continue;
    const dist=new Map([[start,0]]),par=new Map();let q=[start];
    while(q.length){const nq=[];for(const s of q)for(const d in DIR){const[r,c]=slide([s/C|0,s%C],d),k=r*C+c;if(!dist.has(k)){dist.set(k,dist.get(s)+1);par.set(k,[s,d]);nq.push(k);}}q=nq;}
    const m=dist.get(goal),lo=(cx.opts.minM||8)-(tries>4000?2:0),hi=cx.opts.maxM||13;if(!(m>=lo&&m<=hi))continue;
    const cnt=new Map([[start,1]]);let k=goal,ok=true;const steps=[];while(k!==start){const[s,d]=par.get(k);steps.unshift([s,d]);k=s;}
    for(const[s,d]of steps){let[r,c]=[s/C|0,s%C];const[er,ec]=slide([r,c],d);while(r!==er||c!==ec){r+=DIR[d][0];c+=DIR[d][1];const t=r*C+c;cnt.set(t,(cnt.get(t)||0)+1);if(cnt.get(t)>2)ok=false;}}
    if(ok||tries>6000){OPT=m;break;}}
  const LIMIT=OPT+(cx.opts.extra??4)+(cx.opts.bonusMoves||0);
  let pos=start,moves=0,over=false,busy=false,trail=new Map([[start,1]]);const sz=G.fit(C,R,410,52,true);
  const board=h('div',{class:'board ic peng',style:`--c:${C};--s:${sz}px`}),cells=[];
  for(let i=0;i<R*C;i++){const b=h('div',{class:'ik'+(rocks.has(i)?' rock':'')+(i===goal?' pit':'')});if(i===goal)b.innerHTML='<svg viewBox="0 0 40 40"><ellipse cx="20" cy="32" rx="15" ry="4" fill="#0002"/><path d="M8 18l6-6h20l-4 6z" fill="#fff3b0"/><rect x="8" y="18" width="22" height="13" rx="3" fill="#ffd84d"/><path d="M30 18l4-6v13l-4 6z" fill="#e8b52a"/><rect x="11" y="21" width="10" height="3" rx="1.5" fill="#fff6c8"/><path d="M8 18h22v4H8z" fill="#bfe8ff" opacity=".55"/></svg>';cells.push(b);board.append(b);}
  const PENG='<svg viewBox="0 0 60 60"><ellipse cx="30" cy="55" rx="16" ry="3.5" fill="#0003"/><g class="pbody"><ellipse cx="30" cy="34" rx="17" ry="20" fill="#2c2f4a"/><ellipse cx="30" cy="38" rx="11.5" ry="14" fill="#fff"/>'+
    '<path class="wingL" d="M14 30q-8 8-4 16q5-2 7-10z" fill="#2c2f4a"/><path class="wingR" d="M46 30q8 8 4 16q-5-2-7-10z" fill="#2c2f4a"/>'+
    '<circle cx="24" cy="25" r="3.4" fill="#fff"/><circle cx="36" cy="25" r="3.4" fill="#fff"/><circle cx="24.6" cy="25.4" r="1.9" fill="#1d1830"/><circle cx="36.6" cy="25.4" r="1.9" fill="#1d1830"/>'+
    '<path d="M26 30l4 4 4-4z" fill="#ffb347"/><ellipse cx="20" cy="31" rx="3" ry="1.8" fill="#ff9fbf" opacity=".7"/><ellipse cx="40" cy="31" rx="3" ry="1.8" fill="#ff9fbf" opacity=".7"/>'+
    '<path d="M18 40q12 6 24 0l-1 5q-11 5-22 0z" fill="#e8455a"/><path d="M38 42l6 8 3-2-5-7z" fill="#d43a4f"/>'+
    '<path d="M17 18q6-16 22-10q6 2 6 10" fill="#e8455a"/><rect x="15" y="16" width="27" height="5" rx="2.5" fill="#fff"/><circle cx="46" cy="18" r="3.5" fill="#fff"/>'+
    '<ellipse cx="23" cy="53" rx="5" ry="2.4" fill="#ffb347"/><ellipse cx="37" cy="53" rx="5" ry="2.4" fill="#ffb347"/></g></svg>';
  const pl=h('div',{class:'tub penguin',style:`width:${sz}px;height:${sz}px`});pl.innerHTML=PENG;board.append(pl);
  const fx=(i,kind)=>{const e=h('i',{class:'ice-fx '+kind,style:`left:${(i%C)*sz+sz/2}px;top:${(i/C|0)*sz+sz/2}px`});board.append(e);setTimeout(()=>e.remove(),800);};
  const say=()=>cx.say(`Movimientos: ${moves} de ${LIMIT} · Mínimo posible: ${OPT}`);
  const put=(instant)=>{pl.style.transform=`translate(${(pos%C)*sz}px,${(pos/C|0)*sz}px)`;cells.forEach((b,i)=>{const n=trail.get(i)||0;b.classList.toggle('trail',n>0);b.classList.toggle('crack1',n===1);b.classList.toggle('crack2',n>=2);});say();};
  function mv(d){if(over||busy)return;const[r,c]=slide([pos/C|0,pos%C],d),k=r*C+c;
    pl.dataset.dir=d;
    if(k===pos){G.sfx.bad();pl.classList.remove('bonk');void pl.offsetWidth;pl.classList.add('bonk');fx(pos,'stars');G.watch('bump');return;}
    const path=[];let[r0,c0]=[pos/C|0,pos%C];while(r0*C+c0!==k){r0+=DIR[d][0];c0+=DIR[d][1];path.push(r0*C+c0);}
    const brk=path.findIndex(i=>(trail.get(i)||0)>=2);
    if(brk>=0){const fallAt=path[brk];over=true;busy=true;pos=fallAt;pl.style.transitionDuration=(.09*(brk+1)+.12)+'s';pl.classList.add('sliding');put();
      setTimeout(()=>{cells[fallAt].classList.add('broken');fx(fallAt,'splash');pl.classList.add('dive');G.sfx.bad();G.watch('fall');
        setTimeout(()=>cx.lose('¡Crac! El hielo se rompió','El pingüino pasó tres veces por el mismo hielo y se fue al agua helada. El hielo con dos grietas no aguanta otra pasada: planea la ruta para no repetir tanto.'),900);},(.09*(brk+1)+.12)*1000);return;}
    if(path.some(i=>(trail.get(i)||0)===1))G.watch('thin');
    const dur=.09*path.length+.12;busy=true;pl.style.transitionDuration=dur+'s';pl.classList.add('sliding');
    path.forEach((i,n)=>setTimeout(()=>{trail.set(i,(trail.get(i)||0)+1);const b=cells[i];b.classList.add('snap');setTimeout(()=>b.classList.remove('snap'),300);fx(i,'shard');G.tone(1200-n*40,.03,'triangle',.03);put();},n*90+60));
    if(Math.random()<.3)G.watch('slide');if(moves===14)G.watch('far');if(path.length>=5)G.watch('long',{n:path.length});
    pos=k;moves++;G.tone(520,.12,'sine',.05);put();
    setTimeout(()=>{busy=false;pl.classList.remove('sliding');const hitRock=k!==goal;if(hitRock){pl.classList.remove('stop');void pl.offsetWidth;pl.classList.add('stop');fx(k,'puff');}
      if(pos===goal){over=true;pl.classList.add('dive');fx(goal,'splash');G.sfx.ok();G.watch('dive');setTimeout(cx.win,900);}
      else if(moves>=LIMIT){over=true;G.watch('limit');cx.lose('El pingüino se cansó',`Usaste ${moves} movimientos y el límite era ${LIMIT}. El camino más corto tenía ${OPT}. A veces hay que alejarse de la mantequilla para llegar a ella.`);}
      else if(moves===LIMIT-2)G.watch('almost_limit');},dur*1000);}
  if(window.__T)window.__T.st={rocks,start,goal,R,C,slide,mv:d=>mv(d),get busy(){return busy},get pos(){return pos},DIR};
  cx.host.append(board);const pad=G.dpad(mv,{repeat:false});cx.host.append(pad,h('p',{class:'tip'},'El pingüino se desliza hasta chocar. El hielo se agrieta cada vez que pasas: a la tercera, se rompe.'));
  cx.on(G.bindSwipe(board,mv,18));cx.on(G.bindKeys(mv));cx.on(()=>pad._stop());put();
};

/* ===== 21. OCARINA (Simon) ===== */
G.games.simon=cx=>{
  const L=cx.opts.len||10,F=[392,440,523,587,659,784],COL=['#6fbcff','#7de2c4','#ffd166','#ff9fb2','#b8a1ff','#ff8a5c'];
  const seq=Array.from({length:L},()=>rnd(6));if(window.__T)window.__T.st={seq,press:i=>press(i),get busy(){return busy},get k(){return k}};let k=1,input=[],busy=true,replays=4,mistakes=3,alive=true,started=false;
  const body=h('div',{class:'oca'});
  body.innerHTML='<svg viewBox="0 0 300 200"><path d="M40 118c0-48 52-86 112-86s108 36 108 82c0 38-46 62-106 62-70 0-114-22-114-58z" fill="#2b59c3" stroke="#3d3869" stroke-width="5"/><path d="M232 52l36-30 8 14-30 34z" fill="#3d73e0" stroke="#3d3869" stroke-width="5" stroke-linejoin="round"/><path d="M70 100c20-30 60-44 100-42" fill="none" stroke="#ffffff55" stroke-width="8" stroke-linecap="round"/></svg>';
  const pos=[[82,104],[138,76],[196,76],[104,138],[160,128],[216,128]];
  const btns=pos.map(([x,y],i)=>{const b=h('button',{class:'hole','aria-label':'Agujero '+(i+1),style:`left:${x/300*100}%;top:${y/200*100}%;--c:${COL[i]}`});b.addEventListener('click',()=>press(i));body.append(b);return b;});
  async function glow(i,d=380){btns[i].classList.add('on');G.tone(F[i],d/1000+.08,'sine',.2);G.tone(F[i]*2,d/1000,'sine',.04);await G.sleep(d);btns[i].classList.remove('on');await G.sleep(110);}
  async function play(){busy=true;input=[];const speed=Math.max(230,420-k*18);cx.say(`Escucha… Nota ${k} de ${L}`);await G.sleep(500);
    for(let i=0;i<k&&alive;i++)await glow(seq[i],speed);busy=false;cx.say(`Tu turno · Notas: ${k} de ${L} · Errores: ${3-mistakes}/3 · Repeticiones: ${replays}`);}
  async function press(i){if(busy||!started)return;glow(i,260);input.push(i);const n=input.length-1;
    if(input[n]!==seq[n]){mistakes--;G.sfx.bad();G.watch('wrong');if(mistakes<=0){busy=true;cx.lose('La ocarina desafinó','Intenta agrupar las notas en frases de tres.');return;}await G.sleep(500);play();return;}
    if(input.length===k){busy=true;if(k===L){G.sfx.ok();setTimeout(cx.win,600);return;}k++;if(k%3===0)G.watch('round',{k});await G.sleep(700);play();}}
  const again=h('button',{class:'btn sm',onclick:()=>{if(busy||replays<=0||!started)return;replays--;G.watch('replay');play();}},'Escuchar otra vez');
  const go=h('button',{class:'btn primary',onclick:()=>{G.audio();started=true;go.remove();play();}},'Empezar');
  cx.host.append(body,h('div',{class:'row'},go,again));cx.say(`Memoriza la melodía de ${L} notas.`);cx.on(()=>{alive=false;});
};

/* ===== 22. CUATRO EN LÍNEA contra la máquina ===== */
G.games.connect4=cx=>{
  const R=6,C=7,depth=cx.opts.depth||4;let g=Array.from({length:R},()=>Array(C).fill(0)),busy=false,over=false;
  const board=h('div',{class:'board c4'});const cols=[];
  for(let c=0;c<C;c++){const col=h('button',{class:'c4c','aria-label':'Columna '+(c+1)});for(let r=0;r<R;r++)col.append(h('b',{class:'c4k'}));col.addEventListener('click',()=>human(c));cols.push(col);board.append(col);}
  const drop=(gg,c,p)=>{for(let r=R-1;r>=0;r--)if(!gg[r][c]){gg[r][c]=p;return r;}return -1;};
  const win=(gg,p)=>{for(let r=0;r<R;r++)for(let c=0;c<C;c++)for(const[a,b]of[[0,1],[1,0],[1,1],[1,-1]]){let k=0;for(;k<4;k++){const y=r+a*k,x=c+b*k;if(y<0||x<0||y>=R||x>=C||gg[y][x]!==p)break;}if(k===4)return[r,c,a,b];}return null;};
  const score=gg=>{let s=0;for(let r=0;r<R;r++)if(gg[r][3]===2)s+=3;else if(gg[r][3]===1)s-=3;
    for(let r=0;r<R;r++)for(let c=0;c<C;c++)for(const[a,b]of[[0,1],[1,0],[1,1],[1,-1]]){const y=r+a*3,x=c+b*3;if(y<0||x<0||y>=R||x>=C)continue;let m=0,o=0;for(let k=0;k<4;k++){const v=gg[r+a*k][c+b*k];if(v===2)m++;else if(v===1)o++;}
      if(m&&o)continue;if(m===3)s+=5;else if(m===2)s+=2;if(o===3)s-=6;else if(o===2)s-=2;}return s;};
  function nega(gg,d,al,be,p){if(win(gg,2))return 1e5+d;if(win(gg,1))return-1e5-d;if(d===0)return(p===2?1:-1)*score(gg);
    let best=-1e9,any=false;for(const c of[3,2,4,1,5,0,6]){if(gg[0][c])continue;any=true;const r=drop(gg,c,p);const v=-nega(gg,d-1,-be,-al,3-p);gg[r][c]=0;if(v>best)best=v;if(best>al)al=best;if(al>=be)break;}return any?best:0;}
  function paint(){cols.forEach((col,c)=>[...col.children].forEach((k,r)=>{k.className='c4k'+(g[r][c]===1?' me':g[r][c]===2?' ai':'');}));}
  function end(w){over=true;const[r,c,a,b]=w;for(let k=0;k<4;k++)cols[c+b*k].children[r+a*k].classList.add('w4');}
  async function human(c){if(busy||over||g[0][c])return;busy=true;const r=drop(g,c,1);G.sfx.pop();paint();cols[c].children[r].classList.add('fall');
    const w=win(g,1);if(w){end(w);G.sfx.ok();setTimeout(cx.win,900);return;}
    if(g.every(row=>row.every(Boolean))){cx.lose('Empate','Prueba empezando por la columna central.');return;}
    cx.say('La máquina piensa…');await G.sleep(550);
    let sc=[];for(let k=0;k<C;k++){if(g[0][k]){sc.push(-1e9);continue;}const rr=drop(g,k,2);sc.push(win(g,2)?1e6:-nega(g,depth-1,-1e9,1e9,1));g[rr][k]=0;}
    const mx=Math.max(...sc);let ch=sc.map((v,i)=>[v,i]).filter(([v])=>v>=mx-(Math.random()<.18?6:0)&&v>-1e9).map(x=>x[1]);const cc=ch[rnd(ch.length)];
    const r2=drop(g,cc,2);G.tone(330,.1,'triangle',.1);paint();cols[cc].children[r2].classList.add('fall');
    const w2=win(g,2);if(w2){end(w2);G.sfx.bad();setTimeout(()=>cx.lose('La máquina ganó','Bloquea sus tres en línea y busca tus propias dobles amenazas.'),900);return;}
    if(g.every(row=>row.every(Boolean))){cx.lose('Empate','Prueba empezando por la columna central.');return;}
    busy=false;cx.say('Tu turno: toca una columna. Eres rojo.');}
  cx.host.append(board);cx.say('Tu turno: toca una columna. Eres rojo.');paint();
};

/* ===== 23. PALABRA (estuche de Animal Crossing) ===== */
G.games.wordle=cx=>{
  const W=(cx.opts.word||'FOSIL').toUpperCase(),n=W.length,T=cx.opts.tries||6;let row=0,cur='',over=false;
  const hint1=cx.opts.hint||'Se desentierra con la pala y se lo llevas al búho del museo.';
  const board=h('div',{class:'wd',style:`--n:${n}`}),tiles=[];
  for(let r=0;r<T;r++){tiles[r]=[];for(let c=0;c<n;c++){const t=h('div',{class:'wt'});tiles[r][c]=t;board.append(t);}}
  const kb=h('div',{class:'kb'}),state={};
  const ROWS=['QWERTYUIOP','ASDFGHJKLÑ','ZXCVBNM'];
  ROWS.forEach((s,i)=>{const r=h('div',{class:'kr'});if(i===2)r.append(h('button',{class:'kk wide',onclick:()=>key('ENTER')},'Enviar'));[...s].forEach(ch=>r.append(h('button',{class:'kk','data-k':ch,onclick:()=>key(ch)},ch)));if(i===2)r.append(h('button',{class:'kk wide',onclick:()=>key('DEL'),'aria-label':'Borrar'},'⌫'));kb.append(r);});
  function show(){for(let c=0;c<n;c++){tiles[row][c].textContent=cur[c]||'';tiles[row][c].classList.toggle('f',!!cur[c]);}}
  async function key(k){if(over)return;
    if(k==='DEL'){cur=cur.slice(0,-1);show();return;}
    if(k==='ENTER'){if(cur.length<n){cx.toast('Faltan letras');G.watch('short');return;}
      const res=Array(n).fill('a'),left={};[...W].forEach((ch,i)=>{if(cur[i]!==ch)left[ch]=(left[ch]||0)+1;});
      for(let i=0;i<n;i++)if(cur[i]===W[i])res[i]='c';
      for(let i=0;i<n;i++)if(res[i]!=='c'&&left[cur[i]]>0){res[i]='p';left[cur[i]]--;}
      over=true;for(let i=0;i<n;i++){await G.sleep(220);tiles[row][i].classList.add(res[i]);G.tone(300+i*70,.07,'triangle',.07);
        const kk=kb.querySelector(`[data-k="${cur[i]}"]`);if(kk){const rank={a:1,p:2,c:3};if(!state[cur[i]]||rank[res[i]]>rank[state[cur[i]]]){state[cur[i]]=res[i];kk.className='kk '+res[i];}}}
      over=false;G.watch('row',{g:res.filter(x=>x==='c').length});
      if(cur===W){over=true;G.sfx.ok();setTimeout(cx.win,600);return;}
      row++;cur='';if(row>=T){over=true;cx.lose('Se acabaron los intentos','La palabra era '+W+'.');return;}
      cx.say(row>=3?`Pista extra: empieza con ${W[0]}`:hint1);return;}
    if(cur.length<n&&/^[A-ZÑ]$/.test(k)){cur+=k;G.sfx.tap();show();}}
  const kd=e=>{if(e.key==='Enter')key('ENTER');else if(e.key==='Backspace')key('DEL');else{const u=e.key.toUpperCase();if(u.length===1)key(u);}};
  addEventListener('keydown',kd);cx.on(()=>removeEventListener('keydown',kd));
  cx.host.append(board,kb);cx.say(hint1);
};

/* ===== 24a. PESCA ===== */
G.games.fishing=cx=>{
  const W=Math.min(innerWidth-60,260),H=clamp(innerHeight-350,280,420),{bar=.27,speed=2.1,drain=.17,gain=.2}=cx.opts;
  const cv=h('canvas',{width:W*2,height:H*2,style:`width:${W}px;height:${H}px;touch-action:none`}),c=cv.getContext('2d');c.scale(2,2);
  const bh=H*bar;let by=H-bh,vy=0,fy=H/2,ty=H/2,tt=0,prog=.28,hold=false,raf=0,last=0,started=false,ended=false;
  const press=v=>()=>{hold=v;};const dn=e=>{e.preventDefault();hold=true;},up=()=>{hold=false;};
  cv.addEventListener('pointerdown',dn);addEventListener('pointerup',up);addEventListener('pointercancel',up);
  const kd=e=>{if(e.code==='Space'){e.preventDefault();hold=true;}},ku=e=>{if(e.code==='Space')hold=false;};addEventListener('keydown',kd);addEventListener('keyup',ku);
  function frame(ts){
    const dt=G.paused?0:Math.min(.05,(ts-(last||ts))/1000);last=ts;
    if(started&&!ended){
      vy+=(hold?-900:620)*dt*.9;vy=clamp(vy,-330,330);by+=vy*dt;
      if(by<0){by=0;vy=Math.max(0,vy)*-.2;}if(by>H-bh){by=H-bh;vy=-Math.abs(vy)*.35;}
      tt-=dt;if(tt<=0){ty=rnd(Math.floor(H-40))+20;tt=.5+Math.random()*.9;}
      fy+=(ty-fy)*Math.min(1,dt*speed*1.9);
      const inside=fy>by&&fy<by+bh;prog=clamp(prog+(inside?gain:-drain)*dt,0,1);
      cx.say(`Captura: ${Math.round(prog*100)}% · Mantén el pez dentro de la barra verde`);
      if(prog>=1){ended=true;G.sfx.ok();setTimeout(cx.win,500);}
      else if(prog<=0){ended=true;cx.lose('Se escapó el pez','Mantén pulsado para subir la barra y suelta para bajar. Anticípate al pez.');}}
    c.clearRect(0,0,W,H);
    const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#bfe6ff');g.addColorStop(1,'#4a9be0');c.fillStyle=g;c.fillRect(0,0,W-30,H);
    c.fillStyle='#ffffff55';for(let i=0;i<9;i++){c.beginPath();c.ellipse(20+(i*37)%(W-70),(i*61+ts/60)%H,6,2.4,0,0,7);c.fill();}
    c.fillStyle='rgba(111,229,110,.55)';c.strokeStyle='#2c9e3b';c.lineWidth=3;c.beginPath();c.roundRect(8,by,W-46,bh,10);c.fill();c.stroke();
    c.save();c.translate((W-30)/2,fy);c.fillStyle='#ff8a5c';c.beginPath();c.ellipse(0,0,19,10,0,0,7);c.fill();c.beginPath();c.moveTo(-17,0);c.lineTo(-30,-10);c.lineTo(-30,10);c.closePath();c.fill();c.fillStyle='#fff';c.beginPath();c.arc(9,-2,3.6,0,7);c.fill();c.fillStyle='#3d3869';c.beginPath();c.arc(10,-2,1.8,0,7);c.fill();c.restore();
    c.fillStyle='#fff';c.fillRect(W-24,0,18,H);c.fillStyle=prog>.55?'#35b88f':prog>.3?'#ffb100':'#ff6b9d';c.fillRect(W-24,H*(1-prog),18,H*prog);c.strokeStyle='#3d3869';c.lineWidth=3;c.strokeRect(W-24,0,18,H);
    raf=requestAnimationFrame(frame);}
  const wrap=h('div',{class:'board nopad'},cv);
  const veil=h('div',{class:'veil'},h('h3',{},'A pescar'),h('p',{},'Mantén pulsado para subir la barra, suelta para bajarla. Mantén al pez dentro hasta llenar el medidor.'),h('button',{class:'btn primary',onclick:()=>{G.audio();started=true;veil.remove();}},'Lanzar la caña'));
  wrap.append(veil);cx.host.append(wrap);cx.on(()=>{cancelAnimationFrame(raf);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);removeEventListener('keydown',kd);removeEventListener('keyup',ku);});
  raf=requestAnimationFrame(frame);
};

/* ===== 24b. FINAL: tres pruebas de la isla ===== */
G.games.finale=cx=>{
  const stages=[
    {game:'fishing',opts:{bar:.3,speed:2.1,drain:.16,gain:.21},name:'Prueba 1 de 3 · Pesca'},
    {game:'catcats',opts:{goal:15,time:25},name:'Prueba 2 de 3 · Gatitos de la isla'},
    {game:'match3',opts:{goal:800,moves:15},name:'Prueba 3 de 3 · Dulces del festival'}];
  let i=0,subs=[];const clean=()=>{subs.forEach(f=>{try{f();}catch(e){}});subs=[];};
  function run(){clean();cx.host.innerHTML='';document.querySelectorAll('.veil.lose').forEach(e=>e.remove());const st=stages[i];
    const sub=Object.assign({},cx,{opts:st.opts,say:t=>cx.say(st.name+' · '+t),on:fn=>subs.push(fn),
      win:()=>{if(i<stages.length-1){i++;cx.toast('¡Prueba superada!');G.sfx.ok();setTimeout(run,1000);}else cx.win();},
      lose:(t,m)=>cx.lose(t,m,run)});
    G.games[st.game](sub);}
  cx.on(clean);run();
};
})();
