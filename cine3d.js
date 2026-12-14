/* ===== Cinemáticas 3D del día 24 =====
   Escenas de verdad con el mismo motor de juguete: cámara que viaja, personajes que respiran, nieve,
   y una caja de diálogo con retrato y voces de burbuja (cada personaje con su tono). */
(function(){
const {h}=G;
const R=(a,b)=>a+Math.random()*(b-a);
let TT=null;const load3=()=>TT?Promise.resolve(TT):import('./three.module.min.js').then(m=>(TT=m));

/* voces: sílabas cortas con el tono de cada personaje */
const VOICE={'DonaRta':[620,'square'],'Pokiesota':[760,'triangle'],'Don Escarcha':[180,'sawtooth'],'Copito':[880,'triangle'],'Barquero':[240,'square'],'Alcaldesa Pingüina':[520,'triangle'],
  'Gato negro':[420,'triangle'],'Hámster':[980,'square'],'Dragoncito':[700,'sawtooth'],'Soldado de nieve':[300,'square'],'Relojero':[340,'triangle']};
const vowel=/[aeiouáéíóú]/i;
function blip(who,ch,k){const v=VOICE[who];if(!v||G.muted||!vowel.test(ch))return;const f=v[0]*(1+((k*37)%9-4)*.03);G.tone(f,.045,v[1],v[1]==='sawtooth'?.018:.026);}

/* ---------- personajes ---------- */
function snowman(K,o={}){const{T,M,mesh,grp,sph}=K;const g=grp(0,0,0);const s=o.s||1;const snowM=M('#f7fbff',{roughness:.95});
  const b=grp(0,0,0,g);mesh(sph(.42*s,28,20),snowM,0,.4*s,0,b);mesh(sph(.32*s,28,20),snowM,0,.95*s,0,b);const hd=grp(0,1.38*s,0,b);mesh(sph(.24*s,28,20),snowM,0,0,0,hd);
  const coal=M('#1d1b26',{roughness:.4});[-1,1].forEach(q=>mesh(sph(.035*s),coal,q*.08*s,.05*s,.21*s,hd,false));
  [0,1,2].forEach(i=>mesh(sph(.03*s),coal,0,.95*s+.18*s-i*.14*s,.31*s,b,false));
  const nose=mesh(new T.ConeGeometry(.04*s,.2*s,12),M('#ff8c2a'),0,-.01*s,.3*s,hd);nose.rotation.x=Math.PI/2;
  const mouth=[];for(let i=0;i<5;i++)mouth.push(mesh(sph(.018*s),coal,(i-2)*.035*s,-.09*s+Math.abs(i-2)*.012*s*(o.sad?-1:1),.2*s,hd,false));
  if(o.hat==='guard'){mesh(new T.CylinderGeometry(.2*s,.2*s,.3*s,20),M('#3a4a8a'),0,.28*s,0,hd);mesh(new T.CylinderGeometry(.24*s,.24*s,.04*s,20),M('#1d1b26'),0,.14*s,0,hd);mesh(sph(.05*s),M('#ffd23f',{metalness:.6}),0,.3*s,.19*s,hd,false);}
  else if(o.hat!=='none'){mesh(new T.CylinderGeometry(.16*s,.16*s,.28*s,20),M('#2c2a3a'),0,.3*s,0,hd);mesh(new T.CylinderGeometry(.27*s,.27*s,.04*s,20),M('#2c2a3a'),0,.17*s,0,hd);mesh(new T.CylinderGeometry(.165*s,.165*s,.06*s,20),M('#e63950'),0,.2*s,0,hd);}
  if(o.scarf){const sc=mesh(new T.TorusGeometry(.27*s,.07*s,10,24),M(o.scarf,{roughness:.8}),0,1.2*s,0,b);sc.rotation.x=Math.PI/2;mesh(K.rbox(.12*s,.36*s,.06*s,.03),M(o.scarf,{roughness:.8}),.14*s,1.02*s,.24*s,b);}
  const arms=[-1,1].map(q=>{const a=grp(q*.3*s,1.0*s,0,b);const st=mesh(new T.CylinderGeometry(.025*s,.03*s,.55*s,6),M('#6a4428'),q*.24*s,.08*s,0,a);st.rotation.z=q*1.1;return a;});
  if(o.spear){const sp=grp(.55*s,.9*s,.1,b);mesh(new T.CylinderGeometry(.025,.025,1.3*s,6),M('#8a5a3c'),0,0,0,sp);mesh(new T.ConeGeometry(.06,.2,8),M('#bfe6ff',{metalness:.3,roughness:.2}),0,.72*s,0,sp);}
  g.userData={anim:'snow',b,hd,arms,ph:Math.random()*6};return g;}
function frostMage(K){const g=K.makeCritter({kind:'witch',col:'#cfe8ff',skin:'#e0f0ff',dress:'#4a7ad0',hat:'witch',hatCol:'#2f4f9a',ears:'pointy',belly:'#ffffff',glasses:true,s:1.35});
  const{T,M,mesh,grp}=K;const st=grp(.62,.6,.15,g);mesh(new T.CylinderGeometry(.04,.05,1.9,8),M('#8fb8e8',{metalness:.3,roughness:.3}),0,.4,0,st);
  const cr=mesh(new T.OctahedronGeometry(.18,0),new T.MeshPhysicalMaterial({color:'#bff4ff',emissive:'#5fd0ff',emissiveIntensity:.9,roughness:.05,clearcoat:1}),0,1.45,0,st);
  const gl=K.glow('#9fe8ff',1.4);gl.position.set(0,1.45,0);st.add(gl);
  // capa de escarcha y barba
  const beard=mesh(new T.ConeGeometry(.22,.5,16),M('#ffffff',{roughness:.9}),0,.62,.3,g.userData.b||g);beard.rotation.x=Math.PI;
  g.userData.staff=st;g.userData.crystal=cr;return g;}
const SPEC={
  donarta:{col:'#b9b9c6',belly:'#f2f0f6',ears:'round',snout:'long',snoutCol:'#f7cdd6',nose:'#ff7d97',hat:'santa',tail:'cat',scarf:'#e63950'},
  cat:{col:'#2a2933',belly:'#3d3b48',ears:'pointy',tail:'cat',snout:true,snoutCol:'#3d3b48',nose:'#ff8fa6',scarf:'#ffd23f'},
  ham:{col:'#f0b46a',belly:'#fff1dc',ears:'round',snout:true,snoutCol:'#fff1dc',nose:'#ff8fa6',s:.8},
  dragon:{col:'#ff9ec8',belly:'#ffe0ee',ears:'pointy',wings:true,tail:'cat',snout:true,snoutCol:'#ffd0e4',nose:'#ff5f9e'},
  barquero:{col:'#8a5a3a',belly:'#e8c8a0',ears:'round',snout:true,snoutCol:'#e8c8a0',nose:'#3a2010',hat:'straw',scarf:'#3a7ad0'},
  alcaldesa:{kind:'penguin',col:'#2c2a3a',belly:'#ffffff',beak:'#ffb02e',wings:true,hat:'bun',hair:'#d8d8e8',scarf:'#e63950'},
  relojero:{col:'#a08a74',belly:'#efe0cc',ears:'round',snout:'long',snoutCol:'#efe0cc',nose:'#3a2a2a',hat:'top',hatCol:'#6a5040',glasses:true},
  fisher:{col:'#7a8aa8',belly:'#e8ecf5',ears:'round',snout:true,snoutCol:'#e8ecf5',nose:'#3a3040',hat:'straw'}};
function makeChar(K,k,spec){
  const EX=G.cine3dChars&&G.cine3dChars.extra;if(EX&&EX[k])return EX[k](K);
  if(spec){const g=K.makeCritter(spec);g.userData.anim='critter';return g;}
  if(k==='fairy'){const g=K.makeFairy('#a8b8ff');g.userData.anim='fairy';return g;}
  if(k==='sheep'){const g=K.makeSheep();g.userData.anim='sheep';return g;}
  if(k==='nightmare'){const g=K.makeNightmare();g.userData.anim='night';return g;}
  if(k==='hero'){const g=K.makeHero();g.userData.anim='hero';return g;}
  if(k==='copito')return snowman(K,{scarf:'#e63950',s:.8});
  if(k==='copito_ice'){const g=snowman(K,{s:.8,sad:true});const{T,mesh}=K;mesh(K.rbox(1,1.7,1,.12),new T.MeshPhysicalMaterial({color:'#bfeaff',transparent:true,opacity:.45,roughness:.05,clearcoat:1}),0,.85,0,g,false);g.userData.anim='still';return g;}
  if(k==='soldier')return snowman(K,{hat:'guard',spear:true});
  if(k==='escarcha'){const g=frostMage(K);g.userData.anim='float';return g;}
  const sp=SPEC[k]||SPEC.donarta;const g=K.makeCritter(sp);g.userData.anim='critter';return g;}
function animChar(K,c,t,talk,mode){const u=c.userData;
  if(u.tick){u.tick(t,talk,mode);return;}
  if(u.anim==='hero'){K.animHero(c,t,mode||'idle',mode==='walk'?1:0);return;}
  if(u.anim==='snow'){u.b.rotation.z=Math.sin(t*2+u.ph)*.05;u.b.position.y=Math.abs(Math.sin(t*(mode==='dance'?6:2)+u.ph))*(mode==='dance'?.18:.03);u.hd.rotation.y=Math.sin(t*.8+u.ph)*.25;
    u.arms.forEach((a,i)=>a.rotation.z=(i?-1:1)*(mode==='dance'?Math.sin(t*6+i)*.6:Math.sin(t*1.5+u.ph)*.15)+(talk?Math.sin(t*9)*.15:0));return;}
  if(u.anim==='float'){c.position.y=(c.userData.baseY||0)+.35+Math.sin(t*1.6)*.15;if(u.crystal){u.crystal.rotation.y=t*2;}K.animCritter(c,t,talk);c.position.y=(c.userData.baseY||0)+.35+Math.sin(t*1.6)*.15;return;}
  if(u.anim==='still')return;
  if(u.anim==='sheep'){if(mode==='jump'){const k=((t*.45+u.ph)%1);c.position.x=(c.userData.bx||0)-2.2+k*4.4;c.position.y=Math.max(0,Math.sin(k*Math.PI))*1.3;c.rotation.y=Math.PI/2;}else c.position.y=Math.abs(Math.sin(t*2+u.ph))*.04;K.animLegs&&K.animLegs(c,t,mode==='jump'?1:0);return;}
  if(u.anim==='night'){c.position.y=.3+Math.sin(t*2+u.ph)*.2;c.rotation.y+=.01;return;}
  if(u.anim==='fairy'){K.animCritter(c,t,talk);return;}
  K.animCritter(c,t,talk);if(mode==='dance'){c.rotation.z=Math.sin(t*5+(u.ph||0))*.12;c.position.y=Math.abs(Math.sin(t*5))*.15;}if(mode==='sleep'){c.rotation.z=.25;c.position.y=0;}}

/* ---------- escenarios ---------- */
function sky(K,scene,top,bot,stars=true){const{T}=K;scene.background=new T.Color(bot);scene.fog=new T.Fog(bot,18,55);
  const g=new T.SphereGeometry(80,24,16);const c=document.createElement('canvas');c.width=4;c.height=128;const x=c.getContext('2d');const gr=x.createLinearGradient(0,0,0,128);gr.addColorStop(0,top);gr.addColorStop(.6,bot);gr.addColorStop(1,bot);x.fillStyle=gr;x.fillRect(0,0,4,128);
  const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;scene.add(new T.Mesh(g,new T.MeshBasicMaterial({map:tx,side:T.BackSide,fog:false,depthWrite:false})));
  if(stars){const pts=[];for(let i=0;i<260;i++){const a=Math.random()*Math.PI*2,e=R(.12,1.2);pts.push(Math.cos(a)*Math.cos(e)*70,Math.sin(e)*70,Math.sin(a)*Math.cos(e)*70);}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));scene.add(new T.Points(geo,new T.PointsMaterial({color:'#ffffff',size:.35,fog:false,transparent:true,opacity:.85})));}}
function snowfall(K,scene,n=500,area=26){n=Math.round(n*[.4,.7,1][G.Q.lvl]);const{T}=K;const p=[];for(let i=0;i<n;i++)p.push(R(-area,area),R(0,16),R(-area,area));const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
  const m=new T.Points(geo,new T.PointsMaterial({color:'#ffffff',size:.12,transparent:true,opacity:.9}));scene.add(m);
  return dt=>{const a=geo.attributes.position.array;for(let i=0;i<a.length;i+=3){a[i+1]-=dt*(1+(i%7)*.12);a[i]+=Math.sin(a[i+1]+i)*dt*.2;if(a[i+1]<0)a[i+1]=16;}geo.attributes.position.needsUpdate=true;};}
function lights(K,scene,o={}){const{T}=K;scene.add(new T.HemisphereLight(o.sky||'#b9c6ff',o.gnd||'#3a2f6a',o.hi||1.1));const sun=new T.DirectionalLight(o.sun||'#dfe6ff',o.si||1.6);sun.position.set(...(o.pos||[6,12,8]));sun.castShadow=G.Q.shadow();sun.shadow.mapSize.set(G.Q.map(),G.Q.map());
  Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:50});sun.shadow.bias=-.0004;scene.add(sun);return sun;}
function ground(K,scene,col,size=60,tex){const{T,mesh}=K;const g=mesh(new T.CircleGeometry(size,48),new T.MeshStandardMaterial({color:col,roughness:.95,map:tex||null}),0,0,0,scene,false);g.rotation.x=-Math.PI/2;g.receiveShadow=true;return g;}
function bigTree(K,scene,lit,x=0,z=0){const{T,M,mesh,grp}=K;const g=grp(x,0,z,scene);mesh(new T.CylinderGeometry(.35,.5,1.4,12),M('#6a4428'),0,.7,0,g);
  const tiers=[[2.6,2.2,1.6],[2.1,1.9,3.0],[1.55,1.6,4.2],[1.0,1.3,5.3]];const bulbs=[];
  tiers.forEach(([r,hh,y],i)=>{const c=mesh(new T.ConeGeometry(r,hh,28),M(lit?'#2f9e63':'#2a5a48',{roughness:.8}),0,y,0,g);
    const n=10-i*2;for(let k=0;k<n;k++){const a=k/n*Math.PI*2+i;const bx=Math.cos(a)*r*.72,bz=Math.sin(a)*r*.72,by=y-hh*.3;const col=['#ff4d6d','#ffd23f','#4fb6ff','#3ee0a6','#ff9a45','#c49cff'][(k+i)%6];
      const b=mesh(K.sph(.12),new T.MeshStandardMaterial({color:lit?col:'#3a3a4a',emissive:lit?col:'#000',emissiveIntensity:lit?1.4:0}),bx,by,bz,g,false);bulbs.push(b);
      if(lit){const gl=K.glow(col,.9);gl.position.set(bx,by,bz);g.add(gl);}}});
  const star=mesh(new T.OctahedronGeometry(.42,0),new T.MeshStandardMaterial({color:lit?'#ffe066':'#555566',emissive:lit?'#ffcc33':'#000',emissiveIntensity:lit?1.6:0,metalness:.4}),0,6.25,0,g);star.scale.set(1,1.2,.45);
  if(lit){const sg=K.glow('#fff1a8',3.2);sg.position.set(0,6.25,0);g.add(sg);}
  g.userData={star,bulbs};return g;}
function lamp(K,scene,x,z,on=true){const{T,M,mesh,grp}=K;const g=grp(x,0,z,scene);mesh(new T.CylinderGeometry(.06,.08,2.6,8),M('#2c2a3a',{metalness:.5}),0,1.3,0,g);mesh(K.rbox(.36,.42,.36,.06),new T.MeshStandardMaterial({color:'#ffe9a8',emissive:on?'#ffc86b':'#000',emissiveIntensity:on?1:0}),0,2.75,0,g);if(on){const gl=K.glow('#ffd08a',2);gl.position.set(0,2.75,0);g.add(gl);}return g;}
function fireworks(K,scene){const{T}=K;const parts=[];let tm=0;
  return dt=>{tm-=dt;if(tm<=0){tm=R(.35,.9);const c=new T.Color().setHSL(Math.random(),.9,.65);const o=new T.Vector3(R(-8,8),R(7,11),R(-10,-3));
      for(let i=0;i<40;i++){const s=K.glow('#'+c.getHexString(),.5);s.position.copy(o);scene.add(s);const a=Math.random()*Math.PI*2,e=R(-1,1);const v=new T.Vector3(Math.cos(a)*Math.sqrt(1-e*e),e,Math.sin(a)*Math.sqrt(1-e*e)).multiplyScalar(R(2.5,4));parts.push({s,v,l:1.4});}
      G.tone(R(180,260),.25,'sine',.03);}
    for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.v.y-=2.5*dt;p.s.position.addScaledVector(p.v,dt);p.l-=dt;p.s.material.opacity=Math.max(0,p.l);if(p.l<=0){scene.remove(p.s);parts.splice(i,1);}}};}

const SC={
  village(K,scene,o){sky(K,scene,'#120f33','#3b2f7a');const{T,M,mesh}=K;lights(K,scene,{hi:.9,si:1.2});
    ground(K,scene,'#e9eefc');const plaza=mesh(new T.CircleGeometry(6,40),M('#b8b0d8',{roughness:.9}),0,.01,0,scene,false);plaza.rotation.x=-Math.PI/2;plaza.receiveShadow=true;
    const tr=bigTree(K,scene,!!o.lit,0,0);[[-9,-6,'#ffd6e0','#e85d75'],[9,-6,'#d6ecff','#4a7ad0'],[-10,3,'#fff1c4','#e0894a'],[10,3,'#e2ffe0','#3ea06a'],[-4,-11,'#f0e0ff','#7b4fc4'],[5,-11,'#ffe0d0','#d9773a']].forEach(([x,z,c,r])=>{const hs=K.house(x,z,c,r);hs.lookAt(0,0,0);});
    for(let i=0;i<14;i++){const a=i/14*Math.PI*2;K.pine(Math.cos(a)*16+R(-1,1),Math.sin(a)*16+R(-1,1),R(1.2,1.8));}
    [[-4,3],[4,3],[-4,-4],[4,-4]].forEach(([x,z])=>lamp(K,scene,x,z));
    if(!o.lit){for(let i=0;i<9;i++){const fp=mesh(new T.CircleGeometry(.18,12),new T.MeshBasicMaterial({color:'#8fe8ff',transparent:true,opacity:.8}),R(-.3,.3)+(i%2?.25:-.25),.03,-2.2-i*1.1,scene,false);fp.rotation.x=-Math.PI/2;}}
    return{tree:tr,fx:o.lit?fireworks(K,scene):null,cams:[[[0,5.5,26],[0,3.6,17],[0,3.4,0],[0,2.4,0]],[[3,2.6,12.5],[1.5,2.3,11],[0,.9,2.5],[0,.9,2.5]],[[-6,1.2,7],[-3.5,1.6,7.5],[0,4.5,0],[0,5.2,0]]]};},
  sea(K,scene){sky(K,scene,'#0f1a3a','#2f5d8f');const{T,M,mesh,grp}=K;lights(K,scene,{sky:'#a8c8ff',gnd:'#1a3050',si:1.3});
    const wg=new T.PlaneGeometry(80,80,60,60);const water=mesh(wg,new T.MeshPhysicalMaterial({color:'#2a5b92',roughness:.15,metalness:.1,clearcoat:1,flatShading:true}),0,-.4,0,scene,false);water.rotation.x=-Math.PI/2;
    const base=wg.attributes.position.array.slice();
    for(let i=0;i<14;i++){mesh(K.rbox(3,.2,.6,.04),M(i%2?'#9a6a48':'#8a5a3c'),0,.2,6-i*.62,scene);}[[-1.4,1],[1.4,1],[-1.4,-3],[1.4,-3],[-1.4,4.5],[1.4,4.5]].forEach(([x,z])=>mesh(new T.CylinderGeometry(.12,.14,1.6,8),M('#6a4428'),x,-.2,z,scene));
    const boat=grp(3,0,-2,scene);mesh(K.rbox(1.4,.5,3,.2),M('#c0563e'),0,-.05,0,boat);mesh(K.rbox(1.2,.1,2.7,.05),M('#e8c8a0'),0,.22,0,boat);mesh(new T.CylinderGeometry(.05,.05,2.4,8),M('#6a4428'),0,1.4,0,boat);
    const sail=mesh(new T.PlaneGeometry(1.2,1.6),M('#fff6e0',{side:T.DoubleSide}),.62,1.6,0,boat,false);sail.rotation.y=Math.PI/2;
    for(let i=0;i<6;i++){const ice=mesh(new T.IcosahedronGeometry(R(.6,1.4),0),new T.MeshPhysicalMaterial({color:'#dff4ff',roughness:.2,clearcoat:1,flatShading:true}),R(-14,14),-.1,R(-20,-6),scene);ice.scale.y=.6;}
    const moon=K.glow('#fff1c4',8);moon.position.set(-10,12,-30);scene.add(moon);
    return{fx:(dt,t)=>{const a=wg.attributes.position.array;for(let i=0;i<a.length;i+=3){a[i+2]=base[i+2]+Math.sin(base[i]*.4+t*1.2)*.12+Math.cos(base[i+1]*.3+t)*.1;}wg.attributes.position.needsUpdate=true;boat.rotation.z=Math.sin(t*1.3)*.06;boat.position.y=Math.sin(t*1.1)*.08;},
      cams:[[[-6,2.8,12],[-3,2.4,10],[0,.8,1.5],[.5,.8,1.5]],[[3,2.4,10],[1.5,2.2,9],[.4,.7,1.5],[.4,.7,1.5]]]};},
  cave(K,scene){sky(K,scene,'#05040f','#141238',false);const{T,M,mesh}=K;lights(K,scene,{sky:'#6a8aff',gnd:'#0a0820',hi:.6,si:.5});
    ground(K,scene,'#2a3358');for(let i=0;i<40;i++){const a=Math.random()*Math.PI*2,r=R(6,14);const c=mesh(new T.ConeGeometry(R(.3,.8),R(1.5,4),6),new T.MeshPhysicalMaterial({color:'#9fd8ff',emissive:'#2b6aa8',emissiveIntensity:.5,roughness:.1,clearcoat:1,flatShading:true}),Math.cos(a)*r,R(0,1),Math.sin(a)*r,scene);if(Math.random()<.5){c.position.y=7;c.rotation.x=Math.PI;}}
    const seal=mesh(new T.OctahedronGeometry(1.4,1),new T.MeshPhysicalMaterial({color:'#bff4ff',emissive:'#5fd0ff',emissiveIntensity:.8,roughness:.05,clearcoat:1,flatShading:true}),0,1.8,-6,scene);const sg=K.glow('#8fe8ff',6);sg.position.set(0,1.8,-6);scene.add(sg);
    return{fx:(dt,t)=>{seal.rotation.y=t*.4;},cams:[[[0,2.2,11],[0,2,8.5],[0,.9,-2],[0,1.2,-4]]]};},
  cookies(K,scene){sky(K,scene,'#2a1f4f','#ffb3c6');const{T,M,mesh}=K;lights(K,scene,{sky:'#ffe0f0',gnd:'#806090',si:1.4});
    const milk=mesh(new T.PlaneGeometry(90,90),new T.MeshPhysicalMaterial({color:'#fffaf2',roughness:.3,clearcoat:.6}),0,-.2,0,scene,false);milk.rotation.x=-Math.PI/2;
    const cks=[];for(let i=0;i<14;i++){const c=mesh(new T.CylinderGeometry(R(.8,1.2),R(.8,1.2),.25,20),M('#c8844a',{roughness:.8}),Math.sin(i)*3,0,6-i*2.4,scene);cks.push(c);}
    return{fx:(dt,t)=>cks.forEach((c,i)=>{c.position.y=Math.sin(t*1.5+i)*.08;}),cams:[[[0,3.5,13],[0,3,10.5],[0,.7,2],[0,.6,-3]]]};},
  town(K,scene){sky(K,scene,'#1d1640','#6a4aa8');const{T,M,mesh,grp}=K;lights(K,scene,{sky:'#d0c0ff',gnd:'#40306a'});ground(K,scene,'#e7e3f5');
    const tower=grp(0,0,-7,scene);mesh(K.rbox(3,7,3,.15),M('#b8aee0'),0,3.5,0,tower);mesh(new T.ConeGeometry(2.4,2.2,4),M('#5a3fa0'),0,8.1,0,tower).rotation.y=Math.PI/4;
    const face=mesh(new T.CylinderGeometry(1,1,.1,32),M('#fff6e0'),0,5.4,1.55,tower);face.rotation.x=Math.PI/2;const hand=mesh(K.rbox(.08,.8,.05,.02),M('#2b1d52'),0,5.4,1.62,tower);hand.geometry.translate(0,.35,0);
    [[-7,-4,'#ffd6e0','#e85d75'],[7,-4,'#d6ecff','#4a7ad0'],[-8,4,'#fff1c4','#e0894a'],[8,4,'#e2ffe0','#3ea06a']].forEach(([x,z,c,r])=>{const hs=K.house(x,z,c,r);hs.lookAt(0,0,0);});
    [[-4,2],[4,2]].forEach(([x,z])=>lamp(K,scene,x,z));for(let i=0;i<10;i++){const a=i/10*Math.PI*2;K.pine(Math.cos(a)*15,Math.sin(a)*15,1.5);}
    return{fx:(dt,t)=>{hand.rotation.z=Math.sin(t*3)*.05;},cams:[[[0,2.6,14],[0,2.4,11],[0,3.5,-7],[0,.9,0]],[[2.5,2.6,11],[1,2.3,9.5],[0,.8,1],[0,.8,1]]]};},
  mountain(K,scene,o){sky(K,scene,'#0f1a3a','#3f5fb8');const{T,M,mesh,grp}=K;lights(K,scene,{sky:'#cfe6ff',gnd:'#3a4a7a',si:1.5});ground(K,scene,'#f4f8ff');
    for(let i=0;i<9;i++){const m=mesh(new T.ConeGeometry(R(5,9),R(8,14),7),M('#e8f0ff',{roughness:.9,flatShading:true}),R(-24,24),0,R(-34,-18),scene);}
    const castle=grp(0,0,-14,scene);const ice=new T.MeshPhysicalMaterial({color:'#bfe6ff',roughness:.08,clearcoat:1,transparent:true,opacity:.85,emissive:'#2b6aa8',emissiveIntensity:.25});
    [[-3,4],[3,4],[0,6]].forEach(([x,hh])=>{mesh(new T.CylinderGeometry(.9,1.1,hh,8),ice,x,hh/2,0,castle);mesh(new T.ConeGeometry(1.2,2,8),ice,x,hh+1,0,castle);});mesh(K.rbox(6,3,2,.2),ice,0,1.5,.5,castle);
    if(o.jars){for(let i=0;i<5;i++){const j=mesh(new T.CylinderGeometry(.25,.25,.5,16),new T.MeshPhysicalMaterial({color:'#ffe9c0',transparent:true,opacity:.6,roughness:.1}),-2+i,.3,-2,scene);const gl=K.glow(['#ff4d6d','#ffd23f','#4fb6ff','#3ee0a6','#c49cff'][i],1);gl.position.set(-2+i,.35,-2);scene.add(gl);}}
    return{cams:[[[0,2.8,14],[0,3.2,10],[0,3,-14],[0,1,0]],[[2.5,2.6,11],[1,2.3,9.5],[0,.8,1.5],[0,.8,1.5]]]};},
  summit(K,scene){sky(K,scene,'#06051a','#2a2a6a');const{T,M,mesh}=K;lights(K,scene,{sky:'#9fb8ff',gnd:'#1a1a40',si:1.1});
    const fl=mesh(new T.CircleGeometry(9,48),new T.MeshPhysicalMaterial({color:'#cfe8ff',roughness:.15,clearcoat:1}),0,0,0,scene,false);fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;
    for(let i=0;i<18;i++){const a=i/18*Math.PI*2;const c=mesh(new T.ConeGeometry(.5,R(2,4),6),new T.MeshPhysicalMaterial({color:'#bfeaff',emissive:'#3a7ad0',emissiveIntensity:.4,roughness:.1,flatShading:true}),Math.cos(a)*9.5,1,Math.sin(a)*9.5,scene);}
    const moon=K.glow('#d8e8ff',10);moon.position.set(0,14,-30);scene.add(moon);
    return{cams:[[[0,2.6,12.5],[0,2.3,10],[0,1.2,-1.5],[0,1,-1]],[[-4,1.5,6],[-3,1.4,5],[0,1.6,-3],[0,1.8,-3]],[[3,1.4,7],[2,1.4,6],[0,.7,1.5],[0,.7,1.5]]]};},
  dawn(K,scene){const r=SC.village(K,scene,{lit:true});scene.background=new K.T.Color('#ffd9a8');scene.fog.color.set('#ffd9a8');
    const sun=K.glow('#fff4b8',14);sun.position.set(0,6,-40);scene.add(sun);return r;}
};
SC.tree=(K,scene)=>SC.village(K,scene,{lit:true});
SC.dream=(K,scene,o)=>{sky(K,scene,'#141040','#3a3a8f');const{T,M,mesh,grp}=K;lights(K,scene,{sky:'#9fb0ff',gnd:'#2a2f6a',si:1.1});
  const gr=mesh(new T.CircleGeometry(60,48),new T.MeshStandardMaterial({color:'#3b4fa0',roughness:1}),0,0,0,scene,false);gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;
  const moon=K.glow('#fff6d0',9);moon.position.set(-8,10,-22);scene.add(moon);mesh(K.sph(1.6),new T.MeshBasicMaterial({color:'#fff6d0'}),-8,10,-22,scene,false);
  for(let i=0;i<14;i++){const g=grp(R(-14,14),0,R(-16,-4),scene);for(let k=0;k<5;k++)mesh(K.sph(R(.4,.7)),new T.MeshStandardMaterial({color:'#c9b8ff',emissive:'#6a5ad0',emissiveIntensity:.3,roughness:1}),Math.cos(k)*.6,R(.8,1.4),Math.sin(k)*.6,g);}
  const fence=grp(0,0,-.6,scene);for(let i=-3;i<=3;i++)mesh(K.rbox(.12,.9,.12,.03),M('#d9c8a8'),i*.5,.45,0,fence);mesh(K.rbox(3.3,.1,.08,.03),M('#e8dcc0'),0,.75,0,fence);mesh(K.rbox(3.3,.1,.08,.03),M('#e8dcc0'),0,.4,0,fence);
  if(o.bed){const bed=grp(2.8,0,1.6,scene);for(let i=0;i<7;i++)mesh(K.sph(.55),new T.MeshStandardMaterial({color:'#ffffff',emissive:'#c8d4ff',emissiveIntensity:.3,roughness:1}),Math.cos(i)*.8,.35,Math.sin(i)*.5,bed);}
  const fl=[];for(let i=0;i<50;i++){const g=K.glow(['#ffe9a8','#b8f0ff','#ffc2e0'][i%3],R(.2,.4));g.position.set(R(-10,10),R(.3,5),R(-12,5));scene.add(g);fl.push({g,ph:R(0,6)});}
  return{fx:(dt,t)=>fl.forEach(f=>{f.ph+=dt;f.g.material.opacity=.5+Math.sin(f.ph*2)*.4;}),cams:[[[0,2.6,11],[0,2.2,8.5],[0,1,-1],[0,1.1,-2]],[[3,2.2,9],[1.5,2,8],[0,.8,1],[0,.8,1]]]};};
SC.bank=(K,scene,o)=>{sky(K,scene,'#0b1a3a','#2a6a8f');const{T,M,mesh,grp}=K;lights(K,scene,{sky:'#cfe6ff',gnd:'#2a4a6a',si:1.4});ground(K,scene,'#eef6ff');
  const b=grp(0,0,-6,scene);mesh(K.rbox(9,4.2,4,.2),M('#dfe8f5'),0,2.1,0,b);mesh(K.rbox(9.6,.5,4.6,.1),M('#9ab8d8'),0,4.4,0,b);const roof=mesh(new T.ConeGeometry(5.6,1.8,4),M('#4a7ad0'),0,5.5,0,b);roof.rotation.y=Math.PI/4;roof.scale.z=.5;
  for(let i=-3;i<=3;i+=1.5)mesh(new T.CylinderGeometry(.28,.32,3.6,16),M('#f4f8ff'),i,1.8,2.2,b);mesh(K.rbox(1.4,2.2,.2,.05),M('#8a5a3c'),0,1.1,2.05,b);
  const coin=mesh(new T.CylinderGeometry(.6,.6,.12,32),new T.MeshStandardMaterial({color:'#ffd23f',metalness:.8,roughness:.25,emissive:'#7a5a10',emissiveIntensity:.3}),0,4.3,2.35,b);coin.rotation.x=Math.PI/2;
  for(let i=0;i<10;i++){const ic=mesh(new T.IcosahedronGeometry(R(.8,1.6),0),new T.MeshPhysicalMaterial({color:'#dff4ff',roughness:.2,clearcoat:1,flatShading:true}),R(-14,14),.2,R(-14,-7),scene);ic.scale.y=.6;}
  const aur=[];for(let i=0;i<4;i++){const p=mesh(new T.PlaneGeometry(30,4,30,1),new T.MeshBasicMaterial({color:['#3ee0a6','#4fb6ff','#c49cff','#3ee0a6'][i],transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false,fog:false}),0,12+i*1.2,-30-i*2,scene,false);aur.push(p);}
  if(o.gold){const ing=mesh(K.rbox(1,.45,.5,.12),new T.MeshStandardMaterial({color:'#ffd23f',metalness:.9,roughness:.2,emissive:'#7a5a10',emissiveIntensity:.4}),0,1.2,0,scene);const gl=K.glow('#ffe08a',3);gl.position.set(0,1.2,0);scene.add(gl);}
  return{fx:(dt,t)=>{coin.rotation.z=t;aur.forEach((p,i)=>{const a=p.geometry.attributes.position.array;for(let k=0;k<a.length;k+=3)a[k+1]=(a[k+1]>0?2:-2)+Math.sin(a[k]*.3+t*.6+i)*1.2;p.geometry.attributes.position.needsUpdate=true;});},
    cams:[[[0,2.6,13],[0,2.4,10],[0,3,-6],[0,1.4,0]],[[2.5,2.4,10],[1,2.2,9],[0,.8,1],[0,.8,1]]]};};

/* ---------- el reproductor ---------- */
G.cine3d=function(scenes,done){
  const ov=h('div',{class:'c3'});const cvHost=h('div',{class:'c3-cv'});const bars=h('div',{class:'c3-bars'});const fade=h('div',{class:'c3-fade on'});
  const title=h('div',{class:'c3-title'});const box=h('div',{class:'c3-box'});const port=h('div',{class:'c3-port'});const who=h('div',{class:'c3-who'});const p=h('p',{class:'c3-txt'});const arrow=h('div',{class:'c3-arrow'},'▼');
  const skip=h('button',{class:'c3-skip'},'Saltar escena ▸▸');box.append(port,who,p,arrow);ov.append(cvHost,bars,title,box,fade,skip);document.body.append(ov);G.paused=true;
  let closed=false,rd=null,raf=0,scene=null,K=null,cur=null,snow=null,clock=0,last=0,si=-1,li=0,typing=null,full='',shown=0,speaker='',sceneT=0,dur=10,camIx=0;
  let onR=null;const end=()=>{if(closed)return;closed=true;cancelAnimationFrame(raf);if(onR)removeEventListener('resize',onR);ov.classList.add('out');setTimeout(()=>{try{rd&&rd.dispose();}catch(e){}ov.remove();G.paused=!!document.querySelector('.sheet,.dlg,.c3');},500);done&&done();};
  load3().then(T=>{if(closed)return;try{
    rd=new T.WebGLRenderer({antialias:G.Q.aa()});rd.setPixelRatio(G.Q.pr());rd.setSize(innerWidth,innerHeight);rd.shadowMap.enabled=G.Q.shadow();rd.shadowMap.type=T.PCFShadowMap;
    rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.1;rd.outputColorSpace=T.SRGBColorSpace;cvHost.append(rd.domElement);
    const cam=new T.PerspectiveCamera(40,innerWidth/innerHeight,.1,200);onR=()=>{rd.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();};addEventListener('resize',onR);
    const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
    function build(S){scene=new T.Scene();K=G.A3.kit(T,scene);cur=(SC[S.bg]||SC.village)(K,scene,S.o||{});cur.actors=[];
      (S.chars||[]).forEach(c=>{const a=makeChar(K,c.k,c.spec);a.position.set(c.x||0,0,c.z||0);a.userData.bx=c.x||0;a.rotation.y=c.ry||0;if(c.s)a.scale.setScalar(c.s);a.userData.baseY=0;a.userData.name=c.name||'';a.userData.mode=c.mode||'idle';a.userData.ph=Math.random()*6;scene.add(a);cur.actors.push(a);});
      snow=S.noSnow?null:snowfall(K,scene,S.bg==='cave'?0:450);sceneT=0;camIx=S.cam||0;
      const nChars=S.lines.reduce((s,l)=>s+(typeof l==='object'?l.t:l).length,0);dur=Math.max(8,nChars/22+S.lines.length*1.4);}
    function frame(ts){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;clock+=dt;sceneT+=dt;if(!scene)return;
      const CS=(scenes[si]&&scenes[si].cams)||cur.cams;const C=CS[Math.min(camIx,CS.length-1)];const k=ease(Math.min(1,sceneT/dur));cam.position.set(C[0][0]+(C[1][0]-C[0][0])*k,C[0][1]+(C[1][1]-C[0][1])*k,C[0][2]+(C[1][2]-C[0][2])*k);
      cam.lookAt(C[2][0]+(C[3][0]-C[2][0])*k,C[2][1]+(C[3][1]-C[2][1])*k,C[2][2]+(C[3][2]-C[2][2])*k);
      cur.actors.forEach(a=>animChar(K,a,clock+a.userData.ph,speaker&&a.userData.name===speaker&&typing,a.userData.mode));
      cur.fx&&cur.fx(dt,clock);snow&&snow(dt);
      if(typing){shown=Math.min(full.length,shown+dt*34);const n=Math.floor(shown);if(n>p.textContent.length){const ch=full.slice(p.textContent.length,n);p.textContent=full.slice(0,n);if(speaker)blip(speaker,ch.slice(-1),n);}if(n>=full.length){typing=null;arrow.classList.add('on');}}
      rd.render(scene,cam);}
    raf=requestAnimationFrame(frame);
    function showLine(){const S=scenes[si];const L=S.lines[li];const isObj=typeof L==='object';speaker=isObj?L.who:'';full=isObj?L.t:L;shown=0;p.textContent='';typing=true;arrow.classList.remove('on');
      who.textContent=speaker;who.style.display=speaker?'':'none';box.classList.toggle('narr',!speaker);if(isObj&&L.cam!=null){camIx=L.cam;sceneT=0;}
      port.innerHTML='';port.style.display='none';if(speaker==='DonaRta'){port.style.display='';port.append(h('div',{class:'buddy c3-buddy','data-mood':L.mood||'talk'}));}
      else if(speaker&&G.portrait&&G.portrait.has(speaker)){port.style.display='';const im=h('img',{alt:''});port.append(im);G.portrait.get(speaker).then(u=>{if(u)im.src=u;});}}
    function nextScene(){si++;if(si>=scenes.length)return end();fade.classList.add('on');setTimeout(()=>{if(closed)return;const S=scenes[si];build(S);li=0;
        title.innerHTML='';title.classList.remove('on');if(S.title){title.append(h('small',{},S.kicker||''),h('b',{},S.title));void title.offsetWidth;title.classList.add('on');setTimeout(()=>title.classList.remove('on'),3600);G.tone(392,.35,'triangle',.06);G.tone(587,.45,'triangle',.05,.25);}
        fade.classList.remove('on');showLine();},si===0?50:550);}
    ov.addEventListener('click',e=>{if(e.target===skip||closed||si<0)return;if(typing){shown=full.length;return;}li++;G.tone(880,.03,'triangle',.03);if(li>=scenes[si].lines.length)nextScene();else showLine();});
    skip.onclick=e=>{e.stopPropagation();removeEventListener('resize',onR);end();};
    nextScene();
  }catch(e){console.error(e);ov.remove();G.paused=false;closed=true;G.cine?G.cine(scenes,done):done&&done();}}).catch(()=>{ov.remove();closed=true;G.cine?G.cine(scenes,done):done&&done();});
};
G.cine3dChars={makeChar,animChar,snowman,SPEC,SC,VOICE,sky,lights,ground,snowfall,extra:{}};
})();
