/* ===== DonaRta, el director bromista =====
   Observa todo: dónde tocas, cuánto tardas, si tocas como loca, si te equivocas seguido.
   Se burla discreto (burbuja) o en tu cara (aparece gigante), y una vez por día te hace
   una oferta con «Sí» y «No» que se intercambian cuando vas a tocarlas. */
(function(){
const h=G.h,$=s=>document.querySelector(s),PK=a=>a[Math.floor(Math.random()*a.length)];
const C=()=>G.ctl||{};
const playing=()=>{const p=$('#play');return p&&!p.hidden&&C().cur&&!C().won;};
const busy=()=>!!document.querySelector('.sheet,.dlg:not(.out),.veil.lose,.drx');
const started=()=>!document.querySelector('#stage .veil:not(.lose)');
const status=()=>{const t=(($('#status')||{}).textContent||'').split('·')[0].trim();return t.length>34?'':t;};
const game=()=>(C().cur||{}).game,title=()=>(C().cur||{}).title||'este reto';
const fresh=a=>{try{return C().fresh(a)||null;}catch(e){return null;}};
const tone=(f,d,t,v,w)=>{try{G.tone(f,d,t,v,w);}catch(e){}};
const laugh=()=>[660,560,700,590,760].forEach((f,i)=>tone(f,.09,'triangle',.07,i*.1));

/* ---------- Frases por juego (cada una sale una sola vez en toda la aventura) ---------- */
const IDLE={
 adv2:['La máscara sigue suelta y tú admiras el empedrado. Es buen empedrado, eso sí.','Los niños enmascarados siguen escondidos. Ya casi les da pena que nadie los busque.','Si no sabes por dónde seguir, el Mascarero tiene pistas. Para eso está.'],
 catcats:['Los gatitos se asoman, se aburren y se vuelven a esconder. Igual que tú, al parecer.','Un gatito acaba de bostezar. Por tu culpa.'],
 runner:['El hámster está trotando en el mismo puesto esperándote. Le van a salir músculos de tanto esperar.','El hámster ya se comió todas las semillas del bolsillo mientras decidías.'],
 darkmaze:['El gato negro sigue encerrado mientras tú contemplas la oscuridad. Muy poético. Muy inútil.','Las sombras se acercan cuando no te mueves. Te lo digo porque te quiero.'],
 dnd:['El monstruo está esperando su turno con los brazos cruzados. Hasta él se aburrió.','Los dados no se lanzan solos. Bueno, en mi casa sí, pero porque hay corriente.'],
 rushhour:['Don Quesito se está derritiendo mientras piensas. Gota a gota. Como mi paciencia.','Ningún bloque se mueve con la mirada. Lo intenté toda la mañana.'],
 adv6:['Tu personaje está ahí parado como estatua en el taller. La Hada te mira raro.','Los cartuchos mágicos no vienen solos, Pokiesota. Tienen pereza, como tú.'],
 match3:['Los chocolates se están derritiendo de la espera. Literalmente, es el nombre del juego.','Mueve un chocolate. Cualquiera. Hasta yo juego mejor y no tengo dedos largos.'],
 sokoban:['La rata está sentada en un queso esperando instrucciones. No te preocupes, se lo está comiendo.','Los quesos no se empujan solos. Lo sé porque lo he intentado con la mente.'],
 adv9:['El Viento del Norte se ríe desde arriba porque no te mueves. Y yo con él.','El Sastre Topo ya se tomó tres chocolates calientes esperando.'],
 monkeys:['Los monitos están cantando solos sin ti. Y desafinan.','Los plátanos se caen y tú quietecita. Los monos ya armaron un sindicato.'],
 adv11:['El caldero sigue hirviendo y tú pensando. El slime ya empezó a sospechar que no tienes plan.','La bruja te está mirando con cara de «querida, el tiempo corre».'],
 rhythm:['El ritmo no espera, Pokiesota. El flan sigue bailando sin ti.','Si no tocas, la canción se queda sola. Y llora en compás de cuatro.'],
 breakout:['La bola está esperando que la lances. Lleva ahí tanto que ya tiene nombre: Pancha.','Las máscaras se están riendo de ti. Bueno, siempre tienen esa cara, pero ahora más.'],
 adv14:['Las plantas tienen sed y tú contemplando el horizonte. Muy granjera. Muy lenta.','Un cuervo acaba de anotar tu nombre en su libreta de «presas fáciles».'],
 words:['El vapor se está comiendo las letras mientras piensas. Escribe algo, aunque sea «ola».','¿Estás buscando la palabra perfecta? A veces la perfecta es la más corta.'],
 clue:['Los sospechosos se están poniendo nerviosos. Bueno, uno más que los otros. Jejeje.','Un buen detective no se queda mirando la libreta. Bueno, sí, pero no tanto.'],
 dial:['La nevera de limonada no se abre con suspiros. Lo probé el año pasado.','El acertijo sigue ahí, esperando. Los acertijos tienen mucha paciencia. Yo no.'],
 shield:['Tu escudo está brillando de los nervios. Y tú quieta. Muy valiente. O muy dormida.'],
 adv19:['Las ovejas soñadoras se están quedando dormidas solas… fuera del corral. Ese no era el plan.','Una pesadilla bostezó. De aburrimiento. Mírate.'],
 simon:['La ocarina no se toca sola. Bueno, una vez sí, pero era un fantasma.','La melodía se te está olvidando. Lo sé porque a mí también.'],
 ice:['El pingüino se está congelando de la espera. Bueno, ya estaba congelado. Pero más.','El hielo cruje de aburrimiento. Mueve al pingüino, que se pone triste.'],
 story:['Las lámparas de San Lucerito no se encienden solas. Bueno, en el cuento sí, pero necesitan que leas.'],
 wordle:['Las letras están esperando. Escribe cualquier palabra de cinco letras. «QUESO», por ejemplo. Es un buen comienzo.'],
 epic:['La Navidad no se salva sola, heroína. Y el villano no va a esperar a que termines de pensarlo.']};
const MASH=[d=>`¡${d.n} toques en ${d.s} segundos! ¿Le estás haciendo masajes a la pantalla?`,d=>`${d.n} toques seguidos. El celular me escribió pidiendo ayuda.`,d=>`${d.n} toques. La pantalla no tiene puntos débiles, por si buscabas uno.`,d=>`Calma, calma. ${d.n} toques en ${d.s} segundos no te hacen ganar más rápido. Solo te hacen ver más chistosa.`];
/* tocar como loca solo tiene sentido como burla en juegos de pensar, no en los de reflejos */
const MASHG={
 dnd:[d=>`${d.n} toques en dos segundos. Los dados no ruedan más rápido porque los apures, y el monstruo sigue esperando su turno.`],
 rushhour:[d=>`${d.n} toques seguidos. Don Quesito no se mueve a golpes: arrastra las piezas, con cariño.`],
 sokoban:[d=>`${d.n} toques seguidos. La rata se mareó. Los quesos se empujan pensando, no a lo loco.`],
 match3:[d=>`${d.n} toques en dos segundos. Los chocolates se derriten más rápido si los apachurras así.`],
 words:[d=>`${d.n} toques seguidos en las letras. El espejo no adivina palabras por cantidad.`],
 clue:[d=>`${d.n} toques seguidos. Un detective no golpea las puertas, Pokiesota. Las investiga.`],
 dial:[d=>`${d.n} toques seguidos a los candados. La nevera de limonada no se abre a la fuerza.`],
 wordle:[d=>`${d.n} toques seguidos al teclado. La palabra secreta no sale a la suerte.`],
 ice:[d=>`${d.n} toques seguidos. El pingüino se marea. En el hielo cada movimiento cuenta.`],
 simon:[d=>`${d.n} notas en dos segundos. Eso no es una melodía, es un pingüino pisando la ocarina.`],
 story:[d=>`${d.n} toques seguidos. Las historias se leen, no se aplauden. Bueno, al final sí.`]};
const DEAD=[d=>`Tocaste ${d.where}. Ahí no hay nada. Solo mis migajas de queso.`,d=>`¿Por qué tocas ${d.where}? Ese no es el juego. El juego está en el centro, mi amor.`,d=>`Tocaste ${d.where} tres veces. Yo también busco cosas donde no están. Las llaves, por ejemplo.`];
const CONF=[d=>`Tres errores en ${d.s} segundos. ¿Estás confundida o es una estrategia secreta que no entiendo?`,d=>`Voy contando: ${d.n} errores seguidos en «${d.t}». Respira. Bebe agua. Después vuelve a equivocarte, pero con calma.`,d=>`Error, error, error. Si fuera una canción ya tendría coro.`];
const SLOW=[d=>`Llevas ${d.s} segundos sin hacer nada en «${d.t}». ${d.st?'Vas en «'+d.st+'». ':''}¿Me estás ignorando?`,d=>`${d.s} segundos de silencio. ${d.st?'«'+d.st+'» no avanza solo. ':''}Voy a empezar a contar ovejas.`,d=>`Hola, ¿hay alguien? Hace ${d.s} segundos que no tocas nada. Ya me comí medio queso de la ansiedad.`];

/* ---------- DonaRta gigante en tu cara ---------- */
let lastBig=0,lastSmall=0;
function big(text,mood='laugh',ms=0){if(busy()||Date.now()-lastBig<35000)return false;lastBig=Date.now();
  const bd=h('div',{class:'buddy drx-face'});bd.innerHTML=window.G_BUDDY||'';bd.dataset.mood=mood;
  const ov=h('div',{class:'sheet drx'},h('div',{class:'drx-box'},bd,h('div',{class:'drx-bubble'},h('b',{},'DonaRta'),h('p',{},text),h('small',{},'Toca para seguir'))));
  const close=()=>{if(ov._c)return;ov._c=1;ov.classList.add('out');setTimeout(()=>{ov.remove();C().syncPause&&C().syncPause();},260);};
  ov.addEventListener('pointerdown',e=>{e.stopPropagation();if(Date.now()-ov._t>500)close();});ov._t=Date.now();
  document.body.append(ov);C().syncPause&&C().syncPause();if(mood==='laugh')laugh();else tone(520,.1,'sine',.07);G.shake&&G.shake();return true;}
function small(text,mood='laugh'){if(busy()||Date.now()-lastSmall<7000)return;lastSmall=Date.now();G.talk&&G.talk(text,mood,4200);}
function say(list,data,bigOne,m){let t=null;for(const f of list){const v=typeof f==='function'?f(data):f;if(fresh([v])){t=v;break;}}if(!t)return;m=m||['laugh','smug','laugh'][Math.floor(Math.random()*3)];if(bigOne)big(t,m);else small(t,m);}

/* ---------- Observación de toques ---------- */
let lastIn=Date.now(),taps=[],dead=[],bads=[],idleLevel=0,offerAt=0,offered={},lastBadBurst=0;
addEventListener('pointerdown',e=>{if(!playing())return;const now=Date.now();lastIn=now;idleLevel=0;
  if(busy())return;
  taps.push(now);taps=taps.filter(t=>now-t<1800);
  if(taps.length>=11&&started()&&MASHG[game()]&&!(e.target.closest&&e.target.closest('.bk-tap,.st-tap'))){const n=taps.length;taps=[];say(MASHG[game()].concat(MASH),{n,s:'dos'},Math.random()<.4,'shock');}
  const tg=e.target;const inGame=tg.closest&&tg.closest('#stage,.dpad,.a3-btn,.a3-joy,.joy,.btn,button,input,.talkbox,.toast,#tree');
  if(!inGame&&tg.closest&&!tg.closest('.talkbox,#mute,.back,header')){const r=innerHeight,y=e.clientY,x=e.clientX;const where=y<r*.25?'arriba, en el título':y>r*.82?'abajo, donde no hay nada':x<innerWidth/2?'el borde izquierdo':'el borde derecho';
    dead.push(now);dead=dead.filter(t=>now-t<6000);if(dead.length>=3){dead=[];say(DEAD,{where},false,'smug');}}
},true);
addEventListener('keydown',()=>{lastIn=Date.now();idleLevel=0;},true);
let mvT=0;addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch'){const n=Date.now();if(n-mvT>300){mvT=n;lastIn=n;idleLevel=0;}}},true);
const NOIDLE=new Set(['story','epic','adv2','adv6','adv9','adv11','adv14','adv19']);const THINK=new Set(['clue','words','dial','wordle','dnd','sokoban','rushhour','ice']);
/* errores seguidos: escucha los eventos de los juegos */
const BAD=new Set(['seen','shell_bad','mini_hit','wave_hit','dive_hit','lantern_bad','bad','wrong','hit','miss2','decoy','dog','fumble','wordbad','fall','nightmare','crow_ate','limit','hurt','lost']);
const ERRW={adv2:'picotazos de máscara y faroles equivocados',catcats:'cosas que no eran gatos',runner:'golpes',darkmaze:'sustos con las sombras',dnd:'golpes recibidos',sokoban:'empujones contra la pared',monkeys:'golpes con copos y carámbanos',breakout:'bolas perdidas',
  shield:'ataques que te dieron',simon:'notas equivocadas',ice:'chapuzones',words:'palabras que no existen',dial:'combinaciones fallidas',adv14:'sandías mordidas por cuervos',adv19:'pesadillas que te tocaron'};
const SEC=s=>s<=1?'un segundo':s+' segundos';
const CONFG=[d=>`${d.n} ${d.w} en ${SEC(d.s)} en «${d.t}». ¿Estás confundida o es una estrategia secreta que no entiendo?`,d=>`Voy contando: ${d.n} ${d.w} en ${SEC(d.s)}. Respira, bebe agua y vuelve a intentarlo con calma.`,d=>`${d.w[0].toUpperCase()+d.w.slice(1)}: ${d.n} en ${SEC(d.s)}. Si fuera una canción ya tendría coro.`];
const w0=G.watch;G.watch=function(evt,data){try{if(playing()&&BAD.has(evt)&&!(game()==='catcats'&&evt==='hit')){const now=Date.now();bads.push(now);bads=bads.filter(t=>now-t<12000);if(bads.length>=3){const s=Math.round((now-bads[0])/1000)||1;bads=[];lastBadBurst=now;if(!busy()){const w=ERRW[game()];if(w)say(CONFG,{s,n:3,w,t:title()},Math.random()<.5,'laugh');return;}}}}catch(e){}return w0.apply(this,arguments);};
/* tiempo quieta */
let lastSt='';setInterval(()=>{const cs=status();if(cs!==lastSt){lastSt=cs;lastIn=Date.now();idleLevel=0;}},700);
setInterval(()=>{if(!playing()||busy()){lastIn=Math.max(lastIn,Date.now()-9000);return;}const s=Math.round((Date.now()-lastIn)/1000);
  if(NOIDLE.has(game())){maybeOffer();return;}
  const lim=THINK.has(game())?25:14;
  if(s>=lim&&idleLevel===0){idleLevel=1;const L=IDLE[game()]||[];const pick=L.find(x=>fresh([x])===x);if(pick)small(pick,'laugh');else say(SLOW,{s,t:title(),st:status()},false,'smug');}
  else if(s>=(THINK.has(game())?60:32)&&idleLevel===1){idleLevel=2;say(SLOW,{s,t:title(),st:status()},!THINK.has(game()),THINK.has(game())?'smug':'angry');}
  maybeOffer();},1000);

/* ---------- La oferta tramposa: «Sí» y «No» que se intercambian ---------- */
const OFFERS=[
 {q:'¿Quieres una pista secreta?',yes:()=>{const hint=(window.HINTS_ALL||{})[game()];return hint?['¡Pista de verdad! '+hint,'No te acostumbres. Mañana te cobro en queso.']:['La pista secreta es… ¡ganar! Jajaja. Bueno, en serio: lee bien las reglas de arriba.','De nada. Acepto pagos en queso.'];},no:['¿No? Qué orgullosa. Me gusta. Igual me río un poquito.']},
 {q:'¿Le bajo la dificultad un poquito?',yes:()=>['Listo, la bajé…','…a la altura de mi respeto por ti si aceptas ayuda. Jajaja. No bajé nada. Sigue.'],no:['¡Eso! Una heroína no pide rebajas. Excepto en diciembre.']},
 {q:'¿Hacemos una pausa para un abrazo de ratón?',yes:()=>['¡Abrazo apretado! Huele a queso y a cariño.','Listo. Ahora sí, a ganar.'],no:['¿Nooo? Me dolió. Me voy a mi ratonera a llorar. Bueno, sigue jugando.']},
 {q:'¿Quieres que te diga qué estás haciendo mal?',yes:()=>{const hint=(window.HINTS_ALL||{})[game()];return [`Todo. Jajaja. No, en serio${status()?', vas en «'+status()+'»':''}.`,hint?'Mi consejo: '+hint:'Lee otra vez la regla de arriba. Ahí está el truco, te lo juro por mi queso.'];},no:['¿No quieres saber? Respetable. Los grandes héroes también entran a ciegas a las mazmorras.']},
 {q:'¿Te rindes? Te doy el regalo ya mismo.',trap:true,no:['Bien hecho. Eso era una trampa. Y tú la esquivaste. Qué rabia.']}];
function maybeOffer(){if(window.__NOOFFER)return;const cur=C().cur;if(!cur||!started()||busy())return;const d=cur.d;const st=C().state||{};if(offered[d]||(st.easy&&st.easy[d]))return;
  const fails=(st.fails&&st.fails[d])||0,stuck=Date.now()-lastIn>20000,struggling=Date.now()-lastBadBurst<15000;
  if(!(fails>=1||struggling||stuck))return;
  if(!offerAt)offerAt=Date.now()+(6000+Math.random()*9000);if(Date.now()<offerAt)return;offered[d]=1;offerAt=0;
  const O=PK(OFFERS.filter(o=>!o.trap||!(st.done&&st.done[d])));offer(O);}
function offer(O){const bd=h('div',{class:'buddy drx-face sm'});bd.innerHTML=window.G_BUDDY||'';bd.dataset.mood='smug';
  const p=h('p',{},O.q);const yes=h('button',{class:'btn primary'},'Sí'),no=h('button',{class:'btn ghost'},'No');const row=h('div',{class:'sheet-btns drx-row'},yes,no);
  const ov=h('div',{class:'sheet drx'},h('div',{class:'drx-box offer'},bd,h('div',{class:'drx-bubble'},h('b',{},'DonaRta'),p,row)));
  let dodges=1+Math.floor(Math.random()*2);const TAUNT=['Jajaja, ¿a dónde ibas?','¡Uy! Se movió solito. Qué raro.','Jijiji. Los botones me hacen caso a mí.'];
  const dodge=e=>{if(dodges<=0)return false;dodges--;e.preventDefault();e.stopPropagation();e.currentTarget._block=Date.now();[yes.textContent,no.textContent]=[no.textContent,yes.textContent];[yes.className,no.className]=[no.className,yes.className];swapped=!swapped;p.textContent=O.q+' '+TAUNT[dodges%TAUNT.length];laugh();bd.dataset.mood='laugh';return true;};
  let swapped=false;
  const close=()=>{ov.classList.add('out');setTimeout(()=>{ov.remove();C().syncPause&&C().syncPause();},220);};
  const choose=isYesBtn=>{const saidYes=swapped?!isYesBtn:isYesBtn;close();setTimeout(()=>{
      if(saidYes&&O.trap){C().giftTrap&&C().giftTrap();return;}
      const pages=saidYes?O.yes():O.no;G.dialog(pages,{mood:saidYes?'cheer':'laugh'});},260);};
  [yes,no].forEach(b=>{b.addEventListener('pointerdown',e=>{if(dodge(e))return;},true);b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')dodge(e);});b.addEventListener('click',e=>{e.stopPropagation();if(Date.now()-(b._block||0)<450)return;choose(b===yes);});});
  document.body.append(ov);C().syncPause&&C().syncPause();tone(700,.08,'triangle',.06);tone(900,.08,'triangle',.06,.1);}
try{for(const g in IDLE)if(/^adv/.test(g)&&window.DLG&&DLG[g]&&DLG[g].ev)DLG[g].ev.idle=IDLE[g].slice();}catch(e){}
G.drx={big,small,offer:i=>offer(OFFERS[i||0]),OFFERS};
/* pistas de todos los juegos para la oferta */
window.HINTS_ALL=Object.assign({adv2:'plaza: faroles en orden sol (amarillo), hoja (verde), corazón (rojo), cielo (azul). Callejón: avanza cuando el centinela te dé la espalda. Taller: sigue un solo sombrero. Azotea: sal del círculo rojo y salta las ondas.',adv6:'si una caja queda pegada a la pared, usa «Acción» para jalarla.',adv9:'el niño topo tiene un hilo: busca su botón dorado en los muñecos de nieve.',adv11:'lo alto del estante se alcanza subiendo a la caja.',adv14:'riega apenas veas la gotita azul y espanta a los cuervos corriendo hacia ellos.',adv19:'ponte del lado contrario al corral y camina hacia la oveja.',words:'empieza por las palabras cortas y usa «Mezclar».',clue:'revisa todos los cuartos dos veces: las pistas tachan solas en la libreta.',ice:'el hielo con dos grietas no aguanta otra pasada; a veces hay que alejarse para llegar.',catcats:'mira la forma antes de tocar: orejas en punta y bigotes son gato; el pato, el ovillo, el pescado y el perro te quitan cinco.',match3:'busca hacer filas de cuatro: explotan la línea entera.',rhythm:'toca cuando la miga cruce la línea, no antes.',simon:'agrupa las notas de tres en tres.',shield:'mira el círculo rosado: avisa por dónde viene el ataque.',breakout:'atrapa los poderes amarillos: agrandan tu barra.',monkeys:'el plátano dorado te da escudo.'},window.HINT||{});
})();
