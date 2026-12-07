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
    (S.chars||[]).forEach((c,i)=>{const el=h('div',{class:`cine-char ${c.side||'l'}`,style:`animation-delay:${.3+i*.25}s`});el.innerHTML=C[c.k]||'';stage.append(el);});
    if(S.title){const t=h('div',{class:'cine-title'},h('small',{},S.kicker||''),h('b',{},S.title));stage.append(t);}
    li=0;line();G.tone(392,.3,'sine',.06);G.tone(523,.4,'sine',.05,.2);}
  function line(){const S=scenes[si],L=S.lines[li];const isObj=typeof L==='object';who.textContent=isObj?L.who:'';who.style.display=isObj?'':'none';p.textContent=isObj?L.t:L;p.classList.remove('in');void p.offsetWidth;p.classList.add('in');}
  ov.onclick=e=>{if(e.target===skip||closed||busy)return;li++;if(li>=scenes[si].lines.length){si++;if(si>=scenes.length)return end();busy=true;ov.classList.remove('fadeX');void ov.offsetWidth;ov.classList.add('fadeX');setTimeout(showScene,260);}else line();};
  skip.onclick=e=>{e.stopPropagation();end();};showScene();};

/* ---------- La aventura ---------- */
G.games.epic=cx=>{
  const easy=!!cx.opts.easy;
  let S=load()||{n:'pro',F:{k:0},seen:{}};const F=S.F;let subs=[];
  const clean=()=>{subs.forEach(f=>{try{f();}catch(e){}});subs=[];};cx.on(clean);
  const save=()=>store(S);
  const AL={cat:'el gato negro',ham:'el hámster',dragon:'el dragoncito'};
  const N={
    pro:{ch:'Prólogo',cine:()=>[
      {bg:'village',kicker:'Día 24',title:'La noche en que se apagó la Navidad',lines:[
        'En la isla de San Cascabel las luces de Navidad no se compraban: crecían. Nacían cada diciembre en las ramas del árbol de la plaza, tibias como frutas, y la gente las cosechaba al amanecer para colgarlas en las ventanas.',
        'Ese año, la noche del veintitrés, el árbol amaneció pelado. Ni una luz. Solo un rastro de escarcha que subía, derechito y sin pedir permiso, hacia la montaña.',
        'Los viejos dijeron que había sido Don Escarcha, un mago que llevaba tanto tiempo solo que se le había congelado la risa, y que desde entonces odiaba todo lo que brillara.']},
      {bg:'village',chars:[{k:'mouse',side:'r'}],lines:[{who:'DonaRta',t:'Pokiesota… si el árbol no enciende antes de medianoche, no habrá último regalo. Ni para ti ni para nadie en la isla.'},{who:'DonaRta',t:'No vas sola: voy contigo. Yo pongo los músculos, tú pones el cerebro. Y el bolsillo, que hace frío.'}]}],
      choice:{title:'¿A quién despiertas para que te acompañe?',text:'Tres amigos duermen en la plaza. Solo uno cabe en tu bolsillo de aventuras. Lo que elijas te seguirá hasta la última página.',
        opts:[{t:'Al gato negro',s:'Ve en la oscuridad. Una vida extra en cada prueba.',set:{ally:'cat'},go:'muelle'},{t:'Al hámster',s:'Carga provisiones: pociones y caminos más cortos.',set:{ally:'ham'},go:'muelle'},{t:'Al dragoncito de azúcar',s:'Más daño en el duelo final. Y calienta las manos.',set:{ally:'dragon'},go:'muelle'}]}},
    muelle:{ch:'Capítulo 1 · El muelle de los que sueñan',cine:()=>[{bg:'sea',kicker:'Capítulo 1',title:'El muelle de los que sueñan',lines:[
        'En el muelle, los pescadores dormían de pie, con los ojos abiertos, soñando con peces que nunca picaban. Así llevaban once Navidades.',
        'Solo uno estaba despierto: el barquero, que no dormía desde el día en que el viento se llevó su sombrero de la suerte.',
        {who:'Barquero',t:'Si me traes un pescado, te llevo en mi bote hasta la cueva bajo el mar. Si me encuentras el sombrero… te regalo el mapa del Puente de Galletas. Tú escoges.'}]}],
      choice:{title:'¿Cómo convences al barquero?',text:'Cada camino abre una ruta distinta hacia la montaña.',
        opts:[{t:'Remar el bote del barquero entre icebergs',s:'Lo llevas tú misma hasta la Cueva bajo el Mar.',set:{route:'cave'},game:'row',gopt:()=>({goal:easy?320:450,lives:F.ally==='cat'?4:3}),win:'Llegas a la boca de la cueva con los brazos temblando. El barquero, desde el muelle, por fin bosteza.',go:'cruce'},
              {t:'Atrapar el sombrero que se lleva el viento',s:'Si lo recuperas, te regala el mapa del Puente de Galletas.',set:{route:'bridge'},inc:1,game:'hatwind',gopt:()=>({goal:easy?5:7,time:F.ally==='ham'?46:40}),win:'El barquero se pone el sombrero y llora de felicidad. Te da el mapa… y un abrazo que huele a sal.',go:'cruce'}]}},
    cruce:{ch:'Capítulo 2 · El camino a la montaña',cine:()=>F.route==='cave'?[{bg:'cave',kicker:'Capítulo 2',title:'La Cueva bajo el Mar',lines:['El bote los dejó en una cueva donde el mar se había quedado quieto de tanto frío. Las paredes sudaban hielo y en el fondo algo respiraba despacio.',{who:'DonaRta',t:'La salida está sellada con un cristal que solo se abre con luz. Gira los espejos de hielo y guía el rayo de tu linterna hasta él.'}]}]
        :[{bg:'town',kicker:'Capítulo 2',title:'El Puente de Galletas',lines:['El mapa marcaba un puente de galletas de jengibre, pero el puente se había roto en pedazos que flotaban sobre el mar de leche helada.',{who:'DonaRta',t:'Salta de galleta en galleta. Mantén para cargar, suelta para saltar. Y no te quedes quieta: se desmoronan.'}]}],
      game:()=>F.route==='cave'?'mirrors':'cookiejump',gopt:()=>F.route==='cave'?{rows:7,cols:6,min:easy?3:5,decoys:easy?2:5}:{goal:easy?7:(F.ally==='ham'?8:10),lives:F.ally==='cat'?4:3},
      win:()=>F.route==='cave'?'Saliste de la cueva con el corazón en la garganta y los pies mojados.':'Cruzaste el puente. Detrás de ti, se derrumbó en migajas.',go:'pueblo'},
    pueblo:{ch:'Capítulo 3 · El pueblo de los relojes',cine:()=>[{bg:'town',kicker:'Capítulo 3',title:'El pueblo de los relojes sin horas',lines:['Al pie de la montaña estaba un pueblo donde todos los relojes marcaban la misma hora: la hora en que Don Escarcha pasó por allí.','Los soldados de nieve del mago rodeaban la plaza. Los niños miraban desde las ventanas empañadas.',{who:'Alcaldesa Pingüina',t:'¡Ayúdanos! Puedes enfrentarlos con tu escudo… o distraerlos con música. Dicen que los soldados de nieve bailan cuando nadie los ve.'}]}],
      choice:{title:'¿Cómo salvas la plaza?',text:'Una decisión de fuerza o de corazón. Alguien en la montaña se va a enterar.',
        opts:[{t:'Guerra de bolas de nieve',s:'Derriba a los soldados con tu resortera.',set:{plaza:'fight'},game:'sling',gopt:()=>({shots:easy?18:(F.ally==='dragon'?15:13)}),win:'Los soldados se rinden. Uno de ellos, el más chiquito, no se va.',go:'copito'},
              {t:'Distraerlos con fuegos artificiales',s:'Enciende bengalas a tiempo y ponlos a bailar.',set:{plaza:'music'},inc:1,game:'sparkler',gopt:()=>({goal:easy?7:10,total:14}),win:'Los soldados bailan hasta derretirse de risa. Uno, el más chiquito, se queda mirándote.',go:'copito'}]}},
    copito:{ch:'Capítulo 3 · El pueblo de los relojes',cine:()=>[{bg:'town',chars:[{k:'snowman',side:'l'}],lines:[{who:'Copito',t:F.plaza==='music'?'Nunca había bailado… ¿eso que sentí era alegría? Don Escarcha nos prohibió sentir cosas.':'No me derritas, por favor. Yo solo seguía órdenes. Don Escarcha me hizo de nieve y me puso a trabajar sin pagarme.'},{who:'Copito',t:'Sé dónde guardó las luces. Pero si te ayudo… me va a convertir en agua.'}]}],
      choice:{title:'¿Qué haces con Copito?',text:'El muñeco tiembla. Le falta un botón y le sobra miedo.',
        opts:[{t:'Darle tu bufanda y llevarlo contigo',s:'Un amigo más. Quizás vale más que cualquier ventaja.',set:{copito:'friend'},inc:1,go:'luces'},
              {t:'Encerrarlo en un bloque de hielo',s:'Uno menos. Tenía una poción en el bolsillo.',set:{copito:'frozen'},go:'luces'}]}},
    luces:{ch:'Capítulo 4 · Las luces en frascos',cine:()=>[{bg:'mountain',kicker:'Capítulo 4',title:'Las luces en frascos',lines:['En la ladera, dentro de una cueva de caramelo, estaban las luces del árbol: encerradas en frascos de dulce congelado, latiendo como luciérnagas tristes.',F.copito==='friend'?{who:'Copito',t:'Hay dos formas: derretir los frascos con chocolate caliente… o llevar una chispa por el cable mágico que va hasta el árbol. Yo te ayudo con cualquiera.'}:{who:'DonaRta',t:'Sin nadie que conozca el truco, tendrás que escoger tú. Chocolate o cable. Rápido, que se apagan.'}]}],
      choice:{title:'¿Cómo liberas las luces?',text:'Las dos funcionan. Una es de suerte, otra es de cabeza.',
        opts:[{t:'Derretir los frascos con chocolate caliente',s:'Llena cada frasco justo hasta la franja.',set:{lights:'candy'},game:'pour',gopt:()=>({goal:easy?4:6,fails:F.copito==='friend'?4:3}),win:'Los frascos se derriten y las luces salen volando como abejitas de colores.',go:'cima'},
              {t:'Llevar la chispa por el cable de luces',s:'Recorre el cable sin tocar los bordes.',set:{lights:'wire'},game:'buzz',gopt:()=>({lives:F.copito==='friend'?4:3}),win:'El cable chispea y las luces se encienden una por una, en fila, rumbo al árbol.',go:'cima'}]}},
    cima:{ch:'Capítulo 5 · La cima',cine:()=>[{bg:'mountain',kicker:'Capítulo 5',title:'La cima de Don Escarcha',chars:[{k:'wizard',side:'r'}].concat(F.copito==='friend'?[{k:'snowman',side:'l'}]:[]),lines:[
        {who:'Don Escarcha',t:'¿Tú? ¿Una muchacha y un ratón con gorro? La Navidad es ruido, luces y abrazos innecesarios.'},
        {who:'Don Escarcha',t:F.plaza==='music'?'Mis soldados me contaron que los hiciste bailar. Bailar. Qué cosa más ridícula… y qué cosa más… no. No importa.':'Mis soldados me contaron que los venciste. Eres fuerte. Yo también lo fui, antes de quedarme solo.'},
        F.copito==='friend'?{who:'Copito',t:'Señor… ella me dio su bufanda. Nadie me había dado nada nunca.'}:{who:'DonaRta',t:'Ahora sí, Pokiesota. Lo que hiciste hasta aquí cuenta.'}]}],
      choice:()=>{const kind=(F.k||0)>=2;return{title:'El duelo final',text:kind?'Tu bondad llegó hasta aquí: si lo debilitas lo suficiente, quizás puedas ofrecerle algo distinto a una pelea.':'No hay atajos. Esquiva su hielo y devuélvele la luz.',
        opts:[{t:'Enfrentar a Don Escarcha',s:'Esquiva el hielo, lanza luces y resiste sus tres fases.',set:{final:'duel'},game:'frostboss',gopt:()=>({hp:easy?70:(F.copito==='friend'&&F.plaza==='music'?85:F.copito==='frozen'?115:100),lives:(F.ally==='cat'?6:5)+(F.copito==='frozen'?1:0),bonus:F.ally==='dragon'?2:0,shield:F.copito==='friend',kind}),go:'fin'}]};}},
    fin:{end:true}
  };
  function dndOpts(){const calm=F.copito==='friend'&&F.plaza==='music';
    return{foes:[{k:'guard',name:'Guardia de escarcha',hp:easy?12:16,ac:11,atk:3,dn:6,db:1},{k:'wizard',name:'Don Escarcha',hp:easy?26:calm?28:F.copito==='frozen'?38:34,ac:14,atk:F.copito==='frozen'?6:5,dn:10,db:1,dc:calm?12:F.copito==='frozen'?18:15}],
      bonus:F.ally==='dragon'?2:0,acBonus:F.ally==='cat'?1:0,potBonus:(F.ally==='ham'?1:0)+(F.copito==='frozen'?1:0),block:F.copito==='friend',blockText:'¡Copito se interpone y recibe la ventisca por ti! Queda un poquito más flaco, pero sonríe.',rest:8};}
  const box=h('div',{class:'epic'});
  const status=t=>cx.say(`${(N[S.n]||{}).ch||''}${t?' · '+t:''}`);
  function frame(){clean();cx.host.innerHTML='';box.innerHTML='';cx.host.append(box);}
  function goto(n){S.n=n;save();run();}
  function choice(c){frame();status('Decisión');const sc=h('div',{class:'epic-card'},h('div',{class:'epic-ch'},N[S.n].ch),h('h3',{},c.title),h('p',{},c.text));const list=h('div',{class:'st-choices'});
    c.opts.forEach((o,k)=>{const b=h('button',{class:'st-ch epic-opt',style:`animation-delay:${k*90}ms`},h('b',{},o.t),h('small',{},o.s));
      b.onclick=()=>{if(list.dataset.done)return;list.dataset.done=1;Object.assign(F,o.set);F.k=(F.k||0)+(o.inc||0);save();G.sfx.ok();G.talk(G.fresh&&G.fresh(['Anotado en mi libreta. Esto va a tener consecuencias.','Ok… no sé si fue buena idea. Ya veremos.','Interesante decisión. Yo hubiera hecho lo mismo. O no.','Una mariposa acaba de mover un ala en algún lado.'])||'Anotado.','',2600);
        if(o.game){S.pend={game:o.game,go:o.go,win:o.win,oi:k};save();play();}else goto(o.go);};list.append(b);});
    sc.append(list);box.append(sc);}
  function play(){const P=S.pend,node=N[S.n];const opt=node.choice?(typeof node.choice==='function'?node.choice():node.choice).opts[P.oi]:node;
    const name=typeof opt.game==='function'?opt.game():opt.game;clean();cx.host.innerHTML='';
    const sub=Object.assign({},cx,{opts:opt.gopt?opt.gopt():{},say:t=>status(t),on:fn=>subs.push(fn),report:r=>{F.spared=r.spared;save();},
      win:()=>{clean();G.sfx.ok();const w=typeof opt.win==='function'?opt.win():opt.win;S.pend=null;save();
        if(w)G.cine([{bg:S.n==='luces'||S.n==='cima'?'mountain':S.n==='muelle'?'sea':'town',lines:[w]}],()=>goto(opt.go));else goto(opt.go);},
      lose:(t,m)=>{cx.lose(t,(m||'')+' Tu aventura está guardada en este capítulo.',()=>{document.querySelectorAll('.veil.lose').forEach(e=>e.remove());play();});}});
    G._subwin=sub.win;G.games[name](sub);}
  function ending(){const kind=F.final==='riddle'||(F.spared||[]).includes('wizard')?'paz':F.copito==='friend'?'copito':F.k>=1?'tibia':'fria';
    const T={paz:'La risa descongelada',copito:'La estrella de Copito',tibia:'El invierno tibio',fria:'La victoria de hielo'}[kind];
    const lines={paz:['Don Escarcha dejó caer su bastón. Primero le temblaron los labios, después los hombros, y al final, por primera vez en doscientos años, se rió. Era una risa oxidada, que crujía como hielo en primavera.','Devolvió las luces una por una, y pidió permiso para bajar al pueblo. Esa noche bailó con los soldados de nieve en la plaza, muy mal, y a nadie le importó.'],
      copito:['Don Escarcha cayó sobre la nieve, vencido. Copito se acercó, se quitó la bufanda y se la puso al mago. Nadie dijo nada durante un rato largo.','Luego Copito trepó al árbol de la plaza y colocó la estrella en la punta. Dijo que era el mejor día de su vida. Tenía dos días de vida, pero igual lo dijo en serio.'],
      tibia:['Don Escarcha se rindió, cansado. Las luces volvieron al árbol y la isla encendió sus ventanas una por una.','No hubo abrazos con el mago, pero alguien le dejó un plato de natilla en la puerta. A la mañana siguiente el plato estaba vacío.'],
      fria:['Don Escarcha cayó y su castillo se deshizo en neblina. Las luces escaparon de su bastón y volaron hacia el árbol.','Ganaste, y eso es lo que importa. Aunque en la montaña quedó un frío raro, como de algo que se pudo arreglar de otra manera.']}[kind];
    const alias={cat:'El gato negro se acurrucó a tus pies, satisfecho de haberte cuidado toda la noche.',ham:'El hámster repartió semillas a todo el pueblo como si fueran regalos.',dragon:'El dragoncito de azúcar encendió la última vela de un estornudo y pidió perdón tres veces.'}[F.ally]||'';
    G.cine([{bg:'tree',kicker:'Epílogo',title:T,chars:[{k:'mouse',side:'r'}],lines:lines.concat([alias,'Y a medianoche, el árbol de San Cascabel se encendió entero. Toda la isla brilló. Y alguien, que llevaba todo diciembre esperando este momento, también.'].filter(Boolean))},
      {bg:'dawn',lines:[{who:'DonaRta',t:'Lo hiciste, Pokiesota. Veinticuatro días, veinticuatro retos.'},{who:'DonaRta',t:`Fuiste con ${AL[F.ally]||'alguien'}, ${F.route==='cave'?'cruzaste la cueva':'cruzaste el puente'}, ${F.plaza==='music'?'hiciste bailar a los soldados':'defendiste la plaza'} y ${F.copito==='friend'?'perdonaste a Copito':'congelaste a Copito'}. Final: «${T}».`},{who:'DonaRta',t:'Ahora sí: ven a buscarme. El último regalo te está esperando.'}]}],
      ()=>{try{localStorage.removeItem(KEY);}catch(e){}cx.win();});}
  function run(){const node=N[S.n];if(!node){S={n:'pro',F:{k:0},seen:{}};Object.assign(F,S.F);save();return run();}
    if(node.end)return ending();
    if(S.pend)return play();
    frame();status();
    const next=()=>{const c=node.choice?(typeof node.choice==='function'?node.choice():node.choice):null;
      if(c)return choice(c);if(node.game){S.pend={game:node.game,go:node.go,win:node.win,oi:0};save();return play();}goto(node.go);};
    if(node.cine&&!S.seen[S.n]){S.seen[S.n]=1;save();G.cine(node.cine(),next);}else next();}
  if(S.n!=='pro')G.talk('Seguimos donde quedamos: '+((N[S.n]||{}).ch||'')+'.','',3200);
  run();
};
})();
