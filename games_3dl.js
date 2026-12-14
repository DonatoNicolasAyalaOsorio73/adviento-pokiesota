/* ===== AVENTURAS 3D · niveles (días 6, 9, 11, 14 y 19) ===== */
(function(){
const{CL,R,PK,TT}=G.A3;
const near2=(a,b,c,d)=>Math.hypot(a-c,b-d);
function floorWood(w){return w.canvasTex(512,512,(c,W,H)=>{for(let i=0;i<8;i++){const y=i*H/8;c.fillStyle=['#d9a273','#cf9466','#dda97c','#c98d5f'][i%4];c.fillRect(0,y,W,H/8);c.fillStyle='rgba(90,50,20,.25)';c.fillRect(0,y,W,2);
  const off=(i%2)*W/2;c.fillRect(off,y,2,H/8);c.fillRect((off+W/2)%W,y,2,H/8);for(let k=0;k<14;k++){c.strokeStyle='rgba(120,70,30,.12)';c.beginPath();c.moveTo(Math.random()*W,y+Math.random()*H/8);c.lineTo(Math.random()*W,y+Math.random()*H/8);c.stroke();}}},[3,3]);}
function snowTex(w,rep=4,base='#f4f8ff'){return w.canvasTex(256,256,(c,W,H)=>{c.fillStyle=base;c.fillRect(0,0,W,H);for(let i=0;i<500;i++){c.fillStyle=`rgba(${150+Math.random()*60|0},${180+Math.random()*50|0},255,${Math.random()*.12})`;c.beginPath();c.arc(Math.random()*W,Math.random()*H,Math.random()*6,0,7);c.fill();}},[rep,rep]);}
function ground(w,size,tex,col='#ffffff'){const{T,mesh,M,rbox}=w;const f=mesh(new T.PlaneGeometry(size,size),new T.MeshStandardMaterial({map:tex,color:col,roughness:.95}),0,0,0,w.scene,false);f.rotation.x=-Math.PI/2;mesh(rbox(size+.4,.5,size+.4,.12),M('#d8e4f5'),0,-.26,0,w.scene,false);return f;}
const spool=(w,col,x,y,z)=>{const{T,M,mesh,grp}=w;const g=grp(x,y,z);mesh(new T.CylinderGeometry(.16,.16,.05,20),M('#c98a5e'),0,.14,0,g);mesh(new T.CylinderGeometry(.16,.16,.05,20),M('#c98a5e'),0,-.14,0,g);mesh(new T.CylinderGeometry(.13,.13,.24,20),M(col,{roughness:.9}),0,0,0,g);g.add(w.glow(col,1));return g;};
function capMesh(w,col='#8ec5f0'){const{T,M,mesh,grp}=w;const g=grp();mesh(new T.SphereGeometry(.34,28,16,0,TT,0,Math.PI/2),M(col,{roughness:.8}),0,0,0,g);const br=mesh(new T.CylinderGeometry(.3,.3,.035,28,1,false,-Math.PI/2,Math.PI),M(col,{roughness:.8}),0,.01,.18,g);br.scale.set(1,1,1.3);
  mesh(new T.SphereGeometry(.04,12,8),M(col),0,.34,0,g);const sh=new T.Shape();sh.moveTo(0,-.05);sh.bezierCurveTo(-.12,.02,-.06,.1,0,.05);sh.bezierCurveTo(.06,.1,.12,.02,0,-.05);const hm=new T.Mesh(new T.ShapeGeometry(sh,8),M('#ffffff',{roughness:.9}));hm.position.set(0,.16,.3);hm.rotation.x=-.5;g.add(hm);return g;}
function hoverLabel(){}

/* =================== DÍA 6 · El taller de los cartuchos mágicos =================== */
function level6(w){const{T,scene,M,mesh,grp,rbox,sph,lathe,canvasTex,solid,acts,HS,cx}=w;const opts=cx.opts||{};
  scene.background=new T.Color('#f7d9e4');scene.fog=new T.Fog('#f7d9e4',16,30);w.light({});
  const lamp=new T.PointLight('#ffc98a',6,9,1.6);lamp.position.set(-3.2,2.4,-4.2);scene.add(lamp);
  const floor=mesh(new T.PlaneGeometry(12,12),new T.MeshStandardMaterial({map:floorWood(w),roughness:.7}),0,0,0,scene,false);floor.rotation.x=-Math.PI/2;mesh(rbox(12.4,.5,12.4,.12),M('#b67b52'),0,-.26,0,scene,false);
  const paper=canvasTex(512,512,(c,W,H)=>{c.fillStyle='#ffe6ef';c.fillRect(0,0,W,H);for(let x=0;x<W;x+=64){c.fillStyle='#ffd3e2';c.fillRect(x,0,28,H);}c.fillStyle='rgba(255,255,255,.7)';for(let y=20;y<H;y+=64)for(let x=46;x<W;x+=64){c.beginPath();c.arc(x,y,5,0,7);c.fill();}},[4,1.2]);
  const wm=new T.MeshStandardMaterial({map:paper,roughness:.9});mesh(new T.BoxGeometry(12.4,4,.3),wm,0,2,-6.15);mesh(new T.BoxGeometry(.3,4,12.4),wm,-6.15,2,0);
  mesh(rbox(12.4,.35,.4,.08),M('#ffffff'),0,.17,-5.95);mesh(rbox(.4,.35,12.4,.08),M('#ffffff'),-5.95,.17,0);
  mesh(rbox(2.2,1.6,.12,.08),M('#ffffff'),2.2,2.5,-5.95);mesh(new T.PlaneGeometry(1.9,1.3),new T.MeshStandardMaterial({color:'#bfe8ff',emissive:'#9fd8ff',emissiveIntensity:.6}),2.2,2.5,-5.88,scene,false);
  const rugT=canvasTex(256,256,(c,W,H)=>{c.fillStyle='#ff9ec8';c.beginPath();c.ellipse(W/2,H/2,W/2-4,H/2-4,0,0,7);c.fill();c.strokeStyle='#ffffff';c.lineWidth=10;c.beginPath();c.ellipse(W/2,H/2,W/2-26,H/2-26,0,0,7);c.stroke();c.fillStyle='#ffd23f';for(let i=0;i<10;i++){const a=i/10*7;c.beginPath();c.arc(W/2+Math.cos(a)*70,H/2+Math.sin(a)*70,9,0,7);c.fill();}});
  const rug=mesh(new T.CircleGeometry(2.2,48),new T.MeshStandardMaterial({map:rugT,roughness:1,transparent:true}),0,.012,1,scene,false);rug.rotation.x=-Math.PI/2;
  const tableTop=M('#c98a5e',{roughness:.5}),legM=M('#a86d44');
  const mkTable=(x,z,tw,td,hh)=>{const g=grp(x,0,z);mesh(rbox(tw,.14,td,.05),tableTop,0,hh-.07,0,g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>mesh(rbox(.14,hh-.14,.14,.04),legM,a*(tw/2-.15),(hh-.14)/2,b*(td/2-.15),g));return g;};
  mkTable(0,-4.2,3.2,1.4,.98);solid(0,-4.2,3.2,1.4,.98);
  const caseG=grp(0,.98,-4.2);mesh(rbox(1.7,.16,.9,.06),M('#ffffff',{roughness:.3}),0,.08,0,caseG);const slots=[];
  for(let r=0;r<3;r++)for(let k=0;k<8;k++)slots.push(mesh(rbox(.15,.05,.2,.02),M('#e6dff5',{roughness:.4}),-.7+k*.2,.18,-.25+r*.25,caseG,false));
  const lid=mesh(rbox(1.72,.06,.92,.03),new T.MeshPhysicalMaterial({color:'#ffd6ec',transparent:true,opacity:.55,roughness:.05}),0,.62,-.42,caseG);lid.rotation.x=-1.2;
  const shelf=grp(-5.45,0,-1.2);[0,.75,1.5,2.25].forEach(y=>mesh(rbox(.9,.1,2.6,.04),M('#e8b98f'),0,y+.05,0,shelf));[-1.25,1.25].forEach(z=>mesh(rbox(.9,2.35,.1,.04),M('#d9a273'),0,1.17,z,shelf));
  for(let i=0;i<6;i++)mesh(new T.CylinderGeometry(.14,.14,.32,18),M(PK(['#ff7aa8','#7ad1ff','#ffd23f','#9be37a','#c49cff']),{roughness:.85}),0,.27+Math.floor(i/2)*.75,-.8+(i%2)*.9,shelf);
  solid(-5.45,-1.2,.9,2.6,2.35);
  const ward=grp(4.7,0,-4.9);mesh(rbox(1.8,2.35,1,.08),M('#f4c9d8'),0,1.175,0,ward);mesh(rbox(.06,1.9,.04,.02),M('#ffffff'),0,1.2,.51,ward);[-1,1].forEach(s=>mesh(sph(.06),M('#ffd23f',{metalness:.6,roughness:.3}),s*.18,1.2,.53,ward));solid(4.7,-4.9,1.8,1,2.35);
  mkTable(-3.2,-4.8,1.8,1,.95);solid(-3.2,-4.8,1.8,1,.95);const mach=grp(-3.6,.95,-4.95);[[.8,.25,.4,0,.125,0],[.2,.5,.35,.28,.45,0],[.7,.18,.32,0,.68,0]].forEach(([a,b,c2,x,y,z])=>mesh(rbox(a,b,c2,.07),M('#ff8fb8',{roughness:.35}),x,y,z,mach));
  const dr=grp(2.4,0,-5.5);mesh(rbox(1.7,1.05,.8,.06),M('#e8b98f'),0,.525,0,dr);const drawers=[0,1,2].map(i=>{const d=grp(-.55+i*.55,.52,.34,dr);mesh(rbox(.5,.7,.16,.04),M('#f7d2a8'),0,0,0,d);mesh(sph(.05),M('#ffd23f',{metalness:.6,roughness:.3}),0,.05,.1,d);return d;});solid(2.4,-5.5,1.7,.8,1.05);
  const sofa=grp(4.9,0,1.2);const sm=M('#8fd3c7',{roughness:.9});mesh(rbox(1.3,.45,2.8,.14),sm,0,.32,0,sofa);mesh(rbox(.4,.95,2.8,.16),sm,.45,.6,0,sofa);[-1,1].forEach(s=>mesh(rbox(1.3,.7,.35,.15),sm,0,.45,s*1.35,sofa));
  const cush=[-1,1].map(s=>mesh(rbox(.9,.22,1.1,.1),M('#b6e8de',{roughness:.95}),-.05,.66,s*.6,sofa));solid(4.9,1.2,1.3,2.8,.6);
  const crateM=M('#c98a5e',{roughness:.75});const mkCrate=(x,z)=>{const s=solid(x,z,1,1,1,{push:true});const g=grp(x,0,z);mesh(rbox(1,1,1,.07),crateM,0,.5,0,g);[-1,1].forEach(a=>{mesh(rbox(1.02,.12,.12,.03),M('#a86d44'),0,.5+a*.35,.46,g);mesh(rbox(1.02,.12,.12,.03),M('#a86d44'),0,.5+a*.35,-.46,g);});s.mesh=g;return s;};
  mkCrate(-3.3,-1.1);mkCrate(4.7,-2.4);
  const plant=(x,z)=>{const g=grp(x,0,z);mesh(lathe([[0,0],[.28,0],[.33,.45],[0,.45]]),M('#ffffff',{roughness:.4}),0,0,0,g);for(let i=0;i<7;i++){const l=mesh(sph(.22,16,12),M('#5fbf6a',{roughness:.8}),Math.cos(i)*.16,.62+Math.sin(i*2)*.1,Math.sin(i)*.16,g);l.scale.set(.6,1.3,.6);l.rotation.z=Math.cos(i)*.5;}solid(x,z,.6,.6,.45);};
  plant(-5.3,5.2);plant(5.3,-1.0);
  [[1.6,3.8,'#ff7aa8'],[-3.6,2.8,'#7ad1ff'],[3.4,4.6,'#ffd23f']].forEach(([x,z,c])=>mesh(sph(.2),M(c,{roughness:.95}),x,.2,z));
  const fairy=w.makeFairy('#c49cff');fairy.position.set(-1.6,0,-2.8);scene.add(fairy);
  const BC=['#ff6fae','#4fc3ff','#ffd23f','#7be07f','#b48cff','#ff9a45'];
  const beads=[];const mkBead=(x,y,z,i,hidden=false)=>{const g=grp(x,y,z);const m=grp(0,0,0,g);mesh(rbox(.3,.36,.07,.03),new T.MeshPhysicalMaterial({color:BC[i%6],roughness:.2,clearcoat:1,clearcoatRoughness:.1,emissive:BC[i%6],emissiveIntensity:.15}),0,0,0,m);mesh(rbox(.22,.16,.02,.01),M('#ffffff',{roughness:.4}),0,.04,.04,m);mesh(rbox(.18,.05,.03,.01),M('#c9a227',{metalness:.8,roughness:.25}),0,-.17,0,m);
    const hl=w.glow(BC[i%6],.9);g.add(hl);const b={g,m,hl,x,y,z,got:false,hidden,ph:Math.random()*6,col:BC[i%6]};g.visible=!hidden;beads.push(b);return b;};
  [[1.6,.35,1.7],[-1.2,.35,3.8],[3.9,.35,4.8],[-4.6,.35,4.6],[5.6,.35,-.4]].forEach((p,i)=>mkBead(...p,i));
  mkBead(-5.45,2.65,-1.8,5);mkBead(-5.45,2.65,-.6,6);mkBead(4.7,2.65,-4.9,7);mkBead(-2.8,1.3,-4.6,8);
  const drawerBead=[mkBead(1.85,.9,-4.9,9,true),null,mkBead(2.95,.9,-4.9,10,true)],cushBead=[mkBead(4.85,.95,.6,11,true),null];
  const NB=beads.length;
  const cat=w.makeCat();cat.visible=false;scene.add(cat);const CS={x:5,z:4.5,stam:3,rest:0,on:false,caught:false,face:0};
  let got=0,gold=false,hintN=0,drawerOpen=[0,0,0],cushUp=[0,0],shelfSaid=false,pranked=false,idleT=0,lastHit=0;
  const say=w.say;
  const pick=(b)=>{b.got=true;b.g.visible=false;got++;w.burst(b.g.position,b.col);G.tone(880,.08,'sine',.07);G.tone(1180,.1,'sine',.06,.07);say('bead',{n:got});
    if(got>=6&&!CS.on)catWakes();if(got===NB)w.setObj(gold?'Lleva todos los cartuchos al estuche de la mesa':'Atrapa al gato Botones: tiene el cartucho dorado');};
  function catWakes(){CS.on=true;cat.visible=true;cat.position.set(CS.x,0,CS.z);
    G.dialog([{who:'Hada de los Juegos',t:'¡Ay, no! ¿Escuchaste eso? Botones, el gato del taller, se despertó.'},{who:'Hada de los Juegos',t:'¡Tiene el cartucho dorado en la boca! Sin él, el estuche no se puede cerrar.'},'Un gato con el juego más valioso del reino. Esto se puso serio.','Persíguelo y acorrálalo en una esquina. Hasta el más escurridizo se rinde cuando se queda sin salida.'],{mood:'cheer'});
    w.setObj('Atrapa al gato Botones y recoge los cartuchos que faltan');}
  acts.push({label:'Hablar con la Hada',x:()=>fairy.position.x,z:()=>fairy.position.z,r:1.5,act(){const L=[
      [{who:'Hada de los Juegos',t:'Algunos cartuchos saltaron a lo alto del estante y del ropero. Empuja una caja hasta el mueble, súbete y salta.'},'Y si la caja queda pegada a la pared, acércate y usa «Acción» para jalarla. Las cajas también tienen sentimientos.'],
      [{who:'Hada de los Juegos',t:'Yo guardo cosas en los cajones de la cajonera. Y debajo de los cojines del sofá… a veces encuentro monedas viejísimas.'},'Revisa todo. Los cartuchos se esconden mejor que yo cuando hay que lavar platos.'],
      [{who:'Hada de los Juegos',t:'Hay un cartucho en la mesa de la máquina de coser. Se alcanza saltando.'},'Saltar: el botón que dice «Saltar». Lo digo por si acaso.'],
      [{who:'Hada de los Juegos',t:`Llevas ${got} de ${NB}. ${got>=NB?'¡Ya casi! Ve al estuche.':'Tú puedes, Pokiesota.'}`},got>=NB?'Mírala, toda una heroína. Yo la entrené. Mentira.':'Sigue buscando. Yo te miro desde aquí, comiendo queso.']];
    G.dialog(L[hintN++%L.length],{mood:'cheer'});}});
  drawers.forEach((d,i)=>acts.push({label:'Abrir cajón',x:()=>2.4-.55+i*.55,z:()=>-4.7,r:1.1,get off(){return drawerOpen[i];},act(){drawerOpen[i]=1;G.tone(300,.12,'triangle',.06);
    if(drawerBead[i]){const b=drawerBead[i];b.hidden=false;b.g.visible=true;b.g.position.set(b.x,1.3,-4.4);b.y=1.0;b.z=-4.4;b.drop=1;say('drawer_found');}else say('drawer_empty');}}));
  cush.forEach((c,i)=>acts.push({label:'Levantar cojín',x:()=>4.3,z:()=>1.2+(i?.6:-.6),r:1.1,get off(){return cushUp[i];},act(){cushUp[i]=1;G.tone(260,.12,'triangle',.06);
    if(cushBead[i]){const b=cushBead[i];b.hidden=false;b.g.visible=true;b.g.position.set(3.9,1.1,.6);b.x=3.9;b.y=.9;b.z=.6;b.drop=1;say('cushion_found');}else say('cushion_empty');}}));
  let done=false;
  acts.push({label:'Guardar en el estuche',x:()=>0,z:()=>-3.25,r:1.3,get off(){return done;},act(){
    if(got<NB||!gold){G.dialog([got<NB?`Faltan ${NB-got} cartuchos. El estuche tiene buena memoria y mala paciencia.`:'Falta el cartucho dorado. Lo tiene el gato. El gato no lo va a devolver por cariño.'],{mood:'laugh'});return;}
    if(!pranked){pranked=true;if(G.prank(['¡Uy! Se me resbaló la pata y tumbé dos cartuchos. Fue sin querer. Jijiji. Mentira, fue queriendo.','Choqué la mesa «sin querer». Dos cartuchos salieron volando. Búscalos, heroína.'],()=>{beads.filter(b=>b.got).slice(0,2).forEach(b=>{const sp=PK([[1.2,2.6],[-2.8,3.6],[2.6,3.4],[-.6,.6],[3.4,-1.2],[-3.8,1.4]]);b.got=false;b.g.visible=true;b.x=sp[0];b.z=sp[1];b.y=.35;b.g.position.set(0,1.4,-3.6);b.drop=1;got--;});w.setObj('DonaRta tumbó dos cartuchos: recógelos otra vez');}))return;}
    done=true;w.setObj('¡El estuche está completo!');
    slots.forEach((s,i)=>setTimeout(()=>{s.material=new T.MeshPhysicalMaterial({color:BC[i%6],clearcoat:1,roughness:.12,emissive:BC[i%6],emissiveIntensity:.25});s.scale.set(1,3.2,1);G.tone(700+i*25,.05,'triangle',.04);},i*70));
    w.celebrate([{who:'Hada de los Juegos',t:'¡Lo lograste! Las 24 ranuras brillan otra vez. Los cartuchos mágicos cantan cuando están juntos, ¿los oyes?'},{who:'Hada de los Juegos',t:'Este estuche es tuyo, Pokiesota. Guarda en él tus juegos favoritos… y un poquito de tu valentía.'},'Y el gato Botones prometió no volver a robar. Mentira, mañana roba otra vez. Es su trabajo.','Ahora ven a buscarme. El estuche de verdad te está esperando.']);}});
  return{title:'El taller de los cartuchos mágicos',blurb:'Explora el taller de la Hada de los Juegos, encuentra los 12 cartuchos mágicos, atrapa al gato Botones y llena el estuche antes de que se acabe el tiempo. Arrastra el dedo en la pantalla para caminar.',
    time:opts.time||420,
    start(){w.setObj('Habla con la Hada de los Juegos');G.dialog([{who:'Hada de los Juegos',t:'¡Pokiesota! Anoche el estuche mágico se abrió solo y los cartuchos de juegos salieron volando por todo mi taller.'},{who:'Hada de los Juegos',t:'Son doce, más el cartucho dorado. Si no vuelven a su estuche antes del amanecer, sus mundos se borran para siempre.'},'Arrastra el dedo para caminar, «Saltar» para saltar y «Acción» para abrir, hablar y jalar cajas. Para empujar, camina contra ellas.','Yo me quedo aquí comentando. Es mi talento. El único.'],{mood:'cheer',done:()=>w.setObj('Busca los cartuchos mágicos por el taller')});},
    status:()=>`Cartuchos ${got}/${NB}${gold?' + dorado':''}`,
    timeout:()=>`Llegaste a ${got} de ${NB} cartuchos${gold?' y el dorado':''}. Tip: empuja una caja al lado del estante o del ropero, súbete y salta. Si se pega a la pared, jálala con «Acción».`,
    update(dt,t,live){
      w.animCritter(fairy,t);fairy.lookAt(HS.x,fairy.position.y,HS.z);
      beads.forEach(b=>{if(b.got||b.hidden)return;b.ph+=dt;if(b.drop){const p=b.g.position;p.x+=(b.x-p.x)*Math.min(1,dt*4);p.z+=(b.z-p.z)*Math.min(1,dt*4);p.y+=(b.y-p.y)*Math.min(1,dt*3);if(Math.hypot(p.x-b.x,p.z-b.z)<.05&&Math.abs(p.y-b.y)<.05)b.drop=0;}
        else b.g.position.y=b.y+Math.sin(b.ph*2.4)*.08;b.m.rotation.y+=dt*2;b.hl.material.opacity=.6+Math.sin(b.ph*3)*.3;
        if(live&&Math.hypot(b.g.position.x-HS.x,b.g.position.z-HS.z)<.72&&Math.abs(b.g.position.y-(HS.y+.5))<.95)pick(b);});
      drawers.forEach((d,i)=>{d.position.z+=((drawerOpen[i]?.75:.34)-d.position.z)*Math.min(1,dt*6);});
      cush.forEach((c,i)=>{c.position.y+=((cushUp[i]?1.05:.66)-c.position.y)*Math.min(1,dt*6);c.rotation.z+=((cushUp[i]?.4:0)-c.rotation.z)*Math.min(1,dt*6);});
      if(w.cele){lid.rotation.x+=(0-lid.rotation.x)*Math.min(1,dt*2);lid.position.z+=(0-lid.position.z)*Math.min(1,dt*2);lid.position.y+=(.2-lid.position.y)*Math.min(1,dt*2);}
      if(CS.on&&!CS.caught){let sp=0;const dist=Math.hypot(CS.x-HS.x,CS.z-HS.z);
        if(live){if(CS.rest>0){CS.rest-=dt;sp=.6;}else if(dist<3.2){CS.stam-=dt;sp=5.1;if(CS.stam<=0){CS.rest=1.25;CS.stam=3;say('cat_tired');}}else{CS.stam=Math.min(3,CS.stam+dt*.8);sp=.9;}
          let best=null,bs=-1e9;for(let k=0;k<16;k++){const a=k/16*TT,nx=CS.x+Math.cos(a)*.9,nz=CS.z+Math.sin(a)*.9;if(nx<-5.6||nx>5.6||nz<-5.6||nz>5.6)continue;
            let bl=false;for(const s of w.solids){if(s.top<.4)continue;const b=w.box(s);if(nx>b.minx-.3&&nx<b.maxx+.3&&nz>b.minz-.3&&nz<b.maxz+.3){bl=true;break;}}if(bl)continue;
            const sc=(dist<3.2?Math.hypot(nx-HS.x,nz-HS.z)*2:0)+Math.cos(a-CS.face)*.6+R(0,.3);if(sc>bs){bs=sc;best=a;}}
          if(best!=null&&sp>0){CS.face=best;CS.x+=Math.cos(best)*sp*dt;CS.z+=Math.sin(best)*sp*dt;}
          if(dist<.85){CS.caught=true;gold=true;cat.userData.gold.visible=false;w.burst(new T.Vector3(CS.x,.7,CS.z),'#ffd23f');G.tone(988,.12,'sine',.08);G.tone(1319,.2,'sine',.07,.1);
            G.dialog([{who:'Hada de los Juegos',t:'¡Atrapaste a Botones! Y soltó el cartucho dorado. Está babeado, pero funciona.'},'Ese gato corrió más que yo cuando veo una escoba. Bien hecho.'],{mood:'cheer'});
            w.setObj(got>=NB?'Lleva todos los cartuchos al estuche de la mesa':'Recoge los cartuchos que faltan');}}
        cat.position.set(CS.x,0,CS.z);cat.rotation.y=Math.PI/2-CS.face;w.animCat(cat,t,sp/4);}
      else if(CS.caught){cat.position.set(CS.x,0,CS.z);w.animCat(cat,t,0);cat.rotation.y+=dt*.3;}
      if(live&&HS.spd<.05){idleT+=dt;if(idleT>14){idleT=0;say('idle');}}else idleT=0;
      if(live&&HS.y>2.2&&!shelfSaid){shelfSaid=true;say('high');}
      if(live&&HS.mode==='push'&&t-lastHit>8){lastHit=t;say('push');}},
    _dbg:{beads,CS,get got(){return got;},get gold(){return gold;}}};}

/* =================== DÍA 9 · La gorra y el Viento del Norte =================== */
function level9(w){const{T,scene,M,mesh,grp,rbox,sph,solid,acts,HS,cx}=w;const opts=cx.opts||{};
  w.bounds=[-9,9,-9,9];HS.x=0;HS.z=5;w.camDist=1.05;
  scene.background=new T.Color('#cfe4ff');scene.fog=new T.Fog('#cfe4ff',18,36);w.light({sky:'#eef6ff',gnd:'#c9d6ea',sun:'#fff3e2',si:2.1,ext:12,pos:[6,12,8]});
  ground(w,19,snowTex(w,5));
  const stone=w.canvasTex(256,256,(c,W,H)=>{c.fillStyle='#e9e1ee';c.fillRect(0,0,W,H);for(let y=0;y<H;y+=32)for(let x=(y/32%2)*20;x<W;x+=40){c.fillStyle=`hsl(${280+Math.random()*30},18%,${78+Math.random()*10}%)`;c.beginPath();c.roundRect(x+2,y+2,36,28,8);c.fill();}},[3,3]);
  const plaza=mesh(new T.CircleGeometry(6.5,64),new T.MeshStandardMaterial({map:stone,roughness:.9}),0,.01,0,scene,false);plaza.rotation.x=-Math.PI/2;
  mesh(new T.CylinderGeometry(1.6,1.75,.6,48),M('#d9d2e6'),0,.3,0);const water=mesh(new T.CylinderGeometry(1.4,1.4,.05,48),new T.MeshStandardMaterial({color:'#8fd8ff',emissive:'#5fb8ff',emissiveIntensity:.35,roughness:.1}),0,.56,0,scene,false);
  mesh(rbox(.8,1.5,.8,.08),M('#cfc6de'),0,.75,0);mesh(sph(.25),M('#ffd23f',{metalness:.5,roughness:.3}),0,1.6,0);solid(0,0,3.2,3.2,.6);solid(0,0,.8,.8,1.5);
  w.house(-6,-7.6,'#ffd6e0','#e85d75');w.house(0,-7.9,'#d6ecff','#5b86e0');w.house(6,-7.6,'#fff0c9','#e8a23d');[-6,0,6].forEach(x=>solid(x,x===0?-7.9:-7.6,3,2.6,3.8));
  [[-8,3],[8,2],[-8.2,-3],[8.1,-4],[-4,8],[4.5,8.2],[8,7]].forEach(([x,z])=>{w.pine(x,z,1);solid(x,z,.6,.6,3);});
  const lamps=[[-4,2.5],[4,2.5],[-4,-4],[4,-4.5]];lamps.forEach(([x,z])=>{mesh(new T.CylinderGeometry(.07,.09,2.8,10),M('#3a3550',{metalness:.5,roughness:.4}),x,1.4,z);mesh(sph(.2),new T.MeshStandardMaterial({color:'#fff1b8',emissive:'#ffcf6b',emissiveIntensity:1.2}),x,2.9,z,scene,false);const g=w.glow('#ffd58a',1.4);g.position.set(x,2.9,z);scene.add(g);solid(x,z,.3,.3,3);});
  const kiosk=grp(5,0,-3);mesh(rbox(2.2,2.4,1.4,.1),M('#ffb3c8'),0,1.2,0,kiosk);mesh(rbox(2.5,.2,1.7,.08),M('#ff5a8a'),0,2.45,0,kiosk);mesh(rbox(1.6,.6,.1,.04),new T.MeshStandardMaterial({color:'#fff6d0',emissive:'#ffe08a',emissiveIntensity:.4}),0,1.6,.72,kiosk);solid(5,-3,2.2,1.4,2.45);
  mesh(rbox(1,1.6,1,.07),M('#c98a5e',{roughness:.8}),3.4,.8,-3);solid(3.4,-3,1,1,1.6);mesh(new T.CylinderGeometry(.38,.38,.8,24),M('#a86d44'),2.5,.4,-3);solid(2.5,-3,.8,.8,.8);
  mesh(rbox(1.7,.15,.6,.05),M('#c98a5e'),-6,.48,4);[-.7,.7].forEach(dx=>mesh(rbox(.12,.42,.5,.03),M('#5a4a6a'),-6+dx,.21,4));solid(-6,4,1.7,.6,.55);
  const snowmen=[[-2.2,6.8],[2.6,7],[6.6,5.2]].map(([x,z],i)=>{const g=grp(x,0,z);mesh(sph(.5),M('#ffffff',{roughness:1}),0,.5,0,g);mesh(sph(.36),M('#ffffff',{roughness:1}),0,1.15,0,g);mesh(sph(.26),M('#ffffff',{roughness:1}),0,1.65,0,g);
    const nose=mesh(new T.ConeGeometry(.05,.22,10),M('#ff8a3d'),0,1.65,.3,g);nose.rotation.x=Math.PI/2;[-1,1].forEach(s=>mesh(sph(.035),M('#2a2238'),s*.09,1.72,.23,g));mesh(new T.TorusGeometry(.3,.07,10,24),M(['#ff5a6e','#4fc3ff','#9be37a'][i]),0,1.38,0,g).rotation.x=Math.PI/2;solid(x,z,1,1,1.9);return{g,checked:false,has:i===1};});
  const topo=w.makeCritter({kind:'mole',col:'#8a6a5a',belly:'#e8cdb8',ears:'round',snout:'long',snoutCol:'#f5c6c6',nose:'#ff7d97',glasses:true,scarf:'#4fc3ff',apron:'#5b86e0'});topo.position.set(2,0,3.4);
  const kid=w.makeCritter({kind:'mole',col:'#a6806b',belly:'#f0d6c2',ears:'round',snout:'long',snoutCol:'#f5c6c6',s:.72,hat:'santa'});kid.position.set(-3.2,0,4.4);
  const COLS=['#ff6fae','#ffd23f','#7be07f','#b48cff'];
  const threads=[{x:0,y:1.85,z:0},{x:5,y:2.75,z:-3},{x:-6.3,y:1.75,z:4}].map((p,i)=>({...p,g:spool(w,COLS[i],p.x,p.y,p.z),got:false,ph:i}));
  let nT=0,kidState=0,phase='threads',catches=0,hintN=0;
  const cloud=w.makeCloud();cloud.visible=false;const capG=capMesh(w);capG.position.set(0,-1.2,0);capG.scale.set(1.2,1.2,1.2);cloud.add(capG);
  const CL2={a:0,mode:'fly',t:0,x:0,z:0,y:5,tx:0,tz:0,hover:2.8};
  const gust={t:4,on:0,x:0,z:0,str:0};const streaks=[];for(let i=0;i<26;i++){const m=mesh(new T.BoxGeometry(.6,.02,.02),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0}),0,R(.3,3),0,scene,false);streaks.push(m);}
  const say=w.say;
  const gotThread=(i)=>{nT++;G.tone(880,.08,'sine',.07);G.tone(1180,.1,'sine',.06,.07);say('thread',{n:nT});if(nT>=4)w.setObj('Lleva los 4 hilos al Sastre Topo');};
  acts.push({label:'Hablar con el Sastre Topo',x:()=>topo.position.x,z:()=>topo.position.z,r:1.6,act(){
    if(phase==='threads'&&nT>=4){phase='wind';cloud.visible=true;CL2.x=0;CL2.z=-6;
      G.dialog([{who:'Sastre Topo',t:'¡Cuatro hilos de colores! Con esto tejo la red más fina del pueblo… listo. ¡Toma!'},{who:'Sastre Topo',t:'Cuando el Viento del Norte baje a husmear junto a los faroles, corre debajo y salta. ¡La red atrapará la gorra!'},'El viento es travieso, pero tú eres más terca. Eso es un halago. Creo.'],{mood:'cheer'});
      w.setObj('Atrapa la gorra: cuando la nube baje, ponte debajo y salta (0/3)');return;}
    const L=phase==='threads'?[[{who:'Sastre Topo',t:'Necesito cuatro hilos de colores para tejer una red. Uno quedó sobre la estatua de la fuente.'},'La fuente tiene un borde. El borde sirve para saltar. Los bordes son tus amigos.'],
      [{who:'Sastre Topo',t:'Otro hilo voló al techo del quiosco rosado. Dicen que con el barril y la caja se llega.'},'Brinca de cosita en cosita. Como una cabra con capucha.'],
      [{who:'Sastre Topo',t:'Mi sobrino Topín tiene el hilo verde, pero está triste: perdió su botón dorado.'},'Los niños topo pierden todo. Los adultos topo también. Es genético.'],
      [{who:'Sastre Topo',t:'Y vi un hilo colgado cerca de la banca, junto al pino.'},`Llevas ${nT} de 4. ${nT>=3?'Ya casi.':'Sin presión. Bueno, con un poquito.'}`]]:[[{who:'Sastre Topo',t:'¡Debajo de la nube, cuando baje! ¡Y salta!'}]];
    G.dialog(L[hintN++%L.length],{mood:'cheer'});}});
  acts.push({label:'Hablar con Topín',x:()=>kid.position.x,z:()=>kid.position.z,r:1.4,get off(){return kidState===2;},act(){
    if(kidState===0){kidState=1;G.dialog([{who:'Topín',t:'Buaaa… perdí mi botón dorado jugando con los muñecos de nieve. Si me lo encuentras, te doy mi hilo verde.'},'Revisa los muñecos de nieve. Con cuidado, que tienen cara de juzgar.'],{mood:'cheer'});w.setObj('Busca el botón dorado de Topín en los muñecos de nieve');}
    else if(kidState===1&&haveButton){kidState=2;gotThread(3);w.burst(new T.Vector3(kid.position.x,1.2,kid.position.z),'#7be07f');G.dialog([{who:'Topín',t:'¡Mi botón! ¡Gracias, gracias! Toma el hilo verde. Y un abrazo de topo, que es más apretado.'}],{mood:'cheer'});if(nT<4)w.setObj('Busca los hilos que faltan');}
    else G.dialog([{who:'Topín',t:'¿Ya lo encontraste? Era dorado y brillante, como una monedita.'}],{mood:'cheer'});}});
  let haveButton=false;
  snowmen.forEach((s,i)=>acts.push({label:'Revisar muñeco de nieve',x:()=>s.g.position.x,z:()=>s.g.position.z+.7,r:1.2,get off(){return s.checked||kidState===0;},act(){s.checked=true;G.tone(320,.1,'triangle',.06);
    if(s.has){haveButton=true;w.burst(new T.Vector3(s.g.position.x,1.2,s.g.position.z+.5),'#ffd23f');say('button_found');w.setObj('Devuélvele el botón a Topín');}else say('snowman_empty');}}));
  acts.push({label:'¡Atrapar la gorra!',x:()=>CL2.x,z:()=>CL2.z,r:1.1,get off(){return !(phase==='wind'&&CL2.mode==='hover');},act(){if(HS.y<.3&&Math.hypot(CL2.x-HS.x,CL2.z-HS.z)<1.1)tryCatch(true);}});
  function tryCatch(){if(phase!=='wind'||CL2.mode!=='hover')return;catches++;G.tone(988,.12,'sine',.08);w.burst(new T.Vector3(CL2.x,1.6,CL2.z),'#8ec5f0',20);
    if(catches>=3){phase='done';cloud.userData.gone=1;w.drop&&0;capG.parent.remove(capG);HS.ghat=1;const c=capMesh(w);c.scale.set(1.15,1.15,1.15);c.position.set(0,-.06,.02);w.hero.userData.hat.add(c);
      w.setObj('¡Recuperaste la gorra!');w.celebrate([{who:'Sastre Topo',t:'¡La gorra bordada volvió a casa! Y mira el perrito del bordado: hasta parece que sonríe.'},{who:'Sastre Topo',t:'Es tuya, Pokiesota. Te queda mejor que al viento, eso seguro.'},'El Viento del Norte se fue llorando nieve. Bueno, nevando. Es lo mismo.','Ven a buscarme y te la pongo yo mismo. Con una reverencia.']);return;}
    CL2.mode='rise';CL2.t=0;gust.str=1+catches*.5;
    G.dialog(catches===1?['¡La tenías! Pero el viento sopló y se la llevó otra vez. Qué viento tan maleducado.','Va a bajar de nuevo. Atenta.']:['¡Otra vez se te escapó! Ahora el viento está furioso: soplará más fuerte.','Una más. Agárrate la capucha.'],{mood:'laugh'});
    w.setObj(`Atrapa la gorra: cuando la nube baje, ponte debajo y salta (${catches}/3)`);}
  return{title:'La gorra y el Viento del Norte',blurb:'El Viento del Norte se robó la gorra bordada del Sastre Topo. Junta cuatro hilos por la plaza, ayuda al pequeño Topín y atrapa la gorra con la red cuando la nube baje.',
    time:opts.time||480,
    start(){w.setObj('Habla con el Sastre Topo');G.dialog([{who:'Sastre Topo',t:'¡Pokiesota! Terminé la gorra azul con el perrito bordado para el Gran Concurso de Invierno…'},{who:'Sastre Topo',t:'…y el Viento del Norte me la arrebató de las manos. ¡Ahí va, mira esa nube con cara de pícara!'},'Una nube ladrona. Este pueblo cada día está peor. Me encanta.'],{mood:'cheer',done:()=>w.setObj('Busca 4 hilos de colores para tejer una red (habla con el Topo)')});
      cloud.visible=true;CL2.x=-2;CL2.z=-4;CL2.y=6;CL2.intro=3;},
    status:()=>phase==='threads'?`Hilos ${nT}/4`:`Gorra ${catches}/3`,
    timeout:()=>phase==='threads'?`Llevabas ${nT} de 4 hilos. Tip: habla con el Sastre Topo; él te dice dónde buscar.`:`Atrapaste la gorra ${catches} de 3 veces. Tip: ponte justo debajo cuando la nube baje y salta.`,
    force(dt){if(phase!=='wind')return null;return gust.on>0?{x:gust.x*gust.str*2.2,z:gust.z*gust.str*2.2}:null;},
    onJump(){if(phase==='wind'&&CL2.mode==='hover'&&Math.hypot(CL2.x-HS.x,CL2.z-HS.z)<1.15)setTimeout(()=>{if(CL2.mode==='hover')tryCatch();},180);},
    update(dt,t,live){
      w.animCritter(topo,t,false);topo.lookAt(HS.x,0,HS.z);w.animCritter(kid,t,kidState===1);kid.lookAt(HS.x,0,HS.z);
      threads.forEach((th,i)=>{if(th.got)return;th.g.rotation.y+=dt*1.5;th.g.position.y=th.y+Math.sin(t*2+i)*.08;if(live&&Math.hypot(th.x-HS.x,th.z-HS.z)<.75&&Math.abs(th.y-(HS.y+.5))<.95){th.got=true;th.g.visible=false;w.burst(th.g.position,COLS[i]);gotThread(i);}});
      if(cloud.visible&&!cloud.userData.gone){if(CL2.intro>0){CL2.intro-=dt;CL2.x+=dt*1.5;CL2.y=5.5;}
        else if(phase==='wind'&&live){CL2.t+=dt;
          if(CL2.mode==='fly'){CL2.a+=dt*.35;const tx=Math.cos(CL2.a)*6,tz=Math.sin(CL2.a)*5-1;CL2.x+=(tx-CL2.x)*dt;CL2.z+=(tz-CL2.z)*dt;CL2.y+=(5-CL2.y)*dt*2;
            if(CL2.t>6-catches){CL2.mode='dive';CL2.t=0;const p=PK([...lamps.map(([x,z])=>[x+R(-1,1),z+1.2]),[R(-5,5),R(-2,5)]]);CL2.tx=CL(p[0],-7,7);CL2.tz=CL(p[1],-5,7);say('cloud_low');}}
          else if(CL2.mode==='dive'){CL2.x+=(CL2.tx-CL2.x)*dt*2.5;CL2.z+=(CL2.tz-CL2.z)*dt*2.5;CL2.y+=(3.05-CL2.y)*dt*3;if(CL2.t>1.2){CL2.mode='hover';CL2.t=0;}}
          else if(CL2.mode==='hover'){CL2.y=3.05+Math.sin(t*3)*.08;CL2.x+=Math.sin(t*1.7)*dt*.4;if(CL2.t>2.9-catches*.4){CL2.mode='rise';CL2.t=0;say('cloud_escape');}}
          else if(CL2.mode==='rise'){CL2.y+=(5.2-CL2.y)*dt*2;if(CL2.t>1.4){CL2.mode='fly';CL2.t=0;}}
          gust.t-=dt;if(gust.on>0)gust.on-=dt;if(gust.t<=0){gust.t=R(4,6)-catches*.6;gust.on=1.4;const a=R(0,TT);gust.x=Math.cos(a);gust.z=Math.sin(a);say('gust');}}
        else if(phase==='threads'&&!CL2.intro){CL2.a+=dt*.25;CL2.x=Math.cos(CL2.a)*6;CL2.z=Math.sin(CL2.a)*5-1;CL2.y=5.5+Math.sin(t)*.3;}
        cloud.position.set(CL2.x,CL2.y,CL2.z);cloud.rotation.y=Math.sin(t*.7)*.3;capG.rotation.z=Math.sin(t*3)*.25;capG.position.y=-1.25+Math.sin(t*2)*.05;}
      streaks.forEach((s,i)=>{if(gust.on>0){s.material.opacity=.7*Math.min(1,gust.on);s.position.x+=gust.x*dt*12;s.position.z+=gust.z*dt*12;s.rotation.y=-Math.atan2(gust.z,gust.x);if(Math.hypot(s.position.x-HS.x,s.position.z-HS.z)>7){s.position.set(HS.x-gust.x*6+R(-4,4),R(.3,3),HS.z-gust.z*6+R(-4,4));}}else s.material.opacity*=.9;});},
    _dbg:{threads,snowmen,CL2,get nT(){return nT;},get phase(){return phase;},get catches(){return catches;},kid,topo}};}

/* =================== DÍA 11 · El laboratorio de la Bruja Slime =================== */
function level11(w){const{T,scene,M,mesh,grp,rbox,sph,lathe,solid,acts,HS,cx}=w;const opts=cx.opts||{};
  HS.x=0;HS.z=2.5;scene.background=new T.Color('#2a1d45');scene.fog=new T.Fog('#2a1d45',14,28);w.light({sky:'#d8c8ff',gnd:'#4a2f6a',sun:'#ffe8ff',si:1.6,hi:1.2});
  const tile=w.canvasTex(256,256,(c,W,H)=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle=`hsl(${265+Math.random()*20},22%,${38+Math.random()*8}%)`;c.fillRect(x*64+2,y*64+2,60,60);}},[4,4]);
  const fl=mesh(new T.PlaneGeometry(12,12),new T.MeshStandardMaterial({map:tile,roughness:.8}),0,0,0,scene,false);fl.rotation.x=-Math.PI/2;mesh(rbox(12.4,.5,12.4,.12),M('#3a2558'),0,-.26,0,scene,false);
  const brick=w.canvasTex(256,256,(c,W,H)=>{c.fillStyle='#4a3470';c.fillRect(0,0,W,H);for(let y=0;y<H;y+=32)for(let x=(y/32%2)*32;x<W;x+=64){c.fillStyle=`hsl(${265+Math.random()*25},28%,${30+Math.random()*10}%)`;c.fillRect(x+3,y+3,58,26);}},[4,1.5]);
  const bm=new T.MeshStandardMaterial({map:brick,roughness:.95});mesh(new T.BoxGeometry(12.4,4,.3),bm,0,2,-6.15);mesh(new T.BoxGeometry(.3,4,12.4),bm,-6.15,2,0);
  [[-3,-5.8],[3,-5.8],[-5.8,3]].forEach(([x,z],i)=>{const l=new T.PointLight(['#5fffd0','#ff7ad9','#7ad1ff'][i],5,8,1.5);l.position.set(x,2.6,z+.4);scene.add(l);mesh(new T.CylinderGeometry(.08,.08,.4,12),M('#fff6e0'),x,2.2,z+.2);const g=w.glow(['#5fffd0','#ff7ad9','#7ad1ff'][i],1.2);g.position.set(x,2.5,z+.2);scene.add(g);});
  const pot=grp(0,0,-1.2);mesh(lathe([[0,0],[.7,.05],[.95,.4],[.9,.85],[.8,1.0],[.85,1.02]]),M('#2b2433',{roughness:.4,metalness:.4}),0,0,0,pot);
  const liquid=mesh(new T.CircleGeometry(.8,40),new T.MeshStandardMaterial({color:'#3fd6c8',emissive:'#1fa89a',emissiveIntensity:.8,roughness:.15}),0,.94,0,pot,false);liquid.rotation.x=-Math.PI/2;
  const potGlow=w.glow('#5fffd0',3);potGlow.position.set(0,1.4,0);pot.add(potGlow);solid(0,-1.2,1.9,1.9,1.0);
  const bubbles=[];for(let i=0;i<10;i++){const b=mesh(sph(.07),new T.MeshStandardMaterial({color:'#9ffff0',emissive:'#4fd8c8',emissiveIntensity:.6,transparent:true,opacity:.8}),R(-.5,.5),R(1,1.8),R(-.5,.5),pot,false);bubbles.push(b);}
  const tbl=(x,z,tw,td,hh,col='#7a5a8a')=>{const g=grp(x,0,z);mesh(rbox(tw,.12,td,.05),M(col),0,hh-.06,0,g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>mesh(rbox(.12,hh-.12,.12,.04),M('#4a3858'),a*(tw/2-.12),(hh-.12)/2,b*(td/2-.12),g));solid(x,z,tw,td,hh);return g;};
  tbl(3.4,-5,2.6,1,.95);tbl(5.2,1.6,1,2.6,.95);tbl(-3.4,3.6,1.2,1.2,.8);
  const shelf=grp(-5.45,0,-1.2);[0,.75,1.5,2.25].forEach(y=>mesh(rbox(.9,.1,2.6,.04),M('#6a4a80'),0,y+.05,0,shelf));[-1.25,1.25].forEach(z=>mesh(rbox(.9,2.35,.1,.04),M('#5a3a70'),0,1.17,z,shelf));solid(-5.45,-1.2,.9,2.6,2.35);
  for(let i=0;i<5;i++)mesh(new T.CylinderGeometry(.12,.1,.3,14),new T.MeshStandardMaterial({color:PK(['#ff7ad9','#7ad1ff','#c8ff5a','#ffb35a']),emissive:'#331144',transparent:true,opacity:.85}),0,.25+Math.floor(i/2)*.75,-.9+(i%2)*1,shelf);
  const crate=solid(-3.4,-.2,1,1,1,{push:true});const cg=grp(-3.4,0,-.2);mesh(rbox(1,1,1,.07),M('#8a6a5a',{roughness:.75}),0,.5,0,cg);crate.mesh=cg;
  const witch=w.makeCritter({kind:'witch',col:'#a8e6b8',skin:'#b8f0c8',dress:'#7b4fc4',hat:'witch',hatCol:'#5a2f9a',ears:'pointy',belly:'#d8ffe0'});witch.position.set(-2.2,0,-3.4);
  /* Ingredientes */
  const ING={};const mk=(id,name,home,build)=>{const g=grp(...home);build(g);g.add(w.glow('#ffffff',.6));ING[id]={id,name,home,g,state:'home'};return ING[id];};
  mk('caracola','Caracola',[5.2,1.2,1.0],g=>{const s=mesh(new T.ConeGeometry(.16,.4,24),M('#ffc4a8',{roughness:.4}),0,0,0,g);s.rotation.z=1.2;mesh(new T.TorusGeometry(.12,.05,10,20),M('#ffd8c4'),-.12,.04,0,g).rotation.y=Math.PI/2;});
  mk('agua','Agua de mar',[3.9,1.2,-5],g=>{mesh(new T.CylinderGeometry(.13,.16,.36,20),new T.MeshPhysicalMaterial({color:'#4fb8ff',transparent:true,opacity:.8,roughness:.05}),0,0,0,g);mesh(new T.CylinderGeometry(.05,.05,.1,12),M('#c98a5e'),0,.22,0,g);});
  mk('estrella','Estrella de mar',[-5.45,2.6,-1.7],g=>{const sh=new T.Shape();for(let i=0;i<10;i++){const a=i/10*TT,r=i%2?.08:.2;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r);}const m=mesh(new T.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:true,bevelSize:.02,bevelThickness:.02}),M('#ff9a45',{roughness:.6}),0,0,0,g);});
  mk('escarcha','Escarcha de luna',[-3.4,1.05,3.6],g=>{mesh(new T.CylinderGeometry(.13,.13,.26,20),new T.MeshPhysicalMaterial({color:'#fff4b0',emissive:'#ffe066',emissiveIntensity:.6,transparent:true,opacity:.85}),0,0,0,g);mesh(new T.CylinderGeometry(.14,.14,.05,20),M('#ff6fae'),0,.15,0,g);});
  mk('hongo','Hongo apestoso',[2.6,1.2,-5],g=>{mesh(new T.CylinderGeometry(.06,.08,.18,12),M('#fff3e0'),0,-.05,0,g);mesh(new T.SphereGeometry(.17,20,12,0,TT,0,Math.PI/2),M('#e8364f'),0,.04,0,g);});
  mk('pluma','Pluma de cuervo',[5.2,1.2,2.4],g=>{const m=mesh(sph(.2),M('#2b2838'),0,0,0,g);m.scale.set(.25,.08,1);});
  mk('ojo','Ojo de sapo',[-5.45,2.6,-.5],g=>{mesh(sph(.14),M('#b8f06a'),0,0,0,g);mesh(sph(.06),M('#1a1a1a'),0,0,.11,g);});
  mk('queso','Queso de DonaRta',[1.2,.3,3.6],g=>{const m=mesh(new T.CylinderGeometry(.22,.22,.18,3),M('#ffd23f',{roughness:.6}),0,0,0,g);});
  const ORDER=['caracola','agua','estrella','escarcha'];
  const RID=['Lo que guarda el sonido del mar si lo pones en tu oído.','Agua que sabe a lágrimas de sirena, en frasco azul.','Una estrella que nunca estuvo en el cielo.','Polvo de luna que hace brillar hasta a los ratones.'];
  let step=0,phase='brew',blobs=[],caught=0,hintN=0;
  const say=w.say;const objText=()=>phase==='brew'?`Receta ${step+1}/4: ${RID[step]}`:phase==='blobs'?`Atrapa los pedacitos de slime (${caught}/3) y regrésalos al caldero`:'';
  acts.push({label:'Hablar con la Bruja',x:()=>witch.position.x,z:()=>witch.position.z,r:1.6,act(){
    const L=phase==='brew'?[[{who:'Bruja Slime',t:`El siguiente ingrediente: «${RID[step]}»`},{who:'Bruja Slime',t:'Recoge con «Acción» y échalo al caldero con «Acción». Uno a la vez, querida.'}],
      [{who:'Bruja Slime',t:'Lo que está en lo alto del estante se alcanza subiéndose a la caja. Empújala o jálala.'},'Ella lo dice con una calma… como si no hubiera un caldero hirviendo atrás.'],
      [{who:'Bruja Slime',t:'Si echas algo equivocado, el caldero se enoja y perdemos tiempo. Y el caldero guarda rencor.'},'Nadie roba en este reino sin que alguien termine persiguiéndolo.']]:[[{who:'Bruja Slime',t:'¡Los pedacitos de slime se escapan! Camina hacia ellos para atraparlos.'}]];
    G.dialog(L[hintN++%L.length],{mood:'cheer'});}});
  Object.values(ING).forEach(it=>acts.push({label:'Tomar: '+it.name,x:()=>it.home[0],z:()=>it.home[2],y:()=>it.home[1]-1,r:1.15,get off(){return it.state!=='home'||!!w.carry||phase!=='brew';},act(){it.state='held';w.pick(it.g);say('take_'+(ORDER.includes(it.id)?'ok':it.id));}}));
  acts.push({label:'Echar al caldero',x:()=>0,z:()=>-1.2,r:1.75,get off(){return !w.carry||phase!=='brew';},act(){const g=w.drop();const it=Object.values(ING).find(i=>i.g===g);
    if(it.id===ORDER[step]){it.state='used';step++;w.burst(new T.Vector3(0,1.4,-1.2),'#5fffd0',22);G.tone(700+step*120,.15,'sine',.08);liquid.material.color.set(['#3fd6c8','#3fb0e8','#4f8cff','#6f7bff','#4fd8ff'][step]);
      if(step>=4){phase='blobs';spawnBlobs();}else{say('brew_ok');}w.setObj(objText());}
    else{it.state='home';scene.add(it.g);it.g.position.set(...it.home);w.addTime(-15);w.burst(new T.Vector3(0,1.6,-1.2),PK(['#8a5a3c','#9be37a','#ff7ad9']),26);G.tone(140,.35,'sawtooth',.07);liquid.material.color.set('#8a6a3c');setTimeout(()=>liquid.material.color.set(['#3fd6c8','#3fb0e8','#4f8cff','#6f7bff','#4fd8ff'][step]),1500);
      G.dialog([PK([`¡PUF! El caldero escupió humo con olor a calcetín. «${it.name}» no era. Menos quince segundos.`,`«${it.name}»… el caldero tosió. La bruja te mira raro. Quince segundos menos.`,`Eso no iba. El caldero eructó. Qué asco, qué risa. Pierdes quince segundos.`])],{mood:'laugh'});}}});
  function spawnBlobs(){G.dialog([{who:'Bruja Slime',t:'¡Está listo el Corazón del Océano! Mira cómo brilla… ¡ay, no! ¡Se partió en tres y salió saltando!'},'Hasta el slime huye de esta casa. Qué casualidad.','Atrápalos caminando hacia ellos y tráelos de vuelta. El slime tiene patas cortas, tú no.'],{mood:'laugh'});
    for(let i=0;i<3;i++){const g=grp(0,1.2,-1.2);const b=mesh(sph(.32,24,18),new T.MeshPhysicalMaterial({color:'#4fd8ff',transmission:.3,roughness:.05,emissive:'#2a8fd0',emissiveIntensity:.35}),0,0,0,g);b.scale.set(1,.8,1);
      [-1,1].forEach(s=>{mesh(sph(.05),M('#1a2a4a'),s*.11,.08,.27,g,false);});blobs.push({g,b,x:R(-4,4),z:R(-.2,4.5),y:0,vy:0,a:0,ph:R(0,6),got:false,tx:0,tz:0,fly:0});}}
  return{title:'El laboratorio de la Bruja Slime',blurb:'La Bruja Slime prepara el slime Corazón del Océano. Descifra los acertijos de la receta, echa los ingredientes correctos al caldero y atrapa el slime cuando intente escapar.',
    time:opts.time||480,
    start(){w.setObj('Habla con la Bruja Slime');G.dialog([{who:'Bruja Slime',t:'Jijiji… bienvenida a mi laboratorio, Pokiesota. Hoy preparamos el slime más bonito del reino: el Corazón del Océano.'},{who:'Bruja Slime',t:'La receta está escrita en acertijos, porque las brujas no sabemos escribir normal. Te los iré diciendo.'},'Ella habla raro, pero cocina rico. Bueno, cocina slime. No te lo comas.'],{mood:'cheer',done:()=>w.setObj(objText())});},
    status:()=>phase==='brew'?`Receta ${step}/4`:`Slime ${caught}/3`,
    timeout:()=>phase==='brew'?`Ibas en el ingrediente ${step+1} de 4. Tip: habla con la bruja para escuchar el acertijo otra vez.`:`Atrapaste ${caught} de 3 pedacitos. Tip: acorrálalos contra las paredes.`,
    onAct(){if(w.carry){const g=w.drop();const it=Object.values(ING).find(i=>i.g===g);it.state='home';scene.add(g);g.position.set(...it.home);say('putback');}},
    update(dt,t,live){w.animCritter(witch,t,false);witch.lookAt(HS.x,0,HS.z);liquid.rotation.z+=dt*.3;bubbles.forEach((b,i)=>{b.position.y+=dt*(.4+i*.05);if(b.position.y>1.8){b.position.y=.95;b.position.x=R(-.5,.5);b.position.z=R(-.5,.5);}});
      Object.values(ING).forEach(it=>{if(it.state==='home'){it.g.rotation.y+=dt;it.g.position.y=it.home[1]+Math.sin(t*2+it.home[0])*.05;}});
      blobs.forEach((b,i)=>{if(b.got){b.fly+=dt;const p=b.g.position;p.x+=(0-p.x)*dt*3;p.z+=(-1.2-p.z)*dt*3;p.y=1.2+Math.sin(Math.min(1,b.fly)*Math.PI)*1.5;b.g.scale.setScalar(Math.max(.01,1-b.fly*.6));return;}
        b.ph+=dt;const dist=Math.hypot(b.x-HS.x,b.z-HS.z);let vx=0,vz=0;if(live){if(dist<2.6){vx=(b.x-HS.x)/dist*2.6;vz=(b.z-HS.z)/dist*2.6;}else{vx=Math.cos(b.ph*.7+i)*.8;vz=Math.sin(b.ph*.9+i)*.8;}
          let nx=CL(b.x+vx*dt,-5.6,5.6),nz=CL(b.z+vz*dt,-5.6,5.6);for(const s of w.solids){if(s.top<.4)continue;const bb=w.box(s);if(nx>bb.minx-.3&&nx<bb.maxx+.3&&nz>bb.minz-.3&&nz<bb.maxz+.3){nx=b.x;nz=b.z;break;}}b.x=nx;b.z=nz;
          if(dist<.75&&phase==='blobs'){b.got=true;caught++;w.burst(b.g.position,'#4fd8ff');G.tone(880+caught*100,.1,'sine',.08);say('blob');w.setObj(objText());
            if(caught>=3){phase='done';setTimeout(()=>{const heart=grp(0,1.4,-1.2);const sh=new T.Shape();sh.moveTo(0,-.4);sh.bezierCurveTo(-.7,.1,-.35,.6,0,.25);sh.bezierCurveTo(.35,.6,.7,.1,0,-.4);
              mesh(new T.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:true,bevelSize:.1,bevelThickness:.1,bevelSegments:4}),new T.MeshPhysicalMaterial({color:'#4fd8ff',emissive:'#1f9ad8',emissiveIntensity:.6,roughness:.05,clearcoat:1}),0,0,-.15,heart);heart.add(w.glow('#7ae8ff',3));w.heart=heart;},300);
              w.celebrate([{who:'Bruja Slime',t:'¡El Corazón del Océano! Un squishy de gelatina con conchitas, estrellas y olas adentro. Late como el mar cuando lo apachurras.'},{who:'Bruja Slime',t:'Es tuyo, Pokiesota. Si algún día te sientes triste, apriétalo. El mar siempre consuela.'},'Y si se escapa otra vez, ya sabes perseguir slime. Habilidad muy útil en la vida adulta.','Ven a buscarme. El squishy de verdad te está esperando.']);}}}
        const hop=Math.abs(Math.sin(b.ph*6))*.4;b.g.position.set(b.x,.3+hop,b.z);b.b.scale.set(1+(.4-hop)*.3,.8-(.4-hop)*.2,1);b.g.rotation.y=Math.atan2(vx,vz);});
      if(w.heart){w.heart.position.y+=(2.4-w.heart.position.y)*dt;w.heart.rotation.y+=dt;}},
    _dbg:{ING,ORDER,get step(){return step;},get phase(){return phase;},blobs,get caught(){return caught;}}};}

/* =================== DÍA 14 · La granja de la Granjera Sandía =================== */
function level14(w){const{T,scene,M,mesh,grp,rbox,sph,solid,acts,HS,cx}=w;const opts=cx.opts||{};
  w.bounds=[-8,8,-8,8];HS.x=2;HS.z=4;scene.background=new T.Color('#cde9ff');scene.fog=new T.Fog('#cde9ff',18,34);w.light({sky:'#f2fbff',gnd:'#a8d08a',sun:'#fff3d6',si:2.2,ext:11});
  ground(w,17,snowTex(w,5));
  const grass=w.canvasTex(256,256,(c,W,H)=>{c.fillStyle='#7cc96a';c.fillRect(0,0,W,H);for(let i=0;i<900;i++){c.fillStyle=`hsl(${95+Math.random()*25},${45+Math.random()*20}%,${40+Math.random()*18}%)`;c.fillRect(Math.random()*W,Math.random()*H,2,6);}},[3,3]);
  const patch=mesh(new T.CircleGeometry(6.6,64),new T.MeshStandardMaterial({map:grass,roughness:1}),0,.012,.5,scene,false);patch.rotation.x=-Math.PI/2;
  w.house(-5,-6.2,'#ff8a8a','#b8443f');solid(-5,-6.2,3,2.6,3.8);
  const well=grp(5,0,-4);mesh(new T.CylinderGeometry(.75,.8,.9,24),M('#bfb3c9'),0,.45,0,well);mesh(new T.CylinderGeometry(.6,.6,.05,24),new T.MeshStandardMaterial({color:'#4fa8ff',emissive:'#2a6fd0',emissiveIntensity:.3}),0,.86,0,well,false);
  [-.6,.6].forEach(dx=>mesh(rbox(.1,1.6,.1,.03),M('#8a5a3c'),dx,1.3,0,well));mesh(w.roofGeo(1.7,.7,1.2),M('#b8443f'),0,2.05,0,well);solid(5,-4,1.6,1.6,.9);
  const cart=grp(5.2,0,3.2);mesh(rbox(1.6,.6,1.1,.08),M('#c98a5e'),0,.75,0,cart);[-1,1].forEach(s=>{const wh=mesh(new T.CylinderGeometry(.35,.35,.1,20),M('#8a5a3c'),s*.6,.35,.6,cart);wh.rotation.x=Math.PI/2;const wh2=mesh(new T.CylinderGeometry(.35,.35,.1,20),M('#8a5a3c'),s*.6,.35,-.6,cart);wh2.rotation.x=Math.PI/2;});solid(5.2,3.2,1.6,1.1,1.05);
  [[-7,3],[7,-1],[-7.2,-1.5],[0,-7.4],[3,-7.2],[-3,7.2],[6.8,6.6]].forEach(([x,z])=>{w.pine(x,z,.9);solid(x,z,.6,.6,3);});
  const scare=grp(-4.2,0,2.8);mesh(new T.CylinderGeometry(.06,.06,1.8,8),M('#8a5a3c'),0,.9,0,scare);mesh(rbox(1.2,.08,.08,.03),M('#8a5a3c'),0,1.3,0,scare);mesh(sph(.25),M('#f2d27a'),0,1.8,0,scare);mesh(new T.CylinderGeometry(.38,.4,.05,20),M('#c9a050'),0,2.02,0,scare);solid(-4.2,2.8,.4,.4,2);
  const farmer=w.makeCritter({kind:'bunny',col:'#ffffff',belly:'#ffe8f0',ears:'long',snout:true,snoutCol:'#fff3f6',nose:'#ff8fa6',hat:'straw',apron:'#7cc96a',tail:'bunny'});farmer.position.set(2.6,0,-1.2);
  const PL=[[-2,0],[.4,0],[-2,2.4],[.4,2.4]].map(([x,z])=>{const g=grp(x,0,z);mesh(rbox(1.7,.16,1.7,.06),M('#7a5236',{roughness:1}),0,.08,0,g,false);for(let i=0;i<4;i++)mesh(rbox(1.5,.05,.12,.02),M('#6a4428',{roughness:1}),0,.17,-.6+i*.4,g,false);
    const plant=grp(0,.18,0,g);const drop=w.glow('#5fb8ff',.7);drop.position.set(0,1.4,0);drop.visible=false;g.add(drop);return{x,z,g,plant,drop,stage:0,water:false,grow:0};});
  const melonTex=w.canvasTex(256,128,(c,W,H)=>{c.fillStyle='#2e9e3c';c.fillRect(0,0,W,H);c.strokeStyle='#145f22';c.lineWidth=12;for(let x=0;x<W;x+=32){c.beginPath();for(let y=0;y<=H;y+=8)c.lineTo(x+Math.sin(y/12)*6,y);c.stroke();}});
  const melonMat=new T.MeshStandardMaterial({map:melonTex,roughness:.35});
  const mkMelon=(s=1)=>{const g=grp();const m=mesh(sph(.42*s,32,24),melonMat,0,.36*s,0,g);m.scale.set(1.1,.85,1);return g;};
  function setStage(p,st){p.stage=st;while(p.plant.children.length)p.plant.remove(p.plant.children[0]);
    if(st===1){mesh(sph(.22,16,10),M('#5a3a22',{roughness:1}),0,0,0,p.plant).scale.set(1,.35,1);}
    if(st>=2){mesh(new T.CylinderGeometry(.03,.04,.4,8),M('#3a8a3a'),0,.2,0,p.plant);[-1,1].forEach(s=>{const l=mesh(sph(.15,14,10),M('#5fbf4f'),s*.14,.38,0,p.plant);l.scale.set(1,.3,.6);l.rotation.z=s*.4;});}
    if(st>=3){[[.4,.1],[-.4,-.2],[.1,.45]].forEach(([x,z])=>{const v=mesh(sph(.12,12,8),M('#4faa3f'),x,.05,z,p.plant);v.scale.set(1.5,.3,1);});if(st===3){mesh(sph(.09,12,8),M('#ffd23f',{emissive:'#a87400',emissiveIntensity:.2}),0,.48,.05,p.plant);}}
    if(st===4){const m=mkMelon();m.position.set(.1,0,.1);p.plant.add(m);}}
  let seeds=0,can=0,delivered=0,harvested=0,hintN=0,crowT=22;const crows=[];const say=w.say;
  const objText=()=>delivered>=4?'':harvested>delivered&&w.carry?'Lleva la sandía a la carreta':PL.some(p=>p.stage===0)&&seeds===0?'Toma semillas en la puerta del granero':PL.some(p=>p.stage===0)?'Siembra en los surcos de tierra':PL.some(p=>p.water)&&can===0?'Llena la regadera en el pozo':PL.some(p=>p.water)?'Riega las plantas que tienen la gotita azul':PL.some(p=>p.stage===4)?'Cosecha las sandías maduras':'Espera a que crezcan… y espanta a los cuervos';
  const upd=()=>w.setObj(objText()+` · Semillas ${seeds} · Regadera ${can}/4`);
  acts.push({label:'Tomar semillas',x:()=>-5,z:()=>-4.6,r:1.4,get off(){return seeds>0||PL.every(p=>p.stage>0);},act(){seeds=PL.filter(p=>p.stage===0).length;G.tone(500,.1,'triangle',.06);say('seeds');upd();}});
  acts.push({label:'Llenar la regadera',x:()=>5,z:()=>-3,r:1.4,get off(){return can>=4;},act(){can=4;G.tone(400,.2,'sine',.06);G.tone(600,.15,'sine',.05,.1);say('well');upd();}});
  PL.forEach((p,i)=>acts.push({get label(){return p.stage===0?'Sembrar':p.water?'Regar':p.stage===4?'Cosechar':'Mirar la planta';},x:()=>p.x,z:()=>p.z,r:1.1,
    get off(){return w.carry||(p.stage===0&&seeds===0)||(p.water&&can===0)||(!p.water&&p.stage>0&&p.stage<4);},act(){
    if(p.stage===0){seeds--;setStage(p,1);p.water=true;G.tone(420,.1,'triangle',.06);}
    else if(p.water){can--;p.water=false;p.grow=8;w.burst(new T.Vector3(p.x,.6,p.z),'#5fb8ff',10);G.tone(700,.1,'sine',.05);}
    else if(p.stage===4){const m=mkMelon(.9);w.pick(m);m.position.set(0,-.1,0);setStage(p,0);p.water=false;harvested++;G.tone(660,.12,'triangle',.07);say('harvest');}
    upd();}}));
  acts.push({label:'Poner en la carreta',x:()=>5.2,z:()=>3.2,r:1.6,get off(){return !w.carry;},act(){const m=w.drop();delivered++;const g=mkMelon(.8);g.position.set(5.2+(delivered%2?-.35:.35),1.0+(delivered>2?.4:0),3.2+(delivered%2?-.2:.2));scene.add(g);w.burst(g.position,'#ff6b7e');G.tone(800+delivered*80,.12,'sine',.08);say('deliver',{n:delivered});
    if(delivered>=4){w.setObj('¡Cosecha completa!');w.celebrate([{who:'Granjera Sandía',t:'¡Cuatro sandías perfectas! Y mira esta: rayas oscuras y mancha amarilla. La más dulce del invierno.'},{who:'Granjera Sandía',t:'Con ella hice algo especial: un squishy de sandía, suavecito, para que lo apretujes cuando quieras.'},'Los cuervos firmaron un tratado de paz. Dicen que les das miedo. Con razón.','Ven a buscarme. El squishy de sandía es tuyo.']);}else upd();}});
  acts.push({label:'Hablar con la Granjera',x:()=>farmer.position.x,z:()=>farmer.position.z,r:1.5,act(){const L=[[{who:'Granjera Sandía',t:'Semillas en el granero, agua en el pozo y mucho cariño. Cada planta pide agua tres veces antes de dar sandía.'},'Cuando veas la gotita azul flotando, la planta tiene sed. Las plantas no saben pedir agua de otra forma.'],
    [{who:'Granjera Sandía',t:'¡Cuidado con los cuervos! Si picotean una planta, se encoge. Corre hacia ellos y salen volando.'},'Los cuervos le tienen miedo a la gente que corre con capucha. Lo dice la ciencia.'],
    [{who:'Granjera Sandía',t:'Cuando una sandía esté lista, cosecha y llévala a la carreta. Necesito cuatro para el Mercado de Invierno.'},`Llevas ${delivered} de 4. ${delivered>=2?'Vas bien.':'Ánimo, granjera.'}`]];G.dialog(L[hintN++%L.length],{mood:'cheer'});}});
  function spawnCrow(){const tg=PL.filter(p=>p.stage>=1&&!crows.some(c=>c.p===p));if(!tg.length)return;const p=PK(tg);const g=w.makeCrow();const a=R(0,TT);const c={g,p,x:p.x+Math.cos(a)*10,z:p.z+Math.sin(a)*10,y:5,mode:'in',t:0};g.position.set(c.x,c.y,c.z);scene.add(g);crows.push(c);say('crow');}
  return{title:'La granja de la Granjera Sandía',blurb:'La Granjera Sandía necesita cuatro sandías para el Mercado de Invierno. Siembra, riega, espanta a los cuervos y cosecha antes de que caiga la noche.',
    time:opts.time||480,camDist:1.05,
    start(){G.dialog([{who:'Granjera Sandía',t:'¡Hola, Pokiesota! En mi granja hay un rincón mágico donde las sandías crecen hasta en invierno.'},{who:'Granjera Sandía',t:'Necesito cuatro para el Mercado de Invierno, pero los cuervos del bosque están más hambrientos que nunca.'},'Siembra, riega y espanta cuervos. Agricultura extrema. Yo superviso desde aquí.'],{mood:'cheer',done:upd});},
    status:()=>`Sandías ${delivered}/4`,
    timeout:()=>`Llevaste ${delivered} de 4 sandías. Tip: riega apenas veas la gotita azul y no dejes que los cuervos se queden picoteando.`,
    update(dt,t,live){w.animCritter(farmer,t,false);farmer.lookAt(HS.x,0,HS.z);
      PL.forEach(p=>{p.drop.visible=p.water;p.drop.position.y=1.3+Math.sin(t*3)*.1;if(live&&!p.water&&p.stage>0&&p.stage<4){p.grow-=dt;if(p.grow<=0){setStage(p,p.stage+1);if(p.stage<4)p.water=true;w.burst(new T.Vector3(p.x,.7,p.z),'#9be37a',8);G.tone(900,.06,'triangle',.04);upd();}}
        p.plant.scale.setScalar(1+Math.sin(t*2+p.x)*.02);});
      if(live){crowT-=dt;if(crowT<=0){crowT=R(9,13)-delivered;spawnCrow();}}
      crows.forEach(c=>{c.t+=dt;const u=c.g.userData;u.wings.forEach((wg,i)=>wg.rotation.z=(i?-1:1)*Math.sin(t*(c.mode==='peck'?3:22))*.7);
        if(c.mode==='in'){c.x+=(c.p.x+.3-c.x)*dt*1.2;c.z+=(c.p.z-c.z)*dt*1.2;c.y+=(.18-c.y)*dt*1.4;if(c.y<.4){c.mode='peck';c.t=0;}}
        else if(c.mode==='peck'){u.b.rotation.x=Math.abs(Math.sin(t*8))*.5;if(live&&c.t>3.5){c.t=0;if(c.p.stage>=2){setStage(c.p,c.p.stage-1);c.p.water=true;}else if(c.p.stage===1){setStage(c.p,0);c.p.water=false;}say('crow_ate');upd();c.mode='out';}}
        else if(c.mode==='out'){c.y+=dt*4;c.x+=c.vx*dt;c.z+=c.vz*dt;}
        if(c.mode!=='out'&&live&&Math.hypot(c.x-HS.x,c.z-HS.z)<1.9&&c.y<3){c.mode='out';const a=Math.atan2(c.z-HS.z,c.x-HS.x);c.vx=Math.cos(a)*6;c.vz=Math.sin(a)*6;G.tone(1300,.08,'square',.04);G.tone(1100,.08,'square',.04,.08);say('crow_scared');}
        c.g.position.set(c.x,c.y,c.z);c.g.rotation.y=c.mode==='out'?Math.atan2(c.vx,c.vz):Math.atan2(c.p.x-c.x,c.p.z-c.z);});
      for(let i=crows.length-1;i>=0;i--)if(crows[i].y>12){scene.remove(crows[i].g);crows.splice(i,1);}},
    _dbg:{PL,crows,get delivered(){return delivered;},get seeds(){return seeds;},get can(){return can;}}};}

/* =================== DÍA 19 · El prado de los sueños =================== */
function level19(w){const{T,scene,M,mesh,grp,rbox,sph,solid,acts,HS,cx}=w;const opts=cx.opts||{};
  w.bounds=[-9,9,-9,9];HS.x=3;HS.z=5;scene.background=new T.Color('#1a1d4a');scene.fog=new T.Fog('#1a1d4a',14,30);
  w.light({sky:'#8a9cff',gnd:'#2a2f6a',sun:'#c8d4ff',si:1.5,hi:1.1,ext:12,pos:[-6,12,4]});
  const gr=w.canvasTex(256,256,(c,W,H)=>{c.fillStyle='#2e3f86';c.fillRect(0,0,W,H);for(let i=0;i<800;i++){c.fillStyle=`hsl(${220+Math.random()*40},${40+Math.random()*20}%,${30+Math.random()*16}%)`;c.fillRect(Math.random()*W,Math.random()*H,2,6);}
    for(let i=0;i<40;i++){c.fillStyle=PK(['#ffe9a8','#ffb3d6','#b8f0ff']);c.beginPath();c.arc(Math.random()*W,Math.random()*H,2.5,0,7);c.fill();}},[5,5]);
  ground(w,19,gr,'#ffffff');
  const moon=w.glow('#fff6d0',6);moon.position.set(-6,9,-12);scene.add(moon);const mm=mesh(sph(.9),new T.MeshBasicMaterial({color:'#fff6d0'}),-6,9,-12,scene,false);
  const floaters=[];for(let i=0;i<40;i++){const g=w.glow(PK(['#ffe9a8','#b8f0ff','#ffc2e0']),R(.2,.45));g.position.set(R(-9,9),R(.3,4),R(-9,9));scene.add(g);floaters.push({g,ph:R(0,6)});}
  const PC={x:0,z:-5.2,r:2.3};const posts=[];for(let a=0;a<TT;a+=TT/26){if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a))-Math.PI/2)<.42)continue;const x=PC.x+Math.cos(a)*PC.r,z=PC.z+Math.sin(a)*PC.r;
    mesh(rbox(.16,.9,.16,.04),M('#d9c8a8'),x,.45,z);posts.push([x,z]);solid(x,z,.32,.32,.9);}
  const rail=mesh(new T.TorusGeometry(PC.r,.05,8,64,TT-0.84),M('#e8dcc0'),PC.x,.7,PC.z);rail.rotation.x=Math.PI/2;rail.rotation.z=Math.PI/2+.42;
  const sign=grp(PC.x,0,PC.z+PC.r+.6);mesh(new T.CylinderGeometry(.05,.05,1,8),M('#8a5a3c'),0,.5,0,sign);mesh(rbox(.8,.35,.06,.04),M('#ffe0f0'),0,1.05,0,sign);
  [[-7,-2],[7.5,-3],[-6.5,6],[7,6.5],[-2,-8],[4,-8]].forEach(([x,z])=>{const g=grp(x,0,z);for(let i=0;i<5;i++){const s=mesh(sph(.5),new T.MeshStandardMaterial({color:'#c9b8ff',emissive:'#6a5ad0',emissiveIntensity:.3,roughness:1}),Math.cos(i)*.5,.9+Math.sin(i*2)*.3,Math.sin(i)*.5,g);}mesh(new T.CylinderGeometry(.12,.15,.9,8),M('#8a7aa8'),0,.45,0,g);solid(x,z,.8,.8,2);});
  const bed=grp(-5.5,0,3.5);for(let i=0;i<7;i++)mesh(sph(.55),new T.MeshStandardMaterial({color:'#ffffff',emissive:'#c8d4ff',emissiveIntensity:.25,roughness:1}),Math.cos(i)*.8,.4,Math.sin(i)*.5,bed);mesh(rbox(.9,.25,.5,.15),M('#ffd6ec',{roughness:1}),-.5,.8,0,bed);solid(-5.5,3.5,2.2,1.4,.7);
  const fairy=w.makeFairy('#a8b8ff');fairy.position.set(4.5,0,2.5);scene.add(fairy);
  const sheep=[[-5,-4],[6,-5.5],[-3,6.5],[6.5,1],[-7,1],[1.5,6.5]].map(([x,z])=>{const g=w.makeSheep();g.position.set(x,0,z);return{g,x,z,face:R(0,TT),asleep:false,ph:R(0,6),z0:null};});
  const nightmares=[];const addNm=(x,z)=>{const g=w.makeNightmare();g.position.set(x,0,z);nightmares.push({g,x,z,a:R(0,TT),t:0});};addNm(-4,-1);addNm(5,4);
  let asleep=0,phase='herd',hintN=0,lastScare=-9;const say=w.say;
  const HMAX=opts.lives||3;let hearts=HMAX,cut=0,cutAt=null,lost=false;const wrapEl=cx.host.querySelector('.a3');const hud=G.h('div',{class:'a3-hearts'});wrapEl&&wrapEl.append(hud);
  const drawH=()=>{hud.innerHTML='';for(let i=0;i<HMAX;i++)hud.append(G.h('span',{class:i<hearts?'on':''},'❤'));};drawH();
  const FACTS=['Mientras duermes, tu cerebro ordena lo que aprendiste en el día, como quien dobla la ropa y la guarda en sus cajones.',
    'Los sueños más vívidos ocurren en la fase REM: los ojos se mueven rápido bajo los párpados aunque el cuerpo esté quietecito.',
    'Las ovejas duermen apenas unas cuatro horas al día, y les gusta dormir en grupo para cuidarse unas a otras.',
    'Una persona adulta necesita entre siete y nueve horas de sueño para que el cuerpo se repare y la memoria se acomode.',
    'Contar ovejas no es lo que mejor funciona para dormir: imaginar un lugar tranquilo, con detalles, ayuda más.',
    'Casi todos soñamos varias veces cada noche, aunque al despertar recordemos uno solo… o ninguno.'];
  function fact(i){if(!wrapEl)return;wrapEl.querySelectorAll('.a3-fact').forEach(e=>e.remove());const c=G.h('div',{class:'a3-fact'},G.h('small',{},'¿Sabías que…?  ·  Hada de los Sueños'),G.h('p',{},FACTS[i%FACTS.length]));wrapEl.append(c);setTimeout(()=>c.classList.add('out'),6500);setTimeout(()=>c.remove(),7200);}
  function hurt(n){hearts--;drawH();hud.classList.remove('hit');void hud.offsetWidth;hud.classList.add('hit');try{navigator.vibrate&&navigator.vibrate(80);}catch(e){}
    if(hearts<=0&&!lost){lost=true;w.end(false,'La pesadilla te despertó',`Te tocaron las pesadillas tres veces. Llevabas ${asleep} de 6 ovejas dormidas. Tip: las pesadillas te persiguen cuando estás cerca; rodéalas por lejos y usa el corral como escudo, porque no pueden acercarse a él.`);}}
  const zz=[];
  const inPen=(x,z)=>Math.hypot(x-PC.x,z-PC.z)<PC.r-.5;
  const blocked=(x,z,r=.35)=>{if(x<-8.6||x>8.6||z<-8.6||z>8.6)return true;for(const s of w.solids){const b=w.box(s);if(x>b.minx-r&&x<b.maxx+r&&z>b.minz-r&&z<b.maxz+r)return true;}return false;};
  acts.push({label:'Hablar con el Hada de los Sueños',x:()=>fairy.position.x,z:()=>fairy.position.z,r:1.6,act(){
    if(phase==='mask'){G.dialog([{who:'Hada de los Sueños',t:'Ve a la cama de nube y descansa con el antifaz. Te lo ganaste.'}],{mood:'cheer'});return;}
    const L=[[{who:'Hada de los Sueños',t:'Las ovejas soñadoras huyen de quien se acerca. Ponte detrás de ellas y empújalas hacia el corral.'},'Es como estacionar un carro, pero el carro es esponjoso y tiene miedo.'],
      [{who:'Hada de los Sueños',t:'La entrada del corral está del lado del letrero. Una vez adentro, se quedan dormidas solitas.'},'Como todo guardia que lleva demasiados turnos.'],
      [{who:'Hada de los Sueños',t:'Evita las pesadillas: esas nubes oscuras con ojos rojos. Asustan a las ovejas… y a ti.'},'A mí no. Bueno, un poquito. Bastante.']];G.dialog(L[hintN++%L.length],{mood:'cheer'});}});
  acts.push({label:'Acostarse con el antifaz',x:()=>-5.5,z:()=>4.6,r:1.6,get off(){return phase!=='mask';},act(){phase='done';const m=grp(0,0,.36,w.hero.userData.head);const mm=mesh(rbox(.62,.2,.1,.08),M('#d8e8ff',{roughness:.3,metalness:.2}),0,0,0,m);
    [-1,1].forEach(s=>{const lash=mesh(new T.TorusGeometry(.07,.012,6,16,Math.PI),M('#5a6a9a'),s*.15,-.01,.06,m,false);lash.rotation.z=Math.PI;});
    w.setObj('Dulces sueños');const fin=()=>w.celebrate([{who:'Hada de los Sueños',t:'Las seis ovejas duermen y el prado brilla de nuevo. Esta noche todo el reino soñará bonito.'},{who:'Hada de los Sueños',t:'Este antifaz es tuyo, Pokiesota. Cuando te lo pongas, las pesadillas no podrán encontrarte.'},'Yo también quiero uno. Llevo despierto desde el día uno de este calendario.','Ven a buscarme y te lo doy. Después duermes. Prometido.']);
    if(G.cine3d)G.cine3d([{bg:'dream',o:{bed:true},kicker:'El sueño de Pokiesota',title:'Seis ovejas sobre la cerca',cam:0,chars:[{k:'sheep',x:0,z:-.6,mode:'jump',s:.7},{k:'sheep',x:1.4,z:-.9,mode:'jump',s:.7},{k:'sheep',x:-1.3,z:-.3,mode:'jump',s:.7},{k:'fairy',x:-2.6,z:1.4,ry:.6,name:'Hada de los Sueños'},{k:'donarta',x:2.2,z:2.4,ry:-.5,name:'DonaRta'}],lines:[
      'Con el antifaz puesto, Pokiesota se quedó dormida sobre la cama de nube, y por primera vez en mucho tiempo el sueño llegó sin pedir permiso.',
      'Soñó con un prado donde las ovejas saltaban la cerca una por una, sin prisa, y cada salto encendía una estrella nueva en el cielo.',
      {who:'Hada de los Sueños',t:'Mira cuántas estrellas. Cada una es un sueño bonito que ahora alguien en el reino va a tener gracias a ti.'},
      {who:'DonaRta',t:'Shhh. No la despierten. Por primera vez en diecinueve días no me está pidiendo nada.'}]}],fin);else fin();}});
  return{title:'El prado de los sueños',blurb:'Las ovejas soñadoras escaparon y nadie en el reino puede dormir. Llévalas al corral sin despertar a las pesadillas y gana el antifaz del Hada de los Sueños.',
    time:opts.time||480,camDist:1.08,
    start(){G.dialog([{who:'Hada de los Sueños',t:'Pokiesota… qué bueno que llegaste. Las seis ovejas soñadoras se escaparon del corral.'},{who:'Hada de los Sueños',t:'Sin ellas, nadie puede dormir. Y las pesadillas andan sueltas por el prado.'},{who:'Hada de los Sueños',t:`Tienes ${HMAX} corazones de sueño. Cada vez que una pesadilla te toque, perderás uno. Si los pierdes todos, despiertas y hay que empezar otra vez.`},'Arrear ovejas de noche. Lo más romántico que hemos hecho. Bueno, lo segundo.'],{mood:'cheer',done:()=>w.setObj('Lleva las ovejas al corral (0/6)')});},
    status:()=>phase==='herd'?`Ovejas ${asleep}/6`:'Antifaz',
    timeout:()=>`Dormiste ${asleep} de 6 ovejas. Tip: ponte del lado contrario al corral y camina despacio hacia ellas.`,
    lock:()=>cut>0,camTarget:()=>cut>0&&cutAt?{x:cutAt.x,z:cutAt.z+1,d:.9}:null,
    update(dt,t,live){if(cut>0)cut+=dt;w.animCritter(fairy,t);fairy.lookAt(HS.x,fairy.position.y,HS.z);floaters.forEach(f=>{f.ph+=dt;f.g.position.y+=Math.sin(f.ph)*dt*.2;f.g.material.opacity=.5+Math.sin(f.ph*2)*.4;});
      sheep.forEach((s,i)=>{if(s.asleep){s.g.position.y=0;s.g.userData.b.scale.y=1+Math.sin(t*1.5+i)*.03;return;}
        let vx=0,vz=0,sp=0;const dh=Math.hypot(s.x-HS.x,s.z-HS.z);
        if(live){if(dh<2.6){vx=(s.x-HS.x)/dh;vz=(s.z-HS.z)/dh;sp=3.1*(1-dh/2.6*.4);}
          nightmares.forEach(n=>{const dn=Math.hypot(s.x-n.x,s.z-n.z);if(dn<2.2){vx+=(s.x-n.x)/dn*1.2;vz+=(s.z-n.z)/dn*1.2;sp=Math.max(sp,2.6);}});
          if(sp===0){s.ph+=dt;vx=Math.cos(s.ph*.4+i);vz=Math.sin(s.ph*.5+i*2);sp=.45;}
          const L=Math.hypot(vx,vz)||1;vx/=L;vz/=L;let nx=s.x+vx*sp*dt,nz=s.z+vz*sp*dt;
          if(blocked(nx,nz)){const a=Math.atan2(vz,vx);for(const da of[.6,-.6,1.2,-1.2,1.8,-1.8]){const tx=s.x+Math.cos(a+da)*sp*dt,tz=s.z+Math.sin(a+da)*sp*dt;if(!blocked(tx,tz)){nx=tx;nz=tz;break;}}if(blocked(nx,nz)){nx=s.x;nz=s.z;}}
          if(Math.hypot(nx-s.x,nz-s.z)>1e-4)s.face=Math.atan2(nx-s.x,nz-s.z);s.x=nx;s.z=nz;
          if(inPen(s.x,s.z)){s.asleep=true;asleep++;w.burst(new T.Vector3(s.x,1,s.z),'#ffe9a8');G.tone(660+asleep*80,.15,'sine',.07);say('sheep',{n:asleep});const z=w.glow('#ffe9a8',.6);z.position.set(s.x,1.3,s.z);scene.add(z);zz.push({z,ph:0,x:s.x,zz:s.z});
            if(asleep===3){addNm(6,-6);cut=.001;cutAt={x:6,z:-6};setTimeout(()=>G.dialog([{who:'Hada de los Sueños',t:'¡Cuidado! Una pesadilla nueva salió del bosque de nubes. Las pesadillas se hacen más fuertes cuando el prado empieza a dormirse.'},'Tres ovejas dormidas y una pesadilla más. Las cuentas de este prado no me gustan.'],{mood:'shock',done:()=>{cut=0;}}),1200);}else fact(asleep-1);
            if(asleep>=6){phase='mask';G.dialog([{who:'Hada de los Sueños',t:'¡Las seis ovejas duermen! Escucha… ya ronca la más gordita.'},{who:'Hada de los Sueños',t:'Toma, Pokiesota: el antifaz de los sueños. Ve a la cama de nube y descansa.'}],{mood:'cheer'});w.setObj('Ve a la cama de nube y acuéstate con el antifaz');}
            else w.setObj(`Lleva las ovejas al corral (${asleep}/6)`);}}
        s.g.position.set(s.x,0,s.z);s.g.rotation.y+=(((s.face-s.g.rotation.y+Math.PI*3)%TT)-Math.PI)*Math.min(1,dt*8);w.animLegs(s.g,t,sp>.5?1:sp);});
      zz.forEach(q=>{q.ph+=dt;q.z.position.y=1.2+(q.ph%2)*.6;q.z.material.opacity=1-(q.ph%2)/2;});
      nightmares.forEach((n,i)=>{n.t+=dt;if(live){n.a+=Math.sin(n.t*.7+i)*dt*.8;const dh=Math.hypot(n.x-HS.x,n.z-HS.z);let vx=Math.cos(n.a),vz=Math.sin(n.a);if(dh<4&&phase==='herd'){vx=vx*.4+(HS.x-n.x)/dh*.6;vz=vz*.4+(HS.z-n.z)/dh*.6;}
          let nx=n.x+vx*1.25*dt,nz=n.z+vz*1.25*dt;if(blocked(nx,nz,.5)||Math.hypot(nx-PC.x,nz-PC.z)<PC.r+1.2){n.a+=Math.PI*.7;nx=n.x;nz=n.z;}n.x=nx;n.z=nz;
          if(dh<.95&&t-lastScare>2.2&&HS.stun<=0){lastScare=t;HS.stun=1.1;const a=Math.atan2(HS.z-n.z,HS.x-n.x);HS.kb={x:Math.cos(a)*7,z:Math.sin(a)*7};w.addTime(-5);G.tone(180,.4,'sawtooth',.08);G.tone(120,.4,'sawtooth',.06,.1);say('nightmare',{n:hearts-1});hurt();}}
        n.g.position.set(n.x,Math.sin(n.t*2)*.15,n.z);n.g.rotation.y=Math.atan2(HS.x-n.x,HS.z-n.z);});},
    _dbg:{sheep,nightmares,PC,get asleep(){return asleep;},get phase(){return phase;}}};}

G.games.adv6=cx=>G.mount3D(cx,level6);G.games.adv9=cx=>G.mount3D(cx,level9);G.games.adv11=cx=>G.mount3D(cx,level11);G.games.adv14=cx=>G.mount3D(cx,level14);G.games.adv19=cx=>{const go=()=>G.mount3D(cx,level19);let seen=0;try{seen=localStorage.getItem('adv19intro');}catch(e){}
  if(seen||!G.cine3d)return go();try{localStorage.setItem('adv19intro','1');}catch(e){}
  G.cine3d([{bg:'dream',kicker:'Día 19',title:'El prado de los sueños',cam:0,chars:[{k:'nightmare',x:-2.5,z:-2.5},{k:'nightmare',x:2.6,z:-3}],lines:[
    'Detrás de la última colina del reino hay un prado donde pastan las ovejas soñadoras, unas ovejas tan suaves que quien las cuenta antes de dormir sueña cosas bonitas toda la noche.',
    'Pero esa noche alguien dejó abierta la puerta del corral. Las seis ovejas se dispersaron por el prado, y desde el bosque de nubes empezaron a salir las pesadillas: nubes oscuras con ojos rojos que asustan todo lo que tocan.']},
   {bg:'dream',cam:1,chars:[{k:'hero',x:-.8,z:2.6,ry:.4,name:'Pokiesota'},{k:'fairy',x:.9,z:1.6,ry:-.5,name:'Hada de los Sueños'},{k:'donarta',x:1.9,z:2.8,ry:-.7,name:'DonaRta'}],lines:[
    {who:'Hada de los Sueños',t:'Sin las ovejas en su corral, nadie en el reino puede dormir. Ni los niños, ni los abuelos, ni los gatos, que son los que más duermen.'},
    {who:'Hada de los Sueños',t:'Las ovejas huyen de quien se les acerca. Ponte detrás de ellas y empújalas hacia el corral. Y no dejes que las pesadillas te toquen.'},
    {who:'DonaRta',t:'Arrear ovejas sin que te alcancen las pesadillas. Fácil. Yo me quedo aquí, cuidando… el horizonte.'}]}],go);};
})();
