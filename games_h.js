/* ===== Día 24 · capítulos jugables en 3D =====
   La plaza de San Cascabel, el pueblo de los relojes, la ladera de hielo y la cima de Don Escarcha. */
(function(){
const R=(a,b)=>a+Math.random()*(b-a),TT=Math.PI*2,near=(a,b,c,d)=>Math.hypot(a-c,b-d);
const CC=()=>G.cine3dChars;

/* elección dentro del mundo 3D (pausa el juego) */
function choose(cx,o){return new Promise(res=>{const wrap=cx.host.querySelector('.a3')||cx.host;G.paused=true;
  const box=G.h('div',{class:'a3-choice'},G.h('h4',{},o.title),o.text?G.h('p',{},o.text):'');
  o.opts.forEach((op,i)=>{const b=G.h('button',{class:'a3-ch'},G.h('b',{},op.t),op.s?G.h('small',{},op.s):'');b.onclick=e=>{e.stopPropagation();box.remove();G.paused=false;G.sfx&&G.sfx.ok&&G.sfx.ok();res(i);};box.append(b);});
  wrap.append(box);});}
/* bolas de nieve con sombra que avisa dónde caen */
function snowballs(w){const{T,mesh,sph,M,scene}=w;const list=[];const ballM=M('#ffffff',{roughness:.9});
  return{throw(fx,fy,fz,tx,tz,t=1.1,big=1){const b=mesh(sph(.16*big),ballM,fx,fy,fz,scene);const sh=mesh(new T.RingGeometry(.25*big,.42*big,24),new T.MeshBasicMaterial({color:'#ff3b5c',transparent:true,opacity:.6,side:T.DoubleSide,depthWrite:false}),tx,.04,tz,scene,false);sh.rotation.x=-Math.PI/2;
      list.push({b,sh,fx,fy,fz,tx,tz,t:0,dur:t,big});G.tone(520,.06,'triangle',.03);},
    update(dt,live,onHit){for(let i=list.length-1;i>=0;i--){const s=list[i];if(live)s.t+=dt;const k=Math.min(1,s.t/s.dur);s.b.position.set(s.fx+(s.tx-s.fx)*k,s.fy+(0-s.fy)*k+Math.sin(k*Math.PI)*2.4,s.fz+(s.tz-s.fz)*k);s.sh.material.opacity=.25+k*.6;s.sh.scale.setScalar(1.4-k*.5);
        if(k>=1){w.burst(new T.Vector3(s.tx,.2,s.tz),'#ffffff',8);G.tone(180,.08,'triangle',.04);if(near(w.HS.x,w.HS.z,s.tx,s.tz)<.55*s.big&&w.HS.y<.8&&w.HS.stun<=0)onHit&&onHit(s);scene.remove(s.b);scene.remove(s.sh);list.splice(i,1);}}},
    clear(){list.forEach(s=>{scene.remove(s.b);scene.remove(s.sh);});list.length=0;}};}
function sleepZ(w,par,y=1.3){const{T}=w;const c=document.createElement('canvas');c.width=64;c.height=64;const x=c.getContext('2d');x.font='900 44px Nunito,sans-serif';x.fillStyle='#bfe6ff';x.fillText('z',18,48);
  const tx=new T.CanvasTexture(c);const sp=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false}));sp.scale.set(.4,.4,.4);sp.position.y=y;par.add(sp);return sp;}
function follower(w,mesh){let px=w.HS.x,pz=w.HS.z+1;return(dt,t)=>{const fx=w.HS.x-Math.sin(w.HS.face)*.7+Math.cos(w.HS.face)*.95,fz=w.HS.z-Math.cos(w.HS.face)*.7-Math.sin(w.HS.face)*.95;px+=(fx-px)*Math.min(1,dt*3);pz+=(fz-pz)*Math.min(1,dt*3);
  mesh.position.set(px,0,pz);mesh.lookAt(w.HS.x,0,w.HS.z);};}
function ground(w,col,size,tex){const{T,mesh}=w;const g=mesh(new T.PlaneGeometry(size[0],size[1]),new T.MeshStandardMaterial({color:col,roughness:.95,map:tex||null}),size[2]||0,0,size[3]||0,w.scene,false);g.rotation.x=-Math.PI/2;g.receiveShadow=true;return g;}
function snowTex(w,base='#eef2ff'){return w.canvasTex(256,256,(c,W,H)=>{c.fillStyle=base;c.fillRect(0,0,W,H);for(let i=0;i<900;i++){c.fillStyle=`rgba(${180+Math.random()*60|0},${190+Math.random()*50|0},255,${Math.random()*.35})`;c.fillRect(Math.random()*W,Math.random()*H,2,2);}},[22,22]);}
function gearMesh(w,s=1,col='#ffd166'){const{T,M,mesh,grp}=w;const g=grp(0,0,0);const m=M(col,{metalness:.55,roughness:.3,emissive:'#7a5a10',emissiveIntensity:.35});
  const d=mesh(new T.CylinderGeometry(.3*s,.3*s,.12*s,20),m,0,0,0,g);d.rotation.x=Math.PI/2;for(let i=0;i<8;i++){const a=i/8*TT;const tth=mesh(w.rbox(.12*s,.14*s,.12*s,.02),m,Math.cos(a)*.34*s,Math.sin(a)*.34*s,0,g);tth.rotation.z=a;}
  const hub=mesh(new T.CylinderGeometry(.09*s,.09*s,.16*s,12),w.M('#7a4a20'),0,0,0,g);hub.rotation.x=Math.PI/2;return g;}
function snowfall(w,n=300,area=14,cxp=0,czp=0){n=Math.round(n*[.4,.7,1][G.Q.lvl]);const{T,scene}=w;const p=[];for(let i=0;i<n;i++)p.push(cxp+R(-area,area),R(0,12),czp+R(-area,area));const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
  scene.add(new T.Points(geo,new T.PointsMaterial({color:'#ffffff',size:.09,transparent:true,opacity:.85})));
  return(dt,wind=0)=>{const a=geo.attributes.position.array;for(let i=0;i<a.length;i+=3){a[i+1]-=dt*(1+(i%5)*.15);a[i]+=wind*dt+Math.sin(a[i+1]+i)*dt*.15;if(a[i+1]<0){a[i+1]=12;}}geo.attributes.position.needsUpdate=true;};}
const ALLYN={cat:'el gato negro',ham:'el hámster',dragon:'el dragoncito de azúcar'};

/* =====================================================================
   PRÓLOGO · La plaza de San Cascabel
   ===================================================================== */
function lvPlaza(w){const{T,scene,M,mesh,grp,rbox,sph,solid,acts,HS,cx}=w;const o=cx.opts||{};const say=w.say;const easy=!!o.easy;
  w.bounds=[-11,11,-11,11];HS.x=0;HS.z=8.5;scene.background=new T.Color('#1a1640');scene.fog=new T.Fog('#1a1640',14,32);
  w.light({sky:'#b9c6ff',gnd:'#3a2f6a',sun:'#dfe6ff',si:1.4,hi:1.0,ext:13,pos:[6,12,8]});
  ground(w,'#ffffff',[70,70],snowTex(w));for(let i=0;i<26;i++){const a=i/26*TT;w.pine(Math.cos(a)*R(14,20),Math.sin(a)*R(14,20),R(1.3,2));}const plaza=mesh(new T.CircleGeometry(5.5,40),M('#b8b0d8',{roughness:.9}),0,.012,0,scene,false);plaza.rotation.x=-Math.PI/2;plaza.receiveShadow=true;
  const snow=snowfall(w,320,12);
  // árbol pelado
  const tree=grp(0,0,-1);mesh(new T.CylinderGeometry(.35,.5,1.4,12),M('#6a4428'),0,.7,0,tree);[[2.3,2,1.5],[1.9,1.8,2.8],[1.4,1.5,3.9],[.9,1.2,4.9]].forEach(([r,hh,y])=>mesh(new T.ConeGeometry(r,hh,26),M('#2a5a48',{roughness:.85}),0,y,0,tree));
  const star=mesh(new T.OctahedronGeometry(.38,0),M('#5a5a6a',{metalness:.4}),0,5.8,0,tree);star.scale.set(1,1.2,.45);solid(0,-1,2.4,2.4,6);
  // casas, faroles y pinos
  [[-8,-6,'#ffd6e0','#e85d75'],[8,-6,'#d6ecff','#4a7ad0'],[-8.2,4.5,'#fff1c4','#e0894a'],[8.2,4.5,'#e2ffe0','#3ea06a']].forEach(([x,z,c,r])=>{w.house(x,z,c,r);solid(x,z,3.1,2.7,2.5);});
  [[-4,4],[4,4],[-4,-4.5],[4,-4.5]].forEach(([x,z])=>{mesh(new T.CylinderGeometry(.06,.08,2.6,8),M('#2c2a3a',{metalness:.5}),x,1.3,z);mesh(rbox(.36,.42,.36,.06),new T.MeshStandardMaterial({color:'#ffe9a8',emissive:'#ffc86b',emissiveIntensity:1}),x,2.75,z,scene,false);const gl=w.glow('#ffd08a',2);gl.position.set(x,2.75,z);scene.add(gl);solid(x,z,.3,.3,2.6);});
  [[-10,-10],[10,-10],[-10,10],[10,10],[-10,-1],[10,-1],[-5,10],[5,10]].forEach(([x,z])=>w.pine(x,z,1.4));
  // portón de escarcha al norte
  const gate=grp(0,0,-10.2);const iceM=new T.MeshPhysicalMaterial({color:'#bfeaff',roughness:.06,clearcoat:1,transparent:true,opacity:.8,emissive:'#2b6aa8',emissiveIntensity:.3});
  [-1.6,1.6].forEach(x=>mesh(rbox(.6,3.4,.6,.1),iceM,x,1.7,0,gate));mesh(rbox(3.8,.6,.6,.1),iceM,0,3.5,0,gate);const door=mesh(rbox(2.6,3,.25,.08),iceM,0,1.5,0,gate);
  const gateS=solid(0,-10.2,3.8,.8,3.4);let gateOpen=false;
  // huellas de escarcha
  const prints=[];for(let i=0;i<8;i++){const fp=mesh(new T.CircleGeometry(.17,12),new T.MeshBasicMaterial({color:'#8fe8ff',transparent:true,opacity:.85}),(i%2?.28:-.28),.03,-2.6-i*.85,scene,false);fp.rotation.x=-Math.PI/2;prints.push(fp);}
  // pistas
  const CLUES=[{id:'huellas',x:0,z:-4.2,y:0,label:'Examinar las huellas de escarcha'},{id:'guante',x:-6.2,z:-2.4,y:0,label:'Recoger el guante helado'},{id:'chispa',x:6.3,z:-2.6,y:2.05,label:'Tomar la chispa congelada'}];
  const glove=grp(-6.2,0,-2.4);mesh(sph(.2),M('#9fd8ff',{roughness:.2,metalness:.2}),0,.15,0,glove).scale.set(1.3,.5,1);[0,1,2,3].forEach(i=>mesh(new T.CylinderGeometry(.04,.04,.18,6),M('#9fd8ff'),-.12+i*.08,.15,.22,glove).rotation.x=Math.PI/2);
  // pila de cajas para la chispa
  [[5,-2.6,1,'#c98a5e'],[6.3,-2.6,2.05,'#b47a4e']].forEach(([x,z,hh,c])=>{mesh(rbox(1.1,hh,1.1,.07),M(c),x,hh/2,z);solid(x,z,1.1,1.1,hh);});
  const spark=grp(6.3,2.4,-2.6);const sp=mesh(new T.OctahedronGeometry(.18,0),new T.MeshPhysicalMaterial({color:'#ffe9a8',emissive:'#ffcc33',emissiveIntensity:1.2,roughness:.1}),0,0,0,spark);const spg=w.glow('#ffe08a',1.2);spark.add(spg);
  const clueSeen={};let clues=0;
  CLUES.forEach(c=>acts.push({label:c.label,x:()=>c.x,z:()=>c.z,y:()=>c.y,r:1.3,get off(){return !!clueSeen[c.id];},act(){clueSeen[c.id]=1;clues++;w.burst(new T.Vector3(c.x,c.y+.6,c.z),'#9fe8ff',16);G.tone(660+clues*120,.2,'triangle',.08);
    if(c.id==='guante')glove.visible=false;if(c.id==='chispa')spark.visible=false;
    const L={huellas:['Huellas de escarcha que van del árbol al portón del norte. Pasos largos, sin prisa. Como de alguien que sabe que nadie lo va a seguir.'],
      guante:['Un guante de hielo, tamaño mago. Por dentro está tibio. Raro: alguien que odia el calor no debería tener las manos tibias.'],
      chispa:['Una chispa de luz congelada: se le cayó del costal al ladrón. Todavía late. Las luces no están muertas, solo dormidas.']}[c.id];
    G.dialog(L.concat(clues>=3?['Tres pistas. El rastro sube a la montaña y el ladrón tiene nombre: Don Escarcha. Ahora sí sabemos a quién perseguir.']:[]),{mood:'shock'});
    say('e_clue',{n:clues,id:c.id});check();}}));
  // alcaldesa
  const mayor=w.makeCritter(CC().SPEC.alcaldesa);mayor.position.set(2.8,0,4.6);scene.add(mayor);let talked=false;
  acts.push({label:'Hablar con la Alcaldesa Pingüina',x:()=>2.8,z:()=>4.6,r:1.6,act(){
    if(!talked){talked=true;G.dialog([{who:'Alcaldesa Pingüina',t:'¡Pokiesota! El árbol amaneció pelado. Ni una luz. Y sin luces a medianoche, la isla se queda sin Navidad.'},
      {who:'Alcaldesa Pingüina',t:'Mira alrededor: alguien dejó pistas por toda la plaza. Y despierta a uno de los amigos que duermen junto a la fuente; nadie sube a la montaña solo.'},
      'Investigar, elegir compañero, salir por el portón. El orden clásico de toda aventura que se respete.'],{mood:'think'});say('e_mayor');check();}
    else G.dialog([{who:'Alcaldesa Pingüina',t:clues<3?`Llevas ${clues} de 3 pistas. Una brilla encima de las cajas del lado este.`:o.ally||ally?'El portón del norte ya reconoce tu valor. Ve.':'Despierta a un amigo junto a la fuente. Ellos saben guardar secretos y calentar bolsillos.'}],{mood:'think'});}});
  // amigos dormidos
  const C3=CC();let ally=null;const friends=[['cat','Gato negro','Ve en la oscuridad: tendrás una vida extra en cada prueba.'],['ham','Hámster','Lleva provisiones: más tiempo y pociones en el camino.'],['dragon','Dragoncito','Escupe chispas: tus golpes de luz pegan más fuerte en el duelo final.']].map(([k,n,s],i)=>{
    const m=C3.makeChar(w,k);m.position.set(-4.6+i*1.4,0,7.2);m.rotation.y=Math.PI;m.rotation.z=.25;scene.add(m);const z=sleepZ(w,m);mesh(rbox(.9,.1,.6,.04),M('#8a5a3c'),-4.6+i*1.4,.05,7.2,scene,false);return{k,n,s,m,z,i};});
  let follow=null;
  friends.forEach(f=>acts.push({label:`Despertar al ${f.n.toLowerCase()}`,x:()=>f.m.position.x,z:()=>f.m.position.z-.7,r:1.1,get off(){return !!ally;},async act(){
    const i=await choose(cx,{title:`¿Despertar al ${f.n.toLowerCase()}?`,text:f.s+' Solo uno cabe en tu bolsillo de aventuras.',opts:[{t:'Sí, que venga conmigo'},{t:'Mejor sigo mirando'}]});
    if(i!==0){say('e_allyno',{k:f.k});return;}ally=f.k;f.m.rotation.z=0;f.z.visible=false;follow=follower(w,f.m);w.burst(new T.Vector3(f.m.position.x,1,f.m.position.z),'#ffd166',18);G.tone(784,.2,'triangle',.08);
    cx.report&&cx.report({ally:f.k});say('e_ally',{k:f.k});check();}}));
  // exploradores de nieve que tiran bolas
  const sb=snowballs(w);const scouts=[[-7,-8.4],[7,-8.4]].map(([x,z],i)=>{const s=C3.snowman(w,{hat:'guard'});s.position.set(x,0,z);scene.add(s);return{s,x,z,t:R(.5,2)+i};});
  let hits=0;
  function check(){const ok=talked&&clues>=3&&ally;w.setObj(!talked?'Habla con la Alcaldesa Pingüina':clues<3?`Busca pistas en la plaza (${clues}/3)`:!ally?'Despierta a un amigo junto a la fuente':'Sal por el portón de escarcha del norte');
    if(ok&&!gateOpen){gateOpen=true;w.solids.splice(w.solids.indexOf(gateS),1);say('e_gate');[523,659,784,1046].forEach((f,i)=>G.tone(f,.25,'triangle',.07,i*.12));}}
  let done=false;
  return{title:'Prólogo · La plaza de San Cascabel',blurb:'El árbol amaneció sin luces. Habla con la alcaldesa, busca las pistas del ladrón, despierta a un compañero y sal por el portón del norte. Cuidado con los exploradores de nieve.',
    time:easy?330:270,camDist:1.05,
    start(){check();G.dialog(['La plaza en silencio. Ni una luz en el árbol, solo huellas de escarcha. Toda gran aventura empieza preguntando qué pasó.'],{mood:'think'});},
    status:()=>`Pistas ${clues}/3${ally?' · '+(friends.find(f=>f.k===ally)||{}).n:''}`,
    timeout:()=>!talked?'Empieza por la Alcaldesa Pingüina: ella te dice qué hacer.':clues<3?`Tenías ${clues} de 3 pistas. Una está encima de las cajas del este.`:'Te faltó despertar a un amigo y salir por el portón.',
    update(dt,t,live){snow(dt);w.animCritter(mayor,t,false);mayor.lookAt(HS.x,0,HS.z);star.rotation.y=t*.5;spark.rotation.y=t*2;spark.position.y=2.4+Math.sin(t*3)*.08;
      prints.forEach((p,i)=>p.material.opacity=.5+Math.sin(t*2-i*.6)*.35);
      friends.forEach(f=>{if(f.k!==ally){f.z.position.y=1.3+((t*.5+f.i*.3)%1)*.5;f.z.material.opacity=1-((t*.5+f.i*.3)%1);}else C3.animChar(w,f.m,t,false,HS.spd>.1?'walk':'idle');});
      if(follow)follow(dt,t);
      if(gateOpen&&door.position.y>-3.2)door.position.y-=dt*2;
      scouts.forEach(s=>{s.s.lookAt(HS.x,0,HS.z);C3.animChar(w,s.s,t,false);if(!live)return;s.t-=dt;if(s.t<=0&&near(HS.x,HS.z,s.x,s.z)<11){s.t=easy?3.4:2.6;sb.throw(s.x,1.4,s.z,HS.x+R(-.4,.4),HS.z+R(-.4,.4),1.05);}});
      sb.update(dt,live,()=>{hits++;HS.stun=.6;w.addTime(-4);G.sfx.bad();say('e_snowhit',{n:hits});});
      if(live&&gateOpen&&HS.z<-9.6&&!done){done=true;w.celebrate([`Salen de la plaza con ${ALLYN[ally]||'tu compañero'} en el bolsillo. Al otro lado del portón huele a sal y a mar.`,'Siguiente parada: el muelle. Dicen que el barquero no duerme desde hace once Navidades.']);}}};}

G.games.e24plaza=cx=>G.mount3D(cx,lvPlaza);

/* =====================================================================
   CAPÍTULO 3 · El pueblo de los relojes
   ===================================================================== */
function lvClocks(w){const{T,scene,M,mesh,grp,rbox,sph,solid,acts,HS,cx}=w;const o=cx.opts||{};const say=w.say;const easy=!!o.easy;const C3=CC();
  w.bounds=[-11,11,-11,9];HS.x=0;HS.z=7.5;scene.background=new T.Color('#2a1f4f');scene.fog=new T.Fog('#2a1f4f',15,34);
  w.light({sky:'#d0c0ff',gnd:'#40306a',sun:'#ffe6d0',si:1.5,hi:1.05,ext:13,pos:[7,12,6]});
  ground(w,'#ffffff',[70,70,0,-1],snowTex(w,'#efeaff'));for(let i=0;i<26;i++){const a=i/26*TT;w.pine(Math.cos(a)*R(14,20),Math.sin(a)*R(14,20)-1,R(1.3,2));}const snow=snowfall(w,260,12);
  const stone=w.canvasTex(256,256,(c,W,H)=>{c.fillStyle='#8f86b8';c.fillRect(0,0,W,H);for(let y=0;y<H;y+=32)for(let x=0;x<W;x+=40){c.fillStyle=`hsl(${250+Math.random()*30},${16+Math.random()*12}%,${55+Math.random()*12}%)`;c.fillRect(x+((y/32)%2?20:0)+2,y+2,36,28);}},[4,4]);
  const pl=mesh(new T.PlaneGeometry(9,9),new T.MeshStandardMaterial({map:stone,roughness:.9}),0,.012,-2.5,scene,false);pl.rotation.x=-Math.PI/2;pl.receiveShadow=true;
  // torre del reloj
  const tower=grp(0,0,-9);mesh(rbox(3.2,7,3.2,.15),M('#b8aee0'),0,3.5,0,tower);mesh(new T.ConeGeometry(2.5,2.2,4),M('#5a3fa0'),0,8.1,0,tower).rotation.y=Math.PI/4;
  const face=mesh(new T.CylinderGeometry(1.05,1.05,.1,40),M('#fff6e0'),0,5.3,1.62,tower);face.rotation.x=Math.PI/2;
  const hH=mesh(rbox(.1,.55,.05,.02),M('#2b1d52'),0,5.3,1.7,tower);hH.geometry.translate(0,.25,0);const hM=mesh(rbox(.07,.85,.05,.02),M('#2b1d52'),0,5.3,1.72,tower);hM.geometry.translate(0,.4,0);
  const bell=grp(0,6.9,0,tower);mesh(new T.CylinderGeometry(.3,.62,.8,24,1,true),M('#ffd166',{metalness:.85,roughness:.2,side:T.DoubleSide}),0,0,1.0,bell);
  const slots=[-1,0,1].map(i=>{const g=gearMesh(w,1.1);tower.add(g);g.position.set(i*.95,2.2,1.68);g.visible=false;return g;});[-1,0,1].forEach(i=>{const r=mesh(new T.RingGeometry(.33,.42,24),new T.MeshBasicMaterial({color:'#5a4a8a'}),i*.95,2.2,1.62,tower,false);});
  solid(0,-9,3.2,3.2,7);
  // relojero
  const keeper=w.makeCritter(C3.SPEC.relojero);keeper.position.set(-2.6,0,-6.2);scene.add(keeper);
  // casa de techo plano (engranaje del techo)
  const roofH=2.6;{const g=grp(-8,0,-2.5);mesh(rbox(3,roofH,3,.1),M('#ffd6e0'),0,roofH/2,0,g);mesh(rbox(3.3,.2,3.3,.06),M('#e85d75'),0,roofH+.1,0,g);mesh(rbox(.5,1,.5,.05),M('#a0606a'),.9,roofH+.5,-.8,g);
    mesh(rbox(.7,1.2,.1,.05),M('#8a5a3c'),0,.6,1.52,g);[-.85,.85].forEach(x=>mesh(rbox(.5,.5,.06,.04),new T.MeshStandardMaterial({color:'#ffe9a8',emissive:'#ffc86b',emissiveIntensity:.8}),x,1.5,1.52,g,false));}
  solid(-8,-2.5,3,3,roofH+.2);
  [[-5.8,0.6,1,'#c98a5e'],[-5.8,-.9,1.9,'#b47a4e']].forEach(([x,z,hh,c])=>{mesh(rbox(1.1,hh,1.1,.07),M(c),x,hh/2,z);solid(x,z,1.1,1.1,hh);});
  // patio vigilado
  for(let i=0;i<9;i++){const a=i/9*Math.PI*1.6+Math.PI*1.2;const x=7+Math.cos(a)*2.6,z=-2.6+Math.sin(a)*2.6;mesh(rbox(.18,.9,.18,.04),M('#c98a5e'),x,.45,z);}
  // casa con muro de hielo
  {const g=grp(8,0,6.2);mesh(rbox(3,2.4,2.4,.1),M('#e2ffe0'),0,1.2,0,g);mesh(rbox(3.3,.2,2.7,.06),M('#3ea06a'),0,2.5,0,g);}solid(8,6.2,3,2.4,2.5);
  const alcove=grp(8,0,4.2);mesh(rbox(1.6,.1,1.2,.04),M('#b8aee0'),0,.05,0,alcove);
  const iceWall=mesh(rbox(1.9,1.6,.3,.08),new T.MeshPhysicalMaterial({color:'#bfeaff',roughness:.05,clearcoat:1,transparent:true,opacity:.8,emissive:'#2b6aa8',emissiveIntensity:.3}),8,.8,3.45);
  const iceS=solid(8,3.45,1.9,.3,1.6);[-1,1].forEach(q=>solid(8+q*1.05,4.2,.2,1.6,1.6));
  const plate=mesh(new T.CylinderGeometry(.5,.5,.06,24),M('#ffd166',{metalness:.6,roughness:.3,emissive:'#7a5a10',emissiveIntensity:.2}),3.2,.03,6.6,scene,false);
  const crate=mesh(rbox(1,1,1,.07),M('#8a5a3c'),3.2,.5,3.4);const crateS=solid(3.2,3.4,1,1,1,{push:true,mesh:crate});let melted=false;
  // engranajes
  const gears=[{id:'techo',x:-8,z:-2.6,y:roofH+.2},{id:'patio',x:7.4,z:-3,y:0},{id:'hielo',x:8,z:4.4,y:0}].map(g=>{const m=gearMesh(w,1.2);m.position.set(g.x,g.y+.45,g.z);const gl=w.glow('#bfe6ff',.9);m.add(gl);return Object.assign(g,{m,st:'world'});});
  let carrying=null,placed=0,rung=false,cut=0,dropN=0;
  gears.forEach(g=>acts.push({label:'Tomar el engranaje',x:()=>g.x,z:()=>g.z,y:()=>g.y,r:1.1,get off(){return g.st!=='world'||!!carrying||(g.id==='hielo'&&!melted);},act(){
    carrying=g;g.st='carried';w.pick(g.m);g.m.rotation.set(Math.PI/2,0,0);say('e_gear_take',{id:g.id,n:placed});w.setObj('Lleva el engranaje a la torre del reloj');}}));
  acts.push({label:'Colocar el engranaje',x:()=>0,z:()=>-6.8,r:1.5,get off(){return !carrying;},act(){const g=carrying;carrying=null;w.drop();g.st='placed';slots[placed].visible=true;placed++;
    w.burst(new T.Vector3(0,2.4,-7.3),'#ffd166',18);[392,523,659].slice(0,placed).forEach((f,i)=>G.tone(f,.2,'triangle',.07,i*.1));say('e_gear_put',{n:placed});obj();}});
  acts.push({label:'¡Tocar la campana!',x:()=>0,z:()=>-6.8,r:1.5,get off(){return placed<3||rung||!!carrying;},act(){rung=true;cut=.001;sb.clear();say('e_bell');}});
  acts.push({label:'Hablar con el Relojero',x:()=>-2.6,z:()=>-6.2,r:1.5,act(){const L=[
      {who:'Relojero',t:'Tres engranajes se le cayeron a la torre cuando Don Escarcha pasó. Uno quedó en el techo de la panadería; súbete por las cajas.'},
      {who:'Relojero',t:'Otro está en el patio que vigilan los soldados. Corre en zigzag: sus bolas de nieve caen donde marca el círculo rojo.'},
      {who:'Relojero',t:'El tercero quedó tras un muro de hielo. La placa dorada del suelo derrite el hielo si le pones algo pesado encima. Esa caja, por ejemplo.'}];
    G.dialog([L[(acts.hn=(acts.hn||0)+1)%3]],{mood:'think'});}});
  // soldados de nieve
  const sb=snowballs(w);const sold=[[4.6,-6.2],[-4.8,2.6],[9.6,-0.6],[5.4,0.2]].map(([x,z],i)=>{const s=C3.snowman(w,{hat:'guard',spear:true});s.position.set(x,0,z);scene.add(s);return{s,x,z,t:1+i*.7,frozen:0};});
  const patrol=C3.snowman(w,{hat:'guard',spear:true});scene.add(patrol);let pa=0;
  function obj(){w.setObj(carrying?'Lleva el engranaje a la torre del reloj':placed<3?`Encuentra los engranajes de la torre (${placed}/3)`:'¡Toca la campana de la torre!');}
  return{title:'Capítulo 3 · El pueblo de los relojes',blurb:'Todos los relojes se congelaron a la hora en que pasó Don Escarcha. Devuelve los tres engranajes a la torre, esquiva las bolas de nieve y toca la campana para despertar al pueblo.',
    time:easy?390:310,camDist:1.08,
    lock:()=>cut>0,
    camTarget:()=>cut>0?{x:0,z:-5.5,d:1.25}:null,
    start(){obj();G.dialog([{who:'Relojero',t:'¡Una forastera despierta! Aquí todo se quedó quieto a las once y cuarenta y siete. Ayúdame a poner la torre en marcha.'},'Engranajes, cajas, soldados de nieve. El pueblo entero es un rompecabezas con bufanda.'],{mood:'think'});},
    status:()=>`Engranajes ${placed}/3${carrying?' · cargando':''}`,
    timeout:()=>placed<3?`Pusiste ${placed} de 3 engranajes. Pregúntale al Relojero dónde está cada uno.`:'Faltó tocar la campana de la torre.',
    update(dt,t,live){snow(dt);w.animCritter(keeper,t,false);keeper.lookAt(HS.x,0,HS.z);gears.forEach(g=>{if(g.st==='world'){g.m.rotation.y=t*1.5;g.m.position.y=g.y+.45+Math.sin(t*3+g.x)*.08;}});
      slots.forEach((s,i)=>{if(s.visible)s.rotation.z=rung?t*(i%2?-4:4):0;});
      if(!melted&&near(crateS.x,crateS.z,3.2,6.6)<.55){melted=true;w.solids.splice(w.solids.indexOf(iceS),1);say('e_plate');[659,784,988].forEach((f,i)=>G.tone(f,.2,'triangle',.07,i*.1));w.burst(new T.Vector3(8,1,3.45),'#bfeaff',20);}
      if(melted&&iceWall.scale.y>.02){iceWall.scale.y=Math.max(.02,iceWall.scale.y-dt*.8);iceWall.position.y=.8*iceWall.scale.y;}
      plate.material.emissiveIntensity=melted?1:.2+Math.sin(t*3)*.1;
      pa+=dt*(easy?.6:.8);patrol.position.set(7+Math.cos(pa)*1.6,0,-2.6+Math.sin(pa)*1.6);patrol.lookAt(7+Math.cos(pa+.3)*1.6,0,-2.6+Math.sin(pa+.3)*1.6);C3.animChar(w,patrol,t*2,false,'walk');
      if(live&&!rung&&near(HS.x,HS.z,patrol.position.x,patrol.position.z)<.8&&HS.stun<=0){HS.stun=.7;const a=Math.atan2(HS.z-patrol.position.z,HS.x-patrol.position.x);HS.kb={x:Math.cos(a)*7,z:Math.sin(a)*7};hurt();say('e_patrol');}
      sold.forEach(s=>{if(s.frozen){s.s.rotation.z=Math.sin(t*20)*.03;return;}s.s.lookAt(HS.x,0,HS.z);C3.animChar(w,s.s,t,false);if(!live||rung)return;s.t-=dt;
        const range=near(HS.x,HS.z,s.x,s.z);if(s.t<=0&&range<9){s.t=(easy?3.2:2.3)+R(0,.8);const lead=carrying?.9:.4;sb.throw(s.x,1.5,s.z,HS.x+Math.sin(HS.face)*HS.spd*lead+R(-.3,.3),HS.z+Math.cos(HS.face)*HS.spd*lead+R(-.3,.3),1.0);}});
      sb.update(dt,live,()=>{HS.stun=.6;hurt();say('e_snowhit');});
      if(cut>0){cut+=dt;hM.rotation.z=-cut*6;hH.rotation.z=-cut*.5;bell.rotation.z=Math.sin(cut*10)*.35;if(Math.floor(cut*2.5)!==Math.floor((cut-dt)*2.5))G.tone(392,.5,'sine',.06);
        if(cut>1.2)sold.forEach(s=>{if(!s.frozen){s.frozen=1;s.s.traverse(m=>{if(m.material&&m.material.color)m.material=m.material.clone(),m.material.emissive=new T.Color('#2b6aa8'),m.material.emissiveIntensity=.35;});}});
        if(cut>3.6){cut=0;w.celebrate(['¡Tan, tan, tan! Los relojes vuelven a caminar y las ventanas se iluminan una por una. El pueblo bosteza como si hubiera dormido una semana.','Los soldados de nieve se quedaron tiesos del susto… pero ya se están sacudiendo. Se reagrupan en la plaza. Hay que decidir qué hacer con ellos.']);}}}};
  function hurt(){w.addTime(-4);G.sfx.bad();if(carrying){const g=carrying;carrying=null;w.drop();g.st='world';g.x=Math.max(-10,Math.min(10,HS.x+R(-.8,.8)));g.z=Math.max(-6,Math.min(8,HS.z+R(-.8,.8)));g.y=0;scene.add(g.m);g.m.rotation.set(0,0,0);g.m.position.set(g.x,.45,g.z);dropN++;say('e_drop',{n:dropN});obj();}}}
G.games.e24clocks=cx=>G.mount3D(cx,lvClocks);

/* =====================================================================
   CAPÍTULO 4 · La ladera de hielo
   ===================================================================== */
function lvSlope(w){const{T,scene,M,mesh,grp,rbox,sph,solid,acts,HS,cx}=w;const o=cx.opts||{};const say=w.say;const easy=!!o.easy;
  w.bounds=[-5,5,-47,13];HS.x=0;HS.z=11.5;scene.background=new T.Color('#24305e');scene.fog=new T.Fog('#24305e',12,30);
  const sun=w.light({sky:'#cfe6ff',gnd:'#3a4a7a',sun:'#eaf2ff',si:1.5,hi:1.05,ext:12,pos:[6,12,6]});scene.add(sun.target);
  const sn=snowTex(w,'#f4f8ff');const iceM=new T.MeshPhysicalMaterial({color:'#bfeaff',roughness:.08,clearcoat:1,emissive:'#2b6aa8',emissiveIntensity:.22});
  const SAFE=[[22,4],[-6,-10.5],[-22,-52]];for(let i=0;i<8;i++)w.pine((i%2?1:-1)*R(6,7.5),R(6,13),R(1.2,1.6));SAFE.forEach(([a,b])=>{const g=mesh(new T.PlaneGeometry(10.4,a-b),new T.MeshStandardMaterial({color:'#ffffff',roughness:.95,map:sn}),0,0,(a+b)/2,scene,false);g.rotation.x=-Math.PI/2;g.receiveShadow=true;
    const lip=mesh(rbox(10.4,1.4,.4,.15),M('#dfe9ff'),0,-.7,a<12?a:a,scene,false);const lip2=mesh(rbox(10.4,1.4,.4,.15),M('#dfe9ff'),0,-.7,b,scene,false);});
  const abyss=mesh(new T.PlaneGeometry(40,90),new T.MeshBasicMaterial({color:'#0b1030'}),0,-7,-17,scene,false);abyss.rotation.x=-Math.PI/2;
  for(let i=0;i<30;i++){const m=w.glow('#9fb8ff',R(2,4));m.position.set(R(-5,5),R(-6,-3),R(-22,4));m.material.opacity=.25;scene.add(m);}
  // paredes de roca helada
  for(let z=12;z>-48;z-=3){[-1,1].forEach(q=>{const r=mesh(new T.IcosahedronGeometry(R(1.6,2.4),0),new T.MeshStandardMaterial({color:q<0?'#c8d6f5':'#b8c8ee',roughness:.8,flatShading:true}),q*R(6.4,7.2),R(.5,2.5),z+R(-1,1),scene);r.scale.y=R(1.4,2.2);});}
  const snow=snowfall(w,300,7,0,-17);
  // piedras de hielo fijas (abismo 1)
  const stones=[[0,2.6],[1.7,1.0],[-.1,-.6],[-1.7,-2.2],[-.2,-3.8],[1.3,-5.2]];
  const capM=M('#ffffff',{roughness:.9});stones.forEach(([x,z])=>{mesh(rbox(1.25,1.3,1.25,.12),iceM,x,-.2,z);mesh(rbox(1.15,.1,1.15,.05),capM,x,.46,z,scene,false);solid(x,z,1.25,1.25,.45);});
  // témpanos que se mueven (abismo 2)
  const floes=[[-12.2,2.4,1.1,0],[-14.8,2.6,1.35,1.6],[-17.4,2.2,1.6,3.1],[-20,2.6,1.25,4.4]].map(([z,A,wv,ph])=>{const m=mesh(rbox(1.7,1.3,1.7,.15),iceM,0,-.2,z);mesh(rbox(1.55,.1,1.55,.05),M('#ffffff',{roughness:.9}),0,.66,0,m,false);const s=solid(0,z,1.7,1.7,.45);return{m,s,z,A,wv:wv*(easy?.75:1),ph,x:0};});
  // puntos de control
  const CPS=[11.5,-7.6,-23.6,-35];let cp=0;const flags=CPS.map((z,i)=>{const g=grp(-4.2,0,z);mesh(new T.CylinderGeometry(.05,.05,1.8,8),M('#6a4428'),0,.9,0,g);const f=mesh(new T.PlaneGeometry(.6,.4),new T.MeshStandardMaterial({color:i?'#9aa0b8':'#ff6fae',side:T.DoubleSide,emissive:i?'#000':'#ff2f7d',emissiveIntensity:.4}),.3,1.6,0,g,false);return{f,z};});
  // frascos de luz
  const jarAt=[[-3.4,-8.8,0],[3.4,-24.4,1.25],[-3.2,-38.5,0]];
  mesh(rbox(1.3,.6,1.3,.08),iceM,2.2,.3,-23.6);solid(2.2,-23.6,1.3,1.3,.6);mesh(rbox(1.4,1.25,1.4,.1),iceM,3.4,.62,-24.6);solid(3.4,-24.6,1.4,1.4,1.25);
  const jars=jarAt.map(([x,z,y],i)=>{const g=grp(x,y,z);mesh(new T.CylinderGeometry(.22,.22,.48,18),new T.MeshPhysicalMaterial({color:'#fff3d0',transparent:true,opacity:.55,roughness:.05,clearcoat:1}),0,.3,0,g);mesh(new T.CylinderGeometry(.24,.24,.08,18),M('#c98a5e'),0,.58,0,g);
    const col=['#ff4d6d','#3ee0a6','#4fb6ff'][i];const gl=w.glow(col,1.3);gl.position.y=.3;g.add(gl);return{g,x,z,y,got:false};});let jarsGot=0;
  // carámbanos
  const icicles=[];const icM=new T.MeshPhysicalMaterial({color:'#dff6ff',roughness:.05,clearcoat:1,emissive:'#4a9ad8',emissiveIntensity:.3});let icT=1.5;
  // ráfagas
  let gust=0,gustDir=1,gustT=4,warned=false;
  // portón de la cima
  const gate=grp(0,0,-45.4);[-1.8,1.8].forEach(x=>mesh(rbox(.7,4,.7,.1),iceM,x,2,0,gate));mesh(rbox(4.3,.7,.7,.1),iceM,0,4,0,gate);const door=mesh(rbox(2.9,3.6,.3,.08),iceM,0,1.8,0,gate);
  const gateS=solid(0,-45.4,4.4,.9,3.6);let gateOpen=false,falls=0,done=false;
  const inPit=z=>(z<4&&z>-6)||(z<-10.5&&z>-22);
  function obj(){w.setObj(jarsGot<3?`Sube la ladera y junta los frascos de luz (${jarsGot}/3)`:'¡El portón de la cima se abrió! Sube.');}
  return{title:'Capítulo 4 · La ladera de hielo',blurb:'El camino a la cima: piedras de hielo sobre el abismo, témpanos que se mueven, carámbanos que caen y ráfagas de viento. Junta los tres frascos de luz. Si caes, vuelves a la última bandera.',
    time:easy?400:320,camDist:1.02,
    force:()=>gust>0&&HS.z<-26?{x:gustDir*(easy?2.2:3),z:0}:null,
    start(){obj();G.dialog(['La ladera de Don Escarcha. Abajo, un abismo que no se ve el fondo. Arriba, una cima que no se ve la punta. Lo de en medio es tuyo.','Salta de piedra en piedra. Las banderas guardan tu avance.'],{mood:'think'});},
    status:()=>`Frascos ${jarsGot}/3`,
    timeout:()=>`Llegaste con ${jarsGot} de 3 frascos. En los témpanos que se mueven, salta cuando el siguiente venga hacia ti.`,
    update(dt,t,live){snow(dt,gust>0&&HS.z<-26?gustDir*6:0);sun.position.set(6,12,HS.z+6);sun.target.position.set(0,0,HS.z);
      floes.forEach(f=>{const nx=Math.sin(t*f.wv+f.ph)*f.A;const dx=nx-f.x;f.x=nx;f.s.x=nx;f.m.position.x=nx;
        if(live&&HS.ground&&Math.abs(HS.y-.45)<.08&&Math.abs(HS.x-(nx-dx))<.95&&Math.abs(HS.z-f.z)<.95)HS.x+=dx;});
      jars.forEach(j=>{if(j.got)return;j.g.rotation.y=t*1.5;if(live&&near(HS.x,HS.z,j.x,j.z)<.8&&Math.abs(HS.y-j.y)<1){j.got=true;j.g.visible=false;jarsGot++;w.burst(new T.Vector3(j.x,j.y+.6,j.z),'#ffe08a',20);[659,784,988].slice(0,jarsGot).forEach((f,i)=>G.tone(f,.2,'triangle',.07,i*.1));say('e_jar',{n:jarsGot});obj();
        if(jarsGot>=3&&!gateOpen){gateOpen=true;w.solids.splice(w.solids.indexOf(gateS),1);say('e_gate2');}}});
      CPS.forEach((z,i)=>{if(i>cp&&HS.z<z+.5){cp=i;flags[i].f.material.color.set('#ff6fae');flags[i].f.material.emissive.set('#ff2f7d');G.tone(880,.12,'triangle',.06);G.tone(1175,.15,'triangle',.06,.1);say('e_flag',{n:i});}});
      flags.forEach((f,i)=>f.f.rotation.y=Math.sin(t*3+i)*.3);
      if(live&&inPit(HS.z)&&HS.y<.05&&!w.cele){falls++;w.burst(new T.Vector3(HS.x,.2,HS.z),'#ffffff',16);G.tone(300,.3,'sine',.07);G.tone(180,.4,'sine',.06,.15);HS.x=0;HS.z=CPS[cp];HS.y=0;HS.vy=0;HS.stun=.5;w.addTime(-5);say('e_fall',{n:falls});}
      // carámbanos en el tramo final
      if(live&&HS.z<-26&&HS.z>-44){icT-=dt;if(icT<=0){icT=(easy?1.1:.75)+R(0,.4);const tx=Math.max(-4.4,Math.min(4.4,HS.x+Math.sin(HS.face)*HS.spd*1.2+R(-1.2,1.2))),tz=HS.z+Math.cos(HS.face)*HS.spd*1.2+R(-1.2,1.2);
          const m=mesh(new T.ConeGeometry(.18,.9,8),icM,tx,7,tz);m.rotation.x=Math.PI;const sh=mesh(new T.CircleGeometry(.42,20),new T.MeshBasicMaterial({color:'#2b3a7a',transparent:true,opacity:.2,depthWrite:false}),tx,.03,tz,scene,false);sh.rotation.x=-Math.PI/2;icicles.push({m,sh,x:tx,z:tz,t:0});}}
      for(let i=icicles.length-1;i>=0;i--){const c=icicles[i];if(live)c.t+=dt;const fallAt=easy?1.0:.85;c.sh.material.opacity=Math.min(.6,.2+c.t*.5);c.sh.scale.setScalar(.6+Math.min(1,c.t/fallAt)*.5);
        if(c.t>fallAt){c.m.position.y-=dt*22;if(c.m.position.y<=.45){w.burst(new T.Vector3(c.x,.3,c.z),'#dff6ff',10);G.tone(1600,.05,'triangle',.04);
          if(near(HS.x,HS.z,c.x,c.z)<.6&&HS.stun<=0){HS.stun=.6;w.addTime(-4);G.sfx.bad();say('e_icicle');}scene.remove(c.m);scene.remove(c.sh);icicles.splice(i,1);}}}
      if(live&&HS.z<-26){gustT-=dt;if(gust>0){gust-=dt;}else if(gustT<1.2&&!warned){warned=true;gustDir=Math.random()<.5?-1:1;say('e_wind',{dir:gustDir});}if(gustT<=0){gust=easy?1.6:2.2;gustT=R(4,6);warned=false;}}
      if(gateOpen&&door.position.y>-3.5)door.position.y-=dt*2;
      if(live&&gateOpen&&HS.z<-46&&!done){done=true;w.celebrate(['La cima. El viento se calla de golpe, como cuando alguien importante entra al salón. Los tres frascos laten en tu bolsillo.','Y allá adentro, entre columnas de hielo, alguien te está esperando desde hace doscientos años.']);}}};}
G.games.e24slope=cx=>G.mount3D(cx,lvSlope);

/* =====================================================================
   CAPÍTULO 5 · La cima: Don Escarcha
   ===================================================================== */
function lvBoss(w){const{T,scene,M,mesh,grp,rbox,sph,solid,acts,HS,cx}=w;const o=cx.opts||{};const say=w.say;const easy=!!o.easy;const C3=CC();
  w.bounds=[-7.4,7.4,-7.4,7.4];HS.x=0;HS.z=5;scene.background=new T.Color('#0d0b2a');scene.fog=new T.Fog('#0d0b2a',16,40);
  const sun=w.light({sky:'#9fb8ff',gnd:'#1a1a40',sun:'#dfe8ff',si:1.3,hi:1.0,ext:11,pos:[4,12,8]});
  const fl=mesh(new T.CircleGeometry(8.6,56),new T.MeshPhysicalMaterial({color:'#d6ecff',roughness:.12,clearcoat:1,clearcoatRoughness:.15}),0,0,0,scene,false);fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;
  const rune=mesh(new T.RingGeometry(3,3.15,64),new T.MeshBasicMaterial({color:'#7fd8ff',transparent:true,opacity:.35,side:T.DoubleSide}),0,.02,0,scene,false);rune.rotation.x=-Math.PI/2;
  const under=mesh(new T.CylinderGeometry(8.6,6,3,48),new T.MeshStandardMaterial({color:'#9ab8e8',roughness:.6,flatShading:true}),0,-1.52,0,scene,false);
  const iceM=new T.MeshPhysicalMaterial({color:'#bfeaff',roughness:.06,clearcoat:1,emissive:'#3a7ad0',emissiveIntensity:.35,flatShading:true});
  for(let i=0;i<16;i++){const a=i/16*TT;const c=mesh(new T.ConeGeometry(.55,R(2.2,4),6),iceM,Math.cos(a)*9,R(.6,1.4),Math.sin(a)*9,scene);}
  // castillo al fondo
  const castle=grp(0,0,-13);[[-3.5,6],[3.5,6],[0,9],[-6,4],[6,4]].forEach(([x,hh])=>{mesh(new T.CylinderGeometry(.9,1.1,hh,8),iceM,x,hh/2,0,castle);mesh(new T.ConeGeometry(1.2,2.2,8),iceM,x,hh+1.1,0,castle);});
  const moon=w.glow('#d8e8ff',9);moon.position.set(-6,13,-26);scene.add(moon);
  const storm=snowfall(w,420,11);
  // jefe
  const boss=C3.makeChar(w,'escarcha');scene.add(boss);boss.position.set(0,0,-4.5);const crystal=boss.userData.crystal;
  const shadow=mesh(new T.CircleGeometry(.7,24),new T.MeshBasicMaterial({color:'#1a2050',transparent:true,opacity:.35,depthWrite:false}),0,.03,-4.5,scene,false);shadow.rotation.x=-Math.PI/2;
  const HPMAX=easy?6:8,P2AT=HPMAX-2,P3AT=easy?2:3;
  const B={hp:HPMAX,phase:1,mode:'wait',t:0,ang:-Math.PI/2,x:0,z:-4.5,y:.6,cyc:0};
  // aliados
  const allyK=o.ally||'cat';const ally=C3.makeChar(w,allyK);scene.add(ally);const follow=follower(w,ally);
  const cop=o.copito==='friend'?C3.makeChar(w,'copito'):C3.makeChar(w,'copito_ice');cop.position.set(-6.2,0,3.2);cop.lookAt(0,0,0);scene.add(cop);
  const HMAX=(o.lives||5)+(easy?1:0);let hearts=HMAX,shield=o.copito==='friend'?1:0;
  const bubble=mesh(sph(.9,24,16),new T.MeshPhysicalMaterial({color:'#bff4ff',transparent:true,opacity:.22,roughness:.05,clearcoat:1,emissive:'#5fd0ff',emissiveIntensity:.3}),0,.9,0,scene,false);bubble.visible=shield>0;
  // barra del jefe
  const wrap=cx.host.querySelector('.a3');const bar=G.h('div',{class:'bossbar'},G.h('b',{},'Don Escarcha'),G.h('div',{class:'bb'},G.h('i',{})),G.h('div',{class:'hearts'}));wrap&&wrap.append(bar);
  function hud(){bar.querySelector('.bb i').style.width=(B.hp/HPMAX*100)+'%';bar.querySelector('.hearts').textContent='❤'.repeat(Math.max(0,hearts))+'♡'.repeat(Math.max(0,HMAX-hearts))+(shield?'  ❄ escudo':'');}
  // orbes
  const orbs=[];const orbM=new T.MeshPhysicalMaterial({color:'#bff4ff',emissive:'#5fd0ff',emissiveIntensity:1.2,roughness:.05,clearcoat:1});const fireM=new T.MeshPhysicalMaterial({color:'#ffd08a',emissive:'#ff7a2a',emissiveIntensity:1.4,roughness:.1});
  function spawnOrb(spd){const m=mesh(sph(.28,20,14),orbM,B.x+.6,B.y+1.7,B.z,scene);const gl=w.glow('#9fe8ff',1.6);m.add(gl);const a=Math.atan2(HS.z-B.z,HS.x-B.x);
    const ret=B.phase===1?0:B.phase===2?(Math.random()<(easy?.35:.6)?1:0):(easy?1:1+(Math.random()<.5?1:0));
    orbs.push({m,gl,x:B.x+.6,z:B.z,y:B.y+1.7,a,spd,owner:'boss',ret,fire:false,life:9});G.tone(330,.15,'sawtooth',.05);G.tone(220,.2,'sawtooth',.04,.08);}
  acts.push({label:'¡Devolver el orbe!',x:()=>{const q=nearOrb();return q?q.x:999;},z:()=>{const q=nearOrb();return q?q.z:999;},r:1.75,get off(){return !nearOrb();},act(){const q=nearOrb();if(!q)return;
    q.owner='hero';q.spd*=1.12;q.a=Math.atan2(B.z-q.z,B.x-q.x);if(allyK==='dragon'){q.fire=true;q.m.material=fireM;q.gl.material.color.set('#ffb36b');}swing=.35;
    w.burst(new T.Vector3(q.x,q.y,q.z),q.fire?'#ffb36b':'#bff4ff',14);G.tone(880,.08,'square',.06);G.tone(1320,.12,'triangle',.06,.05);rally++;say('e_reflect',{n:rally});}});
  const nearOrb=()=>orbs.find(q=>q.owner==='boss'&&near(q.x,q.z,HS.x,HS.z)<1.75&&HS.stun<=0);
  // picos y ondas
  const spikes=[],waves=[];
  function spikeAt(x,z,delay=1){const ring=mesh(new T.RingGeometry(.35,.62,24),new T.MeshBasicMaterial({color:'#5fd0ff',transparent:true,opacity:.7,side:T.DoubleSide,depthWrite:false}),x,.04,z,scene,false);ring.rotation.x=-Math.PI/2;spikes.push({ring,x,z,t:-delay,cone:null});}
  // pociones (hámster)
  const pots=[];function potion(){const x=R(-4,4),z=R(1,4);const g=grp(x,0,z);mesh(sph(.22),new T.MeshPhysicalMaterial({color:'#ff6f9e',emissive:'#ff2f7d',emissiveIntensity:.6,roughness:.1}),0,.35,0,g);mesh(new T.CylinderGeometry(.07,.07,.15,10),M('#c98a5e'),0,.6,0,g);const gl=w.glow('#ff9ec8',1);gl.position.y=.35;g.add(gl);pots.push({g,x,z});say('e_potion');}
  let rally=0,swing=0,cut=0,cutLines=null,ended=false,downT=0,hitFlash=0,throwsLeft=0;
  function hurt(why){if(shield>0){shield--;bubble.visible=false;w.burst(new T.Vector3(HS.x,1,HS.z),'#bff4ff',22);G.tone(1500,.1,'triangle',.06);say('e_shield');hud();return;}
    hearts--;HS.stun=.8;hitFlash=.4;G.sfx.bad();try{navigator.vibrate&&navigator.vibrate(60);}catch(e){}say(why,{n:hearts});hud();
    if(hearts<=0&&!ended){ended=true;bar.remove();w.end(false,'Don Escarcha resistió',B.phase>1?`Llegaste a la fase ${B.phase} de 3. Devuelve los orbes cuando estén muy cerca: entre más tarde, más rápido vuelven.`:'Acércate al orbe y toca Acción justo antes de que te toque: lo devuelves directo al mago.');}}
  function phaseTo(p){B.phase=p;B.mode='trans';cut=.001;orbs.forEach(q=>{scene.remove(q.m);});orbs.length=0;spikes.forEach(s=>{scene.remove(s.ring);s.cone&&scene.remove(s.cone);});spikes.length=0;
    if(o.copito==='friend'){shield=1;bubble.visible=true;}if(allyK==='ham')potion();hud();
    const L=p===2?[{who:'Don Escarcha',t:o.plaza==='music'?'¿Bailando? ¿Mis soldados bailando? Llevo doscientos años construyendo silencio y tú lo rompes con un baile.':'Golpeas fuerte. Igual que yo, antes. Antes de que nadie viniera a mi cumpleaños.'},{who:'Don Escarcha',t:'¡Que el suelo mismo te detenga!'},'Picos de hielo. Cuando veas los círculos azules en el suelo, sal de ahí.']
      :[{who:'Don Escarcha',t:'Las luces… cada vez que me devuelves una, siento algo tibio aquí. ¡No lo quiero! ¡Lo tibio se derrite!'},o.copito==='friend'?{who:'Copito',t:'¡Señor! ¡No pelee más! ¡Lo tibio no derrite, lo tibio acompaña!'}:{who:'Don Escarcha',t:'¡Ventisca final!'},'Última fase. Ondas por el suelo: salta cuando lleguen. Y sigue devolviendo esos orbes.'];
    setTimeout(()=>G.dialog(L,{mood:'shock',done:()=>{cut=0;B.mode='idle';B.t=0;}}),900);}
  return{title:'Capítulo 5 · La cima de Don Escarcha',blurb:'El mago lanza orbes de hielo. Acércate y toca Acción justo antes de que te toquen para devolvérselos. Tres fases, picos de hielo y ondas que hay que saltar. Tus corazones son tu vida.',
    time:easy?600:480,camDist:1.5,
    lock:()=>cut>0||B.mode==='intro',
    camTarget:()=>cut>0||B.mode==='intro'||B.mode==='down'?{x:B.x*.8,z:B.z+1.5,d:.85}:{x:HS.x*.75+B.x*.25,z:HS.z*.75+B.z*.25+.2,d:1.5},
    start(){hud();B.mode='intro';B.t=0;w.setObj('Devuelve los orbes de hielo a Don Escarcha');
      G.dialog([{who:'Don Escarcha',t:'Así que llegaste. Con tus frascos de luz y '+(ALLYN[allyK]||'tu amigo')+'. Qué ruido. Qué calor.'},
        {who:'Don Escarcha',t:'Me robé las luces porque cada diciembre brillan para todos menos para mí. Si yo no tengo Navidad, nadie la tiene.'},
        o.copito==='friend'?{who:'Copito',t:'¡Pokiesota, yo te cubro! Una vez por fase te pongo un escudo de nieve.'}:{who:'DonaRta',t:'Copito sigue en su bloque de hielo, allá en la esquina. Esta vez estás sola. Bueno, conmigo. Que es casi lo mismo.'},
        'Cuando un orbe esté cerca, toca Acción para devolverlo. Es un duelo de paciencia: no corras hacia él, deja que venga.'],{mood:'shock',done:()=>{B.mode='idle';B.t=0;}});},
    status:()=>`Fase ${B.phase}/3`,
    timeout:()=>`Don Escarcha resistió la noche (fase ${B.phase}). Devuelve cada orbe apenas esté al alcance.`,
    update(dt,t,live){storm(dt,B.phase===3?Math.sin(t*.7)*3:0);rune.rotation.z=t*.2;rune.material.opacity=.25+Math.sin(t*2)*.12;
      follow(dt,t);C3.animChar(w,ally,t,false,HS.spd>.1?'walk':'idle');C3.animChar(w,cop,t,false,o.copito==='friend'?'dance':'idle');
      bubble.position.set(HS.x,HS.y+.9,HS.z);bubble.rotation.y=t;
      if(swing>0){swing-=dt;w.hero.rotation.y+=dt*30;}
      if(hitFlash>0){hitFlash-=dt;w.hero.visible=Math.floor(hitFlash*20)%2===0;}else w.hero.visible=true;
      // movimiento del mago
      B.t+=dt;const mode=B.mode;
      if(mode!=='down'){if(mode==='idle'||mode==='charge'){B.ang+=dt*(.35+B.phase*.12)*(Math.sin(t*.3)>0?1:-1);const tx=Math.cos(B.ang)*5,tz=-Math.abs(Math.sin(B.ang))*4.6-.8;B.x+=(tx-B.x)*dt*1.2;B.z+=(tz-B.z)*dt*1.2;}
        B.y=mode==='stagger'?Math.max(0,B.y-dt*3):mode==='slam'?(B.t<.8?.6+B.t*4:Math.max(0,3.8-(B.t-.8)*14)):.6+Math.sin(t*1.8)*.2;
        boss.position.set(B.x,B.y,B.z);boss.lookAt(HS.x,B.y,HS.z);if(mode==='stagger')boss.rotation.z=Math.sin(B.t*12)*.3;else boss.rotation.z=0;}
      boss.userData.baseY=B.y-.35;w.animCritter(boss,t,mode==='charge');if(mode==='down'){B.y=Math.max(0,B.y-dt*2);boss.rotation.x=Math.min(.35,boss.rotation.x+dt*.5);}boss.position.y=B.y;
      shadow.position.set(B.x,.03,B.z);crystal.scale.setScalar(mode==='charge'?1+B.t*1.4:1);crystal.rotation.y=t*3;
      if(!live)return;
      if(mode==='idle'&&B.t>(B.phase===1?1.3:1.0)+(easy?.5:0)){B.cyc++;if(B.phase>=2&&B.cyc%2===0){B.mode='spikes';B.t=0;const n=B.phase===3?5:3;for(let i=0;i<n;i++){const a=i/n*TT+R(0,1),r=i?R(1,2.2):0;spikeAt(Math.max(-7,Math.min(7,HS.x+Math.cos(a)*r)),Math.max(-7,Math.min(7,HS.z+Math.sin(a)*r)),easy?1.25:1.0);}say('e_spikes');}
        else if(B.phase===3&&B.cyc%3===0){B.mode='slam';B.t=0;say('e_slam');}else{B.mode='charge';B.t=0;throwsLeft=B.phase===3?2:1;G.tone(440,.6,'sine',.04);}}
      if(mode==='charge'&&B.t>(easy?1.25:1.0)){spawnOrb((B.phase===1?4.6:B.phase===2?5.4:6.2)-(easy?.8:0));throwsLeft--;if(throwsLeft>0){B.t=.45;}else{B.mode='wait';B.t=0;}}
      if(mode==='wait'&&!orbs.length&&B.t>.3){B.mode='idle';B.t=0;}
      if(mode==='spikes'&&B.t>2.2){B.mode='idle';B.t=0;}
      if(mode==='slam'&&B.t>1.1&&!B.slammed){B.slammed=1;const wv=mesh(new T.RingGeometry(.9,1.3,48),new T.MeshBasicMaterial({color:'#7fd8ff',transparent:true,opacity:.9,side:T.DoubleSide,depthWrite:false}),B.x,.05,B.z,scene,false);wv.rotation.x=-Math.PI/2;waves.push({m:wv,x:B.x,z:B.z,r:.3,hit:false});G.tone(90,.5,'sawtooth',.09);w.burst(new T.Vector3(B.x,.2,B.z),'#bff4ff',24);}
      if(mode==='slam'&&B.t>2.2){B.slammed=0;B.mode='idle';B.t=0;}
      if(mode==='stagger'&&B.t>1.8){if(B.hp<=0){B.mode='down';B.t=0;}else if(B.phase===1&&B.hp<=P2AT)phaseTo(2);else if(B.phase===2&&B.hp<=P3AT)phaseTo(3);else{B.mode='idle';B.t=0;}}
      if(mode==='down'&&B.t>.1&&!downT){downT=1;bar.remove();orbs.forEach(q=>scene.remove(q.m));orbs.length=0;say('e_bossdown');
        for(let i=0;i<24;i++){const g=w.glow(['#ff4d6d','#ffd23f','#4fb6ff','#3ee0a6','#ff9a45','#c49cff'][i%6],.8);g.position.set(B.x,1.2,B.z);scene.add(g);const v=new T.Vector3(R(-2,2),R(3,6),R(-2,2));const fly=()=>{g.position.addScaledVector(v,.016);v.y-=.02;if(g.position.y>-2)requestAnimationFrame(fly);else scene.remove(g);};fly();}
        setTimeout(async()=>{let fin='duel';
          if(o.kind){const i=await choose(cx,{title:'Don Escarcha está de rodillas',text:'Las luces vuelan de regreso a la montaña. El mago no se levanta. Tus decisiones de hoy te dan otra opción.',opts:[{t:'Ofrecerle una de tus luces',s:'Para que por fin tenga una Navidad propia.'},{t:'Pedirle que se vaya de la isla',s:'Las luces vuelven. Él se queda solo, como quería.'}]});fin=i===0?'peace':'duel';}
          cx.report&&cx.report({final:fin});say(fin==='peace'?'e_peace':'e_duelend');
          w.celebrate(fin==='peace'?[{who:'Don Escarcha',t:'¿Una luz… para mí? Nadie me había regalado nada en doscientos años.'},'La luz se le posa en la palma y algo cruje, como hielo en primavera. Es la primera risa de Don Escarcha. Suena oxidada. Suena preciosa.']
            :[{who:'Don Escarcha',t:'Ganaste. Llévate tus luces y tu ruido.'},'Las luces bajan por la montaña como un río de colores. Detrás, la cima se queda en silencio. Un silencio que ya no parece tan cómodo.']);},1600);}
      // orbes
      for(let i=orbs.length-1;i>=0;i--){const q=orbs[i];q.life-=dt;
        if(q.owner==='boss'){const want=Math.atan2(HS.z-q.z,HS.x-q.x);let d=((want-q.a+Math.PI*3)%TT)-Math.PI;q.a+=Math.max(-1.3*dt,Math.min(1.3*dt,d));q.y+=(1.0-q.y)*dt*2;}
        else{q.a=Math.atan2(B.z-q.z,B.x-q.x);q.y+=(B.y+1.1-q.y)*dt*3;}
        q.x+=Math.cos(q.a)*q.spd*dt;q.z+=Math.sin(q.a)*q.spd*dt;q.m.position.set(q.x,q.y,q.z);q.m.rotation.y+=dt*6;
        if(q.owner==='boss'&&near(q.x,q.z,HS.x,HS.z)<.5&&Math.abs(q.y-(HS.y+.8))<1){scene.remove(q.m);orbs.splice(i,1);rally=0;hurt('e_bhurt');continue;}
        if(q.owner==='hero'&&near(q.x,q.z,B.x,B.z)<1.0){
          if(q.ret>0&&!q.fire&&B.mode!=='stagger'){q.ret--;q.owner='boss';q.spd*=1.1;q.a=Math.atan2(HS.z-q.z,HS.x-q.x);G.tone(700,.08,'square',.05);say('e_bossret');w.burst(new T.Vector3(q.x,q.y,q.z),'#bff4ff',10);}
          else{scene.remove(q.m);orbs.splice(i,1);B.hp--;B.mode='stagger';B.t=0;hud();w.burst(new T.Vector3(B.x,1.4,B.z),'#ffffff',30);[523,392,262].forEach((f,k)=>G.tone(f,.2,'square',.06,k*.08));try{navigator.vibrate&&navigator.vibrate([30,40,30]);}catch(e){}say('e_bhit',{hp:B.hp,phase:B.phase});rally=0;}
          continue;}
        if(q.life<=0||Math.abs(q.x)>10||Math.abs(q.z)>10){scene.remove(q.m);orbs.splice(i,1);}}
      // picos
      for(let i=spikes.length-1;i>=0;i--){const s=spikes[i];s.t+=dt;s.ring.material.opacity=.4+Math.sin(t*20)*.3;
        if(s.t>=0&&!s.cone){s.cone=mesh(new T.ConeGeometry(.45,1.6,6),iceM,s.x,-.8,s.z,scene);G.tone(1200,.06,'triangle',.04);if(near(HS.x,HS.z,s.x,s.z)<.65&&HS.y<.9&&HS.stun<=0)hurt('e_spikehit');}
        if(s.cone){s.cone.position.y=Math.min(.8,s.cone.position.y+dt*12);if(s.t>.7){scene.remove(s.ring);scene.remove(s.cone);spikes.splice(i,1);}}}
      for(let i=waves.length-1;i>=0;i--){const v=waves[i];v.r+=dt*(easy?4.2:5.2);v.m.scale.setScalar(v.r);v.m.material.opacity=Math.max(0,.9-v.r/12);const d=near(HS.x,HS.z,v.x,v.z);
        if(!v.hit&&Math.abs(d-v.r*1.1)<.4&&HS.y<.3&&HS.stun<=0){v.hit=true;hurt('e_wavehit');}if(v.r>11){scene.remove(v.m);waves.splice(i,1);}}
      pots.forEach((p,i)=>{if(!p.g.visible)return;p.g.rotation.y=t*2;if(near(HS.x,HS.z,p.x,p.z)<.7){p.g.visible=false;hearts=Math.min(HMAX,hearts+1);hud();G.tone(988,.2,'triangle',.07);say('e_potion_take');}});
      if(cut>0)cut+=dt;}};}
G.games.e24boss=cx=>G.mount3D(cx,lvBoss);



G.E24={choose,snowballs,sleepZ,follower,ground,snowTex,snowfall,ALLYN};
})();
