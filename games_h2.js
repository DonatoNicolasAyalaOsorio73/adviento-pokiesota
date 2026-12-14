/* ===== Día 24 · los caminos de la aventura (cada decisión es su propio juego 3D) ===== */
(function(){
const R=(a,b)=>a+Math.random()*(b-a),TT=Math.PI*2,near=(a,b,c,d)=>Math.hypot(a-c,b-d);
const E=()=>G.E24,CC=()=>G.cine3dChars;
const mount=f=>cx=>G.mount3D(cx,f);
function water(w,col='#2a5b92',size=80,cz=0){const{T,mesh}=w;const g=new T.PlaneGeometry(size,size,40,40);const m=mesh(g,new T.MeshPhysicalMaterial({color:col,roughness:.15,clearcoat:1,flatShading:true}),0,-.25,cz,w.scene,false);m.rotation.x=-Math.PI/2;const base=g.attributes.position.array.slice();
  return t=>{const a=g.attributes.position.array;for(let i=0;i<a.length;i+=3)a[i+2]=base[i+2]+Math.sin(base[i]*.5+t*1.4)*.1+Math.cos(base[i+1]*.4+t*1.1)*.08;g.attributes.position.needsUpdate=true;};}
function hearts(n,max){return '❤'.repeat(Math.max(0,n))+'♡'.repeat(Math.max(0,max-n));}

/* ---------- 1A · Remar entre icebergs ---------- */
function lvRow(w){const{T,scene,M,mesh,grp,rbox,HS,cx}=w;const o=cx.opts||{};const say=w.say;const GOAL=o.goal||450,LIVES=o.lives||3;
  w.bounds=[-4.2,4.2,3,6];HS.x=0;HS.z=4.5;scene.background=new T.Color('#1a2a55');scene.fog=new T.Fog('#1a2a55',14,40);
  w.light({sky:'#a8c8ff',gnd:'#1a3050',sun:'#eaf2ff',si:1.4,hi:1.05,ext:10,pos:[5,12,8]});const wav=water(w);
  const boat=grp(0,0,4.5);mesh(rbox(1.3,.45,2.2,.2),M('#c0563e'),0,-.08,0,boat);mesh(rbox(1.1,.08,2,.05),M('#e8c8a0'),0,.12,0,boat);
  const oars=[-1,1].map(q=>{const g=grp(q*.7,.25,0,boat);mesh(new T.CylinderGeometry(.03,.03,1.4,6),M('#8a5a3c'),0,0,0,g).rotation.z=q*1.2;return g;});
  for(let i=0;i<14;i++){const c=mesh(new T.ConeGeometry(R(1,2.2),R(3,6),6),new T.MeshPhysicalMaterial({color:'#dff4ff',roughness:.2,clearcoat:1,flatShading:true}),(i%2?1:-1)*R(7,12),0,R(-40,10));}
  const bergs=[];const foam=[];for(let i=0;i<40;i++){const f=mesh(new T.PlaneGeometry(.3,.08),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.6}),R(-5,5),-.1,R(-30,8),scene,false);f.rotation.x=-Math.PI/2;foam.push(f);}
  const fish=[];let dist=0,lives=LIVES,spawnT=1,fishT=3,inv=0,v=6,ended=false;const iceM=new T.MeshPhysicalMaterial({color:'#e8f8ff',roughness:.15,clearcoat:1,flatShading:true,emissive:'#4a8ad0',emissiveIntensity:.15});
  return{title:'Remar hasta la Cueva bajo el Mar',blurb:'Lleva el bote del barquero entre los icebergs. Muévete a los lados para esquivarlos y atrapa los peces dorados para avanzar más rápido.',time:110,camDist:1.1,speed:5,
    camTarget:()=>({x:HS.x*.3,z:HS.z-2.8,d:1.35}),
    start(){w.setObj(`Llega a la cueva (${GOAL} m)`);G.dialog([{who:'Barquero',t:'Rema con calma, que el mar de noche es traicionero. Los icebergs no avisan.'},'Izquierda, derecha, y nada de abrazar icebergs.'],{mood:'think'});},
    status:()=>`${Math.floor(dist)}/${GOAL} m · ${hearts(lives,LIVES)}`,timeout:()=>`Llegaste a ${Math.floor(dist)} de ${GOAL} metros. Atrapa peces dorados: cada uno te empuja hacia adelante.`,
    update(dt,t,live){wav(t);boat.position.set(HS.x,Math.sin(t*2)*.05,HS.z);boat.rotation.z=Math.sin(t*1.7)*.06-(HS.spd>.1?Math.sin(HS.face)*.12:0);oars.forEach((g,i)=>g.rotation.x=Math.sin(t*6+i*Math.PI)*.6);HS.face=Math.PI;
      if(!live||ended)return;v=Math.min(9.5,5.5+dist/110);dist+=v*dt;inv-=dt;
      foam.forEach(f=>{f.position.z+=v*dt;if(f.position.z>9)f.position.z-=40;});
      spawnT-=dt;if(spawnT<=0){spawnT=Math.max(.72,1.3-dist/650);const big=R(.7,1.3);const m=mesh(new T.IcosahedronGeometry(big,0),iceM,R(-3.8,3.8),.1,-30);m.scale.y=.75;bergs.push({m,r:big*.85});if(Math.random()<.22){const m2=mesh(new T.IcosahedronGeometry(big*.8,0),iceM,R(-3.8,3.8),.1,-31.5);bergs.push({m:m2,r:big*.7});}}
      fishT-=dt;if(fishT<=0){fishT=R(2.5,4);const g=grp(R(-3.6,3.6),.3,-30);mesh(w.sph(.18),M('#ffd23f',{metalness:.5,roughness:.2,emissive:'#7a5a10',emissiveIntensity:.5}),0,0,0,g).scale.set(1.6,.8,.7);const gl=w.glow('#ffe08a',1);g.add(gl);fish.push(g);}
      for(let i=bergs.length-1;i>=0;i--){const b=bergs[i];b.m.position.z+=v*dt;b.m.rotation.y+=dt*.3;if(inv<=0&&Math.abs(b.m.position.z-HS.z)<b.r*.8+.45&&Math.abs(b.m.position.x-HS.x)<b.r*.8+.35){lives--;inv=1.2;HS.stun=.4;G.sfx.bad();w.burst(new T.Vector3(HS.x,.6,HS.z),'#dff4ff',16);say('e_berg',{n:lives});
          if(lives<=0){ended=true;w.end(false,'El bote no aguantó más',`Llegaste a ${Math.floor(dist)} de ${GOAL} metros. Mira el agua de lejos: los icebergs vienen en parejas.`);}}
        if(b.m.position.z>12){scene.remove(b.m);bergs.splice(i,1);}}
      for(let i=fish.length-1;i>=0;i--){const f=fish[i];f.position.z+=v*dt;f.rotation.y+=dt*4;f.position.y=.3+Math.abs(Math.sin(t*4+i))*.4;if(near(f.position.x,f.position.z,HS.x,HS.z)<.8){dist+=25;scene.remove(f);fish.splice(i,1);G.tone(988,.15,'triangle',.07);say('e_fish');continue;}if(f.position.z>12){scene.remove(f);fish.splice(i,1);}}
      w.hero.visible=inv>0?Math.floor(inv*12)%2===0:true;
      if(dist>=GOAL&&!ended){ended=true;bergs.forEach(b=>scene.remove(b.m));w.celebrate(['La boca de la cueva aparece entre la niebla, azul y quieta, como un bostezo del mar.','El barquero, allá lejos en el muelle, por fin se queda dormido. Misión cumplida, en más de un sentido.']);}}};}

/* ---------- 1B · El sombrero que se lleva el viento ---------- */
function lvHat(w){const{T,scene,M,mesh,grp,rbox,solid,acts,HS,cx}=w;const o=cx.opts||{};const say=w.say;const GOAL=o.goal||7;
  w.bounds=[-6.5,6.5,-6,6];HS.x=0;HS.z=4;scene.background=new T.Color('#1a2a55');scene.fog=new T.Fog('#1a2a55',16,40);
  w.light({sky:'#a8c8ff',gnd:'#1a3050',sun:'#eaf2ff',si:1.4,hi:1.05,ext:10,pos:[5,12,8]});const wav=water(w,'#2a5b92',80,-10);
  const planks=w.canvasTex(256,256,(c,W,H)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#9a6a48':'#8a5a3c';c.fillRect(0,i*H/8,W,H/8);c.fillStyle='#5a3a26';c.fillRect(0,i*H/8,W,2);}},[3,3]);
  const dock=mesh(new T.BoxGeometry(14,.4,13),new T.MeshStandardMaterial({map:planks,roughness:.85}),0,-.2,0);dock.receiveShadow=true;
  const tops=[[0,0,0]];[[-4,-3,1],[4,-2.6,1],[-3.6,2.6,1.2],[4.4,3,.8],[0,-4.4,1.6],[-5.6,-.2,.7]].forEach(([x,z,hh])=>{mesh(rbox(1.1,hh,1.1,.07),M(Math.random()<.5?'#c98a5e':'#b47a4e'),x,hh/2,z);solid(x,z,1.1,1.1,hh);tops.push([x,z,hh]);});
  for(let i=0;i<4;i++){mesh(new T.CylinderGeometry(.15,.18,1.6,8),M('#6a4428'),-6.5+i*4.3,.4,-6.4);}
  const barq=w.makeCritter(CC().SPEC.barquero);barq.position.set(-5.4,0,4.6);scene.add(barq);
  const hat=grp(0,2,0);mesh(new T.CylinderGeometry(.5,.55,.05,24),M('#f2d27a',{roughness:.9}),0,0,0,hat);mesh(new T.CylinderGeometry(.25,.28,.24,24),M('#f2d27a',{roughness:.9}),0,.14,0,hat);mesh(new T.CylinderGeometry(.285,.285,.06,24),M('#3a7ad0'),0,.08,0,hat);const hg=w.glow('#ffe08a',1);hat.add(hg);
  const shadow=mesh(new T.CircleGeometry(.45,20),new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.25,depthWrite:false}),0,.02,0,scene,false);shadow.rotation.x=-Math.PI/2;
  const H={mode:'fly',t:0,from:[0,2,0],to:[0,0,0],land:1.5,caught:0};function flyTo(){const p=tops[Math.floor(R(0,tops.length))%tops.length];const x=p[2]?p[0]:R(-5.5,5.5),z=p[2]?p[1]:R(-5,5);H.from=[hat.position.x,hat.position.y,hat.position.z];H.to=[x,p[2]||0,z];H.mode='fly';H.t=0;H.dur=R(1.2,1.8)-H.caught*.06;G.tone(300,.3,'sine',.04);}
  const gulls=[];let gullT=6,catches=0,stole=0;
  acts.push({label:'¡Atrapar el sombrero!',x:()=>hat.position.x,z:()=>hat.position.z,y:()=>Math.max(0,hat.position.y-.3),r:1.0,get off(){return H.mode!=='land';},act(){catchIt();}});
  function catchIt(){catches++;H.caught=catches;w.burst(hat.position.clone(),'#ffd166',18);[784,988,1175].forEach((f,i)=>G.tone(f,.15,'triangle',.07,i*.08));say('e_hat',{n:catches});
    if(catches>=GOAL){H.mode='done';hat.position.set(-5.4,1.55,4.6);w.celebrate([{who:'Barquero',t:'¡Mi sombrero de la suerte! ¡Once Navidades sin él!'},{who:'Barquero',t:'Toma, el mapa del Puente de Galletas. Y un abrazo que huele a sal. No es negociable.'}]);}
    else{H.mode='hold';H.t=0;}}
  return{title:'El sombrero de la suerte',blurb:'El viento juega con el sombrero del barquero. Corre a donde cae, salta para alcanzarlo en el aire y atrápalo antes de que vuelva a volar. Cuidado con las gaviotas ladronas.',time:o.time||70,camDist:1.15,
    start(){flyTo();w.setObj(`Atrapa el sombrero (${catches}/${GOAL})`);G.dialog([{who:'Barquero',t:'¡Ahí va otra vez! Cada vez que lo toco, el viento se lo lleva. Es como si el sombrero tuviera opiniones.'}],{mood:'think'});},
    status:()=>`Sombrero ${catches}/${GOAL}`,timeout:()=>`Lo atrapaste ${catches} de ${GOAL} veces. Corre a la sombra en el suelo: ahí es donde va a caer.`,
    update(dt,t,live){wav(t);w.animCritter(barq,t,false);barq.lookAt(hat.position.x,0,hat.position.z);
      if(H.mode==='done'||!live){shadow.visible=H.mode!=='done';return;}
      H.t+=dt;if(H.mode==='fly'){const k=Math.min(1,H.t/H.dur);hat.position.set(H.from[0]+(H.to[0]-H.from[0])*k,H.from[1]+(H.to[1]+.1-H.from[1])*k+Math.sin(k*Math.PI)*2.5,H.from[2]+(H.to[2]-H.from[2])*k);hat.rotation.y+=dt*8;hat.rotation.z=Math.sin(t*6)*.3;
          if(HS.y>.5&&near(hat.position.x,hat.position.z,HS.x,HS.z)<.8&&Math.abs(hat.position.y-(HS.y+1))<.8){catchIt();return;}
          if(k>=1){H.mode='land';H.t=0;H.land=Math.max(.9,1.8-catches*.12);hat.rotation.z=0;}}
      else if(H.mode==='land'){hat.rotation.y=Math.sin(t*10)*.2*(H.t/H.land);if(H.t>H.land){flyTo();say('e_hatfly');}}
      else if(H.mode==='hold'){hat.position.set(HS.x,HS.y+1.65,HS.z);if(H.t>.8){flyTo();w.setObj(`Atrapa el sombrero (${catches}/${GOAL})`);}}
      shadow.position.set(H.mode==='fly'?H.to[0]:hat.position.x,(H.mode==='fly'?H.to[1]:Math.max(0,hat.position.y-.1))+.03,H.mode==='fly'?H.to[2]:hat.position.z);shadow.visible=H.mode!=='hold';
      gullT-=dt;if(gullT<=0){gullT=R(5,8);const g=grp(-9,4,R(-4,4));mesh(w.sph(.25),M('#ffffff'),0,0,0,g).scale.set(1.4,.8,.8);[-1,1].forEach(q=>{const wg=mesh(new T.BoxGeometry(.7,.04,.25),M('#e8ecf5'),q*.4,.05,0,g);wg.userData.q=q;});gulls.push({g,t:0,z:HS.z});say('e_gull');}
      for(let i=gulls.length-1;i>=0;i--){const gu=gulls[i];gu.t+=dt;const x=-9+gu.t*7;gu.g.position.set(x,Math.max(.8,4-Math.sin(Math.min(1,gu.t/2.6)*Math.PI)*3.2),gu.z);gu.g.children.forEach(c=>{if(c.userData.q)c.rotation.z=c.userData.q*Math.sin(t*14)*.5;});
        if(near(x,gu.z,HS.x,HS.z)<.8&&gu.g.position.y<1.6&&HS.stun<=0){HS.stun=.6;w.addTime(-3);G.sfx.bad();say('e_gullhit');}if(x>10){scene.remove(gu.g);gulls.splice(i,1);}}}};}

/* ---------- 2A · Espejos de hielo en la Cueva bajo el Mar ---------- */
function lvMirror(w){const{T,scene,M,mesh,grp,rbox,solid,acts,HS,cx}=w;const o=cx.opts||{};const say=w.say;
  const CS=1.6,COLS=7,ROWS=6,X0=-(COLS-1)*CS/2,Z0=-(ROWS-1)*CS/2-1;const cxp=c=>X0+c*CS,czp=r=>Z0+r*CS;
  w.bounds=[X0-1.6,-X0+1.6,Z0-1.4,Z0+(ROWS-1)*CS+3.4];HS.x=0;HS.z=Z0+(ROWS-1)*CS+2.4;scene.background=new T.Color('#07061a');scene.fog=new T.Fog('#07061a',12,30);
  w.light({sky:'#6a8aff',gnd:'#0a0820',sun:'#bfe0ff',si:.9,hi:.75,ext:10,pos:[3,12,6]});
  const fl=mesh(new T.PlaneGeometry(30,30),new T.MeshStandardMaterial({color:'#2a3358',roughness:.7}),0,0,0,scene,false);fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const t=mesh(new T.PlaneGeometry(CS*.94,CS*.94),new T.MeshStandardMaterial({color:(r+c)%2?'#34406a':'#2c3660',roughness:.5}),cxp(c),.012,czp(r),scene,false);t.rotation.x=-Math.PI/2;t.receiveShadow=true;}
  const crysM=new T.MeshPhysicalMaterial({color:'#9fd8ff',emissive:'#2b6aa8',emissiveIntensity:.5,roughness:.1,clearcoat:1,flatShading:true});
  for(let i=0;i<30;i++){const a=Math.random()*TT,r=R(8,12);const c=mesh(new T.ConeGeometry(R(.3,.7),R(1.5,4),6),crysM,Math.cos(a)*r,R(0,1),Math.sin(a)*r-1);if(Math.random()<.4){c.position.y=6;c.rotation.x=Math.PI;}}
  const PUZ=[{src:[-1,1],dir:[1,0],goal:[7,4],mir:[[1,4,'/'],[5,4,'\\'],[1,1,'/'],[5,0,'\\'],[1,0,'/']],blk:[[6,0],[0,3]]},
    {src:[-1,0],dir:[1,0],goal:[7,5],mir:[[1,0,'\\'],[1,3,'/'],[1,1,'\\'],[4,1,'\\'],[4,3,'/'],[3,3,'/'],[3,5,'\\']],blk:[[5,1],[6,2],[0,3],[0,4]]}];
  let pi=0,cur=null,beams=[],solved=false,rot=0;const lamp=grp(0,0,0);mesh(new T.CylinderGeometry(.35,.45,1,16),M('#5a4a8a'),0,.5,0,lamp);const lg=w.glow('#fff1a8',2.4);lg.position.y=1.1;lamp.add(lg);
  const seal=mesh(new T.OctahedronGeometry(.7,1),new T.MeshPhysicalMaterial({color:'#bff4ff',emissive:'#5fd0ff',emissiveIntensity:.5,roughness:.05,clearcoat:1,flatShading:true}),0,1,0);const sg=w.glow('#8fe8ff',3);seal.add(sg);
  const beamM=new T.MeshBasicMaterial({color:'#fff3b0',transparent:true,opacity:.85});
  function build(){if(cur){cur.objs.forEach(m=>scene.remove(m));cur.sol.forEach(s=>w.solids.splice(w.solids.indexOf(s),1));}const P=PUZ[pi];cur={P,objs:[],sol:[],mir:[]};
    lamp.position.set(cxp(P.src[0])+.3,0,czp(P.src[1]));seal.position.set(cxp(P.goal[0])-.3,1,czp(P.goal[1]));
    P.blk.forEach(([c,r])=>{const m=mesh(new T.CylinderGeometry(.5,.6,1.8,6),crysM,cxp(c),.9,czp(r));cur.objs.push(m);cur.sol.push(solid(cxp(c),czp(r),1,1,1.8));});
    P.mir.forEach(([c,r,init],k)=>{const g=grp(cxp(c),0,czp(r));mesh(new T.CylinderGeometry(.32,.38,.3,16),M('#5a4a8a'),0,.15,0,g);const pane=grp(0,.95,0,g);mesh(rbox(1.15,1.1,.1,.04),new T.MeshPhysicalMaterial({color:'#e6f4ff',metalness:.95,roughness:.05,clearcoat:1}),0,0,0,pane);mesh(rbox(1.25,1.2,.06,.03),M('#ffd166',{metalness:.7}),0,0,-.05,pane);
      const mm={c,r,o:init==='/'?'\\':'/',g,pane};setPane(mm);cur.mir.push(mm);cur.objs.push(g);cur.sol.push(solid(cxp(c),czp(r),.9,.9,1.6));
      acts.push({label:'Girar el espejo',x:()=>cxp(c),z:()=>czp(r),r:1.25,get off(){return solved||!cur||!cur.mir.includes(mm);},act(){mm.o=mm.o==='/'?'\\':'/';setPane(mm);G.tone(520,.08,'triangle',.05);rot++;trace();}});});
    trace();w.setObj(`Guía la luz hasta el cristal (sala ${pi+1}/2)`);}
  function setPane(mm){mm.pane.rotation.y=mm.o==='/'?Math.PI/4:-Math.PI/4;}
  function trace(){beams.forEach(b=>scene.remove(b));beams=[];const P=cur.P;let c=P.src[0],r=P.src[1],dx=P.dir[0],dz=P.dir[1];let px=cxp(c)+.3,pz=czp(r),hit=false;
    for(let s=0;s<60;s++){c+=dx;r+=dz;const blk=P.blk.some(([bc,br])=>bc===c&&br===r);const out=c<0||c>=COLS||r<0||r>=ROWS;
      if(c===P.goal[0]&&r===P.goal[1]){seg(px,pz,cxp(c)-.3,czp(r));hit=true;break;}
      if(blk||out){seg(px,pz,blk?cxp(c)-dx*.5:cxp(c)-dx*.5,blk?czp(r)-dz*.5:czp(r)-dz*.5);break;}
      const mm=cur.mir.find(m=>m.c===c&&m.r===r);if(mm){seg(px,pz,cxp(c),czp(r));px=cxp(c);pz=czp(r);if(mm.o==='/'){const t=dx;dx=-dz;dz=-t;}else{const t=dx;dx=dz;dz=t;}}}
    seal.material.emissiveIntensity=hit?1.6:.5;
    if(hit&&!solved){solved=true;say('e_mirror_ok',{n:pi+1});[659,784,988,1318].forEach((f,i)=>G.tone(f,.22,'triangle',.07,i*.1));w.burst(seal.position.clone(),'#bff4ff',30);
      setTimeout(()=>{if(pi===0){pi=1;solved=false;build();G.dialog(['La primera sala se abre con un crujido de cristal. La segunda tiene más espejos… y más columnas estorbando.'],{mood:'think'});}
        else w.celebrate(['El cristal se parte en mil luces y deja ver la salida: una escalera de hielo que sube hacia el pueblo.','Afuera ya se oye algo raro: todos los relojes del pueblo marcan la misma hora.']);},1100);}}
  function seg(x0,z0,x1,z1){const L=Math.hypot(x1-x0,z1-z0);if(L<.01)return;const m=mesh(new T.CylinderGeometry(.07,.07,L,8),beamM,(x0+x1)/2,1.0,(z0+z1)/2,scene,false);m.rotation.z=Math.PI/2;m.rotation.y=-Math.atan2(z1-z0,x1-x0);beams.push(m);const g=w.glow('#fff3b0',.6);g.position.set(x1,1,z1);scene.add(g);beams.push(g);}
  return{title:'La Cueva bajo el Mar',blurb:'La salida está sellada con un cristal que solo se abre con luz. Gira los espejos de hielo para guiar el rayo de la linterna hasta el cristal. Las columnas bloquean la luz.',time:o.time||240,camDist:1.35,
    camTarget:()=>({x:HS.x*.4,z:HS.z*.4+Z0*.4+1.2,d:1.35}),
    start(){build();G.dialog(['El rayo de la linterna rebota en los espejos como una pelota de luz. Gira cada espejo para cambiar hacia dónde la manda.'],{mood:'think'});},
    status:()=>`Sala ${pi+1}/2 · giros ${rot}`,timeout:()=>`Ibas en la sala ${pi+1}. Sigue el rayo desde la linterna y gira solo el espejo donde se pierde.`,
    update(dt,t){seal.rotation.y=t*.6;beams.forEach((b,i)=>{if(b.material===beamM)b.material.opacity=.7+Math.sin(t*8)*.15;});}};}

/* ---------- 2B · El Puente de Galletas ---------- */
function lvCookie(w){const{T,scene,M,mesh,grp,rbox,solid,HS,cx}=w;const o=cx.opts||{};const say=w.say;const LIVES=o.lives||3;
  w.bounds=[-4.2,4.2,-34,9];HS.x=0;HS.z=7;scene.background=new T.Color('#3a2a5f');scene.fog=new T.Fog('#3a2a5f',14,34);
  w.light({sky:'#ffe0f0',gnd:'#806090',sun:'#fff0e0',si:1.5,hi:1.1,ext:10,pos:[5,12,6]});
  const milk=mesh(new T.PlaneGeometry(60,80),new T.MeshPhysicalMaterial({color:'#fffaf2',roughness:.3,clearcoat:.6}),0,-.3,-12,scene,false);milk.rotation.x=-Math.PI/2;
  [[9,4.5],[-14,-17],[-30,-34.5]].forEach(([a,b])=>{const g=mesh(rbox(9,1,a-b,.2),M('#d9a066',{roughness:.8}),0,-.5,(a+b)/2,scene);g.receiveShadow=true;const top=mesh(rbox(8.6,.06,a-b-.4,.03),M('#fff6e8'),0,.01,(a+b)/2,scene,false);});
  const ck=[];const layout=[[0,3],[-1.6,1.4],[.6,-.2],[2,-1.8],[.2,-3.4],[-1.8,-5],[-.4,-6.6],[1.4,-8.2],[0,-9.8],[-1.4,-11.4],[.6,-12.9],
    [1.8,-18.6],[0,-20.2],[-1.8,-21.8],[-.2,-23.4],[1.6,-25],[0,-26.6],[-1.6,-28.2]];
  layout.forEach(([x,z],i)=>{const m=grp(x,0,z);mesh(new T.CylinderGeometry(.75,.75,.6,22),M('#c8844a',{roughness:.85}),0,-.05,0,m);mesh(new T.CylinderGeometry(.7,.7,.06,22),M('#fff1e0'),0,.27,0,m,false);
    for(let k=0;k<5;k++)mesh(w.sph(.06),M(['#ff6fae','#4fc3ff','#ffd23f'][k%3]),Math.cos(k*1.3)*.4,.3,Math.sin(k*1.3)*.4,m,false);
    const s=solid(x,z,1.3,1.3,.25);ck.push({m,s,x,z,t:0,state:'ok',back:0});});
  const CPS=[7,-15.5,-31];let cp=0,lives=LIVES,done=false;const inMilk=z=>(z<4.5&&z>-14)||(z<-17&&z>-30);
  return{title:'El Puente de Galletas',blurb:'El puente se rompió en galletas que flotan sobre la leche helada. Salta de galleta en galleta y no te quedes quieta: se desmoronan poco después de pisarlas.',time:o.time||150,camDist:1.05,
    start(){w.setObj('Cruza el puente de galletas');G.dialog(['Galletas flotando sobre leche. El desayuno más peligroso del mundo.','Salta rápido: cada galleta aguanta un ratito y luego se hace migajas.'],{mood:'think'});},
    status:()=>`${hearts(lives,LIVES)}`,timeout:()=>'Salta sin detenerte: las galletas se rompen un segundo después de pisarlas.',
    update(dt,t,live){ck.forEach((c,i)=>{c.m.position.y=Math.sin(t*1.8+i)*.04;
      const on=HS.ground&&Math.abs(HS.y-.25)<.08&&near(HS.x,HS.z,c.x,c.z)<.75;
      if(c.state==='ok'&&on&&live){c.state='crack';c.t=0;G.tone(400,.05,'triangle',.03);}
      if(c.state==='crack'){c.t+=dt;c.m.rotation.z=Math.sin(t*40)*.05*c.t;if(c.t>(o.easy?1.6:1.15)){c.state='gone';c.back=3.5;c.s.top=-5;w.burst(new T.Vector3(c.x,.2,c.z),'#c8844a',12);G.tone(200,.15,'triangle',.05);}}
      if(c.state==='gone'){c.m.position.y=-2;c.back-=dt;if(c.back<=0){c.state='ok';c.s.top=.25;c.m.rotation.z=0;}}});
      CPS.forEach((z,i)=>{if(i>cp&&HS.z<z+.5){cp=i;G.tone(988,.15,'triangle',.06);say('e_flag',{n:i});}});
      if(live&&inMilk(HS.z)&&HS.y<.05){lives--;G.tone(200,.3,'sine',.06);w.burst(new T.Vector3(HS.x,0,HS.z),'#ffffff',16);say('e_milk',{n:lives});
        if(lives<=0){w.end(false,'Plaf, a la leche',`Llegaste hasta la galleta ${ck.filter(c=>c.z>HS.z).length}. Planea el salto antes de caer: la galleta siguiente siempre está en diagonal.`);return;}HS.x=0;HS.z=CPS[cp];HS.y=0;HS.vy=0;HS.stun=.4;}
      if(live&&HS.z<-31&&!done){done=true;w.celebrate(['Cruzaste. Detrás de ti el puente termina de deshacerse en migajas que se hunden despacito en la leche.','Al otro lado se ve un pueblo donde todos los relojes marcan la misma hora. Eso no puede ser bueno.']);}}};}

/* ---------- 3A · Guerra de bolas de nieve ---------- */
function lvFight(w){const{T,scene,M,mesh,grp,rbox,solid,acts,HS,cx}=w;const o=cx.opts||{};const say=w.say;const NEED=o.need||2;
  w.bounds=[-8,8,-7,7];HS.x=0;HS.z=5;scene.background=new T.Color('#2a1f4f');scene.fog=new T.Fog('#2a1f4f',16,36);
  w.light({sky:'#d0c0ff',gnd:'#40306a',sun:'#ffe6d0',si:1.5,hi:1.05,ext:11,pos:[6,12,6]});E().ground(w,'#ffffff',[60,60],E().snowTex(w));const snow=E().snowfall(w,220,10);
  const sb=E().snowballs(w);const S=CC();
  const walls=[[-5,-3.4],[0,-4.4],[5,-3.4],[-2.6,-1],[2.6,-1]];walls.forEach(([x,z])=>{mesh(rbox(2,.9,.6,.25),M('#f4f8ff',{roughness:.95}),x,.45,z);solid(x,z,2,.6,.9);});
  const foes=walls.concat([[0,-6.2]]).map(([x,z],i)=>{const s=S.snowman(w,{hat:'guard'});s.position.set(x,0,z-.7);scene.add(s);return{s,x,z:z-.7,hp:NEED,duck:0,t:R(1,3),dt:R(2,4),down:false};});
  const piles=[[-6,3.5],[6,3.5],[0,2.4]].map(([x,z])=>{mesh(w.sph(.55),M('#ffffff',{roughness:1}),x,.1,z,scene).scale.y=.5;return[x,z];});
  let ball=null,thrown=[],hits=0,hurtN=0;
  piles.forEach(([x,z])=>acts.push({label:'Hacer una bola de nieve',x:()=>x,z:()=>z,r:1.3,get off(){return !!ball;},act(){ball=mesh(w.sph(.18),M('#ffffff'),0,0,0,scene);w.pick(ball);G.tone(300,.08,'triangle',.05);}}));
  const throwAct={label:'¡Lanzar!',x:()=>HS.x,z:()=>HS.z,r:9,get off(){return !ball;},act(){const tgt=foes.filter(f=>!f.down).sort((a,b)=>near(a.x,a.z,HS.x,HS.z)-near(b.x,b.z,HS.x,HS.z))[0];if(!tgt)return;w.drop();
    const m=mesh(w.sph(.18),M('#ffffff'),HS.x,1.2,HS.z,scene);thrown.push({m,x0:HS.x,z0:HS.z,f:tgt,t:0,dur:near(tgt.x,tgt.z,HS.x,HS.z)/(o.dragon?14:11)});ball=null;G.tone(600,.06,'triangle',.05);}};acts.push(throwAct);
  let done=false;
  return{title:'Guerra de bolas de nieve',blurb:'Haz bolas en los montones de nieve y lánzaselas a los soldados. Cuando se agachan detrás del muro no les pega. Esquiva las bolas que te tiran: el círculo rojo avisa.',time:o.time||150,camDist:1.2,
    start(){w.setObj(`Derriba a los soldados (0/${foes.length})`);G.dialog([{who:'Soldado de nieve',t:'¡Alto ahí! ¡Por orden de Don Escarcha, esta plaza es de hielo!'},'Ellos son seis. Tú eres una. Las matemáticas dicen que pierdes. Las matemáticas no saben lanzar.'],{mood:'shock'});},
    status:()=>`Soldados ${foes.filter(f=>f.down).length}/${foes.length}`,timeout:()=>'Lanza justo cuando asomen la cabeza: agachados detrás del muro no les pega.',
    update(dt,t,live){snow(dt);sb.update(dt,live,()=>{HS.stun=.6;w.addTime(-4);hurtN++;G.sfx.bad();say('e_snowhit',{n:hurtN});if(ball){w.drop();ball=null;}});
      foes.forEach(f=>{if(f.down){f.s.position.y=Math.max(-1.6,f.s.position.y-dt*1.5);return;}f.s.lookAt(HS.x,0,HS.z);S.animChar(w,f.s,t,false);f.dt-=dt;if(f.dt<=0){f.duck=f.duck?0:1;f.dt=f.duck?R(1,2):R(1.6,3);}
        f.s.position.y+=((f.duck?-.75:0)-f.s.position.y)*dt*8;if(!live)return;f.t-=dt;if(f.t<=0&&!f.duck){f.t=R(2.6,4.2);sb.throw(f.x,1.3,f.z,HS.x+R(-.5,.5),HS.z+R(-.5,.5),1.05);}});
      for(let i=thrown.length-1;i>=0;i--){const b=thrown[i];b.t+=dt;const k=Math.min(1,b.t/b.dur);b.m.position.set(b.x0+(b.f.x-b.x0)*k,1.2+Math.sin(k*Math.PI)*.8,b.z0+(b.f.z-b.z0)*k);
        if(k>=1){scene.remove(b.m);thrown.splice(i,1);w.burst(new T.Vector3(b.f.x,1.2,b.f.z),'#ffffff',10);
          if(b.f.duck||b.f.down){say('e_throwmiss');G.tone(220,.1,'triangle',.04);}else{b.f.hp--;hits++;G.tone(880,.1,'triangle',.06);say('e_throwhit',{n:hits});if(b.f.hp<=0){b.f.down=true;G.tone(523,.2,'triangle',.07);w.setObj(`Derriba a los soldados (${foes.filter(f=>f.down).length}/${foes.length})`);}}}}
      if(!done&&foes.every(f=>f.down)){done=true;sb.clear();w.celebrate(['Los soldados de nieve se rinden, sentados en el suelo, con la nariz de zanahoria torcida.','Todos se van refunfuñando… menos uno, el más chiquito, que se queda mirándote.']);}}};}

/* ---------- 3B · Bengalas para hacerlos bailar ---------- */
function lvDance(w){const{T,scene,M,mesh,grp,HS,cx}=w;const o=cx.opts||{};const say=w.say;const ROUNDS=o.rounds||5,LIVES=o.lives||3;
  w.bounds=[-6,6,-6,6];HS.x=0;HS.z=0;scene.background=new T.Color('#1a1440');scene.fog=new T.Fog('#1a1440',16,36);
  w.light({sky:'#d0c0ff',gnd:'#40306a',sun:'#ffe6d0',si:1.3,hi:1.0,ext:9,pos:[5,12,6]});E().ground(w,'#ffffff',[60,60],E().snowTex(w));
  const COLS=['#ff4d6d','#ffd23f','#3ee0a6','#4fb6ff','#c49cff','#ff9a45'];const S=CC();
  const pads=COLS.map((c,i)=>{const a=i/6*TT-Math.PI/2;const x=Math.cos(a)*3.4,z=Math.sin(a)*3.4;const m=mesh(new T.CylinderGeometry(.85,.9,.12,28),new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.08,roughness:.4}),x,.06,z,scene);m.receiveShadow=true;
    const post=grp(x*1.35,0,z*1.35);mesh(new T.CylinderGeometry(.04,.04,1.2,6),M('#8a5a3c'),0,.6,0,post);const sp=w.glow(c,.2);sp.position.y=1.3;post.add(sp);return{m,x,z,c,sp,i};});
  const ring=[];for(let i=0;i<8;i++){const a=i/8*TT;const s=S.snowman(w,{hat:'guard'});s.position.set(Math.cos(a)*5.6,0,Math.sin(a)*5.6);s.lookAt(0,0,0);scene.add(s);ring.push(s);}
  let round=0,seq=[],stage='show',si=0,t0=0,lives=LIVES,lastPad=-1,joy=0,done=false;
  function newRound(){seq=[];const n=3+round;for(let i=0;i<n;i++){let p;do{p=Math.floor(R(0,6))%6;}while(seq.length&&p===seq[seq.length-1]);seq.push(p);}stage='show';si=0;t0=-.8;say('e_dance_show',{n:round+1});w.setObj(`Mira la secuencia de bengalas (ronda ${round+1}/${ROUNDS})`);}
  function flash(p,on){pads[p].m.material.emissiveIntensity=on?1.4:.08;pads[p].sp.scale.setScalar(on?2.4:.2);}
  return{title:'Bengalas en la plaza',blurb:'Los soldados de nieve bailan cuando nadie los ve. Mira el orden en que se encienden las bengalas y luego pisa las plataformas en ese mismo orden. Cada ronda es más larga.',time:o.time||200,camDist:1.25,
    start(){newRound();G.dialog(['Dicen que los soldados de nieve no resisten una buena bengala. Mira el orden… y repítelo con los pies.'],{mood:'think'});},
    status:()=>`Ronda ${Math.min(round+1,ROUNDS)}/${ROUNDS} · ${hearts(lives,LIVES)}`,timeout:()=>`Llegaste a la ronda ${round+1}. Dile en voz alta los colores mientras se encienden: ayuda.`,
    update(dt,t,live){ring.forEach((s,i)=>{S.animChar(w,s,t+i,false,joy>0||done?'dance':'idle');});if(joy>0)joy-=dt;pads.forEach(p=>p.m.rotation.y=t*.2);
      if(!live||done)return;t0+=dt;const gap=Math.max(.42,.75-round*.06);
      if(stage==='show'){const k=Math.floor(t0/gap);pads.forEach((p,i)=>flash(i,false));if(t0>=0&&k<seq.length){if(t0-k*gap<gap*.7){flash(seq[k],true);if(k!==si){si=k;G.tone(392+seq[k]*70,.2,'triangle',.07);}}}
        if(t0>=0&&k>=seq.length){stage='play';si=0;lastPad=-1;w.setObj(`Pisa las bengalas en orden (0/${seq.length})`);say('e_dance_go');}}
      else if(stage==='play'){const cur=pads.findIndex(p=>near(p.x,p.z,HS.x,HS.z)<.8);
        if(cur>=0&&cur!==lastPad){lastPad=cur;if(cur===seq[si]){flash(cur,true);setTimeout(()=>flash(cur,false),250);G.tone(392+cur*70,.2,'triangle',.08);si++;w.setObj(`Pisa las bengalas en orden (${si}/${seq.length})`);
            if(si>=seq.length){round++;joy=2.2;say('e_dance_ok',{n:round});[523,659,784].forEach((f,i)=>G.tone(f,.15,'triangle',.06,i*.1));
              if(round>=ROUNDS){done=true;w.celebrate(['Los soldados bailan tan feliz que se derriten de la risa, uno por uno, hasta quedar en charquitos sonrientes.','Todos menos uno, el más chiquito, que dejó de bailar para quedarse mirándote.']);}else{stage='wait';t0=0;}}}
          else{lives--;G.sfx.bad();HS.stun=.5;say('e_dance_bad',{n:lives});if(lives<=0){w.end(false,'Los soldados no bailaron',`Llegaste a la ronda ${round+1} de ${ROUNDS}.`);return;}stage='wait';t0=-.6;round=round;}}
        if(cur<0)lastPad=-1;}
      else if(stage==='wait'&&t0>1.2){HS.x=0;HS.z=0;newRound();}},_dbg:{get seq(){return seq;},get stage(){return stage;},pads}};}

/* ---------- 4A · Chocolate caliente en los frascos ---------- */
function lvChoco(w){const{T,scene,M,mesh,grp,acts,solid,HS,cx}=w;const o=cx.opts||{};const say=w.say;const GOAL=o.goal||6,FAILS=o.fails||3;
  w.bounds=[-6,6,-6,5];HS.x=0;HS.z=3;scene.background=new T.Color('#2a1830');scene.fog=new T.Fog('#2a1830',14,32);
  w.light({sky:'#ffd8c0',gnd:'#5a3040',sun:'#ffe6d0',si:1.3,hi:1.0,ext:9,pos:[4,12,6]});
  const fl=mesh(new T.CircleGeometry(9,40),M('#8a5a6a',{roughness:.8}),0,0,0,scene,false);fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;
  for(let i=0;i<20;i++){const a=i/20*TT;mesh(new T.ConeGeometry(R(.5,1),R(2,4),6),M(['#ff9ec8','#ffd6e0','#c49cff'][i%3],{roughness:.4}),Math.cos(a)*8.5,R(.5,1.5),Math.sin(a)*8.5);}
  const pot=grp(0,0,-.5);mesh(new T.CylinderGeometry(.9,.7,1,24),M('#3a3a4a',{metalness:.5}),0,.5,0,pot);const choc=mesh(new T.CylinderGeometry(.82,.82,.05,24),M('#6a3a1e',{roughness:.3}),0,.98,0,pot,false);solid(0,-.5,1.6,1.6,1);
  for(let i=0;i<10;i++){const s=w.glow('#ffffff',.5);s.position.set(R(-.4,.4),1.2+i*.2,-.5+R(-.3,.3));s.material.opacity=.25;scene.add(s);}
  const jars=[...Array(GOAL)].map((_,i)=>{const a=-Math.PI*.9+i/(GOAL-1)*Math.PI*.8;const x=Math.cos(a)*4,z=Math.sin(a)*3.6-.6;const g=grp(x,0,z);
    const glass=mesh(new T.CylinderGeometry(.42,.42,1.2,20,1,true),new T.MeshPhysicalMaterial({color:'#ffe9c0',transparent:true,opacity:.35,roughness:.05,side:T.DoubleSide}),0,.6,0,g,false);
    const fill=mesh(new T.CylinderGeometry(.38,.38,1,20),M('#6a3a1e',{roughness:.3}),0,0,0,g,false);fill.scale.y=.001;
    const band=mesh(new T.TorusGeometry(.43,.025,6,24),new T.MeshBasicMaterial({color:'#3ee0a6'}),0,.06+1.1*.85,0,g,false);band.rotation.x=Math.PI/2;const band2=mesh(new T.TorusGeometry(.43,.025,6,24),new T.MeshBasicMaterial({color:'#ff4d6d'}),0,.06+1.1,0,g,false);band2.rotation.x=Math.PI/2;
    const light=w.glow(['#ff4d6d','#ffd23f','#4fb6ff','#3ee0a6','#c49cff','#ff9a45'][i%6],.6);light.position.y=.6;g.add(light);solid(x,z,.9,.9,1.2);return{g,fill,x,z,lvl:0,state:'empty',light};});
  let carrying=false,pouring=null,done=0,fails=0,cup=null,fin=false;
  acts.push({label:'Llenar la jarra de chocolate',x:()=>0,z:()=>.5,r:1.4,get off(){return carrying||!!pouring;},act(){carrying=true;cup=grp(0,0,0);mesh(new T.CylinderGeometry(.2,.16,.35,16),M('#ffffff'),0,0,0,cup);mesh(new T.CylinderGeometry(.18,.18,.03,16),M('#6a3a1e'),0,.16,0,cup);w.pick(cup);G.tone(330,.1,'triangle',.05);say('e_choco_take');}});
  jars.forEach(j=>acts.push({get label(){return j.state==='pour'?'¡Parar!':'Verter chocolate';},x:()=>j.x,z:()=>j.z+.8,r:1.25,get off(){return j.state==='done'||(!carrying&&j.state!=='pour');},act(){
    if(j.state!=='pour'){if(pouring)return;j.state='pour';pouring=j;j.lvl=0;say('e_choco_pour');}
    else{pouring=null;carrying=false;w.drop();const ok=j.lvl>=.85&&j.lvl<=1.0;if(ok){j.state='done';done++;j.light.scale.setScalar(2.4);w.burst(new T.Vector3(j.x,1.4,j.z),'#ffd166',20);[659,784,988].forEach((f,i)=>G.tone(f,.18,'triangle',.07,i*.08));say('e_choco_ok',{n:done});
        if(done>=GOAL&&!fin){fin=true;w.celebrate(['Los frascos se derriten y las luces salen volando como abejitas de colores, zumbando hacia la cima.','Hueles a chocolate y a victoria. Combinación excelente.']);}}
      else{const over=j.lvl>1;j.state='empty';j.lvl=0;j.fill.scale.y=.001;fails++;G.sfx.bad();say(over?'e_choco_over':'e_choco_low');if(fails>=FAILS)w.end(false,'Se acabó el chocolate',`Llenaste ${done} de ${GOAL} frascos. Para justo entre la línea verde y la roja.`);}
      w.setObj(`Llena los frascos hasta la línea verde (${done}/${GOAL})`);}}}));
  return{title:'Las luces en frascos',blurb:'Lleva chocolate caliente de la olla a cada frasco. Toca Verter y luego Parar cuando el chocolate quede entre la línea verde y la roja. Si te pasas o te quedas corta, se pierde.',time:o.time||200,camDist:1.2,
    start(){w.setObj(`Llena los frascos hasta la línea verde (0/${GOAL})`);G.dialog(['Frascos de dulce congelado con luces adentro. El chocolate caliente los derrite… si lo sirves justo. Ni una gota de más.'],{mood:'think'});},
    status:()=>`Frascos ${done}/${GOAL} · errores ${fails}/${FAILS}`,timeout:()=>`Llenaste ${done} de ${GOAL}. Cada frasco se llena un poco más rápido que el anterior.`,
    _dbg:{jars},update(dt,t,live){choc.rotation.y=t;jars.forEach((j,i)=>{j.light.material.opacity=j.state==='done'?1:.4+Math.sin(t*3+i)*.2;});
      if(pouring&&live){const j=pouring;j.lvl+=dt*(.32+done*.06);j.fill.scale.y=Math.max(.001,Math.min(1.15,j.lvl))*1.1;j.fill.position.y=j.fill.scale.y/2+.06;if(j.lvl>1.15){pouring=null;carrying=false;w.drop();j.state='empty';j.lvl=0;j.fill.scale.y=.001;fails++;G.sfx.bad();say('e_choco_over');if(fails>=FAILS)w.end(false,'Se acabó el chocolate',`Llenaste ${done} de ${GOAL} frascos.`);}}}};}

/* ---------- 4B · La chispa por el cable ---------- */
function lvWire(w){const{T,scene,M,mesh,grp,HS,cx}=w;const o=cx.opts||{};const say=w.say;const LIVES=o.lives||3;
  const PTS=[[0,8],[0,5],[-2.6,3],[-2.6,0],[0,-2],[2.6,-3.4],[2.6,-6.4],[0,-8.4],[-2.8,-9.6],[-2.8,-12.6],[0,-14.6],[2.2,-16.6],[2.2,-19.6],[0,-21.6],[0,-24]];
  w.bounds=[-5,5,-25,9.5];HS.x=0;HS.z=8;scene.background=new T.Color('#0c0a28');scene.fog=new T.Fog('#0c0a28',12,30);
  w.light({sky:'#9fb8ff',gnd:'#1a1a40',sun:'#dfe8ff',si:1.1,hi:.9,ext:10,pos:[4,12,6]});
  const abyss=mesh(new T.PlaneGeometry(40,60),new T.MeshBasicMaterial({color:'#05041a'}),0,-6,-8,scene,false);abyss.rotation.x=-Math.PI/2;
  for(let i=0;i<40;i++){const g=w.glow(['#ffd23f','#4fb6ff','#ff6fae'][i%3],R(.1,.3));g.position.set(R(-8,8),R(-5,-1),R(-24,8));scene.add(g);}
  const tileM=new T.MeshStandardMaterial({color:'#3a4a8a',emissive:'#1a2a6a',emissiveIntensity:.4,roughness:.4});
  const lineM=new T.MeshBasicMaterial({color:'#ffe066'});
  for(let i=0;i<PTS.length-1;i++){const[a,b]=[PTS[i],PTS[i+1]];const L=Math.hypot(b[0]-a[0],b[1]-a[1]);const ang=Math.atan2(b[0]-a[0],b[1]-a[1]);
    const p=mesh(new T.BoxGeometry(1.5,.4,L+1.5),tileM,(a[0]+b[0])/2,-.2,(a[1]+b[1])/2,scene);p.rotation.y=ang;p.receiveShadow=true;
    const c=mesh(new T.BoxGeometry(.08,.05,L),lineM,(a[0]+b[0])/2,.03,(a[1]+b[1])/2,scene,false);c.rotation.y=ang;}
  const end=grp(0,0,-24);const bulb=mesh(w.sph(.5),new T.MeshStandardMaterial({color:'#ffe9a8',emissive:'#ffcc33',emissiveIntensity:.3}),0,1,0,end);
  const segD=(x,z)=>{let best=99,bi=0;for(let i=0;i<PTS.length-1;i++){const[a,b]=[PTS[i],PTS[i+1]];const vx=b[0]-a[0],vz=b[1]-a[1];const L2=vx*vx+vz*vz;let k=((x-a[0])*vx+(z-a[1])*vz)/L2;k=Math.max(0,Math.min(1,k));const d=Math.hypot(x-(a[0]+vx*k),z-(a[1]+vz*k));if(d<best){best=d;bi=i;}}return[best,bi];};
  const zaps=[3,6,9,11].map((si,i)=>{const m=mesh(w.sph(.28),new T.MeshBasicMaterial({color:'#ff4d6d'}),0,.4,0,scene,false);const gl=w.glow('#ff6f8e',1.2);m.add(gl);return{m,si,k:Math.random(),dir:1,spd:.45+i*.06};});
  let lives=LIVES,cpI=0,done=false;const CPI=[0,4,8,11];
  return{title:'La chispa por el cable',blurb:'Lleva la chispa caminando por el cable mágico hasta el árbol. Sal del camino y caes; salta las chispas rojas que corren por el cable.',time:o.time||150,camDist:1.05,
    start(){w.setObj('Lleva la chispa hasta el final del cable');G.dialog(['Un cable de luces sobre el vacío. Camina por el centro, donde brilla la línea dorada. Las chispas rojas se saltan, no se abrazan.'],{mood:'think'});},
    status:()=>hearts(lives,LIVES),timeout:()=>'Ve más despacio en las curvas: el camino es angosto y no perdona.',
    update(dt,t,live){bulb.material.emissiveIntensity=done?2:.3+Math.sin(t*3)*.1;
      zaps.forEach(z=>{z.k+=z.dir*z.spd*dt;if(z.k>1){z.k=1;z.dir=-1;}if(z.k<0){z.k=0;z.dir=1;}const[a,b]=[PTS[z.si],PTS[z.si+1]];const x=a[0]+(b[0]-a[0])*z.k,zz=a[1]+(b[1]-a[1])*z.k;z.m.position.set(x,.4+Math.abs(Math.sin(t*10))*.1,zz);
        if(live&&near(x,zz,HS.x,HS.z)<.5&&HS.y<.5&&HS.stun<=0){HS.stun=.6;lives--;G.sfx.bad();say('e_zap',{n:lives});if(lives<=0){w.end(false,'La chispa se apagó','Salta cuando la chispa roja esté a un paso de ti.');}}});
      if(!live||done)return;const[d,si]=segD(HS.x,HS.z);CPI.forEach((c,i)=>{if(si>=c&&i>cpI){cpI=i;G.tone(988,.12,'triangle',.06);say('e_flag',{n:i});}});
      if(d>.8&&HS.y<.05){lives--;G.tone(200,.3,'sine',.06);say('e_wirefall',{n:lives});if(lives<=0){w.end(false,'La chispa cayó al vacío','Camina por la línea dorada del centro, sobre todo en las curvas.');return;}const p=PTS[CPI[cpI]];HS.x=p[0];HS.z=p[1];HS.y=0;HS.vy=0;HS.stun=.4;}
      if(HS.z<-23.2&&!done){done=true;w.celebrate(['La chispa llega al foco y el cable entero se enciende, luz por luz, en fila, rumbo a la cima.','Si Don Escarcha estaba mirando, ahora sí sabe que vas para allá.']);}}};}

Object.assign(G.games,{e24row:mount(lvRow),e24hat:mount(lvHat),e24mirror:mount(lvMirror),e24cookie:mount(lvCookie),e24fight:mount(lvFight),e24dance:mount(lvDance),e24choco:mount(lvChoco),e24wire:mount(lvWire)});
})();
