/* ===== Árbol de la isla en 3D =====
   Un árbol de juguete que gira, con una guirnalda dorada y 24 focos (uno por reto superado).
   - Al abrir el calendario: el árbol entra girando y una chispa recorre la guirnalda encendiendo cada luz ganada.
   - Si hay una luz nueva: cinemática especial (estrella fugaz, acercamiento, destello, onda y vibración).
   - Se puede girar con el dedo (con inercia) y tocar un foco para ver su día y su regalo. */
(function(){
if(window.__NOTREE3D)return;
const PI=Math.PI,TAU=PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const ease={out:t=>1-Math.pow(1-t,3),inOut:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,back:t=>{const c=1.70158,c3=c+1;return 1+c3*Math.pow(t-1,3)+c*Math.pow(t-1,2);},elastic:t=>t===0||t===1?t:Math.pow(2,-10*t)*Math.sin((t*10-.75)*(2*PI/3))+1};
const COLORS=['#ff4d6d','#ffd23f','#3ee0a6','#4fb6ff','#c38bff','#ff8f3d'];
const reduce=matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
let T,R,scene,cam,tree,bulbs=[],star,starHalo,spark,curve,snow,ui={},W=0,H=0,ok=false,running=false;
let rotY=0,velY=.0,drag=null,autoSpin=.16,camT={z:5.3,y:1.18,ty:1.12},camC={z:7.5,y:1.5,ty:1.1};
const anims=[];const now=()=>performance.now();
const tween=(dur,fn,done,delay=0)=>{const a={t0:now()+delay,dur,fn,done};anims.push(a);return a;};

function canvasTex(sz,draw){const c=document.createElement('canvas');c.width=c.height=sz;draw(c.getContext('2d'),sz);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;}
const glowTex=()=>canvasTex(128,(g,s)=>{const r=g.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.18,'rgba(255,255,255,.85)');r.addColorStop(.45,'rgba(255,255,255,.25)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,s,s);});
const ringTex=()=>canvasTex(128,(g,s)=>{g.strokeStyle='rgba(255,255,255,1)';g.lineWidth=7;g.shadowColor='#fff';g.shadowBlur=12;g.beginPath();g.arc(s/2,s/2,s/2-12,0,TAU);g.stroke();});
const needleTex=()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,256,256);
  for(let i=0;i<2600;i++){const x=Math.random()*256,y=Math.random()*256,a=PI/2+(Math.random()-.5)*.8,l=4+Math.random()*7,v=90+Math.random()*90|0;g.strokeStyle=`rgb(${v},${v},${v})`;g.lineWidth=1+Math.random();g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(5,2);return t;};

/* radio del árbol a cierta altura */
const Y0=.42,Y1=2.28;const Rad=y=>Math.max(.04,1.02*Math.pow(1-(y-Y0)/(Y1-Y0),1.02));

function build(){
  scene=new T.Scene();
  cam=new T.PerspectiveCamera(30,1,.1,60);
  scene.add(new T.HemisphereLight(0xeaf2ff,0x6a5c9a,1.05));
  const key=new T.DirectionalLight(0xfff2e0,2.2);key.position.set(2.5,4.5,3.5);key.castShadow=true;key.shadow.mapSize.set(G.Q.map(),G.Q.map());Object.assign(key.shadow.camera,{left:-2,right:2,top:3,bottom:-1,near:.5,far:14});key.shadow.radius=6;key.shadow.bias=-.0005;scene.add(key);
  const rim=new T.DirectionalLight(0xb9a6ff,1.4);rim.position.set(-3,2,-3);scene.add(rim);
  const warm=new T.PointLight(0xffc870,0,3,2);warm.position.set(0,1.2,1.6);scene.add(warm);ui.warm=warm;
  // suelo nevado
  const snowTex=canvasTex(256,(g,s)=>{const r=g.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);r.addColorStop(0,'#ffffff');r.addColorStop(.6,'#f2f4ff');r.addColorStop(1,'rgba(242,244,255,0)');g.fillStyle=r;g.fillRect(0,0,s,s);});
  const ground=new T.Mesh(new T.CircleGeometry(1.9,64),new T.MeshStandardMaterial({map:snowTex,transparent:true,roughness:1}));ground.rotation.x=-PI/2;ground.receiveShadow=true;scene.add(ground);
  const shadowCatcher=new T.Mesh(new T.CircleGeometry(1.6,64),new T.ShadowMaterial({opacity:.22}));shadowCatcher.rotation.x=-PI/2;shadowCatcher.position.y=.002;shadowCatcher.receiveShadow=true;scene.add(shadowCatcher);
  tree=new T.Group();scene.add(tree);
  // tronco y maceta
  const bark=new T.MeshStandardMaterial({color:0x8a5a3c,roughness:.8});
  const trunk=new T.Mesh(new T.CylinderGeometry(.11,.14,.5,16),bark);trunk.position.y=.27;trunk.castShadow=true;tree.add(trunk);
  // follaje en pisos con borde ondulado
  const needles=needleTex();
  const leaf=new T.MeshPhysicalMaterial({color:0x2fae6a,roughness:.55,clearcoat:.35,clearcoatRoughness:.4,sheen:.4,sheenColor:new T.Color(0xbfffd8),bumpMap:needles,bumpScale:1.4,vertexColors:true});
  const tiers=5;for(let k=0;k<tiers;k++){const yb=Y0+k*(Y1-Y0-.35)/tiers,h=.62-k*.04,r=Rad(yb)+.1;
    const g=new T.ConeGeometry(r,h,64,6,true);const p=g.attributes.position,col=[];
    for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),f=(y+h/2)/h;const sc=1+(1-f)*.08*Math.sin(a*9+k);p.setX(i,x*sc);p.setZ(i,z*sc);p.setY(i,y-(1-f)*.05*(1+Math.sin(a*9+k))*.6);
      const c=new T.Color(0x23935a).lerp(new T.Color(0x6fe0a0),f*.55+.1);if(f>.92)c.lerp(new T.Color(0xffffff),.55);col.push(c.r,c.g,c.b);}
    g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
    const m=new T.Mesh(g,leaf);m.position.y=yb+h/2;m.castShadow=true;m.receiveShadow=true;tree.add(m);
    // nieve sobre cada piso
  }
  // adornos brillantes
  const baubleCols=[0xe63950,0xffffff,0xe63950,0x4fb6ff,0xffd23f];
  for(let i=0;i<14;i++){const y=Y0+.2+Math.random()*(Y1-Y0-.6),a=Math.random()*TAU,r=Rad(y)+.06;const b=new T.Mesh(new T.SphereGeometry(.05,20,14),new T.MeshPhysicalMaterial({color:baubleCols[i%5],metalness:.55,roughness:.15,clearcoat:1}));b.position.set(Math.cos(a)*r,y,Math.sin(a)*r);b.castShadow=true;tree.add(b);}
  // regalos al pie del árbol
  const gift=(x,z,s,c1,c2,ry)=>{const g=new T.Group();const box=new T.Mesh(new T.BoxGeometry(s,s*.8,s),new T.MeshPhysicalMaterial({color:c1,roughness:.4,clearcoat:.5}));box.position.y=s*.4;box.castShadow=true;g.add(box);
    const rb=new T.MeshStandardMaterial({color:c2,roughness:.4,metalness:.2});const r1=new T.Mesh(new T.BoxGeometry(s*1.02,s*.82,s*.16),rb);r1.position.y=s*.4;g.add(r1);const r2=new T.Mesh(new T.BoxGeometry(s*.16,s*.82,s*1.02),rb);r2.position.y=s*.4;g.add(r2);
    for(const sd of[-1,1]){const bow=new T.Mesh(new T.TorusGeometry(s*.14,s*.05,8,16),rb);bow.position.set(sd*s*.12,s*.86,0);bow.rotation.y=PI/2;bow.rotation.x=sd*.5;g.add(bow);}
    g.position.set(x,0,z);g.rotation.y=ry;tree.add(g);};
  gift(.55,.35,.28,0xe63950,0xffd23f,.4);gift(-.5,.4,.22,0x4fb6ff,0xffffff,-.3);gift(.12,.62,.18,0xc38bff,0xff8fbf,.9);gift(-.25,-.55,.24,0x3ee0a6,0xe63950,.2);
  // guirnalda en espiral
  const pts=[];const turns=3.3;for(let i=0;i<=240;i++){const t=i/240,y=Y0+.12+t*(Y1-Y0-.42),a=t*TAU*turns;const r=Rad(y)+.075;pts.push(new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r));}
  curve=new T.CatmullRomCurve3(pts);
  const wire=new T.Mesh(new T.TubeGeometry(curve,400,.012,6,false),new T.MeshStandardMaterial({color:0xd4a52a,metalness:.7,roughness:.3}));tree.add(wire);
  // 24 focos
  const gt=glowTex(),rt=ringTex();
  for(let i=0;i<24;i++){const t=(i+.6)/24.4,p=curve.getPointAt(t),col=new T.Color(COLORS[i%COLORS.length]);
    const g=new T.Group();g.position.copy(p);const out=new T.Vector3(p.x,0,p.z).normalize();g.position.addScaledVector(out,.02);g.position.y-=.035;
    const mat=new T.MeshPhysicalMaterial({color:col.clone().lerp(new T.Color(0x4a4560),.7).multiplyScalar(.55),emissive:col,emissiveIntensity:0,roughness:.12,clearcoat:1,transmission:.15,thickness:.2});
    const bulb=new T.Mesh(new T.SphereGeometry(.055,20,16),mat);bulb.scale.set(1,1.3,1);bulb.position.y=-.03;g.add(bulb);
    const capm=new T.Mesh(new T.CylinderGeometry(.025,.028,.035,10),new T.MeshStandardMaterial({color:0xc9a23a,metalness:.8,roughness:.3}));capm.position.y=.03;g.add(capm);
    const glow=new T.Sprite(new T.SpriteMaterial({map:gt,color:col,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));glow.scale.setScalar(.0001);glow.position.y=-.03;g.add(glow);
    const ring=new T.Sprite(new T.SpriteMaterial({map:rt,color:col,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));ring.position.y=-.03;g.add(ring);
    tree.add(g);bulbs.push({g,bulb,mat,glow,ring,col,off:mat.color.clone(),t,on:false,lv:0,day:i+1,tw:Math.random()*TAU});}
  // estrella
  const sh=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,r=i%2?.075:.18;i?sh.lineTo(Math.cos(a)*r,-Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,-Math.sin(a)*r);}sh.closePath();
  star=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:true,bevelThickness:.02,bevelSize:.015,bevelSegments:3}),new T.MeshPhysicalMaterial({color:0xffcf33,metalness:.6,roughness:.2,emissive:0xffb400,emissiveIntensity:.25,clearcoat:1}));
  star.geometry.center();star.position.y=Y1+.02;star.castShadow=true;tree.add(star);
  starHalo=new T.Sprite(new T.SpriteMaterial({map:gt,color:0xffd86b,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.35}));starHalo.position.copy(star.position);starHalo.scale.setScalar(.7);tree.add(starHalo);
  // chispa viajera y estrella fugaz
  spark=new T.Sprite(new T.SpriteMaterial({map:gt,color:0xfff2b0,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));spark.scale.setScalar(.22);tree.add(spark);
  ui.trail=[];for(let i=0;i<14;i++){const s=new T.Sprite(new T.SpriteMaterial({map:gt,color:0xfff2b0,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));scene.add(s);ui.trail.push(s);}
  ui.comet=new T.Sprite(new T.SpriteMaterial({map:gt,color:0xffffff,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));ui.comet.scale.setScalar(.35);scene.add(ui.comet);
  // nieve
  const N=160,pos=new Float32Array(N*3),spd=new Float32Array(N);for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*4;pos[i*3+1]=Math.random()*3.2;pos[i*3+2]=(Math.random()-.5)*3;spd[i]=.15+Math.random()*.3;}
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(pos,3));
  snow=new T.Points(sg,new T.PointsMaterial({map:gt,size:.06,transparent:true,depthWrite:false,opacity:.9,color:0xffffff}));snow.userData.spd=spd;scene.add(snow);
  // chispitas para explosiones
  ui.bits=[];for(let i=0;i<40;i++){const s=new T.Sprite(new T.SpriteMaterial({map:gt,color:0xffffff,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));s.scale.setScalar(.06);scene.add(s);ui.bits.push({s,v:new T.Vector3(),life:0});}
}

/* ---------- efectos ---------- */
function burst(worldPos,col,n=16,power=1){let k=0;for(const b of ui.bits){if(b.life>0)continue;b.s.position.copy(worldPos);b.v.set((Math.random()-.5),(Math.random()-.2),(Math.random()-.5)).normalize().multiplyScalar((.6+Math.random()*.9)*power);b.life=1;b.s.material.color.set(col);b.s.material.opacity=1;if(++k>=n)break;}}
function setBulb(b,v){b.lv=v;}
function ignite(b,big){b.on=true;const wp=new T.Vector3();b.g.getWorldPosition(wp);
  tween(big?900:420,k=>{const e=big?ease.elastic(k):ease.back(k);b.lv=k<.25?lerp(0,big?5:3.2,k/.25):lerp(big?5:3.2,1,ease.out((k-.25)/.75));b.g.scale.setScalar(lerp(1,big?1.6:1.25,Math.sin(Math.min(1,k*1.4)*PI))) ;},()=>{b.g.scale.setScalar(1);b.lv=1;});
  b.ring.material.opacity=1;tween(big?1100:600,k=>{b.ring.scale.setScalar(lerp(.05,big?1.6:.7,ease.out(k)));b.ring.material.opacity=1-k;});
  burst(wp,b.col,big?24:8,big?1.4:.7);
  const notes=[523,587,659,784,880,1047,1175,1319];try{G.tone&&G.tone(notes[(b.day-1)%8]*(big?1:1),big?.35:.12,'triangle',big?.12:.05);if(big)setTimeout(()=>G.tone(notes[((b.day+2)%8)]*2,.4,'sine',.06),120);}catch(e){}
}
function lightCount(n){ui.count&&(ui.count.textContent=n);ui.countWrap&&(ui.countWrap.classList.remove('tick'),void ui.countWrap.offsetWidth,ui.countWrap.classList.add('tick'));}

/* chispa que recorre la guirnalda encendiendo las luces ganadas */
function ceremony(lit,fresh,done){const order=lit.slice().sort((a,b)=>a-b);if(!order.length){done&&done();return;}
  const last=bulbs[order[order.length-1]-1].t,dur=reduce?10:Math.min(4200,900+order.length*150);let idx=0,shown=0;
  spark.material.opacity=1;
  tween(dur,k=>{const t=ease.inOut(k)*last;spark.position.copy(curve.getPointAt(Math.min(1,t)));spark.scale.setScalar(.16+Math.sin(now()/60)*.03);
    while(idx<order.length&&bulbs[order[idx]-1].t<=t+1e-4){const b=bulbs[order[idx]-1];if(!fresh.includes(b.day)){ignite(b,false);lightCount(++shown);}idx++;}},
    ()=>{spark.material.opacity=0;order.forEach(d=>{const b=bulbs[d-1];if(!b.on&&!fresh.includes(d))ignite(b,false);});ui.shown=shown;done&&done(shown);});}

/* cinemática de luz nueva */
function newLight(day,done){const b=bulbs[day-1];const wp=new T.Vector3();
  // gira el árbol para que el foco quede de frente
  const p=b.g.position,ang=Math.atan2(p.x,p.z);let target=-ang;while(target-rotY>PI)target-=TAU;while(target-rotY<-PI)target+=TAU;
  const r0=rotY;autoSpin=0;velY=0;
  ui.banner&&ui.banner.classList.remove('show');
  tween(reduce?10:1100,k=>{rotY=lerp(r0,target,ease.inOut(k));camT.z=lerp(5.3,3.4,ease.inOut(k));camT.y=camT.ty=lerp(1.15,p.y+.05,ease.inOut(k));},()=>{
    b.g.getWorldPosition(wp);
    const from=new T.Vector3(-2.2,3.6,1.5);const c=ui.comet;c.material.opacity=1;
    tween(reduce?10:850,k=>{const e=ease.inOut(k);c.position.lerpVectors(from,wp,e);c.position.y+=Math.sin(e*PI)*.6;c.scale.setScalar(.35-.15*e);
      ui.trail.forEach((s,i)=>{const kk=Math.max(0,e-i*.025);s.position.lerpVectors(from,wp,kk);s.position.y+=Math.sin(kk*PI)*.6;s.material.opacity=(1-i/ui.trail.length)*.7*(k<1?1:0);s.scale.setScalar(.2*(1-i/ui.trail.length));});
      try{if(k>.1&&!c._w){c._w=1;G.tone&&G.tone(1568,.5,'sine',.04);}}catch(e){}},
    ()=>{c.material.opacity=0;c._w=0;ui.trail.forEach(s=>s.material.opacity=0);ignite(b,true);lightCount((ui.shown=(ui.shown||0)+1));
      try{navigator.vibrate&&navigator.vibrate([18,40,28]);}catch(e){}
      ui.flash&&(ui.flash.classList.remove('go'),void ui.flash.offsetWidth,ui.flash.classList.add('go'));
      star.userData.pulse=now();
      if(ui.banner){const def=(window.ADV&&ADV.days||[]).find(x=>x.d===day);ui.bannerT.textContent=`¡Luz ${day} encendida!`;ui.bannerS.textContent=def?(def.secret?'Regalo sorpresa':def.prize):'';ui.banner.classList.add('show');setTimeout(()=>ui.banner.classList.remove('show'),3200);}
      tween(reduce?10:1400,k=>{camT.z=lerp(3.4,5.3,ease.inOut(k));camT.y=lerp(p.y+.05,1.18,ease.inOut(k));camT.ty=lerp(p.y+.05,1.12,ease.inOut(k));},()=>{autoSpin=.16;done&&done();},900);});});}

/* ---------- interacción ---------- */
function pickBulb(cx,cy){const r=R.domElement.getBoundingClientRect();const v=new T.Vector2(((cx-r.left)/r.width)*2-1,-((cy-r.top)/r.height)*2+1);const rc=new T.Raycaster();rc.setFromCamera(v,cam);
  let best=null,bd=1e9;bulbs.forEach(b=>{const wp=new T.Vector3();b.g.getWorldPosition(wp);const sp=wp.clone().project(cam);const d=Math.hypot(sp.x-v.x,(sp.y-v.y)*r.height/r.width);
    const toCam=cam.position.clone().sub(wp).normalize(),out=new T.Vector3(wp.x,0,wp.z).normalize();if(toCam.dot(out)<-.1)return;if(d<bd){bd=d;best=b;}});return bd<.09?best:null;}
function tip(b,cx,cy){const el=ui.tip;const def=(window.ADV&&ADV.days||[]).find(x=>x.d===b.day);
  el.querySelector('b').textContent=`Día ${b.day}`;el.querySelector('small').textContent=b.on?(def?(def.secret?'Regalo sorpresa':def.prize):'¡Encendida!'):'Se enciende al superar este reto';
  const r=ui.box.getBoundingClientRect();el.style.left=clamp(cx-r.left,70,r.width-70)+'px';el.style.top=(cy-r.top-14)+'px';el.classList.remove('show');void el.offsetWidth;el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),2200);
  if(b.on){b.ring.material.opacity=.9;tween(500,k=>{b.ring.scale.setScalar(lerp(.05,.6,ease.out(k)));b.ring.material.opacity=.9*(1-k);});try{G.tone&&G.tone(880+b.day*20,.08,'sine',.04);}catch(e){}}}
function bindInput(el){let last=null,moved=0;
  el.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,t:now()};last=e.clientX;moved=0;velY=0;autoSpin=0;try{el.setPointerCapture(e.pointerId);}catch(x){}});
  el.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-last;last=e.clientX;moved+=Math.abs(dx);rotY+=dx*.011;velY=dx*.011/Math.max(1,16)*60;});
  const up=e=>{if(!drag)return;if(moved<6){const b=pickBulb(e.clientX,e.clientY);if(b)tip(b,e.clientX,e.clientY);}drag=null;setTimeout(()=>{if(!drag)autoSpin=.16;},2500);};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.style.touchAction='pan-y';}

/* ---------- bucle ---------- */
let lastT=now();
let skip=0;function frame(){requestAnimationFrame(frame);if(!drag&&!anims.length&&(skip=(skip+1)%2))return;const t=now(),dt=Math.min(.05,(t-lastT)/1000);lastT=t;
  const home=document.getElementById('home');if(!ok||!home||home.hidden||document.hidden)return;const r=ui.box.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  resize();
  for(let i=anims.length-1;i>=0;i--){const a=anims[i];if(t<a.t0)continue;const k=clamp((t-a.t0)/a.dur,0,1);a.fn(k);if(k>=1){anims.splice(i,1);a.done&&a.done();}}
  if(!drag){rotY+=velY*dt;velY*=Math.pow(.04,dt);rotY+=autoSpin*dt*(1-Math.min(1,Math.abs(velY)));}
  tree.rotation.y=rotY;
  // cámara suave
  camC.z=lerp(camC.z,camT.z,1-Math.pow(.02,dt));camC.y=lerp(camC.y,camT.y,1-Math.pow(.02,dt));camC.ty=lerp(camC.ty,camT.ty,1-Math.pow(.02,dt));
  const bob=Math.sin(t/2400)*.04;cam.position.set(Math.sin(t/5200)*.15,camC.y+bob,camC.z);cam.lookAt(0,camC.ty,0);
  // focos: brillo y titileo
  let litN=0;bulbs.forEach(b=>{const tw=b.on?(1+Math.sin(t/430+b.tw)*.12+Math.sin(t/171+b.tw*3)*.06):0;const v=b.lv*tw;if(b.on)litN++;
    b.mat.emissiveIntensity=v*3.4;b.mat.color.copy(b.on?b.col:b.off);b.glow.material.opacity=Math.min(1,v*.95);b.glow.scale.setScalar(.08+Math.min(1.8,v)*.55);});
  ui.warm.intensity=litN/24*1.1;
  // estrella
  const all=litN>=24,pk=star.userData.pulse?clamp(1-(t-star.userData.pulse)/900,0,1):0;
  star.rotation.y=t/1400;star.material.emissiveIntensity=.25+litN/24*1.4+pk*2+(all?Math.sin(t/300)*.4+.4:0);
  starHalo.scale.setScalar(.55+litN/24*.9+pk*1.2+(all?Math.sin(t/300)*.15:0));starHalo.material.opacity=.25+litN/24*.5+pk*.4;
  if(all)bulbs.forEach((b,i)=>{b.glow.material.color.setHSL(((t/4000)+i/24)%1,.9,.62);});
  // nieve
  const p=snow.geometry.attributes.position,sp=snow.userData.spd;for(let i=0;i<sp.length;i++){let y=p.getY(i)-sp[i]*dt;let x=p.getX(i)+Math.sin(t/900+i)*dt*.08;if(y<0){y=3.2;x=(Math.random()-.5)*4;}p.setY(i,y);p.setX(i,x);}p.needsUpdate=true;
  ui.bits.forEach(b=>{if(b.life<=0)return;b.life-=dt*1.3;b.v.y-=dt*1.4;b.s.position.addScaledVector(b.v,dt);b.s.material.opacity=Math.max(0,b.life);b.s.scale.setScalar(.03+b.life*.06);});
  R.render(scene,cam);}
function resize(){const r=ui.box.getBoundingClientRect(),w=Math.round(r.width),h=Math.round(ui.cv.getBoundingClientRect().height);if(w===W&&h===H)return;W=w;H=h;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();}

/* ---------- montaje en la pantalla de inicio ---------- */
function mount(){const host=document.getElementById('tree');if(!host)return;host.className='tree t3d';host.innerHTML='';
  const box=document.createElement('div');box.className='t3-box';
  const cv=R.domElement;cv.className='t3-cv';
  box.innerHTML=`<div class="t3-head"><div><span class="t3-eyebrow">Árbol de la isla</span><div class="t3-count"><b>0</b><span>/24</span></div><small>luces encendidas</small></div><div class="t3-hint">Desliza para girar · toca un foco</div></div>
    <div class="t3-flash"></div><div class="t3-banner"><i></i><div><b></b><small></small></div></div><div class="t3-tip"><b></b><small></small></div>`;
  box.prepend(cv);host.append(box);
  ui.box=box;ui.cv=cv;ui.count=box.querySelector('.t3-count b');ui.countWrap=box.querySelector('.t3-count');ui.flash=box.querySelector('.t3-flash');ui.banner=box.querySelector('.t3-banner');ui.bannerT=ui.banner.querySelector('b');ui.bannerS=ui.banner.querySelector('small');ui.tip=box.querySelector('.t3-tip');
  bindInput(cv);W=H=0;}
const SEEN='adv26tree';
function litDays(){try{const st=G.ctl&&G.ctl.state;return Object.keys((st&&st.done)||{}).map(Number).filter(d=>d>=1&&d<=24);}catch(e){return [];}}
let played=false,busy=false;
function play(){if(busy)return;const lit=litDays();let seen=[];try{seen=JSON.parse(localStorage.getItem(SEEN)||'[]');}catch(e){}
  const fresh=lit.filter(d=>!seen.includes(d));
  // si nunca se vio el árbol, todas cuentan como ya vistas (sin cinemática masiva)
  const fr=(localStorage.getItem(SEEN)==null)?[]:fresh.slice(-3);
  busy=true;bulbs.forEach(b=>{b.on=false;b.lv=0;});lightCount(0);
  // entrada: el árbol aparece girando con rebote
  const r0=rotY;tree.scale.setScalar(.01);
  tween(reduce?10:1300,k=>{tree.scale.setScalar(Math.max(.01,ease.back(k)));rotY=r0+(1-ease.out(k))*-TAU*.9;camT.z=lerp(7.5,5.3,ease.out(k));},null);
  setTimeout(()=>ceremony(lit,fr,()=>{const next=i=>{if(i>=fr.length){busy=false;try{localStorage.setItem(SEEN,JSON.stringify(lit));}catch(e){}return;}newLight(fr[i],()=>next(i+1));};setTimeout(()=>next(0),fr.length?350:0);}),reduce?0:700);}
function update(){if(!ok)return;const lit=litDays();if(!played){played=true;play();return;}
  if(busy)return;let seen=[];try{seen=JSON.parse(localStorage.getItem(SEEN)||'[]');}catch(e){}
  const fresh=lit.filter(d=>!seen.includes(d));const gone=bulbs.filter(b=>b.on&&!lit.includes(b.day));gone.forEach(b=>{b.on=false;b.lv=0;});
  if(gone.length){lightCount(bulbs.filter(b=>b.on).length);try{localStorage.setItem(SEEN,JSON.stringify(lit));}catch(e){}}
  if(fresh.length){busy=true;const next=i=>{if(i>=fresh.length){busy=false;try{localStorage.setItem(SEEN,JSON.stringify(lit));}catch(e){}return;}newLight(fresh[i],()=>next(i+1));};setTimeout(()=>next(0),600);}}
G.tree3d={get ok(){return ok},update,replay:()=>{played=false;update();}};
(async()=>{try{T=await import('./three.module.min.js');
  R=new T.WebGLRenderer({antialias:G.Q.aa(),alpha:true,powerPreference:'default'});R.setPixelRatio(G.Q.pr());R.setClearColor(0,0);
  R.shadowMap.enabled=G.Q.shadow();R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.1;R.outputColorSpace=T.SRGBColorSpace;
  if(!R.getContext())throw 0;build();mount();ok=true;requestAnimationFrame(frame);
  const tryStart=()=>{const home=document.getElementById('home');if(home&&!home.hidden&&G.ctl)update();else setTimeout(tryStart,300);};tryStart();
}catch(e){console.warn('Árbol 3D no disponible',e);}})();
})();
