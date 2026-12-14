/* ===== DÍA 10 · LA CHOCOLATERÍA DERRETIDA EN 3D =====
   Historia: el horno abuelo de la chocolatería del Osito Pastelero tuvo hipo y derritió las bandejas.
   En esa casa los chocolates solo cuajan junto a sus iguales: tres en fila se endurecen; cuatro enfrían la línea entera.
   Jugabilidad idéntica a la versión plana (tablero, intercambios, puntos, cascadas y movimientos). */
(function(){
const {h,shuffle,rnd,clamp}=G;const TAU=Math.PI*2;const R_=(a,b)=>a+Math.random()*(b-a);
const once=k=>{try{if(localStorage.getItem(k))return false;localStorage.setItem(k,'1');}catch(e){}return true;};
const rr=(c,x,y,w,hh,r)=>{c.beginPath();c.roundRect(x,y,w,hh,r);};
const txt=(c,s,x,y,size=16,col='#3d3869')=>{c.font=`900 ${size}px Nunito,ui-rounded,system-ui,sans-serif`;c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y);};
const OSITO={col:'#b07a4a',belly:'#f0d8b8',ears:'round',snout:true,snoutCol:'#f0d8b8',nose:'#3a2010',apron:'#ffffff',scarf:'#ff6fae',hat:'bun',hair:'#ffffff'};

/* ---------- los seis chocolates en 3D (cada uno mide ~1 unidad) ---------- */
function chocoKit(K){const{T,M}=K;const P=(col,o={})=>new T.MeshPhysicalMaterial(Object.assign({color:col,roughness:.32,clearcoat:.8,clearcoatRoughness:.25},o));
  const milk=P('#8a5230'),milkHi=P('#b9784a'),dark=P('#3e2113'),white=P('#f6e8d2',{roughness:.5}),drizzle=P('#7a4526'),pink=P('#ff8fb6'),base=P('#4a2816'),mint=P('#8fe0b8',{roughness:.45}),leaf=P('#4a9a6a'),gold=new T.MeshStandardMaterial({color:'#ffcf4a',metalness:.85,roughness:.22,emissive:'#5a3a00',emissiveIntensity:.25});
  const heart=new T.Shape();heart.moveTo(0,-.42);heart.bezierCurveTo(-.6,.02,-.46,.46,0,.24);heart.bezierCurveTo(.46,.46,.6,.02,0,-.42);
  const G0={tab:K.rbox(.84,.76,.2,.07),sq:K.rbox(.34,.3,.08,.04),heart:new T.ExtrudeGeometry(heart,{depth:.16,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:16}),
    thread:new T.TubeGeometry(new T.CatmullRomCurve3([-.3,-.15,-.05,.05,.15,.28].map((x,i)=>new T.Vector3(x,.05+(i%2?.08:-.06),.17))),24,.025,6,false),
    ball:new T.SphereGeometry(.4,24,16),ring:new T.TorusGeometry(.36,.025,6,24,Math.PI),dome:new T.SphereGeometry(.4,24,14,0,TAU,0,Math.PI/2),band2:K.rbox(.9,.22,.5,.09),sprk:new T.BoxGeometry(.11,.035,.035),
    mint:K.rbox(.8,.8,.24,.09),band:K.rbox(.82,.16,.25,.03),lf:new T.SphereGeometry(.14,12,8),wrap:new T.CapsuleGeometry(.2,.26,8,16),twist:new T.ConeGeometry(.17,.2,12)};
  const SPR=['#ffffff','#ffe066','#7fd1ff','#a6f0a6'].map(c=>P(c,{roughness:.4}));
  const add=(g,geo,mat,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;};
  function make(k){const g=new T.Group();
    if(k===0){add(g,G0.tab,milk);[[-.2,.18],[.2,.18],[-.2,-.18],[.2,-.18]].forEach(([x,y])=>add(g,G0.sq,milkHi,x,y,.12));}
    else if(k===1){const m=add(g,G0.heart,dark,0,.04,-.08);m.scale.set(1.25,1.25,1);add(g,G0.thread,pink);}
    else if(k===2){add(g,G0.ball,white);for(let i=0;i<3;i++){const r=add(g,G0.ring,drizzle,0,.14-i*.14,.1);r.rotation.x=-.5;r.scale.set(1-.15*Math.abs(i-1),1,1);}}
    else if(k===3){add(g,G0.band2,base,0,-.24,0);const d=add(g,G0.dome,pink,0,-.16,0);d.scale.set(1.05,1.1,.8);
      for(let i=0;i<7;i++){const s=add(g,G0.sprk,SPR[i%4],R_(-.26,.26),R_(-.02,.26),.3);s.rotation.z=R_(0,3);}}
    else if(k===4){add(g,G0.mint,dark);add(g,G0.band,mint,0,-.04,.01);const l=add(g,G0.lf,leaf,.18,.24,.14);l.scale.set(1.6,.6,.4);l.rotation.z=-.5;}
    else{const w=add(g,G0.wrap,gold);w.rotation.z=Math.PI/2;[-1,1].forEach(q=>{const t=add(g,G0.twist,gold,q*.37,0,0);t.rotation.z=q*Math.PI/2;});}
    g.userData.k=k;return g;}
  return{make};}

/* ---------- la chocolatería (escenario de cinemáticas) ---------- */
function shopRoom(K,scene,o={}){const{T,M,mesh,grp}=K;
  scene.background=new T.Color('#3a2418');scene.fog=new T.Fog('#3a2418',16,40);
  scene.add(new T.HemisphereLight('#ffe8d0','#5a3a2a',1.05));const s=new T.DirectionalLight('#fff0dc',1.5);s.position.set(4,9,7);s.castShadow=G.Q.shadow();s.shadow.mapSize.set(G.Q.map(),G.Q.map());Object.assign(s.shadow.camera,{left:-10,right:10,top:10,bottom:-10});scene.add(s);
  const fl=K.canvasTex(256,256,(x,w,hh)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?'#f3d9c4':'#e2b896';x.fillRect(i*32,j*32,32,32);}},[6,6]);
  const floor=mesh(new T.PlaneGeometry(40,40),new T.MeshStandardMaterial({map:fl,roughness:.8}),0,0,0,scene,false);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
  const wallT=K.canvasTex(256,256,(x,w,hh)=>{x.fillStyle='#ffd9e4';x.fillRect(0,0,w,hh);x.fillStyle='#ffc2d4';for(let i=0;i<8;i++)x.fillRect(i*32,0,14,hh);},[6,2]);
  mesh(new T.PlaneGeometry(40,12),new T.MeshStandardMaterial({map:wallT,roughness:.9}),0,6,-6,scene,false);
  // estantes con frascos de dulces
  [2.2,3.6].forEach(y=>{mesh(K.rbox(9,.14,.7,.05),M('#8a5a3c'),0,y,-5.6,scene);for(let i=0;i<7;i++){const jar=mesh(new T.CylinderGeometry(.28,.28,.6,16),new T.MeshPhysicalMaterial({color:'#ffffff',transparent:true,opacity:.35,roughness:.05,clearcoat:1}),-3.6+i*1.2,y+.38,-5.5,scene,false);
    mesh(K.sph(.2),M(['#ff8fb6','#8a5230','#ffcf4a','#8fe0b8','#f6e8d2','#c49cff','#ff9a45'][i]),-3.6+i*1.2,y+.26,-5.5,scene,false);mesh(new T.CylinderGeometry(.3,.3,.08,16),M('#e8364f'),-3.6+i*1.2,y+.72,-5.5,scene,false);}});
  // el horno abuelo con cara
  const ov=grp(-4.2,0,-4.4,scene);mesh(K.rbox(2.4,2.6,1.6,.3),M('#c0563e',{roughness:.7}),0,1.3,0,ov);const door=mesh(K.rbox(1.4,1,.1,.2),M('#2a1a14'),0,1.05,.82,ov);
  const glow=K.glow(o.hot?'#ff7a2a':'#ffb070',o.hot?3:1.6);glow.position.set(0,1.05,.9);ov.add(glow);
  const face=K.canvasTex(128,64,(x)=>{x.fillStyle='#2a1a14';x.lineCap='round';x.lineWidth=7;x.strokeStyle='#2a1a14';if(o.hot){x.beginPath();x.arc(36,30,10,0,7);x.arc(92,30,10,0,7);x.fill();}else{[36,92].forEach(c=>{x.beginPath();x.arc(c,30,12,.15*Math.PI,.85*Math.PI);x.stroke();});}});
  const fp=mesh(new T.PlaneGeometry(1.2,.6),new T.MeshBasicMaterial({map:face,transparent:true}),0,2.15,.81,ov,false);
  mesh(new T.CylinderGeometry(.25,.25,1.4,12),M('#8a8a9a',{metalness:.4}),.7,3.2,0,ov);
  // mostrador con la Gran Caja de Bombones
  mesh(K.rbox(5,1.1,1.4,.12),M('#f7e6d8'),1.6,.55,-1.4,scene);mesh(K.rbox(5.2,.12,1.6,.05),M('#8a5a3c'),1.6,1.14,-1.4,scene);
  const box=grp(1.6,1.2,-1.4,scene);mesh(K.rbox(2,.3,1,.08),M('#e8364f'),0,.15,0,box);
  const ck=chocoKit(K);const n=o.full?10:3;for(let i=0;i<n;i++){const c=ck.make(i%6);c.scale.setScalar(.28);c.position.set(-.75+(i%5)*.37,.38,-.18+Math.floor(i/5)*.36);c.rotation.x=-Math.PI/2;box.add(c);}
  if(o.hot){for(let i=0;i<6;i++){const p=mesh(new T.CylinderGeometry(R_(.3,.6),R_(.3,.6),.05,18),M('#5e3218',{roughness:.3}),R_(-3,3),.03,R_(-1,2),scene,false);}}
  const steam=[];for(let i=0;i<(o.hot?14:6);i++){const g=K.glow('#ffffff',R_(.4,.8));g.material.opacity=.25;g.position.set(-4.2+R_(-.3,.3),3.9+R_(0,2),-4.4);scene.add(g);steam.push({g,ph:R_(0,4)});}
  return{fx:(dt,t)=>{steam.forEach(s=>{s.ph+=dt*.5;s.g.position.y=3.9+(s.ph%2)*1.2;s.g.material.opacity=.3*(1-(s.ph%2)/2);});glow.material.opacity=.7+Math.sin(t*(o.hot?9:2))*.25;},
    cams:[[[0,3.2,12],[0,2.8,10],[-1,2,-3],[0,1.5,-2]],[[.2,2.4,11.5],[.2,2.3,10.4],[.2,1.15,1.2],[.2,1.15,1.2]],[[1.1,1.9,9.4],[1.1,1.8,8.6],[1.2,.95,2.5],[1.2,.95,2.5]],[[-2.5,2.4,5],[-3,2.3,4],[-4.2,1.6,-4.4],[-4.2,1.7,-4.4]]]};}

function registerCine(){const C=G.cine3dChars;if(!C||C._n)return;C._n=1;
  C.VOICE['Osito Pastelero']=[300,'triangle'];
  C.extra.osito=K=>{const g=K.makeCritter(Object.assign({s:1},OSITO));g.userData.anim='critter';return g;};
  C.SC.shop=(K,scene,o)=>shopRoom(K,scene,o||{});}

const CH=m=>[{k:'hero',x:-1.2,z:2.3,ry:.3,name:'Pokiesota',mode:m},{k:'osito',x:.3,z:1.3,ry:-.15,name:'Osito Pastelero',mode:m},{k:'donarta',x:1.4,z:2.5,ry:-.4,name:'DonaRta',mode:m}];
const INTRO=[
  {bg:'shop',o:{hot:true},noSnow:true,kicker:'Día 10',title:'La chocolatería derretida',cam:0,chars:[{k:'osito',x:.3,z:1.3,ry:-.15,name:'Osito Pastelero'}],lines:[
    'En la calle de los panaderos hay una chocolatería tan antigua que el olor a cacao se quedó a vivir en las paredes. Ahí trabaja el Osito Pastelero, que lleva treinta inviernos preparando la Gran Caja de Bombones del festival.',
    {t:'Esta mañana el horno abuelo tuvo hipo: soltó una bocanada de calor, las bandejas se derritieron y todos los chocolates quedaron revueltos en una sola mezcla tibia.',cam:3}]},
  {bg:'shop',o:{hot:true},noSnow:true,cam:0,chars:CH(),lines:[
    {who:'Osito Pastelero',cam:1,t:'¡Pokiesota, qué bueno que llegaste! En esta casa los chocolates solo cuajan cuando están junto a sus iguales: tres en fila y se endurecen solitos.'},
    {who:'Osito Pastelero',t:'Si juntas cuatro, la línea entera se enfría de un golpe. Es la receta de mi abuela; nunca le pregunté por qué funciona, y ella nunca me lo explicó.'},
    {who:'Osito Pastelero',t:'Desliza un chocolate hacia su vecino para cambiarlos de puesto. Pero apúrate: la campana del festival suena en pocos movimientos y la caja tiene que estar llena.'},
    {who:'DonaRta',cam:2,mood:'talk',t:'Yo me ofrezco como catadora oficial. Alguien tiene que comprobar que los derretidos de verdad estén derretidos.'}]}];
const ENDING=[{bg:'shop',o:{full:true},noSnow:true,kicker:'Suena la campana',title:'La Gran Caja está llena',cam:0,chars:CH('dance'),lines:[
  {who:'Osito Pastelero',cam:1,t:'¡La Gran Caja está llena, y antes de la campana! Y sobró uno: el bombón de prueba. Lo hago para ver si la masa quedó bien: se aprieta y vuelve a su forma.'},
  {who:'Osito Pastelero',t:'Es tuyo. En esta casa, el primer bombón de la temporada es para quien salvó la temporada.'},
  {who:'DonaRta',cam:2,mood:'happy',t:'Lo apretó tres veces y sigue entero. Ese no se come: ese se abraza.'}]}];

/* ---------- el juego ---------- */
const OLD=G.games.match3;
G.games.match3=cx=>{
  const R=8,C=7,goal=cx.opts.goal||1500,MOVES=cx.opts.moves||22;
  let g=G.m3.make(R,C),tiles=[],score=0,moves=MOVES,busy=false,drag=null,sel=null,chain=0,started=false,alive=true,V=null,shakeT=0;
  const fx=[],sp=[];
  const A=G.arena(cx,{emoji:'',title:'Chocolatería derretida',text:`Desliza un chocolate hacia su vecino para hacer filas de 3 iguales: así cuajan. ¡Cuatro en fila enfrían la línea entera! Llega a ${goal} puntos en ${MOVES} movimientos, antes de que suene la campana.`,btn:'¡A salvar chocolates!',start:()=>{started=true;},frame,minH:360});
  const {W,H,c}=A,s=Math.floor(Math.min((W-12)/C,(H-60)/R)),ox=(W-s*C)/2,oy=H-s*R-10;
  const T=(r,cc)=>tiles[r*C+cc];
  for(let r=0;r<R;r++)for(let cc=0;cc<C;cc++)tiles.push({k:g[r][cc],x:ox+cc*s,y:oy+r*s-(R-r)*s*1.5,sc:1,pop:0});
  const say=()=>cx.say(`${score}/${goal} puntos · Movimientos: ${moves}`);if(window.__T)window.__T.st={get g(){return g},trySwap:(a,b)=>trySwap(a,b),get busy(){return busy},R,C,A};
  const cellAt=(x,y)=>{const cc=Math.floor((x-ox)/s),r=Math.floor((y-oy)/s);return r>=0&&cc>=0&&r<R&&cc<C?[r,cc]:null;};
  A.cv.addEventListener('pointerdown',e=>{if(!A.on||busy)return;const p=cellAt(...A.pt(e));if(!p)return;A.cv.setPointerCapture(e.pointerId);drag={p,xy:A.pt(e)};});
  A.cv.addEventListener('pointermove',e=>{if(!drag)return;const[x,y]=A.pt(e),dx=x-drag.xy[0],dy=y-drag.xy[1];if(Math.max(Math.abs(dx),Math.abs(dy))<s*.35)return;
    const[r,cc]=drag.p,t2=Math.abs(dx)>Math.abs(dy)?[r,cc+(dx>0?1:-1)]:[r+(dy>0?1:-1),cc];drag=null;sel=null;trySwap([r,cc],t2);});
  A.cv.addEventListener('pointerup',()=>{if(!drag)return;const p=drag.p;drag=null;
    if(sel&&Math.abs(sel[0]-p[0])+Math.abs(sel[1]-p[1])===1){const a=sel;sel=null;trySwap(a,p);}else{sel=p;G.sfx.tap();}});
  function swapData(a,b){[g[a[0]][a[1]],g[b[0]][b[1]]]=[g[b[0]][b[1]],g[a[0]][a[1]]];const i=a[0]*C+a[1],j=b[0]*C+b[1];[tiles[i],tiles[j]]=[tiles[j],tiles[i]];}
  async function trySwap(a,b){if(busy||!A.on||b[0]<0||b[1]<0||b[0]>=R||b[1]>=C)return;busy=true;swapData(a,b);G.tone(500,.05,'sine',.07);await G.sleep(170);
    if(!G.m3.find(g).length){swapData(a,b);G.sfx.bad();await G.sleep(170);busy=false;return;}
    moves--;chain=0;say();if(moves===4)G.watch('few',{m:moves});await resolve();busy=false;
    if(score>=goal*.85&&score<goal&&moves>2)G.prank(window.PRANKS.match3,()=>{moves--;const sh=shuffle(g.flat());for(let r=0;r<R;r++)for(let cc=0;cc<C;cc++){g[r][cc]=sh[r*C+cc];T(r,cc).k=g[r][cc];T(r,cc).pop=.6;}if(G.m3.find(g).length||!G.m3.hasMove(g)){g=G.m3.make(R,C);for(let r=0;r<R;r++)for(let cc=0;cc<C;cc++)T(r,cc).k=g[r][cc];}say();});
    if(score>=goal){A.end();G.sfx.ok();setTimeout(()=>{if(!alive)return;const fin=()=>alive&&cx.win();registerCine();G.cine3d?G.cine3d(ENDING,fin):fin();},900);return;}
    if(moves<=0){A.end();cx.lose('Sonó la campana',`Salvaste ${score} de ${goal}. Busca filas de 4: enfrían la línea completa y dan muchos puntos.`);return;}
    if(!G.m3.hasMove(g)){cx.toast('Sin jugadas: el Osito revuelve la bandeja');do{const fl2=g.flat();const sh=shuffle(fl2);for(let r=0;r<R;r++)for(let cc=0;cc<C;cc++){g[r][cc]=sh[r*C+cc];T(r,cc).k=g[r][cc];}}while(G.m3.find(g).length||!G.m3.hasMove(g));}}
  const COL=['#a0522d','#ff6b9d','#e0b080','#ff9fe0','#8fe0b8','#ffcf4a'];
  async function resolve(){for(;;){const runs=G.m3.find(g);if(!runs.length)return;chain++;const set=G.m3.clearSet(g,runs);
      const pts=set.size*10*chain;score+=pts;const big=runs.some(u=>u.len>=4);
      let mx=0,my=0;set.forEach(i=>{const t=tiles[i];t.pop=1;t.popping=true;mx+=t.x;my+=t.y;for(let n=0;n<6;n++){const an=Math.random()*TAU,v=60+Math.random()*150;sp.push({x:t.x+s/2,y:t.y+s/2,vx:Math.cos(an)*v,vy:Math.sin(an)*v,l:1,col:COL[t.k],r:2+Math.random()*3});}});
      fx.push({x:mx/set.size+s/2,y:my/set.size,t:`+${pts}${chain>1?' x'+chain:''}`,col:big?'#ff6b9d':'#ffffff',l:1});
      G.tone(520+chain*90,.12,'triangle',.1);if(chain>1)G.watch('cascade');else if(big)G.watch('line');if(big){G.tone(260,.25,'square',.06);G.shake();shakeT=.35;V&&V.frost();cx.toast(chain>1?'¡Cascada dulce!':'¡La línea entera cuajó!');}
      say();await G.sleep(230);
      set.forEach(i=>{g[i/C|0][i%C]=-1;});
      for(let cc=0;cc<C;cc++){let w=R-1;for(let r=R-1;r>=0;r--){if(g[r][cc]>=0){if(w!==r){g[w][cc]=g[r][cc];tiles[w*C+cc]=tiles[r*C+cc];g[r][cc]=-1;}w--;}}
        for(let r=w,n=1;r>=0;r--,n++){g[r][cc]=rnd(G.m3.KINDS);tiles[r*C+cc]={k:g[r][cc],x:ox+cc*s,y:oy-n*s,sc:1,pop:0};}}
      await G.sleep(260);}}
  // capa 2D encima del mundo 3D: barra de avance, movimientos, puntos y chispas (nítida, a la resolución del teléfono)
  function overlay(dt,flat){
    if(!flat)c.clearRect(0,0,W,H);
    rr(c,12,12,W-24,12,6);c.fillStyle='#ffffffcc';c.fill();rr(c,12,12,(W-24)*clamp(score/goal,0,1),12,6);c.fillStyle='#ff8fb6';c.fill();
    c.save();txt(c,`${moves} movimientos · campana del festival`,W/2,36,13,flat?'#7b74a8':'#5a2a18');c.restore();
    sp.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=200*dt;p.l-=dt*1.8;c.globalAlpha=Math.max(0,p.l);c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.fill();c.globalAlpha=1;});for(let i=sp.length-1;i>=0;i--)if(sp[i].l<=0)sp.splice(i,1);
    fx.forEach(f=>{f.y-=46*dt;f.l-=dt*1.3;c.globalAlpha=Math.max(0,f.l);c.save();c.lineWidth=4;c.strokeStyle='#4a2414';c.font='900 18px Nunito,sans-serif';c.textAlign='center';c.textBaseline='middle';c.strokeText(f.t,f.x,f.y);c.restore();txt(c,f.t,f.x,f.y,18,f.col);c.globalAlpha=1;});for(let i=fx.length-1;i>=0;i--)if(fx[i].l<=0)fx.splice(i,1);}
  function frame(dt,t){
    for(let r=0;r<R;r++)for(let cc=0;cc<C;cc++){const tl=T(r,cc);if(!tl)continue;const tx=ox+cc*s,ty=oy+r*s;tl.x+=(tx-tl.x)*Math.min(1,dt*16);tl.y+=(ty-tl.y)*Math.min(1,dt*13);
      if(tl.pop>0){tl.pop=Math.max(0,tl.pop-dt*4.5);}}
    shakeT=Math.max(0,shakeT-dt);
    if(V){V.draw(dt,t,tiles,sel,R,C,s,shakeT);overlay(dt,false);return;}
    // respaldo plano (si el teléfono no abre 3D)
    const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#ffe9f2');bg.addColorStop(1,'#f0e6ff');c.fillStyle=bg;c.fillRect(0,0,W,H);
    rr(c,ox-6,oy-6,s*C+12,s*R+12,18);c.fillStyle='#ffffffb0';c.fill();
    for(let r=0;r<R;r++)for(let cc=0;cc<C;cc++){const tl=T(r,cc);if(!tl)continue;let sc=tl.pop>0?tl.pop:1;const isSel=sel&&sel[0]===r&&sel[1]===cc;if(isSel)sc=1.12+Math.sin(t*10)*.05;if(sc<=.02)continue;
      c.save();c.translate(tl.x+s/2,tl.y+s/2);c.scale(sc,sc);if(isSel){c.fillStyle='#ffd6e7';c.beginPath();c.arc(0,0,s*.48,0,TAU);c.fill();}G.candy(c,tl.k,0,0,s);c.restore();}
    overlay(dt,true);}
  say();
  cx.on(()=>{alive=false;V&&V.dispose();});
  // mundo 3D debajo del lienzo de juego
  const gl=h('canvas',{style:`position:absolute;width:${W}px;height:${H}px;border-radius:22px;pointer-events:none`});
  A.cv.style.position='relative';A.cv.style.zIndex='1';
  A.wrap.insertBefore(gl,A.cv);const place=()=>{gl.style.left=A.cv.offsetLeft+'px';gl.style.top=A.cv.offsetTop+'px';};place();
  G.A3.load().then(TM=>{if(!alive)return;try{V=build(TM,gl,W,H,ox,oy,s,R,C);place();}catch(e){console.warn('chocolatería 3D no disponible',e);gl.remove();V=null;}}).catch(()=>{gl.remove();});
};

function build(T,cv,W,H,ox,oy,s,R,C){
  const rd=new T.WebGLRenderer({canvas:cv,antialias:G.Q.aa(),powerPreference:'high-performance'});rd.setPixelRatio(Math.min(devicePixelRatio||1,2));rd.setSize(W,H,false);
  if(!rd.getContext())throw new Error('sin webgl');
  rd.shadowMap.enabled=G.Q.shadow();rd.shadowMap.type=T.PCFShadowMap;rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.05;rd.outputColorSpace=T.SRGBColorSpace;
  const scene=new T.Scene();const K=G.A3.kit(T,scene);const Hw=10,S=H/Hw;const X=x=>(x-W/2)/S,Y=y=>(H/2-y)/S;
  scene.background=new T.Color('#5a3420');
  scene.add(new T.HemisphereLight('#fff0e0','#6a4030',1.15));const sun=new T.DirectionalLight('#fff4e4',1.7);sun.position.set(-3,5,9);sun.castShadow=G.Q.shadow();sun.shadow.mapSize.set(G.Q.map(),G.Q.map());
  Object.assign(sun.shadow.camera,{left:-6,right:6,top:7,bottom:-7,near:1,far:30});sun.shadow.bias=-.0006;scene.add(sun);
  const d=16,cam=new T.PerspectiveCamera(2*Math.atan((Hw/2)/d)*180/Math.PI,W/H,.1,80);cam.position.set(0,0,d);cam.lookAt(0,0,0);
  // pared de la chocolatería y estantes al fondo
  const wallT=K.canvasTex(256,256,(x,w,hh)=>{x.fillStyle='#ffd9e4';x.fillRect(0,0,w,hh);x.fillStyle='#ffc6d6';for(let i=0;i<8;i++)x.fillRect(i*32,0,14,hh);},[3,3]);
  K.mesh(new T.PlaneGeometry(40,30),new T.MeshStandardMaterial({map:wallT,roughness:.95}),0,0,-6,scene,false);
  const Ww=W/S;[Hw/2-1.2].forEach(y=>{K.mesh(K.rbox(Ww*1.6,.18,1,.06),K.M('#8a5a3c'),0,y,-5.4,scene);for(let i=0;i<9;i++){const x=(i-4)*1.6;
    K.mesh(new T.CylinderGeometry(.42,.42,.85,16),new T.MeshPhysicalMaterial({color:'#ffffff',transparent:true,opacity:.3,roughness:.05,clearcoat:1,depthWrite:false}),x,y+.52,-5.3,scene,false);
    K.mesh(K.sph(.3),K.M(['#ff8fb6','#8a5230','#ffcf4a','#8fe0b8','#f6e8d2','#c49cff'][i%6]),x,y+.36,-5.3,scene,false);}});
  // bandeja de chocolatero con cuadros
  const bw=(s*C+16)/S,bh=(s*R+16)/S,bx=X(ox+s*C/2),by=Y(oy+s*R/2);
  const trayT=K.canvasTex(C*32,R*32,(x)=>{for(let r=0;r<R;r++)for(let cc=0;cc<C;cc++){x.fillStyle=(r+cc)%2?'#fbeee4':'#f3dccb';x.fillRect(cc*32,r*32,32,32);}});
  K.mesh(K.rbox(bw+.5,bh+.5,.5,.22),K.M('#c98a5a',{roughness:.5}),bx,by,-.75,scene);
  const tr=K.mesh(new T.PlaneGeometry(s*C/S,s*R/S),new T.MeshStandardMaterial({map:trayT,roughness:.7}),bx,by,-.49,scene,false);tr.receiveShadow=true;
  // chocolates
  const ck=chocoKit(K);const live=new Map();const u=s/S;
  const pool=[[],[],[],[],[],[]];const getC=k=>pool[k].pop()||ck.make(k);const put=m=>{scene.remove(m);pool[m.userData.k].push(m);};
  const frost=[];
  let t0=0;
  return{
    frost(){for(let i=0;i<10;i++){const gl=K.glow('#dff4ff',R_(.6,1.2)*u);gl.position.set(R_(-Ww/2,Ww/2),R_(-Hw/2,Hw/2),1);scene.add(gl);frost.push({gl,l:.8});}},
    draw(dt,t,tiles,sel,Rr,Cc,s,shake){t0+=dt;
      const keep=new Set();
      for(let r=0;r<Rr;r++)for(let cc=0;cc<Cc;cc++){const tl=tiles[r*Cc+cc];if(!tl)continue;keep.add(tl);let m=live.get(tl);
        if(!m||m.userData.k!==tl.k){if(m)put(m);m=getC(tl.k);scene.add(m);live.set(tl,m);}
        const isSel=sel&&sel[0]===r&&sel[1]===cc;let sc=1,z=0;if(tl.pop>0&&tl.popping){sc=tl.pop;z=(1-tl.pop)*.8;}else if(tl.pop>0){sc=1+tl.pop*.15;}
        if(isSel){sc=1.12+Math.sin(t*10)*.05;z=.5;}
        if(sc<=.02){m.visible=false;continue;}m.visible=true;
        m.position.set(X(tl.x+s/2),Y(tl.y+s/2),z);m.scale.setScalar(u*.92*sc);
        const ph=(r*7+cc*3)*.7;m.rotation.set(Math.sin(t*1.3+ph)*.08+(isSel?-.25:0),Math.sin(t*1.1+ph)*.12+(tl.popping?(1-tl.pop)*6:0),Math.sin(t*.9+ph)*.04);}
      live.forEach((m,tl)=>{if(!keep.has(tl)){put(m);live.delete(tl);}});
      for(let i=frost.length-1;i>=0;i--){const f=frost[i];f.l-=dt;f.gl.material.opacity=Math.max(0,f.l);if(f.l<=0){scene.remove(f.gl);frost.splice(i,1);}}
      cam.position.x=shake?Math.sin(t*70)*shake*.25:0;cam.position.y=shake?Math.cos(t*63)*shake*.2:0;cam.lookAt(cam.position.x*.5,cam.position.y*.5,0);
      rd.render(scene,cam);},
    dispose(){try{rd.dispose();scene.traverse(o=>{o.geometry&&o.geometry.dispose();});}catch(e){}}};}

/* ---------- cinemática de entrada (solo la primera vez) y textos ---------- */
const play=G.games.match3;G.games.match3=cx=>{registerCine();if(!G.cine3d||!once('match3intro3d'))return play(cx);
  const hold=h('div',{class:'a3-load'},h('div',{class:'a3-spin'}),h('p',{},'Abriendo la historia…'));cx.host.append(hold);let gone=false;cx.on(()=>{gone=true;});
  G.cine3d(INTRO,()=>{hold.remove();if(!gone)play(cx);});};
G.games.match3._old=OLD;
setTimeout(registerCine,0);
(function(){const D=window.DLG;if(!D||!D.match3)return;
  D.match3.intro=['El horno abuelo tuvo hipo y derritió todas las bandejas del Osito Pastelero.','Desliza un chocolate hacia su vecino: tres iguales en fila cuajan. Cuatro enfrían la línea entera.','Hay que llenar la Gran Caja antes de que suene la campana del festival.'];
  D.match3.win=['¡La Gran Caja de Bombones está llena! El Osito ya está llorando de felicidad sobre el mostrador.'];
  D.match3.ev={line:['¡Cuatro en fila! La línea entera cuajó de un golpe, como dice la receta de la abuela.','Una fila de cuatro. El Osito aplaudió con las manos llenas de cacao.'],
    cascade:['¡Cascada! Los de arriba cayeron justo al lado de sus iguales y cuajaron solitos.','Cadena dulce. El horno abuelo dejó de tener hipo solo para mirar.'],
    few:[d=>`Quedan ${d.m} movimientos y ya se oye la campana del festival afinándose.`,d=>`${d.m} movimientos. El Osito empezó a contar en voz baja.`]};})();
})();
