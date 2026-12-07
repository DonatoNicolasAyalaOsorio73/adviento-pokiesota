/* ===== Juegos de mesa: palabras en el espejo (día 15) y el misterio del lingote (día 16) ===== */
(function(){
const h=G.h;const PK=a=>a[Math.floor(Math.random()*a.length)];const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const fmt=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
function timerLoop(cx,get,onTick){let last=performance.now(),raf=0,stop=false;const f=ts=>{if(stop)return;const dt=Math.min(.25,(ts-last)/1000);last=ts;if(!G.paused)onTick(dt);raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);cx.on(()=>{stop=true;cancelAnimationFrame(raf);});return()=>{stop=true;};}
function portrait(el,crit){G.A3.portraits([crit],180).then(([u])=>{el.style.backgroundImage=`url(${u})`;el.classList.add('ok');}).catch(()=>{});}
function confettiDom(host){const box=h('div',{class:'kconf'});for(let i=0;i<60;i++){const p=h('i',{style:`left:${Math.random()*100}%;background:${PK(['#ff6fae','#4fc3ff','#ffd23f','#7be07f','#b48cff'])};animation-delay:${Math.random()*.8}s;animation-duration:${1.8+Math.random()*1.4}s`});box.append(p);}host.append(box);}

/* =================== DÍA 15 · Palabras en el espejo empañado =================== */
const ROUNDS=[
  {letters:'TOALLA',targets:['TOALLA','TALLO','ALTA','LATA','ALTO','OLA'],bonus:['ALA','TALA','LOA','ATA'],story:'El primer espejo dice algo sobre lo que te secas en la cabeza…'},
  {letters:'SECARO',targets:['SECAR','ACERO','ROSCA','CERO','ROCA','CASO'],bonus:['ARCO','SACO','ASCO','OSAR','ROSA','CARO','CERA','SECO','ORCA','COSA','AROS','OCAS','CAOS'],story:'El segundo espejo está más empañado. Huele a champú de fresa.'},
  {letters:'ESPUMA',targets:['ESPUMA','PUMAS','PESA','MESA','SUMA','PASE'],bonus:['MUSA','SEPA','PUMA','ESA','SUPE','MAS','PUS','PESAS','MESAS','MAPES'],story:'El último espejo, el más grande. Dicen que guarda la palabra más suave del baño.'}];
G.games.words=cx=>{const o=cx.opts||{};let time=o.time||300,ri=0,found=new Set(),bonusF=new Set(),cur=[],ended=false,hints=0;
  const host=cx.host;const wrap=h('div',{class:'board kw'});host.append(wrap);
  const head=h('div',{class:'kw-head'}),face=h('div',{class:'kport'}),bub=h('div',{class:'kw-say'});head.append(face,bub);
  const mirror=h('div',{class:'kw-mirror'}),word=h('div',{class:'kw-word'}),wheel=h('div',{class:'kw-wheel'});
  const bDel=h('button',{class:'btn ghost sm'},'Borrar'),bMix=h('button',{class:'btn ghost sm'},'Mezclar'),bOk=h('button',{class:'btn primary sm'},'Escribir'),bHint=h('button',{class:'btn ghost sm'},'Pista −20 s');
  wrap.append(head,mirror,word,wheel,h('div',{class:'kw-btns'},bDel,bMix,bHint,bOk));
  portrait(face,{kind:'bunny',col:'#bfe0ff',belly:'#ffffff',ears:'round',snout:true,snoutCol:'#e6f2ff',nose:'#ff9fbf',hat:'bun',hair:'#ff9ec8',apron:'#ffffff'});
  const say=t=>{bub.textContent=t;bub.classList.remove('in');void bub.offsetWidth;bub.classList.add('in');};
  const status=()=>cx.say(`Espejo ${ri+1}/3 · Palabras ${[...found].filter(w=>ROUNDS[ri].targets.includes(w)).length}/${ROUNDS[ri].targets.length} · ⏱ ${fmt(time)}`);
  let letters=[];
  function build(){const R=ROUNDS[ri];found=new Set();bonusF=new Set();cur=[];letters=shuf(R.letters.split('').map((c,i)=>({c,i})));mirror.innerHTML='';
    R.targets.slice().sort((a,b)=>b.length-a.length).forEach(w=>{const row=h('div',{class:'kw-row','data-w':w});w.split('').forEach(()=>row.append(h('span',{class:'kw-t'})));mirror.append(row);});
    drawWheel();drawWord();say(R.story);status();}
  function drawWheel(){wheel.innerHTML='';const n=letters.length;letters.forEach((l,k)=>{const a=k/n*Math.PI*2-Math.PI/2,used=cur.includes(l);const b=h('button',{class:'kw-b'+(used?' used':''),style:`left:${50+Math.cos(a)*36}%;top:${50+Math.sin(a)*36}%`},l.c);
    b.onclick=()=>{if(ended||used)return;cur.push(l);G.tone(520+cur.length*60,.05,'triangle',.05);drawWheel();drawWord();};wheel.append(b);});}
  function drawWord(){word.innerHTML='';cur.forEach(l=>word.append(h('span',{class:'kw-l'},l.c)));if(!cur.length)word.append(h('span',{class:'kw-ph'},'Toca las burbujas'));}
  function reveal(w,cls='got'){const row=mirror.querySelector(`[data-w="${w}"]`);if(!row)return;[...row.children].forEach((s,i)=>setTimeout(()=>{s.textContent=w[i];s.classList.add(cls);},i*70));}
  bDel.onclick=()=>{cur.pop();drawWheel();drawWord();};bMix.onclick=()=>{letters=shuf(letters);drawWheel();G.tone(300,.08,'sine',.04);};
  bOk.onclick=()=>{if(ended||!cur.length)return;const w=cur.map(l=>l.c).join('');const R=ROUNDS[ri];cur=[];
    if(R.targets.includes(w)&&!found.has(w)){found.add(w);reveal(w);G.tone(880,.08,'sine',.07);G.tone(1175,.1,'sine',.06,.08);G.watch('word',{w});
      if(R.targets.every(t=>found.has(t)))setTimeout(nextRound,700);}
    else if(found.has(w)||bonusF.has(w)){say('Esa ya la escribiste. El espejo tiene memoria… y ahora piensa que te repites.');G.tone(300,.1,'triangle',.05);}
    else if(R.bonus.includes(w)){bonusF.add(w);time+=10;say(`«${w}» no estaba en el espejo, pero existe. ¡Diez segundos de regalo!`);G.tone(700,.08,'sine',.06);G.watch('bonus');}
    else{say(PK(['Eso no es una palabra. Bueno, en idioma de pato quizás.','El espejo se empañó más de la vergüenza.','Mmm… no. El espejo hizo «nop».']));G.tone(200,.15,'triangle',.06);word.classList.remove('shake');void word.offsetWidth;word.classList.add('shake');G.watch('wordbad');}
    drawWheel();drawWord();status();};
  bHint.onclick=()=>{if(ended)return;const R=ROUNDS[ri];const miss=R.targets.filter(t=>!found.has(t));if(!miss.length)return;const w=PK(miss);const row=mirror.querySelector(`[data-w="${w}"]`);const empty=[...row.children].map((s,i)=>[s,i]).filter(([s])=>!s.textContent);
    if(empty.length){const[s,i]=PK(empty);s.textContent=w[i];s.classList.add('hint');}time-=20;hints++;G.watch('hint',{n:hints});status();};
  function nextRound(){if(ri>=2){ended=true;stopT();confettiDom(wrap);G.tone(1046,.2,'triangle',.07);
      setTimeout(()=>G.dialog([{who:'Doña Espuma',t:'¡Los tres espejos brillan otra vez! Y mira: el vapor dibujó una toalla con orejitas largas.'},{who:'Doña Espuma',t:'Es la toalla mágica de los baños termales. Seca el pelo en un suspiro y deja olor a nube. Es tuya, Pokiesota.'},'Vocabulario de campeona. Yo solo sé decir «queso» en cuatro idiomas.','Ven a buscarme por la toalla. Prometo no usarla primero.'],{mood:'cheer',done:()=>cx.win()}),900);return;}
    ri++;G.dialog([{who:'Doña Espuma',t:PK(['¡Espejo limpio! Pasemos al siguiente, que el vapor no espera.','¡Qué rápido! El vapor ya se está poniendo celoso.'])},PK(['Una más y te nombran Reina del Diccionario.','El espejo se secó de la emoción. Sigue.'])],{mood:'cheer',done:build});}
  const veil=h('div',{class:'veil'},h('h3',{},'Palabras en el espejo empañado'),h('p',{},'Doña Espuma, la dueña de los baños termales, perdió las palabras de los tres espejos mágicos. Forma palabras con las burbujas de jabón para limpiar el vapor y ganar la toalla.'),
    h('button',{class:'btn primary',onclick:()=>{G.audio();veil.remove();G.dialog([{who:'Doña Espuma',t:'¡Ay, Pokiesota! El vapor de los baños se tragó las palabras de mis espejos mágicos.'},{who:'Doña Espuma',t:'Toca las burbujas en orden para formar una palabra y luego «Escribir». Si llenas los tres espejos, la toalla mágica será tuya.'},'Si inventas palabras, el espejo te juzga. Yo también.'],{mood:'cheer',done:()=>{build();started=true;}});}},'¡Empezar!'));
  wrap.append(veil);let started=false;
  const stopT=timerLoop(cx,null,dt=>{if(!started||ended)return;time-=dt;if(Math.floor(time)!==Math.floor(time+dt))status();if(time<=0){ended=true;cx.lose('El vapor ganó',`Limpiaste ${ri} de 3 espejos. Tip: empieza por las palabras cortas y usa «Mezclar» para ver las letras con otros ojos.`);}});
  window.__KW={get ri(){return ri;},ROUNDS,type:(w)=>{cur=[];const pool=letters.slice();for(const ch of w){const k=pool.findIndex(l=>l.c===ch);cur.push(pool.splice(k,1)[0]);}bOk.onclick();}};
};

/* =================== DÍA 16 · El misterio del lingote de oro =================== */
const SUS=[
 {id:'pingo',name:'Don Pingo',role:'el banquero',crit:{kind:'penguin',col:'#2c2a3a',belly:'#ffffff',beak:'#ffb02e',hat:'top',wings:true},
  confess:'Lo escondí yo… ¡para protegerlo! Bueno, no. Quería abrazarlo de noche. Es tan blandito…'},
 {id:'nuez',name:'Nuez',role:'la cajera',crit:{col:'#e0894a',belly:'#ffe3c4',ears:'pointy',tail:'squirrel',snout:true,snoutCol:'#ffe3c4',nose:'#5a3a2a'},
  confess:'¡Pensé que era una nuez dorada gigante! La iba a guardar para el invierno. Instinto de ardilla, señoría.'},
 {id:'ulises',name:'Ulises',role:'el guardia',crit:{col:'#a07a5a',belly:'#e8d4b8',beak:'#ffb02e',hat:'guard',bigEyes:1.4,wings:true},
  confess:'Me dormí en la guardia… y lo usé de almohada. Es el mejor cojín del banco. Perdón.'},
 {id:'misha',name:'Misha',role:'la contadora',crit:{col:'#9aa1b8',belly:'#e8ebf5',ears:'pointy',tail:'cat',glasses:true,snout:true,snoutCol:'#e8ebf5',nose:'#ff8fa6'},
  confess:'Los números no me cuadraban y me estresé. Lo apreté toda la tarde. Ahora estoy muy tranquila. Y culpable.'},
 {id:'pilon',name:'Pilón',role:'el duende goloso',crit:{col:'#74d462',belly:'#c8f0b0',ears:'goblin',hat:'santa'},
  confess:'¡Creí que era de chocolate! Le di un mordisco y era squishy. Mi dignidad sigue ahí adentro.'}];
const ROOMS=[{id:'boveda',name:'Bóveda',art:'la bóveda',d:'Paredes gruesas, puertas redondas y un eco que repite tus chismes.'},{id:'cocina',name:'Cocina',art:'la cocina',d:'Huele a chocolate caliente y a galletas recién robadas.'},{id:'oficina',name:'Oficina',art:'la oficina',d:'Montañas de papeles, una calculadora y un cactus estresado.'},{id:'biblio',name:'Biblioteca',art:'la biblioteca',d:'Libros polvorientos y un sillón que cruje cuando mientes.'},{id:'inver',name:'Invernadero',art:'el invernadero',d:'Plantas tropicales, calorcito y una regadera con cara de sospechosa.'}];
const HID=[{id:'tetera',name:'la tetera'},{id:'maceta',name:'la maceta'},{id:'sombrero',name:'el sombrero'},{id:'cajon',name:'el cajón'},{id:'bota',name:'la bota'}];
G.games.clue=cx=>{const o=cx.opts||{};let time=o.time||420,ended=false,tries=o.tries||3,started=false;
  const sol={s:PK(SUS),r:PK(ROOMS),h:PK(HID)};const innoS=shuf(SUS.filter(x=>x!==sol.s)),innoR=shuf(ROOMS.filter(x=>x!==sol.r)),innoH=shuf(HID.filter(x=>x!==sol.h));
  const clues=[];const C=(t,elim)=>clues.push({t,elim});
  C(`${innoS[0].name} y ${innoS[1].name} estuvieron jugando dominó en la garita toda la tarde. Nadie se movió, ni para ir al baño.`,[innoS[0].id,innoS[1].id]);
  C(`${innoS[2].name} tiene una coartada perfecta: estuvo en la peluquería. Hay fotos. Muchas fotos. Demasiadas fotos.`,[innoS[2].id]);
  C(`Las huellas junto a la caja fuerte son de patas grandotas. ${innoS[3].name} tiene patitas diminutas: no pudo ser.`,[innoS[3].id]);
  const cap1=t=>t[0].toUpperCase()+t.slice(1);const RT=[r=>`Alguien revisó ${r.art} de arriba abajo buscando galletas. Ahí no hay ningún lingote.`,r=>`En ${r.art} hubo una fiesta sorpresa toda la tarde. Si hubiera un lingote, alguien lo habría usado de micrófono.`,r=>`${cap1(r.art)} estuvo cerrad${r.id==='inver'?'o':'a'} con llave todo el día. La llave la tiene el gato del vecino, que no presta nada.`,r=>`En ${r.art} solo hay pelusas, dos botones y un calcetín triste. Nada dorado.`];
  innoR.forEach((r,i)=>C(RT[i](r),[r.id]));
  const HT=[x=>`${x.name[0].toUpperCase()+x.name.slice(1)} está llena hasta el borde. No cabe ni un suspiro, mucho menos un lingote.`,x=>`Alguien revisó ${x.name} con lupa y solo encontró polvo con forma de corazón.`,x=>`${x.name[0].toUpperCase()+x.name.slice(1)} tiene un agujero en el fondo. Lo que guardes ahí se cae. Descartado.`,x=>`${x.name[0].toUpperCase()+x.name.slice(1)} pertenece a la abuela Pingüina y nadie se atreve a tocarla.`];
  innoH.forEach((x,i)=>C(HT[i](x),[x.id]));
  const pos=shuf(SUS.slice());const roomOf={};ROOMS.forEach((r,i)=>roomOf[r.id]=pos[i]);
  const slots=[];ROOMS.forEach(r=>{slots.push({k:'search',r:r.id,n:0},{k:'search',r:r.id,n:1});});SUS.filter(s=>s!==sol.s).forEach(s=>slots.push({k:'talk',s:s.id}));
  const sl=shuf(slots);sl.forEach((s,i)=>s.clue=clues[i]||null);
  const got=[];const marks={};const NAME={};[...SUS,...ROOMS,...HID].forEach(x=>NAME[x.id]=x.name);const remaining=()=>{const l=(L)=>L.filter(x=>!marks[x.id]).length;return `Te quedan ${l(SUS)} sospechosos, ${l(ROOMS)} lugares y ${l(HID)} escondites posibles.`};const desc=c=>'Descarta: '+c.elim.map(e=>NAME[e]).join(' y ')+'.';
  const host=cx.host;const wrap=h('div',{class:'board kc'});host.append(wrap);
  const top=h('div',{class:'kc-top'}),grid=h('div',{class:'kc-grid'}),bar=h('div',{class:'kw-btns'});
  const bNote=h('button',{class:'btn ghost sm'},'Libreta'),bAcc=h('button',{class:'btn primary sm'},'Acusar');bar.append(bNote,bAcc);
  wrap.append(top,grid,bar);
  const say=(who,t)=>{top.innerHTML='';top.append(h('b',{},who),h('span',{},t));top.classList.remove('in');void top.offsetWidth;top.classList.add('in');};
  const status=()=>cx.say(`Pistas ${got.length}/${clues.length} · Acusaciones ${tries} · ⏱ ${fmt(time)}`);
  const PIC={};const pic=(id)=>{const d=h('div',{class:'kport sm'+(PIC[id]?' ok':'')});if(PIC[id])d.style.backgroundImage=`url(${PIC[id]})`;return d;};G.A3.portraits(SUS.map(x=>x.crit),180).then(us=>{SUS.forEach((x,i)=>PIC[x.id]=us[i]);if(!ended)drawGrid();}).catch(()=>{});
  function card(r){const s=roomOf[r.id];const left=sl.filter(x=>(x.k==='search'&&x.r===r.id&&!x.used)).length;
    const c=h('button',{class:'kc-room'},h('div',{class:'kc-rn'},r.name),h('div',{class:'kc-who'},pic(s.id),h('small',{},s.name)),h('small',{class:'kc-left'},left?`${left} rincones por revisar`:'Revisado'));
    c.onclick=()=>openRoom(r);return c;}
  function drawGrid(){grid.innerHTML='';ROOMS.forEach(r=>grid.append(card(r)));status();}
  function useSlot(x,who){x.used=true;time-=12;if(x.clue&&!got.includes(x.clue)){got.push(x.clue);x.clue.elim.forEach(e=>marks[e]=true);G.tone(880,.08,'sine',.07);const left=remaining();G.dialog([{who,t:x.clue.t},desc(x.clue)+' Ya lo taché en tu libreta.',left,PK(['Anótalo en la libreta. O en tu corazón. Mejor en la libreta.','Una pista más. Ya casi pareces detective. Te falta el sombrero.','Interesante… dijo DonaRta, sin entender nada.','Esto se pone bueno. Pásame las palomitas de queso.'])],{mood:'cheer'});G.watch('clue',{n:got.length});}
    else G.dialog([{who,t:PK(['Aquí no hay nada. Solo una pelusa con mucha personalidad.','Nada. Bueno, un botón. No es un lingote. Es un botón.','Revisaste todo y encontraste… tu propio reflejo. Bonito, pero inútil.'])},PK(['Perdiste doce segundos mirando pelusas. Valió la pena.','Los detectives también fallan. Yo fallo todo el tiempo.'])],{mood:'laugh'});drawGrid();}
  function openRoom(r){if(ended||!started)return;const s=roomOf[r.id];const sx=sl.filter(x=>x.k==='search'&&x.r===r.id&&!x.used);const tk=sl.find(x=>x.k==='talk'&&x.s===s.id);
    G.sheet&&0;const p=h('div',{class:'kc-panel'},h('h4',{},r.name),h('p',{},r.d),h('div',{class:'kc-who big'},pic(s.id),h('div',{},h('b',{},s.name),h('small',{},' '+s.role))));
    const bS=h('button',{class:'btn primary sm',disabled:!sx.length},sx.length?'Buscar pistas (−12 s)':'Ya revisaste todo'),bT=h('button',{class:'btn ghost sm'},`Interrogar a ${s.name} (−12 s)`),bX=h('button',{class:'btn ghost sm'},'Volver');
    const close=()=>{ov.remove();G.paused=!!document.querySelector('.sheet,.dlg');};
    bS.onclick=()=>{close();useSlot(sx[0],r.name);};
    bT.onclick=()=>{close();time-=12;if(s===sol.s){G.dialog([{who:s.name,t:PK(['¿Yo? Yo estaba… por ahí. Haciendo cosas. Normales. Muy normales.','¿Un lingote? ¿Qué es un lingote? Nunca he oído esa palabra. ¿Se come?','No vi nada, no oí nada y no apreté nada. ¿Por qué me miras así?'])},'Mmm. Eso sonó sospechoso. O nervioso. O las dos cosas.'],{mood:'laugh'});}
      else if(tk&&!tk.used){useSlot(tk,s.name);return;}else G.dialog([{who:s.name,t:'Ya te dije todo lo que sé. ¿Me vas a seguir mirando así de intenso?'}],{mood:'cheer'});drawGrid();};
    bX.onclick=close;p.append(h('div',{class:'kw-btns'},bS,bT),h('div',{class:'kw-btns'},bX));const ov=h('div',{class:'kc-ov'},p);wrap.append(ov);G.paused=true;}
  function notebook(){const rows=[['Sospechosos',SUS],['Lugares',ROOMS],['Escondites',HID]];const p=h('div',{class:'kc-panel'},h('h4',{},'Libreta de detective'),h('p',{},remaining()+' Las pistas tachan solas; también puedes tocar para tachar o destachar.'));
    rows.forEach(([t,list])=>{p.append(h('h5',{},t));const r=h('div',{class:'kc-chips'});list.forEach(x=>{const b=h('button',{class:'kc-chip'+(marks[x.id]?' x':'')},x.name);b.onclick=()=>{marks[x.id]=!marks[x.id];b.classList.toggle('x');};r.append(b);});p.append(r);});
    p.append(h('h5',{},`Pistas (${got.length})`));const ul=h('div',{class:'kc-log'});got.forEach(c=>ul.append(h('p',{},c.t+' ',h('b',{},desc(c)))));if(!got.length)ul.append(h('p',{},'Todavía nada. Busca en los cuartos.'));p.append(ul);
    const ov=h('div',{class:'kc-ov'},p);p.append(h('div',{class:'kw-btns'},h('button',{class:'btn primary sm',onclick:()=>{ov.remove();G.paused=!!document.querySelector('.sheet,.dlg');}},'Cerrar')));wrap.append(ov);G.paused=true;}
  function accuse(){if(ended||!started)return;const pick={};const p=h('div',{class:'kc-panel'},h('h4',{},'¿Quién, dónde y en qué?'));
    [['Sospechoso','s',SUS],['Lugar','r',ROOMS],['Escondite','h',HID]].forEach(([t,k,list])=>{p.append(h('h5',{},t));const r=h('div',{class:'kc-chips'});list.forEach(x=>{const b=h('button',{class:'kc-chip'+(marks[x.id]?' x':'')},x.name);b.onclick=()=>{pick[k]=x;r.querySelectorAll('.kc-chip').forEach(e=>e.classList.remove('sel'));b.classList.add('sel');};r.append(b);});p.append(r);});
    const hint=h('p',{class:'kc-hint'},'Elige uno de cada fila. Lo tachado ya fue descartado por las pistas.');p.append(hint);const go=h('button',{class:'btn primary sm'},'¡Acusar!'),cancel=h('button',{class:'btn ghost sm'},'Todavía no');const ov=h('div',{class:'kc-ov'},p);p.append(h('div',{class:'kw-btns'},cancel,go));wrap.append(ov);G.paused=true;
    const close=()=>{ov.remove();G.paused=!!document.querySelector('.sheet,.dlg');};cancel.onclick=close;
    go.onclick=()=>{if(!pick.s||!pick.r||!pick.h){hint.textContent='Elige las tres cosas: un sospechoso, un lugar y un escondite.';hint.classList.add('warn');return;}close();
      if(pick.s===sol.s&&pick.r===sol.r&&pick.h===sol.h){ended=true;G.tone(1046,.2,'triangle',.07);confettiDom(wrap);
        G.dialog([{who:sol.s.name,t:sol.s.confess},{who:'Don Pingo',t:`¡Caso resuelto! El lingote estaba en ${sol.h.name}, en ${sol.r.art}. La Pokiesota es la mejor detective del reino.`},{who:'Don Pingo',t:'Como recompensa, el lingote es tuyo. Es de oro… de oro squishy. El más valioso del banco.'},'Caso cerrado. Yo sabía desde el principio. Mentira, no tenía ni idea.','Ven a buscarme por tu lingote. Prometo no apretarlo antes.'],{mood:'cheer',done:()=>cx.win()});return;}
      tries--;time-=40;const ok=[pick.s===sol.s,pick.r===sol.r,pick.h===sol.h].filter(Boolean).length;
      if(tries<=0){ended=true;cx.lose('Caso sin resolver',`Acertaste ${ok} de 3. Era ${sol.s.name}, en ${sol.r.art}, dentro de ${sol.h.name}. Tip: tacha en la libreta todo lo que las pistas descartan.`);return;}
      const parts=[pick.s===sol.s?'el sospechoso':null,pick.r===sol.r?'el lugar':null,pick.h===sol.h?'el escondite':null].filter(Boolean);G.dialog([`¡Objeción! Acertaste ${ok} de 3.`,parts.length?`Acertaste ${parts.join(' y ')}. Lo demás está mal.`:'No acertaste nada. Ni el ratón del banco te cree.',`Te ${tries===1?'queda una acusación':'quedan '+tries+' acusaciones'} y cuarenta segundos menos. Busca las pistas que te faltan.`],{mood:'laugh'});status();};}
  bNote.onclick=notebook;bAcc.onclick=accuse;
  const veil=h('div',{class:'veil'},h('h3',{},'El misterio del lingote de oro'),h('p',{},'Alguien escondió el lingote del Banco del Polo. Revisa los cuartos, interroga a los sospechosos, tacha en tu libreta y acusa: quién fue, en qué cuarto y en qué escondite.'),
    h('button',{class:'btn primary',onclick:()=>{G.audio();veil.remove();G.dialog([{who:'Don Pingo',t:'¡Pokiesota! Esta mañana el lingote de oro del Banco del Polo desapareció de la bóveda.'},{who:'Don Pingo',t:'El culpable es uno de nosotros cinco. Está escondido en algún cuarto, dentro de algo. Cada búsqueda o interrogatorio cuesta tiempo.'},{who:'Don Pingo',t:'Tienes tres acusaciones. Si fallas las tres, el caso se cierra para siempre.'},'Y ojo: el culpable no da pistas. Da excusas. Muy malas, por cierto.'],{mood:'cheer',done:()=>{started=true;drawGrid();say('DonaRta','Toca un cuarto para entrar. La libreta es tu mejor amiga. Después de mí.');}});}},'¡Abrir el caso!'));
  wrap.append(veil);drawGrid();
  timerLoop(cx,null,dt=>{if(!started||ended)return;time-=dt;if(Math.floor(time)!==Math.floor(time+dt))status();if(time<=0){ended=true;cx.lose('Se acabó el tiempo',`El culpable escapó con el lingote. Era ${sol.s.name}, en ${sol.r.art}, dentro de ${sol.h.name}. Tip: busca primero en todos los cuartos y tacha lo que descartan las pistas.`);}});
  window.__KC={sol,sl,clues,roomOf,openRoom:id=>openRoom(ROOMS.find(r=>r.id===id)),accuse};
};
})();
