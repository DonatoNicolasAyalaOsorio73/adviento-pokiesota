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
  const sun=w.light({sky:'#ffb38a',gnd:'#3a2a6a',sun:'#ffd2a6',si:1.6,hi:1.05,ext:13,pos:[7,11,6]});scene.add(sun.target);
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
  const K=(opts.time||480)/480,BUD={1:330,2:170,3:170,4:200};
  const setTime=n=>w.addTime(n-w.time());
  let CP=1;try{CP=Math.max(1,Math.min(4,+localStorage.getItem('adv2cp')||1));}catch(e){}
  const saveCP=n=>{CP=n;try{localStorage.setItem('adv2cp',String(n));}catch(e){}};
  const ZONES={1:{x:0,b:[-10,10,-10,10],bg:'#2b1d52',hero:[0,7]},2:{x:60,b:[56,64,-15,15],bg:'#171433',hero:[60,13.6]},3:{x:120,b:[113.5,126.5,-6,6],bg:'#3a2430',hero:[120,4.6]},4:{x:180,b:[172,188,-8,8],bg:'#120e33',hero:[180,5.5]}};
  const CHNAME={1:'Capítulo 1 · La plaza del carnaval',2:'Capítulo 2 · El callejón de los espejos',3:'Capítulo 3 · El taller del Mascarero',4:'Capítulo 4 · La azotea del campanario'};
  function card(n){try{const c=document.createElement('div');c.className='ch-card';c.innerHTML=`<small>${CHNAME[n].split(' · ')[0]}</small><b>${CHNAME[n].split(' · ')[1]}</b>`;document.body.appendChild(c);setTimeout(()=>c.classList.add('out'),2300);setTimeout(()=>c.remove(),3000);}catch(e){}}
  function goZone(n,quiet){const Z=ZONES[n];w.bounds=Z.b.slice();HS.x=Z.hero[0];HS.z=Z.hero[1];HS.y=0;HS.vy=0;HS.stun=0;HS.kb=null;
    scene.background=new T.Color(Z.bg);scene.fog.color.set(Z.bg);sun.position.set(Z.x+7,11,6);sun.target.position.set(Z.x,0,0);
    setTime(Math.round(BUD[n]*K+EZ*40));if(n>1)saveCP(n);card(n);G.tone(392,.25,'triangle',.07);G.tone(523,.3,'triangle',.07,.18);G.tone(784,.4,'triangle',.06,.36);
    if(!quiet)say('chapter',{n});}
  // ===================== CAPÍTULO 2 · CALLEJÓN DE LOS ESPEJOS =====================
  const X2=60;
  const cobble=w.canvasTex(256,512,(c,W,H)=>{c.fillStyle='#4a4270';c.fillRect(0,0,W,H);for(let y=0;y<H;y+=26)for(let x=0;x<W;x+=30){const o=(y/26)%2?15:0;c.fillStyle=`hsl(${245+Math.random()*25},${14+Math.random()*10}%,${30+Math.random()*12}%)`;c.beginPath();c.roundRect?c.roundRect(x+o+2,y+2,26,22,6):c.rect(x+o+2,y+2,26,22);c.fill();}},[2,6]);
  {const f2=mesh(new T.PlaneGeometry(8.4,31),new T.MeshStandardMaterial({map:cobble,roughness:.9}),X2,0,0,scene,false);f2.rotation.x=-Math.PI/2;f2.receiveShadow=true;}
  const mirrorMat=new T.MeshPhysicalMaterial({color:'#cfe7ff',metalness:.9,roughness:.08,clearcoat:1});
  [-1,1].forEach(q=>{const wx=X2+q*4.6;mesh(rbox(1.2,4.2,31,.1),M('#3b3160'),wx,2.1,0);
    for(let z=-13;z<=13;z+=3.25){const fr=grp(X2+q*3.98,0,z);mesh(rbox(.12,2.3,1.5,.06),M('#ffd166',{metalness:.7,roughness:.25}),0,1.6,0,fr);const mm=mesh(new T.PlaneGeometry(1.25,2),mirrorMat,-q*.07,1.6,0,fr,false);mm.rotation.y=-q*Math.PI/2;
      const lg=w.glow(PK(['#b388ff','#7cf0ff','#ff6fae']),.9);lg.position.set(-q*.25,3.1,0);fr.add(lg);}});
  // cajas para esconderse
  const C2=[[57.4,11.0],[62.4,8.0],[58.6,6.0],[61.8,2.6],[57.6,1.0],[62.2,-3.4],[58.8,-4.0],[61.0,-8.6],[57.4,-7.4]];
  C2.forEach(([x,z],i)=>{mesh(rbox(1.2,1.35,1.2,.08),M(i%2?'#8a5a3c':'#b47a4e'),x,.675,z);mesh(rbox(1.25,.12,1.25,.04),M('#6a4428'),x,1.1,z,scene,false);solid(x,z,1.2,1.2,1.35);});
  // reja final
  const gate=grp(X2,0,-12.6);for(let i=-3;i<=3;i++)mesh(new T.CylinderGeometry(.07,.07,3.2,8),M('#ffd166',{metalness:.7,roughness:.3}),i*1.1,1.6,0,gate);mesh(rbox(8,.25,.25,.08),M('#c99a2e',{metalness:.7}),0,3.1,0,gate);
  {const lock=makeHeartMask(w,.38,'#ffd166');lock.position.set(0,1.7,.1);gate.add(lock);}
  const gateS=solid(X2,-12.6,8,.5,3.2);let gateOpen=false;
  // centinelas enmascarados
  const sentSpecs=[[9.6,1.7,56.9,63.1],[4.4,2.0,56.9,63.1],[-0.6,2.3,56.9,63.1],[-5.6,2.6,56.9,63.1],[-10.6,1.6,56.9,63.1]];
  const sents=sentSpecs.map(([z,sp,a,b],i)=>{const g=w.makeCritter({col:'#4b3a7a',belly:'#8a7ab8',ears:'pointy',snout:true,snoutCol:'#6a5a9a',nose:'#1a1030',hat:'top',hatCol:'#1a1030'});g.scale.setScalar(1.05);
    const m=makeHeartMask(w,.44,'#2a1a4a');m.position.set(0,1.12,.33);g.add(m);scene.add(g);
    const cone=grp(0,0,0);const HALF=.52,RAD=3.7;const sec=mesh(new T.CircleGeometry(RAD,28,-Math.PI/2-HALF,HALF*2),new T.MeshBasicMaterial({color:'#ffe066',transparent:true,opacity:.22,depthWrite:false}),0,.04,0,cone,false);sec.rotation.x=-Math.PI/2;
    const x=i%2?b:a;return{g,m,cone,sec,z,sp:sp*(EZ?.8:1),a,b,x,dir:i%2?-1:1,yaw:i%2?-Math.PI/2:Math.PI/2,wait:0,look:0,HALF,RAD,alert:0};});
  const CHK2=[13.6,7.0,2.0,-3.1,-8.1];// puntos de regreso
  const ribbons=[[57.0,7.6],[63.0,-1.8],[57.0,-9.6]].map(([x,z])=>{const g=grp(x,0,z);const r=mesh(new T.TorusKnotGeometry(.18,.06,60,8,2,3),M('#ffd166',{metalness:.75,roughness:.2,emissive:'#7a5a10',emissiveIntensity:.4}),0,.9,0,g);const gl=w.glow('#ffe08a',1.2);gl.position.y=.9;g.add(gl);return{g,r,x,z,got:false};});
  let ribbonsGot=0,lastSeen=0;
  const losBlocked=(x0,z0,x1,z1)=>{for(let k=1;k<12;k++){const f=k/12,x=x0+(x1-x0)*f,z=z0+(z1-z0)*f;for(const s of w.solids){if(s.top<1.2||s===gateS)continue;const b=w.box(s);if(x>b.minx&&x<b.maxx&&z>b.minz&&z<b.maxz)return true;}}return false;};
  // ===================== CAPÍTULO 3 · TALLER DEL MASCARERO =====================
  const X3=120;
  const wood=w.canvasTex(256,256,(c,W,H)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#8a5a3c':'#9a6a48';c.fillRect(0,i*H/8,W,H/8);c.fillStyle='#6a4428';c.fillRect(0,i*H/8,W,2);}},[4,4]);
  {const f3=mesh(new T.PlaneGeometry(13.4,12.4),new T.MeshStandardMaterial({map:wood,roughness:.8}),X3,0,0,scene,false);f3.rotation.x=-Math.PI/2;f3.receiveShadow=true;}
  mesh(rbox(13.6,4,.6,.1),M('#5a3a4a'),X3,2,-6.3);[-1,1].forEach(q=>mesh(rbox(.6,4,12.6,.1),M('#5a3a4a'),X3+q*6.8,2,0));
  // estantes con máscaras colgadas
  for(let i=0;i<9;i++){const mx=X3-5.2+i*1.3;const mm=makeHeartMask(w,.32,PK(['#ff6fae','#7cf0ff','#ffd166','#8ef0a8','#b388ff','#ff9a45']));mm.position.set(mx,2.3+(i%2)*.7,-5.9);scene.add(mm);}
  mesh(rbox(12,.12,.5,.04),M('#c98a5e'),X3,1.85,-5.8,scene,false);mesh(rbox(12,.12,.5,.04),M('#c98a5e'),X3,2.55,-5.8,scene,false);
  // mesa de trabajo y lámparas
  mesh(rbox(2.6,.9,1.2,.08),M('#7a4a30'),X3+4.6,.45,3.6);solid(X3+4.6,3.6,2.6,1.2,.9);
  [[X3-4,-2],[X3+4,-2],[X3,4]].forEach(([x,z])=>{const l=w.glow('#ffcf8a',3.2);l.position.set(x,3.4,z);scene.add(l);});
  const PC=[X3,-.6],SLOTS=[...Array(6)].map((_,i)=>{const a=i/6*TT-Math.PI/2;return[PC[0]+Math.cos(a)*3.1,PC[1]+Math.sin(a)*2.6];});
  SLOTS.forEach(([x,z])=>{mesh(new T.CylinderGeometry(.42,.5,.7,20),M('#c8b8e8'),x,.35,z);mesh(new T.CylinderGeometry(.47,.47,.08,20),M('#ffd166',{metalness:.6}),x,.72,z,scene,false);solid(x,z,.8,.8,.7);});
  const hatMat=PK?null:null;
  const hats=SLOTS.map((p,i)=>{const g=grp(p[0],.76,p[1]);const c=mesh(new T.ConeGeometry(.55,1.3,24),M('#8a5cd6',{roughness:.45}),0,.65,0,g);mesh(new T.TorusGeometry(.5,.07,8,24),M('#fff6e0'),0,.08,0,g).rotation.x=Math.PI/2;mesh(sph(.12),M('#fff6e0'),0,1.33,0,g);
    return{g,slot:i};});
  const smallMask=makeHeartMask(w,.36);smallMask.visible=false;scene.add(smallMask);
  const SH={round:0,stage:'idle',t:0,under:0,swaps:[],cur:null,picks:0};
  const ROUNDS=[{n:8,d:.4},{n:12,d:.3},{n:16,d:.22}];
  function shellRound(){const R0=ROUNDS[SH.round];SH.stage='show';SH.t=0;SH.under=hats[Math.floor(R(0,6))%6];SH.swaps=[];
    for(let k=0;k<R0.n;k++){let a=Math.floor(R(0,6))%6,b=Math.floor(R(0,5))%6;if(b>=a)b++;SH.swaps.push([a,b]);}
    hats.forEach(hh=>{hh.g.position.set(SLOTS[hh.slot][0],.76,SLOTS[hh.slot][1]);});
    const s=SLOTS[SH.under.slot];smallMask.visible=true;smallMask.scale.setScalar(.36);smallMask.position.set(s[0],3.2,s[1]);
    SH.under.g.position.y=2.4;say('shuffle_start',{n:SH.round+1});w.setObj(`Sigue a la máscara (ronda ${SH.round+1}/3)`);}
  // ===================== CAPÍTULO 4 · AZOTEA DEL CAMPANARIO =====================
  const X4=180;
  const tiles=w.canvasTex(256,256,(c,W,H)=>{c.fillStyle='#5a3a6a';c.fillRect(0,0,W,H);for(let y=0;y<H;y+=32)for(let x=0;x<W;x+=32){c.fillStyle=`hsl(${280+Math.random()*20},28%,${30+Math.random()*10}%)`;c.beginPath();c.arc(x+16+((y/32)%2?16:0),y+20,15,Math.PI,0);c.fill();}},[6,6]);
  {const f4=mesh(new T.PlaneGeometry(16.4,16.4),new T.MeshStandardMaterial({map:tiles,roughness:.85}),X4,0,0,scene,false);f4.rotation.x=-Math.PI/2;f4.receiveShadow=true;}
  mesh(rbox(16.8,.6,16.8,.12),M('#3a2550'),X4,-.31,0,scene,false);
  for(let i=0;i<32;i++){const a=i/32*TT;const px=X4+Math.cos(a)*7.9,pz=Math.sin(a)*7.9;if(Math.abs(Math.cos(a))>.72||Math.abs(Math.sin(a))>.72){const qx=X4+Math.sign(Math.cos(a))*Math.min(7.9,Math.abs(Math.cos(a))*11),qz=Math.sign(Math.sin(a))*Math.min(7.9,Math.abs(Math.sin(a))*11);mesh(new T.CylinderGeometry(.08,.08,1,8),M('#ffd166',{metalness:.6}),qx,.5,qz,scene,false);}}
  {const bell=grp(X4,0,-7.4);mesh(rbox(3,5.5,.8,.1),M('#6a4fb0'),0,2.75,0,bell);solid(X4,-7.4,3,.8,5.5);const b2=mesh(new T.CylinderGeometry(.35,.75,1,24,1,true),M('#ffd166',{metalness:.85,roughness:.2,side:T.DoubleSide}),0,3.9,.5,bell);}
  const moon=w.glow('#fff1c4',7);moon.position.set(X4+6,9,-16);scene.add(moon);
  for(let i=0;i<60;i++){const st=w.glow('#ffffff',R(.12,.3));st.position.set(X4+R(-22,22),R(6,14),R(-24,-12));scene.add(st);}
  const minis=[],waves=[];const HITS=5;
  // la máscara jefa
  const mask=makeHeartMask(w,1.15);mask.position.set(0,7,-1);mask.visible=false;scene.add(mask);
  const ring=mesh(new T.RingGeometry(.7,1.05,40),new T.MeshBasicMaterial({color:'#ff2f7d',transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}),0,.03,0,scene,false);ring.rotation.x=-Math.PI/2;
  const B={mode:'off',t:0,hits:0,tx:0,tz:0,ang:0,stuck:0};
  const PH=()=>B.hits<2?1:B.hits<4?2:3;
  // acciones
  acts.push({label:'Hablar con el Mascarero',x:()=>keeper.position.x,z:()=>keeper.position.z,r:1.7,get off(){return phase!=='hunt';},act(){
    const L=[[{who:'Mascarero',t:`Llevas ${got} de 4 latidos. Uno brilla sobre el toldo morado: sube por las cajas.`},'Las cajas de feria aguantan más de lo que parecen. Igual, salta con cuidado.'],
      [{who:'Mascarero',t:'Otro está en lo alto de la torre del reloj. Las plataformas doradas suben en espiral.'},'Consejo de guía: mira hacia abajo antes de saltar. Los héroes que no lo hacen terminan en las leyendas… como advertencia.'],
      [{who:'Mascarero',t:'Los niños se pusieron máscaras y juegan a las escondidas. Atrápalos a los tres y te darán algo.'},'Son rápidos, pero se esconden siempre detrás de algo. Igual que todo tesoro de este reino.'],
      [{who:'Mascarero',t:'Y los faroles mágicos: enciéndelos en el orden de la canción del carnaval.'},{who:'Mascarero',t:'«Primero sale el sol, luego brota la hoja, después late el corazón y al final duerme el cielo».'},'Sol, hoja, corazón, cielo. Si se te olvida, los faroles te lo recordarán apagándose todos juntos.']];
    G.dialog(L[hintN++%L.length],{mood:'cheer'});}});
  lanterns.forEach(L=>acts.push({label:`Encender farol ${LCOL[L.i][0]}`,x:()=>L.x,z:()=>L.z+(L.z>0?-.9:.9),r:1.5,get off(){return L.on||phase!=='hunt'||lanternStep>=4;},act(){
    if(ORDER[lanternStep]===L.i){L.on=true;lanternStep++;L.cage.material.emissiveIntensity=1.2;L.gl.scale.setScalar(1.6);G.tone(523+lanternStep*120,.2,'triangle',.08);say('lantern_ok',{n:lanternStep});
      if(lanternStep>=4){spawnLatido(0,1.0,1.1,'lanterns');say('lanterns_done');w.burst(new T.Vector3(0,1.6,-1),'#ffd166',24);}}
    else{lanterns.forEach(o=>{o.on=false;o.cage.material.emissiveIntensity=.05;o.gl.scale.setScalar(.01);});lanternStep=0;G.sfx.bad();say('lantern_bad',{c:LCOL[L.i][0]});}}}));
  hats.forEach(hh=>acts.push({label:'Levantar el sombrero',x:()=>hh.g.position.x,z:()=>hh.g.position.z+.75,r:1.15,get off(){return !(phase==='shell'&&SH.stage==='pick');},act(){
    SH.stage='reveal';SH.t=0;SH.cur=hh;const ok=hh===SH.under;
    if(ok){smallMask.visible=true;smallMask.position.set(hh.g.position.x,1.1,hh.g.position.z);G.tone(880,.15,'triangle',.08);G.tone(1175,.2,'triangle',.07,.1);w.burst(new T.Vector3(hh.g.position.x,1.4,hh.g.position.z),'#ffd166',20);SH.round++;say('shell_ok',{n:SH.round});}
    else{w.burst(new T.Vector3(hh.g.position.x,1.4,hh.g.position.z),'#b388ff',14);G.sfx.bad();w.addTime(-12);say('shell_bad');}
    SH.ok=ok;}}));
  acts.push({label:'¡Atrapar la máscara!',x:()=>mask.position.x,z:()=>mask.position.z,r:1.9,get off(){return !(phase==='boss'&&B.mode==='stuck');},act(){
    B.hits++;G.tone(880,.15,'square',.08);G.tone(1320,.2,'triangle',.07,.08);w.burst(mask.position.clone(),'#ff6fae',26);try{navigator.vibrate&&navigator.vibrate([20,30,20]);}catch(e){}
    minis.forEach(m=>m.life=0);
    if(B.hits>=HITS){B.mode='calm';B.t=0;phase='calm';say('mask_calm');}else{B.mode='up';B.t=0;say('mask_hit',{n:B.hits});
      if(B.hits===2)setTimeout(()=>say('phase2'),1300);if(B.hits===4)setTimeout(()=>say('phase3'),1300);}}});
  // ---------- transiciones ----------
  function endPlaza(){phase='cut1';mask.visible=true;mask.position.set(0,9,-1);mask.scale.setScalar(1.15);B.mode='cut';B.t=0;
    setTimeout(()=>G.dialog([{who:'Mascarero',t:'¡Los cuatro latidos! Escucha… ¡ahí está!'},'La máscara se acerca a los latidos y… se los está tragando. Uno por uno. Eso no estaba en el plan.',
      {who:'Mascarero',t:'¡Huyó hacia el callejón de los espejos! Lo vigilan mis viejos centinelas de máscara oscura. Si te ven, te devuelven a la entrada.'},
      {who:'Mascarero',t:'Escóndete detrás de las cajas, junta las tres cintas doradas y la reja se abrirá.'},'Sigilo. Lo único que nunca enseñan en la escuela de héroes y lo que más se usa.'],{mood:'shock',done:()=>{mask.visible=false;goZone(2);phase='alley';w.setObj('Junta las 3 cintas doradas (0/3)');}}),1400);}
  function endAlley(){phase='cut2';G.dialog(['La reja se abrió. Al fondo está el taller del Mascarero, donde nació la máscara. Tiene sentido que haya vuelto aquí a esconderse.',
      {who:'Máscara',t:'¡Je! Este es mi taller. Aquí embrujé los sombreros de fiesta del Mascarero: todos iguales, todos míos. Me meto bajo uno y bailan para esconderme.'},
      {who:'Máscara',t:'Encuéntrame tres veces y te dejo pasar. Falla y me río. Yo gano de las dos formas.'},'Seis sombreros idénticos y un hechizo de prisa. No mires los demás: elige uno con la vista y no lo sueltes.'],
      {mood:'cheer',done:()=>{goZone(3);phase='shell';SH.round=0;setTimeout(shellRound,900);}});}
  function endShell(){phase='cut3';smallMask.visible=true;
    G.dialog([{who:'Máscara',t:'¡Tres veces! ¿Cómo…? ¡Mi hechizo de sombreros nunca falla! ¡Basta de juegos! ¡Al campanario, donde nadie me alcanza!'},'Se escapó por la claraboya del techo, y con los cuatro latidos que se tragó, creció. Toca subir al campanario.',
      'Arriba ya no hay escondites. Esquiva el círculo rojo y atrápala cuando se clave. Ahora tiene trucos nuevos; te los iré contando.'],
      {mood:'shock',done:()=>{smallMask.visible=false;goZone(4);startBoss();}});}
  function startBoss(){phase='boss';mask.visible=true;mask.scale.setScalar(1.15);mask.position.set(X4,7,-1);B.mode='intro';B.t=0;B.hits=0;w.setObj(`Atrapa la máscara (0/${HITS})`);}
  // ---------- inicio ----------
  return{title:'El carnaval de la máscara errante',blurb:'Una máscara encantada con forma de corazón se escapó del taller y embrujó el carnaval. Cuatro capítulos: la plaza, el callejón de los espejos, el taller y la azotea del campanario. Tu avance se guarda al empezar cada capítulo.',
    time:Math.round(BUD[CP]*K+EZ*40),camDist:1.12,
    start(){
      if(CP>1){latidos.forEach(L=>{L.got=true;L.g.visible=false;});got=4;kids.forEach(k=>{k.found=true;k.m.visible=false;});
        G.dialog([`Continúas donde te quedaste: ${CHNAME[CP]}. Los capítulos anteriores siguen superados.`],{mood:'cheer',done:()=>{
          goZone(CP,true);if(CP===2){phase='alley';w.setObj('Junta las 3 cintas doradas (0/3)');}else if(CP===3){phase='shell';SH.round=0;setTimeout(shellRound,900);}else startBoss();}});return;}
      card(1);
      G.dialog([{who:'Mascarero',t:'¡Pokiesota! Qué susto. Mi máscara más preciosa, la del corazón errante, despertó y salió volando del taller.'},
      {who:'Mascarero',t:'Al escapar se le cayeron sus cuatro latidos de cristal. Sin ellos está furiosa, y si cae la noche se llevará la alegría del carnaval.'},
      {who:'Mascarero',t:'Junta los cuatro latidos y tráela de vuelta. Pregúntame si no sabes dónde buscar.'},'Cuatro latidos perdidos, una máscara furiosa y un carnaval en peligro. Una mañana normal para una heroína, supongo.'],{mood:'shock'});w.setObj('Encuentra los 4 latidos (0/4)');},
    status:()=>phase==='hunt'?`Latidos ${got}/4`:phase==='alley'?`Cintas ${ribbonsGot}/3`:phase==='shell'?`Ronda ${Math.min(3,SH.round+1)}/3`:phase==='boss'?`Máscara ${B.hits}/${HITS}`:'…',
    timeout:()=>{const tail=CP>1?` Tu avance está guardado: vuelves a empezar en el ${CHNAME[CP].split(' · ')[0].toLowerCase()}.`:'';
      if(phase==='hunt'||phase==='cut1')return`Tenías ${got} de 4 latidos. Pista: el Mascarero sabe dónde está cada uno.`;
      if(phase==='alley'||phase==='cut2')return`Tenías ${ribbonsGot} de 3 cintas. Avanza de caja en caja cuando el centinela te dé la espalda.`+tail;
      if(phase==='shell'||phase==='cut3')return`Ibas en la ronda ${Math.min(3,SH.round+1)} de 3. Sigue un solo sombrero con la mirada y no lo sueltes.`+tail;
      return`La máscara ganó esta vez (${B.hits}/${HITS}). Sal del círculo rojo, huye de las mini máscaras y salta las ondas.`+tail;},
    update(dt,t,live){
      w.animCritter(keeper,t);keeper.lookAt(HS.x,0,HS.z);const hp=new T.Vector3();(keeper.userData.hd||keeper).getWorldPosition(hp);kband.position.set(hp.x,hp.y+.38,hp.z);kband.lookAt(HS.x,hp.y+.38,HS.z);
      lamps.forEach(l=>{l.ph+=dt;l.l.material.opacity=.6+Math.sin(l.ph*3)*.3;});hand.rotation.z=-t*.2;water.rotation.y=t*.3;
      latidos.forEach(L=>{if(L.got)return;L.g.rotation.y=t*2;L.g.position.y=L.y+Math.sin(t*3+L.x)*.1;
        if(live&&phase==='hunt'&&near(HS.x,HS.z,L.x,L.z)<.9&&Math.abs((HS.y||0)+.6-L.y)<1.1){L.got=true;L.g.visible=false;got++;w.burst(new T.Vector3(L.x,L.y,L.z),'#ff6fae',22);G.tone(660+got*110,.2,'triangle',.09);say('latido',{n:got,tag:L.tag});
          w.setObj(`Encuentra los 4 latidos (${got}/4)`);if(got>=4)endPlaza();}});
      kids.forEach((k,i)=>{k.ph+=dt;if(k.found){w.animCritter(k.g,t);k.g.lookAt(HS.x,0,HS.z);return;}
        if(live&&phase==='hunt'){const d=near(k.x,k.z,HS.x,HS.z);let vx=Math.cos(k.a),vz=Math.sin(k.a),sp=.8;k.a+=Math.sin(k.ph*.8+i)*dt;
          if(d<3.2){vx=(k.x-HS.x)/d;vz=(k.z-HS.z)/d;sp=2.3;}
          let nx=k.x+vx*sp*dt,nz=k.z+vz*sp*dt;const hitWall=nx<-9.2||nx>9.2||nz<-9.2||nz>9.2||w.solids.some(s=>{const b=w.box(s);return nx>b.minx-.35&&nx<b.maxx+.35&&nz>b.minz-.35&&nz<b.maxz+.35;});
          if(hitWall){k.a+=Math.PI*.6+R(-.4,.4);}else{k.x=nx;k.z=nz;}
          if(d<.95){k.found=true;kidsFound++;k.m.visible=false;w.burst(new T.Vector3(k.x,1,k.z),'#8ef0a8',16);G.tone(784,.15,'triangle',.08);say('kid',{n:kidsFound});
            if(kidsFound>=3){spawnLatido(-2.8,1.0,7.1,'kids');say('kids_done');}}}
        k.g.position.set(k.x,0,k.z);k.g.rotation.y=Math.atan2(Math.cos(k.a),Math.sin(k.a));w.animCritter(k.g,t);k.m.rotation.z=Math.sin(t*6+i)*.1;});
      // ----- capítulo 2 -----
      sents.forEach((s,i)=>{if(s.wait>0){s.wait-=dt;s.yaw+=(0-s.yaw)*Math.min(1,dt*3);if(s.wait<=0){s.dir*=-1;}}
        else{s.x+=s.dir*s.sp*dt*(live&&phase==='alley'?1:.4);if(s.x>s.b){s.x=s.b;s.wait=.9;}if(s.x<s.a){s.x=s.a;s.wait=.9;}const ty=s.dir>0?Math.PI/2:-Math.PI/2;s.yaw+=(ty-s.yaw)*Math.min(1,dt*8);}
        s.g.position.set(s.x,0,s.z);s.g.rotation.y=s.yaw;w.animCritter(s.g,t*1.4);s.cone.position.set(s.x,0,s.z);s.cone.rotation.y=s.yaw;
        s.alert=Math.max(0,s.alert-dt);s.sec.material.color.set(s.alert>0?'#ff3b5c':'#ffe066');s.sec.material.opacity=s.alert>0?.4:.22;
        if(live&&phase==='alley'&&HS.stun<=0&&t-lastSeen>1.2){const dx=HS.x-s.x,dz=HS.z-s.z,d=Math.hypot(dx,dz);
          if(d<s.RAD&&d>.2){const fx=Math.sin(s.yaw),fz=Math.cos(s.yaw);const ang=Math.acos(Math.max(-1,Math.min(1,(dx*fx+dz*fz)/d)));
            if(ang<s.HALF&&!losBlocked(s.x,s.z,HS.x,HS.z)){lastSeen=t;s.alert=1.2;w.addTime(-5);G.sfx.bad();G.tone(1400,.08,'square',.08);G.tone(1400,.08,'square',.08,.12);
              const back=CHK2.filter(c=>c>HS.z+.5).pop()||CHK2[0];HS.x=X2;HS.z=back;HS.vy=0;HS.y=0;HS.stun=.6;say('seen');}}}});
      ribbons.forEach(r=>{if(r.got)return;r.r.rotation.y=t*2;r.r.position.y=.9+Math.sin(t*3+r.z)*.1;
        if(live&&phase==='alley'&&near(HS.x,HS.z,r.x,r.z)<.9){r.got=true;r.g.visible=false;ribbonsGot++;w.burst(new T.Vector3(r.x,1,r.z),'#ffd166',18);G.tone(740+ribbonsGot*120,.2,'triangle',.08);say('ribbon',{n:ribbonsGot});
          w.setObj(ribbonsGot>=3?'La reja se abre: ¡cruza al fondo!':`Junta las 3 cintas doradas (${ribbonsGot}/3)`);
          if(ribbonsGot>=3){gateOpen=true;w.solids.splice(w.solids.indexOf(gateS),1);say('gate_open');G.tone(523,.3,'triangle',.07);G.tone(659,.3,'triangle',.07,.15);G.tone(784,.4,'triangle',.07,.3);}}});
      if(gateOpen&&gate.position.y>-3.3)gate.position.y-=dt*2.2;
      if(live&&phase==='alley'&&gateOpen&&HS.z<-13.4)endAlley();
      // ----- capítulo 3 -----
      if(phase==='shell'){SH.t+=dt;const R0=ROUNDS[Math.min(2,SH.round)];const d=R0.d+EZ*.1;
        if(SH.stage==='show'){smallMask.rotation.y=t*3;const s=SLOTS[SH.under.slot];if(SH.t<1.2)smallMask.position.y=3.2-(SH.t/1.2)*2.1;
          if(SH.t>1.6){SH.under.g.position.y=Math.max(.76,2.4-(SH.t-1.6)*4);}if(SH.t>2.2){smallMask.visible=false;SH.under.g.position.y=.76;SH.stage='swap';SH.t=0;SH.k=0;}}
        else if(SH.stage==='swap'){const [a,b]=SH.swaps[SH.k]||[0,0];const ha=hats.find(h=>h.slot===a),hb=hats.find(h=>h.slot===b);const f=Math.min(1,SH.t/d);
          const pa=SLOTS[a],pb=SLOTS[b];const e=f*f*(3-2*f);const mx=(pa[0]+pb[0])/2,mz=(pa[1]+pb[1])/2;const nx=-(pb[1]-pa[1]),nz=pb[0]-pa[0];const nl=Math.hypot(nx,nz)||1;const bow=Math.sin(e*Math.PI)*.9;
          ha.g.position.set(pa[0]+(pb[0]-pa[0])*e+nx/nl*bow,.76+Math.sin(e*Math.PI)*.25,pa[1]+(pb[1]-pa[1])*e+nz/nl*bow);
          hb.g.position.set(pb[0]+(pa[0]-pb[0])*e-nx/nl*bow,.76+Math.sin(e*Math.PI)*.25,pb[1]+(pa[1]-pb[1])*e-nz/nl*bow);
          if(f>=1){ha.slot=b;hb.slot=a;SH.k++;SH.t=0;G.tone(300+SH.k*30,.06,'triangle',.05);if(SH.k>=SH.swaps.length){SH.stage='pick';say('shell_pick');w.setObj('¿Bajo cuál sombrero está? Acércate y levántalo');}}}
        else if(SH.stage==='reveal'){const hh=SH.cur;hh.g.position.y=.76+Math.min(1.4,SH.t*4);if(SH.ok){smallMask.position.set(hh.g.position.x,1.1+Math.sin(t*6)*.1,hh.g.position.z);smallMask.rotation.y=t*4;}
          if(SH.t>1.6){hh.g.position.y=.76;smallMask.visible=false;if(SH.ok&&SH.round>=3){SH.stage='done';endShell();}else{shellRound();}}}}
      // ----- capítulo 4: la máscara -----
      if(mask.visible){const ud=mask.userData;ud.ribbons.forEach((r,i)=>r.rotation.z=Math.sin(t*5+i)*.25);ud.gem.rotation.y=t*3;
        ud.eyes.forEach(e=>{e.pup.position.x=e.q*.27+Math.sin(t*2)*.03;e.iris.material.color.setHSL(.75+Math.sin(t*3)*.05,.9,.7);});
        B.t+=dt;const P=PH(),CXX=X4;
        if(B.mode==='cut'){mask.position.lerp(new T.Vector3(0,3+Math.sin(t*2)*.3,-1),dt*1.2);mask.rotation.y=t*1.5;latidos.forEach(L=>{});}
        else if(B.mode==='intro'){mask.position.lerp(new T.Vector3(CXX,3.4,-1),dt*1.5);mask.rotation.y=Math.sin(t*2)*.4;if(B.t>3&&live){B.mode='circle';B.t=0;}}
        else if(B.mode==='circle'){B.ang+=dt*(1.1+B.hits*.25);const r=5;mask.position.lerp(new T.Vector3(CXX+Math.cos(B.ang)*r,3.6+Math.sin(t*3)*.3,Math.sin(B.ang)*r-1),dt*3);mask.lookAt(HS.x,1,HS.z);
          if(B.t>Math.max(1.3,2.6-B.hits*.3)&&live){B.mode='aim';B.t=0;B.tx=HS.x;B.tz=HS.z;ring.position.set(B.tx,.03,B.tz);say('mask_aim');}}
        else if(B.mode==='aim'){const k=Math.min(1,B.t/1.05);ring.material.opacity=.35+Math.sin(t*20)*.25;ring.scale.setScalar(1.3-k*.3);mask.position.lerp(new T.Vector3(B.tx,4.2,B.tz),dt*4);mask.rotation.z=Math.sin(t*30)*.08;
          if(B.t>1.05-B.hits*.07+EZ*.4){B.mode='dive';B.t=0;}}
        else if(B.mode==='dive'){mask.position.lerp(new T.Vector3(B.tx,.55,B.tz),Math.min(1,dt*14));
          if(mask.position.y<.75){B.mode='stuck';B.t=0;ring.material.opacity=0;w.burst(new T.Vector3(B.tx,.3,B.tz),'#b388ff',18);G.tone(110,.3,'sawtooth',.09);try{navigator.vibrate&&navigator.vibrate(30);}catch(e){}
            if(P===3){const wv=mesh(new T.RingGeometry(.9,1.25,48),new T.MeshBasicMaterial({color:'#ff6fae',transparent:true,opacity:.85,side:T.DoubleSide,depthWrite:false}),B.tx,.06,B.tz,scene,false);wv.rotation.x=-Math.PI/2;waves.push({m:wv,x:B.tx,z:B.tz,r:.2,hit:false});say('wave');}
            if(near(HS.x,HS.z,B.tx,B.tz)<1.15&&HS.stun<=0){HS.stun=1.1;const a=Math.atan2(HS.z-B.tz,HS.x-B.tx);HS.kb={x:Math.cos(a)*8,z:Math.sin(a)*8};w.addTime(-10);G.sfx.bad();say('dive_hit');}else say('mask_stuck');}}
        else if(B.mode==='stuck'){mask.rotation.z=Math.sin(t*25)*.12*(1-B.t/2.4);mask.position.y=.55+Math.abs(Math.sin(t*12))*.04;
          if(B.t>Math.max(1.6,2.4-B.hits*.15)+EZ+(P===3?1.1:0)){B.mode='circle';B.t=0;say('mask_escape');
            if(P>=2){for(let q=0;q<2+(P===3?1:0);q++){const m=makeHeartMask(w,.34,'#ff2f7d');m.position.set(mask.position.x+R(-.6,.6),.8,mask.position.z+R(-.6,.6));scene.add(m);minis.push({m,life:4.5,sp:(EZ?1.7:2.15)+q*.15});}say('minis');}}}
        else if(B.mode==='up'){mask.position.lerp(new T.Vector3(mask.position.x,4,mask.position.z),dt*4);mask.rotation.y+=dt*12;if(B.t>1){B.mode='circle';B.t=0;w.setObj(`Atrapa la máscara (${B.hits}/${HITS})`);}}
        else if(B.mode==='calm'){mask.rotation.set(0,mask.rotation.y+dt*(6-B.t*2),0);const s=Math.max(.18,1.15-B.t*.45);mask.scale.setScalar(s);mask.position.lerp(new T.Vector3(HS.x,1.5,HS.z),dt*2);
          if(B.t>2.4&&phase==='calm'){phase='done';mask.visible=false;w.setObj('¡Carnaval salvado!');try{localStorage.removeItem('adv2cp');}catch(e){}
            const pin=makeHeartMask(w,.12);(w.hero.userData.body||w.hero).add(pin);pin.position.set(.14,.62,.32);
            w.celebrate([{who:'Mascarero',t:'¡La calmaste! Subí todas las escaleras del campanario para verlo. Volvió a ser pequeñita y ya no muerde.'},{who:'Mascarero',t:'Quédatela, Pokiesota. Como pin te va a cuidar el corazón… y a dar suerte en cada carnaval.'},'Plaza, callejón, taller y campanario. El carnaval se salvó y la máscara ahora es un pin. Los bardos ya están escribiendo la canción. La parte del círculo rojo la van a omitir.']);}}}
      // mini máscaras
      for(let i=minis.length-1;i>=0;i--){const m=minis[i];m.life-=dt;const dx=HS.x-m.m.position.x,dz=HS.z-m.m.position.z,d=Math.hypot(dx,dz)||1;
        if(live&&phase==='boss'){m.m.position.x+=dx/d*m.sp*dt;m.m.position.z+=dz/d*m.sp*dt;}m.m.position.y=.8+Math.sin(t*8+i)*.15;m.m.lookAt(HS.x,.8,HS.z);
        if(live&&d<.6&&HS.stun<=0&&(HS.y||0)<.9){HS.stun=.8;w.addTime(-5);G.sfx.bad();say('mini_hit');m.life=0;}
        if(m.life<=0){w.burst(m.m.position.clone(),'#ff6fae',8);scene.remove(m.m);minis.splice(i,1);}}
      // ondas
      for(let i=waves.length-1;i>=0;i--){const wv=waves[i];wv.r+=dt*(EZ?4:5);wv.m.scale.setScalar(wv.r);wv.m.material.opacity=Math.max(0,.85-wv.r/11);
        const d=near(HS.x,HS.z,wv.x,wv.z);if(live&&!wv.hit&&Math.abs(d-wv.r*1.07)<.4&&(HS.y||0)<.3&&HS.stun<=0){wv.hit=true;HS.stun=.55;w.addTime(-6);G.sfx.bad();say('wave_hit');}
        if(wv.r>11){scene.remove(wv.m);waves.splice(i,1);}}
    },
    _dbg:{latidos,kids,lanterns,B,mask,sents,ribbons,SH,hats,minis,waves,goZone,get got(){return got;},get phase(){return phase;},set phase(v){phase=v;},ORDER,startBoss,shellRound,endAlley,endShell}};}
G.games.adv2=cx=>G.mount3D(cx,levelMask);
G.makeHeartMask=makeHeartMask;
})();
