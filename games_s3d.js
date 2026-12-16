/* ===== DÍA 16 · ESCENARIO 3D DEL LIBRO =====
   Un teatrito 3D dentro de la ilustración del libro: cada página elige escenario y toma de cámara,
   los personajes son muñecos del mismo estilo que el resto del calendario y las cosas se pueden tocar. */
(function(){
const R=(a,b)=>a+Math.random()*(b-a);
G.Book3D=function(T,host,F){
  const cv=document.createElement('canvas');cv.className='bk-3d';host.prepend(cv);
  const rd=new T.WebGLRenderer({canvas:cv,antialias:G.Q.lvl>0,powerPreference:'high-performance'});
  if(!rd.getContext())throw new Error('sin webgl');
  rd.setPixelRatio(Math.min(devicePixelRatio||1,2));rd.shadowMap.enabled=G.Q.shadow();rd.shadowMap.type=T.PCFShadowMap;rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.05;rd.outputColorSpace=T.SRGBColorSpace;
  const cam=new T.PerspectiveCamera(42,1,.05,120);
  let W=1,H=1;const size=()=>{const r=host.getBoundingClientRect();W=Math.max(10,r.width|0);H=Math.max(10,r.height|0);rd.setSize(W,H,false);cv.style.width=W+'px';cv.style.height=H+'px';cam.aspect=W/H;cam.updateProjectionMatrix();};
  const ro=new ResizeObserver(size);ro.observe(host);size();
  const sets={};let cur=null,curName='',t=0,raf=0,alive=true,last=0;
  const camFrom={p:new T.Vector3(0,3,9),l:new T.Vector3(0,1,0)},camTo={p:new T.Vector3(0,3,9),l:new T.Vector3(0,1,0)},camNow={p:new T.Vector3(0,3,9),l:new T.Vector3(0,1,0)};let camK=1,camDur=1.6;
  const tmpV=new T.Vector3();

  /* ---------- utilidades de construcción ---------- */
  function newScene(bg,fogN=12,fogF=40){const scene=new T.Scene();scene.background=new T.Color(bg);scene.fog=new T.Fog(bg,fogN,fogF);const K=G.A3.kit(T,scene);return{scene,K,taps:[],tick:[],chars:{}};}
  function lights(S,o={}){const{scene}=S;scene.add(new T.HemisphereLight(o.sky||'#fff0e0',o.gnd||'#5a4a6a',o.hi||1.05));const s=new T.DirectionalLight(o.col||'#fff4e4',o.si||1.5);s.position.set(...(o.pos||[3,8,6]));s.castShadow=G.Q.shadow();
    s.shadow.mapSize.set(G.Q.map(),G.Q.map());Object.assign(s.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:30});s.shadow.bias=-.0006;scene.add(s);return s;}
  const tex=(K,w,hh,draw,rep)=>K.canvasTex(w,hh,draw,rep);
  function room(S,o){const{K}=S;const{T:_,mesh}=K;const fl=tex(K,256,256,o.floor,[o.fr||4,o.fr||4]);const wl=tex(K,256,256,o.wall,[o.wr||3,1]);
    const f=mesh(new T.PlaneGeometry(o.w,o.d),new T.MeshStandardMaterial({map:fl,roughness:.8}),0,0,o.cz||0,S.scene,false);f.rotation.x=-Math.PI/2;f.receiveShadow=true;
    mesh(new T.PlaneGeometry(o.w,o.h),new T.MeshStandardMaterial({map:wl,roughness:.9}),0,o.h/2,(o.cz||0)-o.d/2,S.scene,false);
    [-1,1].forEach(q=>{const sw=mesh(new T.PlaneGeometry(o.d,o.h),new T.MeshStandardMaterial({map:wl,roughness:.9}),q*o.w/2,o.h/2,o.cz||0,S.scene,false);sw.rotation.y=-q*Math.PI/2;});}
  function bubbleTex(K,text){return tex(K,320,110,(x,w,hh)=>{x.fillStyle='#ffffff';x.beginPath();x.roundRect(6,6,w-12,hh-34,26);x.fill();x.beginPath();x.moveTo(w/2-16,hh-30);x.lineTo(w/2,hh-6);x.lineTo(w/2+16,hh-30);x.fill();
    x.fillStyle='#3d3869';x.font='900 30px Nunito,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(text,w/2,(hh-28)/2+4);});}
  function say(S,obj,text,dy=1.9){const sp=new T.Sprite(new T.SpriteMaterial({map:bubbleTex(S.K,text),transparent:true,depthTest:false}));obj.getWorldPosition(tmpV);sp.position.copy(tmpV).add(new T.Vector3(0,dy,0));sp.scale.set(1.5,.52,1);sp.renderOrder=9;S.scene.add(sp);
    let l=2.2;S.tick.push(dt=>{l-=dt;sp.position.y+=dt*.12;sp.material.opacity=Math.min(1,l);if(l<=0){S.scene.remove(sp);sp.material.map.dispose();sp.material.dispose();return true;}});}
  const tap=(S,obj,fn)=>{obj.traverse(m=>{if(m.isMesh)m.userData.tapRoot=obj;});obj.userData.onTap=fn;S.taps.push(obj);};
  const chime=(f=880)=>{G.tone(f,.25,'sine',.05);G.tone(f*1.5,.3,'sine',.03,.08);};
  function hero(S,x,z,ry){const g=S.K.makeHero();g.position.set(x,0,z);g.rotation.y=ry||0;S.scene.add(g);S.chars.hero=g;g.userData.anim='hero';return g;}
  function critter(S,key,o,x,y,z,ry){const g=S.K.makeCritter(o);g.position.set(x,y,z);g.rotation.y=ry||0;S.scene.add(g);S.chars[key]=g;return g;}
  function blackCat(S,x,y,z,ry,glow){const K=S.K;const g=K.makeCat?K.makeCat():null;if(!g)return null;const hsl={};g.traverse(m=>{if(m.isMesh&&m.material&&m.material.color&&!m.material.isLineBasicMaterial){m.material.color.getHSL(hsl);if(hsl.s>.25&&hsl.h>.03&&hsl.h<.16&&hsl.l>.25){m.material=m.material.clone();m.material.color.set(hsl.l>.75?'#4a4560':'#2c2a3e');}}});
    g.position.set(x,y,z);g.rotation.y=ry||0;S.scene.add(g);if(glow){[-1,1].forEach(q=>{const e=K.glow('#c8ff6a',.22);e.position.set(q*.09,.66,.62);g.add(e);});}S.chars.boton=g;return g;}
  function lampPost(S,x,z,on){const{K}=S,{mesh,M}=K;const g=K.grp(x,0,z,S.scene);mesh(new T.CylinderGeometry(.06,.09,2.6,10),M('#2a2440',{metalness:.4,roughness:.5}),0,1.3,0,g);
    const head=mesh(K.rbox(.34,.4,.34,.06),new T.MeshStandardMaterial({color:on?'#ffe48a':'#5a5476',emissive:on?'#ffc040':'#000000',emissiveIntensity:on?1.4:0}),0,2.75,0,g);mesh(new T.ConeGeometry(.3,.22,4),M('#2a2440'),0,3.06,0,g).rotation.y=Math.PI/4;
    const gl=K.glow('#ffd76a',on?2.2:.01);gl.position.y=2.75;g.add(gl);g.userData={head,gl,on};
    g.userData.set=v=>{if(g.userData.on===v)return;g.userData.on=v;head.material.color.set(v?'#ffe48a':'#5a5476');head.material.emissive.set(v?'#ffc040':'#000000');head.material.emissiveIntensity=v?1.4:0;gl.scale.setScalar(v?2.2:.01);if(v)G.tone(R(700,1100),.15,'triangle',.03);};return g;}
  function rain(S,n,box){const p=[];for(let i=0;i<n;i++){const x=R(-box,box),y=R(0,9),z=R(-box,box*.6);p.push(x,y,z,x-.04,y-.35,z);}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
    const ln=new T.LineSegments(geo,new T.LineBasicMaterial({color:'#cfe3ff',transparent:true,opacity:.5}));S.scene.add(ln);S.tick.push(dt=>{const a=geo.attributes.position.array;for(let i=0;i<a.length;i+=6){a[i+1]-=dt*9;a[i+4]-=dt*9;if(a[i+4]<0){a[i+1]+=9;a[i+4]+=9;}}geo.attributes.position.needsUpdate=true;});}
  function clockFace(K,r){return tex(K,128,128,(x,w)=>{x.fillStyle='#fff8e8';x.beginPath();x.arc(64,64,62,0,7);x.fill();x.fillStyle='#5a3a2a';x.font='bold 16px Georgia';x.textAlign='center';x.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*Math.PI*2;x.fillText(String(i),64+Math.sin(a)*48,64-Math.cos(a)*48);}});}
  function wallClock(S,x,y,z,r,sp,rev){const{K}=S,{mesh,M}=K;const g=K.grp(x,y,z,S.scene);const face=mesh(new T.CylinderGeometry(r,r,.08,32),[M('#8a5a3c'),new T.MeshStandardMaterial({map:clockFace(K,r),roughness:.6}),M('#8a5a3c')],0,0,0,g,false);face.rotation.x=Math.PI/2;
    if(rev)face.scale.x=-1;mesh(new T.TorusGeometry(r,r*.12,10,32),M(['#8a5a3c','#c9a227','#5a2a14','#e8364f'][(x*7|0)&3]||'#8a5a3c',{metalness:.3,roughness:.4}),0,0,.04,g,false);
    const h1=K.grp(0,0,.06,g),h2=K.grp(0,0,.07,g);mesh(K.rbox(r*.07,r*.8,.02,.005),M('#2a1a14'),0,r*.38,0,h1,false);mesh(K.rbox(r*.1,r*.5,.02,.005),M('#2a1a14'),0,r*.24,0,h2,false);
    S.tick.push(dt=>{h1.rotation.z-=dt*(rev?-1:1)*Math.PI*2/sp;h2.rotation.z-=dt*(rev?-1:1)*Math.PI*2/(sp*12);});
    tap(S,g,()=>{let k=0;S.tick.push(dt=>{k+=dt;h1.rotation.z-=dt*30;g.rotation.z=Math.sin(k*30)*.08*(1-k);if(k>1){g.rotation.z=0;return true;}});chime(R(700,1300));say(S,g,['¡Tic, tac!','¡Dong!','Voy tarde','Voy temprano','¿Qué hora es?'][Math.floor(R(0,5))],r+.5);});return g;}

  /* ---------- escenarios ---------- */
  const BUILD={
    market(){const S=newScene('#4a5a8a',10,34);const{K}=S,{mesh,M}=K;lights(S,{sky:'#b8c8ff',gnd:'#3a3a5a',hi:.95,si:1.1,col:'#dfe8ff'});
      const cob=tex(K,256,256,(x)=>{x.fillStyle='#6a6a7a';x.fillRect(0,0,256,256);for(let i=0;i<64;i++){x.fillStyle=['#7a7a8c','#5e5e70','#86869a'][i%3];x.beginPath();x.ellipse((i%8)*32+16+(i>>3&1)*8,(i>>3)*32+16,13,11,0,0,7);x.fill();}},[8,8]);
      const g0=mesh(new T.PlaneGeometry(40,40),new T.MeshPhysicalMaterial({map:cob,roughness:.35,clearcoat:.6}),0,0,0,S.scene,false);g0.rotation.x=-Math.PI/2;g0.receiveShadow=true;
      [['#ffd6e0','#e85d75'],['#d6ecff','#5a8ad0'],['#fff1c8','#e0a030'],['#e0ffd8','#5fae7a'],['#f0dcff','#9a6ad0']].forEach(([c,r],i)=>K.house(-8+i*4,-7.5,c,r,S.scene));
      S.posts=[lampPost(S,-3.4,-2.2,false),lampPost(S,3.6,-2.2,false)];S.posts.forEach(p=>tap(S,p,()=>{say(S,p,'Solo con la verdad',3.4);G.tone(300,.2,'sine',.04);}));
      const st=K.grp(.8,0,-1.6,S.scene);mesh(K.rbox(2.8,1,1,.08),M('#7a4a2a'),0,.5,0,st);[-1.3,1.3].forEach(x=>mesh(new T.CylinderGeometry(.05,.05,2.4,8),M('#5a3a2a'),x,1.2,.4,st));
      const aw=tex(K,256,64,(x)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#ffffff':'#e8364f';x.fillRect(i*32,0,32,64);}});const awn=mesh(new T.BoxGeometry(3.2,.06,1.6),new T.MeshStandardMaterial({map:aw,roughness:.7}),0,2.4,.2,st);awn.rotation.x=.25;
      S.lanterns=[['#ff8fb6',-.9],['#ffd166',0],['#7fd1ff',.9]].map(([c,x],i)=>{const lg=K.grp(x,2.25,.7,st);mesh(new T.CylinderGeometry(.005,.005,.3,4),M('#3a2a1a'),0,-.12,0,lg,false);
        const b=mesh(K.sph(.17,20,14),new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.8,roughness:.5}),0,-.42,0,lg,false);b.scale.y=1.25;const gl=K.glow(c,.9);gl.position.y=-.42;lg.add(gl);
        S.tick.push(()=>{lg.rotation.z=Math.sin(t*1.6+i)*.12;lg.rotation.x=Math.sin(t*1.1+i)*.06;});tap(S,lg,()=>{let k=0;S.tick.push(dt=>{k+=dt;lg.rotation.z+=Math.sin(k*14)*.06*(1.5-k);return k>1.5;});chime(660+i*180);});return lg;});
      // Doña Clementina (abuela gallina) y Gaspar (el loro)
      const cl=critter(S,'clementina',{col:'#f5ece0',belly:'#fff8ee',beak:'#ffb030',dress:'#8a3a5a',glasses:true,hat:'straw',scarf:'#c0392b',s:.95},2.2,0,-1.1,-.55);
      tap(S,cl,()=>{say(S,cl,['¿Ya adivinaste?','Ese farol no se rinde','Lleva paraguas, mija'][Math.floor(R(0,3))]);G.tone(520,.1,'triangle',.05);});
      const perch=K.grp(-1.2,0,-1.3,S.scene);mesh(new T.CylinderGeometry(.04,.05,1.5,8),M('#6a4a2a'),0,.75,0,perch);mesh(new T.CylinderGeometry(.035,.035,.6,8),M('#6a4a2a'),0,1.5,0,perch).rotation.z=Math.PI/2;
      const pa=critter(S,'gaspar',{col:'#3ac46a',belly:'#bff0a0',beak:'#ffd23f',s:.42,bigEyes:1.2},-1.2,1.52,-1.3,.3);mesh(new T.ConeGeometry(.08,.4,8),M('#e8364f'),0,.2,-.22,pa).rotation.x=-1.9;
      S.tick.push(()=>{pa.rotation.z=Math.sin(t*2.3)*.08;});tap(S,pa,()=>{say(S,pa,'¡Nueve y nueve!',1.1);G.tone(1400,.08,'square',.05);G.tone(1700,.08,'square',.05,.1);let k=0;S.tick.push(dt=>{k+=dt;pa.position.y=1.52+Math.abs(Math.sin(k*12))*.12*(1-k);return k>1;});});
      hero(S,-1,1,Math.PI-.7);S.main='clementina';
      rain(S,Math.round(420*[.5,.75,1][G.Q.lvl]),8);
      S.shots={wide:[[0,3.4,9.5],[.4,1.3,-1.4]],stall:[[.6,1.8,3.4],[1.7,1.2,-1.3]],parrot:[[-.5,1.75,.8],[-1.2,1.6,-1.3]],hero:[[-3.4,1.8,4.4],[.8,1.2,-1.4]]};S.order=['wide','stall','hero','stall'];
      S.state=()=>{const lit=F.farol?1:0;S.posts.forEach(p=>p.userData.set(!!lit));const h=S.chars.hero;if(F.farol&&!S.heroLamp){S.heroLamp=K.glow('#ffd76a',1.6);S.heroLamp.position.set(.35,.8,.3);h.add(S.heroLamp);}};
      return S;},
    clocks(){const S=newScene('#f3d2a8',12,30);const{K}=S,{mesh,M}=K;lights(S,{sky:'#fff0d8',gnd:'#8a5a3a',hi:1.05,si:1.2,pos:[2,7,5]});
      room(S,{w:10,d:8,h:5,cz:0,floor:(x)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#a0643a':'#8a5430';x.fillRect(0,i*32,256,32);}},wall:(x)=>{x.fillStyle='#f6d8b0';x.fillRect(0,0,256,256);x.fillStyle='#efc896';for(let i=0;i<8;i++)x.fillRect(i*32,0,12,256);}});
      [[-3.8,2.2,.35,7],[-3,3.4,.28,3],[-2,2.6,.42,11],[-1.1,3.7,.26,5],[1.1,3.7,.3,2.5],[2,2.5,.38,9],[3,3.5,.27,4],[3.9,2.4,.33,13],[-.8,2.1,.22,6],[.8,2.2,.24,1.8]].forEach(a=>wallClock(S,a[0],a[1],-3.95,a[2],a[3]));
      S.back=wallClock(S,0,3.4,-3.94,.62,4,true);
      // reloj de cucú
      const ck=K.grp(2.8,1.7,-3.75,S.scene);mesh(K.rbox(.9,1,.4,.06),M('#a0603a'),0,0,0,ck);const rf=mesh(new T.ConeGeometry(.75,.45,4),M('#7a4526'),0,.72,0,ck);rf.rotation.y=Math.PI/4;rf.scale.z=.55;
      wallClock(S,2.8,1.55,-3.53,.24,3);mesh(K.rbox(.3,.24,.05,.02),M('#2a1a14'),0,.3,.21,ck,false);
      const bird=K.grp(0,.3,.1,ck);mesh(K.sph(.1,16,12),M('#5fae7a'),0,0,0,bird).scale.set(1.2,.9,1);mesh(new T.ConeGeometry(.04,.1,8),M('#ffb030'),0,.02,.12,bird).rotation.x=Math.PI/2;
      [-1,1].forEach(q=>{mesh(new T.CylinderGeometry(.01,.01,.9,4),M('#5a3a2a'),q*.2,-.95,0,ck,false);mesh(new T.ConeGeometry(.07,.2,8),M('#d9a520',{metalness:.6}),q*.2,-1.45+(q>0?.2:0),0,ck);});
      S.cuckoo=()=>{let k=0;S.tick.push(dt=>{k+=dt;bird.position.z=.1+Math.min(1,Math.sin(Math.min(k,2)*Math.PI/2))*.32*(k<2?1:0);return k>2.4;});G.tone(880,.18,'sine',.06);G.tone(700,.22,'sine',.06,.25);say(S,bird,'nueve y nueve',.6);};
      tap(S,ck,()=>S.cuckoo());
      // vitrina con la llave
      const vt=K.grp(-3.5,0,-3.3,S.scene);const wood=M('#7a4526');mesh(K.rbox(1.3,2.6,.08,.03),wood,0,1.3,-.36,vt);[-1,1].forEach(q=>mesh(K.rbox(.08,2.6,.8,.03),wood,q*.61,1.3,0,vt));mesh(K.rbox(1.3,.1,.8,.03),wood,0,2.58,0,vt);mesh(K.rbox(1.3,.3,.8,.03),wood,0,.15,0,vt);mesh(K.rbox(1.1,2.3,.05,.02),new T.MeshPhysicalMaterial({color:'#e8f6ff',transparent:true,opacity:.25,roughness:.05,clearcoat:1,depthWrite:false}),0,1.35,.42,vt,false);
      mesh(K.rbox(1.1,.05,.7,.02),M('#5a3a2a'),0,1.3,0,vt,false);mesh(new T.CylinderGeometry(.12,.12,.4,16),M('#ff8fb6'),-.3,.55,0,vt);mesh(K.sph(.16),M('#ffd166'),.3,.5,0,vt);
      const key=K.grp(0,1.6,.1,vt);mesh(new T.TorusGeometry(.09,.03,8,20),M('#ffcf4a',{metalness:.85,roughness:.25,emissive:'#7a5a00',emissiveIntensity:.5}),-.12,0,0,key,false);mesh(K.rbox(.26,.05,.04,.01),M('#ffcf4a',{metalness:.85,roughness:.25}),.06,0,0,key,false);
      const kg=K.glow('#ffe08a',.8);key.add(kg);S.key=key;S.tick.push(()=>{key.rotation.y=Math.sin(t*1.5)*.4;kg.material.opacity=.6+Math.sin(t*3)*.3;});tap(S,key,()=>{say(S,key,'¿Me llevas?',.5);chime(1300);});
      // mesa con chocolate
      const tb=K.grp(0,0,.2,S.scene);mesh(new T.CylinderGeometry(1.1,1.1,.08,32),M('#7a4526'),0,.9,0,tb);mesh(new T.CylinderGeometry(.08,.14,.9,12),M('#5a3a2a'),0,.45,0,tb);
      const cup=K.grp(.3,.94,.2,tb);mesh(new T.CylinderGeometry(.13,.1,.2,20),M('#ffffff'),0,.1,0,cup);mesh(new T.CylinderGeometry(.115,.115,.02,20),M('#5a2a14'),0,.19,0,cup,false);const sp=mesh(K.rbox(.02,.3,.02,.005),M('#c0c0c0',{metalness:.8}),.02,.3,0,cup,false);
      const steam=[0,1,2].map(i=>{const s=K.glow('#ffffff',.25);s.position.set(0,.3,0);cup.add(s);return s;});S.tick.push(()=>steam.forEach((s,i)=>{const k=(t*.5+i/3)%1;s.position.y=.25+k*.5;s.position.x=Math.sin(k*6+i)*.04;s.material.opacity=.5*(1-k);}));
      tap(S,cup,()=>{say(S,cup,'La cuchara no se cae',.7);G.tone(400,.1,'sine',.04);});
      const au=critter(S,'odilia',{col:'#a88a6a',belly:'#efe0c8',beak:'#e0a030',ears:'pointy',glasses:true,bigEyes:1.25,dress:'#7a3a8a',hat:'bun',hair:'#d8d8e8',s:1},1.2,0,-.7,-.3);
      tap(S,au,()=>{say(S,au,['Chocolate primero','Mira el reloj, mija','Ochenta y siete, sí'][Math.floor(R(0,3))]);G.tone(440,.1,'triangle',.05);});
      hero(S,-1.1,1,.5);S.main='odilia';
      S.shots={wide:[[0,2.7,6.6],[0,1.8,-1.6]],back:[[0,2.7,.4],[0,3.3,-3.9]],cuckoo:[[2.1,2.1,-.6],[2.8,1.8,-3.7]],vitrina:[[-2.3,1.7,-.2],[-3.5,1.5,-3.3]],aunt:[[.4,1.55,2.2],[1.2,1.2,-.7]],table:[[1.9,1.9,2.8],[-.3,1,0]]};S.order=['wide','table','aunt'];
      S.state=()=>{S.key.visible=!F.llave;};return S;},
    kitchen(){const S=newScene('#cfe6e0',10,30);const{K}=S,{mesh,M}=K;lights(S,{sky:'#f0fff8',gnd:'#6a8a8a',hi:1.1,si:1.2});
      room(S,{w:9,d:7,h:4.5,floor:(x)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?'#ffffff':'#7fb8d8';x.fillRect(i*32,j*32,32,32);}},wall:(x)=>{x.fillStyle='#e8f6f0';x.fillRect(0,0,256,256);x.fillStyle='#d0ece4';for(let i=0;i<16;i++)for(let j=0;j<16;j++)if((i+j)%2)x.fillRect(i*16,j*16,16,16);},wr:4});
      const fr=K.grp(1.4,0,-2.9,S.scene);mesh(K.rbox(1.1,2.1,.9,.12),M('#f6f8ff',{roughness:.3}),0,1.05,0,fr);mesh(K.rbox(.05,.5,.06,.02),M('#b8c0d8',{metalness:.6}),-.42,1.5,.47,fr,false);mesh(K.rbox(.05,.3,.06,.02),M('#b8c0d8',{metalness:.6}),-.42,.8,.47,fr,false);
      const cat=blackCat(S,1.4,2.12,-2.9,.6,F.boton);if(cat){S.tick.push(()=>{cat.position.y=2.12+Math.sin(t*2)*.01;if(cat.userData.hd)cat.userData.hd.rotation.z=Math.sin(t*.9)*.08;});tap(S,cat,()=>{say(S,cat,['Miau. Es miércoles.','Para mí ya es jueves','El cariño se cobra'][Math.floor(R(0,3))],1.2);G.tone(700,.12,'sawtooth',.03);G.tone(560,.16,'sawtooth',.03,.12);});}
      const ct=K.grp(-2.2,0,-2.9,S.scene);mesh(K.rbox(2.4,1,.9,.06),M('#d8b88a'),0,.5,0,ct);[['#ff8a5c',-.6],['#ffd166',-.2],['#e8364f',.25]].forEach(([c,x])=>{const f=mesh(K.sph(.16),M(c,{roughness:.5}),x,1.14,0,ct);tap(S,f,()=>{let k=0;S.tick.push(dt=>{k+=dt;f.position.y=1.14+Math.abs(Math.sin(k*10))*.25*(1-k);return k>1;});G.tone(500,.08,'triangle',.05);});});
      const win=mesh(new T.PlaneGeometry(1.4,1),new T.MeshBasicMaterial({color:'#9ab8e8'}),-2.2,2.4,-3.48,S.scene,false);
      hero(S,-.3,.9,-.3);S.main='boton';
      S.shots={wide:[[0,2.4,6],[0,1.4,-2]],cat:[[.6,1.3,0],[1.4,2.4,-2.9]],hero:[[-1.8,1.5,2.6],[.9,1.8,-2.4]]};S.order=['wide','cat'];return S;},
    patio(){const S=newScene('#2a2a50',10,30);const{K}=S,{mesh,M}=K;lights(S,{sky:'#b8c0ff',gnd:'#2a2440',hi:.8,si:1,col:'#cfe0ff'});
      room(S,{w:9,d:7,h:4.5,floor:(x)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#8a5a3a':'#7a4a2a';x.fillRect(0,i*32,256,32);}},wall:(x)=>{x.fillStyle='#e8c8a8';x.fillRect(0,0,256,256);}});
      mesh(new T.PlaneGeometry(1.6,2.5),new T.MeshBasicMaterial({color:'#0d0f24'}),1,1.25,-3.47,S.scene,false);const moon=K.glow('#dfe8ff',1.4);moon.position.set(1.2,1.9,-3.45);S.scene.add(moon);
      const door=K.grp(.2,0,-3.4,S.scene);const leaf=mesh(K.rbox(1.6,2.5,.1,.04),M('#7a4526'),.8,1.25,0,door);mesh(K.rbox(1.2,.9,.04,.02),M('#8a5a3c'),.8,1.75,.06,door,false);mesh(K.rbox(1.2,.9,.04,.02),M('#8a5a3c'),.8,.75,.06,door,false);mesh(K.sph(.06),M('#ffd23f',{metalness:.8}),1.45,1.2,.1,door,false);
      S.open=62;S.door=door;S.tick.push(dt=>{const target=-(S.open*Math.PI/180);door.rotation.y+=(target-door.rotation.y)*Math.min(1,dt*10)+(S.open>5?Math.sin(t*7)*.004:0);});
      const tb=K.grp(-1.4,0,-1.2,S.scene);mesh(K.rbox(1.6,.08,.9,.03),M('#7a4526'),0,.86,0,tb);[-.7,.7].forEach(x=>[-.35,.35].forEach(z=>mesh(K.rbox(.07,.86,.07,.02),M('#5a3a2a'),x,.43,z,tb)));
      const env=tex(K,128,90,(x)=>{x.fillStyle='#fff8e8';x.fillRect(0,0,128,90);x.strokeStyle='#c8a880';x.lineWidth=3;x.beginPath();x.moveTo(0,0);x.lineTo(64,48);x.lineTo(128,0);x.stroke();x.fillStyle='#e8364f';x.beginPath();x.arc(64,52,9,0,7);x.fill();});
      const letter=mesh(new T.PlaneGeometry(.5,.35),new T.MeshStandardMaterial({map:env,side:T.DoubleSide,roughness:.8}),-1.4,.92,-1.2,S.scene,false);letter.rotation.x=-Math.PI/2;S.letter=letter;
      S.tick.push(()=>{const fly=S.open>5&&!F.carta;if(fly){letter.position.set(-1.4+Math.sin(t*1.3)*.5,1.3+Math.sin(t*2.1)*.35,-1.2+Math.cos(t*1.1)*.3);letter.rotation.set(Math.sin(t*3)*.8,t*1.5,Math.cos(t*2.6)*.6);}else{letter.position.set(-1.4,.92,-1.2);letter.rotation.set(-Math.PI/2,0,.3);}});
      const papers=[];for(let i=0;i<10;i++){const p=mesh(new T.PlaneGeometry(.14,.18),new T.MeshStandardMaterial({color:'#ffffff',side:T.DoubleSide}),0,0,0,S.scene,false);papers.push({p,o:R(0,10),y:R(.5,2.6)});}
      S.tick.push(dt=>papers.forEach(q=>{const on=S.open>5;q.p.visible=on;if(!on)return;const k=((t*.35+q.o)%1);q.p.position.set(1.2-k*6,q.y+Math.sin(t*3+q.o)*.2,-3+k*3.5);q.p.rotation.set(t*3+q.o,t*2,q.o);}));
      tap(S,letter,()=>{say(S,letter,F.carta?'Huele a jabón de coco':'¡Atrápame!',.5);chime(990);});
      hero(S,-.2,.9,.2);if(F.boton){const c=blackCat(S,.6,0,.9,-.4,true);}S.main='hero';
      S.state=o=>{S.open=o&&o.open!=null?o.open:(F.carta?0:62);};S.shots={wide:[[0,2.5,6.2],[0,1.4,-2]],door:[[-1.4,1.9,2],[.9,1.3,-3.3]],letter:[[-1.2,1.7,.6],[-1.4,1,-1.2]]};S.order=['wide','door','letter'];return S;},
    street(){const S=newScene('#9fd0f0',14,40);const{K}=S,{mesh,M}=K;lights(S,{sky:'#ffffff',gnd:'#a0c0a0',hi:1.15,si:1.7,pos:[5,9,6]});
      const gr=mesh(new T.PlaneGeometry(40,40),new T.MeshStandardMaterial({color:'#c8b898',roughness:.9}),0,0,0,S.scene,false);gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;
      [['#fff1c8','#e0a030'],['#ffd6e0','#e85d75'],['#d6ecff','#5a8ad0']].forEach(([c,r],i)=>K.house(-4.5+i*4.5,-4,c,r,S.scene));
      for(let i=0;i<4;i++){const pd=mesh(new T.CircleGeometry(R(.4,.8),24),new T.MeshPhysicalMaterial({color:'#9fc8e8',roughness:.02,metalness:.3,clearcoat:1}),R(-3,3),.01,R(-1,2),S.scene,false);pd.rotation.x=-Math.PI/2;}
      const an=critter(S,'anselmo',{col:'#c8905a',belly:'#f0d8b8',ears:'round',snout:true,snoutCol:'#f0d8b8',nose:'#3a2010',hat:'guard',scarf:'#2a4a8a',s:1},.8,0,.2,-.4);
      const bag=K.grp(.32,.5,.08,an.userData.b);mesh(K.rbox(.3,.3,.16,.05),M('#8a5a3c'),0,0,0,bag);mesh(K.rbox(.22,.12,.03,.01),M('#fff8e8'),0,.16,.02,bag,false);
      tap(S,an,()=>{say(S,an,['Firme aquí, por favor','Llegó antes de tiempo','¡Correo urgente!'][Math.floor(R(0,3))]);G.tone(600,.1,'triangle',.05);});
      hero(S,-.8,.6,.5);S.main='anselmo';S.shots={wide:[[0,2.6,7],[0,1.2,-1]],an:[[.2,1.5,2.8],[.8,1.2,.2]],two:[[-1.8,1.4,3],[0,1.1,0]]};S.order=['wide','an','two'];return S;},
    letter(){const S=newScene('#f8d8e0',8,24);const{K}=S,{mesh,M}=K;lights(S,{sky:'#fff0f4',gnd:'#a07a8a',hi:1.1,si:1.3,pos:[2,6,5]});
      const desk=mesh(K.rbox(4,.12,2.4,.05),M('#8a5a3c'),0,.9,0,S.scene);
      const mk=(flip)=>tex(K,512,340,(x)=>{x.fillStyle='#fff8e8';x.fillRect(0,0,512,340);x.strokeStyle='#ead8c0';for(let i=0;i<7;i++){x.beginPath();x.moveTo(40,90+i*34);x.lineTo(472,90+i*34);x.stroke();}
        x.save();if(!flip){x.translate(512,0);x.scale(-1,1);}x.fillStyle='#3d3869';x.font='bold 30px Georgia';x.textAlign='center';x.fillText(flip?'LA PUERTA SE ABRE':'LA PUERTA SE ABRE',256,140);x.fillText('CON LA HORA DEL CUCÚ',256,190);x.restore();
        x.fillStyle='#e8364f';x.beginPath();const hx=256,hy=262;x.moveTo(hx,hy+22);x.bezierCurveTo(hx-36,hy,hx-22,hy-28,hx,hy-10);x.bezierCurveTo(hx+22,hy-28,hx+36,hy,hx,hy+22);x.fill();
        if(flip){x.font='italic 15px Georgia';x.fillStyle='#7a5a6a';x.fillText('No tengas miedo. Yo ya estuve ahí.',256,318);}});
      const lg=K.grp(0,.98,0,S.scene);const front=mesh(new T.PlaneGeometry(1.5,1),new T.MeshStandardMaterial({map:mk(false),roughness:.9}),0,0,0,lg,false);front.rotation.x=-Math.PI/2+.25;
      const back=mesh(new T.PlaneGeometry(1.5,1),new T.MeshStandardMaterial({map:mk(true),roughness:.9}),0,-.002,0,lg,false);back.rotation.x=-Math.PI/2+.25;back.rotation.y=Math.PI;back.visible=false;
      const mir=K.grp(0,.96,-1,S.scene);mesh(K.rbox(1.9,1.4,.1,.08),M('#c9a227',{metalness:.7,roughness:.3}),0,.7,0,mir);mesh(new T.PlaneGeometry(1.7,1.2),new T.MeshPhysicalMaterial({color:'#dfefff',metalness:1,roughness:.05}),0,.7,.06,mir,false);
      S.flip=0;S.want=0;S.tick.push(dt=>{S.flip+=(S.want-S.flip)*Math.min(1,dt*4);lg.rotation.z=S.flip*Math.PI;front.visible=S.flip<.5;back.visible=S.flip>=.5;lg.position.y=.98+Math.sin(S.flip*Math.PI)*.4;});
      tap(S,lg,()=>{S.want=S.want?0:1;G.tone(990,.1,'sine',.05);});S.main='';
      S.shots={read:[[0,2.7,2.5],[0,1.2,-.5]],mirror:[[.6,1.8,2.4],[0,1.3,-.8]]};S.order=['read'];
      S.state=o=>{S.want=o&&o.flip?1:0;};return S;},
    hall(){const S=newScene('#120e24',6,22);const{K}=S,{mesh,M}=K;lights(S,{sky:'#6a6aa8',gnd:'#1a1430',hi:.55,si:.5,col:'#b8b8ff'});
      const L=34;const fl=tex(K,128,128,(x)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#5a3a3a':'#4a2e2e';x.fillRect(i*32,j*32,32,32);}},[2,12]);
      const f=mesh(new T.PlaneGeometry(3.2,L),new T.MeshStandardMaterial({map:fl,roughness:.7}),0,0,-L/2+4,S.scene,false);f.rotation.x=-Math.PI/2;f.receiveShadow=true;
      const wm=new T.MeshStandardMaterial({color:'#3a3060',roughness:.9});[-1,1].forEach(q=>{const w=mesh(new T.PlaneGeometry(L,3.2),wm,q*1.6,1.6,-L/2+4,S.scene,false);w.rotation.y=-q*Math.PI/2;});
      const cl=mesh(new T.PlaneGeometry(3.2,L),new T.MeshStandardMaterial({color:'#2a2448'}),0,3.2,-L/2+4,S.scene,false);cl.rotation.x=Math.PI/2;
      S.lamps=[];for(let i=0;i<9;i++){const z=1-i*3.4;mesh(new T.CylinderGeometry(.006,.006,.4,4),M('#111'),0,3,z,S.scene,false);const b=mesh(K.sph(.13),new T.MeshStandardMaterial({color:'#4a4566',emissive:'#000'}),0,2.75,z,S.scene,false);const gl=K.glow('#ffd76a',.01);gl.position.set(0,2.75,z);S.scene.add(gl);
        const pl=i<4?new T.PointLight('#ffcf7a',0,6,1.6):null;if(pl){pl.position.set(0,2.6,z);S.scene.add(pl);}S.lamps.push({b,gl,pl,on:0,want:0});}
      S.tick.push(dt=>S.lamps.forEach(l=>{l.on+=(l.want-l.on)*Math.min(1,dt*3);const c=l.on;l.b.material.color.setRGB(.3+.7*c,.28+.6*c,.4+.1*c);l.b.material.emissive.setRGB(c,c*.75,c*.3);l.gl.scale.setScalar(.01+c*1.8);if(l.pl)l.pl.intensity=c*3;}));
      const bt=K.grp(-1,0,2.2,S.scene);mesh(new T.CylinderGeometry(.22,.25,.5,12),M('#6a4a2a'),0,.25,0,bt);mesh(K.rbox(.6,1.4,.3,.04),M('#5a3a2a'),-.5,.7,-.3,bt);
      ['#7fd1ff','#ff8fb6','#b8ff6a','#ffd166','#c49cff'].forEach((c,i)=>{const bo=mesh(new T.CylinderGeometry(.06,.07,.2,12),new T.MeshPhysicalMaterial({color:c,transparent:true,opacity:.75,roughness:.05,clearcoat:1,emissive:c,emissiveIntensity:.25}),-.5+((i%2)-.5)*.2,.5+i*.22,-.12,bt,false);tap(S,bo,()=>{G.tone(1500+i*200,.12,'sine',.05);say(S,bo,['Para el olvido','Para los nervios','Para el hipo','Para recordar','Para dormir'][i],.4);});});
      const tm=critter(S,'teodomiro',{col:'#8a8a9a',belly:'#e8e8f0',snout:true,snoutCol:'#e8e8f0',nose:'#2a2a3a',glasses:true,hat:'bun',hair:'#ffffff',dress:'#3a6a5a',s:.95},-1,.5,2.2,.5);
      tap(S,tm,()=>{say(S,tm,['¿Y yo qué decía?','Un caramelo de menta','¿Te cobré? No me acuerdo'][Math.floor(R(0,3))]);G.tone(380,.12,'triangle',.05);});
      hero(S,.75,3.4,Math.PI);if(F.boton)blackCat(S,1.1,0,2.6,Math.PI,true);
      if(F.farol){const fg=K.glow('#ffd76a',1.8);fg.position.set(.6,1,3.3);S.scene.add(fg);const lp=new T.PointLight('#ffd76a',2.2,5,1.5);lp.position.copy(fg.position);S.scene.add(lp);}
      S.main='teodomiro';S.walk=0;S.tick.push(dt=>{if(S.walking){S.walk=Math.min(14,S.walk+dt*1.2);}const h=S.chars.hero;h.position.z=3.4-S.walk;if(S.chars.boton)S.chars.boton.position.z=2.6-S.walk;});
      S.shots={entry:[[.2,1.9,6.5],[0,1.4,-4]],boticario:[[-.25,1.45,4.7],[-1,1.1,2.2]],deep:[[.5,1.7,5],[0,1.3,-10]]};S.order=['entry','boticario'];
      S.state=o=>{const n=o&&o.lit!=null?o.lit:0;S.lamps.forEach((l,i)=>l.want=i<n*1.5?1:0);S.walking=!!(o&&o.lit!=null);};return S;},
    door(){const S=newScene('#2a2448',8,26);const{K}=S,{mesh,M}=K;lights(S,{sky:'#a8a8ff',gnd:'#2a2040',hi:.8,si:.9,col:'#d0d8ff'});
      room(S,{w:7,d:6,h:4.5,cz:0,floor:(x)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#5a3a3a':'#4a2e2e';x.fillRect(i*64,j*64,64,64);}},wall:(x)=>{x.fillStyle='#4a3a6a';x.fillRect(0,0,256,256);}});
      const gold=K.glow('#ffd76a',.01);gold.position.set(0,1.3,-2.9);S.scene.add(gold);
      const dp=K.grp(-.75,0,-2.92,S.scene);const blue=M('#1f5fd0',{roughness:.45});mesh(K.rbox(1.5,2.5,.12,.06),blue,.75,1.25,0,dp);mesh(K.rbox(1.1,.9,.04,.03),M('#2a70e0'),.75,1.85,.07,dp,false);mesh(K.rbox(1.1,.8,.04,.03),M('#2a70e0'),.75,.65,.07,dp,false);
      const mouth=K.grp(.75,1.25,.12,dp);mesh(K.sph(.2,24,16),M('#ffd23f',{metalness:.6,roughness:.3}),0,0,0,mouth).scale.set(1.3,.75,.4);const lipIn=mesh(K.sph(.13,20,14),M('#7a1a1a'),0,-.02,.05,mouth,false);lipIn.scale.set(1.3,.35,.3);
      [-1,1].forEach(q=>mesh(K.sph(.035),M('#2a1a14'),q*.12,.13,.06,mouth,false));
      S.laugh=0;S.tick.push(dt=>{S.laugh=Math.max(0,S.laugh-dt);const k=S.laugh>0?Math.abs(Math.sin(t*22))*.9:Math.abs(Math.sin(t*3))*.25;lipIn.scale.y=.25+k;mouth.rotation.z=S.laugh>0?Math.sin(t*25)*.08:0;});
      tap(S,mouth,()=>{S.laugh=1.2;say(S,mouth,'¡Jijí, cosquillas!',.6);G.tone(900,.06,'square',.04);G.tone(1100,.06,'square',.04,.08);G.tone(1300,.06,'square',.04,.16);});
      const ch=tex(K,512,64,(x)=>{x.fillStyle='#ffffff';x.font='italic 26px Georgia';x.textAlign='center';x.fillText('Ábreme con una llave, con una verdad o con la hora exacta',256,40);});
      mesh(new T.PlaneGeometry(4.6,.58),new T.MeshBasicMaterial({map:ch,transparent:true}),0,3.05,-2.94,S.scene,false);
      S.open=0;S.tick.push(dt=>{dp.rotation.y+=((-S.open*1.6)-dp.rotation.y)*Math.min(1,dt*2);gold.scale.setScalar(.01+S.open*4);});
      hero(S,-.3,1.4,Math.PI-.3);if(F.boton)blackCat(S,.6,0,1.2,Math.PI,true);S.main='door';
      S.shots={wide:[[0,1.9,5.4],[0,1.3,-2.9]],mouth:[[.2,1.4,-.6],[0,1.25,-2.9]],hero:[[-1.6,1.5,3],[0,1.4,-2.9]]};S.order=['wide','mouth'];
      S.state=o=>{if(o&&o.laugh)S.laugh=2;S.open=o&&o.open?1:0;};return S;},
    gold(){const S=newScene('#f0b860',8,26);const{K}=S,{mesh,M}=K;lights(S,{sky:'#fff4d0',gnd:'#c08040',hi:1.2,si:1.2,col:'#ffe8b0'});
      const fl=mesh(new T.CircleGeometry(12,40),M('#e8b060',{roughness:.6}),0,0,0,S.scene,false);fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;
      const ped=K.grp(0,0,-1,S.scene);mesh(new T.CylinderGeometry(.45,.55,.8,16),M('#fff1d8'),0,.4,0,ped);const box=K.grp(0,.8,0,ped);mesh(K.rbox(.5,.36,.5,.05),M('#e8364f'),0,.18,0,box);const lid=K.grp(0,.38,-.25,box);mesh(K.rbox(.56,.1,.56,.04),M('#ff5a75'),0,.04,.25,lid);mesh(K.rbox(.08,.46,.52,.02),M('#ffd23f'),0,.04,.25,box,false);
      S.lid=lid;const bg=K.glow('#fff3b0',.01);bg.position.y=.4;box.add(bg);S.boxGlow=bg;tap(S,box,()=>{say(S,box,'Con todo y relojes',.9);chime(1046);});
      S.words=[];['te extraño','perdón','te quiero','gracias','quédate','te quiero','vuelve pronto','perdóname','te quiero','abrázame'].forEach((w,i)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:tex(K,256,64,(x)=>{x.fillStyle='#8a4a1a';x.font='italic 700 34px Georgia';x.textAlign='center';x.textBaseline='middle';x.fillText('«'+w+'»',128,34);}),transparent:true,depthWrite:false}));
        sp.scale.set(1.9,.47,1);S.scene.add(sp);S.words.push({sp,a:i/10*Math.PI*2,r:R(1.6,3.2),ph:R(0,8)});tap(S,sp,()=>{chime(800+i*60);});});
      S.tick.push(()=>S.words.forEach(w=>{const k=((t*.06+w.ph/8)%1);w.sp.position.set(Math.cos(w.a+t*.1)*w.r,.3+k*3.6,Math.sin(w.a+t*.1)*w.r-1);w.sp.material.opacity=Math.sin(k*Math.PI);}));
      const dust=[];for(let i=0;i<30;i++){const d=K.glow('#fff6c8',R(.08,.18));d.position.set(R(-4,4),R(0,4),R(-4,2));S.scene.add(d);dust.push(d);}S.tick.push(()=>dust.forEach((d,i)=>{d.position.y=((d.position.y+.004)%4);d.material.opacity=.4+Math.sin(t*2+i)*.3;}));
      hero(S,-1,.8,.6);if(F.boton)blackCat(S,-1.8,0,.4,.8,true);
      // la Policía Rata (aparece en la última página)
      const rat=critter(S,'rata',{col:'#a8a8b8',belly:'#e0e0ea',ears:'round',snout:'long',snoutCol:'#c8c8d4',nose:'#ff8fb6',hat:'guard',s:.85},1.5,0,.2,-.6);rat.visible=false;
      const wh=mesh(K.rbox(.12,.05,.05,.02),M('#d0d0d0',{metalness:.8}),0,-.08,.5,rat.userData.hd,false);const rhd=rat.userData.hd;[-1,1].forEach(q=>{const e=mesh(K.sph(.17,20,14),M('#a8a8b8'),q*.3,.3,-.04,rhd);e.scale.z=.35;const ei=mesh(K.sph(.11,16,12),M('#ffb8c8'),q*.3,.3,.02,rhd,false);ei.scale.z=.3;[0,1].forEach(k=>{const w=mesh(new T.CylinderGeometry(.006,.006,.34,4),M('#555'),q*.2,-.05+k*.05,.36,rhd,false);w.rotation.z=Math.PI/2+q*(k?.15:-.1);});});
      const tl=new T.CatmullRomCurve3([new T.Vector3(0,.15,-.3),new T.Vector3(0,.05,-.6),new T.Vector3(.2,.1,-.85),new T.Vector3(.35,.3,-.9)]);mesh(new T.TubeGeometry(tl,20,.025,6,false),M('#ffb8c8'),0,0,0,rat.userData.b);
      const bag=K.grp(.45,.55,.15,rat.userData.b);mesh(K.rbox(.36,.32,.3,.06),new T.MeshPhysicalMaterial({color:'#ffffff',transparent:true,opacity:.35,roughness:.05,clearcoat:1,depthWrite:false}),0,0,0,bag,false);
      const sq=mesh(K.sph(.11,18,12),new T.MeshStandardMaterial({color:'#7dff6a',emissive:'#3aff2a',emissiveIntensity:.9}),0,0,0,bag,false);const sg=K.glow('#b8ff6a',.6);bag.add(sg);
      const lab=tex(K,128,32,(x)=>{x.fillStyle='#ffd23f';x.fillRect(0,0,128,32);x.fillStyle='#3a2a00';x.font='900 18px sans-serif';x.textAlign='center';x.fillText('EVIDENCIA',64,23);});mesh(new T.PlaneGeometry(.34,.08),new T.MeshBasicMaterial({map:lab}),0,.12,.155,bag,false);
      const sr=new T.PointLight('#ff2a4a',0,6,1.5),sb=new T.PointLight('#2a6aff',0,6,1.5);sr.position.set(1.2,2.2,1);sb.position.set(1.8,2.2,1);S.scene.add(sr,sb);
      S.tick.push(()=>{if(!rat.visible){sr.intensity=sb.intensity=0;return;}const on=(t*4|0)%2;sr.intensity=on?4:0;sb.intensity=on?0:4;sq.scale.setScalar(1+Math.sin(t*6)*.12);rat.position.y=Math.abs(Math.sin(t*3))*.03;});
      tap(S,rat,()=>{say(S,rat,['¡Circulen, circulen!','Es por tu seguridad','Brillantina radiactiva'][Math.floor(R(0,3))]);G.tone(2200,.12,'square',.04);G.tone(2200,.12,'square',.04,.2);});
      S.main='';S.shots={wide:[[0,2.4,5.8],[0,1.4,-1]],box:[[.4,1.5,1.3],[0,1,-1]],rat:[[.2,1.5,3],[1.2,1,0]]};S.order=['wide','box'];
      S.state=o=>{rat.visible=!!(o&&o.police);if(o&&o.open){S.openT=1;}};S.tick.push(dt=>{if(S.openT){S.lid.rotation.x+=(-1.9-S.lid.rotation.x)*Math.min(1,dt*2);S.boxGlow.scale.setScalar(Math.min(1.6,S.boxGlow.scale.x+dt));}});
      if(rat)S.chars.rata=rat;return S;},
    town(){const S=newScene('#0b1030',16,50);const{K}=S,{mesh,M}=K;lights(S,{sky:'#6a7ab8',gnd:'#1a1430',hi:.6,si:.5,col:'#b8c8ff'});
      const gr=mesh(new T.CircleGeometry(30,40),M('#3a3550'),0,0,0,S.scene,false);gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;
      const pts=[];for(let i=0;i<300;i++){const a=R(0,6.28),e=R(.15,1.2);pts.push(Math.cos(a)*Math.cos(e)*40,Math.sin(e)*40,Math.sin(a)*Math.cos(e)*40);}const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(pts,3));S.scene.add(new T.Points(sg,new T.PointsMaterial({color:'#fff',size:.25,fog:false})));
      for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const h=K.house(Math.cos(a)*9,Math.sin(a)*9,['#ffd6e0','#d6ecff','#fff1c8','#e0ffd8','#f0dcff'][i%5],['#e85d75','#5a8ad0','#e0a030','#5fae7a','#9a6ad0'][i%5],S.scene);h.lookAt(0,0,0);}
      S.posts=[];for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.2;const p=lampPost(S,Math.cos(a)*5,Math.sin(a)*5,false);S.posts.push(p);tap(S,p,()=>{p.userData.set(true);chime(700+i*80);});}
      hero(S,0,0,0);if(F.boton)blackCat(S,.8,0,.3,-.3,true);
      S.tick.push(()=>{if(S.lightT==null)return;S.lightT+=1/60;S.posts.forEach((p,i)=>{if(S.lightT>i*.35)p.userData.set(true);});});
      S.main='';S.shots={sky:[[0,9,13],[0,1,0]],plaza:[[3,2.4,6],[0,1.2,0]]};S.order=['sky','plaza'];S.state=()=>{if(S.lightT==null){S.lightT=0;S.posts.forEach(p=>p.userData.set(false));}};return S;}
  };
  const MAP={rain:['market'],parrot:['market','parrot'],clocks:['clocks'],backwards:['clocks','back'],cuckoo:['clocks','cuckoo'],vitrina:['clocks','vitrina'],aunt:['clocks','aunt'],cat:['kitchen'],wind:['patio'],postman:['street'],letter:['letter'],hall:['hall'],door:['door'],gold:['gold'],town:['town'],police:['gold','rat']};
  const SPEAK={market:'clementina',parrot:'gaspar',clocks:'odilia',kitchen:'boton',street:'anselmo',hall:'teodomiro',gold:'rata'};
  let pageN={};
  function shot(S,name,o){let sh;if(name&&S.shots[name])sh=S.shots[name];else{const n=pageN[S.key]=(pageN[S.key]||0);pageN[S.key]++;sh=S.shots[S.order[n%S.order.length]];}
    if(o&&o.boticario)sh=S.shots.boticario;if(o&&o.lit!=null)sh=S.shots.deep;if(o&&o.police)sh=S.shots.rat;return sh;}
  function show(art,o,cine,talk){const m=MAP[art];if(!m)return;const name=m[0];
    if(!sets[name]){sets[name]=BUILD[name]();sets[name].key=name;}const S=sets[name];
    if(art==='police')o=Object.assign({},o,{police:true});if(art==='gold'&&!o.police)o=Object.assign({},o,{open:true});
    if(S.state)S.state(o||{});
    const sh=shot(S,m[1],o);const changed=cur!==S;cur=S;curName=name;
    if(art==='cuckoo'&&S.cuckoo)setTimeout(()=>alive&&S.cuckoo(),900);
    camFrom.p.copy(changed?new T.Vector3(...sh[0]).multiplyScalar(cine?1.55:1.2).add(new T.Vector3(0,cine?1.5:.4,0)):camNow.p);camFrom.l.copy(changed?new T.Vector3(...sh[1]):camNow.l);
    camTo.p.set(...sh[0]);camTo.l.set(...sh[1]);camK=0;camDur=cine||changed?2.6:1.5;S.talkKey=talk?(art==='parrot'?'gaspar':SPEAK[name]||S.main):'';}
  function door(p){const S=sets.patio;if(S)S.open=62*(1-p);}
  function setOpen(v){const S=sets.patio;if(S)S.open=v;}
  // tocar el escenario
  const ray=new T.Raycaster(),mv=new T.Vector2();
  cv.addEventListener('pointerdown',e=>{if(!cur)return;const r=cv.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(mv,cam);
    const hits=ray.intersectObjects(cur.taps,true);if(hits.length){let o=hits[0].object;while(o&&!o.userData.onTap)o=o.userData.tapRoot||o.parent;if(o&&o.userData.onTap){e.stopPropagation();o.userData.onTap();hint.classList.add('gone');}}});
  const hint=document.createElement('div');hint.className='bk-hint';hint.textContent='✨ Toca las cosas del dibujo';host.append(hint);setTimeout(()=>hint.classList.add('gone'),7000);
  const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
  function frame(ts){raf=requestAnimationFrame(frame);if(document.hidden||!cur){last=ts;return;}const dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;t+=dt;
    camK=Math.min(1,camK+dt/camDur);const e=ease(camK);camNow.p.lerpVectors(camFrom.p,camTo.p,e);camNow.l.lerpVectors(camFrom.l,camTo.l,e);
    cam.position.copy(camNow.p).add(tmpV.set(Math.sin(t*.35)*.12,Math.sin(t*.5)*.05,0));cam.lookAt(camNow.l);
    const S=cur;for(let i=S.tick.length-1;i>=0;i--){if(S.tick[i](dt)===true)S.tick.splice(i,1);}
    Object.entries(S.chars).forEach(([k,c])=>{if(!c.visible)return;const talk=S.talkKey===k&&camK>.3;if(k==='hero'){S.K.animHero&&S.K.animHero(c,t,S.walking&&S.walk<14?'walk':'idle',S.walking?1:0);}else if(k==='boton'){S.K.animCat&&S.K.animCat(c,t,0);}else S.K.animCritter(c,t,talk);});
    rd.render(S.scene,cam);}
  raf=requestAnimationFrame(frame);
  return{show,door,setOpen,el:cv,dispose(){alive=false;cancelAnimationFrame(raf);ro.disconnect();Object.values(sets).forEach(S=>S.scene.traverse(o=>{o.geometry&&o.geometry.dispose();}));try{rd.dispose();rd.forceContextLoss();}catch(e){}cv.remove();hint.remove();}};
};
})();
