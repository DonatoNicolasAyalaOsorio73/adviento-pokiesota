/* Día 4: aventura con dados de rol (d4, d6, d8, d10, d12, d20) y niveles extra para hielo, flow y tuberías */
(function(){
'use strict';
const {h,rnd,clamp}=G;
const d=n=>1+rnd(n);

/* ---------- Dados poliédricos en SVG ---------- */
const SHAPE={
  4:'50,6 94,88 6,88',
  6:'14,14 86,14 86,86 14,86',
  8:'50,4 94,50 50,96 6,50',
  10:'50,4 92,40 74,92 26,92 8,40',
  12:'50,4 94,36 78,90 22,90 6,36',
  20:'50,3 92,27 92,73 50,97 8,73 8,27'};
const INNER={20:'<path d="M50 3L28 62h44zM28 62L8 73M72 62l20 11M28 62L50 97l22-35" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2"/>',
  12:'<path d="M50 24l20 14-8 24H38l-8-24z" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2"/>',
  8:'<path d="M6 50h88M50 4v92" stroke="#fff" stroke-opacity=".22" stroke-width="2"/>',
  10:'<path d="M50 4v34M8 40l42-2 42 2M50 38l-24 54M50 38l24 54" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2"/>'};
G.dieSVG=(n,v,cls='')=>`<svg class="pdie ${cls}" viewBox="0 0 100 100"><defs><linearGradient id="pg${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b89bff"/><stop offset="1" stop-color="#6a3fd4"/></linearGradient></defs>
  <polygon points="${SHAPE[n]}" fill="url(#pg${n})" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>${INNER[n]||''}
  <text x="50" y="${n===4?70:60}" text-anchor="middle" font-size="${n===4?26:30}" font-weight="900" fill="#fff" font-family="Nunito,ui-rounded,sans-serif">${v}</text></svg>`;

/* ---------- Monstruos ---------- */
const SPR=G.SPR={
  guard:`<svg viewBox="0 0 120 100"><ellipse cx="60" cy="94" rx="34" ry="5" fill="#0002"/><circle cx="60" cy="70" r="26" fill="#f4faff"/><circle cx="60" cy="36" r="20" fill="#fff"/><path d="M40 26h40l-6-16H46z" fill="#8fd0ff"/><rect x="36" y="24" width="48" height="7" rx="3" fill="#5aa8e6"/><circle cx="52" cy="36" r="3" fill="#3d3869"/><circle cx="68" cy="36" r="3" fill="#3d3869"/><path d="M45 30l9 3M75 30l-9 3" stroke="#3d3869" stroke-width="2.5" stroke-linecap="round"/><path d="M60 40l9 3-9 2z" fill="#ff9f43"/><circle cx="60" cy="64" r="3" fill="#3d3869"/><circle cx="60" cy="76" r="3" fill="#3d3869"/><path d="M88 40l14-26" stroke="#8a6a4a" stroke-width="4" stroke-linecap="round"/><path d="M98 10l8 6-6 6z" fill="#bfe8ff"/></svg>`,
  wizard:`<svg viewBox="0 0 120 100"><ellipse cx="60" cy="95" rx="38" ry="5" fill="#0002"/><path d="M30 94l14-44h32l14 44z" fill="#5a7fd6"/><path d="M44 50h32l-4 10H48z" fill="#bfe8ff"/><circle cx="60" cy="42" r="18" fill="#dff2ff"/><path d="M40 34L60 0l20 34z" fill="#3f5fb8"/><path d="M38 34h44" stroke="#bfe8ff" stroke-width="6" stroke-linecap="round"/><path d="M44 50q16 30 32 0q-6 18-16 22-10-4-16-22z" fill="#fff"/><circle cx="53" cy="42" r="3" fill="#3d3869"/><circle cx="67" cy="42" r="3" fill="#3d3869"/><path d="M47 36l9 2M73 36l-9 2" stroke="#3d3869" stroke-width="2.5" stroke-linecap="round"/><path d="M96 26v66" stroke="#8a6a4a" stroke-width="4" stroke-linecap="round"/><path d="M96 12l8 10-8 10-8-10z" fill="#8fd0ff" stroke="#fff" stroke-width="2"/></svg>`,
  slime:`<svg viewBox="0 0 120 100"><ellipse cx="60" cy="92" rx="40" ry="6" fill="#0002"/><path d="M18 88c0-40 18-66 42-66s42 26 42 66z" fill="#8fe3b0"/><path d="M30 50c6-14 16-20 26-22" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6" fill="none"/><circle cx="46" cy="60" r="6" fill="#3d3869"/><circle cx="74" cy="60" r="6" fill="#3d3869"/><circle cx="48" cy="58" r="2" fill="#fff"/><circle cx="76" cy="58" r="2" fill="#fff"/><ellipse cx="36" cy="70" rx="6" ry="3.5" fill="#ff9fbf"/><ellipse cx="84" cy="70" rx="6" ry="3.5" fill="#ff9fbf"/><path d="M54 72q6 6 12 0" stroke="#3d3869" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  goblin:`<svg viewBox="0 0 120 100"><ellipse cx="60" cy="94" rx="34" ry="5" fill="#0002"/><path d="M16 40l24 10-4 14zM104 40L80 50l4 14z" fill="#9bd36b"/><rect x="38" y="70" width="44" height="24" rx="10" fill="#b07a52"/><circle cx="60" cy="52" r="30" fill="#a8e07a"/><path d="M34 34q26-22 52 0" fill="#ff6b6b"/><circle cx="60" cy="20" r="6" fill="#fff"/><circle cx="49" cy="52" r="5" fill="#3d3869"/><circle cx="71" cy="52" r="5" fill="#3d3869"/><path d="M42 42l12 5M78 42l-12 5" stroke="#3d3869" stroke-width="3" stroke-linecap="round"/><path d="M50 66q10 6 20 0" stroke="#3d3869" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M54 66l2 5 3-5M63 66l2 5 3-5" fill="#fff"/></svg>`,
  dragon:`<svg viewBox="0 0 120 100"><ellipse cx="60" cy="95" rx="40" ry="5" fill="#0002"/><path d="M20 54c-14-8-16-26-6-34 4 12 12 16 22 18zM100 54c14-8 16-26 6-34-4 12-12 16-22 18z" fill="#c9a7ff"/><ellipse cx="60" cy="76" rx="30" ry="20" fill="#ff9fbf"/><ellipse cx="60" cy="80" rx="18" ry="12" fill="#ffd6e7"/><circle cx="60" cy="44" r="28" fill="#ff9fbf"/><path d="M42 22l-6-14 14 8zM78 22l6-14-14 8z" fill="#ffd166"/><circle cx="49" cy="44" r="6" fill="#3d3869"/><circle cx="71" cy="44" r="6" fill="#3d3869"/><circle cx="51" cy="42" r="2" fill="#fff"/><circle cx="73" cy="42" r="2" fill="#fff"/><ellipse cx="60" cy="58" rx="12" ry="7" fill="#ffc2d6"/><circle cx="55" cy="57" r="1.8" fill="#3d3869"/><circle cx="65" cy="57" r="1.8" fill="#3d3869"/></svg>`};

/* ===== 4. DADOS DEL AVENTURERO ===== */
G.games.dnd=cx=>{
  const O=cx.opts,easy=!!O.easy,hard=!!O.hard;
  const say1=(pool)=>(G.fresh&&G.fresh(pool))||pool[rnd(pool.length)];
  const DEF={
    slime:{name:'Gelatina de menta',hp:16,ac:10,atk:3,dn:4,db:2,dc:10,cyc:['atk','atk','regen'],L:{
      intro:['¡Blub! ¿Vienes a comerme? ¡Soy de menta, sabe feo!','¡Blub blub! Nadie pasa sin bailar conmigo.'],
      hit:['¡Blub! Eso me dejó temblando.','¡Auch! Se me cayó un pedacito.','¡Oye! Soy postre, no saco de boxeo.'],
      crit:['¡BLUUUB! ¡Me partiste en dos! Bueno, ya me pegué.'],miss:['¡Ja! Soy muy resbalosa.','Fallaste. La gelatina siempre gana.'],
      low:['Snif… ¿podemos hablarlo? Me estoy derritiendo.','Ya casi no me queda menta…'],
      plea:['¡ESPERA! Me dio mucha pena que me pegaras… me dejé en 1 de vida a propósito. ¿Me perdonas?'],
      spared:['¡Gracias! Toma, una poción de menta. No sabe tan feo.'],healed:['¿Me… curaste? Nadie había sido tan amable con una gelatina. Me rindo. Toma esto.'],
      talkok:['Bueno… tienes razón, la violencia no es dulce. Me rindo.'],talkfail:['¡Blub! No te creo nada.'],death:['Bluuub… me convertí en charquito.'],
      special:'regen',specialText:'La gelatina se reacomoda y recupera 4 de vida.'}},
    goblin:{name:'Duende gruñón',hp:22,ac:13,atk:4,dn:6,db:2,dc:12,cyc:['atk','steal','heavy'],L:{
      intro:['¡Odio la Navidad! ¡Y odio los ratones con gorro!','Dame tus pociones y nadie sale herido. Bueno, tú sí.'],
      hit:['¡Auch! ¡Eso es trampa navideña!','¡Mi nariz! ¡Era mi única nariz!','Grrr. Me las vas a pagar en galletas.'],
      crit:['¡AAAH! ¡Eso dolió hasta en mi corazón de piedra!'],miss:['¡Jajaja! Le pegaste al aire.','¿Eso era un ataque o un saludo?'],
      low:['Ok, ok… quizás odio un poquito menos la Navidad.','No me mires así… me da pena.'],
      plea:['¡ALTO! Me da vergüenza perder contra ti… me quedé en 1 de vida. Perdóname y te devuelvo todo.'],
      spared:['¡Gracias! Te devuelvo tus cosas y te ayudo contra el dragón. Palabra de duende.'],healed:['¿Me das TU poción? Eso… eso es lo más navideño que he visto. Me rindo.'],
      talkok:['Está bien… me rindo. Pero no le digas a mis amigos duendes.'],talkfail:['¡Ja! ¿Crees que me vas a convencer con palabritas?'],death:['Me voy… a odiar la Navidad en otro lado.'],
      special:'steal',specialText:'El duende intenta robarte una poción.'}},
    dragon:{name:'Dragoncito de azúcar',hp:36,ac:14,atk:5,dn:8,db:2,dc:14,cyc:['atk','atk','breath'],L:{
      intro:['¡Soy el terrible dragón de azúcar! ¡Tiemblen, humanos y ratones!','Mi mamá dice que soy el más feroz del reino.'],
      hit:['¡Oye! ¡Se me cayó una escama de caramelo!','¡Auch! ¡Le voy a decir a mi mamá!','Eso… eso me dolió en el orgullo.'],
      crit:['¡NOOO! ¡Mi cola de algodón de azúcar!'],miss:['¡Jajaja! ¡Ni me tocaste!','Soy demasiado rápido para ti.'],
      low:['Snif… ya no quiero jugar…','¿Y si mejor tomamos chocolate?'],
      plea:['¡ESPERA! ¡Me dio mucha pena que me pegaras! Me quedé en 1 de vida… ¡no le digas a mi mamá que perdí!'],
      spared:['¿De verdad me perdonas? Entonces… ¡quiero ser tu amigo! Puedo calentar tu chocolate todas las mañanas.'],healed:['¿Me curaste? ¡Eres la persona más buena del mundo! Ya no quiero pelear. Nunca.'],
      talkok:['Tienes razón… pelear no es divertido. ¿Amigos?'],talkfail:['¡Grrr! ¡Las palabras no funcionan con dragones!'],death:['Me voy volando a casa… ¡mamá!'],
      special:'breath',specialText:'¡El dragón lanza su aliento de caramelo hirviendo!'}},
    guard:{name:'Guardia de escarcha',hp:16,ac:11,atk:3,dn:6,db:1,dc:11,cyc:['atk','heavy','atk'],L:{intro:['¡Alto! Don Escarcha no recibe visitas.'],hit:['¡Me agrietaste!'],crit:['¡Mi armadura de hielo!'],miss:['Frío como mi corazón.'],low:['Hace… mucho calor de repente…'],plea:['¡Me rindo! Hace demasiado calor con tanto cariño navideño.'],spared:['Gracias. Don Escarcha está arriba. Cuidado con su bastón.'],healed:['¿Me curas? Me derrito… de ternura.'],talkok:['Ok. Pasa. Yo no vi nada.'],talkfail:['¡Silencio!'],death:['Me vuelvo… nieve.']}},
    wizard:{name:'Don Escarcha',hp:34,ac:14,atk:5,dn:10,db:1,dc:16,cyc:['atk','heavy','breath'],L:{intro:['La Navidad es ruido. Yo traigo el silencio.'],hit:['¡Insolente!','¿Cómo te atreves?'],crit:['¡IMPOSIBLE!'],miss:['Predecible.','Tu magia es de juguete.'],low:['Quizás… quizás estaba equivocado…'],plea:['Basta… me rindo. Nadie me había vencido… ni abrazado.'],spared:['¿Me perdonas? Entonces devolveré las luces. Todas.'],healed:['¿Me das una poción después de todo lo que hice? …Gracias.'],talkok:['Tus palabras… calientan. Me rindo.'],talkfail:['¡Palabras vacías!'],death:['El hielo… se derrite…'],special:'breath',specialText:'¡Don Escarcha lanza una ventisca helada!'}}};
  let FOES=(O.foes||[{k:'slime'},{k:'goblin'},{k:'dragon'}]).map(f=>{const b=DEF[f.k]||DEF.slime;const r=Object.assign({},b,f);r.L=b.L;if(!r.cyc)r.cyc=b.cyc;if(r.dc==null)r.dc=b.dc;return r;});
  if(hard)FOES.forEach((f,i)=>{f.hp+=3;if(i<FOES.length-1)f.atk+=1;});if(easy)FOES.forEach(f=>{f.hp=Math.max(8,f.hp-5);f.dc-=2;});
  const H={hp:30,max:30,ac:12+(O.acBonus||0),pot:2+(O.potBonus||0),sl:3};const BON=O.bonus||0;
  let fi=0,foe=null,turn=0,busy=false,def=false,adv=false,stunned=false,mercy=false,over=false,tookDmg=false,misses=0,goblinHelp=!!O.block,spared=[],intent='atk';
  const root=h('div',{class:'dnd2'});
  const scene=h('div',{class:'d2-scene'}),spr=h('div',{class:'d2-spr'}),bub=h('div',{class:'d2-bub'}),fx=h('div',{class:'d2-fx'}),it=h('div',{class:'d2-intent'});
  const fname=h('b',{}),fbar=h('div',{class:'hpbar'},h('i')),fsub=h('small',{});
  scene.append(h('div',{class:'d2-top'},h('div',{class:'d2-name'},fname,fsub),fbar),it,spr,bub,fx);
  const tray=h('div',{class:'dnd-tray'}),log=h('p',{class:'dnd-log'});
  const hbar=h('div',{class:'hpbar hero'},h('i')),hsub=h('small',{});const hero=h('div',{class:'dnd-hero'},h('div',{class:'d2-hrow'},h('b',{},'Pokiesota'),hsub),hbar);
  const acts=h('div',{class:'d2-acts'});root.append(scene,tray,log,hero,acts);cx.host.append(root);
  const B=(t,s,fn,cls='')=>{const b=h('button',{class:'dnd-act '+cls},h('b',{},t),h('small',{},s));b.onclick=()=>{if(!busy&&!over)fn();};return b;};
  const INT={atk:['Va a atacar','#ffd166'],heavy:['Prepara un golpe doble','#ff8a5c'],breath:['¡Va a lanzar su aliento!','#ff4d7d'],regen:['Se va a regenerar','#7fe0c0'],steal:['Quiere robarte una poción','#c9b8ff']};
  const setBar=(el,v,m)=>{el.firstChild.style.width=clamp(v/m*100,0,100)+'%';};
  function ui(){setBar(fbar,foe.hp,foe.max);fname.textContent=foe.name;fsub.textContent=`Vida ${Math.max(0,foe.hp)}/${foe.max} · CA ${foe.ac}`;
    const I=INT[intent]||INT.atk;it.textContent=stunned?'Está confundido: pierde su turno':'Próximo: '+I[0];it.style.background=stunned?'#9aa0b8':I[1];
    setBar(hbar,H.hp,H.max);hsub.textContent=`Vida ${Math.max(0,H.hp)}/${H.max} · CA ${H.ac}${def?'+5':''} · Pociones ${H.pot} · Hechizos ${H.sl}`;
    acts.innerHTML='';
    if(mercy){acts.className='d2-acts mercy';acts.append(B('Perdonar','Es Navidad, ¿no?',doSpare,'good'),B('Rematar','Sin piedad',doFinish,'bad'));}
    else{acts.className='d2-acts'+(busy?' wait':'');const sp=B('Hechizo',`Rayo helado d10+3 · ${H.sl} restantes`,spell);sp.disabled=!H.sl;const po=B('Poción',`Curas 2d4+4 · ${H.pot}`,potion);po.disabled=!H.pot;const gv=B('Dar poción','Curar al enemigo…',give);gv.disabled=!H.pot;
      acts.append(B('Atacar','d20+4 · daño d8+2',attack),sp,po,B('Defender','+5 CA, contraataque',defend),B('Hablar',`d20+2 vs ${foe.dc}`,talk),gv);}
    cx.say(`Combate ${fi+1} de ${FOES.length} · ${foe.name}`);}
  const logT=t=>{log.textContent=t;log.classList.remove('in');void log.offsetWidth;log.classList.add('in');};
  let bubT=0;const speak=(k,force)=>{const pool=foe.L[k];if(!pool)return;if(!force&&Math.random()<.35)return;bub.textContent=say1(pool);bub.classList.add('show');clearTimeout(bubT);bubT=setTimeout(()=>bub.classList.remove('show'),2600);};
  const anim=(el,cls)=>{el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);};
  const effect=(kind)=>{const e=h('i',{class:'fx-'+kind});fx.append(e);setTimeout(()=>e.remove(),900);};
  const num=(el,t,col)=>{const f=h('span',{class:'dnd-num',style:`color:${col}`},t);el.append(f);setTimeout(()=>f.remove(),1100);};
  async function roll(list){tray.innerHTML='';const els=list.map(([n])=>{const w=h('div',{class:'dwrap'});w.innerHTML=G.dieSVG(n,'?','spin');tray.append(w);return w;});
    for(let k=0;k<6;k++){await G.sleep(70);els.forEach((w,i)=>{w.querySelector('text').textContent=1+rnd(list[i][0]);});G.tone(300+k*40,.03,'triangle',.05);}
    els.forEach((w,i)=>{w.innerHTML=G.dieSVG(list[i][0],list[i][1],'land'+(list[i][2]||''));});G.tone(520,.08,'triangle',.08);await G.sleep(380);}
  function hurtFoe(n,kind,text){if(foe.hp-n<=0&&!foe.pleaded&&foe.L.plea){foe.pleaded=true;foe.hp=1;anim(spr,'hurt');effect(kind);num(scene,'-'+n,'#ff4d7d');
      bub.textContent=foe.L.plea[0];bub.classList.add('show');clearTimeout(bubT);mercy=true;logT(text+' … ¡pero se queda con 1 de vida y te suplica!');G.watch('plea');return;}
    const over_=n-foe.hp;foe.hp-=n;if(fi===FOES.length-1&&foe.hp>0&&foe.hp<=5)G.prank(window.PRANKS.dnd,()=>{foe.hp+=7;effect('heal');num(scene,'+7','#2fbf71');setTimeout(()=>{bub.textContent='¿Eh? ¡Gracias, ratón!';bub.classList.add('show');},400);});anim(spr,'hurt');effect(kind);num(scene,'-'+n,'#ff4d7d');G.tone(180,.12,'square',.07);logT(text);
    if(foe.hp<=0){if(over_>=8)G.watch('overkill',{n:over_});}else if(foe.hp<=3){speak('low',true);G.watch('lucky',{hp:foe.hp});}else speak(kind==='crit'?'crit':'hit');}
  async function attack(){busy=true;ui();const r=adv?Math.max(d(20),d(20)):d(20);const a=adv;adv=false;await roll([[20,r,r===20?' crit':r===1?' fumble':'']]);
    if(r===1){const self=d(4);H.hp-=self;anim(hero,'hurt');num(hero,'-'+self,'#ff4d7d');logT(`¡Pifia! Te tropezaste con tu propia espada: -${self} de vida.`);G.watch('fumble',{n:self});misses++;}
    else if(r===20){const x=d(8),y=d(8);await roll([[20,r,' crit'],[8,x],[8,y]]);anim(spr,'slashed');hurtFoe(x+y+2+BON,'crit',`¡CRÍTICO! ${x}+${y}+2${BON?'+'+BON:''} de daño.`);G.watch('crit');misses=0;}
    else if(r+4>=foe.ac){const x=d(8);await roll([[20,r],[8,x]]);anim(spr,'slashed');hurtFoe(x+2+BON,'slash',`${r}+4 = ${r+4} contra CA ${foe.ac}: ¡golpe! ${x}+2${BON?'+'+BON:''} de daño.`);misses=0;}
    else{logT(`${r}+4 = ${r+4} no supera su CA ${foe.ac}.${a?' Ni con ventaja.':''}`);speak('miss',true);misses++;if(misses>=2)G.watch('miss2',{n:misses});}
    await after();}
  async function spell(){busy=true;H.sl--;ui();const x=d(10);await roll([[10,x]]);hurtFoe(x+3+BON,'frost',`Rayo helado: ${x}+3${BON?'+'+BON:''} de daño. Queda lento y pierde su habilidad especial.`);foe.slowed=true;await after();}
  async function potion(){busy=true;const waste=H.hp>=H.max-4;H.pot--;ui();const x=d(4),y=d(4);await roll([[4,x],[4,y]]);const c2=Math.min(H.max-H.hp,x+y+4);H.hp+=c2;effect('heal');num(hero,'+'+c2,'#2fbf71');G.sfx.ok();logT(`Poción de chocolate: +${c2} de vida.`);if(waste)G.watch('waste',{n:c2});else if(H.hp<=12)G.watch('lowheal');await after();}
  async function defend(){busy=true;def=true;adv=true;ui();logT('Te pones en guardia: +5 de CA. Si falla, contraatacas. Tu próximo golpe tendrá ventaja.');G.tone(440,.1,'sine',.08);await G.sleep(450);await after();}
  async function talk(){busy=true;ui();const r=d(20);await roll([[20,r,r===20?' crit':'']]);const low=foe.hp<=foe.max*.5;
    if(r+2>=foe.dc||r===20){if(low){bub.textContent=say1(foe.L.talkok);bub.classList.add('show');logT(`${r}+2 = ${r+2}: ¡lo convenciste! ${foe.name} se rinde.`);G.watch('talkwin');spared.push(foe.k);await G.sleep(1400);return defeat(true);}
      stunned=true;logT(`${r}+2 = ${r+2}: tus palabras lo confunden. Pierde su próximo turno.`);speak('talkfail',false);G.watch('talkok');}
    else{foe.angry=true;logT(`${r}+2 = ${r+2}: no le convenciste. Ahora está furioso (+2 a su próximo ataque).`);bub.textContent=say1(foe.L.talkfail);bub.classList.add('show');G.watch('talkfail');}
    await after();}
  async function give(){busy=true;H.pot--;ui();const low=foe.hp<=foe.max*.5;effect('heal');
    if(low){bub.textContent=say1(foe.L.healed);bub.classList.add('show');logT(`Le das tu poción a ${foe.name}. Se le aguan los ojos… y se rinde.`);G.watch('gift');spared.push(foe.k);await G.sleep(1600);return defeat(true,true);}
    const c2=Math.min(foe.max-foe.hp,6);foe.hp+=c2;num(scene,'+'+c2,'#2fbf71');stunned=true;logT(`Le das una poción a un enemigo sano. Se cura ${c2} y se queda confundido sin saber qué hacer.`);G.watch('giftweird');await after();}
  async function doSpare(){busy=true;mercy=false;bub.textContent=say1(foe.L.spared);bub.classList.add('show');spared.push(foe.k);G.watch('spared');logT(`Perdonaste a ${foe.name}.`);await G.sleep(1600);defeat(true);}
  async function doFinish(){busy=true;mercy=false;anim(spr,'slashed');G.watch('finished');logT(`Sin piedad. ${foe.name} cae.`);defeat(false);}
  async function defeat(peace,healed){mercy=false;bub.textContent=peace?bub.textContent:say1(foe.L.death);bub.classList.add('show');spr.classList.add(peace?'leave':'gone');G.sfx.ok();
    if(peace){if(foe.k==='slime'){H.pot++;cx.toast('La gelatina te regaló una poción');}if(foe.k==='goblin'){H.pot++;goblinHelp=true;cx.toast('El duende te devuelve una poción y promete ayudarte');}}
    if(!tookDmg)G.watch('perfect');
    await G.sleep(1300);fi++;
    if(fi>=FOES.length){over=true;cx.report&&cx.report({spared:spared.slice()});G.watch(spared.length===FOES.length?'pacifist':spared.length?'mixed':'ruthless',{n:spared.length});cx.win();return;}
    const rest=O.rest||6;H.hp=Math.min(H.max,H.hp+rest);H.sl=Math.min(3,H.sl+1);cx.toast(`Descansas: +${rest} de vida y +1 hechizo`);load();busy=false;ui();}
  async function after(){def=def;ui();if(mercy){busy=false;ui();return;}
    if(foe.hp<=0)return defeat(false);
    if(H.hp<=0)return die();
    await G.sleep(600);await enemy();}
  async function enemy(){const I=foe.slowed&&(intent!=='atk')?'atk':intent;foe.slowed=false;
    if(stunned){stunned=false;logT(`${foe.name} está confundido y no hace nada.`);await G.sleep(700);}
    else if(I==='regen'){const c2=Math.min(foe.max-foe.hp,4);foe.hp+=c2;effect('heal');num(scene,'+'+c2,'#2fbf71');logT(foe.L.specialText||'Se regenera.');G.watch('regen');}
    else if(I==='steal'){const r=d(20);await roll([[20,r,' foe']]);if(H.pot&&r+4>=12){H.pot--;logT('¡El duende te robó una poción! Qué descaro.');anim(spr,'lunge');G.watch('stolen');}else logT('Intentó robarte una poción, pero lo pillaste.');}
    else if(I==='breath'){anim(spr,'lunge');effect('breath');if(goblinHelp&&fi===FOES.length-1){goblinHelp=false;logT(O.blockText||'¡El duende se interpone y recibe el aliento por ti! Héroe inesperado.');G.watch('helped');}
      else{let x=d(6)+d(6)+d(6)+2;await roll([[6,x>8?6:x,' foe']]);if(def){x=Math.ceil(x/3);G.watch('blocked');}else G.watch('ignored',{n:x});H.hp-=x;tookDmg=true;anim(hero,'hurt');num(hero,'-'+x,'#ff4d7d');G.sfx.bad();logT(def?`Te cubriste: solo -${x}.`:`¡Te llegó todo el aliento! -${x}.`);}}
    else{const times=I==='heavy'?2:1;let total=0,missed=0;const acNow=H.ac+(def?5:0);
      for(let k=0;k<times;k++){const r=d(20),atk=foe.atk+(foe.angry?2:0);anim(spr,'lunge');
        if(r===20){const a=d(foe.dn)+d(foe.dn)+foe.db;await roll([[20,r,' foe crit'],[foe.dn,a,' foe']]);total+=a;}
        else if(r>1&&r+atk>=acNow){const a=d(foe.dn)+foe.db;await roll([[20,r,' foe'],[foe.dn,a,' foe']]);total+=a;}
        else{await roll([[20,r,' foe']]);missed++;if(def){const cnt=d(6);foe.hp-=cnt;num(scene,'-'+cnt,'#ff4d7d');anim(spr,'hurt');}}}
      foe.angry=false;
      if(total){H.hp-=total;tookDmg=true;anim(hero,'hurt');num(hero,'-'+total,'#ff4d7d');G.sfx.bad();if(I==='heavy'&&!def)G.watch('ignored',{n:total});logT(`${foe.name} te pega${times>1?' dos veces':''}: -${total}.`);}
      else{logT(def?`¡Bloqueaste todo y contraatacaste!`:`${foe.name} falló. ¡Uf!`);if(def)G.watch('blocked');}
      if(foe.hp<=0){def=false;ui();return defeat(false);}}
    def=false;turn++;intent=foe.cyc[turn%foe.cyc.length];
    if(H.hp<=0)return die();if(H.hp<=8)G.watch('low',{hp:H.hp});busy=false;ui();}
  function die(){over=true;ui();setTimeout(()=>cx.lose('Te derrotaron en el combate',`Caíste ante ${foe.name}. Mira su próximo movimiento: defiéndete cuando prepare algo fuerte, y si le queda poca vida, prueba hablarle o darle una poción.`),600);}
  function load(){foe=Object.assign({},FOES[fi]);foe.max=foe.hp;turn=0;intent=foe.cyc[0];stunned=false;mercy=false;tookDmg=false;misses=0;
    spr.innerHTML=SPR[foe.k]||SPR.slime;spr.className='d2-spr in';bub.textContent=say1(foe.L.intro);bub.classList.add('show');clearTimeout(bubT);bubT=setTimeout(()=>bub.classList.remove('show'),3200);
    logT(`¡Aparece ${foe.name}!`);tray.innerHTML=[20,12,10,8,6,4].map(n=>`<div class="dwrap idle">${G.dieSVG(n,n)}</div>`).join('');}
  load();ui();
};

/* ---------- Niveles: hielo, flow y tuberías ahora tienen varias etapas ---------- */
const levels=(base,list,label)=>cx=>{let i=0;const run=()=>{cx.host.innerHTML='';const sub=Object.assign({},cx,{opts:Object.assign({},cx.opts,list[i]),
    say:t=>cx.say(`${label} ${i+1} de ${list.length} · ${t}`),
    win:()=>{if(i<list.length-1){i++;G.sfx.ok();cx.toast(`¡Nivel ${i} superado! Ahora el ${i+1}.`);setTimeout(run,900);}else cx.win();}});base(sub);};run();};
const ice0=G.games.ice,flow0=G.games.flow,pipes0=G.games.pipes;
G.games.ice=levels(ice0,[{rows:8,cols:7,minM:8,maxM:11,extra:3},{rows:10,cols:8,minM:12,maxM:16,extra:2},{rows:11,cols:9,minM:15,maxM:21,extra:2}],'Nivel');
G.games.flow=levels(flow0,[{n:5,k:5},{n:6,k:6},{n:7,k:7}],'Nivel');
G.games.pipes=levels(pipes0,[{cols:4,rows:5,mischief:20000},{cols:5,rows:7,mischief:15000}],'Nivel');
const dial0=G.games.dial;G.games.dial1=dial0;G.games.pipes1=pipes0;
G.games.dial=levels(dial0,[{sol:[12,28,17],clues:['El primero es la docena de limones que caben en la jarra.','El segundo es el doble del primero, más 4.','El tercero es el segundo menos el primero, más 1.']},
  {sol:[36,9,27],clues:['El primero son tres docenas de limoncitos.','El segundo es la cuarta parte del primero.','El tercero es el primero menos el segundo.']},
  {sol:[7,35,14],clues:['El primero son los días de una semana tomando limonada.','El segundo es el primero multiplicado por cinco.','El tercero es la mitad del segundo, sin decimales, menos 3.']}],'Candado');
})();
