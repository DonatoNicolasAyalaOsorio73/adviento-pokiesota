/* Calendario, pantallas y progreso */
(function(){
'use strict';
const {h,$}=G;
const CONFIG={para:'la Pokiesota',anio:2026,mes:11};
const DAYS=[
 {d:13,game:'catcats',title:'Gatitos traviesos',rule:'Toca SOLO gatitos (de todos los colores): 70 pegatinas en 45 segundos. Las rachas suman extra. El perro, el pato, el ovillo y el pescado quitan 5; una caja vacía quita 1.',opts:{goal:70,time:45,pen:5},prize:'Paquete de 100 pegatinas de gatos'},
 {d:2,game:'runner',title:'Hámster maratonista',rule:'Corre 1000 metros por cuatro paisajes. Toca para saltar (dos veces para doble salto) y desliza hacia abajo para agacharte. Hay puntos de control cada 250 metros.',opts:{goal:1000,hard:true,lives:3},prize:'Llaveros de hámster (2 piezas)'},
 {d:14,game:'darkmaze',title:'Gato a oscuras',rule:'Encuentra la llave y libera al gato negro. Cuidado: hay sombras que te persiguen y púas que suben y bajan. Hay más de un camino y solo 3 vidas.',opts:{cols:11,rows:14,ghosts:3,spikes:6,lives:3},prize:'Peluche de gato negro'},
 {d:4,game:'dnd',title:'Dados del aventurero',rule:'Una aventura de rol con tus dados: tira el d20 para pegar y vence a tres monstruos. Los monstruos vienen con más vida y pegan más duro: elige bien cuándo usar hechizos, pociones y defensa.',opts:{hard:true},prize:'Juego de 7 dados púrpura'},
 {d:15,game:'rushhour',title:'Don Quesito atascado',rule:'Desliza los bloques para sacar a Don Quesito, el queso pegajoso, por la salida antes de que se derrita.',opts:{melt:[150,230]},prize:'Squishy de queso pegajoso'},
 {d:16,game:'adv6',title:'El taller de los cartuchos mágicos',rule:'Una aventura en 3D: explora el taller, encuentra los 12 cartuchos de juego mágicos, atrapa al gato Botones y llena el estuche antes de que se acabe el tiempo.',opts:{time:420},prize:'Estuche para 24 juegos de Nintendo Switch'},
 {d:7,game:'match3',title:'Chocolatería derretida',rule:'Junta 3 chocolates iguales para que cuajen; 4 en fila enfrían la línea entera. Llega a 1300 puntos en 22 movimientos, antes de que suene la campana del festival.',opts:{goal:1300,moves:22},prize:'Squishy de chocolate'},
 {d:8,game:'sokoban',title:'Queso para la rata',rule:'Empuja los quesos hasta los círculos. Solo puedes empujar, nunca jalar.',opts:{},prize:'Pin de la rata'},
 {d:9,game:'adv9',title:'La gorra y el Viento del Norte',rule:'Una aventura en la plaza del pueblo: junta cuatro hilos, ayuda al pequeño Topín y atrapa la gorra bordada que se robó el Viento del Norte.',opts:{time:420},prize:'Gorra bordada de Perro Canela'},
 {d:10,game:'monkeys',title:'Monitos Árticos',rule:'Lleva a Titi y atrapa 40 plátanos antes de que toquen el hielo. Esquiva los copos gruñones y los carámbanos de la Nube Granizera. Solo 3 vidas y, a mitad del juego, la nube sopla. El plátano dorado da escudo.',opts:{goal:40,lives:3,haz:.28,spd:1.1,wind:1},prize:'Mini peluche del monito'},
 {d:11,game:'adv11',title:'El laboratorio de la Bruja Slime',rule:'Descifra los acertijos de la receta, echa los ingredientes correctos al caldero y atrapa el slime cuando intente escaparse.',opts:{time:420},prize:'Squishy Corazón del Océano'},
 {d:12,game:'rhythm',title:'El flan crujiente',rule:'Guitarra de 5 trastes: toca cada nota en su círculo, sostén las notas largas y usa el poder estelar. Si el público llega a rojo, pierdes. Necesitas 78%.',opts:{bpm:112,need:.78},prize:'Squishy de flan'},
 {d:1,game:'adv2',title:'El carnaval de la máscara errante',rule:'Aventura en 4 capítulos: latidos en la plaza, sigilo en el callejón de los espejos, sombreros en el taller y la máscara en la azotea. Tu avance se guarda al empezar cada capítulo.',opts:{time:480},prize:'Pin de la máscara'},
 {d:3,game:'adv14',title:'La granja de la Granjera Sandía',rule:'Siembra, riega, espanta a los cuervos y cosecha cuatro sandías para el Mercado de Invierno.',opts:{time:480},prize:'Squishy de sandía'},
 {d:18,game:'words',title:'Palabras en el espejo empañado',rule:'Forma palabras con las burbujas de jabón para limpiar los tres espejos mágicos de los baños termales.',opts:{time:240},prize:'Toalla para el cabello de Perro Canela'},
 {d:21,game:'clue',title:'El misterio del lingote de oro',rule:'Investiga el Banco del Polo: revisa cuartos, interroga sospechosos y descubre quién escondió el lingote, dónde y en qué.',opts:{time:330},prize:'Squishy de lingote de oro'},
 {d:17,game:'dial',title:'La limonada bajo llave',rule:'Resuelve los acertijos de limones y gira el dial para abrir los tres candados de la nevera de limonada.',opts:{},prize:'Cobertores de limoncitos para los joysticks'},
 {d:5,game:'shield',title:'El escudo valiente',rule:'Gira tu escudo hacia donde aparece el círculo rosado y bloquea 42 ataques.',opts:{goal:42},prize:'Broche de escudo y espada'},
 {d:19,game:'adv19',title:'El prado de los sueños',rule:'Arrea las seis ovejas soñadoras hasta el corral. Tienes 3 corazones: cada pesadilla que te toque te quita uno, y si los pierdes todos, empiezas de nuevo.',opts:{time:360,lives:3},prize:'Antifaz de Perro Canela'},
 {d:20,game:'simon',title:'Melodía de ocarina',rule:'Aprende la Canción del Deshielo: repite la frase de la ocarina nota por nota. Cada ronda agrega una más. Llega a 11 notas para despertar al bosque.',opts:{len:11},prize:'Collar de ocarina'},
 {d:6,game:'ice',title:'Pingüino resbaloso',rule:'Guía al pingüino sobre el hielo hasta la barra de mantequilla congelada. Solo se detiene al chocar. Movimientos contados y hielo que se rompe si pasas dos veces. Tres lagos.',opts:{rows:9,cols:7},prize:'Squishy barra de mantequilla'},
 {d:22,game:'story',title:'Las lámparas de San Lucerito',rule:'Un libro ilustrado de ocho capítulos con acertijos y decisiones. Lee a tu ritmo. Cada acertijo fallado apaga una lámpara; si se apagan todas, el pueblo se queda a oscuras. Recuerda lo que te dicen: todo vuelve a aparecer.',opts:{},prize:'Regalo incautado por la Policía Rata',seized:'Era un squishy tóxico: soltaba brillantina radiactiva y olía a limón de laboratorio. La Policía Rata lo confiscó en la puerta, por la seguridad de la Pokiesota. Te quedas con la luz del árbol y con la historia, que no son tóxicas.'},
 {d:23,game:'vispera',title:'La víspera de las luces',rule:'Aventura 3D: la noche del 23 las luces del árbol maduran y caen. Guárdalas en el estuche de la víspera hasta la medianoche. Corre para alcanzar a los duendes de escarcha y usa la campana de calor, el maletín y el farol guardián que te trae la Alcaldesa.',opts:{},prize:'Libro de historia de Hyrule (grande, físico, en inglés)',secret:'Pista: pesa más que cualquier otro regalo, está escrito en otro idioma y cuenta, desde el principio, la historia de un reino que ya conoces de memoria.'},
 {d:24,game:'epic',title:'La noche en que se apagó la Navidad',rule:'La gran aventura final en 3D: cinco capítulos, ocho caminos distintos, decisiones que cambian el final y un duelo contra Don Escarcha. Tu progreso se guarda en cada capítulo.',opts:{},prize:'Juego de Animal Crossing',secret:'Pista: la isla te espera… pero esta vez la construyes tú.'}
];
const ORDER=window.DAYMAP.order;
DAYS.forEach(x=>{x.d=ORDER.indexOf(x.game)+1;});DAYS.sort((a,b)=>a.d-b.d);
window.DAYS=DAYS;
const SONG={1:['Stray Cat Strut','Stray Cats'],2:['Snow (Hey Oh)','Red Hot Chili Peppers'],3:['Do I Wanna Know?','Arctic Monkeys'],4:['Brianstorm','Arctic Monkeys'],5:['Fluorescent Adolescent','Arctic Monkeys'],6:['Around the World','Red Hot Chili Peppers'],7:['Under the Bridge','Red Hot Chili Peppers'],8:['Teddy Picker','Arctic Monkeys'],9:["Why'd You Only Call Me When You're High?",'Arctic Monkeys'],10:['505','Arctic Monkeys'],11:['Give It Away','Red Hot Chili Peppers'],12:["Can't Stop",'Red Hot Chili Peppers'],13:['R U Mine?','Arctic Monkeys'],14:['Watermelon Sugar','Harry Styles'],15:['By the Way','Red Hot Chili Peppers'],16:['Californication','Red Hot Chili Peppers'],17:['I Bet You Look Good on the Dancefloor','Arctic Monkeys'],18:['Crying Lightning','Arctic Monkeys'],19:['Mardy Bum','Arctic Monkeys'],20:['Dale Zelda dale','ganonrosario'],21:['Scar Tissue','Red Hot Chili Peppers'],22:['Cornerstone','Arctic Monkeys'],23:['Tranquility Base Hotel & Casino','Arctic Monkeys'],24:['Otherside','Red Hot Chili Peppers']};
const MUSIC={};
const EASY={vispera:{easy:true},adv2:{time:660,easy:true},ice:{bonusMoves:6},adv6:{time:600},adv9:{time:660},adv11:{time:660},adv14:{time:660},adv19:{time:660,lives:5},words:{time:480},clue:{time:600},epic:{easy:true},dnd:{easy:true},catcats:{goal:45,pen:3},runner:{goal:650,lives:5},beads:{goal:15,lives:5},match3:{goal:1100,moves:28},breakout:{lives:7},shield:{goal:24,lives:7},memory:{errors:16},darkmaze:{ghosts:1,spikes:3,lives:6,ghostMs:800},dice:{lives:12},monkeys:{goal:24,lives:5},rhythm:{need:.6},mastermind:{tries:12},minesweeper:{mines:8},g2048:{goal:256},simon:{len:8},wordle:{tries:8},chomp:{err:.65},sliding:{n:3},pipes:{cols:4,rows:5},watersort:{colors:5},flow:{n:5,k:5},lightsout:{cols:3,rows:4}};
const MEMES_L=['Uy, casi. Bueno, no tan casi.','Juego 1, Pokiesota 0. Por ahora.','Hasta los héroes pierden la primera vez.','Eso fue el calentamiento, ¿cierto?','La nube no vio nada. Otra vez.','Respira profundo. Tú puedes.','Plot twist: el juego te ganó esta vez.','Nadie nace sabiendo. Bueno, casi nadie.'];
const MEMES_W=['¡Eso, Pokiesota!','Impecable.','Ni la nube se lo esperaba.','Qué nivel, de verdad.','Así se hace.','Lo hiciste ver fácil.'];
const HINT={dnd:'usa el hechizo con el dragón y tómate la poción antes de bajar de 11 de vida.',rushhour:'mueve primero los bloques verticales que tapan la fila del queso.',sokoban:'nunca empujes un queso contra una esquina: ahí se queda para siempre.',dial:'si el segundo número es x, el primero es 2x−3 y el tercero es 60−3x.',nonogram:'empieza por las filas con números grandes.',ice:'a veces hay que alejarse de la mantequilla para llegar a ella.',story:'lee cada acertijo dos veces, recuerda lo que dice el cucú y no le mientas a la tía.',flow:'empieza por los puntos que están en las esquinas.',pipes:'las piezas de las esquinas solo tienen una forma correcta.',watersort:'deja siempre un tubo vacío para maniobrar.'};
const pick=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- Estado ---------- */
let state={done:{},claimed:{},fails:{},mocked:{},easy:{},seen:{},punished:{},offered:{},bribe:{},cheese:{}};
try{const s=JSON.parse(localStorage.getItem('adv26')||'{}');if(s&&typeof s==='object')state=Object.assign(state,s);}catch(e){}
const ORDERS={6:['catcats','adv2','runner','ice','dnd','shield','adv14','sokoban','adv11','match3','simon','monkeys','rhythm','darkmaze','rushhour','adv6','dial','words','adv19','adv9','clue','story','vispera','epic'],
  7:['catcats','adv2','runner','ice','dnd','shield','adv14','sokoban','adv11','match3','simon','monkeys','rhythm','darkmaze','rushhour','adv6','story','adv9','adv19','clue','words','dial','vispera','epic']};
function migrate(state){mig6(state);try{const vv=state.v||1;if(ORDERS[vv]){const A=ORDERS[vv],B=window.DAYMAP.order;
    ['seen','fails','mocked','easy','punished','offered','bribe','cheese','pf','pranked','done','claimed','lock'].forEach(k=>{const o=state[k];if(!o)return;const n={};Object.keys(o).forEach(d=>{const g=A[+d-1];const nd=g?B.indexOf(g)+1:+d;n[nd>0?nd:d]=o[d];});state[k]=n;});
    state.v=8;localStorage.setItem('adv26',JSON.stringify(state));}}catch(e){}}
function mig6(state){try{const prev={1:['catcats','runner','darkmaze','dnd','rushhour','adv6','match3','sokoban','adv9','monkeys','adv11','rhythm','breakout','adv14','words','clue','dial','shield','adv19','simon','ice','story','wordle','epic'],
    2:['breakout','runner','adv14','dnd','shield','ice','match3','sokoban','adv9','monkeys','adv11','rhythm','catcats','darkmaze','rushhour','adv6','dial','words','adv19','simon','clue','story','wordle','epic']};
  const v=state.v||1;if(v>=6)return;const to=['catcats','adv2','runner','ice','dnd','shield','adv14','sokoban','adv11','match3','simon','monkeys','rhythm','darkmaze','rushhour','adv6','dial','words','adv19','adv9','clue','story','vispera','epic'],K=['seen','fails','mocked','easy','punished','offered','bribe','cheese','pf','pranked'];
  const swapD=(x,y)=>{K.concat(['done','claimed','lock']).forEach(k=>{const o=state[k];if(!o)return;const a=o[x],b=o[y];delete o[x];delete o[y];if(b!==undefined)o[x]=b;if(a!==undefined)o[y]=a;});};
  if(v===5){swapD(4,7);state.v=6;localStorage.setItem('adv26',JSON.stringify(state));return;}
  if(v===3||v===4){if(v===3){const d=to.indexOf('adv2')+1;K.forEach(k=>{if(state[k])delete state[k][d];});}swapD(11,20);swapD(4,7);state.v=6;localStorage.setItem('adv26',JSON.stringify(state));return;}
  const from=prev[v>=2?2:1].map(g=>g==='breakout'?'adv2':g);
  const cl={};Object.keys(state.claimed||{}).forEach(d=>{const g=from[d-1];if(g)cl[to.indexOf(g)+1]=state.claimed[d];});state.claimed=cl;
  for(let d=1;d<=24;d++){if(from[d-1]!==to[d-1]||to[d-1]==='adv2')K.forEach(k=>{if(state[k])delete state[k][d];});}
  state.v=6;localStorage.setItem('adv26',JSON.stringify(state));}catch(e){}}
migrate(state);
const save=(o)=>{try{G.autoBackup&&G.autoBackup();localStorage.setItem('adv26',JSON.stringify(state));if(!(o&&o.quiet))localStorage.setItem('adv26ts',String(Date.now()));}catch(e){}if(!(o&&o.quiet))G.cloudSave&&G.cloudSave();};
let startedAt=0,restarts=[],idleT=0,testMode=false,current=null,cleanups=[],won=false,gen=0;

const lockOf=d=>(state.lock||{})[d]||'';
const isOpen=d=>{const L=lockOf(d);if(L==='lock')return false;if(L==='open')return true;return testMode||new Date()>=new Date(CONFIG.anio,CONFIG.mes,d,0,0,0);};
const todayNum=()=>{const n=new Date();if(n.getFullYear()===CONFIG.anio&&n.getMonth()===CONFIG.mes)return Math.min(n.getDate(),24);return n>new Date(CONFIG.anio,CONFIG.mes,25)?0:-1;};

const show=id=>{['home','play','prize'].forEach(k=>{const e=$('#'+k);if(e)e.hidden=k!==id&&!(id==='prize'&&k==='play'&&false);});};
function toast(t){const e=$('#toast');e.textContent=String(t).trim();e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),2200);}

/* ---------- Inicio ---------- */
const BUDDY=window.G_BUDDY;
const BOW='<svg class="bow" viewBox="0 0 40 26" aria-hidden="true"><path d="M20 13C14 1 2 2 2 10s11 9 18 3z" fill="currentColor"/><path d="M20 13c6-12 18-11 18-3s-11 9-18 3z" fill="currentColor"/><circle cx="20" cy="13" r="4.4" fill="#fff" fill-opacity=".85"/><path d="M17 16l-4 8M23 16l4 8" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>';
window.G_BUDDY=BUDDY;{const d=document.createElementNS('http://www.w3.org/2000/svg','svg');d.setAttribute('aria-hidden','true');d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';d.innerHTML=`<defs>
<radialGradient id="mHead" cx="40%" cy="32%" r="75%"><stop offset="0" stop-color="#fbf9ff"/><stop offset=".45" stop-color="#ddd6ec"/><stop offset="1" stop-color="#a69cc4"/></radialGradient>
<radialGradient id="mSnout" cx="45%" cy="30%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e4def0"/></radialGradient>
<radialGradient id="mBody" cx="40%" cy="25%" r="85%"><stop offset="0" stop-color="#f6f3fc"/><stop offset=".55" stop-color="#d6cfe8"/><stop offset="1" stop-color="#9f95bf"/></radialGradient>
<radialGradient id="mPec" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#c8c0dc" stop-opacity="0"/></radialGradient>
<linearGradient id="mArm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3f0fa"/><stop offset=".6" stop-color="#d2cae4"/><stop offset="1" stop-color="#a198c0"/></linearGradient>
<radialGradient id="mEar" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#ffe1ea"/><stop offset=".7" stop-color="#ffb3c8"/><stop offset="1" stop-color="#ef8fad"/></radialGradient>
<radialGradient id="mEarO" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#eee9f7"/><stop offset="1" stop-color="#a99fc6"/></radialGradient>
<radialGradient id="mEye" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#4a4068"/><stop offset=".6" stop-color="#1c1730"/><stop offset="1" stop-color="#0c0a16"/></radialGradient>
<radialGradient id="mNose" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ffc0cf"/><stop offset=".6" stop-color="#f27a9a"/><stop offset="1" stop-color="#cc4d72"/></radialGradient>
<radialGradient id="mBlush" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff8fb0" stop-opacity=".75"/><stop offset="1" stop-color="#ff8fb0" stop-opacity="0"/></radialGradient>
<linearGradient id="mHat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b7d"/><stop offset=".6" stop-color="#e23a52"/><stop offset="1" stop-color="#a81f36"/></linearGradient>
<radialGradient id="mFur" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9dbe8"/></radialGradient>
<linearGradient id="mScarf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f04a60"/><stop offset="1" stop-color="#b2283f"/></linearGradient>
<linearGradient id="mTail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3a9bd"/><stop offset="1" stop-color="#e88aa6"/></linearGradient>
</defs>`;document.body.prepend(d);}['homeBuddy','playBuddy','prizeBuddy'].forEach(id=>{$('#'+id).innerHTML=BUDDY;});$('#prizeBuddy').dataset.mood='cheer';
const mood=m=>{$('#playBuddy').dataset.mood=m||'';};

/* ---------- DonaRta habla (cuadro de diálogo estilo aventura) ---------- */
const LAUGH=['¡Jajaja! Perdón, perdón… no me estoy riendo. Bueno, un poquito.','Jijiji. Eso estuvo… creativo.','¡Jaja! Tranquila, yo también perdí la primera vez. Y la segunda.','Jajaja, ¿viste eso? Porque yo sí lo vi.','Me río con cariño, ¿eh? Con muchísimo cariño. Jajaja.','Uy, casi. Jajaja, no, no tan casi.','¡Jajaja! Lo voy a contar en la cena de Navidad.','Jeje. Respira, mi reina. El juego no se va a ninguna parte.'];
const SWEET=['¡Lo lograste! Sabía que podías.','Eres la mejor aventurera de todo el reino.','Toma, esto es para ti. Te lo ganaste.','Mi corazón de ratón está muy orgulloso.','¡Increíble! Ahora ven a buscarme por tu premio.','Así se hace. Esta Navidad es tuya.'];
const HOME_LINES=['¿Viste estos bíceps? Levanto quesos de veinte kilos antes del desayuno.','Soy DonaRta. Ratón, guardián de regalos y fisicoculturista.','Toca otra vez y te hago una pose. Bueno, ya la estoy haciendo.','Hola, soy DonaRta. Cuido tus regalos hasta Navidad.','No toques mi gorro. Es de edición limitada.','Cada día se abre una puerta nueva. Yo te estoy vigilando.','¿Sabías que los ratones también comemos natilla? Mucha.','Si ganas, tienes que buscarme para reclamar. Esas son las reglas.','Psst… el admin no existe. Sigue jugando.'];
let talkT=0;
function talk(text,m='',ms=3800){if(document.querySelector('.dlg'))return;let box=$('#talkbox');if(!box){box=h('div',{id:'talkbox',class:'talkbox'});box.innerHTML='<div class="tb-face buddy"></div><div class="tb-body"><span class="tb-name">DonaRta</span><p></p></div><i class="tb-next"></i>';box.querySelector('.tb-face').innerHTML=BUDDY;box.onclick=()=>box.classList.remove('show');document.body.append(box);}
  box.querySelector('p').textContent=text;box.querySelector('.tb-face').dataset.mood=m;box.classList.remove('show');void box.offsetWidth;box.classList.add('show');clearTimeout(talkT);talkT=setTimeout(()=>box.classList.remove('show'),ms);}
G.talk=talk;G.ctl={apply:o=>{state=Object.assign({done:{},claimed:{},fails:{},mocked:{},easy:{},seen:{},punished:{},offered:{},bribe:{},cheese:{}},o||{});const ov=state.v||1;migrate(state);save({quiet:true});if(ov<6)G.cloudSave&&G.cloudSave();if(!$('#home').hidden)renderHome();},render:()=>{if(!$('#home').hidden)renderHome();},resetDayRaw:(st,d)=>{['pranked','pf','done','claimed','fails','mocked','easy','seen','punished','offered','bribe','cheese'].forEach(k=>{if(st[k])delete st[k][d];});},get cur(){return current},get won(){return won},get state(){return state},save:()=>save(),fresh:(a,d)=>fresh(a,d),sheet:(...a)=>sheet(...a),giftTrap:()=>giftTrap(),syncPause:()=>syncPause()};
function dialog(pages,{mood:m='',done,skip=true}={}){if(!pages||!pages.length){done&&done();return;}const tb=document.getElementById('talkbox');if(tb)tb.classList.remove('show');
  const ov=h('div',{class:'dlg'}),face=h('div',{class:'buddy dlg-face'});face.innerHTML=BUDDY;face.dataset.mood=m;
  const p=h('p',{}),count=h('small',{class:'dlg-count'}),hint=h('small',{class:'dlg-hint'},'Toca para continuar');
  const box=h('div',{class:'dlg-box'},face,h('div',{class:'dlg-body'},h('span',{class:'tb-name'},'DonaRta'),p,h('div',{class:'dlg-foot'},count,hint)));
  ov.append(box);if(skip&&pages.length>1){const s=h('button',{class:'dlg-skip'},'Saltar');s.onclick=e=>{e.stopPropagation();end();};ov.append(s);}
  const nm=box.querySelector('.tb-name');let i=0;const show=()=>{const pg=pages[i],who=typeof pg==='string'?'DonaRta':pg.who;p.textContent=typeof pg==='string'?pg:pg.t;nm.textContent=who;nm.classList.toggle('other',who!=='DonaRta');face.style.visibility=who==='DonaRta'?'visible':'hidden';if(typeof pg!=='string'&&pg.mood!==undefined)face.dataset.mood=pg.mood;p.classList.remove('in');void p.offsetWidth;p.classList.add('in');count.textContent=pages.length>1?`${i+1}/${pages.length}`:'';hint.textContent=i<pages.length-1?'Toca para continuar':'Toca para cerrar';G.tone(760+i*60,.05,'triangle',.05);};
  let closed=false;const end=()=>{if(closed)return;closed=true;ov.classList.add('out');ov.style.pointerEvents='none';setTimeout(()=>{ov.remove();syncPause();},220);syncPause();done&&done();syncPause();};
  ov.onclick=()=>{if(closed)return;i++;if(i>=pages.length)end();else show();};document.body.append(ov);show();syncPause();}
G.dialog=dialog;
let lastReact=0,streak=[0,0],evCount={};
let SAID=new Set();try{SAID=new Set(JSON.parse(localStorage.getItem('adv26said')||'[]'));}catch(e){}
const remember=t=>{SAID.add(t);try{localStorage.setItem('adv26said',JSON.stringify([...SAID].slice(-3000)));}catch(e){}};
function fresh(pool,data={}){if(!pool)return null;const opts=shuffleA(pool.map(x=>{try{return typeof x==='function'?x(data):x;}catch(e){return null;}}).filter(Boolean)).filter(t=>!SAID.has(t));const t=opts[0];if(t)remember(t);return t||null;}
function shuffleA(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const BADEV=new Set(['rhythm_wrong','riddle_bad','v_stolen','v_hit','e_snowhit','e_berg','e_gullhit','e_milk','e_drop','e_patrol','e_fall','e_icicle','e_throwmiss','e_dance_bad','e_choco_over','e_choco_low','e_zap','e_wirefall','e_bhurt','e_spikehit','e_wavehit','seen','shell_bad','mini_hit','wave_hit','dive_hit','lantern_bad','mask_escape','miss2','ignored','talkfail','stolen','waste','giftweird','perfect','bad','dog','fakedog','hurt','hit_bad','combolost','escape','streakbad','fumble','lost','wrong','near']);
const FREQ=new Set(['ok','bad','hit','push','move','slide','pair','flag','row','wrong','undo']);
function watch(evt,data={}){if($('#play').hidden||won||!current)return;const now=Date.now();evCount[evt]=(evCount[evt]||0)+1;data.count=evCount[evt];
  if(FREQ.has(evt)){if(now-lastReact<6500||Math.random()>.4)return;}else if(now-lastReact<2200)return;
  const DG=((window.DLG||{})[current.game]||{}),L=DG.ev||{};
  // solo frases del juego que se está jugando; nada genérico
  let pool=L[evt]||((evt==='ok'||evt==='bad'||evt.startsWith('streak'))?DG[evt]:null);
  if(pool&&data.count<2)pool=pool.filter(x=>{try{const v=typeof x==='function'?x(data):x;return !v||!/\b(otro|otra|otra vez|de nuevo)\b/i.test(v);}catch(e){return true;}});
  const t=fresh(pool,data);
  if(!t)return;lastReact=now;talk(t,BADEV.has(evt)||evt.startsWith('f_')||evt==='hit'&&current.game==='runner'?'laugh':'cheer',2900);}
G.watch=watch;G.fresh=fresh;
let prankedNow=false;
G.prank=function(lines,fx){if(!current||won)return false;const d=current.d;if(state.easy[d])return false;state.pranked=state.pranked||{};if(state.pranked[d])return false;
  state.pranked[d]=1;save();prankedNow=true;try{fx();}catch(e){console.error(e);}
  const t=fresh(lines)||fresh(['¡Sorpresa! Jajaja. Ya ibas a ganar y no pude resistirme.','Trampa de ratón activada. Jijiji.']);lastReact=Date.now();talk(t||'Jejeje.','laugh',4200);
  [660,560,700,590,760].forEach((f,i)=>G.tone(f,.09,'triangle',.08,i*.1));G.shake&&G.shake();return true;};setTimeout(()=>{G.sheet=sheet;},0);
function react(kind){if($('#play').hidden||won||!current)return;
  if(kind==='ok'){streak=[streak[0]+1,0];if(streak[0]===5)return watch('streakgood');}else{streak=[0,streak[1]+1];if(streak[1]===3)return watch('streakbad');}
  watch(kind);}
{const ok2=G.sfx.ok,bad2=G.sfx.bad;G.sfx.ok=()=>{ok2();react('ok');};G.sfx.bad=()=>{bad2();react('bad');};}


const LOCK='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
const CHECK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const STAR='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>';
function renderHome(){
  $('#sub').textContent='24 retos para '+CONFIG.para+'. Cada día, un juego y un premio.';
  const box=$('#doors');box.innerHTML='';const t=todayNum();let nDone=0;
  DAYS.forEach(def=>{
    const d=def.d,done=!!state.done[d],claimed=!!state.claimed[d],open=isOpen(d);if(done)nDone++;
    const cls='door dc'+((d-1)%5)+' '+(claimed?'claimed':done?'done':open?'open':'locked')+(d===t&&!done?' today':'');
    const b=h('button',{class:cls,'aria-label':`Día ${d}`,'data-d':d});
    b.innerHTML=`${BOW}<b>${d}</b><small>${claimed?'Reclamado':done?'Premio':open?'Jugar':d+' dic'}</small>`;
    if(!open)b.insertAdjacentHTML('beforeend',LOCK);else if(claimed)b.insertAdjacentHTML('beforeend','<span class="stamp">'+STAR.replace('<svg','<svg width="15" height="15"')+'</span>');else if(done)b.insertAdjacentHTML('beforeend','<span class="stamp">'+CHECK.replace('<svg','<svg width="15" height="15"')+'</span>');
    b.addEventListener('click',()=>{
      if(!isOpen(d)){toast(lockOf(d)==='lock'?'Este reto está cerrado con candado por ahora. DonaRta tiene la llave.':`Este reto se abre el ${d} de diciembre`);return;}
      b.classList.add('go');G.tone(660,.06,'triangle',.05);try{navigator.vibrate&&navigator.vibrate(8);}catch(e){}
      setTimeout(()=>{b.classList.remove('go');if(done)showPrize(def);else startGame(def);},240);});
    b.style.setProperty('--i',d-1);box.append(b);});
  if(!box.dataset.in){box.dataset.in=1;box.classList.add('enter');setTimeout(()=>box.classList.remove('enter'),1800);}
  const tr=$('#tree');if(tr&&G.tree3d&&G.tree3d.ok){G.tree3d.update();}else if(tr){tr.innerHTML=treeSVG()+`<div class="tree-txt"><b>Árbol de la isla</b><small>${Object.keys(state.done).length} de 24 luces encendidas</small></div>`;}
  $('#count').textContent=`${nDone} de 24 retos superados · ${Object.keys(state.claimed).length} premios reclamados`;
  $('#meterFill').style.width=(nDone/24*100)+'%';
}

/* ---------- Juego ---------- */
function cleanup(){gen++;G.music&&G.music.stop();cleanups.forEach(f=>{try{f();}catch(e){}});cleanups=[];}
function startGame(def){current=def;nowPlaying(def);startedAt=Date.now();restarts=[];streak=[0,0];$('#play').dataset.t=def.d%5;$('#play').dataset.g=def.game;$('#pDay').textContent='Día '+def.d;$('#pTitle').textContent=def.title;$('#rule').textContent=def.rule;show('play');
  const L=(window.DLG||{})[def.game]||{};const hr=new Date().getHours();
  const Q=((window.QUEST||{})[def.d]||[]).map(([who,t])=>({who,t}));
  if(!state.seen[def.d]&&(Q.length||L.intro&&L.intro.length)){state.seen[def.d]=1;save();cleanup();$('#stage').innerHTML='';say('');
    const pages=Q.concat((L.intro||[]).slice());if(hr>=23||hr<5)pages.push('Y oye… ¿a esta hora? Gana rápido y a dormir.');
    dialog(pages,{done:()=>{if(current===def&&!$('#play').hidden)mount();}});return;}
  mount();if(def.game==='epic')return;
  if(hr>=23||hr<5)setTimeout(()=>talk('¿A esta hora jugando? Gana rápido y a dormir, Pokiesota.'),700);
  else{const f=state.fails[def.d]||0,n=f+1;const pool=state.done[def.d]?['Ya ganaste este reto. ¿Vienes a presumir?','Repetición de «'+def.title+'». Esta vez sin presión… mentira, te estoy mirando.']:f>0?['Intento '+n+' de «'+def.title+'». Yo llevo la cuenta.','Volviste después de perder '+(f===1?'una vez':f+' veces')+'. Eso es tener carácter.','Otra vez por aquí. Esta vez sí, ¿no?']:['Volviste a «'+def.title+'». Sabía que no te ibas a rendir.','Bienvenida otra vez. Te guardé el puesto.'];const t=fresh(pool);if(t)setTimeout(()=>talk(t),700);}}
function say(t){$('#status').textContent=t||'';}
function mount(){
  prankedNow=false;cleanup();won=false;mood('');const stage=$('#stage');stage.innerHTML='';stage.scrollTop=0;say('');
  const def=current;
  const my=gen,live=fn=>(...a)=>{if(my===gen)return fn(...a);};
  const hard=(state.mocked[def.d]||state.punished[def.d])&&!state.easy[def.d];const opts=Object.assign({},def.opts||{},hard?(window.PUNISH||{})[def.game]||{}:{},state.bribe&&state.bribe[def.d]?((window.BRIBE||{})[def.game]||{}).o||{}:{},state.easy[def.d]?EASY[def.game]||{}:{});
  const cx={host:stage,opts,day:def.d,say:live(say),toast,on:f=>cleanups.push(f),win:live(win),lose:live(lose),trap:live(()=>giftTrap())};
  const st=def.d in MUSIC?MUSIC[def.d]:'cute';if(st&&G.music)G.music.start(st,def.d);
  $('#spicy').hidden=!(state.mocked[def.d]||state.punished[def.d]);$('#spicy').textContent=state.easy[def.d]?'Modo fácil':state.punished[def.d]?'Castigo: Modo difícil':'Modo difícil';
  if(['runner','rushhour','adv6','match3','adv9','monkeys','adv11','adv2','adv14','ice','adv19','clue'].includes(def.game)&&!state.offered[def.d]&&!state.done[def.d]&&!state.easy[def.d]){const my2=gen;setTimeout(()=>{if(my2===gen&&!won&&!$('#play').hidden&&!document.querySelector('.sheet,.dlg,.veil.lose'))shortcut();},22000);}
  try{G.games[def.game](cx);}catch(err){console.error(err);stage.append(h('p',{class:'err'},'Este reto no pudo cargar. Avísame y lo arreglo.'));}
}
function nowPlaying(def){$('#np').hidden=true;return;const sg=SONG[def.d],np=$('#np');if(!sg){np.hidden=true;return;}np.hidden=false;
  const q=encodeURIComponent(sg[0]+' '+sg[1]);
  np.innerHTML='<span class="disc"><svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="12" r="11" fill="#3d3869"/><circle cx="12" cy="12" r="7" fill="#ff8fb6"/><circle cx="12" cy="12" r="2.2" fill="#fff"/></svg></span><span><small>Ponla de fondo · toca aquí</small><b></b></span>';np.querySelector('b').textContent=sg[0]+' · '+sg[1];
  np.onclick=()=>{let opened=null;try{opened=window.open('https://open.spotify.com/search/'+q,'_blank','noopener');}catch(e){}
    try{navigator.clipboard&&navigator.clipboard.writeText(sg[0]+' '+sg[1]);}catch(e){}
    toast(opened?' Abriendo Spotify…':' Copié el nombre: búscala en tu app de música');};}
function fail(){const d=current.d;state.fails[d]=(state.fails[d]||0)+1;save();return state.fails[d];}
G.paused=false;const syncPause=()=>{G.paused=!!document.querySelector('.sheet,.dlg:not(.out)');};
function sheet(title,text,buttons){const bd=h('div',{class:'buddy sheet-buddy'});bd.innerHTML=BUDDY;bd.dataset.mood=buttons.mood||'';const ov=h('div',{class:'sheet'}),b=h('div',{class:'sheet-box'},bd,h('h3',{},title),h('p',{},text));
  const row=h('div',{class:'sheet-btns'});buttons.list.forEach(([t,cls,fn])=>row.append(h('button',{class:'btn '+cls,onclick:()=>{ov.remove();syncPause();fn&&fn();syncPause();}},t)));b.append(row);ov.append(b);document.body.append(ov);syncPause();}
function giftTrap(){const d=current.d;
  sheet('¿Te rindes y quieres el regalo?','Está bien, está bien. Es difícil, lo entiendo. Toca aquí y te lo doy ya mismo.',{mood:'smug',list:[
    ['Sí, dame el regalo','primary',()=>sheet('¡Has encontrado… una trampa!','Tu-tu-tu-tuuun. DonaRta te engañó. Por querer el regalo sin ganarlo: castigo. Más rápido, más obstáculos y empiezas desde cero.',{mood:'laugh',list:[
      ['Nooooo','primary',()=>{state.punished[d]=1;state.pf=state.pf||{};state.pf[d]=0;save();G.sfx.bad();mount();setTimeout(()=>talk(fresh(['Castigo aplicado. Ahora todo va más rápido. Jejeje.','Te lo advirtió el sabio de la montaña: no aceptes regalos de ratones.','El castigo durará hasta que ganes. O hasta que me dé pena.'])||'Castigo.','laugh',3800),400);}]]})],
    ['No, mejor sigo','ghost',()=>{(lose._retry||mount)();}]]});}
function bribe(BR){const d=current.d;
  sheet('¿Un queso, dices?','Mmm… Por un queso de verdad te doy '+BR.d+' en el próximo intento. Pero me lo pagas en persona. Los ratones no aceptamos promesas.',{mood:'cheer',list:[
    ['Trato hecho','primary',()=>{state.bribe[d]=1;state.cheese[d]=1;save();mount();setTimeout(()=>talk('¡Trato! Anotado en mi libreta: me debes un queso. Ahora sí, a ganar.','cheer',3600),400);}],
    ['No, ratón tramposo','ghost',()=>{(lose._retry||mount)();setTimeout(()=>talk('Bueno. La oferta sigue en pie… hasta tu próximo error.','laugh'),300);}]]});}
function shortcut(){const d=current.d;state.offered[d]=1;save();
  sheet('Psst… Pokiesota','¿Y si te saltas este juego y te doy el regalo de una vez? Nadie se va a enterar. Palabra de ratón.',{mood:'smug',list:[
    ['Sí, dame el regalo','primary',()=>sheet('¿Segura, segura?','Piénsalo bien. Un premio sin esfuerzo sabe a galleta sin chips.',{mood:'shock',list:[
      ['Sí, segurísima','primary',()=>sheet('¡JA! Caíste.','Era una trampa. Por intentar saltarte el juego, ahora es más difícil. Las reglas del reino son claras.',{mood:'laugh',list:[
        ['Noooo','primary',()=>{state.punished[d]=1;save();G.sfx.bad();mount();setTimeout(()=>talk('Castigo aplicado. Jejeje. Igual se puede ganar, lo juro.','laugh',3600),400);}]]})],
      ['Bueno, mejor juego','ghost',()=>talk('Esa es la actitud. Te iba a hacer trampa de todas formas.','cheer')]]})],
    ['No, yo me lo gano','ghost',()=>talk('Eso. Integridad. Me caes muy bien.','cheer')]]});}
function solving(done){const bar=h('i'),lab=h('p',{},'DonaRta está resolviendo…');const bd=h('div',{class:'buddy sheet-buddy'});bd.innerHTML=BUDDY;
  const ov=h('div',{class:'sheet'},h('div',{class:'sheet-box'},bd,h('h3',{},'Resolviendo por ti'),lab,h('div',{class:'solvebar'},bar)));document.body.append(ov);syncPause();
  const steps=[[18,'Analizando el tablero…'],[46,'Pensando muy fuerte…'],[73,'Ya casi, ya casi…'],[99,'99%…']];let i=0;
  const t=setInterval(()=>{if(i>=steps.length){clearInterval(t);bd.dataset.mood='laugh';lab.textContent='Uy. Me dio pereza.';G.tone(200,.3,'sawtooth',.05);setTimeout(()=>{ov.remove();syncPause();done();},1400);return;}bar.style.width=steps[i][0]+'%';lab.textContent=steps[i][1];i++;},650);}
function pity(){const d=current.d,g=current.game;current.hint=HINT[g];const back=()=>(lose._retry||mount)();
  if(!state.mocked[d]){
    sheet('¿Quieres que lo resuelva por ti?','Puedo hacerlo en un segundito con estos músculos. Tú solo mira y aplaude.',{list:[['Sí, resuélvelo','primary',()=>solving(()=>
      sheet('¿De verdad así quieres terminar?','¿Así le vas a contar a tus nietos que ganaste el premio? ¿Con un ratón haciendo todo el trabajo?',{list:[['Sí, sin vergüenza','primary',()=>
        sheet('Jajaja, no.','Por tramposa, le subí la dificultad de verdad. Bienvenida al Modo difícil. Igual se puede ganar… creo.',{mood:'laugh',list:[['Ay, no','primary',()=>{state.mocked[d]=1;state.fails[d]=0;save();G.sfx.bad();mount();setTimeout(()=>talk('Modo difícil activado. Tú te lo buscaste. Jeje.','laugh'),400);}]]})],
        ['Bueno… no','ghost',()=>{back();setTimeout(()=>talk('Eso. Yo sabía que tenías orgullo.','cheer'),300);}]]}))],
      ['No, yo puedo','ghost',()=>{back();setTimeout(()=>talk('¡Esa es mi Pokiesota!','cheer'),300);}]]});
  }else{const real=EASY[g];
    sheet('Bueno, ya. Me diste ternura.',real?'Esta vez sí lo bajo de verdad. Pero queda registrado en la historia del reino.':'Este no se puede bajar, pero te doy una pista: '+(current.hint||'tómate tu tiempo y prueba otro orden.'),{mood:'cheer',list:[[real?'Sí, bájalo':'Gracias, DonaRta','primary',()=>{if(real){state.easy[d]=1;state.fails[d]=0;save();}mount();if(real)setTimeout(()=>talk('Modo fácil. No le diré a nadie. Bueno, a casi nadie.'),400);}],['Mejor no','ghost',back]]});}}
function lose(title,msg,retry,extra){
  mood('laugh');G.music&&G.music.jingle&&G.music.jingle('lose');const stage=$('#stage');document.querySelectorAll('.veil.lose').forEach(e=>e.remove());lose._retry=retry;
  const n=fail(),d=current.d;const face=h('div',{class:'buddy lose-face'});face.innerHTML=BUDDY;face.dataset.mood='laugh';
  if(state.punished[d]){state.pf=state.pf||{};state.pf[d]=(state.pf[d]||0)+1;save();if(state.pf[d]>=3){delete state.punished[d];delete state.mocked[d];state.pf[d]=0;save();
    setTimeout(()=>dialog([fresh(['¡Oh! La Gran Hada del Queso apareció entre luces y dijo: «Esta joven ya sufrió suficiente».','Un cofre se abre con música misteriosa… adentro había un pergamino: «Castigo cancelado».','DonaRta ha perdido su poder de castigo. Era de queso y se derritió.'])||'El castigo se acabó.','Volviste al modo normal. Pero que conste: yo te vi sufrir. Y me reí.'],{mood:'laugh',skip:false,done:()=>mount()}),400);}}
  const v=h('div',{class:'veil lose'},face,h('div',{class:'lose-say'},h('span',{class:'tb-name'},'DonaRta'),h('p',{},prankedNow?(fresh(['Bueno… a lo mejor eso fue un poquito culpa mía. Jejeje.','¿Perdiste justo después de mi trampa? Qué coincidencia. Jajaja.','Yo no fui. Bueno, sí fui. Pero no lo vuelvo a hacer hoy. Prometido.'])||'Jeje.'):fresh(LAUGH)||fresh([`Derrota número ${n} en este juego. Las estoy contando todas.`,`Van ${n}. Yo tengo una libretica.`,`Intento ${n}. El ${n+1} es el bueno. O el ${n+2}.`])||'Jeje.')),h('h3',{},title),h('p',{},msg||''),h('button',{class:'btn primary',onclick:()=>{(retry||mount)();}},extra&&extra.retryLabel||'Intentar de nuevo'));
  if(extra&&extra.buttons)extra.buttons.forEach(([t,cls,fn])=>v.append(h('button',{class:'btn '+cls,onclick:fn},t)));
  if(n>=3&&!state.mocked[d]||n>=4&&state.mocked[d]&&!state.easy[d])v.append(h('button',{class:'btn ghost sm',onclick:pity},state.mocked[d]?'Ok, ahora sí ayúdame':'¿Lo hacemos más fácil?'));
  const BR=(window.BRIBE||{})[current.game];if(n>=2&&BR&&!state.bribe[d]&&!state.easy[d])v.append(h('button',{class:'btn ghost sm cheese',onclick:()=>bribe(BR)},'Sobornar a DonaRta con un queso'));
  stage.append(v);G.tone(660,.08,'triangle',.08);G.tone(560,.08,'triangle',.08,.1);G.tone(700,.1,'triangle',.08,.2);
}
function win(){
  if(won)return;won=true;mood('cheer');const first=!state.fails[current.d];state.done[current.d]=Date.now();save();G.sfx.win();setTimeout(()=>chestGet(Object.keys(state.done).length,()=>{showPrize(current);const L=(window.DLG||{})[current.game]||{};const pg=[];const w1=fresh(L.win);if(w1)pg.push(w1);pg.push((first&&Date.now()-startedAt<90000?fresh(['¿A la primera? Sospechoso… pero muy, muy bien.','¿Sin perder ni una vez? Voy a revisar si hiciste trampa.','A la primera. Ok, ya no me río más. Hoy.']):null)||fresh(SWEET)||fresh(['Otro premio para la colección. Ya vas '+Object.keys(state.done).length+'.','Día '+current.d+' superado. Me quedo sin palabras… casi.'])||'Muy bien.');if(state.punished[current.d])pg.push('Y eso que tenías castigo. Respeto total.');setTimeout(()=>dialog(pg,{mood:'cheer',skip:false}),700);}),950);
}

/* ---------- Premio ---------- */
function showPrize(def){
  cleanup();$('#prDay').textContent='Día '+def.d+' de 24';const cl=$('.claimline'),bt=$('#claim');if(cl)cl.hidden=!!def.seized;if(bt)bt.hidden=!!def.seized;
  if(def.seized){$('#prItem').textContent='🚨 '+def.prize;$('#prSecret').hidden=false;$('#prSecret').textContent=def.seized;}
  else if(def.secret){$('#prItem').textContent='Regalo sorpresa';$('#prSecret').hidden=false;$('#prSecret').textContent=def.secret+' Para descubrirlo, búscame y pídemelo en persona.';}else{$('#prItem').textContent=def.prize;$('#prSecret').hidden=true;}
  $('#prMeme').textContent=state.cheese[def.d]?'Recuerda: le debes un queso a DonaRta. Se cobra en persona.':state.easy[def.d]?'Ganado en Modo fácil (no le diremos a nadie)':state.mocked[def.d]?'Ganado en Modo difícil. Respeto.':'';
  const btn=$('#claim');const set=()=>{const c=!!state.claimed[def.d];btn.textContent=c?'Reclamado (toca para deshacer)':'Ya lo reclamé';btn.className='btn '+(c?'ghost':'primary');};
  set();btn.onclick=()=>{if(state.claimed[def.d])delete state.claimed[def.d];else{state.claimed[def.d]=Date.now();G.sfx.ok();}save();set();};
  let rp=$('#replayBtn');if(!rp){rp=h('button',{id:'replayBtn',class:'btn ghost'},'Volver a jugar este reto');btn.after(rp);}rp.onclick=()=>{$('#prize').hidden=true;startGame(def);};
  $('#home').hidden=true;$('#prize').hidden=false;$('#play').hidden=true;confetti();
}
/* Cinemática de recompensa: el regalo cae, rebota, tiembla, explota en luz y revela la luz del árbol y el premio */
function chestGet(n,done){const def=current||{};const COLS=['#ff4d6d','#ffd23f','#3ee0a6','#4fb6ff','#c38bff','#ff8f3d'],col=COLS[((def.d||1)-1)%COLS.length];
  const ov=h('div',{class:'rw'});ov.style.setProperty('--c',col);
  const conf=[...Array(26)].map((_,i)=>`<i style="--a:${i*360/26}deg;--d:${120+Math.random()*120}px;--r:${Math.random()*720-360}deg;--h:${['#ff6fae','#ffd23f','#7fe0c0','#8fd0ff','#c9b8ff'][i%5]};--t:${(Math.random()*.25).toFixed(2)}s"></i>`).join('');
  ov.innerHTML=`<div class="rw-bg"></div><div class="rw-rays"></div><div class="rw-stage">
    <div class="rw-gift"><div class="rw-shadow"></div>
      <svg class="rw-box" viewBox="0 0 160 150"><defs><linearGradient id="rwb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5c86"/><stop offset="1" stop-color="#d42a5a"/></linearGradient><linearGradient id="rwl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7aa0"/><stop offset="1" stop-color="#e83a6a"/></linearGradient><linearGradient id="rwr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe27a"/><stop offset=".5" stop-color="#fff3b8"/><stop offset="1" stop-color="#f2b81c"/></linearGradient></defs>
        <rect x="20" y="62" width="120" height="80" rx="12" fill="url(#rwb)"/><rect x="20" y="62" width="120" height="14" fill="#b81f4a" opacity=".45"/><rect x="70" y="62" width="20" height="80" fill="url(#rwr)"/>
        <path d="M30 78 h20 M28 96 h14 M110 120 h18" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".25"/></svg>
      <svg class="rw-lid" viewBox="0 0 160 150"><rect x="12" y="44" width="136" height="26" rx="10" fill="url(#rwl)"/><rect x="70" y="44" width="20" height="26" fill="url(#rwr)"/>
        <path d="M80 46 C60 18 34 22 44 38 C50 48 70 46 80 46 Z" fill="url(#rwr)" stroke="#d99a10" stroke-width="2"/><path d="M80 46 C100 18 126 22 116 38 C110 48 90 46 80 46 Z" fill="url(#rwr)" stroke="#d99a10" stroke-width="2"/><circle cx="80" cy="45" r="8" fill="#ffd23f" stroke="#d99a10" stroke-width="2"/></svg>
    </div>
    <div class="rw-orb"><span></span></div><div class="rw-conf">${conf}</div>
  </div>
  <div class="rw-card"><small class="rw-kick">Día ${def.d||''} superado</small><b class="rw-title">¡Ganaste una luz del árbol!</b>
    <div class="rw-prize"><em>${def.secret?'Regalo sorpresa':(def.prize||'')}</em></div>
    <div class="rw-pills"><span class="rw-pill">+1 luz</span><span class="rw-pill rw-cnt"><b>${Math.max(0,n-1)}</b>/24</span></div>
    <button class="btn primary rw-go">Ver mi premio</button></div>
  <button class="rw-skip">Saltar</button>`;
  document.body.append(ov);syncPause();
  const T=(ms,f)=>setTimeout(()=>{if(!gone)f();},ms);let gone=false;
  // sonido: caída, temblores, explosión y fanfarria
  T(380,()=>{G.tone(180,.12,'sine',.12);try{navigator.vibrate&&navigator.vibrate(14);}catch(e){}});
  [900,1250,1550].forEach((ms,i)=>T(ms,()=>{G.tone(300+i*90,.06,'square',.04);try{navigator.vibrate&&navigator.vibrate(10+i*6);}catch(e){}}));
  T(1900,()=>{G.tone(880,.25,'triangle',.1);[523,659,784,1047,1319].forEach((f,i)=>G.tone(f,.25,'triangle',.09,.08+i*.09));try{navigator.vibrate&&navigator.vibrate([24,30,40]);}catch(e){}});
  T(2700,()=>{const c=ov.querySelector('.rw-cnt b');c.textContent=n;c.parentNode.classList.add('tick');G.tone(1568,.15,'sine',.05);});
  const end=()=>{if(gone)return;gone=true;ov.classList.add('out');setTimeout(()=>{ov.remove();syncPause();},380);done();};
  ov.querySelector('.rw-go').onclick=e=>{e.stopPropagation();end();};ov.querySelector('.rw-skip').onclick=e=>{e.stopPropagation();end();};
  setTimeout(end,9000);}
function treeSVG(){const lit=Object.keys(state.done).map(Number);let bulbs='';const pos=[];
  for(let r=0;r<6;r++){const n=r+2;for(let k=0;k<n&&pos.length<24;k++)pos.push([60+(k-(n-1)/2)*(16+r*1.5),26+r*15+(k%2)*3]);}
  while(pos.length<24)pos.push([60+(pos.length-21)*14,118]);
  pos.forEach(([x,y],i)=>{const on=lit.includes(i+1);bulbs+=`<circle cx="${x}" cy="${y}" r="4.2" fill="${on?['#ff6b8a','#ffd166','#7fe0c0','#8fd0ff'][i%4]:'#ffffff55'}" ${on?'class="on"':''}/>`;});
  return `<svg viewBox="0 0 120 140" aria-hidden="true"><path d="M60 8L104 120H16z" fill="#2f9e63"/><path d="M60 8L86 70H34z" fill="#3cb878"/><rect x="52" y="120" width="16" height="14" rx="3" fill="#8a5a3c"/>
    <path d="M60 2l3 7 7.5.4-5.8 4.7 2 7.4L60 17.4l-6.7 4.1 2-7.4-5.8-4.7 7.5-.4z" fill="${lit.length>=24?'#ffcf33':'#ffe9a3'}"/>${bulbs}</svg>`;}
function confetti(){
  const cv=$('#confetti'),c=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;c.setTransform(dpr,0,0,dpr,0,0);
  const COL=['#ff6b9d','#ffc94d','#7fe0c0','#8fd0ff','#c9b8ff','#ffb3cc'];
  const heart=(r)=>{c.beginPath();c.moveTo(0,r*.9);c.bezierCurveTo(-r*1.6,-r*.2,-r*.8,-r*1.4,0,-r*.5);c.bezierCurveTo(r*.8,-r*1.4,r*1.6,-r*.2,0,r*.9);c.fill();};
  const star=(r)=>{c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5,k=i%2?r*.45:r;c.lineTo(Math.sin(a)*k,-Math.cos(a)*k);}c.closePath();c.fill();};
  const ps=Array.from({length:120},()=>({x:Math.random()*innerWidth,y:-20-Math.random()*innerHeight*.7,vx:(Math.random()-.5)*1.6,vy:1.6+Math.random()*3,r:5+Math.random()*7,a:Math.random()*6,va:(Math.random()-.5)*.14,k:Math.floor(Math.random()*3),c:COL[Math.floor(Math.random()*COL.length)],w:Math.random()*6}));
  let f=0;(function tick(){c.clearRect(0,0,innerWidth,innerHeight);ps.forEach(p=>{p.w+=.05;p.x+=p.vx+Math.sin(p.w)*.6;p.y+=p.vy;p.a+=p.va;c.save();c.translate(p.x,p.y);c.rotate(p.a*.4);c.fillStyle=p.c;if(p.k===0)heart(p.r);else if(p.k===1)star(p.r*1.1);else{c.beginPath();c.arc(0,0,p.r*.6,0,7);c.fill();}c.restore();});
    if(++f<280&&!$('#prize').hidden)requestAnimationFrame(tick);else c.clearRect(0,0,innerWidth,innerHeight);})();
}

/* ---------- Eventos ---------- */
$('#back').addEventListener('click',()=>{const quit=!won&&Date.now()-startedAt>8000;cleanup();show('home');renderHome();if(quit)setTimeout(()=>talk(pick(['¿Te rindes? Yo te guardo el puesto… hasta mañana.','¿Huyendo? Cobarde… digo, descansa un poquito.']),'laugh'),300);});
$('#restart').addEventListener('click',()=>{const now=Date.now();restarts=restarts.filter(t=>now-t<20000);restarts.push(now);if(restarts.length===3)setTimeout(()=>talk('¿Otra vez? El botón de reiniciar ya me pidió vacaciones.','laugh'),300);const n=fail();if(!won&&(n===3&&!state.mocked[current.d]||n===6&&state.mocked[current.d]&&!state.easy[current.d])){lose._retry=null;pity();return;}mount();});
$('#prBack').addEventListener('click',()=>{show('home');renderHome();});
$('#mute').addEventListener('click',()=>{G.muted=!G.muted;G.music&&G.music.mute(G.muted);$('#muteWave').style.display=G.muted?'none':'';toast(G.muted?'Sonido apagado':'Sonido encendido');});
let taps=0,tt=0;
$('#title').addEventListener('click',()=>{clearTimeout(tt);taps++;tt=setTimeout(()=>taps=0,1200);if(taps>=7){taps=0;testMode=!testMode;toast(testMode?'Modo prueba: todos los días abiertos':'Modo prueba apagado');renderHome();}});
window.ADV={days:DAYS,start:d=>{testMode=true;startGame(DAYS[d-1]);},prize:d=>showPrize(DAYS[d-1]),win:()=>win()};
renderHome();show('home');
addEventListener('pointerdown',()=>{clearTimeout(idleT);idleT=setTimeout(()=>{if(!$('#play').hidden&&!won)0;},50000);},true);
{$('#homeBuddy').addEventListener('click',()=>{$('#homeBuddy').dataset.mood='cheer';clearTimeout(window._hb);window._hb=setTimeout(()=>{$('#homeBuddy').dataset.mood='';},1600);const t=fresh(HOME_LINES.concat(['Me haces cosquillas.','¿Otra vez? Me vas a despeinar el gorro.','Si me sigues tocando, te cobro un queso.','Estoy ocupado contando regalos. Uno, dos…','Ya, ya, ya. Ve a jugar.']));if(t)talk(t,'');});}

/* ===== Admin secreto: tocar 5 veces la nubecita del inicio ===== */
(function(){
const ov=h('div',{class:'admin',hidden:true});
document.body.appendChild(ov);
const KEYS=['pranked','pf','done','claimed','fails','mocked','easy','seen','punished','offered','bribe','cheese'];
function resetDay(d){KEYS.forEach(k=>{if(state[k])delete state[k][d];});if(d===24){try{localStorage.removeItem('adv26epic');localStorage.removeItem('adv26epic2');}catch(e){}}save();}
function resetAll(){KEYS.forEach(k=>state[k]={});save();try{localStorage.removeItem('adv26said');localStorage.removeItem('adv26epic2');}catch(e){}SAID.clear();try{localStorage.removeItem('adv26epic');}catch(e){}}
/* ---------- Panel: control total de cada día ---------- */
const BAK='adv26bak';
const sumOf=st=>{st=st||{};return `${Object.keys(st.done||{}).length} superados · ${Object.keys(st.claimed||{}).length} reclamados`;};
const readBak=()=>{try{return JSON.parse(localStorage.getItem(BAK)||'[]');}catch(e){return [];}};
const writeBak=a=>{try{localStorage.setItem(BAK,JSON.stringify(a.slice(-30)));}catch(e){}};
function backup(st,why,src){const a=readBak();const s=JSON.stringify(st||{});if(a.length&&a[a.length-1].s===s&&a[a.length-1].src===src)return;a.push({t:Date.now(),why,src,s});writeBak(a);}
G.autoBackup=()=>{const k=Object.keys(state.done||{}).length+Object.keys(state.claimed||{}).length;const prev=G.autoBackup.k;G.autoBackup.k=k;if(G.autoBackup.mute||prev==null||k<=prev)return;backup(state,'Automático (ganó o reclamó)','este');};
let target='este',cst=null,cpend=0,cmsg='';
const cloudOk=()=>!!(G.cloud&&G.cloud.ok());
function tstate(){if(target==='nube'){if(!cst){const r=G.cloud.remote();cst=JSON.parse(JSON.stringify((r&&r.state)||{}));}return cst;}return state;}
function commit(why){const st=tstate();['done','claimed','fails','mocked','easy','seen','punished','offered','bribe','cheese','lock'].forEach(k=>st[k]=st[k]||{});
  if(target==='nube'){clearTimeout(cpend);cmsg='Guardando en la nube…';cpend=setTimeout(async()=>{try{await G.cloud.write(cst);cmsg='Guardado en su progreso. Ella lo ve al instante si tiene el calendario abierto.';}catch(e){cmsg='No se pudo guardar: '+(e&&e.code||'error');}const m=ov.querySelector('.adm-msg2');m&&(m.textContent=cmsg);},500);}
  else{save();renderHome();}
  open();}
function act(fn,why){const st=tstate();backup(st,'Antes de: '+(why||'cambio'),target);G.autoBackup.mute=1;setTimeout(()=>G.autoBackup.mute=0,0);['done','claimed','lock'].forEach(k=>st[k]=st[k]||{});fn(st);if(why)toast(why);commit(why);}
const fmt=t=>new Date(t).toLocaleString('es-CO',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
function open(){
  ov.hidden=false;const keepScroll=ov.querySelector('.admin-box')?.scrollTop||0;ov.innerHTML='';
  const box=h('div',{class:'admin-box'});
  box.innerHTML='<div class="admin-top"><b>Panel secreto</b><button class="btn sm" id="adX">Cerrar</button></div>';
  if(cloudOk()){const tg=h('div',{class:'adm-tabs'});[['este','Este celular'],['nube','Progreso de ella (nube)']].forEach(([k,l])=>{const bt=h('button',{class:'adm-tab'+(target===k?' on':'')},l);bt.onclick=()=>{target=k;cst=null;open();};tg.append(bt);});box.append(tg);}
  else if(target==='nube'){target='este';}
  const st=tstate();['done','claimed','lock','fails'].forEach(k=>st[k]=st[k]||{});
  const r=target==='nube'?G.cloud.remote():null;
  box.append(h('p',{class:'adm-info'},target==='nube'?(r?`Editando el progreso de ella · ${sumOf(st)} · última vez ${fmt(r.ts||Date.now())}`:'Ella todavía no tiene progreso en la nube. Lo que cambies aquí se lo crea.'):`Editando este celular · ${sumOf(st)}. Los cambios se guardan al tocar.`));
  if(target==='nube')box.append(h('p',{class:'adm-msg2'},cmsg));
  const today=todayNum();
  const list=h('div',{class:'adm-list'});
  DAYS.forEach(def=>{const d=def.d,L=st.lock[d]||'',done=!!st.done[d],cl=!!st.claimed[d];
    const auto=today>=d||today===0;const openNow=L==='lock'?false:L==='open'?true:auto;
    const row=h('div',{class:'adm-row'+(done?' done':'')+(L==='lock'?' locked':'')});
    const head=h('div',{class:'adm-h'},h('b',{},String(d)),h('div',{class:'adm-t'},h('span',{},def.prize),h('small',{},def.title)),
      h('em',{class:'adm-st'},cl?'Reclamado':done?'Superado':openNow?'Abierto':'Cerrado'));
    const ctr=h('div',{class:'adm-ctrl'});
    const lk=h('div',{class:'adm-seg'});[['','Auto'],['open','Abrir'],['lock','Bloquear']].forEach(([k,l])=>{const bt=h('button',{class:L===k?'on':''},l);
      bt.onclick=()=>act(s=>{if(k)s.lock[d]=k;else delete s.lock[d];},k==='lock'?`Día ${d} bloqueado`:k==='open'?`Día ${d} desbloqueado`:`Día ${d} en automático (abre el ${d} de diciembre)`);lk.append(bt);});
    const bc=h('button',{class:'adm-b'+(done?' on':'')},done?'✓ Completo':'Completar');
    bc.onclick=()=>act(s=>{if(done){delete s.done[d];delete s.claimed[d];}else{s.done[d]=Date.now();s.seen=s.seen||{};s.seen[d]=1;}},done?`Día ${d} marcado sin completar`:`Día ${d} completado`);
    const br=h('button',{class:'adm-b'+(cl?' on':'')},cl?'✓ Reclamado':'Reclamar');
    br.onclick=()=>act(s=>{if(cl)delete s.claimed[d];else{s.claimed[d]=Date.now();s.done[d]=s.done[d]||Date.now();}},cl?`Reclamo del día ${d} quitado`:`Premio del día ${d} reclamado`);
    const bx=h('button',{class:'adm-b warn'},'Reiniciar');bx.onclick=()=>act(s=>{const keepLock=s.lock[d];G.ctl.resetDayRaw(s,d);if(keepLock)s.lock[d]=keepLock;if(target==='este'&&def.game==='adv2'){try{localStorage.removeItem('adv2cp');}catch(e){}}if(target==='este'&&d===24){try{localStorage.removeItem('adv26epic');localStorage.removeItem('adv26epic2');}catch(e){}}},`Día ${d} reiniciado`);
    ctr.append(lk,bc,br,bx);
    if(target==='este'){const bp=h('button',{class:'adm-b'},'Jugar');bp.onclick=()=>{ov.hidden=true;startGame(def);};const bg=h('button',{class:'adm-b'},'Ver premio');bg.onclick=()=>{ov.hidden=true;showPrize(def);};ctr.append(bp,bg);}
    if(st.fails[d])ctr.append(h('small',{class:'adm-f'},`${st.fails[d]} intentos fallidos`));
    row.append(head,ctr);list.append(row);});
  box.append(h('h4',{class:'adm-sec'},'Días'),list);
  // acciones globales
  const glob=h('div',{class:'admin-foot'});const B=(t,fn,cls)=>{const x=h('button',{class:'btn sm '+(cls||'')},t);x.onclick=fn;glob.append(x);return x;};
  B('Todos en automático',()=>act(s=>{s.lock={};},'Todos los días siguen el calendario'));
  B('Abrir todos',()=>act(s=>{for(let d=1;d<=24;d++)s.lock[d]='open';},'Los 24 días abiertos'));
  B('Bloquear días futuros',()=>act(s=>{for(let d=1;d<=24;d++){if(!(today>=d||today===0))s.lock[d]='lock';}},'Días futuros bloqueados'));
  B('Completar hasta hoy',()=>act(s=>{for(let d=1;d<=Math.max(0,today===0?24:today);d++){s.done[d]=s.done[d]||Date.now();}},'Completados hasta hoy'));
  const wipe=B('Borrar todo el progreso',()=>{if(!wipe.dataset.s){wipe.dataset.s=1;wipe.textContent='Toca otra vez para confirmar';setTimeout(()=>{if(wipe.isConnected){delete wipe.dataset.s;wipe.textContent='Borrar todo el progreso';}},3500);return;}
    act(s=>{Object.keys(s).forEach(k=>{if(k!=='v')s[k]={};});if(target==='este'){try{['adv26said','adv26epic','adv26epic2','adv2cp'].forEach(k=>localStorage.removeItem(k));}catch(e){}SAID.clear();}},'Progreso borrado (queda copia para restaurar)');},'warn');
  box.append(h('h4',{class:'adm-sec'},'Todo a la vez'),glob);
  // copias de seguridad
  const bk=h('div',{class:'adm-bak'});const all=readBak().filter(x=>x.src===target).reverse();
  if(!all.length)bk.append(h('p',{class:'adm-info'},'Aún no hay copias. Se crea una automática cada vez que cambias algo aquí y cada vez que ella gana o reclama.'));
  all.slice(0,12).forEach(x=>{let s={};try{s=JSON.parse(x.s);}catch(e){}const rb=h('button',{class:'btn sm'},'Restaurar');
    rb.onclick=()=>{const st=tstate();backup(st,'Antes de restaurar',target);G.autoBackup.mute=1;setTimeout(()=>G.autoBackup.mute=0,0);Object.keys(st).forEach(k=>delete st[k]);Object.assign(st,JSON.parse(x.s));toast('Progreso restaurado');commit('restore');};
    bk.append(h('div',{class:'adm-bk'},h('span',{},`${fmt(x.t)} · ${x.why||''}`),h('small',{},sumOf(s)),rb));});
  const ex=h('button',{class:'btn sm'},'Copiar código de respaldo');ex.onclick=async()=>{const code=btoa(unescape(encodeURIComponent(JSON.stringify(tstate()))));try{await navigator.clipboard.writeText(code);toast('Código copiado. Guárdalo en tus notas.');}catch(e){prompt('Copia este código:',code);}};
  const im=h('button',{class:'btn sm'},'Pegar código de respaldo');im.onclick=()=>{const code=prompt('Pega el código de respaldo:');if(!code)return;try{const o=JSON.parse(decodeURIComponent(escape(atob(code.trim()))));if(!o||typeof o!=='object')throw 0;const st=tstate();backup(st,'Antes de pegar código',target);Object.keys(st).forEach(k=>delete st[k]);Object.assign(st,o);toast('Progreso cargado desde el código');commit('import');}catch(e){toast('Ese código no sirve. Revisa que esté completo.');}};
  box.append(h('h4',{class:'adm-sec'},'Restaurar progreso'),bk,h('div',{class:'admin-foot'},ex,im));
  const tm2=h('button',{class:'btn sm'},testMode?'Modo prueba: puertas abiertas (tocar para apagar)':'Modo prueba en este celular');tm2.onclick=()=>{testMode=!testMode;renderHome();open();};
  box.append(h('div',{class:'admin-foot'},tm2));
  box.querySelector('#adX').onclick=()=>{ov.hidden=true;};
  ov.appendChild(box);box.scrollTop=keepScroll;
}
G.cloudAdminRefresh=()=>{if(!ov.hidden&&target==='nube'){cst=null;open();}};
let n=0,tm=0,wrong=0,lockUntil=0;
const PH='dzjrpw-i4h2ps';const hsh=s=>{let a=0x811c9dc5,b=5381;for(const ch of s.normalize('NFC')){const c=ch.codePointAt(0);a=Math.imul(a^c,16777619)>>>0;b=(Math.imul(b,33)^c)>>>0;}return a.toString(36)+'-'+b.toString(36);};
function gate(){let ok=false;try{ok=sessionStorage.getItem('adv26adm')==='1';}catch(e){}if(ok)return open();
  if(Date.now()<lockUntil){toast(`Panel bloqueado. Espera ${Math.ceil((lockUntil-Date.now())/1000)} segundos.`);return;}
  const inp=h('input',{type:'password',class:'adm-pass',placeholder:'Contraseña',autocomplete:'off'});const msg=h('p',{class:'adm-msg'},'Solo para el creador del calendario.');
  const go=h('button',{class:'btn primary'},'Entrar'),no=h('button',{class:'btn ghost'},'Cancelar');
  const box=h('div',{class:'sheet-box adm-gate'},h('h3',{},'Panel secreto'),msg,inp,h('div',{class:'sheet-btns'},no,go));const ov2=h('div',{class:'sheet'},box);
  const close=()=>{ov2.remove();syncPause();};no.onclick=close;
  const tryIt=()=>{if(hsh(inp.value.trim().toLowerCase())===PH){wrong=0;try{sessionStorage.setItem('adv26adm','1');}catch(e){}close();open();return;}
    wrong++;inp.value='';box.classList.remove('shk');void box.offsetWidth;box.classList.add('shk');G.tone(200,.2,'triangle',.08);
    if(wrong>=3){wrong=0;lockUntil=Date.now()+30000;close();talk('Tres intentos fallidos. Si eres la Pokiesota: este panel no es para ti. Jejeje. Ve a jugar.','laugh',4500);return;}
    msg.textContent=wrong===1?'Contraseña incorrecta. DonaRta te está mirando.':'Otra vez no. Un intento más y bloqueo el panel.';};
  go.onclick=tryIt;inp.addEventListener('keydown',e=>{if(e.key==='Enter')tryIt();});document.body.append(ov2);syncPause();setTimeout(()=>inp.focus(),50);}
['#homeBuddy'].forEach(sel=>{const el=$(sel);el&&el.addEventListener('click',()=>{clearTimeout(tm);n++;tm=setTimeout(()=>n=0,1500);if(n>=5){n=0;gate();}});});
window.ADV.admin=open;
})();
})();
/* DonaRta actúa solo cuando está tranquilo: guiña, saluda, saca músculo, mira de reojo, se estira */
(()=>{const ACTS=['wink','wave','flex','look','stretch','wink','look'];
  setInterval(()=>{if(document.hidden)return;document.querySelectorAll('.buddy').forEach(b=>{if(!b.offsetParent||(b.dataset.mood&&b.dataset.mood!=='')||b.dataset.act||Math.random()<.55)return;
    const a=ACTS[Math.floor(Math.random()*ACTS.length)];b.dataset.act=a;setTimeout(()=>{delete b.dataset.act;},a==='stretch'?1500:a==='look'?1700:1900);});},4200);})();
