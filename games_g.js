/* Día 24: La noche en que se apagó la Navidad — aventura con cinemáticas, caminos alternos y cuatro finales */
(function(){
'use strict';
const {h}=G;
const KEY='adv26epic2';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){return null;}};
const store=s=>{try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}};

/* ---------- Cinemáticas ---------- */
const SKY={village:['#1b1a45','#4a3f8f','#a98be8'],sea:['#16234a','#2f5d8f','#9fd0ff'],cave:['#0b0a1e','#1d1a3a','#3b3470'],town:['#2a1f4f','#6a4aa8','#ffb3c6'],mountain:['#0f1a3a','#3f5fb8','#cfe6ff'],tree:['#141238','#3b2f7a','#ffcf9f'],dawn:['#ffb3c6','#ffd9a8','#fff4d6']};
function sceneSVG(bg){const s=SKY[bg]||SKY.village;let layer='';
  const stars=Array.from({length:28},(_,i)=>`<circle class="tw" style="animation-delay:${(i*0.37)%3}s" cx="${(i*67)%400}" cy="${(i*41)%150}" r="${1+i%3*.6}" fill="#fff"/>`).join('');
  if(bg==='village'||bg==='tree'||bg==='town')layer+=`<g class="far">${[0,1,2,3,4,5].map(i=>{const x=i*72-10,hh=60+(i%3)*18;return `<rect x="${x}" y="${300-hh}" width="56" height="${hh}" fill="#2c2457"/><path d="M${x-6} ${300-hh}L${x+28} ${270-hh}L${x+62} ${300-hh}z" fill="#3d3170"/><rect x="${x+12}" y="${312-hh}" width="10" height="12" fill="${bg==='tree'?'#ffd166':'#ffd16655'}"/><rect x="${x+32}" y="${312-hh}" width="10" height="12" fill="${bg==='tree'?'#ffd166':'#ffd16633'}"/>`;}).join('')}</g>`;
  if(bg==='tree'||bg==='village'){const lit=bg==='tree';layer+=`<g class="bigtree"><path d="M200 70L260 260H140z" fill="#1f6b45"/><path d="M200 70L240 180H160z" fill="#2f9e63"/><rect x="190" y="258" width="20" height="24" fill="#5a3a26"/>${Array.from({length:16},(_,i)=>`<circle class="${lit?'bulb on':'bulb'}" style="animation-delay:${i*.18}s" cx="${200+((i%5)-2)*(14+i)}" cy="${110+i*9}" r="4" fill="${lit?['#ff6b8a','#ffd166','#7fe0c0','#8fd0ff'][i%4]:'#ffffff33'}"/>`).join('')}<path class="${lit?'topstar on':'topstar'}" d="M200 52l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z" fill="${lit?'#ffcf33':'#ffffff44'}"/></g>`;}
  if(bg==='sea')layer+=`<g class="waves">${[0,1,2].map(k=>`<path class="wave w${k}" d="M-40 ${250+k*18} Q 0 ${240+k*18} 40 ${250+k*18} T 120 ${250+k*18} T 200 ${250+k*18} T 280 ${250+k*18} T 360 ${250+k*18} T 440 ${250+k*18} V320 H-40z" fill="${['#2f5d8f','#3f75b0','#5a8fd0'][k]}"/>`).join('')}</g><g class="boat"><path d="M150 236h90l-14 18h-62z" fill="#8a5a3c"/><path d="M196 236V170l34 50z" fill="#fff"/></g>`;
  if(bg==='cave')layer+=`<path d="M0 0h400v80Q300 40 200 90T0 70z" fill="#05040f"/><path d="M0 320V240q60-30 120 0t140-10 140 20v70z" fill="#05040f"/>${[60,140,250,330].map((x,i)=>`<path d="M${x} 70l8 ${30+i*6}l8-${30+i*6}z" fill="#9fd0ff55"/>`).join('')}<circle class="glow" cx="300" cy="200" r="30" fill="#ffd16633"/>`;
  if(bg==='mountain')layer+=`<path d="M-20 320L120 120L200 200L280 80L420 320z" fill="#cfe6ff"/><path d="M280 80L310 140L290 130L270 150L250 120z" fill="#fff"/><g class="castle"><rect x="262" y="70" width="36" height="40" fill="#9fd0ff"/><path d="M258 70l22-26 22 26z" fill="#5aa8e6"/><rect x="275" y="88" width="10" height="22" fill="#2c2850"/></g>`;
  if(bg==='dawn')layer+=`<circle cx="200" cy="260" r="70" fill="#fff4b8"/><path d="M0 320V250q100-30 200 0t200 0v70z" fill="#fff"/>`;
  const ground=bg==='sea'?'':`<path d="M0 320V282q100-16 200 0t200 0v38z" fill="${bg==='dawn'?'#fff':'#e9eefc'}"/>`;
  const snow=Array.from({length:22},(_,i)=>`<circle class="sn" style="animation-delay:-${(i*.7)%8}s;animation-duration:${6+(i%5)}s" cx="${(i*37)%400}" cy="-10" r="${1.5+(i%3)}" fill="#fff"/>`).join('');
  return `<svg class="cine-bg" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sk${bg}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s[0]}"/><stop offset=".6" stop-color="${s[1]}"/><stop offset="1" stop-color="${s[2]}"/></linearGradient></defs>
    <rect width="400" height="320" fill="url(#sk${bg})"/>${bg!=='dawn'?stars+'<circle cx="330" cy="50" r="18" fill="#fff6d6" opacity=".9"/>':''}${layer}${ground}${bg==='dawn'?'':snow}</svg>`;}
const CHAR=()=>({mouse:window.G_BUDDY||'',wizard:(G.SPR||{}).wizard||'',snowman:(G.SPR||{}).guard||'',dragon:(G.SPR||{}).dragon||'',goblin:(G.SPR||{}).goblin||''});
G.cine=function(scenes,done){const ov=h('div',{class:'cine'});const stage=h('div',{class:'cine-stage'}),bars=h('div',{class:'cine-bars'}),box=h('div',{class:'cine-box'}),who=h('span',{class:'cine-who'}),p=h('p',{}),hint=h('small',{},'Toca para continuar');
  const skip=h('button',{class:'cine-skip'},'Saltar');box.append(who,p,hint);ov.append(stage,bars,box,skip);document.body.append(ov);G.paused=true;
  let si=0,li=0,closed=false,busy=false;
  const end=()=>{if(closed)return;closed=true;ov.classList.add('out');setTimeout(()=>{ov.remove();G.paused=!!document.querySelector('.sheet,.dlg');},450);done&&done();};
  function showScene(){busy=false;const S=scenes[si];if(!S)return end();stage.innerHTML=sceneSVG(S.bg);const C=CHAR();
    (S.chars||[]).forEach((c,i)=>{const el=h('div',{class:`cine-char ${c.side||'l'}`,style:`animation-delay:${.3+i*.25}s`});if(c.k==='mouse'||c.k==='donarta')el.append(h('div',{class:'buddy'}));else el.innerHTML=C[c.k]||'';stage.append(el);});
    if(S.title){const t=h('div',{class:'cine-title'},h('small',{},S.kicker||''),h('b',{},S.title));stage.append(t);}
    li=0;line();G.tone(392,.3,'sine',.06);G.tone(523,.4,'sine',.05,.2);}
  function line(){const S=scenes[si],L=S.lines[li];const isObj=typeof L==='object';who.textContent=isObj?L.who:'';who.style.display=isObj?'':'none';p.textContent=isObj?L.t:L;p.classList.remove('in');void p.offsetWidth;p.classList.add('in');}
  ov.onclick=e=>{if(e.target===skip||closed||busy)return;li++;if(li>=scenes[si].lines.length){si++;if(si>=scenes.length)return end();busy=true;ov.classList.remove('fadeX');void ov.offsetWidth;ov.classList.add('fadeX');setTimeout(showScene,260);}else line();};
  skip.onclick=e=>{e.stopPropagation();end();};showScene();};

/* ---------- La aventura ---------- */
const MUS={pro:{st:'mystery',lead:'musicbox',arp:'celesta',root:62,bpm:84,seed:2401},muelle:{st:'ocean',lead:'ocarina',arp:'harp',root:64,bpm:88,seed:2402},
  cave:{st:'suspense',lead:'flute',arp:'harp',root:57,bpm:76,seed:2403},bridge:{st:'playful',lead:'flute',arp:'marimba',root:67,bpm:120,seed:2404},
  town:{st:'adventure',lead:'accordion',arp:'guitar',root:65,bpm:112,mode:'major',seed:2405},slope:{st:'snow',lead:'flute',arp:'celesta',root:67,bpm:100,seed:2406},
  jars:{st:'dream',lead:'musicbox',arp:'harp',root:65,bpm:80,seed:2407},boss:{st:'battle',lead:'horn',arp:'stacc',root:62,bpm:132,seed:2408},end:{st:'hero',lead:'ocarina',arp:'harp',root:65,bpm:104,seed:2409}};
let musNow='';function music(k){if(musNow===k||!G.music||!MUS[k])return;musNow=k;try{G.music.start(MUS[k]);}catch(e){}}
const ch=(k,x,z,ry,name,mode)=>({k,x,z,ry:ry||0,name:name||'',mode:mode||'idle'});
const ALLYV={cat:'Gato negro',ham:'Hámster',dragon:'Dragoncito'};
G.games.epic=cx=>{
  const easy=!!cx.opts.easy;
  let S=load()||{n:'pro',F:{k:0},seen:{}};if(S.v!==3)S={v:3,n:'pro',F:{k:0},seen:{}};const F=S.F;let subs=[];musNow='';
  const clean=()=>{subs.forEach(f=>{try{f();}catch(e){}});subs=[];};cx.on(clean);
  const save=()=>store(S);
  const AL={cat:'el gato negro',ham:'el hámster',dragon:'el dragoncito de azúcar'};
  const A=()=>F.ally||'cat',AN=()=>ALLYV[A()];
  const cop=()=>F.copito==='friend'?[ch('copito',2.3,1.6,-.6,'Copito')]:[];
  const N={
    pro:{ch:'Prólogo',mus:'pro',cine:()=>[
      {bg:'village',kicker:'Día 24',title:'La noche en que se apagó la Navidad',cam:0,lines:[
        'En la isla de San Cascabel las luces de Navidad no se compraban: crecían. Nacían cada diciembre en las ramas del árbol de la plaza, tibias como frutas, y la gente las cosechaba al amanecer.',
        'Ese año, la noche del veintitrés, el árbol amaneció pelado. Ni una luz. Solo quedaron las que Pokiesota alcanzó a guardar en el estuche de la víspera, ahora sellado por una costra de escarcha que no cedía ni con agua hirviendo, y un rastro de hielo que subía, derechito y sin pedir permiso, hacia la montaña.']},
      {bg:'village',cam:1,chars:[ch('hero',-.8,3,.4,'Pokiesota'),ch('donarta',.7,3.1,-.4,'DonaRta'),ch('alcaldesa',2,2.2,-.9,'Alcaldesa Pingüina')],lines:[
        {who:'Alcaldesa Pingüina',t:'¡Pokiesota! Menos mal que llegaste. Si el árbol no enciende antes de medianoche, la isla entera se queda sin Navidad.'},
        {who:'DonaRta',t:'Y sin último regalo. No es por presionar, pero es el número veinticuatro.'},
        {who:'DonaRta',t:'Yo voy contigo. Pongo los músculos y el sarcasmo. Tú pones todo lo demás.'}]}],
      game:'e24plaza',gopt:()=>({easy}),go:'muelle'},
    muelle:{ch:'Capítulo 1 · El muelle de los que sueñan',mus:'muelle',cine:()=>[{bg:'sea',kicker:'Capítulo 1',title:'El muelle de los que sueñan',chars:[ch('hero',-.5,2.3,.3,'Pokiesota'),ch(A(),.5,2.8,-.2,AN()),ch('barquero',1.2,1.1,-.7,'Barquero')],lines:[
        'En el muelle, los pescadores dormían de pie, soñando con peces que nunca picaban. Así llevaban once Navidades.',
        {who:'Barquero',t:'Yo no duermo desde que el viento se llevó mi sombrero de la suerte. Y sin sombrero, no zarpo.'},
        {who:'Barquero',t:'Llévate mi bote hasta la Cueva bajo el Mar, si sabes remar entre icebergs. O devuélveme mi sombrero y te doy el mapa del Puente de Galletas.'},
        {who:'DonaRta',t:'Remar o perseguir un sombrero. Los dos caminos llevan a la montaña. Solo uno moja.'}]}],
      choice:{title:'¿Cómo convences al barquero?',text:'Cada camino abre una ruta distinta hacia la montaña.',
        opts:[{t:'Remar entre los icebergs',s:'Te llevas el bote hasta la Cueva bajo el Mar.',set:{route:'cave'},game:'e24row',gopt:()=>({goal:easy?320:420,lives:A()==='cat'?5:4}),say:'Remos al agua. Si ves un iceberg, no lo saludes: esquívalo.',go:'cruce'},
              {t:'Atrapar el sombrero que se lleva el viento',s:'Si lo recuperas, te regala el mapa del Puente de Galletas.',set:{route:'bridge'},inc:1,game:'e24hat',gopt:()=>({goal:easy?5:7,time:A()==='ham'?85:70}),say:'Ayudar primero, viajar después. Eso dice mucho de ti.',go:'cruce'}]}},
    cruce:{ch:'Capítulo 2 · El camino a la montaña',mus:()=>F.route==='cave'?'cave':'bridge',cine:()=>F.route==='cave'?[{bg:'cave',kicker:'Capítulo 2',title:'La Cueva bajo el Mar',chars:[ch('hero',-.6,3,.2,'Pokiesota'),ch(A(),.6,3.3,-.2,AN())],lines:[
          'El bote los dejó en una cueva donde el mar se había quedado quieto de tanto frío. Las paredes sudaban hielo y al fondo brillaba un cristal enorme.',
          {who:'DonaRta',t:'La salida está sellada con ese cristal. Solo se abre con luz. Y casualmente aquí hay espejos y una linterna. Qué conveniente es esta cueva.'}]}]
        :[{bg:'cookies',kicker:'Capítulo 2',title:'El Puente de Galletas',chars:[ch('hero',-.6,5,.2,'Pokiesota'),ch(A(),.6,5.3,-.2,AN())],lines:[
          'El mapa marcaba un puente de galletas de jengibre. Lo que no decía es que el puente se había roto en pedazos que flotaban sobre un mar de leche helada.',
          {who:'DonaRta',t:'Salta de galleta en galleta y no te quedes quieta. Se desmoronan. Como todas las buenas galletas.'}]}],
      game:()=>F.route==='cave'?'e24mirror':'e24cookie',gopt:()=>F.route==='cave'?{time:easy?300:240}:{lives:A()==='cat'?4:3,easy,time:easy?190:150},go:'reloj'},
    reloj:{ch:'Capítulo 3 · El pueblo de los relojes',mus:'town',cine:()=>[{bg:'town',kicker:'Capítulo 3',title:'El pueblo de los relojes sin horas',chars:[ch('relojero',1.6,1.2,-.6,'Relojero'),ch('hero',-.6,2.6,.3,'Pokiesota'),ch(A(),.4,3,-.1,AN()),ch('soldier',-3,-2.5,.4),ch('soldier',3,-2.5,-.4)],lines:[
        'Al pie de la montaña había un pueblo donde todos los relojes marcaban la misma hora: las once y cuarenta y siete. La hora exacta en que pasó Don Escarcha.',
        {who:'Relojero',t:'Desde entonces nadie envejece, nadie despierta y nadie cumple años. Suena bien, hasta que te das cuenta de que tampoco llega la Navidad.'},
        {who:'Relojero',t:'La torre perdió tres engranajes. Devuélvelos y toca la campana. Los soldados de nieve del mago no te lo van a poner fácil.',cam:1}]}],
      game:'e24clocks',gopt:()=>({easy}),go:'pueblo'},
    pueblo:{ch:'Capítulo 3 · La plaza de los soldados',mus:'town',cine:()=>[{bg:'town',cam:1,chars:[ch('relojero',1.4,1.4,-.5,'Relojero'),ch('hero',-.6,2.6,.3,'Pokiesota'),ch('soldier',-2,-.6,.2,'Soldado de nieve'),ch('soldier',0,-1.2,0),ch('soldier',2,-.6,-.2)],lines:[
        {who:'Relojero',t:'¡El pueblo despertó! Pero los soldados se reagruparon en la plaza y no se piensan mover.'},
        {who:'Soldado de nieve',t:'¡Por orden de Don Escarcha, esta plaza es de hielo! ¡Y el hielo no se negocia!'},
        {who:'Relojero',t:'Puedes sacarlos a bolazos… o hacerlos bailar con bengalas. Dicen que los soldados de nieve bailan cuando nadie los ve.'}]}],
      choice:{title:'¿Cómo salvas la plaza?',text:'Una decisión de fuerza o de corazón. Alguien en la montaña se va a enterar.',
        opts:[{t:'Guerra de bolas de nieve',s:'Haz bolas y derríbalos mientras se esconden tras sus muros.',set:{plaza:'fight'},game:'e24fight',gopt:()=>({need:easy?1:2,dragon:A()==='dragon',time:easy?190:150}),say:'Guerra de nieve. Que nadie diga que no te avisaron.',go:'copito'},
              {t:'Hacerlos bailar con bengalas',s:'Repite la secuencia de bengalas pisando las plataformas.',set:{plaza:'music'},inc:1,game:'e24dance',gopt:()=>({rounds:easy?4:5,lives:A()==='cat'?4:3}),say:'Ganar sin pelear. Eso sí es de heroína.',go:'copito'}]}},
    copito:{ch:'Capítulo 3 · Copito',mus:'town',cine:()=>[{bg:'town',cam:1,chars:[ch('copito',.3,1.4,0,'Copito'),ch('hero',-.8,2.8,.4,'Pokiesota'),ch(A(),1.2,2.9,-.4,AN())],lines:[
        {who:'Copito',t:F.plaza==='music'?'Nunca había bailado… ¿eso que sentí era alegría? Don Escarcha nos prohibió sentir cosas.':'No me derritas, por favor. Yo solo seguía órdenes. Don Escarcha me hizo de nieve y me puso a vigilar sin preguntarme.'},
        {who:'Copito',t:'Sé dónde guardó las luces: en una cueva de caramelo en la ladera. Pero si te ayudo… me va a convertir en agua.'}]}],
      choice:{title:'¿Qué haces con Copito?',text:'El muñeco tiembla. Le falta un botón y le sobra miedo.',
        opts:[{t:'Darle tu bufanda y llevarlo contigo',s:'Un amigo más. En la cima te cubrirá con un escudo de nieve.',set:{copito:'friend'},inc:1,say:'Una bufanda menos, un amigo más. Buen negocio.',go:'ladera'},
              {t:'Encerrarlo en un bloque de hielo',s:'Uno menos que vigilar. Llevaba una poción en el bolsillo: un corazón extra.',set:{copito:'frozen'},say:'Práctico. Frío, pero práctico.',go:'ladera'}]}},
    ladera:{ch:'Capítulo 4 · La ladera de hielo',mus:'slope',cine:()=>[{bg:'mountain',kicker:'Capítulo 4',title:'La ladera de hielo',chars:[ch('hero',-.6,2.6,.3,'Pokiesota'),ch(A(),.5,2.9,-.2,AN())].concat(cop()),lines:[
        'La montaña de Don Escarcha no tiene caminos: tiene abismos, témpanos que se mueven y carámbanos con mala puntería. Bueno, con buena puntería.',
        F.copito==='friend'?{who:'Copito',t:'En la subida se le cayeron tres frascos de luz al mago. Si los juntas, la puerta de la cima te reconoce.'}:{who:'DonaRta',t:'Dicen que en la subida hay tres frascos de luz perdidos. Sin ellos, la puerta de la cima ni se entera de que existes.'}]}],
      game:'e24slope',gopt:()=>({easy}),go:'luces'},
    luces:{ch:'Capítulo 4 · Las luces en frascos',mus:'jars',cine:()=>[{bg:'mountain',cam:1,o:{jars:true},chars:[ch('hero',-.6,2.6,.3,'Pokiesota'),ch(A(),.5,2.9,-.2,AN())].concat(cop()),lines:[
        'En la cueva de caramelo estaban las luces del árbol: encerradas en frascos de dulce congelado, latiendo como luciérnagas tristes.',
        F.copito==='friend'?{who:'Copito',t:'Hay dos formas: derretir los frascos con chocolate caliente… o llevar una chispa por el cable de luces hasta el árbol. Yo te ayudo con cualquiera.'}:{who:'DonaRta',t:'Chocolate caliente o cable de luces. Las dos funcionan. Una pide pulso, la otra equilibrio.'}]}],
      choice:{title:'¿Cómo liberas las luces?',text:'Las dos funcionan. Una es de pulso, la otra de equilibrio.',
        opts:[{t:'Derretir los frascos con chocolate caliente',s:'Llena cada frasco justo entre la línea verde y la roja.',set:{lights:'candy'},game:'e24choco',gopt:()=>({goal:easy?4:6,fails:F.copito==='friend'?4:3}),say:'Chocolate caliente. La solución a la mitad de los problemas del mundo.',go:'cima'},
              {t:'Llevar la chispa por el cable de luces',s:'Camina por el cable sobre el vacío y salta las chispas rojas.',set:{lights:'wire'},game:'e24wire',gopt:()=>({lives:(F.copito==='friend'?4:3)+(easy?1:0)}),say:'Equilibrio sobre el vacío. Respira y no mires abajo. Mentira: sí mira, ahí está el camino.',go:'cima'}]}},
    cima:{ch:'Capítulo 5 · La cima',mus:'boss',cine:()=>[{bg:'summit',kicker:'Capítulo 5',title:'La cima de Don Escarcha',chars:[ch('escarcha',0,-3,0,'Don Escarcha'),ch('hero',-1.2,2,Math.PI*.85,'Pokiesota'),ch(A(),1.1,2.3,-Math.PI*.85,AN())].concat(F.copito==='friend'?[ch('copito',2.3,1.4,-2.4,'Copito')]:[]),lines:[
        {who:'Don Escarcha',t:'¿Tú? ¿Una muchacha y un ratón con gorro? La Navidad es ruido, luces y abrazos innecesarios.'},
        {who:'Don Escarcha',t:F.plaza==='music'?'Mis soldados me contaron que los hiciste bailar. Bailar. Qué cosa más ridícula… y qué cosa más… no. No importa.':'Mis soldados me contaron que los venciste. Eres fuerte. Yo también lo fui, antes de quedarme solo.',cam:1},
        F.copito==='friend'?{who:'Copito',t:'Señor… ella me dio su bufanda. Nadie me había dado nada nunca.'}:{who:'DonaRta',t:'Ahora sí, Pokiesota. Todo lo que hiciste hasta aquí cuenta. Literalmente: tengo una libreta.'}]}],
      game:'e24boss',gopt:()=>({ally:A(),copito:F.copito,plaza:F.plaza,kind:(F.k||0)>=2,easy,lives:(A()==='cat'?6:5)+(F.copito==='frozen'?1:0)}),go:'fin'},
    fin:{end:true}
  };
  const box=h('div',{class:'epic'});
  const status=t=>cx.say(`${(N[S.n]||{}).ch||''}${t?' · '+t:''}`);
  function frame(){clean();cx.host.innerHTML='';box.innerHTML='';cx.host.append(box);}
  function goto(n){S.n=n;save();run();}
  function cine(sc,done){(G.cine3d||G.cine)(sc,done);}
  function choice(c){frame();status('Decisión');const sc=h('div',{class:'epic-card'},h('div',{class:'epic-ch'},N[S.n].ch),h('h3',{},c.title),h('p',{},c.text));const list=h('div',{class:'st-choices'});
    c.opts.forEach((o,k)=>{const b=h('button',{class:'st-ch epic-opt',style:`animation-delay:${k*90}ms`},h('b',{},o.t),h('small',{},o.s));
      b.onclick=()=>{if(list.dataset.done)return;list.dataset.done=1;Object.assign(F,o.set);F.k=(F.k||0)+(o.inc||0);save();G.sfx.ok();if(o.say)G.talk(o.say,'',2800);
        if(o.game){S.pend={game:o.game,go:o.go,oi:k};save();play();}else goto(o.go);};list.append(b);});
    sc.append(list);box.append(sc);}
  function play(){const P=S.pend,node=N[S.n];const opt=node.choice?(typeof node.choice==='function'?node.choice():node.choice).opts[P.oi]:node;
    const name=typeof opt.game==='function'?opt.game():opt.game;clean();cx.host.innerHTML='';
    if(!G.games[name]){S.pend=null;save();return goto(opt.go);}
    const sub=Object.assign({},cx,{opts:opt.gopt?opt.gopt():{},say:t=>status(t),on:fn=>subs.push(fn),report:r=>{Object.assign(F,r);save();},
      win:()=>{clean();G.sfx.ok();S.pend=null;save();goto(opt.go);},
      lose:(t,m)=>{cx.lose(t,(m||'')+' Tu aventura está guardada en este capítulo.',()=>{document.querySelectorAll('.veil.lose').forEach(e=>e.remove());play();});}});
    G._subwin=sub.win;G.games[name](sub);}
  function ending(){const kind=F.final==='peace'?'paz':F.copito==='friend'?'copito':F.k>=1?'tibia':'fria';
    const T={paz:'La risa descongelada',copito:'La estrella de Copito',tibia:'El invierno tibio',fria:'La victoria de hielo'}[kind];
    const lines={paz:['Don Escarcha bajó de la montaña con su luz en la mano, despacito, como quien carga algo que se puede romper. Pidió permiso para entrar a la plaza.','Esa noche bailó con los soldados de nieve. Muy mal. A nadie le importó.'],
      copito:['Copito trepó al árbol de la plaza con su bufanda nueva y colocó la estrella en la punta. Dijo que era el mejor día de su vida.','Tenía apenas dos días de vida, pero igual lo dijo en serio.'],
      tibia:['Las luces volvieron al árbol y la isla encendió sus ventanas una por una.','No hubo abrazos con el mago, pero alguien le dejó un plato de natilla en la puerta. A la mañana siguiente el plato estaba vacío.'],
      fria:['Las luces volvieron al árbol, y eso es lo que importa.','Aunque en la montaña quedó un frío raro, como de algo que se pudo arreglar de otra manera.']}[kind];
    const ally={cat:'El gato negro se acurrucó a tus pies, satisfecho de haberte cuidado toda la noche.',ham:'El hámster repartió semillas a todo el pueblo como si fueran regalos.',dragon:'El dragoncito de azúcar encendió la última vela de un estornudo y pidió perdón tres veces.'}[A()];
    const dancers=[ch('hero',0,4.2,0,'Pokiesota','dance'),ch('donarta',-1.4,4.4,.3,'DonaRta','dance'),ch(A(),1.4,4.4,-.3,AN(),'dance'),ch('alcaldesa',-2.8,3.6,.5,'Alcaldesa Pingüina','dance'),ch('relojero',2.8,3.6,-.5,'Relojero','dance'),ch('barquero',-4,2.4,.7,'Barquero','dance')]
      .concat(F.copito==='friend'?[ch('copito',4,2.4,-.7,'Copito','dance')]:[]).concat(kind==='paz'?[ch('escarcha',0,1.8,0,'Don Escarcha','dance')]:[]);
    music('end');
    cine([{bg:'tree',kicker:'Epílogo',title:T,cam:0,chars:dancers,lines:lines.concat([ally,'Esa misma noche la escarcha del estuche de la víspera se derritió sola, y las luces que habías guardado volaron a sus ramas como si nunca se hubieran ido.','Y a medianoche, el árbol de San Cascabel se encendió entero. Toda la isla brilló. Y alguien, que llevaba todo diciembre esperando este momento, también.'])},
      {bg:'tree',cam:1,chars:dancers,lines:[{who:'DonaRta',t:'Lo hiciste, Pokiesota. Veinticuatro días, veinticuatro retos.'},
        {who:'DonaRta',t:`Fuiste con ${AL[A()]}, ${F.route==='cave'?'cruzaste la cueva de los espejos':'cruzaste el puente de galletas'}, ${F.plaza==='music'?'hiciste bailar a los soldados':'ganaste la guerra de nieve'} y ${F.copito==='friend'?'te hiciste amiga de Copito':'congelaste a Copito'}. Final: «${T}».`},
        {who:'DonaRta',t:'Ahora sí: ven a buscarme. El último regalo te está esperando. Y esta vez, de verdad, no hay ningún jefe final.'}]}],
      ()=>{try{localStorage.removeItem(KEY);}catch(e){}cx.win();});}
  function run(){const node=N[S.n];if(!node){S={v:3,n:'pro',F:{k:0},seen:{}};Object.assign(F,S.F);save();return run();}
    if(node.end)return ending();
    const mk=typeof node.mus==='function'?node.mus():node.mus;music(mk);
    if(S.pend)return play();
    frame();status();
    const next=()=>{const c=node.choice?(typeof node.choice==='function'?node.choice():node.choice):null;
      if(c)return choice(c);if(node.game){S.pend={game:node.game,go:node.go,oi:0};save();return play();}goto(node.go);};
    if(node.cine&&!S.seen[S.n]){S.seen[S.n]=1;save();cine(node.cine(),next);}else next();}
  if(S.n!=='pro')G.talk('Seguimos donde quedamos: '+((N[S.n]||{}).ch||'')+'.','',3200);
  run();
};
G.epicDbg={get S(){return load();}};
})();
