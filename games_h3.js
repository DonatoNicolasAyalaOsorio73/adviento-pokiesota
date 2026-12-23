/* ===== Día 23 · La víspera de las luces =====
   La noche del 23, en San Cascabel, las luces del árbol maduran y caen. Pokiesota las recoge y las guarda
   en el estuche de la víspera mientras los duendes de escarcha intentan robárselas. A medianoche pasa algo
   que deja todo listo para la gran aventura del día 24. */
(function(){
const {h}=G;const R=(a,b)=>a+Math.random()*(b-a),TT=Math.PI*2,near=(a,b,c,d)=>Math.hypot(a-c,b-d);
const E=()=>G.E24,CC=()=>G.cine3dChars;
const COLS=['#ff4d6d','#ffd23f','#4fb6ff','#3ee0a6','#ff9a45','#c49cff'];
const ch=(k,x,z,ry,name,mode)=>({k,x,z,ry:ry||0,name:name||'',mode:mode||'idle'});

function lvVispera(w){const{T,scene,M,mesh,grp,rbox,sph,solid,HS,cx}=w;const o=cx.opts||{};const say=w.say;const easy=!!o.easy;
  const GOAL=window.__V23GOAL||o.goal||(easy?22:30),MAXSTOLEN=easy?34:28,DUR=window.__V23DUR||240;
  w.bounds=[-10,10,-10,10];HS.x=0;HS.z=4.5;scene.background=new T.Color('#1a1640');scene.fog=new T.Fog('#1a1640',15,34);
  w.light({sky:'#b9c6ff',gnd:'#3a2f6a',sun:'#dfe6ff',si:1.3,hi:1.0,ext:13,pos:[6,12,8]});
  E().ground(w,'#ffffff',[70,70],E().snowTex(w));const snow=E().snowfall(w,300,12);
  const plaza=mesh(new T.CircleGeometry(6,40),M('#b8b0d8',{roughness:.9}),0,.012,0,scene,false);plaza.rotation.x=-Math.PI/2;plaza.receiveShadow=true;
  for(let i=0;i<26;i++){const a=i/26*TT;w.pine(Math.cos(a)*R(14,20),Math.sin(a)*R(14,20),R(1.3,2));}
  [[-8,-6,'#ffd6e0','#e85d75'],[8,-6,'#d6ecff','#4a7ad0'],[-8.2,5,'#fff1c4','#e0894a'],[8.2,5,'#e2ffe0','#3ea06a']].forEach(([x,z,c,r])=>{w.house(x,z,c,r);solid(x,z,3.1,2.7,2.5);});
  [[-4,4],[4,4],[-4,-4.5],[4,-4.5]].forEach(([x,z])=>{mesh(new T.CylinderGeometry(.06,.08,2.6,8),M('#2c2a3a',{metalness:.5}),x,1.3,z);mesh(rbox(.36,.42,.36,.06),new T.MeshStandardMaterial({color:'#ffe9a8',emissive:'#ffc86b',emissiveIntensity:1}),x,2.75,z,scene,false);const gl=w.glow('#ffd08a',2);gl.position.set(x,2.75,z);scene.add(gl);solid(x,z,.3,.3,2.6);});
  // el árbol con sus luces maduras
  const tree=grp(0,0,-1);mesh(new T.CylinderGeometry(.35,.5,1.4,12),M('#6a4428'),0,.7,0,tree);const tiers=[[2.3,2,1.5],[1.9,1.8,2.8],[1.4,1.5,3.9],[.9,1.2,4.9]];
  const treeM=new T.MeshStandardMaterial({color:'#2f9e63',roughness:.8,transparent:true,opacity:1});tiers.forEach(([r,hh,y])=>mesh(new T.ConeGeometry(r,hh,26),treeM,0,y,0,tree));solid(0,-1,2.4,2.4,6);
  const star=mesh(new T.OctahedronGeometry(.38,0),new T.MeshStandardMaterial({color:'#ffe066',emissive:'#ffcc33',emissiveIntensity:1.2}),0,5.8,0,tree);star.scale.set(1,1.2,.45);
  const bulbs=[];tiers.forEach(([r,hh,y],i)=>{const n=9-i*2;for(let k=0;k<n;k++){const a=k/n*TT+i;const bx=Math.cos(a)*r*.72,bz=Math.sin(a)*r*.72,by=y-hh*.3;const c=COLS[(k+i)%6];
    const b=mesh(sph(.13),new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:1.3}),bx,by,bz,tree,false);const gl=w.glow(c,.8);gl.position.set(bx,by,bz);tree.add(gl);bulbs.push({b,gl,c,on:true});}});
  // el estuche de la víspera
  const caseG=grp(0,0,6.6);const shell=M('#7fd8c8',{roughness:.35,clearcoat:1});mesh(rbox(2.4,.7,1.5,.3),shell,0,.38,0,caseG);const lid=grp(0,.72,-.72,caseG);const lidM=mesh(rbox(2.4,.36,1.5,.3),M('#ff9ec8',{roughness:.35}),0,0,.72,lid);lid.rotation.x=-.9;
  mesh(new T.TorusGeometry(.32,.06,8,20,Math.PI),M('#ffd166',{metalness:.6}),0,.75,.76,caseG);const inner=w.glow('#ffe9a8',1.6);inner.position.set(0,.8,0);caseG.add(inner);
  [-.8,.8].forEach(x=>mesh(rbox(.18,.2,.06,.03),M('#ffd166',{metalness:.6}),x,.55,.77,caseG,false));solid(0,6.6,2.4,1.5,.75);
  const stored=[];
  // luces caídas y duendes
  const lights=[],sprites=[];let carrying=null,bag=[],cap=2,stam=1,sprinting=false,sprintHeld=false,bellCD=0,lampCD=0,guard=null,gifts={},ui=null,saved=0,stolen=0,tags=0,el=0,spawnL=1.2,spawnS=4,hour=0,ended=false,lastHourSay=-1;
  function newLight(x,z,from){const c=COLS[Math.floor(R(0,6))%6];const g=grp(from?from.x:x,from?from.y:.3,from?from.z:z);mesh(sph(.2),new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:1.5}),0,0,0,g);const gl=w.glow(c,1.2);g.add(gl);
    const L={g,c,x,z,st:'fall',t:0,fx:from?from.x:x,fy:from?from.y:2,fz:from?from.z:z};lights.push(L);return L;}
  function ripen(){const live=bulbs.filter(b=>b.on);if(!live.length)return;const b=live[Math.floor(R(0,live.length))%live.length];b.on=false;b.b.material.emissiveIntensity=.05;b.gl.visible=false;
    const wp=new T.Vector3();b.b.getWorldPosition(wp);const a=Math.atan2(wp.z+1,wp.x),r=R(2,4.4);newLight(Math.cos(a)*r,-1+Math.sin(a)*r,{x:wp.x,y:wp.y,z:wp.z});G.tone(1046+R(0,300),.12,'sine',.04);
    setTimeout(()=>{b.on=true;b.b.material.emissiveIntensity=1.3;b.gl.visible=true;},R(9000,14000));}
  function spawnSprite(){const side=Math.floor(R(0,4))%4;const p=[[R(-9,9),-9.6],[9.6,R(-9,9)],[R(-9,9),9.6],[-9.6,R(-9,9)]][side];const g=grp(p[0],.7,p[1]);
    mesh(new T.IcosahedronGeometry(.36,1),new T.MeshPhysicalMaterial({color:'#cfefff',transparent:true,opacity:.75,roughness:.05,clearcoat:1,emissive:'#5fb8ff',emissiveIntensity:.4,flatShading:true}),0,0,0,g);
    [-1,1].forEach(q=>mesh(sph(.06),M('#1a1440'),q*.12,.07,.3,g,false));const gl=w.glow('#9fe8ff',1);g.add(gl);
    sprites.push({g,x:p[0],z:p[1],sp:(1.2+hour*.18)*(easy?.8:1),hold:null,ph:R(0,6),wait:1});say('v_sprite');}
  const edgeOf=(x,z)=>{const d=[[Math.abs(x+10),-10.6,z],[Math.abs(10-x),10.6,z],[Math.abs(z+10),x,-10.6],[Math.abs(10-z),x,10.6]];d.sort((a,b)=>a[0]-b[0]);return d[0][0]===Math.abs(x+10)||d[0][0]===Math.abs(10-x)?[d[0][1],z]:[x,d[0][2]];};
  const clock=()=>{const m=Math.floor(el/DUR*180);const hh=9+Math.floor(m/60),mm=m%60;return `${hh>12?hh-12:hh}:${String(mm).padStart(2,'0')} p. m.`;};
  function obj(){w.setObj(saved<GOAL?`Guarda luces en el estuche (${saved}/${GOAL}) · Cargas ${bag.length}/${cap} · ${clock()}`:`¡Ya guardaste ${saved}! Aguanta hasta la medianoche · ${clock()}`);}
  function finish(){ended=true;sprites.forEach(s=>scene.remove(s.g));sprites.length=0;
    if(saved<GOAL){w.end(false,'La medianoche llegó primero',`Guardaste ${saved} de ${GOAL} luces. Recoge las que caen cerca del estuche primero y persigue a los duendes que ya llevan una luz.`);return;}
    // medianoche: la escarcha pasa por la plaza
    let k=0;const flyers=[];bulbs.forEach(b=>{if(b.on){const wp=new T.Vector3();b.b.getWorldPosition(wp);const g=w.glow(b.c,.9);g.position.copy(wp);scene.add(g);flyers.push({g,v:new T.Vector3(R(-.6,.6),R(1.5,2.5),R(-3,-2))});b.on=false;b.b.material.emissiveIntensity=.03;b.gl.visible=false;}});
    star.material.emissiveIntensity=0;lights.forEach(L=>scene.remove(L.g));lights.length=0;
    const fly=()=>{flyers.forEach(f=>{f.g.position.addScaledVector(f.v,.016);});if(++k<240)requestAnimationFrame(fly);else flyers.forEach(f=>scene.remove(f.g));};fly();
    lid.rotation.x=0;lidM.material=new T.MeshPhysicalMaterial({color:'#dff4ff',roughness:.05,clearcoat:1,emissive:'#5fb8ff',emissiveIntensity:.35});inner.visible=false;
    [523,392,330,262].forEach((f,i)=>G.tone(f,.9,'sine',.05,i*.5));scene.background=new T.Color('#0d0b2a');scene.fog.color.set('#0d0b2a');
    setTimeout(()=>{const end=()=>w.celebrate(['Las luces que guardaste siguen ahí, a salvo dentro del estuche, aunque la escarcha lo selló por fuera como una carta que solo podrá abrirse cuando termine el invierno.','Antes de irse a dormir, la Alcaldesa Pingüina te puso en las manos un libro enorme de tapas duras, escrito en otro idioma: las crónicas completas de un reino lejano, con sus héroes, sus mapas y sus eras antiguas. «Para que la noche más larga del año no se te haga tan larga», dijo.','Mañana es veinticuatro. Mañana empieza lo de verdad.']);
      if(G.cine3d)G.cine3d([{bg:'village',kicker:'Medianoche',title:'El viento que no venía del mar',cam:0,lines:[
        'A las doce en punto sonaron las campanas de San Cascabel, y en la última campanada pasó por la plaza un viento que no venía del mar ni de la montaña, sino de un lugar más frío que el olvido.',
        'Las luces que quedaban en el árbol se soltaron todas a la vez, sin hacer ruido, y subieron en fila hacia la montaña como una procesión de luciérnagas obedientes. Nadie en el pueblo despertó.']},
        {bg:'village',cam:1,chars:[ch('hero',-.8,3,.4,'Pokiesota'),ch('donarta',.7,3.1,-.4,'DonaRta'),ch('alcaldesa',2,2.2,-.9,'Alcaldesa Pingüina')],lines:[
        {who:'Alcaldesa Pingüina',t:'Se las llevó. Todas las que estaban en el árbol. Solo quedaron las que tú guardaste, y el estuche amaneció sellado de escarcha.'},
        {who:'DonaRta',t:'Vi una silueta allá arriba, en la ladera. Alta, con bastón y con un frío que se le notaba desde aquí. Mañana vamos a tener que hablar con ese señor.'},
        {who:'DonaRta',t:'Duerme, Pokiesota. Mañana es veinticuatro, y algo me dice que va a ser el día más largo del año.'}]}],end);else end();},1600);}
  /* ---- herramientas de la Alcaldesa: correr, campana de calor, maletín y farol guardián ---- */
  function melt(s,i,ev){w.burst(new T.Vector3(s.x,.8,s.z),'#bff4ff',14);G.tone(1200,.08,'triangle',.05);tags++;
    if(s.hold){const L=s.hold;L.st='ground';L.claim=0;L.x=Math.max(-9,Math.min(9,s.x+R(-.6,.6)));L.z=Math.max(-9,Math.min(9,s.z+R(-.6,.6)));L.g.position.set(L.x,.3,L.z);say('v_tag_save');}else say(ev||'v_tag',{n:tags});
    scene.remove(s.g);sprites.splice(i,1);}
  const rings=[];
  function bell(){if(!gifts.bell||bellCD>0||ended)return;bellCD=4;const r=3.6;
    const ring=mesh(new T.RingGeometry(.2,.45,48),new T.MeshBasicMaterial({color:'#ffd76a',transparent:true,opacity:.9,side:T.DoubleSide,depthWrite:false}),HS.x,.15,HS.z,scene,false);ring.rotation.x=-Math.PI/2;rings.push({m:ring,k:0,r});
    [1568,1318,1046].forEach((f,j)=>G.tone(f,.35,'sine',.07,j*.05));G.sfx.vib&&G.sfx.vib(30);let n=0;
    for(let i=sprites.length-1;i>=0;i--){const sp=sprites[i];if(near(sp.x,sp.z,HS.x,HS.z)<r){melt(sp,i);n++;}}
    say(n?'v_bell':'v_bell_miss',{n});uiTick();}
  function lantern(){if(!gifts.lamp||lampCD>0||ended)return;lampCD=30;if(guard){scene.remove(guard.g);}
    const g=grp(HS.x,0,HS.z);mesh(new T.CylinderGeometry(.05,.07,1.4,8),M('#2c2a3a',{metalness:.5}),0,.7,0,g);mesh(rbox(.3,.34,.3,.06),new T.MeshStandardMaterial({color:'#ffe9a8',emissive:'#ffb040',emissiveIntensity:1.4}),0,1.55,0,g,false);
    const gl=w.glow('#ffcf6a',2.4);gl.position.y=1.55;g.add(gl);const dome=mesh(new T.SphereGeometry(3.4,32,16,0,TT,0,Math.PI/2),new T.MeshBasicMaterial({color:'#ffcf6a',transparent:true,opacity:.13,side:T.DoubleSide,depthWrite:false}),0,0,0,g,false);
    const rim=mesh(new T.RingGeometry(3.3,3.45,64),new T.MeshBasicMaterial({color:'#ffd76a',transparent:true,opacity:.7,side:T.DoubleSide,depthWrite:false}),0,.03,0,g,false);rim.rotation.x=-Math.PI/2;
    guard={g,x:HS.x,z:HS.z,r:3.4,life:25,dome};say('v_lamp');[523,659,784].forEach((f,j)=>G.tone(f,.4,'triangle',.05,j*.08));uiTick();}
  function give(k){if(gifts[k])return;gifts[k]=1;if(k==='bag'){cap=5;const b=grp(0,.62,-.28,w.hero);mesh(rbox(.36,.3,.16,.06),M('#8a5a3c',{roughness:.7}),0,0,0,b);mesh(rbox(.38,.06,.18,.02),M('#ffd166',{metalness:.5}),0,.12,0,b,false);obj();}
    const T2={bell:[{who:'Alcaldesa Pingüina',t:'¡Pokiesota! Toma, la campana de calor del campanario viejo. Los duendes de escarcha no soportan su sonido: tócala y se derrite todo lo que esté cerca de ti.'},'Botón 🔔 Campana (o la tecla Q). Necesita unos segundos para volver a calentarse.'],
      bag:[{who:'Alcaldesa Pingüina',t:'Ya son las diez y caen más seguido. Ponte este maletín del cartero: ahí te caben cinco luces a la vez, y no se golpean.'},'Ahora puedes cargar hasta 5 luces antes de ir al estuche.'],
      lamp:[{who:'Alcaldesa Pingüina',t:'Las diez y cuarenta y cinco. Este es el farol guardián de la plaza: plántalo donde quieras y ningún duende podrá entrar en su luz por un buen rato.'},'Botón 🏮 Farol (o la tecla F). Ponlo junto al árbol o junto al estuche.']};
    const CINE={bell:[{bg:'village',kicker:'Las nueve y media',title:'La campana de calor',cam:1,chars:[ch('hero',-1.15,3,.35,'Pokiesota'),ch('donarta',-.1,3.25,-.1,'DonaRta'),ch('alcaldesa',1.05,2.55,-.5,'Alcaldesa Pingüina'),{k:'bellProp',x:.55,z:3.6}],lines:[
        {who:'Alcaldesa Pingüina',t:'¡Pokiesota! Bajé esto del campanario viejo. Es la campana de calor: la fundieron con el último rayo de sol de un verano muy largo, y desde entonces ningún bicho de escarcha soporta su sonido.'},
        {who:'Alcaldesa Pingüina',t:'Tócala cuando los tengas cerca y se derriten. Pero dale unos segundos entre campanazo y campanazo: se calienta, y luego tiene que volver a juntar sol.'},
        {who:'DonaRta',t:'Por fin un arma. Yo había propuesto un secador de pelo, pero en este pueblo nadie escucha a una ratona con ideas.',mood:'talk'}]}],
      bag:[{bg:'village',kicker:'Las diez',title:'El maletín del cartero',cam:1,chars:[ch('hero',-1.15,3,.35,'Pokiesota'),ch('donarta',-.1,3.25,-.1,'DonaRta'),ch('alcaldesa',1.05,2.55,-.5,'Alcaldesa Pingüina'),{k:'bagProp',x:.55,z:3.6}],lines:[
        {who:'Alcaldesa Pingüina',t:'Ya son las diez y las luces caen más seguido. Ponte este maletín: es del cartero, que se fue de vacaciones y lo dejó colgado en la oficina con una nota que dice «no tocar».'},
        {who:'Alcaldesa Pingüina',t:'Yo soy la alcaldesa, así que técnicamente la nota no me aplica. Ahí te caben cinco luces a la vez, y no se golpean entre ellas.'},
        {who:'DonaRta',t:'Cinco luces en un maletín. Si alguien te ve pasar, va a creer que estás contrabandeando estrellas.',mood:'talk'}]}],
      lamp:[{bg:'village',kicker:'Las once menos cuarto',title:'El farol guardián',cam:1,chars:[ch('hero',-1.15,3,.35,'Pokiesota'),ch('donarta',-.1,3.25,-.1,'DonaRta'),ch('alcaldesa',1.05,2.55,-.5,'Alcaldesa Pingüina'),{k:'lampProp',x:.55,z:3.6}],lines:[
        {who:'Alcaldesa Pingüina',t:'Este es el farol guardián de la plaza. Lo encendió mi abuela la noche de la gran helada y nunca se ha apagado del todo; solo se queda dormido.'},
        {who:'Alcaldesa Pingüina',t:'Plántalo donde quieras: junto al árbol, para que no les roben las luces que maduran, o junto al estuche. Ningún duende puede entrar en su luz por un buen rato.'},
        {who:'DonaRta',t:'Un farol que no deja pasar a nadie con malas intenciones. Me pido uno para la puerta de mi casa.',mood:'talk'}]}]};
    if(G.cine3d&&!window.__V23NOCINE)G.cine3d(CINE[k],()=>{G.dialog([T2[k][1]],{mood:'happy'});uiTick();});else G.dialog(T2[k],{mood:'happy'});uiTick();}
  let omen=false;
  function omenScene(){if(omen)return;omen=true;if(!G.cine3d||window.__V23NOCINE)return;G.cine3d([{bg:'mountain',kicker:'Las once y media',title:'Alguien mira desde la ladera',cam:0,chars:[ch('escarcha',0,0,0,'Don Escarcha')],lines:[
      'Mientras en la plaza se oían campanazos, en la ladera de la montaña, donde la nieve no se derrite ni en agosto, una figura alta con bastón miraba hacia abajo con la paciencia de quien ha esperado muchos inviernos.',
      'Cada vez que golpeaba el suelo con el bastón, salía de la nieve un duende nuevo, todavía tibio de frío, y bajaba corriendo hacia las luces.']},
    {bg:'village',cam:1,chars:[ch('hero',-.8,3,.4,'Pokiesota'),ch('donarta',.7,3.1,-.4,'DonaRta')],lines:[
      {who:'DonaRta',t:'¿Viste eso allá arriba? Alguien está mandando a los duendes. Y por la forma de pararse, ese no es un duende: es el jefe de los duendes.'},
      {who:'DonaRta',t:'No me gusta nada. Guardemos todas las luces que podamos antes de las doce. Algo me dice que vamos a necesitarlas.',mood:'think'}]}],()=>{});}
  function uiBuild(){const wrap=cx.host.querySelector('.a3');if(!wrap||ui)return;
    const run=h('button',{class:'v23-btn run'},h('b',{},'🏃'),h('small',{},'Correr'),h('i',{}));
    const bl=h('button',{class:'v23-btn bell'},h('b',{},'🔔'),h('small',{},'Campana'),h('i',{}));
    const lp=h('button',{class:'v23-btn lamp'},h('b',{},'🏮'),h('small',{},'Farol'),h('i',{}));
    run.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();sprintHeld=true;try{run.setPointerCapture(e.pointerId);}catch(x){}});
    ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>run.addEventListener(ev,()=>{sprintHeld=false;}));
    bl.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();bell();});lp.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();lantern();});
    const box=h('div',{class:'v23-tools'},lp,bl,run);wrap.append(box);ui={run,bl,lp};
    const kd=e=>{const k=e.key.toLowerCase();if(k==='shift')sprintHeld=true;if(k==='q')bell();if(k==='f')lantern();},ku=e=>{if(e.key.toLowerCase()==='shift')sprintHeld=false;};
    addEventListener('keydown',kd);addEventListener('keyup',ku);cx.on&&cx.on(()=>{removeEventListener('keydown',kd);removeEventListener('keyup',ku);});uiTick();}
  function uiTick(){if(!ui)return;ui.bl.hidden=!gifts.bell;ui.lp.hidden=!gifts.lamp;ui.run.style.setProperty('--p',stam);ui.bl.style.setProperty('--p',1-bellCD/4);ui.lp.style.setProperty('--p',1-lampCD/30);
    ui.bl.classList.toggle('ready',bellCD<=0);ui.lp.classList.toggle('ready',lampCD<=0);ui.run.classList.toggle('tired',stam<.15&&!sprinting);ui.run.classList.toggle('on',sprinting);}
  if(window.__T)window.__T.v23={get sprites(){return sprites},get lights(){return lights},get bag(){return bag},get saved(){return saved},get stolen(){return stolen},bell,lantern,give,sprint:v=>{sprintHeld=v;}};
  return{title:'La víspera de las luces',blurb:'Esta noche maduran las luces del árbol y caen solas. Recógelas y guárdalas en el estuche de la víspera antes de que los duendes de escarcha se las lleven. Si un duende roba una luz, persíguelo y tócalo para que la suelte. Mantén apretado 🏃 Correr para alcanzarlo, y usa las ayudas que te trae la Alcaldesa: la campana de calor, el maletín y el farol guardián.',
    time:DUR+30,camDist:1.15,get speed(){return 4.6*(sprinting?1.75:1);},onAct(){bell();},
    start(){obj();uiBuild();G.dialog([{who:'Alcaldesa Pingüina',t:'Cada veintitrés, a las nueve de la noche, las luces del árbol empiezan a madurar y a caer. Hay que guardarlas en el estuche de la víspera hasta el amanecer, cuando se cosechan.'},
      {who:'Alcaldesa Pingüina',t:'Pero este año hay duendes de escarcha merodeando. Pequeños, transparentes y con muy malas intenciones.'},'Recoge las luces (puedes cargar dos), llévalas al estuche y, si un duende se lleva una, corre detrás de él y tócalo. Mantén apretado 🏃 Correr para alcanzarlos. La Alcaldesa te irá trayendo ayudas durante la noche.'],{mood:'think'});},
    status:()=>`${clock()} · Guardadas ${saved}/${GOAL} · Robadas ${stolen}/${MAXSTOLEN}`,
    timeout:()=>`Guardaste ${saved} de ${GOAL} luces.`,
    update(dt,t,live){snow(dt,hour>=2?Math.sin(t*.4)*2:0);{const behind=HS.z<-.2&&Math.abs(HS.x)<3.2;treeM.opacity+=((behind?.3:1)-treeM.opacity)*Math.min(1,dt*6);treeM.depthWrite=treeM.opacity>.9;}star.rotation.y=t*.5;inner.material.opacity=.6+Math.sin(t*3)*.25;
      stored.forEach((s,i)=>{s.position.y=.55+Math.sin(t*2+i)*.05;});
      if(!live||ended)return;el+=dt;
      const wasS=sprinting;sprinting=sprintHeld&&stam>.02&&HS.spd>.1;if(wasS&&stam<=.02)say('v_tired');stam=Math.max(0,Math.min(1,stam+(sprinting?-.32:.2)*dt));bellCD=Math.max(0,bellCD-dt);lampCD=Math.max(0,lampCD-dt);
      if(el>=DUR*.125)give('bell');if(el>=DUR*.25)give('bag');if(el>=DUR*.4375)give('lamp');if(el>=DUR*.75)omenScene();
      for(let i=rings.length-1;i>=0;i--){const r=rings[i];r.k+=dt*3;r.m.scale.setScalar(1+r.k*r.r*2.1);r.m.material.opacity=Math.max(0,.9-r.k);r.m.position.set(HS.x,.15,HS.z);if(r.k>=1){scene.remove(r.m);rings.splice(i,1);}}
      if(guard){guard.life-=dt;guard.dome.material.opacity=.1+Math.sin(t*3)*.04;if(guard.life<=0){scene.remove(guard.g);guard=null;}}
      if(Math.floor(el*4)!==Math.floor((el-dt)*4))uiTick();const h=Math.min(3,Math.floor(el/(DUR/4)));if(h!==hour){hour=h;[392,523,659].forEach((f,i)=>G.tone(f,.5,'sine',.05,i*.35));say('v_hour',{h:hour});}
      if(el>=DUR){finish();return;}
      if(Math.floor(el)%5===0&&Math.floor(el)!==lastHourSay){lastHourSay=Math.floor(el);obj();}
      spawnL-=dt;if(spawnL<=0){spawnL=Math.max(1.3,2.5-hour*.35)+R(0,.6);ripen();}
      spawnS-=dt;if(spawnS<=0){spawnS=(easy?6.6:5.8)-hour*.6+R(0,1.2);spawnSprite();if(hour>=3&&Math.random()<.25)spawnSprite();}
      // luces
      for(let i=lights.length-1;i>=0;i--){const L=lights[i];
        if(L.st==='fall'){L.t+=dt*1.4;const k=Math.min(1,L.t);L.g.position.set(L.fx+(L.x-L.fx)*k,L.fy*(1-k)+.3+Math.sin(k*Math.PI)*1.2,L.fz+(L.z-L.fz)*k);if(k>=1){L.st='ground';G.tone(660,.05,'triangle',.03);}}
        else if(L.st==='ground'){L.g.position.y=.3+Math.abs(Math.sin(t*3+i))*.12;if(bag.length<cap&&near(HS.x,HS.z,L.x,L.z)<(gifts.bag?1.15:.9)&&HS.y<1){L.st='carried';if(!bag.length){w.pick(L.g);L.g.position.set(0,.1,0);}else{w.hero.userData.hold.add(L.g);L.g.position.set(R(-.12,.12),.1+bag.length*.3,R(-.08,.08));L.g.scale.setScalar(.8);}bag.push(L);carrying=bag[0];if(bag.length===cap&&cap>2)say('v_full');G.tone(880+bag.length*80,.08,'triangle',.05);if(bag.length===1)say('v_pick');obj();}}}
      if(bag.length&&near(HS.x,HS.z,0,6.6)<1.9){bag.forEach((L,j)=>{if(j===0)w.drop();else if(L.g.parent)L.g.parent.remove(L.g);lights.splice(lights.indexOf(L),1);saved++;
        const s=mesh(sph(.12),new T.MeshStandardMaterial({color:L.c,emissive:L.c,emissiveIntensity:1.4}),-.9+(saved%8)*.26,.55,-.4+(Math.floor(saved/8)%4)*.3,caseG,false);stored.push(s);
        w.burst(new T.Vector3(0,1.2,6.6),L.c,12);});[784,988,1318].forEach((f,i)=>G.tone(f,.12,'triangle',.06,i*.06));say('v_store',{n:saved});bag=[];carrying=null;obj();}
      // duendes
      for(let i=sprites.length-1;i>=0;i--){const s=sprites[i];s.ph+=dt;let tx,tz;if(s.wait>0){s.wait-=dt;s.g.position.set(s.x,.7+Math.sin(s.ph*8)*.2,s.z);continue;}
        if(s.hold){[tx,tz]=edgeOf(s.x,s.z);}
        else{const free=lights.filter(L=>L.st==='ground'&&!L.claim);let tgt=null,bd=99;free.forEach(L=>{const d=near(s.x,s.z,L.x,L.z);if(d<bd){bd=d;tgt=L;}});
          if(tgt){tx=tgt.x;tz=tgt.z;if(bd<.5){s.hold=tgt;tgt.st='sprite';tgt.claim=1;G.tone(300,.15,'sawtooth',.03);say('v_grab');}}else{tx=0;tz=-1;if(near(s.x,s.z,0,-1)<1.9){const L=newLight(s.x,s.z,null);L.st='sprite';L.claim=1;s.hold=L;}}}
        if(guard&&near(s.x,s.z,guard.x,guard.z)<guard.r){melt(s,i,'v_tag');continue;}
        const dx=tx-s.x,dz=tz-s.z,d=Math.hypot(dx,dz)||1;const sp=s.sp*(s.hold?.85:1);s.x+=dx/d*sp*dt;s.z+=dz/d*sp*dt;s.g.position.set(s.x,.7+Math.sin(s.ph*5)*.15,s.z);s.g.rotation.y+=dt*3;
        if(s.hold)s.hold.g.position.set(s.x,1.2,s.z);
        if(near(s.x,s.z,HS.x,HS.z)<(sprinting?1.1:.85)){w.burst(new T.Vector3(s.x,.8,s.z),'#bff4ff',14);G.tone(1200,.08,'triangle',.05);tags++;
          if(s.hold){const L=s.hold;L.st='ground';L.claim=0;L.x=Math.max(-9,Math.min(9,s.x+R(-.6,.6)));L.z=Math.max(-9,Math.min(9,s.z+R(-.6,.6)));L.g.position.set(L.x,.3,L.z);say('v_tag_save');}else say('v_tag',{n:tags});
          scene.remove(s.g);sprites.splice(i,1);continue;}
        if(s.hold&&(Math.abs(s.x)>10.3||Math.abs(s.z)>10.3)){stolen++;scene.remove(s.hold.g);lights.splice(lights.indexOf(s.hold),1);scene.remove(s.g);sprites.splice(i,1);G.sfx.bad();say('v_stolen',{n:stolen});
          if(stolen>=MAXSTOLEN){ended=true;w.end(false,'Los duendes ganaron la noche',`Se llevaron ${stolen} luces antes de la medianoche. Persigue primero a los duendes que ya cargan una luz: son más lentos.`);return;}}}}};}

function propsCine(){const C=G.cine3dChars;if(!C||C._v23)return;C._v23=1;
  C.extra.bellProp=K=>{const{T,M,mesh,grp}=K;const g=grp();const b=grp(0,1.1,0,g);mesh(new T.CylinderGeometry(.14,.32,.42,24,1,true),M('#d9a520',{metalness:.85,roughness:.25,side:T.DoubleSide}),0,0,0,b);mesh(new T.SphereGeometry(.14,16,10,0,Math.PI*2,0,Math.PI/2),M('#d9a520',{metalness:.85,roughness:.25}),0,.2,0,b);mesh(K.sph(.06),M('#8a5a1a',{metalness:.6}),0,-.2,0,b);
    const gl=K.glow('#ffd76a',.9);b.add(gl);g.userData.tick=t=>{b.rotation.z=Math.sin(t*3)*.25;b.position.y=1.1+Math.sin(t*1.5)*.05;};return g;};
  C.extra.bagProp=K=>{const{T,M,mesh,rbox,grp}=K;const g=grp();const b=grp(0,1,0,g);mesh(rbox(.6,.42,.26,.08),M('#8a5a3c',{roughness:.7}),0,0,0,b);mesh(rbox(.62,.1,.28,.03),M('#ffd166',{metalness:.5}),0,.18,0,b,false);mesh(new T.TorusGeometry(.14,.03,8,20,Math.PI),M('#5a3a2a'),0,.24,0,b);
    ['#ff4d6d','#ffd23f','#4fb6ff'].forEach((c,i)=>{const l=K.glow(c,.5);l.position.set(-.15+i*.15,.3,0);b.add(l);});g.userData.tick=t=>{b.rotation.y=Math.sin(t)*.5;b.position.y=1+Math.sin(t*1.6)*.05;};return g;};
  C.extra.lampProp=K=>{const{T,M,mesh,rbox,grp}=K;const g=grp();mesh(new T.CylinderGeometry(.04,.06,1.2,8),M('#2c2a3a',{metalness:.5}),0,.6,0,g);const hd=mesh(rbox(.28,.32,.28,.05),new T.MeshStandardMaterial({color:'#ffe9a8',emissive:'#ffb040',emissiveIntensity:1.4}),0,1.36,0,g,false);
    const gl=K.glow('#ffcf6a',2);gl.position.y=1.36;g.add(gl);g.userData.tick=t=>{gl.material.opacity=.7+Math.sin(t*4)*.2;};return g;};}
G.games.vispera=cx=>{propsCine();
  const go=()=>G.mount3D(cx,lvVispera);
  let st={};try{st=JSON.parse(localStorage.getItem('adv23intro')||'{}');}catch(e){}
  if(st.seen||!G.cine3d)return go();
  try{localStorage.setItem('adv23intro','{"seen":1}');}catch(e){}
  G.cine3d([{bg:'tree',kicker:'Día 23',title:'La víspera de las luces',cam:2,lines:[
      'En San Cascabel las luces de Navidad no se compraban: crecían. Brotaban en las ramas del árbol de la plaza como frutas de vidrio, y la víspera del veinticuatro maduraban todas al mismo tiempo, con un tintineo que los viejos comparaban con el ruido de una risa guardada en un frasco.',
      'Las que caían antes del amanecer había que guardarlas en el estuche de la víspera, un baúl pintado de colores que pasaba de mano en mano desde la fundación del pueblo y que nadie recordaba haber visto vacío.']},
    {bg:'tree',cam:1,chars:[ch('hero',-.8,3,.4,'Pokiesota'),ch('donarta',.7,3.1,-.4,'DonaRta'),ch('alcaldesa',2,2.2,-.9,'Alcaldesa Pingüina')],lines:[
      {who:'Alcaldesa Pingüina',t:'Este año te toca a ti cuidar el estuche, Pokiesota. Es un honor, aunque viene con una advertencia: anoche vimos duendes de escarcha rondando la plaza.'},
      {who:'DonaRta',t:'Duendes de escarcha. Pequeños, fríos y ladrones. Como los ratones malos, pero sin bigote.'},
      {who:'Alcaldesa Pingüina',t:'Las luces empiezan a caer a las nueve. Si llegamos a la medianoche con el estuche lleno, mañana la isla tendrá la Navidad más brillante de su historia.'}]}],go);
};
})();
