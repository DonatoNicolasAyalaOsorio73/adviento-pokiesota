/* ===== AVENTURAS 3D (three.js) · motor + kit de modelos =====
   Escenario explorable, heroína animada, física simple (saltar, subirse, empujar y jalar),
   personajes, objetos que se cargan, cámara que sigue, joystick táctil y celebración. */
(function(){
const h=G.h;let TP=null;const load3=()=>TP||(TP=import('./three.module.min.js'));
const TT=Math.PI*2,CL=(v,a,b)=>Math.max(a,Math.min(b,v)),R=(a,b)=>a+Math.random()*(b-a),PK=a=>a[Math.floor(Math.random()*a.length)];
const fmt=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
G.A3={load:load3,CL,R,PK,TT};

/* ---------------- Kit de modelado ---------------- */
function kit(T,scene){
  /* Muñecos estilo juguete: vinilo brillante con textura suave, telas con trama y contorno de caricatura */
  let TOY=false;const MAT={};
  const noiseTex=(fn,rep)=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');fn(g,256);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep);return t;};
  const vinylTex=noiseTex((g,n)=>{g.fillStyle='#808080';g.fillRect(0,0,n,n);for(let i=0;i<9000;i++){const v=110+Math.random()*40|0;g.fillStyle=`rgb(${v},${v},${v})`;g.beginPath();g.arc(Math.random()*n,Math.random()*n,.6+Math.random()*1.6,0,TT);g.fill();}},4);
  const weaveTex=noiseTex((g,n)=>{g.fillStyle='#808080';g.fillRect(0,0,n,n);for(let y=0;y<n;y+=4)for(let x=0;x<n;x+=4){const v=((x+y)/4)%2?150:95;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,3,3);}},10);
  const M=(col,o={})=>{const k=(TOY?'T':'')+col+JSON.stringify(o);if(MAT[k])return MAT[k];
    if(!TOY)return MAT[k]=new T.MeshStandardMaterial(Object.assign({color:col,roughness:.62,metalness:0},o));
    const c=new T.Color(col),hsl={};c.getHSL(hsl);c.setHSL(hsl.h,Math.min(1,hsl.s*1.18),Math.min(.92,hsl.l*1.03));
    const metal=(o.metalness||0)>.3,fabric=!metal&&(o.roughness??.62)>=.8;
    const base=metal?{}:fabric?{roughness:.88,sheen:1,sheenRoughness:.5,sheenColor:new T.Color(0xffffff),bumpMap:weaveTex,bumpScale:1.2}:{roughness:.34,clearcoat:.75,clearcoatRoughness:.28,sheen:.25,sheenColor:new T.Color(0xffffff),bumpMap:vinylTex,bumpScale:.35};
    const oo=Object.assign({},o);if(!metal)delete oo.roughness;
    return MAT[k]=new T.MeshPhysicalMaterial(Object.assign({color:c,metalness:0},oo,base));};
  const OL=new T.MeshBasicMaterial({color:'#2f2342',side:T.BackSide});
  OL.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed = vec3( position ) + normalize( normal ) * 0.016;');};
  function outline(g){const list=[];g.traverse(m=>{if(!m.isMesh||m.userData.ol||!m.material||m.material.transparent||m.material.side===T.DoubleSide||m.isSprite)return;const gm=m.geometry;if(!gm.boundingSphere)gm.computeBoundingSphere();const sc=Math.max(m.scale.x,m.scale.y,m.scale.z);if(gm.boundingSphere.radius*sc<.045||!gm.attributes.normal)return;list.push(m);});
    list.forEach(m=>{const o=new T.Mesh(m.geometry,OL);o.userData.ol=1;o.castShadow=false;o.receiveShadow=false;o.renderOrder=-1;m.add(o);});return g;}
  const toy=f=>(...a)=>{TOY=true;try{return outline(f(...a));}finally{TOY=false;}};
  const mesh=(geo,mat,x=0,y=0,z=0,par=scene,sh=true)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=sh;m.receiveShadow=true;par.add(m);return m;};
  const grp=(x=0,y=0,z=0,par=scene)=>{const g=new T.Group();g.position.set(x,y,z);par.add(g);return g;};
  function rbox(w,hh,d,r){const g=new T.BoxGeometry(w,hh,d,6,6,6),p=g.attributes.position,v=new T.Vector3(),ix=w/2-r,iy=hh/2-r,iz=d/2-r;
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const c=new T.Vector3(CL(v.x,-ix,ix),CL(v.y,-iy,iy),CL(v.z,-iz,iz));const dl=v.clone().sub(c);if(dl.lengthSq()>1e-9)dl.normalize().multiplyScalar(r);v.copy(c.add(dl));p.setXYZ(i,v.x,v.y,v.z);}
    g.computeVertexNormals();return g;}
  const sph=(r,ws=28,hs=20)=>new T.SphereGeometry(r,ws,hs);
  const cap=(r,l)=>new T.CapsuleGeometry(r,l,8,16);
  const lathe=(pts,seg=32)=>new T.LatheGeometry(pts.map(([x,y])=>new T.Vector2(x,y)),seg);
  function canvasTex(w,hh,draw,rep=[1,1]){const c=document.createElement('canvas');c.width=w;c.height=hh;draw(c.getContext('2d'),w,hh);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1]);t.anisotropy=4;return t;}
  const glowTex=canvasTex(64,64,(c)=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,240,200,.55)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,64,64);});
  const glow=(col,s)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:col,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));sp.scale.set(s,s,s);return sp;};
  function face(par,y,z,o={}){if(TOY)return toyFace(par,y,z,o);const sc=o.s||1,eyeM=M('#2a1d2e',{roughness:.25}),hi=M('#ffffff',{emissive:'#ffffff',emissiveIntensity:.6});
    [-1,1].forEach(sd=>{const e=mesh(sph(.065*sc*(o.big||1)),eyeM,sd*.14*sc,y,z,par,false);e.scale.set(.85,1.2,.6);mesh(sph(.022*sc*(o.big||1)),hi,sd*.14*sc-.02*sc,y+.035*sc,z+.035*sc,par,false);
      if(o.cheeks!==false){const ch=mesh(sph(.06*sc),M('#ff9db5',{roughness:.9}),sd*.25*sc,y-.1*sc,z-.04*sc,par,false);ch.scale.set(1,.6,.4);}});
    const mo=mesh(new T.TorusGeometry(.045*sc,.014*sc,8,16,Math.PI),M('#8a3a4a'),0,y-.12*sc,z+.01,par,false);mo.rotation.z=Math.PI;return mo;}
  function toyFace(par,y,z,o={}){const sc=(o.s||1)*(o.big||1),wht=M('#ffffff',{roughness:.3}),iris=M(o.iris||'#3a2a55',{roughness:.3}),pupil=M('#120c1c',{roughness:.3}),hi=new T.MeshBasicMaterial({color:'#ffffff'});
    [-1,1].forEach(sd=>{const eg=grp(sd*.15*(o.s||1),y+.02*sc,z-.02*sc,par);const w=mesh(sph(.1*sc),wht,0,0,0,eg,false);w.scale.set(.85,1.12,.55);
      const ir=mesh(sph(.062*sc),iris,0,-.008*sc,.042*sc,eg,false);ir.scale.set(.9,1.1,.5);const pu=mesh(sph(.036*sc),pupil,0,-.008*sc,.058*sc,eg,false);pu.scale.set(.9,1.1,.45);
      mesh(sph(.019*sc),hi,-.02*sc,.03*sc,.07*sc,eg,false);mesh(sph(.009*sc),hi,.018*sc,-.03*sc,.068*sc,eg,false);
      const lid=mesh(new T.CapsuleGeometry(.012*sc,.11*sc,4,8),M('#2f2342'),0,.1*sc,.03*sc,eg,false);lid.rotation.z=Math.PI/2+sd*.18;
      if(o.cheeks!==false){const ch=mesh(sph(.065*(o.s||1)),new T.MeshBasicMaterial({color:'#ff8fb0',transparent:true,opacity:.55,depthWrite:false}),sd*.27*(o.s||1),y-.11*(o.s||1),z-.05*(o.s||1),par,false);ch.scale.set(1,.55,.35);}});
    const mo=grp(0,y-.13*(o.s||1),z+.01,par);const sm=mesh(new T.TorusGeometry(.06*(o.s||1),.017*(o.s||1),10,20,Math.PI),M('#5a1f35'),0,0,0,mo,false);sm.rotation.z=Math.PI;
    const tg=mesh(sph(.03*(o.s||1)),M('#ff7a9c'),0,-.045*(o.s||1),-.005,mo,false);tg.scale.set(1.2,.6,.5);return sm;}
  function makeHero(){const g=grp();const body=grp(0,0,0,g);const skin='#ffe1cf',hood='#ff9ec8';
    mesh(lathe([[0,0],[.3,.02],[.36,.2],[.33,.42],[.24,.58],[0,.62]]),M(hood,{roughness:.8}),0,.32,0,body);
    mesh(rbox(.3,.06,.12,.03),M('#ffffff',{roughness:.8}),0,.62,.24,body).rotation.x=-.4;
    const head=grp(0,1.12,0,body);mesh(sph(.42,32,24),M(skin,{roughness:.7}),0,0,0,head).scale.set(1,.94,.95);
    const hair=mesh(new T.SphereGeometry(.45,32,20,0,TT,0,Math.PI*.56),M('#6b3b26',{roughness:.55}),0,.02,-.03,head);hair.rotation.x=-.35;
    [[-.2,.24,.33,.16],[0,.3,.36,.18],[.2,.24,.33,.16]].forEach(([x,y,z,r])=>{const b=mesh(sph(r),M('#6b3b26',{roughness:.55}),x,y,z,head);b.scale.set(1.1,.55,.6);});
    const hd=mesh(new T.SphereGeometry(.47,32,20,Math.PI*.15,Math.PI*1.7,0,Math.PI*.75),M(hood,{roughness:.85,side:T.DoubleSide}),0,-.05,-.12,head);hd.rotation.y=Math.PI/2;
    [-1,1].forEach(sd=>{const e=mesh(new T.ConeGeometry(.12,.22,16),M(hood,{roughness:.85}),sd*.27,.38,-.12,head);e.rotation.z=-sd*.35;mesh(new T.ConeGeometry(.065,.13,12),M('#ffd6e6',{roughness:.9}),sd*.27,.36,-.07,head).rotation.z=-sd*.35;});
    face(head,.0,.39);const hat=grp(0,.42,0,head);
    const arms=[-1,1].map(sd=>{const a=grp(sd*.33,.82,0,body);mesh(cap(.085,.26),M(hood,{roughness:.8}),0,-.2,0,a);mesh(sph(.09),M(skin),0,-.42,0,a);a.rotation.z=sd*.25;return a;});
    const legs=[-1,1].map(sd=>{const l=grp(sd*.13,.34,0,body);mesh(cap(.09,.14),M('#5b5f9e',{roughness:.7}),0,-.13,0,l);mesh(rbox(.17,.11,.26,.05),M('#ffffff',{roughness:.5}),0,-.3,.04,l);return l;});
    const hold=grp(0,1.75,0,g);g.userData={body,head,arms,legs,hat,hold};return g;}
  function animHero(hg,t,mode,sp){const u=hg.userData,ph=t*11;
    if(mode==='walk'){const a=Math.sin(ph)*.7*sp;u.legs[0].rotation.x=a;u.legs[1].rotation.x=-a;u.arms[0].rotation.x=-a*.8;u.arms[1].rotation.x=a*.8;u.body.position.y=Math.abs(Math.sin(ph))*.06;u.head.rotation.z=Math.sin(ph)*.04;u.arms[0].rotation.z=-.25;u.arms[1].rotation.z=.25;}
    else if(mode==='air'){u.legs[0].rotation.x=-.5;u.legs[1].rotation.x=.3;u.arms[0].rotation.z=-1.9;u.arms[1].rotation.z=1.9;u.arms[0].rotation.x=u.arms[1].rotation.x=0;}
    else if(mode==='dance'){u.body.position.y=Math.abs(Math.sin(t*7))*.25;u.arms[0].rotation.z=-2.4+Math.sin(t*9)*.4;u.arms[1].rotation.z=2.4+Math.sin(t*9+1)*.4;u.legs[0].rotation.x=Math.sin(t*14)*.5;u.legs[1].rotation.x=-Math.sin(t*14)*.5;u.head.rotation.z=Math.sin(t*7)*.2;}
    else if(mode==='push'){u.arms[0].rotation.x=u.arms[1].rotation.x=-1.4;u.arms[0].rotation.z=-.1;u.arms[1].rotation.z=.1;const a=Math.sin(ph*.6)*.4;u.legs[0].rotation.x=a;u.legs[1].rotation.x=-a;u.body.position.y=0;}
    else if(mode==='carry'){const a=Math.sin(ph)*.5*sp;u.legs[0].rotation.x=a;u.legs[1].rotation.x=-a;u.arms[0].rotation.z=-2.7;u.arms[1].rotation.z=2.7;u.arms[0].rotation.x=u.arms[1].rotation.x=0;u.body.position.y=Math.abs(Math.sin(ph))*.04*sp;}
    else if(mode==='scared'){u.arms[0].rotation.z=-2.2+Math.sin(t*30)*.2;u.arms[1].rotation.z=2.2-Math.sin(t*30)*.2;u.body.position.y=Math.abs(Math.sin(t*20))*.08;u.head.rotation.z=Math.sin(t*25)*.15;}
    else{u.legs[0].rotation.x*=.8;u.legs[1].rotation.x*=.8;u.arms[0].rotation.x*=.8;u.arms[1].rotation.x*=.8;u.arms[0].rotation.z=-.25;u.arms[1].rotation.z=.25;u.body.position.y=0;u.body.scale.y=1+Math.sin(t*2.4)*.015;u.head.rotation.z*=.9;}}
  function makeFairy(col='#b48cff'){const g=grp();const b=grp(0,0,0,g);mesh(lathe([[0,0],[.42,.02],[.36,.3],[.2,.62],[0,.66]]),M(col,{roughness:.6}),0,.05,0,b);
    const hd=grp(0,.95,0,b);mesh(sph(.36,32,24),M('#ffe6d6'),0,0,0,hd);mesh(new T.SphereGeometry(.39,32,20,0,TT,0,Math.PI*.55),M('#ff8fb8',{roughness:.5}),0,.02,-.02,hd).rotation.x=-.3;mesh(sph(.16),M('#ff8fb8',{roughness:.5}),0,.38,-.1,hd);
    face(hd,0,.33);[-1,1].forEach(sd=>mesh(new T.TorusGeometry(.085,.016,8,24),M('#c9a227',{metalness:.8,roughness:.25}),sd*.14,0,.36,hd,false));
    const wm=new T.MeshStandardMaterial({color:'#dff4ff',transparent:true,opacity:.55,side:T.DoubleSide,emissive:'#bfe8ff',emissiveIntensity:.5,roughness:.2});
    const sh=new T.Shape();sh.moveTo(0,0);sh.bezierCurveTo(.2,.5,.7,.6,.65,.15);sh.bezierCurveTo(.6,-.1,.25,-.05,0,0);
    const wings=[-1,1].map(sd=>{const w=new T.Mesh(new T.ShapeGeometry(sh,16),wm);w.position.set(0,.7,-.25);w.scale.set(sd,1,1);b.add(w);return w;});
    g.userData={b,wings,hd,kind:'fairy'};return g;}
  /* Animalitos: topo, bruja, coneja, pingüino, ardilla, búho, gata, duende, niño topo */
  function makeCritter(o){const g=grp();const b=grp(0,0,0,g);const s=o.s||1;const fur=M(o.col,{roughness:.85}),belly=M(o.belly||'#fff3e4',{roughness:.9});
    mesh(lathe([[0,0],[.34*s,.02],[.4*s,.25*s],[.34*s,.5*s],[.2*s,.66*s],[0,.7*s]]),o.dress?M(o.dress,{roughness:.7}):fur,0,.06,0,b);
    if(!o.dress){const bl=mesh(sph(.26*s),belly,0,.36*s,.18*s,b);bl.scale.set(1,1.2,.6);}
    if(o.apron){const ap=mesh(rbox(.42*s,.42*s,.06,.03),M(o.apron,{roughness:.8}),0,.36*s,.3*s,b);}
    const hd=grp(0,.98*s,0,b);const head=mesh(sph(.36*s,32,24),M(o.skin||o.col,{roughness:.75}),0,0,0,hd);head.scale.set(1.05,.95,1);
    if(o.ears==='round')[-1,1].forEach(sd=>{mesh(sph(.11*s),fur,sd*.27*s,.24*s,-.02,hd);});
    if(o.ears==='pointy')[-1,1].forEach(sd=>{const e=mesh(new T.ConeGeometry(.1*s,.24*s,16),fur,sd*.22*s,.32*s,0,hd);e.rotation.z=-sd*.3;mesh(new T.ConeGeometry(.055*s,.13*s,12),M('#ffc9d6'),sd*.22*s,.3*s,.05*s,hd).rotation.z=-sd*.3;});
    if(o.ears==='long')[-1,1].forEach(sd=>{const e=mesh(cap(.08*s,.38*s),fur,sd*.15*s,.52*s,-.03,hd);e.rotation.z=-sd*.18;const i=mesh(cap(.045*s,.32*s),M('#ffc9d6'),sd*.15*s,.52*s,.04*s,hd);i.rotation.z=-sd*.18;});
    if(o.ears==='goblin')[-1,1].forEach(sd=>{const e=mesh(new T.ConeGeometry(.08*s,.36*s,12),fur,sd*.4*s,.05*s,0,hd);e.rotation.z=-sd*1.35;});
    if(o.snout){const sn=mesh(sph(.13*s),M(o.snoutCol||o.belly||'#ffd7c4'),0,-.06*s,.3*s,hd);sn.scale.set(1.2,.8,o.snout==='long'?1.6:.9);mesh(sph(.05*s),M(o.nose||'#ff8fa6',{roughness:.3}),0,-.02*s,o.snout==='long'?.52*s:.42*s,hd,false);}
    if(o.beak){const bk=mesh(new T.ConeGeometry(.07*s,.18*s,16),M(o.beak,{roughness:.4}),0,-.07*s,.38*s,hd);bk.rotation.x=Math.PI/2;}
    face(hd,.02*s,.33*s,{s,big:o.bigEyes||1,cheeks:!o.beak});
    if(o.glasses)[-1,1].forEach(sd=>mesh(new T.TorusGeometry(.085*s,.016*s,8,24),M('#c9a227',{metalness:.8,roughness:.25}),sd*.14*s,.02*s,.36*s,hd,false));
    if(o.hat==='witch'){mesh(new T.CylinderGeometry(.5*s,.5*s,.04,32),M(o.hatCol||'#6b3fa0'),0,.27*s,0,hd);const c=mesh(new T.ConeGeometry(.28*s,.6*s,32),M(o.hatCol||'#6b3fa0'),0,.56*s,-.04,hd);c.rotation.x=-.25;mesh(new T.CylinderGeometry(.29*s,.29*s,.07*s,32),M('#5fe0c8'),0,.32*s,0,hd);}
    if(o.hat==='straw'){mesh(new T.CylinderGeometry(.55*s,.6*s,.05,32),M('#f2d27a',{roughness:.9}),0,.27*s,0,hd);mesh(new T.CylinderGeometry(.26*s,.3*s,.22*s,32),M('#f2d27a',{roughness:.9}),0,.38*s,0,hd);mesh(new T.CylinderGeometry(.305*s,.305*s,.06*s,32),M('#ff6f8e'),0,.31*s,0,hd);}
    if(o.hat==='top'){mesh(new T.CylinderGeometry(.34*s,.34*s,.04,32),M('#2c2a3a'),0,.3*s,0,hd);mesh(new T.CylinderGeometry(.22*s,.22*s,.36*s,32),M('#2c2a3a'),0,.5*s,0,hd);mesh(new T.CylinderGeometry(.225*s,.225*s,.07*s,32),M('#e8364f'),0,.38*s,0,hd);}
    if(o.hat==='guard'){mesh(new T.CylinderGeometry(.3*s,.33*s,.2*s,32),M('#3a4a8a'),0,.34*s,0,hd);const v=mesh(new T.CylinderGeometry(.3*s,.3*s,.03,32,1,false,-Math.PI/2,Math.PI),M('#222244'),0,.25*s,.1*s,hd);}
    if(o.hat==='santa'){const c=mesh(new T.ConeGeometry(.3*s,.5*s,32),M('#e3263c'),0,.48*s,-.05,hd);c.rotation.x=-.4;mesh(new T.TorusGeometry(.28*s,.06*s,12,32),M('#ffffff',{roughness:.95}),0,.26*s,0,hd).rotation.x=Math.PI/2;mesh(sph(.08*s),M('#ffffff',{roughness:.95}),0,.68*s,-.28*s,hd);}
    if(o.hat==='bun'){mesh(sph(.16*s),M(o.hair||'#ff8fb8'),0,.36*s,-.12*s,hd);}
    if(o.scarf){const sc=mesh(new T.TorusGeometry(.26*s,.07*s,12,32),M(o.scarf,{roughness:.9}),0,.7*s,0,b);sc.rotation.x=Math.PI/2;}
    const arms=[-1,1].map(sd=>{const a=grp(sd*.36*s,.56*s,0,b);mesh(cap(.07*s,.2*s),o.dress?M(o.dress,{roughness:.7}):fur,0,-.15*s,0,a);mesh(sph(.08*s),M(o.skin||o.col),0,-.32*s,0,a);a.rotation.z=sd*.35;return a;});
    if(o.tail==='squirrel'){for(let i=0;i<6;i++){const t=mesh(sph((.14+i*.02)*s),fur,0,(.25+i*.15)*s,(-.35-Math.sin(i*.6)*.18)*s,b);}}
    if(o.tail==='cat'){for(let i=0;i<5;i++)mesh(sph(.06*s),fur,0,(.2+i*.08)*s,(-.38-i*.06)*s,b);}
    if(o.tail==='bunny')mesh(sph(.12*s),M('#ffffff',{roughness:1}),0,.2*s,-.36*s,b);
    if(o.wings){[-1,1].forEach(sd=>{const w=mesh(sph(.2*s),fur,sd*.36*s,.45*s,-.05,b);w.scale.set(.4,1,.8);});}
    g.userData={b,hd,arms,kind:o.kind};return g;}
  function animCritter(c,t,talk){const u=c.userData;if(u.kind==='fairy'){c.position.y=.25+Math.sin(t*2)*.12;u.wings.forEach((wg,i)=>wg.rotation.y=(i?-1:1)*(.3+Math.sin(t*14)*.35));return;}
    u.b.scale.y=1+Math.sin(t*2.2)*.02;u.hd.rotation.z=Math.sin(t*1.3)*.06;if(u.arms){u.arms[0].rotation.z=-.35-(talk?Math.abs(Math.sin(t*6))*.8:0);u.arms[1].rotation.z=.35+Math.sin(t*1.5)*.08;}}
  function makeCat(){const g=grp();const b=grp(0,0,0,g);const fur=M('#f2a65a',{roughness:.85}),cream=M('#ffe3c4',{roughness:.9});
    const body=mesh(cap(.24,.45),fur,0,.38,0,b);body.rotation.x=Math.PI/2;mesh(sph(.2),cream,0,.32,.2,b).scale.set(1,.8,1.2);
    const hd=grp(0,.62,.42,b);mesh(sph(.25,28,20),fur,0,0,0,hd).scale.set(1.08,.95,1);mesh(sph(.12),cream,0,-.07,.17,hd).scale.set(1.2,.7,.8);
    [-1,1].forEach(sd=>{const e=mesh(new T.ConeGeometry(.09,.16,12),fur,sd*.14,.2,0,hd);e.rotation.z=-sd*.3;});
    [-1,1].forEach(sd=>{const e=mesh(sph(.045),M('#3b8a3a',{roughness:.2}),sd*.1,.04,.21,hd,false);e.scale.set(.8,1.2,.5);mesh(sph(.016),M('#fff',{emissive:'#fff'}),sd*.1-.012,.065,.235,hd,false);});
    mesh(sph(.025),M('#ff7d97'),0,-.03,.26,hd,false);
    const legs=[[-.13,.25],[.13,.25],[-.13,-.22],[.13,-.22]].map(([x,z])=>{const l=grp(x,.28,z,b);mesh(cap(.065,.16),fur,0,-.13,0,l);return l;});
    const tail=[];for(let i=0;i<6;i++)tail.push(mesh(sph(.07-i*.006),fur,0,.45+i*.09,-.35-i*.06,b));
    const gold=mesh(sph(.1),new T.MeshStandardMaterial({color:'#ffd23f',metalness:.9,roughness:.15,emissive:'#a87400',emissiveIntensity:.5}),0,-.12,.27,hd);
    g.userData={b,legs,tail,hd,gold};return g;}
  function animCat(c,t,sp){const u=c.userData;const ph=t*(sp>.1?16:3);u.legs.forEach((l,i)=>l.rotation.x=(i%2?1:-1)*(i<2?1:-1)*Math.sin(ph)*.7*Math.min(1,sp));u.b.position.y=sp>.1?Math.abs(Math.sin(ph))*.05:0;
    u.tail.forEach((s,i)=>{s.position.x=Math.sin(t*4+i*.6)*.06*i;});u.hd.rotation.z=Math.sin(t*2)*.08;}
  function makeSheep(){const g=grp();const b=grp(0,0,0,g);const wool=M('#fbf7ff',{roughness:1});
    for(let i=0;i<9;i++){const a=i/9*TT;mesh(sph(.24),wool,Math.cos(a)*.22,.55+Math.sin(a*2)*.06,Math.sin(a)*.28,b);}mesh(sph(.3),wool,0,.62,0,b);
    const hd=grp(0,.62,.42,b);mesh(sph(.17),M('#4a3d5a',{roughness:.8}),0,0,0,hd).scale.set(.9,1,1.1);[-1,1].forEach(sd=>{const e=mesh(sph(.07),M('#4a3d5a'),sd*.16,.05,-.03,hd);e.scale.set(1.4,.5,.8);});
    [-1,1].forEach(sd=>{mesh(sph(.03),M('#ffffff',{emissive:'#ffffff',emissiveIntensity:.4}),sd*.07,.04,.15,hd,false);});mesh(sph(.12),wool,0,.15,0,hd);
    const legs=[[-.14,.18],[.14,.18],[-.14,-.18],[.14,-.18]].map(([x,z])=>{const l=grp(x,.36,z,b);mesh(cap(.05,.2),M('#4a3d5a'),0,-.18,0,l);return l;});
    g.userData={b,hd,legs};return g;}
  function animLegs(c,t,sp){const u=c.userData;u.legs&&u.legs.forEach((l,i)=>l.rotation.x=(i%2?1:-1)*(i<2?1:-1)*Math.sin(t*14)*.6*Math.min(1,sp));u.b.position.y=sp>.1?Math.abs(Math.sin(t*14))*.05:0;}
  function makeCrow(){const g=grp();const b=grp(0,0,0,g);const blk=M('#2b2838',{roughness:.6});mesh(sph(.22),blk,0,.3,0,b).scale.set(.9,.9,1.3);const hd=mesh(sph(.14),blk,0,.5,.22,b);
    const bk=mesh(new T.ConeGeometry(.05,.16,12),M('#ffb02e'),0,.48,.38,b);bk.rotation.x=Math.PI/2;[-1,1].forEach(sd=>{mesh(sph(.035),M('#ffffff',{emissive:'#fff',emissiveIntensity:.3}),sd*.07,.54,.32,b,false);});
    const wings=[-1,1].map(sd=>{const w=grp(sd*.18,.36,0,b);const m=mesh(sph(.2),blk,sd*.15,0,0,w);m.scale.set(1,.25,.7);return w;});g.userData={b,wings};return g;}
  function makeCloud(){const g=grp();const m=M('#eef4ff',{roughness:1,emissive:'#7f95c8',emissiveIntensity:.15});[[0,0,0,.9],[.8,-.1,.1,.7],[-.8,-.1,0,.7],[.35,.45,0,.65],[-.4,.4,.1,.6]].forEach(([x,y,z,r])=>mesh(sph(r),m,x,y,z,g,true));
    [-1,1].forEach(sd=>{mesh(sph(.1),M('#2a2040'),sd*.3,.1,.85,g,false);mesh(sph(.035),M('#fff',{emissive:'#fff'}),sd*.3-.03,.14,.93,g,false);[0,1].forEach(()=>{});});
    const mo=mesh(new T.TorusGeometry(.18,.04,8,16,Math.PI),M('#2a2040'),0,-.15,.86,g,false);g.userData={mo};return g;}
  function makeNightmare(){const g=grp();const m=new T.MeshStandardMaterial({color:'#2a1f45',roughness:1,transparent:true,opacity:.85,emissive:'#1a0f30'});
    for(let i=0;i<7;i++){const a=i/7*TT;mesh(sph(.3),m,Math.cos(a)*.25,.7+Math.sin(a*3)*.15,Math.sin(a)*.25,g,false);}mesh(sph(.42),m,0,.85,0,g,false);
    [-1,1].forEach(sd=>{const e=mesh(sph(.07),new T.MeshStandardMaterial({color:'#ff3355',emissive:'#ff3355',emissiveIntensity:1.5}),sd*.14,.95,.38,g,false);});const gl=glow('#7a3cff',2.2);gl.position.y=.8;g.add(gl);return g;}
  /* Construcciones */
  const pine=(x,z,s=1,par=scene)=>{const g=grp(x,0,z,par);mesh(new T.CylinderGeometry(.12*s,.16*s,.6*s,10),M('#8a5a3c'),0,.3*s,0,g);[[0,1.3,.85],[.55,1,.68],[1.0,.75,.5]].forEach(([o,hh,r])=>{mesh(new T.ConeGeometry(r*s,hh*s,20),M('#3faa6b',{roughness:.85}),0,(.6+o+hh/2)*s,0,g);mesh(new T.ConeGeometry(r*.55*s,hh*.4*s,20),M('#ffffff',{roughness:.95}),0,(.6+o+hh*.8)*s,0,g);});return g;};
  function roofGeo(w,hh,d){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,hh);s.lineTo(-w/2,0);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2});g.translate(0,0,-d/2);return g;}
  const house=(x,z,col='#ffd6e0',roof='#e85d75',par=scene)=>{const g=grp(x,0,z,par);mesh(rbox(3,2.4,2.6,.1),M(col),0,1.2,0,g);mesh(roofGeo(3.5,1.4,3),M(roof,{roughness:.55}),0,2.4,0,g);
    mesh(rbox(.8,1.3,.1,.08),M('#8a5a3c'),0,.65,1.31,g);[-.95,.95].forEach(wx=>{mesh(rbox(.6,.6,.06,.05),new T.MeshStandardMaterial({color:'#ffe9a8',emissive:'#ffc86b',emissiveIntensity:.8}),wx,1.45,1.31,g,false);});
    mesh(rbox(3.4,.15,3,.07),M('#ffffff',{roughness:1}),0,2.42,0,g).scale.set(1,1,1);return g;};
  return{T,M,mesh,grp,rbox,sph,cap,lathe,canvasTex,glow,face,makeHero:toy(makeHero),animHero,makeFairy:toy(makeFairy),makeCritter:toy(makeCritter),animCritter,makeCat:toy(makeCat),animCat,makeSheep:toy(makeSheep),animLegs,makeCrow:toy(makeCrow),makeCloud,makeNightmare,pine,house,roofGeo,toy,outline};}
G.A3.kit=kit;
/* Retratos 3D para juegos de mesa */
G.A3.portraits=async(list,size=160)=>{const T=await load3();const rd=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});rd.setPixelRatio(1);rd.setSize(size,size);rd.outputColorSpace=T.SRGBColorSpace;rd.toneMapping=T.ACESFilmicToneMapping;
  const out=[];for(const o of list){const sc=new T.Scene();const K=kit(T,sc);sc.add(new T.HemisphereLight('#ffffff','#b9a0d0',1.3));const dl=new T.DirectionalLight('#fff3e0',1.8);dl.position.set(2,3,4);sc.add(dl);
    const c=o.kind==='fairy'?K.makeFairy(o.col):K.makeCritter(o);const cam=new T.PerspectiveCamera(30,1,.1,20);cam.position.set(0,1.15,3.2);cam.lookAt(0,.95,0);c.rotation.y=-.3;rd.render(sc,cam);out.push(rd.domElement.toDataURL('image/png'));}
  rd.dispose();return out;};

/* ---------------- Motor de la aventura ---------------- */
function mount3D(cx,LEVEL){
  const host=cx.host;let dead=false,cleanup=[];cx.on(()=>{dead=true;cleanup.forEach(f=>{try{f();}catch(e){}});});
  const W=Math.floor(Math.min((host.clientWidth||innerWidth)-8,420)),H=Math.floor(CL((host.clientHeight||innerHeight-300)-14,380,640));
  const wrap=h('div',{class:'board nopad a3',style:`width:${W}px;height:${H}px;position:relative;overflow:hidden;padding:0`});
  const load=h('div',{class:'a3-load'},h('div',{class:'a3-spin'}),h('p',{},'Construyendo el mundo…'));wrap.append(load);host.append(wrap);
  load3().then(T=>{if(dead)return;load.remove();try{run(T);}catch(e){console.error(e);fail();}}).catch(e=>{console.error(e);fail();});
  function fail(){load.innerHTML='';load.append(h('p',{},'Este celular no pudo abrir el mundo 3D.'),h('button',{class:'btn primary',onclick:()=>{TP=null;wrap.remove();mount3D(cx,LEVEL);}},'Intentar otra vez'));}
  function run(T){
    const rd=new T.WebGLRenderer({antialias:G.Q.aa(),powerPreference:'high-performance'});rd.setPixelRatio(G.Q.pr());rd.setSize(W,H);
    rd.shadowMap.enabled=G.Q.shadow();rd.shadowMap.type=G.Q.soft()?T.PCFSoftShadowMap:T.PCFShadowMap;const qMeter=G.Q.meter(l=>{rd.setPixelRatio(G.Q.pr());rd.setSize(W,H);if(!G.Q.shadow())rd.shadowMap.enabled=false;});rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.08;rd.outputColorSpace=T.SRGBColorSpace;
    rd.domElement.style.cssText='display:block;width:100%;height:100%;touch-action:none';wrap.prepend(rd.domElement);
    const scene=new T.Scene(),cam=new T.PerspectiveCamera(42,W/H,.1,90);
    cleanup.push(()=>{rd.dispose();scene.traverse(o=>{o.geometry&&o.geometry.dispose();});});
    const K=kit(T,scene);
    const solids=[],acts=[];const solid=(x,z,w,d,top,o={})=>{const s=Object.assign({x,z,w,d,top},o);solids.push(s);return s;};
    const box=s=>({minx:s.x-s.w/2,maxx:s.x+s.w/2,minz:s.z-s.d/2,maxz:s.z+s.d/2});
    const hero=K.makeHero();const HS={x:0,z:2,y:0,vy:0,ground:true,face:0,spd:0,push:0,mode:'idle',stun:0};
    const sparks=[],conf=[];
    const world=Object.assign({},K,{T,scene,cam,solid,solids,acts,hero,HS,cx,box,bounds:[-6,6,-6,6],cele:false,celeT:0,carry:null});
    world.say=(e,d)=>G.watch(e,d);
    world.burst=(p,col,n=14)=>{for(let i=0;i<n;i++){const s=K.glow(col,.35);s.position.copy(p);scene.add(s);sparks.push({s,v:new T.Vector3(R(-2,2),R(1.5,4),R(-2,2)),l:1});}};
    world.light=(o={})=>{scene.add(new T.HemisphereLight(o.sky||'#fff4ea',o.gnd||'#c7907a',o.hi||1.05));const sun=new T.DirectionalLight(o.sun||'#fff0dc',o.si||2.2);sun.position.set(...(o.pos||[5,11,7]));sun.castShadow=G.Q.shadow();sun.shadow.mapSize.set(G.Q.map(),G.Q.map());
      const e=o.ext||9;Object.assign(sun.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:40});sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;scene.add(sun);world.sun=sun;return sun;};
    world.pick=(mesh)=>{world.carry=mesh;hero.userData.hold.add(mesh);mesh.position.set(0,0,0);};
    world.drop=()=>{const m=world.carry;world.carry=null;if(m&&m.parent)m.parent.remove(m);return m;};
    world.celebrate=(lines,onEnd)=>{if(world.cele)return;world.cele=true;world.celeT=0;[784,988,1175,1568].forEach((f,i)=>G.tone(f,.18,'triangle',.07,.12*i));
      const cols=['#ff6fae','#4fc3ff','#ffd23f','#7be07f','#b48cff','#ff9a45'];for(let i=0;i<70;i++){const p=K.mesh(new T.PlaneGeometry(.12,.07),new T.MeshStandardMaterial({color:PK(cols),side:T.DoubleSide,emissive:'#222'}),HS.x+R(-4,4),R(4,7),HS.z+R(-4,3),scene,false);conf.push({p,v:R(1,2),r:new T.Vector3(R(-5,5),R(-5,5),R(-5,5))});}
      setTimeout(()=>{if(dead)return;G.dialog(lines,{mood:'cheer',done:()=>{world.end(true);onEnd&&onEnd();cx.win();}});},2600);};
    const LV=LEVEL(world);
    hero.position.set(HS.x,0,HS.z);
    /* pull: jalar cajas */
    solids.filter(s=>s.push).forEach(s=>acts.push({label:'Jalar la caja',r:1.25,get off(){return world.cele||!!world.carry;},x:()=>s.x,z:()=>s.z,act(){const dx=HS.x-s.x,dz=HS.z-s.z;const ax=Math.abs(dx)>Math.abs(dz)?'x':'z',dir=Math.sign(ax==='x'?dx:dz);
      const hx=ax==='x'?HS.x+dir*.9:HS.x,hz=ax==='z'?HS.z+dir*.9:HS.z;const[b0,b1,b2,b3]=world.bounds;if(hx<b0+.35||hx>b1-.35||hz<b2+.35||hz>b3-.35){world.say('pullwall');return;}
      for(const q of solids){if(q===s||q.top<=HS.y+.36)continue;const b=box(q);if(hx>b.minx-.3&&hx<b.maxx+.3&&hz>b.minz-.3&&hz<b.maxz+.3){world.say('pullwall');return;}}
      const ox=HS.x,oz=HS.z;HS.x=hx;HS.z=hz;let moved=0;for(let i=0;i<9;i++){if(tryMove(s,ax,dir*.1))moved++;}if(!moved){HS.x=ox;HS.z=oz;}if(!moved)world.say('pullwall');else G.tone(160,.1,'sawtooth',.04);}}));
    /* HUD y controles */
    const obj=h('div',{class:'a3-obj'});const prompt=h('div',{class:'a3-prompt'});wrap.append(obj,prompt);
    const joy=h('div',{class:'a3-joy'},h('div',{class:'a3-knob'}));const bA=h('button',{class:'a3-btn a'},'Acción'),bB=h('button',{class:'a3-btn b'},'Saltar');wrap.append(joy,bA,bB);
    let jv={x:0,y:0},jid=null,j0=null,jLast=0;const knob=joy.firstChild,cv=rd.domElement;
    /* joystick a prueba de trabas: se suelta con cualquier señal de que el dedo ya no está */
    const jReset=()=>{jid=null;j0=null;jv={x:0,y:0};knob.style.transform='';joy.classList.remove('on');};
    cv.addEventListener('pointerdown',e=>{if(jid!==null&&performance.now()-jLast<400&&e.pointerId!==jid)return;const r=wrap.getBoundingClientRect();jid=e.pointerId;jLast=performance.now();j0=[e.clientX,e.clientY];joy.style.left=(e.clientX-r.left-55)+'px';joy.style.top=(e.clientY-r.top-55)+'px';joy.classList.add('on');try{cv.setPointerCapture(e.pointerId);}catch(_){}});
    const jMove=e=>{if(e.pointerId!==jid)return;if(e.pointerType!=='touch'&&e.buttons===0){jReset();return;}jLast=performance.now();let dx=e.clientX-j0[0],dy=e.clientY-j0[1];const L=Math.hypot(dx,dy),mx=45;if(L>mx){dx*=mx/L;dy*=mx/L;}knob.style.transform=`translate(${dx}px,${dy}px)`;jv={x:dx/mx,y:dy/mx};if(L<6)jv={x:0,y:0};};
    const jEnd=e=>{if(e.pointerId!==jid)return;jReset();};
    cv.addEventListener('pointermove',jMove);
    ['pointerup','pointercancel'].forEach(ev=>window.addEventListener(ev,jEnd,true));cv.addEventListener('lostpointercapture',jEnd);
    const jTouch=e=>{if(jid!==null&&e.touches&&e.touches.length===0)jReset();};document.addEventListener('touchend',jTouch,true);document.addEventListener('touchcancel',jTouch,true);
    const jBlur=()=>jReset();window.addEventListener('blur',jBlur);document.addEventListener('visibilitychange',jBlur);
    cleanup.push(()=>{['pointerup','pointercancel'].forEach(ev=>window.removeEventListener(ev,jEnd,true));document.removeEventListener('touchend',jTouch,true);document.removeEventListener('touchcancel',jTouch,true);window.removeEventListener('blur',jBlur);document.removeEventListener('visibilitychange',jBlur);});
    /* botón para soltar el joystick a mano */
    const bR=h('button',{class:'a3-reset',title:'Soltar el joystick'},'⟲');bR.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();jReset();Object.keys(keysRef).forEach(k=>keysRef[k]=0);HS.kb=null;G.tone(660,.05,'triangle',.04);});wrap.append(bR);
    let keysRef={};
    const keys=keysRef;const kd=e=>{keys[e.key.toLowerCase()]=1;if(e.key===' '){jump();e.preventDefault();}if(e.key==='Enter'||e.key.toLowerCase()==='e')act();};const ku=e=>{keys[e.key.toLowerCase()]=0;};
    addEventListener('keydown',kd);addEventListener('keyup',ku);cleanup.push(()=>{removeEventListener('keydown',kd);removeEventListener('keyup',ku);});
    bB.addEventListener('pointerdown',e=>{e.preventDefault();jump();});bA.addEventListener('pointerdown',e=>{e.preventDefault();act();});
    world.bot={move:(x,y)=>{jv={x,y};},jump:()=>jump(),act:()=>act()};
    function jump(){if(G.paused||!running||!HS.ground||world.cele||HS.stun>0)return;HS.vy=7.4;HS.ground=false;G.tone(520,.08,'triangle',.06);G.tone(760,.06,'triangle',.05,.05);LV.onJump&&LV.onJump();}
    let near=null;function act(){if(G.paused||!running)return;if(near){near.act();G.tone(660,.06,'triangle',.06);}else LV.onAct&&LV.onAct();}
    world.setObj=t=>{obj.textContent=t;};
    let running=false,last=0,t=0,raf=0,ended=false,timeLeft=LV.time,secShown=-1;
    const veil=h('div',{class:'veil'},h('h3',{},LV.title),h('p',{},LV.blurb),h('button',{class:'btn primary',onclick:()=>{G.audio();veil.remove();running=true;LV.start&&LV.start();}},'¡Comenzar aventura!'));wrap.append(veil);
    world.end=(win,title,msg)=>{if(ended)return;ended=true;running=false;if(!win)cx.lose(title,msg);};
    world.addTime=s=>{timeLeft+=s;};world.time=()=>timeLeft;
    const cpos=new T.Vector3(HS.x,7.5,HS.z+8.5),look=new T.Vector3(),_v1=new T.Vector3(),_v2=new T.Vector3();
    function tryMove(s,ax,step){const o={...s};o[ax]+=step;const b=box(o);const[b0,b1,b2,b3]=world.bounds;if(b.minx<b0||b.maxx>b1||b.minz<b2||b.maxz>b3)return false;
      for(const q of solids){if(q===s||q.top<.05)continue;const c=box(q);if(b.minx<c.maxx&&b.maxx>c.minx&&b.minz<c.maxz&&b.maxz>c.minz)return false;}
      s[ax]+=step;s.mesh&&(s.mesh.position[ax]+=step);s.onMove&&s.onMove();return true;}
    world.tryMove=tryMove;
    function physics(dt){let mx=jv.x+((keys.d||keys.arrowright)?1:0)-((keys.a||keys.arrowleft)?1:0),mz=jv.y+((keys.s||keys.arrowdown)?1:0)-((keys.w||keys.arrowup)?1:0);
      const L=Math.hypot(mx,mz);if(L>1){mx/=L;mz/=L;}if(world.cele||HS.stun>0||(LV.lock&&LV.lock())){mx=mz=0;}const sp=(LV.speed||4.3)*Math.min(1,L)*(world.carry?.85:1);
      let nx=HS.x+mx*sp*dt,nz=HS.z+mz*sp*dt;const f=LV.force?LV.force(dt):null;if(f){nx+=f.x*dt;nz+=f.z*dt;}
      if(HS.kb){nx+=HS.kb.x*dt;nz+=HS.kb.z*dt;HS.kb.x*=.9;HS.kb.z*=.9;}
      const r=.32;let pushing=false;
      for(const s of solids){if(s.top<=HS.y+.36)continue;const b=box(s);const cx2=CL(nx,b.minx,b.maxx),cz2=CL(nz,b.minz,b.maxz);let dx=nx-cx2,dz=nz-cz2;const dd=Math.hypot(dx,dz);
        if(dd<r){if(s.push&&HS.ground&&L>.5&&!world.carry){const ax=Math.abs(mx)>Math.abs(mz)?'x':'z';const dir=ax==='x'?Math.sign(mx):Math.sign(mz);pushing=true;HS.push+=dt;
            if(HS.push>.22){if(tryMove(s,ax,2.1*dt*dir)&&Math.random()<.04)G.tone(140,.08,'sawtooth',.03);}}
          if(dd<1e-6){dx=nx-s.x;dz=nz-s.z;const q=Math.hypot(dx,dz)||1;dx/=q;dz/=q;nx=cx2+dx*r;nz=cz2+dz*r;}else{nx=cx2+dx/dd*r;nz=cz2+dz/dd*r;}}}
      if(!pushing)HS.push=0;
      const[b0,b1,b2,b3]=world.bounds;nx=CL(nx,b0+r,b1-r);nz=CL(nz,b2+r,b3-r);HS.spd=L;
      if(L>.05&&!world.cele)HS.face=Math.atan2(mx,mz);HS.x=nx;HS.z=nz;
      HS.vy-=20*dt;HS.y+=HS.vy*dt;let gnd=0;for(const s of solids){const b=box(s);if(nx>b.minx-.15&&nx<b.maxx+.15&&nz>b.minz-.15&&nz<b.maxz+.15&&s.top<=HS.y+.38&&s.top>gnd)gnd=s.top;}
      if(HS.y<=gnd){if(!HS.ground&&HS.vy<-6)G.tone(220,.05,'sine',.05);HS.y=gnd;HS.vy=0;HS.ground=true;}else if(HS.y>gnd+.05)HS.ground=false;
      HS.mode=HS.stun>0?'scared':!HS.ground?'air':pushing&&HS.push>.22?'push':world.carry?'carry':L>.1?'walk':'idle';}
    function frame(ts){raf=requestAnimationFrame(frame);if(document.hidden){last=ts;return;}const real=Math.min(.25,(ts-(last||ts))/1000);last=ts;qMeter(real);
      // pasos fijos: en celulares lentos el juego no se pone en cámara lenta
      const nSub=Math.max(1,Math.ceil(real/.04)),dt=real/nSub;let live=false;for(let si=0;si<nSub;si++){t+=dt;
      live=running&&!G.paused&&!ended;
      if(live){HS.stun=Math.max(0,HS.stun-dt);physics(dt);if(!world.cele){timeLeft-=dt;const sec=Math.ceil(timeLeft);if(sec!==secShown){secShown=sec;cx.say(LV.status()+` · ⏱ ${fmt(timeLeft)}`);if(sec===60)G.watch('time60');}
        if(timeLeft<=0){world.end(false,'Se acabó el tiempo',LV.timeout());}}else{world.celeT+=dt;HS.face=Math.sin(world.celeT*3)*.6;}}
      if(LV.update)LV.update(dt,t,live);}
      hero.position.set(HS.x,HS.y,HS.z);const df=((HS.face-hero.rotation.y+Math.PI*3)%TT)-Math.PI;hero.rotation.y+=df*Math.min(1,dt*12);
      K.animHero(hero,t,world.cele?'dance':HS.mode,HS.spd);if(world.carry){world.carry.rotation.y+=dt*1.5;}
      near=null;if(live&&!world.cele){let bd=1e9;for(const a of acts){if(a.off)continue;const q=Math.hypot(a.x()-HS.x,a.z()-HS.z);if(q<(a.r||1.2)&&q<bd&&Math.abs((a.y?a.y():0)-HS.y)<1.4){bd=q;near=a;}}}
      prompt.textContent=near?near.label:'';prompt.classList.toggle('on',!!near);bA.classList.toggle('on',!!near);
      sparks.forEach(s=>{s.v.y-=9*dt;s.s.position.addScaledVector(s.v,dt);s.l-=dt*1.4;s.s.material.opacity=Math.max(0,s.l);});for(let i=sparks.length-1;i>=0;i--)if(sparks[i].l<=0){scene.remove(sparks[i].s);sparks.splice(i,1);}
      conf.forEach(c=>{c.p.position.y-=c.v*dt;c.p.rotation.x+=c.r.x*dt;c.p.rotation.y+=c.r.y*dt;if(c.p.position.y<0)c.p.position.y=R(4,6);});
      const tg=world.cele?{x:HS.x+Math.sin(world.celeT*.5)*1.2,z:HS.z+.6,d:.85}:(LV.camTarget?LV.camTarget():null);const cxT=tg?tg.x:HS.x,czT=tg?tg.z:HS.z,dist=tg?tg.d:(LV.camDist||1);
      _v1.set(cxT,6.6*dist+HS.y*.5,czT+7.6*dist);cpos.lerp(_v1,Math.min(1,real*3));cam.position.copy(cpos);_v2.set(cxT,HS.y*.6+.6,czT);look.lerp(_v2,Math.min(1,real*5));cam.lookAt(look);
      rd.render(scene,cam);}
    raf=requestAnimationFrame(frame);cleanup.push(()=>cancelAnimationFrame(raf));
    world.LV=LV;if(window.__A3)window.__A3.w=world;
  }
}
G.mount3D=mount3D;
})();
