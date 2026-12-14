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
const ROOMART={
 boveda:'<svg viewBox="0 0 120 70"><rect width="120" height="70" fill="#5a6a8a"/><rect y="52" width="120" height="18" fill="#3d4a66"/><circle cx="60" cy="34" r="24" fill="#c9d3e6" stroke="#8a97b3" stroke-width="4"/><circle cx="60" cy="34" r="9" fill="#8a97b3"/><g stroke="#5a6a8a" stroke-width="3"><line x1="69" y1="34" x2="80" y2="34"/><line x1="51" y1="34" x2="40" y2="34"/><line x1="60" y1="25" x2="60" y2="14"/><line x1="60" y1="43" x2="60" y2="54"/></g><rect x="94" y="40" width="16" height="12" rx="2" fill="#ffd23f"/><rect x="10" y="40" width="14" height="12" rx="2" fill="#ffd23f" opacity=".5"/></svg>',
 cocina:'<svg viewBox="0 0 120 70"><rect width="120" height="70" fill="#ffd9b8"/><rect y="48" width="120" height="22" fill="#e8a878"/><rect x="14" y="26" width="38" height="26" rx="4" fill="#5a5a6a"/><circle cx="24" cy="30" r="4" fill="#ff6f4a"/><circle cx="42" cy="30" r="4" fill="#ff6f4a"/><path d="M72 30h22v16a8 8 0 0 1-8 8h-6a8 8 0 0 1-8-8z" fill="#ffffff"/><path d="M94 34a5 5 0 0 1 0 10" stroke="#fff" stroke-width="3" fill="none"/><path d="M78 24q3-6 0-10M86 24q3-6 0-10" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/><circle cx="104" cy="58" r="5" fill="#c8844a"/><circle cx="112" cy="60" r="4" fill="#c8844a"/></svg>',
 oficina:'<svg viewBox="0 0 120 70"><rect width="120" height="70" fill="#d6e4f5"/><rect y="50" width="120" height="20" fill="#9ab0cc"/><rect x="20" y="36" width="70" height="8" fill="#8a5a3c"/><rect x="26" y="44" width="6" height="16" fill="#6a4428"/><rect x="78" y="44" width="6" height="16" fill="#6a4428"/><rect x="30" y="22" width="14" height="14" fill="#fff"/><rect x="33" y="16" width="14" height="14" fill="#f4f4f4"/><rect x="56" y="24" width="16" height="12" rx="2" fill="#3d4a66"/><rect x="98" y="34" width="10" height="16" rx="5" fill="#3ea06a"/><rect x="96" y="48" width="14" height="8" fill="#c8844a"/></svg>',
 biblio:'<svg viewBox="0 0 120 70"><rect width="120" height="70" fill="#6a4a3a"/><rect x="8" y="26" width="104" height="3" fill="#3a2a20"/><rect x="8" y="46" width="104" height="3" fill="#3a2a20"/><g><rect x="10" y="10" width="7" height="16" fill="#e85d75"/><rect x="19" y="12" width="7" height="14" fill="#4a7ad0"/><rect x="28" y="9" width="7" height="17" fill="#3ea06a"/><rect x="37" y="11" width="7" height="15" fill="#ffd23f"/><rect x="46" y="10" width="7" height="16" fill="#c49cff"/><rect x="58" y="12" width="7" height="14" fill="#e85d75"/><rect x="67" y="9" width="7" height="17" fill="#4a7ad0"/><rect x="80" y="11" width="7" height="15" fill="#3ea06a"/><rect x="89" y="10" width="7" height="16" fill="#ffd23f"/><rect x="100" y="12" width="7" height="14" fill="#c49cff"/></g><g><rect x="12" y="30" width="7" height="16" fill="#4a7ad0"/><rect x="21" y="32" width="7" height="14" fill="#ffd23f"/><rect x="34" y="30" width="7" height="16" fill="#e85d75"/><rect x="43" y="31" width="7" height="15" fill="#3ea06a"/><rect x="60" y="30" width="7" height="16" fill="#c49cff"/><rect x="72" y="32" width="7" height="14" fill="#e85d75"/><rect x="90" y="30" width="7" height="16" fill="#4a7ad0"/></g><rect x="84" y="50" width="26" height="18" rx="6" fill="#a0503a"/><rect x="14" y="54" width="22" height="12" rx="2" fill="#f5ecd8"/></svg>',
 inver:'<svg viewBox="0 0 120 70"><rect width="120" height="70" fill="#c8f0e0"/><path d="M0 70V30L60 4l60 26v40z" fill="#e8fff6" stroke="#9adcc8" stroke-width="2"/><path d="M60 4v66M30 17v53M90 17v53" stroke="#9adcc8" stroke-width="2"/><g fill="#3ea06a"><ellipse cx="22" cy="54" rx="10" ry="14"/><ellipse cx="50" cy="56" rx="8" ry="12"/><ellipse cx="96" cy="52" rx="12" ry="16"/></g><rect x="70" y="52" width="14" height="10" rx="2" fill="#4fb6ff"/><path d="M84 54l8-4" stroke="#4fb6ff" stroke-width="3"/><circle cx="50" cy="44" r="4" fill="#ff6fae"/><circle cx="98" cy="38" r="4" fill="#ffd23f"/></svg>'};
const ARCHIVE=[
 {t:'La fundación del Banco del Polo',d:'Hace ciento doce inviernos, cuando el Polo todavía no tenía nombre, una familia de pingüinos encontró bajo el hielo un lingote dorado que no pesaba nada y se podía apretar como un cojín. Lo llamaron «el corazón tibio», porque quien lo abrazaba dejaba de sentir frío. Construyeron el banco alrededor de él, ladrillo de hielo por ladrillo de hielo, y lo pusieron en una bóveda redonda para que el calor no se escapara por las esquinas.',art:'<svg viewBox="0 0 120 60"><rect width="120" height="60" fill="#dff1ff"/><path d="M0 44h120v16H0z" fill="#b8d8f0"/><rect x="48" y="30" width="24" height="12" rx="4" fill="#ffd23f"/><g fill="#2c2a3a"><ellipse cx="26" cy="36" rx="8" ry="11"/><ellipse cx="92" cy="36" rx="8" ry="11"/></g><g fill="#fff"><ellipse cx="26" cy="38" rx="5" ry="8"/><ellipse cx="92" cy="38" rx="5" ry="8"/></g><g fill="#ffb02e"><path d="M33 33l5 2-5 2z"/><path d="M85 33l-5 2 5 2z"/></g></svg>'},
 {t:'El Gran Invierno',d:'Cuarenta años después llegó el Gran Invierno, que duró tres diciembres seguidos y congeló hasta los relojes. El bisabuelo de Don Pingo prestó el corazón tibio casa por casa, una noche a cada familia, y llevaba la cuenta en un cuaderno de tapas azules que todavía existe. Así nadie del Polo se congeló. Desde entonces el banco no presta dinero: presta calor, y cobra los intereses en galletas.',art:'<svg viewBox="0 0 120 60"><rect width="120" height="60" fill="#3a4a7a"/><g fill="#fff"><circle cx="10" cy="8" r="1.5"/><circle cx="40" cy="14" r="1.5"/><circle cx="70" cy="6" r="1.5"/><circle cx="100" cy="12" r="1.5"/><circle cx="22" cy="22" r="1.5"/><circle cx="88" cy="24" r="1.5"/></g><g fill="#ffe9a8"><rect x="14" y="34" width="20" height="16"/><rect x="50" y="30" width="20" height="20"/><rect x="86" y="34" width="20" height="16"/></g><g fill="#5a6a9a"><path d="M10 34l14-10 14 10z"/><path d="M46 30l14-10 14 10z"/><path d="M82 34l14-10 14 10z"/></g><rect x="56" y="38" width="8" height="5" fill="#ffd23f"/></svg>'},
 {t:'La regla de la bóveda',d:'Desde el Gran Invierno, la bóveda tiene una sola regla: el lingote no sale de ahí sin la firma de los cinco empleados. Por eso, si alguna vez desapareciera, el culpable tendría que ser uno de ellos. Y por eso, en ciento doce años, nunca había desaparecido… hasta esta mañana.',art:'<svg viewBox="0 0 120 60"><rect width="120" height="60" fill="#f5ecd8"/><g stroke="#3d4a66" stroke-width="2" fill="none"><path d="M14 20q8-8 16 0t16 0"/><path d="M14 32q8-8 16 0t16 0"/><path d="M14 44q8-8 16 0t16 0"/><path d="M64 20q8-8 16 0t16 0"/><path d="M64 32q8-8 16 0t16 0"/></g><circle cx="100" cy="46" r="9" fill="#e85d75"/><path d="M96 46l3 3 6-6" stroke="#fff" stroke-width="2" fill="none"/></svg>'}];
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
    function stamp(names){const st=h('div',{class:'kc-stamp'},h('small',{},'Descartado'),h('b',{},names.join(' · ')));wrap.append(st);G.tone(140,.12,'square',.05);setTimeout(()=>st.classList.add('out'),1500);setTimeout(()=>st.remove(),2100);}
  function archive(){let i=0;const p=h('div',{class:'kc-panel kc-arch'});const ov=h('div',{class:'kc-ov'},p);
    const draw=()=>{const A=ARCHIVE[i];p.innerHTML='';const art=h('div',{class:'kc-doc-art'});art.innerHTML=A.art;
      p.append(h('h4',{},'Archivo histórico del banco · '+(i+1)+'/'+ARCHIVE.length),art,h('h5',{},A.t),h('p',{class:'kc-doc'},A.d));
      const nx=h('button',{class:'btn primary sm'},i<ARCHIVE.length-1?'Siguiente página':'Cerrar el archivo');
      nx.onclick=()=>{if(i<ARCHIVE.length-1){i++;draw();G.tone(420,.06,'triangle',.04);}else{ov.remove();G.paused=!!document.querySelector('.sheet,.dlg');G.watch('archive');}};p.append(h('div',{class:'kw-btns'},nx));};
    draw();wrap.append(ov);G.paused=true;}

  function card(r){const s=roomOf[r.id];const left=sl.filter(x=>(x.k==='search'&&x.r===r.id&&!x.used)).length;
    const artEl=h('div',{class:'kc-art'});artEl.innerHTML=ROOMART[r.id]||'';const c=h('button',{class:'kc-room'},artEl,h('div',{class:'kc-rn'},r.name),h('div',{class:'kc-who'},pic(s.id),h('small',{},s.name)),h('small',{class:'kc-left'},left?`${left} rincones por revisar`:'Revisado'));
    c.onclick=()=>openRoom(r);return c;}
  function drawGrid(){grid.innerHTML='';ROOMS.forEach(r=>grid.append(card(r)));status();}
  function useSlot(x,who){x.used=true;time-=12;if(x.clue&&!got.includes(x.clue)){got.push(x.clue);x.clue.elim.forEach(e=>marks[e]=true);G.tone(880,.08,'sine',.07);stamp(x.clue.elim.map(e=>NAME[e]));const left=remaining();G.dialog([{who,t:x.clue.t},desc(x.clue)+' Ya lo taché en tu libreta.',left,PK(['Anótalo en la libreta. O en tu corazón. Mejor en la libreta.','Una pista más. Ya casi pareces detective. Te falta el sombrero.','Interesante… dijo DonaRta, sin entender nada.','Esto se pone bueno. Pásame las palomitas de queso.'])],{mood:'cheer'});G.watch('clue',{n:got.length});}
    else G.dialog([{who,t:PK(['Aquí no hay nada. Solo una pelusa con mucha personalidad.','Nada. Bueno, un botón. No es un lingote. Es un botón.','Revisaste todo y encontraste… tu propio reflejo. Bonito, pero inútil.'])},PK(['Perdiste doce segundos mirando pelusas. Valió la pena.','Los detectives también fallan. Yo fallo todo el tiempo.'])],{mood:'laugh'});drawGrid();}
  function openRoom(r){if(ended||!started)return;const s=roomOf[r.id];const sx=sl.filter(x=>x.k==='search'&&x.r===r.id&&!x.used);const tk=sl.find(x=>x.k==='talk'&&x.s===s.id);
    G.sheet&&0;const p=h('div',{class:'kc-panel'},h('h4',{},r.name),h('p',{},r.d),h('div',{class:'kc-who big'},pic(s.id),h('div',{},h('b',{},s.name),h('small',{},' '+s.role))));
    const bS=h('button',{class:'btn primary sm',disabled:!sx.length},sx.length?'Buscar pistas (−12 s)':'Ya revisaste todo'),bT=h('button',{class:'btn ghost sm'},`Interrogar a ${s.name} (−12 s)`),bX=h('button',{class:'btn ghost sm'},'Volver');
    const close=()=>{ov.remove();G.paused=!!document.querySelector('.sheet,.dlg');};
    bS.onclick=()=>{close();useSlot(sx[0],r.name);};
    bT.onclick=()=>{close();time-=12;if(s===sol.s){G.dialog([{who:s.name,t:PK(['¿Yo? Yo estaba… por ahí. Haciendo cosas. Normales. Muy normales.','¿Un lingote? ¿Qué es un lingote? Nunca he oído esa palabra. ¿Se come?','No vi nada, no oí nada y no apreté nada. ¿Por qué me miras así?'])},'Mmm. Eso sonó sospechoso. O nervioso. O las dos cosas.'],{mood:'laugh'});}
      else if(tk&&!tk.used){useSlot(tk,s.name);return;}else G.dialog([{who:s.name,t:'Ya te dije todo lo que sé. ¿Me vas a seguir mirando así de intenso?'}],{mood:'cheer'});drawGrid();};
    bX.onclick=close;p.append(h('div',{class:'kw-btns'},bS,bT));if(r.id==='biblio'){const bA=h('button',{class:'btn ghost sm'},'Leer el archivo histórico (gratis)');bA.onclick=()=>{close();archive();};p.append(h('div',{class:'kw-btns'},bA));}p.append(h('div',{class:'kw-btns'},bX));const ov=h('div',{class:'kc-ov'},p);wrap.append(ov);G.paused=true;}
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
        const endD=()=>G.dialog([{who:sol.s.name,t:sol.s.confess},{who:'Don Pingo',t:`¡Caso resuelto! El lingote estaba en ${sol.h.name}, en ${sol.r.art}. La Pokiesota es la mejor detective del reino.`},{who:'Don Pingo',t:'Como recompensa, el lingote es tuyo. Es de oro… de oro squishy. El más valioso del banco.'},'Caso cerrado. Yo sabía desde el principio. Mentira, no tenía ni idea.','Ven a buscarme por tu lingote. Prometo no apretarlo antes.'],{mood:'cheer',done:()=>cx.win()});
if(G.cine3d)G.cine3d([{bg:'bank',o:{gold:true},kicker:'Caso resuelto',title:sol.s.name,cam:1,chars:[{k:sol.s.id,spec:sol.s.crit,x:1.3,z:1.4,ry:-.5,name:sol.s.name},{k:'hero',x:-1.2,z:2.4,ry:.4,name:'Pokiesota'},{k:'donarta',x:-2.4,z:2,ry:.7,name:'DonaRta'}],lines:[
          `Cuando Pokiesota dijo los tres nombres en voz alta, ${sol.s.name}, ${sol.r.art}, ${sol.h.name}, el banco entero se quedó en silencio, y en ese silencio se oyó, muy bajito, un suspiro culpable.`,
          {who:sol.s.name,t:sol.s.confess},
          'Esa tarde el corazón tibio volvió a su estante de la bóveda, y Don Pingo escribió en el libro de la historia del banco una línea nueva, con letra temblorosa: «Año ciento doce. Lo encontró una detective de afuera».']}],endD);else endD();return;}
      tries--;time-=40;const ok=[pick.s===sol.s,pick.r===sol.r,pick.h===sol.h].filter(Boolean).length;
      if(tries<=0){ended=true;cx.lose('Caso sin resolver',`Acertaste ${ok} de 3. Era ${sol.s.name}, en ${sol.r.art}, dentro de ${sol.h.name}. Tip: tacha en la libreta todo lo que las pistas descartan.`);return;}
      const parts=[pick.s===sol.s?'el sospechoso':null,pick.r===sol.r?'el lugar':null,pick.h===sol.h?'el escondite':null].filter(Boolean);G.dialog([`¡Objeción! Acertaste ${ok} de 3.`,parts.length?`Acertaste ${parts.join(' y ')}. Lo demás está mal.`:'No acertaste nada. Ni el ratón del banco te cree.',`Te ${tries===1?'queda una acusación':'quedan '+tries+' acusaciones'} y cuarenta segundos menos. Busca las pistas que te faltan.`],{mood:'laugh'});status();};}
  bNote.onclick=notebook;bAcc.onclick=accuse;
  const veil=h('div',{class:'veil'},h('h3',{},'El misterio del lingote de oro'),h('p',{},'Alguien escondió el lingote del Banco del Polo. Revisa los cuartos, interroga a los sospechosos, tacha en tu libreta y acusa: quién fue, en qué cuarto y en qué escondite.'),
    h('button',{class:'btn primary',onclick:()=>{G.audio();veil.remove();
      const intro=()=>{G.dialog([{who:'Don Pingo',t:'El culpable es uno de nosotros cinco. Escondió el lingote en algún cuarto, dentro de algo. Cada búsqueda o interrogatorio te cuesta doce segundos.'},{who:'Don Pingo',t:'Tienes tres acusaciones. Si fallas las tres, el caso se cierra para siempre y el Polo pasa el invierno sin su corazón tibio.'},'Antes de empezar, una lección de detective. Corta, lo prometo.'],{mood:'cheer',done:lesson});};
      let seen=0;try{seen=localStorage.getItem('adv21intro');}catch(e){}
      if(!seen&&G.cine3d){try{localStorage.setItem('adv21intro','1');}catch(e){}const P={kind:'penguin',col:'#2c2a3a',belly:'#ffffff',beak:'#ffb02e',hat:'top',wings:true};
        G.cine3d([{bg:'bank',kicker:'Día 21',title:'El misterio del lingote de oro',cam:0,lines:[
          'El Banco del Polo no guarda dinero. Guarda una sola cosa: un lingote dorado que no pesa nada, que se puede apretar como un cojín y que, según los viejos del Polo, tiene adentro el calor de un verano entero.',
          'Lo encontró bajo el hielo una familia de pingüinos hace ciento doce inviernos, y desde el Gran Invierno, cuando lo prestaron casa por casa para que nadie se congelara, lo llaman «el corazón tibio».',
          'Esa mañana, cuando Don Pingo abrió la bóveda para darle los buenos días, como hacía todos los días a las siete en punto, el estante estaba vacío.']},
          {bg:'bank',cam:1,chars:[{k:'pingo',spec:P,x:.9,z:1.4,ry:-.5,name:'Don Pingo'},{k:'hero',x:-.8,z:2.6,ry:.4,name:'Pokiesota'},{k:'donarta',x:-2,z:2.2,ry:.7,name:'DonaRta'}],lines:[
          {who:'Don Pingo',t:'¡Pokiesota! El corazón tibio desapareció. En ciento doce años nunca había salido de la bóveda sin la firma de los cinco empleados.'},
          {who:'Don Pingo',t:'Así que fue uno de los cinco. Uno de mi propia familia del banco. Necesito a alguien de afuera, alguien que piense con calma.'},
          {who:'DonaRta',t:'Calma no tenemos mucha, pero lógica sí. Y una libreta. Vamos a resolver esto como los detectives de verdad: descartando.'}]},
          {bg:'bank',cam:1,chars:SUS.map((x,i)=>({k:x.id,spec:x.crit,x:-3.2+i*1.6,z:1.2,ry:0,name:x.name})),lines:[
          'Los cinco sospechosos se formaron frente al banco, cada uno con su cara de inocente bien ensayada: Don Pingo, el banquero; Nuez, la cajera; Ulises, el guardia; Misha, la contadora; y Pilón, el duende goloso que nadie recuerda haber contratado.',
          {who:'DonaRta',t:'Uno de ellos miente. Los otros cuatro dicen la verdad, aunque la digan raro. Nuestro trabajo: averiguar quién, en qué cuarto y dentro de qué.'}]}],intro);}
      else intro();}},'¡Abrir el caso!'));
  function lesson(){const chips=['A','B','C','D','E'].map((l,i)=>h('span',{class:'kc-dchip'+(i===3?' keep':' x'),style:`--d:${.5+i*.45}s`},l));
    const p=h('div',{class:'kc-panel kc-lesson'},h('h4',{},'Lección de detective: el método del descarte'),
      h('p',{},'Hay 5 sospechosos, 5 cuartos y 5 escondites. Solo una combinación es la verdadera.'),
      h('div',{class:'kc-demo'},...chips),
      h('p',{},'Cada pista dice quién NO fue, dónde NO está o en qué NO lo guardaron. Tacha eso en tu libreta. Cuando en cada fila quede uno solo, esa es la respuesta.'),
      h('p',{class:'kc-hint'},'Consejo: el culpable nunca te da una pista; te da una excusa. Y en la biblioteca está el archivo histórico del banco, por si quieres saber de dónde salió el lingote.'));
    const ov=h('div',{class:'kc-ov'},p);const ok=h('button',{class:'btn primary sm'},'¡Entendido, a investigar!');
    ok.onclick=()=>{ov.remove();G.paused=false;started=true;drawGrid();say('DonaRta','Toca un cuarto para entrar. La libreta es tu mejor amiga. Después de mí.');};p.append(h('div',{class:'kw-btns'},ok));wrap.append(ov);G.paused=true;}

  wrap.append(veil);drawGrid();
  timerLoop(cx,null,dt=>{if(!started||ended)return;time-=dt;if(Math.floor(time)!==Math.floor(time+dt))status();if(time<=0){ended=true;cx.lose('Se acabó el tiempo',`El culpable escapó con el lingote. Era ${sol.s.name}, en ${sol.r.art}, dentro de ${sol.h.name}. Tip: busca primero en todos los cuartos y tacha lo que descartan las pistas.`);}});
  window.__KC={sol,sl,clues,roomOf,openRoom:id=>openRoom(ROOMS.find(r=>r.id===id)),accuse};
};
})();
