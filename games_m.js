/* ===== DÍAS 11 y 12 EN 3D =====
   Día 11 · La Canción del Deshielo: la ocarina de piedra del Bosque de los Abetos Callados.
   Día 12 · Monitos Árticos: la tropa de la Isla del Mango y la Nube Granizera.
   La jugabilidad es idéntica a la versión plana (mismas reglas, tiempos y choques); cambia el mundo,
   los muñecos, las cinemáticas y la historia. Si el teléfono no abre 3D, se usa la versión plana. */
(function(){
const {h}=G;const R=(a,b)=>a+Math.random()*(b-a);const CL=(v,a,b)=>Math.max(a,Math.min(b,v));
const OLD={simon:G.games.simon,monkeys:G.games.monkeys};
const once=k=>{try{if(localStorage.getItem(k))return false;localStorage.setItem(k,'1');}catch(e){}return true;};

/* ---------- modelos compartidos (juego y cinemáticas) ---------- */
function ocarina(K){const{T,M,mesh,grp,sph}=K;const g=grp(0,0,0);
  const glaze=new T.MeshPhysicalMaterial({color:'#2b59c3',roughness:.28,clearcoat:1,clearcoatRoughness:.15,sheen:.3});
  const body=mesh(sph(1,40,28),glaze,0,0,0,g);body.scale.set(1.5,.72,.95);
  const mp=mesh(new T.CylinderGeometry(.2,.26,.8,24),glaze,1.55,.22,0,g);mp.rotation.z=-1.25;
  mesh(K.rbox(.08,.24,.34,.04),M('#1d1b3a'),1.92,.36,0,g,false);
  // filigrana dorada
  const gold=M('#ffd36b',{metalness:.75,roughness:.3});const band=mesh(new T.TorusGeometry(1,.035,8,64),gold,0,0,0,g,false);band.scale.set(1.5,.95,1);band.rotation.x=Math.PI/2;
  // cordón de cuero: la ocarina es un collar
  const cord=new T.CatmullRomCurve3([new T.Vector3(-1.3,.25,0),new T.Vector3(-1.1,1.6,-.2),new T.Vector3(0,2.6,-.35),new T.Vector3(1.1,1.6,-.2),new T.Vector3(1.3,.35,0)]);
  mesh(new T.TubeGeometry(cord,48,.035,8,false),M('#7a4a2a',{roughness:.9}),0,0,0,g,false);
  const POS=[[-.95,0],[-.32,-.38],[.32,-.38],[-.62,.38],[.02,.42],[.66,.38]];
  const COL=['#6fbcff','#7de2c4','#ffd166','#ff9fb2','#b8a1ff','#ff8a5c'];
  const holes=POS.map(([x,z],i)=>{const y=.72*Math.sqrt(Math.max(0,1-(x/1.5)**2-(z/.95)**2));const hg=grp(x,y,z,g);
    const nx=x/2.25,ny=y/.52,nz=z/.9;hg.lookAt(hg.position.x+nx,hg.position.y+ny,hg.position.z+nz);hg.rotateX(Math.PI/2);
    mesh(new T.CylinderGeometry(.12,.12,.06,24),M('#12102a',{roughness:.9}),0,-.005,0,hg,false);
    const rm=new T.MeshStandardMaterial({color:COL[i],emissive:COL[i],emissiveIntensity:.25,roughness:.3,metalness:.2});
    const ring=mesh(new T.TorusGeometry(.16,.04,10,32),rm,0,.02,0,hg,false);ring.rotation.x=Math.PI/2;
    const gl=K.glow(COL[i],.2);gl.position.set(0,.12,0);hg.add(gl);
    return{g:hg,rm,gl,col:COL[i],on:0};});
  g.userData={holes,body};return g;}

function faceTex(K,state){return K.canvasTex(256,256,(x,w,hh)=>{x.clearRect(0,0,w,hh);x.lineCap='round';x.strokeStyle='#2a1a14';x.fillStyle='#2a1a14';x.lineWidth=12;
  if(state===0){[80,176].forEach(cx=>{x.beginPath();x.arc(cx,110,26,.15*Math.PI,.85*Math.PI);x.stroke();});x.beginPath();x.ellipse(128,182,16,10,0,0,7);x.fill();}
  else if(state===1){x.beginPath();x.arc(80,110,26,.15*Math.PI,.85*Math.PI);x.stroke();x.beginPath();x.arc(176,112,16,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(181,106,5,0,7);x.fill();x.beginPath();x.moveTo(104,184);x.lineTo(152,184);x.stroke();}
  else{[80,176].forEach(cx=>{x.fillStyle='#2a1a14';x.beginPath();x.arc(cx,112,17,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+5,106,5,0,7);x.fill();});x.beginPath();x.arc(128,168,30,.1*Math.PI,.9*Math.PI);x.stroke();
    x.fillStyle='#ff8fa6aa';[[52,150],[204,150]].forEach(([a,b])=>{x.beginPath();x.ellipse(a,b,18,10,0,0,7);x.fill();});}});}
function bigFir(K,par,x,z,s=1){const{T,M,mesh,grp}=K;const g=grp(x,0,z,par);mesh(new T.CylinderGeometry(.35*s,.5*s,1.6*s,12),M('#6a4428',{roughness:.9}),0,.8*s,0,g);
  [[2.4,2.2,2.2],[1.9,2,3.6],[1.35,1.8,4.9],[.8,1.4,6]].forEach(([r,hh,y])=>{mesh(new T.ConeGeometry(r*s,hh*s,28),M('#2f7d58',{roughness:.85}),0,y*s,0,g);mesh(new T.ConeGeometry(r*.6*s,hh*.35*s,28),M('#ffffff',{roughness:.95}),0,(y+hh*.38)*s,0,g);});
  const fm=new T.MeshBasicMaterial({map:faceTex(K,0),transparent:true,depthWrite:false});const fp=mesh(new T.PlaneGeometry(1.3*s,1.3*s),fm,0,2.15*s,1.42*s,g,false);fp.rotation.x=-.72;fp.renderOrder=2;
  g.userData={fm,state:0,setFace:st=>{if(g.userData.state===st)return;g.userData.state=st;const old=fm.map;fm.map=faceTex(K,st);fm.needsUpdate=true;old&&old.dispose();}};return g;}

function monkey(K,o={}){const{T,M,mesh}=K;const g=K.makeCritter({col:o.col||'#8a5a3c',belly:'#f3c9a6',ears:'none',snout:true,snoutCol:'#f3c9a6',nose:'#5a3020',hat:o.hat||'santa',scarf:o.scarf||'#ff6b9d',s:o.s||1});
  const s=o.s||1,u=g.userData,skin=M('#f3c9a6',{roughness:.8}),fur=M(o.col||'#8a5a3c',{roughness:.85});
  [-1,1].forEach(q=>{mesh(K.sph(.13*s),fur,q*.38*s,.02*s,-.02,u.hd);mesh(K.sph(.075*s),skin,q*.4*s,.02*s,.04*s,u.hd,false);});
  mesh(K.sph(.2*s),skin,0,.04*s,.17*s,u.hd,false).scale.set(1.25,.95,.5);
  const tail=new T.CatmullRomCurve3([new T.Vector3(0,.25*s,-.3*s),new T.Vector3(0,.15*s,-.6*s),new T.Vector3(0,.45*s,-.85*s),new T.Vector3(0,.75*s,-.7*s),new T.Vector3(0,.7*s,-.5*s)]);
  mesh(new T.TubeGeometry(tail,24,.045*s,8,false),fur,0,0,0,u.b);
  return g;}
function balloon(K,par){const{T,M,mesh,grp}=K;const g=grp(0,0,0,par);
  const tx=K.canvasTex(256,128,(x,w,hh)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#ffd23f':'#e8364f';x.fillRect(i*w/8,0,w/8+1,hh);}x.fillStyle='#8a6a4a';x.fillRect(150,52,26,20);x.strokeStyle='#3a2a1a';x.lineWidth=2;x.setLineDash([4,3]);x.strokeRect(150,52,26,20);});
  mesh(K.sph(1.5,32,24),new T.MeshStandardMaterial({map:tx,roughness:.6}),0,2.4,0,g);
  [-1,1].forEach(a=>[-1,1].forEach(b=>{const r=mesh(new T.CylinderGeometry(.015,.015,1.5,4),M('#3a2a1a'),a*.42,.95,b*.42,g,false);r.rotation.z=-a*.25;r.rotation.x=b*.25;}));
  mesh(K.rbox(1,.6,1,.08),M('#b07a4a',{roughness:.9}),0,0,0,g);for(let i=0;i<4;i++){const b=mesh(new T.TorusGeometry(.22,.07,8,14,2.2),M('#ffe066'),-.25+i*.17,.34,R(-.2,.2),g,false);b.rotation.set(R(-.4,.4),R(0,3),Math.PI+.4);}
  return g;}
function stormCloud(K){const{T,M,mesh}=K;const g=K.makeCloud();g.traverse(m=>{if(m.isMesh&&m.material&&m.material.color&&m.material.color.getHexString()==='eef4ff')m.material=M('#c9d4ea',{roughness:1,emissive:'#5a6a9a',emissiveIntensity:.2});});
  [-1,1].forEach(q=>{const b=mesh(K.rbox(.3,.06,.06,.02),M('#2a2040'),q*.3,.3,.86,g,false);b.rotation.z=q*-.4;});return g;}

/* ---------- personajes y escenarios para las cinemáticas ---------- */
function registerCine(){const C=G.cine3dChars;if(!C||C._m)return;C._m=1;
  Object.assign(C.VOICE,{'Espíritu del Bosque':[540,'sine'],'Mono Jefe':[260,'square'],'Titi':[940,'triangle'],'Nube Granizera':[150,'sawtooth']});
  C.extra.spirit=K=>{const g=K.makeFairy('#9ae8b0');const gl=K.glow('#c8ffd8',1.6);gl.position.y=.6;g.add(gl);g.userData.tick=(t)=>K.animCritter(g,t);g.userData.anim='fairy';return g;};
  C.extra.monoJefe=K=>{const g=monkey(K,{s:1.25,hat:'straw',scarf:'#4fc3ff',col:'#7a4a30'});g.userData.anim='critter';return g;};
  C.extra.titi=K=>{const g=monkey(K,{s:.75});g.userData.anim='critter';return g;};
  C.extra.monito=K=>{const g=monkey(K,{s:R(.8,.95),hat:Math.random()<.5?'santa':'none',scarf:['#ffd23f','#4fc3ff','#7de2c4'][Math.floor(R(0,3))]});g.userData.anim='critter';return g;};
  C.extra.cloud=K=>{const g=stormCloud(K);g.userData.tick=(t,talk)=>{g.position.y=2.6+Math.sin(t*1.4)*.2;const mo=g.userData.mo;if(mo)mo.scale.y=talk?1+Math.abs(Math.sin(t*9))*.8:1;};return g;};
  C.extra.ocarinaProp=K=>{const g=ocarina(K);g.scale.setScalar(.35);g.userData.tick=t=>{g.position.y=1.15+Math.sin(t*1.5)*.05;g.rotation.y=Math.sin(t*.6)*.4;};return g;};

  C.SC.forest=(K,scene,o)=>{const{T,M,mesh,grp}=K;C.sky(K,scene,o.awake?'#1a2f5a':'#0b1430',o.awake?'#4a6aa8':'#24406a');C.lights(K,scene,{sky:'#b8d0ff',gnd:'#1a2a40',hi:o.awake?1.15:.8,si:o.awake?1.4:.9});
    C.ground(K,scene,'#e6eefc');
    for(let i=0;i<22;i++){const a=i/22*Math.PI*2+R(-.1,.1),r=R(9,15);K.pine(Math.cos(a)*r,Math.sin(a)*r,R(1.4,2.2));}
    const fir=bigFir(K,scene,0,-5,1.1);fir.userData.setFace(o.awake?2:0);
    const ped=grp(0,0,0,scene);mesh(new T.CylinderGeometry(.55,.7,.9,10),M('#8a8fa8',{roughness:.95,flatShading:true}),0,.45,0,ped);mesh(new T.CylinderGeometry(.62,.62,.12,10),M('#5fae7a',{roughness:1}),0,.9,0,ped);
    const fl=[];const n=o.awake?40:10;for(let i=0;i<n;i++){const col=o.awake?['#ffe9a8','#b8ffd8','#ffc2e0','#9fd8ff'][i%4]:'#6f8ac8';const gg=K.glow(col,o.awake?R(.3,.55):.25);gg.position.set(R(-8,8),R(.5,5),R(-9,4));scene.add(gg);fl.push({g:gg,ph:R(0,6),y:gg.position.y});}
    return{fx:(dt,t)=>fl.forEach(f=>{f.g.position.y=f.y+Math.sin(t+f.ph)*.25;f.g.material.opacity=(o.awake?.7:.35)+Math.sin(t*2+f.ph)*.25;}),
      cams:[[[0,3.2,14],[0,2.6,10.5],[0,2.6,-4],[0,1.8,-2]],[[2.8,1.9,7.5],[1.6,1.7,6.2],[0,1.1,.5],[0,1.1,.5]],[[-2.6,1.5,4.6],[-1.6,1.4,3.8],[0,1.3,0],[0,1.2,0]]]};};

  C.SC.arctic=(K,scene,o)=>{const{T,M,mesh,grp}=K;C.sky(K,scene,'#0b1235','#2f4f8f');C.lights(K,scene,{sky:'#cfe0ff',gnd:'#2a3a6a',si:1.4});
    const sea=mesh(new T.PlaneGeometry(120,120),new T.MeshPhysicalMaterial({color:'#1d3f6e',roughness:.2,clearcoat:.8}),0,-.3,0,scene,false);sea.rotation.x=-Math.PI/2;
    const floe=mesh(new T.CylinderGeometry(9,9.4,.6,14),M('#f2f7ff',{roughness:.9,flatShading:true}),0,-.3,0,scene);floe.receiveShadow=true;
    for(let i=0;i<8;i++){const ic=mesh(new T.IcosahedronGeometry(R(1,2.4),0),new T.MeshPhysicalMaterial({color:'#dff4ff',roughness:.2,clearcoat:1,flatShading:true}),R(-24,24),0,R(-30,-14),scene);ic.scale.y=.7;}
    const aur=[];for(let i=0;i<3;i++){aur.push(mesh(new T.PlaneGeometry(40,5,30,1),new T.MeshBasicMaterial({color:['#3ee0a6','#c49cff','#4fb6ff'][i],transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false,fog:false}),0,13+i*1.5,-34-i*2,scene,false));}
    const bal=balloon(K,scene);bal.position.set(-3.5,o.landed?.3:4.2,-4);bal.scale.setScalar(o.landed?.9:1);
    for(let i=0;i<5;i++){const p=mesh(new T.TorusGeometry(.2,.065,8,14,2.2),M('#ffe066'),R(-4,4),.05,R(-3,2),scene,false);p.rotation.set(Math.PI/2,0,R(0,6));}
    return{fx:(dt,t)=>{if(!o.landed){bal.position.y=4.2+Math.sin(t*.8)*.25;bal.rotation.z=Math.sin(t*.7)*.08;}aur.forEach((p,i)=>{const a=p.geometry.attributes.position.array;for(let k=0;k<a.length;k+=3)a[k+1]=(a[k+1]>0?2.5:-2.5)+Math.sin(a[k]*.25+t*.6+i)*1.3;p.geometry.attributes.position.needsUpdate=true;});},
      cams:[[[0,3.2,14],[0,2.8,11],[-1,2.6,-3],[0,1.6,0]],[[2.6,1.9,8],[1.5,1.7,6.6],[0,1,.6],[0,1,.6]],[[-2.4,1.4,5],[-1.5,1.3,4.2],[0,1.4,0],[0,1.2,0]]]};};
}

/* ---------- utilidades del lienzo 3D en juego ---------- */
function stage(host,W,H){const wrap=h('div',{class:'board nopad m3'});const cv=h('canvas',{style:`width:${W}px;height:${H}px;display:block;touch-action:none;border-radius:20px`});
  const DP=Math.min(devicePixelRatio||1,2);const over=h('canvas',{width:W*DP,height:H*DP,style:`position:absolute;left:0;top:0;width:${W}px;height:${H}px;pointer-events:none;border-radius:20px`});
  const load=h('div',{class:'a3-load'},h('div',{class:'a3-spin'}),h('p',{},'Construyendo el mundo…'));
  wrap.style.cssText=`position:relative;width:${W}px;height:${H}px;margin:0 auto`;wrap.append(cv,over,load);host.append(wrap);over.getContext('2d').scale(DP,DP);return{wrap,cv,over,load};}
function renderer(T,cv,W,H){const rd=new T.WebGLRenderer({canvas:cv,antialias:G.Q.lvl>0,powerPreference:'high-performance'});rd.setPixelRatio(Math.min(devicePixelRatio||1,2));rd.setSize(W,H,false);
  rd.shadowMap.enabled=G.Q.shadow();rd.shadowMap.type=T.PCFShadowMap;rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.1;rd.outputColorSpace=T.SRGBColorSpace;
  if(!rd.getContext())throw new Error('sin webgl');return rd;}
function sunLight(K,scene,o={}){const{T}=K;scene.add(new T.HemisphereLight(o.sky||'#c8d8ff',o.gnd||'#2a2f5a',o.hi||1));const s=new T.DirectionalLight(o.col||'#fff0dc',o.si||1.6);s.position.set(...(o.pos||[4,9,6]));s.castShadow=G.Q.shadow();s.shadow.mapSize.set(G.Q.map(),G.Q.map());
  Object.assign(s.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:40});s.shadow.bias=-.0005;scene.add(s);return s;}
function noteTex(K){return K.canvasTex(64,64,(x)=>{x.fillStyle='#fff';x.font='bold 52px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('♪',32,34);});}

/* =====================================================================
   DÍA 11 · LA CANCIÓN DEL DESHIELO
   ===================================================================== */
// escena del claro: personajes juntos frente al pedestal; cámaras pensadas para pantalla vertical
const FCH=m=>[{k:'hero',x:-1.15,z:2.3,ry:.3,name:'Pokiesota',mode:m},{k:'spirit',x:.8,z:.95,ry:-.3,s:.8,name:'Espíritu del Bosque'},{k:'donarta',x:1.25,z:2.4,ry:-.35,name:'DonaRta',mode:m},{k:'ocarinaProp',x:0,z:0}];
const FCAM=[[[0,2.9,14.5],[0,2.6,13],[0,1.3,.8],[0,1.2,.8]],[[.5,3.3,8.4],[.5,3.1,7.6],[.6,1.05,.6],[.6,1.05,.6]],[[1.2,1.5,7.6],[1.2,1.45,6.9],[1.15,.85,2.3],[1.15,.85,2.3]],[[0,3.6,12],[0,3.2,10.5],[0,3.4,-5],[0,2.6,-5]]];
const SIMON_INTRO=[
  {bg:'forest',kicker:'Día 11',title:'La Canción del Deshielo',cam:0,chars:[{k:'ocarinaProp',x:0,z:0}],lines:[
    'Al norte del pueblo hay un bosque de abetos tan viejos que aprendieron a dormir de pie. Cada invierno, con la primera nevada grande, se quedan dormidos, y con ellos se duermen los arroyos, los grillos y el camino que sube a la montaña.',
    'Para despertarlos alguien tiene que tocar la Canción del Deshielo: una melodía que nadie escribió nunca, porque el bosque solo se la enseña, nota por nota, a quien sabe escuchar.']},
  {bg:'forest',cam:0,cams:FCAM,chars:FCH(),lines:[
    {who:'Espíritu del Bosque',t:'Pokiesota. Te esperaba desde la última nevada. Bueno, desde antes; los espíritus somos puntuales a nuestra manera.',cam:1},
    {who:'Espíritu del Bosque',t:'Esa ocarina de piedra recuerda la canción, pero no la regala. Te la va a enseñar de a poquitos: escucha la frase, repítela igualita, y cada vez te mostrará una nota más.'},
    {who:'Espíritu del Bosque',t:'Ten cuidado: si desafinas tres veces, el Abeto Abuelo se da la vuelta y sigue roncando hasta la primavera.',cam:3},
    {who:'DonaRta',t:'Yo me encargo del público. Son árboles: no aplauden, pero tampoco abuchean. Es el público ideal.',mood:'talk',cam:2}]}];
const SIMON_END=[{bg:'forest',o:{awake:true},kicker:'El bosque despierta',title:'El abeto abre los ojos',cam:3,cams:FCAM,chars:FCH('dance'),lines:[
  'La última nota se quedó flotando entre las ramas. Primero se oyó un crujido, después un bostezo largo como un invierno, y el Abeto Abuelo abrió los ojos. Detrás de él, uno a uno, se fueron despertando todos los demás.',
  {who:'Espíritu del Bosque',cam:1,t:'Escuchaste. Eso es más raro que tocar bien. Esta ocarina pequeñita es para ti: cuélgatela al cuello, y ningún invierno te va a encontrar dormida.'},
  {who:'DonaRta',cam:2,t:'Los abetos se están estirando. Llevan meses de pie; yo también me estiraría.',mood:'happy'}]}];

G.games.simon=cx=>{
  const L=cx.opts.len||10,F=[392,440,523,587,659,784];
  const seq=Array.from({length:L},()=>Math.floor(Math.random()*6));let k=1,input=[],busy=true,replays=4,mistakes=3,alive=true,started=false;
  if(window.__T)window.__T.st={seq,press:i=>press(i),get busy(){return busy},get k(){return k}};
  const AV=G.avail();const W=Math.min(AV.w,440),H=CL(AV.h-130,200,420);
  const S=stage(cx.host,W,H);const og=S.over.getContext('2d');
  let V=null,raf=0;
  const again=h('button',{class:'btn sm',onclick:()=>{if(busy||replays<=0||!started)return;replays--;G.watch('replay');play();}},'Escuchar otra vez');
  const go=h('button',{class:'btn primary',onclick:()=>{G.audio();started=true;go.remove();play();}},'Empezar');
  const COLS=['#6fbcff','#7de2c4','#ffd166','#ff9fb2','#b8a1ff','#ff8a5c'];
  const keys=COLS.map((c,i)=>{const b=h('button',{class:'oc-key',style:`--c:${c}`,'aria-label':'Nota '+(i+1)});b.addEventListener('pointerdown',e=>{e.preventDefault();press(i);});return b;});
  const keyRow=h('div',{class:'oc-keys'},...keys);
  const row=h('div',{class:'row'},go,again);cx.host.append(keyRow,row);
  const legend=h('div',{class:'oc-leaves'});S.wrap.append(legend);
  function leaves(){legend.innerHTML='';for(let i=0;i<3;i++)legend.append(h('span',{class:i<mistakes?'on':''},'🍃'));}
  leaves();
  async function glow(i,d=380){if(V)V.light(i,d);keys[i].classList.add('on');setTimeout(()=>keys[i].classList.remove('on'),d);G.tone(F[i],d/1000+.08,'sine',.2);G.tone(F[i]*2,d/1000,'sine',.04);await G.sleep(d);await G.sleep(110);}
  async function play(){busy=true;input=[];const speed=Math.max(230,420-k*18);cx.say(`Escucha… Nota ${k} de ${L}`);V&&V.listen(true);await G.sleep(500);
    for(let i=0;i<k&&alive;i++)await glow(seq[i],speed);busy=false;V&&V.listen(false);cx.say(`Tu turno · Notas: ${k} de ${L} · Errores: ${3-mistakes}/3 · Repeticiones: ${replays}`);}
  async function press(i){if(busy||!started)return;glow(i,260);input.push(i);const n=input.length-1;
    if(input[n]!==seq[n]){mistakes--;leaves();G.sfx.bad();G.watch('wrong');V&&V.sour();if(mistakes<=0){busy=true;cx.lose('La ocarina desafinó','El Abeto Abuelo se dio la vuelta. Intenta agrupar las notas en frases de tres.');return;}await G.sleep(500);play();return;}
    if(input.length===k){busy=true;if(k===L){G.sfx.ok();V&&V.progress(L,L,true);setTimeout(()=>{if(!alive)return;const fin=()=>alive&&cx.win();G.cine3d?G.cine3d(SIMON_END,fin):fin();},900);return;}k++;V&&V.progress(k-1,L);if(k%3===0)G.watch('round',{k});await G.sleep(700);play();}}
  cx.say(`Memoriza la Canción del Deshielo: ${L} notas.`);
  const kd=e=>{const n=+e.key;if(n>=1&&n<=6)press(n-1);};addEventListener('keydown',kd);
  cx.on(()=>{alive=false;cancelAnimationFrame(raf);removeEventListener('keydown',kd);V&&V.dispose();});

  G.A3.load().then(T=>{if(!alive)return;
    try{V=buildSimon(T,S,W,H,L,i=>press(i));}catch(e){console.warn('ocarina 3D no disponible',e);V=null;}
    S.load.remove();
    if(!V){S.wrap.remove();row.remove();keyRow.remove();removeEventListener('keydown',kd);alive=false;OLD.simon(cx);return;}
    let last=0;const frame=ts=>{raf=requestAnimationFrame(frame);if(document.hidden){last=ts;return;}const dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;V.tick(dt,ts/1000,og);};raf=requestAnimationFrame(frame);
  }).catch(()=>{if(!alive)return;S.wrap.remove();row.remove();keyRow.remove();alive=false;OLD.simon(cx);});
};
G.games.simon._3d=true;

function buildSimon(T,S,W,H,L,onPress){
  const rd=renderer(T,S.cv,W,H);const scene=new T.Scene();const K=G.A3.kit(T,scene);
  scene.background=new T.Color('#16224a');scene.fog=new T.Fog('#16224a',9,26);
  sunLight(K,scene,{sky:'#b8ccff',gnd:'#1a2440',hi:.95,si:1.3,col:'#dfe8ff',pos:[3,8,5]});
  const gr=K.mesh(new T.CircleGeometry(30,40),new T.MeshStandardMaterial({color:'#e8effc',roughness:.95}),0,0,0,scene,false);gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;
  for(let i=0;i<16;i++){const a=Math.PI*(.05+i/15*.9),r=R(6.5,10);K.pine(Math.cos(a)*r*1.3,-Math.sin(a)*r,R(1.3,2));}
  const fir=bigFir(K,scene,0,-6.2,1);
  const ped=K.grp(0,0,0,scene);K.mesh(new T.CylinderGeometry(.85,1.05,1,10),K.M('#8a8fa8',{roughness:.95,flatShading:true}),0,.5,0,ped);K.mesh(new T.CylinderGeometry(.95,.95,.14,10),K.M('#5fae7a',{roughness:1}),0,1.02,0,ped);
  const oc=ocarina(K);oc.position.set(0,1.62,0);oc.scale.setScalar(.95);oc.rotation.y=-.08;scene.add(oc);
  const holes=oc.userData.holes;
  const spirit=K.makeFairy('#9ae8b0');spirit.position.set(-2.3,.9,.4);spirit.rotation.y=.5;scene.add(spirit);const sgl=K.glow('#c8ffd8',1.4);sgl.position.y=.6;spirit.add(sgl);
  // farolitos: uno por cada nota de la canción, se encienden al aprender cada frase
  const lamps=[];for(let i=0;i<L;i++){const a=Math.PI*(.12+i/(Math.max(1,L-1))*.76);const x=Math.cos(a)*4.2,z=-Math.sin(a)*2.6-1.4,y=R(1.6,2.8);
    const b=K.mesh(K.sph(.1),new T.MeshStandardMaterial({color:'#c8d4ff',emissive:'#2a3a6a',roughness:.3,transparent:true,opacity:.9}),x,y,z,scene,false);K.mesh(new T.CylinderGeometry(.006,.006,.5,4),K.M('#3a2a1a'),x,y+.3,z,scene,false);const gl=K.glow('#ffe9a8',.01);gl.position.set(x,y,z);scene.add(gl);lamps.push({b,gl,on:0,want:0,ph:R(0,6)});}
  const pl=new T.PointLight('#ffffff',0,4,1.5);scene.add(pl);
  const ntx=noteTex(K);const notes=[];
  const zz=[];const zTex=K.canvasTex(64,64,x=>{x.fillStyle='#ffffff';x.font='bold 44px Nunito,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('z',32,34);});
  const cam=new T.PerspectiveCamera(40,W/H,.1,60);const asp=W/H,fit=asp<1?1/asp:1;cam.position.set(.1,4.5+1.7*fit,2.1+.9*fit);const look=new T.Vector3(.15,1.3,-.35);cam.lookAt(look);
  let shake=0,listen=false,won=false,t=0;const tmp=new T.Vector3();
  function pick(cx0,cy0){const r=S.cv.getBoundingClientRect();let best=-1,bd=1e9;holes.forEach((ho,i)=>{ho.g.getWorldPosition(tmp);tmp.project(cam);const sx=(tmp.x+1)/2*r.width,sy=(1-tmp.y)/2*r.height;const d=Math.hypot(sx-cx0,sy-cy0);if(d<bd){bd=d;best=i;}});return bd<Math.max(46,r.width*.11)?best:-1;}
  if(window.__T)window.__T.holes=()=>{const r=S.cv.getBoundingClientRect();return holes.map(ho=>{ho.g.getWorldPosition(tmp);tmp.project(cam);return[r.left+(tmp.x+1)/2*r.width,r.top+(1-tmp.y)/2*r.height];});};
  S.cv.addEventListener('pointerdown',e=>{const r=S.cv.getBoundingClientRect();const i=pick(e.clientX-r.left,e.clientY-r.top);if(i>=0){e.preventDefault();onPress(i);}});
  const V={
    light(i,d){const ho=holes[i];ho.on=d/1000;ho.g.getWorldPosition(tmp);pl.position.copy(tmp).add(new T.Vector3(0,.5,.2));pl.color.set(ho.col);pl.intensity=6;
      const sp=new T.Sprite(new T.SpriteMaterial({map:ntx,color:ho.col,transparent:true,depthWrite:false}));sp.position.copy(tmp).add(new T.Vector3(0,.25,0));sp.scale.setScalar(.38);scene.add(sp);notes.push({sp,v:R(-.35,.35),l:1.3});},
    listen(v){listen=v;},
    sour(){shake=.45;G.tone(150,.3,'sawtooth',.04);for(let i=0;i<3;i++){const sp=new T.Sprite(new T.SpriteMaterial({map:zTex,color:'#cfe0ff',transparent:true,depthWrite:false}));sp.position.set(.6+i*.25,3.2+i*.3,-4.6);sp.scale.setScalar(.4+i*.12);scene.add(sp);zz.push({sp,l:1.6+i*.25});}
      fir.userData.setFace(0);},
    progress(done,total,win){lamps.forEach((lp,i)=>lp.want=i<done?1:0);const r=done/total;fir.userData.setFace(win?2:r>=.5?1:0);if(win)won=true;},
    tick(dt,ts,og){t+=dt;
      holes.forEach(ho=>{ho.on=Math.max(0,ho.on-dt);const a=ho.on>0?1:0;ho.rm.emissiveIntensity+=((a?2.4:.25)-ho.rm.emissiveIntensity)*Math.min(1,dt*18);ho.gl.scale.setScalar(.2+ho.rm.emissiveIntensity*.28);ho.gl.material.opacity=.4+ho.rm.emissiveIntensity*.2;});
      pl.intensity=Math.max(0,pl.intensity-dt*14);
      oc.position.y=1.62+Math.sin(t*1.6)*.04;oc.rotation.z=Math.sin(t*1.1)*.03;
      K.animCritter(spirit,t,listen);spirit.position.y=.9+Math.sin(t*1.8)*.12;
      lamps.forEach(lp=>{lp.on+=(lp.want-lp.on)*Math.min(1,dt*3);const c=lp.on;lp.b.material.emissive.setRGB(c,c*.85,c*.5);lp.gl.scale.setScalar(.01+c*(.7+Math.sin(t*3+lp.ph)*.12));});
      for(let i=notes.length-1;i>=0;i--){const n=notes[i];n.l-=dt;n.sp.position.y+=dt*1.1;n.sp.position.x+=n.v*dt;n.sp.material.opacity=Math.min(1,n.l);if(n.l<=0){scene.remove(n.sp);n.sp.material.dispose();notes.splice(i,1);}}
      for(let i=zz.length-1;i>=0;i--){const z=zz[i];z.l-=dt;z.sp.position.y+=dt*.4;z.sp.material.opacity=Math.min(1,z.l);if(z.l<=0){scene.remove(z.sp);z.sp.material.dispose();zz.splice(i,1);}}
      if(won&&Math.random()<dt*8){const gl=K.glow(['#ffe9a8','#b8ffd8','#ffc2e0'][Math.floor(R(0,3))],R(.25,.45));gl.position.set(R(-4,4),R(.4,1),R(-3,1));scene.add(gl);notes.push({sp:gl,v:R(-.2,.2),l:2});}
      shake=Math.max(0,shake-dt);const sx=shake?Math.sin(t*60)*shake*.12:0;
      cam.position.x=Math.sin(t*.25)*.25+sx;cam.lookAt(look);rd.render(scene,cam);},
    dispose(){try{rd.dispose();scene.traverse(o=>{o.geometry&&o.geometry.dispose();});}catch(e){}}};
  return V;}

/* =====================================================================
   DÍA 12 · MONITOS ÁRTICOS
   ===================================================================== */
const ACAM=[[[-.4,2.7,15],[-.4,2.5,13.6],[-.4,1.2,1],[-.4,1.15,1]],[[.75,1.9,9.4],[.7,1.8,8.6],[.75,1.05,1.7],[.75,1.05,1.7]],[[-1.55,1.6,8.6],[-1.5,1.5,7.9],[-1.5,.85,2.7],[-1.5,.85,2.7]],[[1.3,2.2,8],[1.4,2.4,7],[1.6,2.6,-3.6],[1.6,2.7,-3.6]]];
const MONK_INTRO=[
  {bg:'arctic',kicker:'Día 12',title:'Monitos Árticos',cam:0,chars:[{k:'cloud',x:1.6,z:-3.2,s:1.4,name:'Nube Granizera'}],lines:[
    'La tropa de la Isla del Mango nunca había visto la nieve. Este invierno inflaron su globo, cargaron la canasta con todos los plátanos de la temporada y volaron hacia el norte para conocerla.',
    'La conocieron. Y la nieve, por lo visto, no estaba de humor para visitas: una nube gruñona, la Nube Granizera, les rompió el globo de un granizazo justo encima del hielo.']},
  {bg:'arctic',cam:0,cams:ACAM,chars:[{k:'donarta',x:-2.1,z:3.1,ry:.4,name:'DonaRta'},{k:'hero',x:-1.05,z:2.4,ry:.25,name:'Pokiesota'},{k:'monoJefe',x:.3,z:1.4,ry:-.2,name:'Mono Jefe'},{k:'titi',x:1.3,z:2.5,ry:-.4,name:'Titi'},{k:'cloud',x:1.6,z:-3.6,s:1.3,name:'Nube Granizera'}],lines:[
    {who:'Mono Jefe',cam:1,t:'Pokiesota, el globo pierde plátanos por el roto, y son toda la comida de la tropa para el invierno. Si tocan el hielo, se congelan y quedan duros como piedra.'},
    {who:'Mono Jefe',t:'Titi es el más chiquito, pero también el más rápido. Llévalo de un lado a otro y que los atrape en el aire. Con cuarenta llegamos a la primavera.'},
    {who:'Titi',cam:1,t:'¡Yo puedo! Bueno, puedo si tú me dices para dónde corro.'},
    {who:'Nube Granizera',t:'¡Silencio allá abajo! Cada vez que alguien celebra, yo granizo. Y tengo unos copos con muy mal genio.',cam:3},
    {who:'DonaRta',t:'El plátano dorado de arriba del racimo protege del frío. Lo dice la canasta: «No comer. Emergencias.» Yo diría que esto es una emergencia.',cam:2,mood:'talk'}]}];
const MONK_END=[{bg:'arctic',o:{landed:true},kicker:'La tropa',title:'Comida hasta la primavera',cam:0,cams:ACAM,chars:[{k:'donarta',x:-2.1,z:3.1,ry:.4,name:'DonaRta'},{k:'hero',x:-1.05,z:2.4,ry:.25,name:'Pokiesota'},{k:'monoJefe',x:.3,z:1.4,ry:-.2,name:'Mono Jefe',mode:'dance'},{k:'titi',x:1.3,z:2.5,ry:-.4,name:'Titi',mode:'dance'},{k:'monito',x:1.9,z:.9,mode:'dance'},{k:'monito',x:-.4,z:.6,mode:'dance'}],lines:[
  {who:'Mono Jefe',cam:1,t:'Cuarenta plátanos, todos enteros. La tropa come hasta la primavera. Los monos pagamos nuestras deudas, Pokiesota; en plátanos, pero las pagamos.'},
  {who:'Titi',cam:1,t:'Jefe… ¿me puedo ir con ella? Aquí hace frío, y ella sabe para dónde hay que correr.'},
  {who:'Mono Jefe',t:'Está bien, Titi. Pero te portas bien y no te comes los adornos del árbol.'},
  {who:'DonaRta',cam:2,t:'Se metió en tu bolsillo y se quedó quietecito, quietecito. Si alguien pregunta, es un peluche.',mood:'happy'}]}];

G.games.monkeys=cx=>{
  const goal=cx.opts.goal||30,LIVES=cx.opts.lives||4,HAZ=cx.opts.haz||.24,SPD=cx.opts.spd||1,WIND=cx.opts.wind||0;
  const AV=G.avail();const W=Math.min(AV.w,380),H=CL(AV.h-6,280,560);
  const S=stage(cx.host,W,H);const og=S.over.getContext('2d');og.scale(1,1);
  let mx=W/2,tx=W/2,items=[],score=0,lives=LIVES,started=false,ended=false,raf=0,last=0,spawnT=0,combo=0,shield=0,fx=[],tilt=0,alive=true,V=null,windSaid=false,halfSaid=false,hitT=0,catchT=0;
  const set=e=>{const r=S.cv.getBoundingClientRect();tx=CL((e.clientX-r.left)*W/r.width,24,W-24);};if(window.__T)window.__T.st={get items(){return items},set tx(v){tx=v},get mx(){return mx},W,H};
  S.cv.addEventListener('pointerdown',e=>{try{S.cv.setPointerCapture(e.pointerId);}catch(x){}set(e);});S.cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')set(e);});
  const kd=e=>{if(e.key==='ArrowLeft')tx=CL(tx-60,24,W-24);if(e.key==='ArrowRight')tx=CL(tx+60,24,W-24);};addEventListener('keydown',kd);
  const info=()=>cx.say(`Plátanos ${score}/${goal} · Vidas ${'♥'.repeat(lives)}${'♡'.repeat(Math.max(0,LIVES-lives))}${shield?' · Escudo':''}${combo>=5?' · Racha '+combo:''}`);
  function spawn(){const lv=score/goal,r=Math.random(),haz=HAZ+lv*.14;
    const k=r<.06?'gold':r<.06+haz*.55?'snow':r<.06+haz?'ice':'ban';
    items.push({k,x:20+Math.random()*(W-40),y:-20,v:((k==='ice'?230:140)+lv*120+Math.random()*40)*SPD,vx:WIND&&lv>.35?(Math.random()-.5)*WIND*90*lv:0,w:Math.random()*6,s:k==='snow'?14:12});
    if(k==='snow'||k==='ice')V&&V.throwAt(items[items.length-1].x);}
  function pop(x,y,t,col){fx.push({x,y,t,col,a:1});}
  function step(dt){
    const lv=score/goal;spawnT-=dt;if(spawnT<=0){spawn();spawnT=Math.max(.38,.85-lv*.45)*(.7+Math.random()*.6);}
    if(WIND&&lv>.35&&!windSaid){windSaid=true;G.watch('wind');}
    const pmx=mx;mx+=(tx-mx)*Math.min(1,dt*14);tilt=CL((mx-pmx)*.03,-.35,.35);
    const my=H-46;
    items.forEach(it=>{it.y+=it.v*dt;if(it.vx){it.x+=it.vx*dt;if(it.x<16||it.x>W-16)it.vx*=-1;}it.w+=dt*4;
      if(!it.gone&&Math.abs(it.x-mx)<28&&Math.abs(it.y-my)<26){it.gone=true;
        if(it.k==='ban'){score++;combo++;catchT=.25;G.tone(660+combo*20,.06,'triangle',.08);pop(it.x,it.y,'+1','#ffd84a');if(combo%8===0){cx.toast('¡Racha! La tropa aplaude desde el globo');}}
        else if(it.k==='gold'){score+=3;combo++;shield=1;catchT=.25;G.sfx.ok();G.watch('gold');pop(it.x,it.y,'+3','#ffcf33');}
        else{if(shield){shield=0;G.tone(900,.1,'sine',.1);pop(it.x,it.y,'¡Bloqueado!','#8fd0ff');}else{lives--;combo=0;hitT=.5;G.sfx.bad();G.watch('hit');pop(it.x,it.y,'¡Auch!','#ff6b9d');V&&V.laugh();}}
        info();
        if(!halfSaid&&score>=goal/2&&score<goal){halfSaid=true;G.watch('half',{n:score});}
        if(score>=goal-3&&score<goal)G.prank(window.PRANKS.monkeys,()=>{for(let k=0;k<4;k++){items.push({k:'snow',x:30+Math.random()*(W-60),y:-20-k*70,v:190,w:0,s:14});}V&&V.throwAt(W/2);});
        if(score>=goal){ended=true;setTimeout(()=>{if(!alive)return;const fin=()=>alive&&cx.win();G.cine3d?G.cine3d(MONK_END,fin):fin();},700);}
        else if(lives<=0){ended=true;cx.lose('Titi se congeló','Los copos gruñones y los carámbanos quitan vidas. El plátano dorado te da un escudo.');}}
      if(!it.gone&&it.y>H+20){it.gone=true;if(it.k==='ban'&&combo){combo=0;info();}}});
    items=items.filter(it=>!it.gone);}
  function drawFx(dt){og.clearRect(0,0,W,H);fx.forEach(f=>{f.y-=40*dt;f.a-=dt*1.4;og.globalAlpha=Math.max(0,f.a);og.fillStyle=f.col;og.strokeStyle='#2a1f4a';og.lineWidth=3;og.font='800 17px Nunito,sans-serif';og.textAlign='center';og.strokeText(f.t,f.x,f.y);og.fillText(f.t,f.x,f.y);og.globalAlpha=1;});fx=fx.filter(f=>f.a>0);}
  const veil=h('div',{class:'veil'},h('h3',{},'Monitos Árticos'),h('p',{},`Arrastra el dedo para llevar a Titi de un lado a otro. Atrapa ${goal} plátanos antes de que toquen el hielo y esquiva los copos gruñones y los carámbanos de la Nube Granizera.`),
    h('button',{class:'btn primary',onclick:()=>{G.audio();started=true;veil.remove();info();}},'¡A atrapar!'));
  S.wrap.append(veil);
  cx.on(()=>{alive=false;cancelAnimationFrame(raf);removeEventListener('keydown',kd);V&&V.dispose();});
  G.A3.load().then(T=>{if(!alive)return;
    try{V=buildMonkeys(T,S,W,H);}catch(e){console.warn('monitos 3D no disponible',e);V=null;}
    S.load.remove();
    if(!V){S.wrap.remove();alive=false;OLD.monkeys(cx);return;}
    const frame=ts=>{raf=requestAnimationFrame(frame);if(document.hidden){last=ts;return;}const dt=G.paused?0:Math.min(.04,(ts-(last||ts))/1000);last=ts;
      if(started&&!ended)step(dt);hitT=Math.max(0,hitT-dt);catchT=Math.max(0,catchT-dt);
      V.draw(dt,ts/1000,{mx,tilt,items,shield,hitT,catchT,combo,wind:WIND&&score/goal>.35&&!ended,won:ended&&score>=goal});drawFx(dt);};
    raf=requestAnimationFrame(frame);
  }).catch(()=>{if(!alive)return;S.wrap.remove();alive=false;OLD.monkeys(cx);});
};
G.games.monkeys._3d=true;

function buildMonkeys(T,S,W,H){
  const rd=renderer(T,S.cv,W,H);const scene=new T.Scene();const K=G.A3.kit(T,scene);
  const Hw=8,Sx=H/Hw,Ww=W/Sx;const X=x=>(x-W/2)/Sx,Y=y=>(H-y)/Sx;
  scene.background=new T.Color('#1a2350');scene.fog=new T.Fog('#24346a',22,60);
  // cielo con degradado
  const skyTex=K.canvasTex(4,128,(x)=>{const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#0b1235');g.addColorStop(.55,'#3a3f8f');g.addColorStop(1,'#8fb0e8');x.fillStyle=g;x.fillRect(0,0,4,128);});
  const skyM=K.mesh(new T.SphereGeometry(90,24,16),new T.MeshBasicMaterial({map:skyTex,side:T.BackSide,fog:false,depthWrite:false}),0,0,0,scene,false);
  sunLight(K,scene,{sky:'#d8e4ff',gnd:'#3a4a7a',hi:1.05,si:1.5,col:'#fff4e0',pos:[3,10,8]});
  // cámara: el plano z=0 coincide exacto con el área de juego; el horizonte queda bajo para que se vea el cielo
  const d=12,yc=Hw*.3,A=Hw-yc,fov=2*Math.atan(A/d)*180/Math.PI;const cam=new T.PerspectiveCamera(fov,W/H,.1,200);
  const fullH=H*(2*A/Hw),fullW=W*(2*A/Hw);cam.position.set(0,yc,d);cam.lookAt(0,yc,0);cam.setViewOffset(fullW,fullH,(fullW-W)/2,0,W,H);
  // mar, témpano, icebergs, montañas y aurora
  const sea=K.mesh(new T.PlaneGeometry(200,200),new T.MeshPhysicalMaterial({color:'#1d3f6e',roughness:.18,clearcoat:.8}),0,-.05,0,scene,false);sea.rotation.x=-Math.PI/2;
  const my=H-46;const s=(54/Sx)/1.34;const gy=Y(my)-.62*s;
  const floe=K.mesh(K.rbox(Ww+8,1,15,.3),K.M('#f2f7ff',{roughness:.9}),0,gy-.5,1.5,scene);floe.receiveShadow=true;
  const edge=K.mesh(K.rbox(Ww+8.2,.25,.3,.1),new T.MeshPhysicalMaterial({color:'#bfe8ff',roughness:.1,clearcoat:1,transparent:true,opacity:.8}),0,gy-.12,-6,scene,false);
  for(let i=0;i<5;i++){const ic=K.mesh(new T.IcosahedronGeometry(R(.8,1.6),0),new T.MeshPhysicalMaterial({color:'#e8f6ff',roughness:.2,clearcoat:1,flatShading:true}),(i-2)*Ww*.45+R(-.6,.6),0,R(-14,-9),scene);ic.scale.y=R(.8,1.4);}
  for(let i=0;i<4;i++){const ig=K.grp(R(-Ww/2,Ww/2),gy,R(-5,-3),scene);K.mesh(K.sph(.55,18,10,0,Math.PI*2,0,Math.PI/2),K.M('#f7fbff',{roughness:.9}),0,0,0,ig);}
  for(let i=0;i<9;i++){const ic=K.mesh(new T.IcosahedronGeometry(R(1.2,3),0),new T.MeshPhysicalMaterial({color:'#dff4ff',roughness:.2,clearcoat:1,flatShading:true}),R(-30,30),0,R(-40,-14),scene);ic.scale.y=R(.6,1.1);}
  for(let i=0;i<7;i++){K.mesh(new T.ConeGeometry(R(6,11),R(9,16),7),K.M('#e4ecff',{roughness:.9,flatShading:true}),R(-50,50),0,R(-80,-55),scene,false);}
  const moon=K.glow('#fff4d0',9);moon.position.set(Ww*.9,Hw+5,-45);scene.add(moon);
  const aur=[];for(let i=0;i<3;i++){aur.push(K.mesh(new T.PlaneGeometry(70,6,30,1),new T.MeshBasicMaterial({color:['#3ee0a6','#c49cff','#4fb6ff'][i],transparent:true,opacity:.24,side:T.DoubleSide,depthWrite:false,fog:false}),0,Hw+7+i*2,-50-i*3,scene,false));}
  // el globo roto de la tropa y la Nube Granizera
  const bal=balloon(K,scene);bal.position.set(-Ww*.55,Hw-.6,-9);bal.scale.setScalar(1.1);
  const tropa=[];for(let i=0;i<2;i++){const m=monkey(K,{s:.38,hat:'none',scarf:['#ffd23f','#7de2c4'][i]});m.position.set(-.25+i*.5,.25,0);bal.add(m);tropa.push(m);}
  const cloud=stormCloud(K);cloud.scale.setScalar(.75);cloud.position.set(0,Hw-.55,-2.6);scene.add(cloud);let cloudX=0,laughT=0;
  // Titi
  const titi=monkey(K,{s});titi.position.set(0,gy,0);scene.add(titi);const tu=titi.userData;
  const bubble=K.mesh(K.sph(.95*s,24,16),new T.MeshPhysicalMaterial({color:'#8fd0ff',transparent:true,opacity:.28,roughness:.05,clearcoat:1,emissive:'#3a8ad0',emissiveIntensity:.4,depthWrite:false}),0,.65*s,0,titi,false);bubble.visible=false;
  const iceBox=K.mesh(K.rbox(1*s,1.5*s,.9*s,.1*s),new T.MeshPhysicalMaterial({color:'#bfeaff',transparent:true,opacity:.5,roughness:.05,clearcoat:1,depthWrite:false}),0,.7*s,0,titi,false);iceBox.visible=false;
  const shadow=K.mesh(new T.CircleGeometry(.45*s,20),new T.MeshBasicMaterial({color:'#2a3a6a',transparent:true,opacity:.25,depthWrite:false}),0,gy+.01,0,scene,false);shadow.rotation.x=-Math.PI/2;
  // modelos de lo que cae (normalizados a ~1 unidad y escalados a su tamaño en pantalla)
  const banGeo=new T.TorusGeometry(.42,.13,10,22,2.3);const banM=K.M('#ffe066',{roughness:.5}),goldM=new T.MeshStandardMaterial({color:'#ffcf33',metalness:.8,roughness:.25,emissive:'#a87400',emissiveIntensity:.5}),tipM=K.M('#6a4a2a');
  const snowM=K.M('#ffffff',{roughness:.9}),dark=K.M('#2a2040'),iceM=new T.MeshPhysicalMaterial({color:'#bfe8ff',roughness:.08,clearcoat:1,transparent:true,opacity:.85,emissive:'#3a7ad0',emissiveIntensity:.25});
  const GG={ball:K.sph(.5,20,14),eye:K.sph(.07,8,6),tip:K.sph(.07,8,6),brow:new T.BoxGeometry(.22,.05,.04),mouth:new T.TorusGeometry(.12,.03,6,12,Math.PI),spike:new T.ConeGeometry(.08,.28,6),ice:new T.ConeGeometry(.22,1,8)};
  const pool={ban:[],gold:[],snow:[],ice:[]};
  function get(k){const p=pool[k].pop();if(p){p.visible=true;scene.add(p);return p;}return make(k);}
  function put(m){scene.remove(m);pool[m.userData.kind].push(m);}
  function make(k){const g=new T.Group();g.userData.kind=k;
    if(k==='ban'||k==='gold'){const b=new T.Mesh(banGeo,k==='gold'?goldM:banM);b.rotation.z=Math.PI+.42;b.castShadow=true;g.add(b);[0,1].forEach(q=>{const t=new T.Mesh(GG.tip,tipM);const a=Math.PI+.42+q*2.3;t.position.set(Math.cos(a)*.42,Math.sin(a)*.42,0);g.add(t);});
      if(k==='gold'){const gl=K.glow('#ffe08a',2.2);g.add(gl);}g.userData.px=26;}
    else if(k==='snow'){const b=new T.Mesh(GG.ball,snowM);b.castShadow=true;g.add(b);[-1,1].forEach(q=>{const e=new T.Mesh(GG.eye,dark);e.position.set(q*.17,.06,.45);g.add(e);const br=new T.Mesh(GG.brow,dark);br.position.set(q*.17,.22,.45);br.rotation.z=q*-.45;g.add(br);});
      const mo=new T.Mesh(GG.mouth,dark);mo.position.set(0,-.2,.45);g.add(mo);for(let i=0;i<6;i++){const sp=new T.Mesh(GG.spike,snowM);const a=i/6*Math.PI*2;sp.position.set(Math.cos(a)*.52,Math.sin(a)*.52,0);sp.rotation.z=a-Math.PI/2;g.add(sp);}g.userData.px=28;}
    else{const c=new T.Mesh(GG.ice,iceM);c.rotation.x=Math.PI;c.castShadow=true;g.add(c);g.userData.px=30;}
    const sc=g.userData.px/Sx;g.scale.setScalar(sc);scene.add(g);return g;}
  const live=new Map();
  // nieve y ráfagas de viento
  const sn=[];const nS=Math.round(220*[.45,.7,1][G.Q.lvl]);for(let i=0;i<nS;i++)sn.push(R(-Ww,Ww),R(0,Hw+2),R(-6,3));const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(sn,3));
  scene.add(new T.Points(sg,new T.PointsMaterial({color:'#ffffff',size:.08,transparent:true,opacity:.85})));
  const gusts=[];for(let i=0;i<6;i++){const m=K.mesh(new T.PlaneGeometry(1.6,.03),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false}),R(-Ww,Ww),R(1,Hw),-1,scene,false);gusts.push(m);}
  let t=0;
  return{
    throwAt(x){cloudX=X(x);},
    laugh(){laughT=.9;},
    draw(dt,ts,st){t+=dt;
      // cosas que caen
      st.items.forEach(it=>{let m=live.get(it);if(!m){m=get(it.k);live.set(it,m);}m.position.set(X(it.x),Y(it.y),0);m.rotation.z=it.k==='ice'?Math.sin(it.w)*.15:Math.sin(it.w)*.5;if(it.k==='snow')m.rotation.y=Math.sin(it.w*.7)*.5;});
      if(live.size>st.items.length){const keep=new Set(st.items);live.forEach((m,it)=>{if(!keep.has(it)){put(m);live.delete(it);}});}
      // Titi
      titi.position.x=X(st.mx);shadow.position.x=titi.position.x;titi.rotation.z=-st.tilt*1.2;titi.rotation.y=CL(-st.tilt*3,-.6,.6);
      K.animCritter(titi,t,false);const run=Math.abs(st.tilt)>.02;tu.b.position.y=run?Math.abs(Math.sin(t*16))*.08*s:0;
      if(st.catchT>0||st.won){tu.arms[0].rotation.z=-2.5;tu.arms[1].rotation.z=2.5;}
      if(st.won){titi.position.y=gy+Math.abs(Math.sin(t*6))*.35*s;titi.rotation.y=Math.sin(t*4)*.6;}else titi.position.y=gy;
      bubble.visible=!!st.shield;if(bubble.visible){bubble.material.opacity=.22+Math.sin(t*6)*.08;bubble.rotation.y=t;}
      iceBox.visible=st.hitT>.15;
      // la tropa en el globo y la nube
      bal.position.y=Hw-.6+Math.sin(t*.8)*.18;bal.rotation.z=Math.sin(t*.7)*.06;tropa.forEach((m,i)=>{K.animCritter(m,t+i,false);m.position.y=.25+(st.combo>=5||st.won?Math.abs(Math.sin(t*7+i))*.15:0);});
      cloud.position.x+=(CL(cloudX,-Ww/2+.8,Ww/2-.8)-cloud.position.x)*Math.min(1,dt*2.5);laughT=Math.max(0,laughT-dt);
      cloud.position.y=Hw-.55+Math.sin(t*1.3)*.08+(laughT?Math.abs(Math.sin(t*18))*.12:0);const mo=cloud.userData.mo;if(mo){mo.rotation.z=laughT?Math.PI:0;mo.scale.y=laughT?1.5:1;}
      if(st.won)cloud.position.y+=dt*.5;
      // ambiente
      aur.forEach((p,i)=>{const a=p.geometry.attributes.position.array;for(let k=0;k<a.length;k+=3)a[k+1]=(a[k+1]>0?3:-3)+Math.sin(a[k]*.15+t*.5+i)*1.4;p.geometry.attributes.position.needsUpdate=true;});
      const a=sg.attributes.position.array;const wx=st.wind?2.2:.2;for(let i=0;i<a.length;i+=3){a[i+1]-=dt*(.8+(i%5)*.15);a[i]+=dt*wx;if(a[i+1]<0){a[i+1]=Hw+1;a[i]=R(-Ww,Ww);}if(a[i]>Ww)a[i]=-Ww;}sg.attributes.position.needsUpdate=true;
      gusts.forEach((g,i)=>{if(st.wind){g.position.x+=dt*(5+i);if(g.position.x>Ww){g.position.x=-Ww;g.position.y=R(1,Hw);}g.material.opacity=.35;}else g.material.opacity=0;});
      rd.render(scene,cam);},
    dispose(){try{rd.dispose();scene.traverse(o=>{o.geometry&&o.geometry.dispose();});}catch(e){}}};}

/* ---------- cinemática de entrada (solo la primera vez) ---------- */
const wrapIntro=(name,key,scenes)=>{const play=G.games[name];G.games[name]=cx=>{registerCine();if(!G.cine3d||!once(key))return play(cx);
  const hold=h('div',{class:'a3-load'},h('div',{class:'a3-spin'}),h('p',{},'Abriendo la historia…'));cx.host.append(hold);
  let gone=false;cx.on(()=>{gone=true;});G.cine3d(scenes,()=>{hold.remove();if(!gone)play(cx);});};};
wrapIntro('simon','simonintro3d',SIMON_INTRO);
wrapIntro('monkeys','monkeysintro3d',MONK_INTRO);
setTimeout(registerCine,0);
})();

/* ---------- textos de los días 11 y 12 (con la historia nueva) ---------- */
(function(){const D=window.DLG;if(!D)return;
  if(D.simon){D.simon.intro=['La ocarina de piedra te va a enseñar la Canción del Deshielo de a poquitos.','Escucha la frase y repítela tocando los agujeros de la ocarina en el mismo orden. Cada ronda agrega una nota.','Puedo pedirle que la repita unas pocas veces. Tiene mil años; se cansa.'];
    D.simon.bad=['Esa nota no era. El Abeto Abuelo roncó más fuerte.','Desafinó. Un grillo dormido se dio la vuelta.'];
    D.simon.win=['¡La Canción del Deshielo completa! El bosque entero se despertó para escucharte.'];
    D.simon.ev={round:[d=>`${d.k} notas. Ya se encendieron ${d.k-1} farolitos del bosque.`,d=>`Ronda ${d.k}. El Abeto Abuelo abrió un ojo. Solo uno; es precavido.`,d=>`${d.k} notas. El espíritu ya está tarareando contigo.`],
      replay:['La ocarina la toca otra vez, con la paciencia de algo que tiene mil años.','Otra vez. No le digas al espíritu que no te acordabas.'],
      wrong:['Esa nota no era. Un abeto se dio la vuelta y siguió roncando.','Desafinaste. El Abeto Abuelo dijo «cinco minutitos más».','Nota equivocada. El arroyo, que ya se estaba despertando, se volvió a congelar del susto.']};}
  if(D.monkeys){D.monkeys.intro=['La Nube Granizera rompió el globo de la tropa y están cayendo todos sus plátanos.','Arrastra el dedo para llevar a Titi de un lado a otro. Atrapa los plátanos antes de que toquen el hielo.','Los copos gruñones y los carámbanos quitan vidas. El plátano dorado da escudo.'];
    D.monkeys.ok=['¡Ñam! Bueno, todavía no: ese es para el invierno.','Titi lo atrapó en el aire. La tropa aplaude desde el globo.'];
    D.monkeys.bad=['¡Copo gruñón en la nariz! Titi estornudó escarcha.','Carámbano. Titi ahora sabe lo que se siente ser paleta.'];
    D.monkeys.win=['¡Cuarenta plátanos a salvo! La tropa come hasta la primavera.'];
    D.monkeys.ev={gold:['Plátano de emergencias. Titi brilla como farol y el próximo golpe rebota.','El dorado de arriba del racimo. La canasta decía «emergencias», y esto lo es.'],
      hit:['Un copo gruñón le dio a Titi. La Nube Granizera se está riendo; qué nube tan pesada.','¡Auch! Titi quedó como paleta de mango.','La nube acertó. No la felicites, que se crece.'],
      half:[d=>`${d.n} plátanos guardados. El Mono Jefe ya está haciendo cuentas para la primavera.`],
      wind:['La Nube Granizera infló los cachetes. Ahora los plátanos caen de lado; nadie dijo que el invierno fuera justo.']};}
})();
