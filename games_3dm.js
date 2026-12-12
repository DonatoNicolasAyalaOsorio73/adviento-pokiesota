/* ===== Día 2 · El Carnaval de la Máscara Errante (aventura 3D) =====
   Una máscara encantada con forma de corazón se escapó del taller del Mascarero y tiene embrujado el carnaval.
   Pokiesota recupera cuatro latidos de cristal (azotea, escondite, faroles y torre del reloj) y luego
   enfrenta a la máscara: esquiva sus picadas y atrápala cuando se queda clavada en el suelo. Premio: el pin. */
(function(){
const{R,PK,TT}=G.A3;
const near=(a,b,c,d)=>Math.hypot(a-c,b-d);

/* la máscara: corazón con filigrana dorada, plumas, cintas y una gema (diseño propio) */
function makeHeartMask(w,s=1,col='#c2186b'){const{T,M,mesh,grp}=w;const g=grp();
  const sh=new T.Shape();sh.moveTo(0,-.62);sh.bezierCurveTo(-.25,-.38,-.78,-.12,-.72,.26);sh.bezierCurveTo(-.66,.64,-.18,.7,0,.36);sh.bezierCurveTo(.18,.7,.66,.64,.72,.26);sh.bezierCurveTo(.78,-.12,.25,-.38,0,-.62);
  const ex=new T.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:true,bevelThickness:.06,bevelSize:.05,bevelSegments:4,curveSegments:24});ex.center();
  const face=new T.Mesh(ex,new T.MeshPhysicalMaterial({color:col,roughness:.28,clearcoat:1,clearcoatRoughness:.2,sheen:.4,sheenColor:new T.Color('#ffd1ea')}));face.castShadow=true;g.add(face);
  // ojos con espiral violeta brillante
  const eyes=[];[-1,1].forEach(q=>{const ring=mesh(new T.TorusGeometry(.15,.035,10,28),M('#ffd166',{metalness:.7,roughness:.25}),q*.27,.12,.1,g);
    const iris=mesh(new T.CircleGeometry(.13,28),new T.MeshBasicMaterial({color:'#b388ff'}),q*.27,.12,.115,g,false);
    const pup=mesh(new T.CircleGeometry(.055,20),new T.MeshBasicMaterial({color:'#2a0d3a'}),q*.27,.12,.12,g,false);eyes.push({iris,pup,q});});
  // filigrana dorada y gema
  const gold=M('#ffd166',{metalness:.75,roughness:.22});
  [[-.45,-.12,.6],[.45,-.12,-.6],[0,.42,0]].forEach(([x,y,r])=>{const f=mesh(new T.TorusGeometry(.09,.018,8,20,Math.PI*1.4),gold,x,y,.11,g,false);f.rotation.z=r;});
  const gem=mesh(new T.OctahedronGeometry(.09,0),new T.MeshPhysicalMaterial({color:'#7cf0ff',roughness:.05,clearcoat:1,emissive:'#2bb8d6',emissiveIntensity:.5}),0,-.4,.12,g);gem.scale.set(.8,1.3,.6);
  // plumas
  [[-.55,.52,.5,'#ffb3d9'],[.55,.52,-.5,'#b388ff']].forEach(([x,y,r,c])=>{const p=mesh(new T.ConeGeometry(.07,.6,10),M(c,{roughness:.6}),x,y,-.02,g);p.rotation.z=r;p.scale.z=.35;});
  // cintas que ondean
  const ribbons=[-1,1].map(q=>{const pts=[];for(let i=0;i<6;i++)pts.push(new T.Vector3(q*(.62+i*.08),-.05-i*.16,-.05));const m=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),20,.035,6),M(q<0?'#ffd166':'#ff6fae',{roughness:.5}),0,0,0,g,false);return m;});
  g.scale.setScalar(s);g.userData={eyes,ribbons,gem,face};return g;}

function levelMask(w){const{T,scene,M,mesh,grp,rbox,sph,solid,acts,HS,cx}=w;const opts=cx.opts||{};const say=w.say;const EZ=opts.easy?1:0;
  w.bounds=[-10,10,-10,10];HS.x=0;HS.z=7;scene.background=new T.Color('#2b1d52');scene.fog=new T.Fog('#2b1d52',16,34);
  w.light({sky:'#ffb38a',gnd:'#3a2a6a',sun:'#ffd2a6',si:1.6,hi:1.05,ext:13,pos:[7,11,6]});
  // empedrado de la plaza
  const stone=w.canvasTex(512,512,(c,W,H)=>{c.fillStyle='#8f86b8';c.fillRect(0,0,W,H);for(let y=0;y<H;y+=32)for(let x=0;x<W;x+=40){const o=(y/32)%2?20:0;c.fillStyle=`hsl(${250+Math.random()*30},${16+Math.random()*12}%,${52+Math.random()*14}%)`;c.beginPath();c.roundRect?c.roundRect(x+o+2,y+2,36,28,7):c.rect(x+o+2,y+2,36,28);c.fill();}},[5,5]);
  const fl=mesh(new T.PlaneGeometry(21,21),new T.MeshStandardMaterial({map:stone,roughness:.9}),0,0,0,scene,false);fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;
  mesh(rbox(21.4,.5,21.4,.12),M('#5a4a8a'),0,-.26,0,scene,false);
  // cielo de atardecer: luna naranja y estrellas
  const sunset=w.glow('#ffb36b',9);sunset.position.set(0,6,-16);scene.add(sunset);
  // guirnaldas de faroles de papel sobre la plaza
  const lamps=[];for(let k=0;k<3;k++){const z=-6+k*6;for(let i=0;i<9;i++){const x=-8+i*2;const y=4.2+Math.sin(i/8*Math.PI)*-.7;const col=PK(['#ff6fae','#ffd166','#7cf0ff','#b388ff','#8ef0a8']);const l=w.glow(col,.7);l.position.set(x,y,z);scene.add(l);lamps.push({l,ph:R(0,6)});
    mesh(sph(.1),new T.MeshBasicMaterial({color:col}),x,y,z,scene,false);}}
  // puestos de feria con toldos a rayas
  const stripe=(a,b)=>w.canvasTex(128,128,(c,W,H)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?a:b;c.fillRect(i*W/8,0,W/8,H);}},[1,1]);
  const stall=(x,z,a,b,rot=0,top=2.2)=>{const g=grp(x,0,z);g.rotation.y=rot;mesh(rbox(2.4,1,1.2,.08),M('#8a5a3c'),0,.5,0,g);mesh(rbox(2.5,.1,1.3,.04),M('#c98a5e'),0,1.02,0,g);
    [[-1.1,-.5],[1.1,-.5],[-1.1,.5],[1.1,.5]].forEach(([px,pz])=>mesh(new T.CylinderGeometry(.05,.05,top,8),M('#e8dcc0'),px,top/2,pz,g));
    const aw=mesh(new T.BoxGeometry(2.7,.12,1.6),new T.MeshStandardMaterial({map:stripe(a,b),roughness:.8}),0,top,0,g);aw.castShadow=true;
    for(let i=0;i<9;i++){const t=mesh(new T.ConeGeometry(.15,.25,3),M(i%2?a:b),-1.2+i*.3,top-.15,.8,g,false);t.rotation.x=Math.PI;}return g;};
  stall(-6.5,-2,'#ff6fae','#fff3f8',0);stall(6.5,-2,'#7cf0ff','#f2fbff',0);stall(-6.5,4,'#ffd166','#fffaf0',0);
  solid(-6.5,-2,2.4,1.2,1);solid(6.5,-2,2.4,1.2,1);solid(-6.5,4,2.4,1.2,1);
  // escenario central con fuente
  const fount=grp(0,0,-1);mesh(new T.CylinderGeometry(1.4,1.6,.6,32),M('#b8aee0'),0,.3,0,fount);const water=mesh(new T.CylinderGeometry(1.25,1.25,.08,32),new T.MeshPhysicalMaterial({color:'#7cd8ff',roughness:.05,transmission:.3,clearcoat:1}),0,.6,0,fount,false);
  mesh(new T.CylinderGeometry(.18,.25,1.4,12),M('#d9d0f5'),0,1,0,fount);solid(0,-1,2.8,2.8,.6);
  // ===== Latido 1: en el toldo alto, subiendo por cajas de feria =====
  const crate=(x,z,h,col='#c98a5e')=>{mesh(rbox(1,h,1,.06),M(col),x,h/2,z);solid(x,z,1,1,h);};
  crate(-3.2,-6.8,1);crate(-4.3,-6.8,2,'#b47a4e');
  const tall=stall(-6,-7.2,'#b388ff','#f6f0ff',0,3.05);solid(-6,-7.2,2.7,1.6,3.1,{});
  // ===== Latido 4: torre del reloj con plataformas =====
  const tower=grp(6.8,0,-7.4);mesh(rbox(2,5.2,2,.1),M('#a99cd8'),0,2.6,0,tower);mesh(new T.ConeGeometry(1.6,1.4,4),M('#6a4fb0'),0,5.9,0,tower).rotation.y=Math.PI/4;
  const clock=mesh(new T.CylinderGeometry(.7,.7,.08,32),M('#fff6e0'),0,3.9,1.02,tower);clock.rotation.x=Math.PI/2;const hand=mesh(rbox(.06,.55,.04,.02),M('#2b1d52'),0,4.05,1.08,tower);hand.geometry.translate(0,.25,0);
  solid(6.8,-7.4,2,2,5.2);
  const plats=[[4.2,-4.6,1.1],[3.6,-6.4,2.2],[4.9,-8.2,3.3],[5.6,-9.4,4.4]];plats.forEach(([x,z,h])=>{const p=mesh(rbox(1.1,.25,1.1,.08),M('#ffd166',{roughness:.5}),x,h,z);solid(x,z,1.1,1.1,h+.13);mesh(new T.CylinderGeometry(.06,.06,h,6),M('#e8dcc0'),x,h/2,z,scene,false);});
  // borde de la torre accesible desde la última plataforma
  // personajes
  const keeper=w.makeCritter({col:'#8f8aa6',belly:'#ecebf3',ears:'round',snout:true,snoutCol:'#ffffff',nose:'#2b2540',hat:'top',hatCol:'#6a4fb0',glasses:true});
  keeper.position.set(2.6,0,5.4);scene.add(keeper);const kband=mesh(rbox(.62,.13,.1,.05),M('#2b2540'),0,0,0,scene,false);
  const tent=grp(-2.8,0,5.6);mesh(new T.ConeGeometry(1.3,2.2,6),new T.MeshStandardMaterial({map:stripe('#b388ff','#ffd166'),roughness:.8}),0,1.1,0,tent);solid(-2.8,5.6,1.8,1.8,2.2);
  // faroles mágicos (Latido 3)
  const LCOL=[['rojo','#ff4d6d'],['amarillo','#ffd23f'],['verde','#3ee0a6'],['azul','#4fb6ff']];
  const LPOS=[[-8.4,8.4],[8.4,8.4],[8.4,1.5],[-8.4,1.5]];const ORDER=[1,2,0,3];// sol, hoja, corazón, cielo
  const lanterns=LPOS.map(([x,z],i)=>{const g=grp(x,0,z);mesh(new T.CylinderGeometry(.08,.1,2,10),M('#3a2a5a'),0,1,0,g);const cage=mesh(rbox(.42,.55,.42,.08),M(LCOL[i][1],{roughness:.4,emissive:LCOL[i][1],emissiveIntensity:.05}),0,2.25,0,g);
    const gl=w.glow(LCOL[i][1],.01);gl.position.set(0,2.25,0);g.add(gl);solid(x,z,.4,.4,2);return{g,cage,gl,x,z,i,on:false};});
  let lanternStep=0;
  // niños enmascarados (Latido 2)
  const kidSpecs=[{kind:'bunny',col:'#ffffff',belly:'#ffe8f0',ears:'long',snout:true,snoutCol:'#fff3f6',nose:'#ff8fa6'},{col:'#ffb36b',belly:'#fff1e0',ears:'pointy',snout:true,snoutCol:'#fff1e0',nose:'#5a3a2a'},{col:'#b8b8c8',belly:'#f4f4fa',ears:'pointy',snout:true,snoutCol:'#ffffff',nose:'#ff8fa6'}];
  const kids=kidSpecs.map((sp,i)=>{const g=w.makeCritter(sp);g.scale.setScalar(.72);const m=makeHeartMask(w,.32,['#7cf0ff','#ffd166','#8ef0a8'][i]);m.position.set(0,1.02,.3);g.add(m);
    const p=[[-4,1],[4.5,3],[-1,-5]][i];g.position.set(p[0],0,p[1]);scene.add(g);return{g,m,x:p[0],z:p[1],a:R(0,TT),found:false,ph:R(0,6)};});
  let kidsFound=0;
  // latidos de cristal
  const latidos=[];const heartGeo=(()=>{const s=new T.Shape();s.moveTo(0,-.25);s.bezierCurveTo(-.1,-.15,-.32,-.05,-.3,.11);s.bezierCurveTo(-.27,.27,-.07,.29,0,.15);s.bezierCurveTo(.07,.29,.27,.27,.3,.11);s.bezierCurveTo(.32,-.05,.1,-.15,0,-.25);const g=new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:true,bevelThickness:.04,bevelSize:.03,bevelSegments:3});g.center();return g;})();
  const spawnLatido=(x,y,z,tag)=>{const g=grp(x,y,z);const m=new T.Mesh(heartGeo,new T.MeshPhysicalMaterial({color:'#ff6fae',emissive:'#ff2f7d',emissiveIntensity:.6,roughness:.1,clearcoat:1,transmission:.2}));m.castShadow=true;g.add(m);const gl=w.glow('#ff8fbf',1.3);g.add(gl);latidos.push({g,x,y,z,tag,got:false});};
  spawnLatido(-6,3.75,-7.2,'roof');spawnLatido(6.8,5.95,-7.4,'tower');
  let got=0,phase='hunt',hintN=0;
  // la máscara jefa
  const mask=makeHeartMask(w,1.15);mask.position.set(0,7,-1);mask.visible=false;scene.add(mask);
  const ring=mesh(new T.RingGeometry(.7,1.05,40),new T.MeshBasicMaterial({color:'#ff2f7d',transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}),0,.03,0,scene,false);ring.rotation.x=-Math.PI/2;
  const B={mode:'off',t:0,hits:0,tx:0,tz:0,ang:0,stuck:0};
  // acciones
  acts.push({label:'Hablar con el Mascarero',x:()=>keeper.position.x,z:()=>keeper.position.z,r:1.7,act(){
    if(phase==='boss'){G.dialog([{who:'Mascarero',t:'¡Cuando se clave en el suelo, atrápala! Y no te quedes donde brilla el círculo rojo.'}],{mood:'shock'});return;}
    if(phase==='done'){G.dialog([{who:'Mascarero',t:'Gracias a ti el carnaval sigue. Y la máscara… ya duerme tranquila en tu solapa.'}],{mood:'cheer'});return;}
    const L=[[{who:'Mascarero',t:`Llevas ${got} de 4 latidos. Uno brilla sobre el toldo morado: sube por las cajas.`},'Saltar sobre cajas de feria. Lo que más le gusta a mi seguro médico.'],
      [{who:'Mascarero',t:'Otro está en lo alto de la torre del reloj. Las plataformas doradas suben en espiral.'},'Consejo de guía: mira hacia abajo antes de saltar. Los héroes que no lo hacen terminan en las leyendas… como advertencia.'],
      [{who:'Mascarero',t:'Los niños se pusieron máscaras y juegan a las escondidas. Atrápalos a los tres y te darán algo.'},'Son rápidos, pero se esconden siempre detrás de algo. Igual que todo tesoro de este reino.'],
      [{who:'Mascarero',t:'Y los faroles mágicos: enciéndelos en el orden de la canción del carnaval.'},{who:'Mascarero',t:'«Primero sale el sol, luego brota la hoja, después late el corazón y al final duerme el cielo».'},'Sol, hoja, corazón, cielo. Si se te olvida, no te preocupes: los faroles te lo recordarán apagándose todos juntos.']];
    G.dialog(L[hintN++%L.length],{mood:'cheer'});}});
  lanterns.forEach(L=>acts.push({label:`Encender farol ${LCOL[L.i][0]}`,x:()=>L.x,z:()=>L.z+(L.z>0?-.9:.9),r:1.5,get off(){return L.on||phase!=='hunt'||lanternStep>=4;},act(){
    if(ORDER[lanternStep]===L.i){L.on=true;lanternStep++;L.cage.material.emissiveIntensity=1.2;L.gl.scale.setScalar(1.6);G.tone(523+lanternStep*120,.2,'triangle',.08);say('lantern_ok',{n:lanternStep});
      if(lanternStep>=4){spawnLatido(0,1.0,1.1,'lanterns');say('lanterns_done');w.burst(new T.Vector3(0,1.6,-1),'#ffd166',24);}}
    else{lanterns.forEach(o=>{o.on=false;o.cage.material.emissiveIntensity=.05;o.gl.scale.setScalar(.01);});lanternStep=0;G.sfx.bad();say('lantern_bad',{c:LCOL[L.i][0]});}}}));
  acts.push({label:'¡Atrapar la máscara!',x:()=>mask.position.x,z:()=>mask.position.z,r:1.9,get off(){return !(phase==='boss'&&B.mode==='stuck');},act(){
    B.hits++;G.tone(880,.15,'square',.08);G.tone(1320,.2,'triangle',.07,.08);w.burst(mask.position.clone(),'#ff6fae',26);try{navigator.vibrate&&navigator.vibrate([20,30,20]);}catch(e){}
    if(B.hits>=3){B.mode='calm';B.t=0;phase='calm';say('mask_calm');}else{B.mode='up';B.t=0;say('mask_hit',{n:B.hits});}}});
  function startBoss(){phase='boss';mask.visible=true;B.mode='intro';B.t=0;w.setObj('Atrapa la máscara (0/3)');
    G.dialog([{who:'Mascarero',t:'¡Los cuatro latidos! Mira… la máscara los siente. ¡Ahí viene!'},'Un corazón con plumas, filigrana dorada y ganas de pelear. Ningún mapa del reino mencionaba esto.',
      {who:'Mascarero',t:'Va a lanzarse en picada donde estés. Muévete cuando veas el círculo rojo, y cuando se clave en el suelo… ¡atrápala!'}],{mood:'shock'});}
  return{title:'El carnaval de la máscara errante',blurb:'Una máscara encantada con forma de corazón se escapó del taller y embrujó el carnaval. Recupera sus cuatro latidos de cristal y atrápala antes de que caiga la noche.',
    time:opts.time||480,camDist:1.12,
    start(){G.dialog([{who:'Mascarero',t:'¡Pokiesota! Qué susto. Mi máscara más preciosa, la del corazón errante, despertó y salió volando del taller.'},
      {who:'Mascarero',t:'Al escapar se le cayeron sus cuatro latidos de cristal. Sin ellos está furiosa, y si cae la noche se llevará la alegría del carnaval.'},
      {who:'Mascarero',t:'Junta los cuatro latidos y tráela de vuelta. Pregúntame si no sabes dónde buscar.'},'Cuatro latidos perdidos, una máscara furiosa y un carnaval en peligro. Una mañana normal para una heroína, supongo.'],{mood:'shock'});w.setObj('Encuentra los 4 latidos (0/4)');},
    status:()=>phase==='hunt'?`Latidos ${got}/4`:phase==='boss'?`Máscara ${B.hits}/3`:'Máscara calmada',
    timeout:()=>phase==='hunt'?`Tenías ${got} de 4 latidos. Pista: habla con el Mascarero, él sabe dónde está cada uno.`:`La máscara ganó esta vez (${B.hits}/3). Muévete apenas veas el círculo rojo y atrápala cuando se clave.`,
    update(dt,t,live){
      w.animCritter(keeper,t);keeper.lookAt(HS.x,0,HS.z);const hp=new T.Vector3();(keeper.userData.hd||keeper).getWorldPosition(hp);kband.position.set(hp.x,hp.y+.38,hp.z);kband.lookAt(HS.x,hp.y+.38,HS.z);
      lamps.forEach(l=>{l.ph+=dt;l.l.material.opacity=.6+Math.sin(l.ph*3)*.3;});hand.rotation.z=-t*.2;water.rotation.y=t*.3;
      latidos.forEach(L=>{if(L.got)return;L.g.rotation.y=t*2;L.g.position.y=L.y+Math.sin(t*3+L.x)*.1;
        if(live&&near(HS.x,HS.z,L.x,L.z)<.9&&Math.abs((HS.y||0)+.6-L.y)<1.1){L.got=true;L.g.visible=false;got++;w.burst(new T.Vector3(L.x,L.y,L.z),'#ff6fae',22);G.tone(660+got*110,.2,'triangle',.09);say('latido',{n:got,tag:L.tag});
          w.setObj(`Encuentra los 4 latidos (${got}/4)`);if(got>=4)setTimeout(startBoss,900);}});
      // niños que se esconden
      kids.forEach((k,i)=>{k.ph+=dt;if(k.found){w.animCritter(k.g,t);k.g.lookAt(HS.x,0,HS.z);return;}
        if(live&&phase==='hunt'){const d=near(k.x,k.z,HS.x,HS.z);let vx=Math.cos(k.a),vz=Math.sin(k.a),sp=.8;k.a+=Math.sin(k.ph*.8+i)*dt;
          if(d<3.2){vx=(k.x-HS.x)/d;vz=(k.z-HS.z)/d;sp=2.3;}
          let nx=k.x+vx*sp*dt,nz=k.z+vz*sp*dt;const hitWall=nx<-9.2||nx>9.2||nz<-9.2||nz>9.2||w.solids.some(s=>{const b=w.box(s);return nx>b.minx-.35&&nx<b.maxx+.35&&nz>b.minz-.35&&nz<b.maxz+.35;});
          if(hitWall){k.a+=Math.PI*.6+R(-.4,.4);}else{k.x=nx;k.z=nz;}
          if(d<.95){k.found=true;kidsFound++;k.m.visible=false;w.burst(new T.Vector3(k.x,1,k.z),'#8ef0a8',16);G.tone(784,.15,'triangle',.08);say('kid',{n:kidsFound});
            if(kidsFound>=3){spawnLatido(-2.8,1.0,7.1,'kids');say('kids_done');}}}
        k.g.position.set(k.x,0,k.z);k.g.rotation.y=Math.atan2(Math.cos(k.a),Math.sin(k.a));w.animCritter(k.g,t);k.m.rotation.z=Math.sin(t*6+i)*.1;});
      // la máscara
      if(mask.visible){const ud=mask.userData;ud.ribbons.forEach((r,i)=>r.rotation.z=Math.sin(t*5+i)*.25);ud.gem.rotation.y=t*3;
        ud.eyes.forEach(e=>{e.pup.position.x=e.q*.27+Math.sin(t*2)*.03;e.iris.material.color.setHSL(.75+Math.sin(t*3)*.05,.9,.7);});
        B.t+=dt;
        if(B.mode==='intro'){mask.position.lerp(new T.Vector3(0,3.4,-1),dt*1.5);mask.rotation.y=Math.sin(t*2)*.4;if(B.t>3&&live){B.mode='circle';B.t=0;}}
        else if(B.mode==='circle'){B.ang+=dt*(1.1+B.hits*.35);const r=5;mask.position.lerp(new T.Vector3(Math.cos(B.ang)*r,3.6+Math.sin(t*3)*.3,Math.sin(B.ang)*r-1),dt*3);mask.lookAt(HS.x,1,HS.z);
          if(B.t>Math.max(1.4,2.6-B.hits*.5)&&live){B.mode='aim';B.t=0;B.tx=HS.x;B.tz=HS.z;ring.position.set(B.tx,.03,B.tz);say('mask_aim');}}
        else if(B.mode==='aim'){const k=Math.min(1,B.t/1.05);ring.material.opacity=.35+Math.sin(t*20)*.25;ring.scale.setScalar(1.3-k*.3);mask.position.lerp(new T.Vector3(B.tx,4.2,B.tz),dt*4);mask.rotation.z=Math.sin(t*30)*.08;
          if(B.t>1.05-B.hits*.12+EZ*.4){B.mode='dive';B.t=0;}}
        else if(B.mode==='dive'){mask.position.lerp(new T.Vector3(B.tx,.55,B.tz),Math.min(1,dt*14));
          if(mask.position.y<.75){B.mode='stuck';B.t=0;ring.material.opacity=0;w.burst(new T.Vector3(B.tx,.3,B.tz),'#b388ff',18);G.tone(110,.3,'sawtooth',.09);try{navigator.vibrate&&navigator.vibrate(30);}catch(e){}
            if(near(HS.x,HS.z,B.tx,B.tz)<1.15&&HS.stun<=0){HS.stun=1.1;const a=Math.atan2(HS.z-B.tz,HS.x-B.tx);HS.kb={x:Math.cos(a)*8,z:Math.sin(a)*8};w.addTime(-10);G.sfx.bad();say('dive_hit');}else say('mask_stuck');}}
        else if(B.mode==='stuck'){mask.rotation.z=Math.sin(t*25)*.12*(1-B.t/2.4);mask.position.y=.55+Math.abs(Math.sin(t*12))*.04;if(B.t>Math.max(1.6,2.4-B.hits*.3)+EZ){B.mode='circle';B.t=0;say('mask_escape');}}
        else if(B.mode==='up'){mask.position.lerp(new T.Vector3(mask.position.x,4,mask.position.z),dt*4);mask.rotation.y+=dt*12;if(B.t>1){B.mode='circle';B.t=0;w.setObj(`Atrapa la máscara (${B.hits}/3)`);}}
        else if(B.mode==='calm'){mask.rotation.set(0,mask.rotation.y+dt*(6-B.t*2),0);const s=Math.max(.18,1.15-B.t*.45);mask.scale.setScalar(s);mask.position.lerp(new T.Vector3(HS.x,1.5,HS.z),dt*2);
          if(B.t>2.4&&phase==='calm'){phase='done';mask.visible=false;w.setObj('¡Carnaval salvado!');
            const pin=makeHeartMask(w,.12);pin.position.set(.16,.15,.3);(w.hero.userData.body||w.hero).add(pin);pin.position.set(.14,.62,.32);
            w.celebrate([{who:'Mascarero',t:'¡La calmaste! Mírala: volvió a ser pequeñita y ya no muerde.'},{who:'Mascarero',t:'Quédatela, Pokiesota. Como pin te va a cuidar el corazón… y a dar suerte en cada carnaval.'},'El carnaval se salvó y la máscara ahora es un pin. Los bardos ya están escribiendo la canción. La parte del círculo rojo la van a omitir.']);}}}
    },
    _dbg:{latidos,kids,lanterns,B,mask,get got(){return got;},get phase(){return phase;},ORDER}};}
G.games.adv2=cx=>G.mount3D(cx,levelMask);
G.makeHeartMask=makeHeartMask;
})();
