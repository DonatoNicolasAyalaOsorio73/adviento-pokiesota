/* ===== DonaRta en 3D =====
   Un solo renderizador WebGL dibuja al ratón con texturas de pelo, tela y tejido, luces y sombras suaves.
   Cada .buddy de la página recibe su propio lienzo; se copia el cuadro según su ánimo (data-mood) y su gesto (data-act).
   Si el teléfono no tiene WebGL, se queda el dibujo 2D. */
(function(){
if(window.__NO3DBUDDY)return;
const PI=Math.PI,lerp=(a,b,k)=>a+(b-a)*k,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let T,R,scene,cam,rig,W=360,H=411,ok=false;

/* ---------- texturas pintadas a mano en canvas ---------- */
function cnv(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return c;}
function tex(c,rep=[1,1],srgb=true){const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1]);t.anisotropy=4;return t;}
function rnd(seed){let s=seed>>>0;return()=>((s=(s*1664525+1013904223)>>>0)/4294967296);}
function furCanvas(base,dark,light,seed=1,n=9000,len=7){const r=rnd(seed);return cnv(512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
  for(let i=0;i<n;i++){const x=r()*w,y=r()*h,a=PI/2+(r()-.5)*.9,l=len*(.5+r());g.strokeStyle=r()<.5?dark:light;g.globalAlpha=.12+r()*.22;g.lineWidth=.8+r()*1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();}
  g.globalAlpha=1;});}
function bumpFrom(c){return cnv(c.width,c.height,(g,w,h)=>{g.filter='grayscale(1) contrast(1.6)';g.drawImage(c,0,0);g.filter='none';});}
function fabric(base,stripe,seed){const r=rnd(seed);return cnv(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
  for(let y=0;y<h;y+=3){g.fillStyle=`rgba(0,0,0,${.05+r()*.06})`;g.fillRect(0,y,w,1);}for(let x=0;x<w;x+=3){g.fillStyle=`rgba(255,255,255,${.03+r()*.05})`;g.fillRect(x,0,1,h);}
  if(stripe){g.fillStyle=stripe;g.fillRect(w*.47,0,w*.06,h);g.fillRect(w*.97,0,w*.03,h);g.fillRect(0,0,w*.03,h);}});}
function knit(){return cnv(256,256,(g,w,h)=>{g.fillStyle='#d92f47';g.fillRect(0,0,w,h);
  for(let row=0;row<16;row++){const white=row%6===2||row%6===3;for(let col=0;col<16;col++){const x=col*16,y=row*16;g.fillStyle=white?'#f6f1f4':'#e23a52';
    g.beginPath();g.ellipse(x+5,y+8,4.2,7.5,-.5,0,2*PI);g.fill();g.beginPath();g.ellipse(x+11,y+8,4.2,7.5,.5,0,2*PI);g.fill();g.strokeStyle='rgba(60,0,15,.35)';g.lineWidth=1;g.stroke();}}});}
function felt(base,seed){const r=rnd(seed);return cnv(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){g.fillStyle=`rgba(${r()<.5?'0,0,0':'255,255,255'},${r()*.07})`;g.fillRect(r()*w,r()*h,1+r()*2,1+r()*2);}});}
function teethCanvas(){return cnv(128,48,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.strokeStyle='#5b5470';g.lineWidth=4;for(let x=21;x<w;x+=21){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();}g.beginPath();g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke();});}

/* ---------- construcción ---------- */
function build(){
  scene=new T.Scene();
  cam=new T.PerspectiveCamera(26,W/H,.1,50);cam.position.set(0,1.55,6.4);cam.lookAt(0,1.24,0);
  scene.add(new T.HemisphereLight(0xfdf7ff,0x8f86b8,1.15));
  const key=new T.DirectionalLight(0xfff3e6,2.6);key.position.set(2.2,4.2,3.6);key.castShadow=true;key.shadow.mapSize.set(512,512);
  Object.assign(key.shadow.camera,{left:-1.6,right:1.6,top:3,bottom:-.4,near:.5,far:12});key.shadow.bias=-.0006;key.shadow.normalBias=.02;key.shadow.radius=5;scene.add(key);
  const rim=new T.DirectionalLight(0xc8b6ff,1.6);rim.position.set(-3,2.5,-3);scene.add(rim);
  const fill=new T.DirectionalLight(0xffd6e6,.55);fill.position.set(-3,1,3);scene.add(fill);
  const ground=new T.Mesh(new T.CircleGeometry(1.6,48),new T.ShadowMaterial({opacity:.28}));ground.rotation.x=-PI/2;ground.receiveShadow=true;scene.add(ground);

  const furC=furCanvas('#ecebf4','#a9a2c6','#ffffff',7),furB=bumpFrom(furC);
  const fur=new T.MeshPhysicalMaterial({map:tex(furC,[3,3]),bumpMap:tex(furB,[3,3],false),bumpScale:.9,roughness:.42,clearcoat:.55,clearcoatRoughness:.3,sheen:.6,sheenColor:new T.Color(0xffffff),sheenRoughness:.4});
  const muzC=furCanvas('#fbfaff','#d8d3ea','#ffffff',11,6000,5);
  const muzzle=new T.MeshPhysicalMaterial({map:tex(muzC,[2,2]),bumpMap:tex(bumpFrom(muzC),[2,2],false),bumpScale:1.4,roughness:.85,sheen:1,sheenColor:new T.Color(0xffffff)});
  const pink=new T.MeshStandardMaterial({color:0xff9fbe,roughness:.55});
  const skin=new T.MeshPhysicalMaterial({color:0xf6b5c9,roughness:.45,clearcoat:.3});
  const noseM=new T.MeshPhysicalMaterial({color:0xff4f85,roughness:.15,clearcoat:1,clearcoatRoughness:.1});
  const eyeW=new T.MeshPhysicalMaterial({color:0xffffff,roughness:.12,clearcoat:1});
  const pupilM=new T.MeshPhysicalMaterial({color:0x17122a,roughness:.08,clearcoat:1});
  const glint=new T.MeshBasicMaterial({color:0xffffff});
  const dark=new T.MeshStandardMaterial({color:0x2b2540,roughness:.6});
  const mouthIn=new T.MeshStandardMaterial({color:0x7a1636,roughness:.7});
  const tongue=new T.MeshStandardMaterial({color:0xff7aa0,roughness:.5});
  const toothM=new T.MeshPhysicalMaterial({color:0xffffff,roughness:.2,clearcoat:.6});
  const shorts=new T.MeshStandardMaterial({map:tex(fabric('#e3344c','#ffffff',3),[2,1]),roughness:.75});
  const band=new T.MeshStandardMaterial({map:tex(fabric('#f7f3f6',null,4),[6,1]),roughness:.8});
  const scarfM=new T.MeshStandardMaterial({map:tex(knit(),[3,1]),roughness:.9});
  const scarfTail=new T.MeshStandardMaterial({map:tex(knit(),[1,1.5]),roughness:.9});
  const hatM=new T.MeshStandardMaterial({map:tex(felt('#d8263f',5),[2,2]),roughness:.9});
  const fluffC=furCanvas('#ffffff','#d9d4e8','#ffffff',21,7000,6);
  const fluff=new T.MeshPhysicalMaterial({map:tex(fluffC,[3,2]),bumpMap:tex(bumpFrom(fluffC),[3,2],false),bumpScale:3,roughness:1,sheen:1,sheenColor:new T.Color(0xffffff)});
  const teeth=new T.MeshPhysicalMaterial({map:tex(teethCanvas()),roughness:.25,clearcoat:.5});
  const blush=new T.MeshBasicMaterial({color:0xff8fb3,transparent:true,opacity:.45,depthWrite:false});
  const tear=new T.MeshPhysicalMaterial({color:0x9fdcff,roughness:.05,transmission:.4,transparent:true,opacity:.85,clearcoat:1});
  const steam=new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.8,roughness:1});
  const spark=new T.MeshBasicMaterial({color:0xffd23a});

  const S=(r,m,ws=24,hs=18)=>{const o=new T.Mesh(new T.SphereGeometry(r,ws,hs),m);o.castShadow=true;return o;};
  const C=(r,l,m)=>{const o=new T.Mesh(new T.CapsuleGeometry(r,l,8,16),m);o.castShadow=true;return o;};
  const G0=()=>new T.Group();
  const at=(o,x,y,z,sx,sy,sz)=>{o.position.set(x,y,z);if(sx!=null)o.scale.set(sx,sy??sx,sz??sx);return o;};
  const root=G0();scene.add(root);const body=G0();root.add(body);

  /* ===== Cuerpo esculpido: una sola figura moldeada (superficie implícita + piel con huesos) ===== */
  const V=(x,y,z)=>[x,y,z];
  // huesos en posición de reposo (mundo)
  const BP={root:V(0,0,0),hips:V(0,.62,0),spine:V(0,.9,0),chest:V(0,1.15,0),neck:V(0,1.38,0),head:V(0,1.6,0),
    earL:V(-.3,2.02,-.04),earR:V(.3,2.02,-.04),shL:V(-.5,1.22,0),elL:V(-.623,.882,0),haL:V(-.725,.6,0),shR:V(.5,1.22,0),elR:V(.623,.882,0),haR:V(.725,.6,0),
    thL:V(-.17,.56,0),knL:V(-.18,.31,.02),ftL:V(-.18,.1,.02),thR:V(.17,.56,0),knR:V(.18,.31,.02),ftR:V(.18,.1,.02)};
  const PAR={hips:'root',spine:'hips',chest:'spine',neck:'chest',head:'neck',earL:'head',earR:'head',shL:'chest',elL:'shL',haL:'elL',shR:'chest',elR:'shR',haR:'elR',thL:'hips',knL:'thL',ftL:'knL',thR:'hips',knR:'thR',ftR:'knR'};
  const REST={shL:-.35,shR:.35};
  const NAMES=Object.keys(BP);const bone={},bi={};
  NAMES.forEach((n,i)=>{const b=new T.Bone();b.name=n;bone[n]=b;bi[n]=i;});
  // posiciones locales (deshaciendo el giro de reposo del hombro)
  const wq={};NAMES.forEach(n=>{wq[n]=(REST[n]||0)+(PAR[n]?wq[PAR[n]]:0);});
  NAMES.forEach(n=>{const b=bone[n],p=BP[n];if(!PAR[n]){b.position.set(p[0],p[1],p[2]);return;}const q=BP[PAR[n]],a=-wq[PAR[n]];let dx=p[0]-q[0],dy=p[1]-q[1];
    b.position.set(dx*Math.cos(a)-dy*Math.sin(a),dx*Math.sin(a)+dy*Math.cos(a),p[2]-q[2]);b.rotation.z=REST[n]||0;bone[PAR[n]].add(b);});
  body.add(bone.root);
  // primitivas: [tipo, datos..., mezcla k, hueso, región]
  const P=[];const E=(c,r,k,b,reg)=>P.push({t:0,c,r,k,b,reg});const K=(a,bb,r1,r2,k,b,reg)=>P.push({t:1,a,b2:bb,r1,r2,k,b,reg});
  E(V(0,.64,0),V(.36,.27,.3),.0,'hips','pants');
  E(V(0,.92,.0),V(.4,.36,.32),.16,'spine','torso');
  E(V(0,1.16,0),V(.52,.28,.34),.14,'chest','torso');
  for(const s of[-1,1]){E(V(s*.16,1.13,.2),V(.18,.12,.13),.05,'chest','torso');
    for(let r=0;r<3;r++)E(V(s*.075,1.0-r*.095,.27-r*.012),V(.075,.05,.05),.035,'spine','torso');}
  E(V(0,1.34,-.02),V(.25,.14,.22),.12,'neck','torso');
  // cabeza estilo juguete: grande y redonda, hocico moldeado
  E(V(0,1.78,0),V(.47,.43,.42),.1,'head','head');
  E(V(0,1.63,.3),V(.23,.17,.2),.12,'head','snout');
  for(const s of[-1,1])E(V(s*.25,1.62,.18),V(.15,.12,.12),.1,'head','head');
  for(const s of[-1,1]){const n=s<0?'L':'R';
    E(V(s*.36,2.1,-.04),V(.22,.22,.06),.06,'ear'+n,'ear');
    // brazo (en reposo inclinado): deltoide, brazo, bíceps, antebrazo y puño
    const sh=BP['sh'+n],el=BP['el'+n],ha=BP['ha'+n],dir=[(ha[0]-el[0])/.3,(ha[1]-el[1])/.3,0];
    E(V(sh[0],sh[1],0),V(.17,.16,.16),.08,'sh'+n,'arm');
    K(sh,el,.12,.105,.06,'sh'+n,'arm');
    E(V(sh[0]+(el[0]-sh[0])*.5,sh[1]+(el[1]-sh[1])*.5,.05),V(.12,.15,.12),.05,'sh'+n,'arm');
    K(el,ha,.1,.09,.07,'el'+n,'arm');
    E(V(ha[0]+dir[0]*.07,ha[1]+dir[1]*.07,.01),V(.12,.12,.115),.06,'ha'+n,'hand');
    // piernas cortas y gorditas
    K(BP['th'+n],BP['kn'+n],.14,.12,.08,'th'+n,'pants');
    K(BP['kn'+n],BP['ft'+n],.12,.1,.06,'kn'+n,'leg');
    E(V(s*.19,.065,.1),V(.135,.075,.2),.06,'ft'+n,'foot');}
  // función distancia
  const sdE=(p,q)=>{const x=(p[0]-q.c[0])/q.r[0],y=(p[1]-q.c[1])/q.r[1],z=(p[2]-q.c[2])/q.r[2],k0=Math.hypot(x,y,z),k1=Math.hypot(x/q.r[0],y/q.r[1],z/q.r[2]);return k1>1e-9?k0*(k0-1)/k1:-Math.min(...q.r);};
  const sdK=(p,q)=>{const ax=q.a,bx=q.b2,ba=[bx[0]-ax[0],bx[1]-ax[1],bx[2]-ax[2]],pa=[p[0]-ax[0],p[1]-ax[1],p[2]-ax[2]],L2=ba[0]*ba[0]+ba[1]*ba[1]+ba[2]*ba[2];
    const t=Math.max(0,Math.min(1,(pa[0]*ba[0]+pa[1]*ba[1]+pa[2]*ba[2])/L2));return Math.hypot(pa[0]-ba[0]*t,pa[1]-ba[1]*t,pa[2]-ba[2]*t)-(q.r1+(q.r2-q.r1)*t);};
  const prim=(p,q)=>q.t?sdK(p,q):sdE(p,q);
  const smin=(a,b,k)=>{if(k<=0)return Math.min(a,b);const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25;};
  const sdf=p=>{let d=1e9;for(const q of P)d=smin(d,prim(p,q),q.k||.001);return d;};
  // malla por "surface nets"
  const st=.028,X0=-1.0,Y0=-.02,Z0=-.62,NX=Math.ceil(2/st)+1,NY=Math.ceil(2.5/st)+1,NZ=Math.ceil(1.32/st)+1;
  const F=new Float32Array(NX*NY*NZ),id=(i,j,k)=>i+NX*(j+NY*k);
  for(let k=0;k<NZ;k++)for(let j=0;j<NY;j++)for(let i=0;i<NX;i++)F[id(i,j,k)]=sdf([X0+i*st,Y0+j*st,Z0+k*st]);
  const cellV=new Int32Array(NX*NY*NZ).fill(-1),pos=[];
  const E12=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],CO=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]];
  for(let k=0;k<NZ-1;k++)for(let j=0;j<NY-1;j++)for(let i=0;i<NX-1;i++){const v=CO.map(c=>F[id(i+c[0],j+c[1],k+c[2])]);let m=0;v.forEach((x,n)=>{if(x<0)m|=1<<n;});if(m===0||m===255)continue;
    let sx=0,sy=0,sz=0,c=0;for(const[a,b]of E12){if((v[a]<0)!==(v[b]<0)){const t=v[a]/(v[a]-v[b]);sx+=CO[a][0]+(CO[b][0]-CO[a][0])*t;sy+=CO[a][1]+(CO[b][1]-CO[a][1])*t;sz+=CO[a][2]+(CO[b][2]-CO[a][2])*t;c++;}}
    cellV[id(i,j,k)]=pos.length/3;pos.push(X0+(i+sx/c)*st,Y0+(j+sy/c)*st,Z0+(k+sz/c)*st);}
  const grad=p=>{const e=.004;return[sdf([p[0]+e,p[1],p[2]])-sdf([p[0]-e,p[1],p[2]]),sdf([p[0],p[1]+e,p[2]])-sdf([p[0],p[1]-e,p[2]]),sdf([p[0],p[1],p[2]+e])-sdf([p[0],p[1],p[2]-e])];};
  const idx=[];const quad=(a,b,c,d,flip)=>{if(a<0||b<0||c<0||d<0)return;if(flip)idx.push(a,c,b,a,d,c);else idx.push(a,b,c,a,c,d);};
  for(let k=1;k<NZ-1;k++)for(let j=1;j<NY-1;j++)for(let i=1;i<NX-1;i++){const v0=F[id(i,j,k)]<0;
    if(i<NX-1&&v0!==(F[id(i+1,j,k)]<0))quad(cellV[id(i,j-1,k-1)],cellV[id(i,j,k-1)],cellV[id(i,j,k)],cellV[id(i,j-1,k)],v0);
    if(j<NY-1&&v0!==(F[id(i,j+1,k)]<0))quad(cellV[id(i-1,j,k-1)],cellV[id(i-1,j,k)],cellV[id(i,j,k)],cellV[id(i,j,k-1)],v0);
    if(k<NZ-1&&v0!==(F[id(i,j,k+1)]<0))quad(cellV[id(i-1,j-1,k)],cellV[id(i,j-1,k)],cellV[id(i,j,k)],cellV[id(i-1,j,k)],v0);}
  const NV=pos.length/3,nor=new Float32Array(NV*3),col=new Float32Array(NV*3),uv=new Float32Array(NV*2),sI=new Uint16Array(NV*4),sW=new Float32Array(NV*4);
  const cFur=new T.Color('#dedaeb'),cBelly=new T.Color('#fbfaff'),cMuz=new T.Color('#ffffff'),cEar=new T.Color('#ff9fbf'),cPants=new T.Color('#e8344c'),cBand=new T.Color('#fbf6f8'),cPaw=new T.Color('#d9d4ea'),cStripe=new T.Color('#ffffff');
  for(let n=0;n<NV;n++){const p=[pos[n*3],pos[n*3+1],pos[n*3+2]];
    // un paso de Newton para pegar el vértice a la superficie
    let g=grad(p),gl=Math.hypot(...g)||1;const d=sdf(p);for(let a=0;a<3;a++)p[a]-=d*g[a]/gl*(2*.004)/gl*gl/(2*.004);
    g=grad(p);gl=Math.hypot(...g)||1;pos[n*3]=p[0];pos[n*3+1]=p[1];pos[n*3+2]=p[2];nor[n*3]=g[0]/gl;nor[n*3+1]=g[1]/gl;nor[n*3+2]=g[2]/gl;
    // pesos de huesos y regiones según cercanía a cada primitiva
    let crease=1e9;const wb={},wr={};for(const q of P){const dd=Math.max(0,prim(p,q));crease=Math.min(crease,dd);const w=Math.exp(-dd/.035);wb[q.b]=(wb[q.b]||0)+w;wr[q.reg]=(wr[q.reg]||0)+Math.exp(-dd/.012);}
    const top=Object.entries(wb).sort((a,b)=>b[1]-a[1]).slice(0,4),sum=top.reduce((s,e)=>s+e[1],0)||1;top.forEach(([b,w],m)=>{sI[n*4+m]=bi[b];sW[n*4+m]=w/sum;});
    const reg=Object.entries(wr).sort((a,b)=>b[1]-a[1])[0][0];let c=cFur;
    if(reg==='snout')c=cMuz;else if(reg==='ear')c=(p[2]>-.03&&Math.hypot(p[0]-Math.sign(p[0])*.36,p[1]-2.1)<.16)?cEar:cFur;
    else if(reg==='pants'||(p[1]>.43&&p[1]<.8&&reg!=='hand'&&reg!=='arm')){c=p[1]>.755?cBand:(Math.abs(Math.abs(p[0])-.335)<.022&&p[2]>-.1&&p[1]>.48)?cStripe:cPants;}
    else if(reg==='foot'||reg==='hand')c=cPaw;else if(reg==='torso'||reg==='head'){const f=Math.max(0,Math.min(1,(1-((p[0]/.24)**2+((p[1]-.98)/.2)**2))*2))*Math.max(0,Math.min(1,p[2]/.12));if(f>0)c=cFur.clone().lerp(cBelly,f);}
    const sh=1-Math.min(.32,crease/.028*.32);col[n*3]=c.r*sh;col[n*3+1]=c.g*sh*.98;col[n*3+2]=c.b*sh;uv[n*2]=Math.atan2(p[0],p[2])/(2*PI)+.5;uv[n*2+1]=p[1]/1.2;}
  // corrige la orientación de los triángulos según la normal real
  for(let t=0;t<idx.length;t+=3){const a=idx[t],b=idx[t+1],c=idx[t+2];const ux=pos[b*3]-pos[a*3],uy=pos[b*3+1]-pos[a*3+1],uz=pos[b*3+2]-pos[a*3+2],vx=pos[c*3]-pos[a*3],vy=pos[c*3+1]-pos[a*3+1],vz=pos[c*3+2]-pos[a*3+2];
    const fx=uy*vz-uz*vy,fy=uz*vx-ux*vz,fz=ux*vy-uy*vx;if(fx*nor[a*3]+fy*nor[a*3+1]+fz*nor[a*3+2]<0){idx[t+1]=c;idx[t+2]=b;}}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(nor,3));geo.setAttribute('color',new T.BufferAttribute(col,3));
  geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(sI,4));geo.setAttribute('skinWeight',new T.BufferAttribute(sW,4));geo.setIndex(idx);
  const skinC=cnv(256,256,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);const r=rnd(3);for(let i=0;i<7000;i++){const v=105+r()*50|0;g.fillStyle=`rgb(${v},${v},${v})`;g.beginPath();g.arc(r()*w,r()*h,.7+r()*1.8,0,2*PI);g.fill();}});
  const bodyM=new T.MeshPhysicalMaterial({vertexColors:true,roughness:.42,clearcoat:.6,clearcoatRoughness:.32,sheen:.5,sheenColor:new T.Color(0xffffff),sheenRoughness:.45,bumpMap:tex(skinC,[10,8],false),bumpScale:.45});
  const skel=new T.Skeleton(NAMES.map(n=>bone[n]));
  bone.root.updateMatrixWorld(true);
  const sk=new T.SkinnedMesh(geo,bodyM);sk.castShadow=true;sk.receiveShadow=true;sk.frustumCulled=false;body.add(sk);sk.bind(skel);
  const OLm=new T.MeshBasicMaterial({color:0x2f2342,side:T.BackSide});OLm.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed = vec3( position ) + normalize( normal ) * 0.018;');};
  const ol=new T.SkinnedMesh(geo,OLm);ol.frustumCulled=false;body.add(ol);ol.bind(skel);
  // cola (accesorio que sale de la cadera)
  const tailG=at(G0(),0,.12,-.27);bone.hips.add(tailG);
  const curve=new T.CatmullRomCurve3([new T.Vector3(0,0,0),new T.Vector3(.1,-.18,-.3),new T.Vector3(.45,-.25,-.42),new T.Vector3(.72,.05,-.3),new T.Vector3(.62,.32,-.18),new T.Vector3(.48,.28,-.1)]);
  const tailM=new T.Mesh(new T.TubeGeometry(curve,48,.04,10,false),skin);tailM.castShadow=true;tailG.add(tailM);
  // bufanda
  const scarf=new T.Mesh(new T.TorusGeometry(.33,.1,16,44),scarfM);scarf.rotation.x=PI/2-.2;at(scarf,0,.24,.04,1.05,.88,1);scarf.castShadow=true;bone.chest.add(scarf);
  const stail=G0();at(stail,.2,.2,.33);stail.rotation.z=.18;bone.chest.add(stail);
  const st2=new T.Mesh(new T.BoxGeometry(.14,.36,.05),scarfTail);st2.position.y=-.18;st2.castShadow=true;stail.add(st2);
  // cara (todo cuelga del hueso de la cabeza; origen en y=1.6)
  const head=bone.head,hy=y=>y-1.6;
  head.add(at(S(.07,noseM),0,hy(1.7),.5));head.add(at(S(.02,glint),-.022,hy(1.725),.555));
  for(const s of[-1,1])head.add(at(new T.Mesh(new T.SphereGeometry(.08,16,12),blush),s*.27,hy(1.6),.25,1,.55,.4));
  const wM=new T.MeshStandardMaterial({color:0x6d6488,roughness:.6});
  for(const s of[-1,1])for(const a of[.12,-.05]){const w=new T.Mesh(new T.CylinderGeometry(.004,.004,.36,5),wM);w.rotation.z=PI/2+s*a;at(w,s*.34,hy(1.64)+a*.3,.36);head.add(w);}
  const lidM=new T.MeshPhysicalMaterial({color:0xdedaeb,roughness:.42,clearcoat:.6});
  const eyes={};
  for(const s of[-1,1]){const eg=at(G0(),s*.165,hy(1.84),.33);head.add(eg);
    eg.add(at(S(.135,eyeW),0,0,0,.88,1.12,.6));
    const pup=at(G0(),0,0,.07);eg.add(pup);pup.add(at(S(.078,new T.MeshPhysicalMaterial({color:0x5a3d8a,roughness:.15,clearcoat:1})),0,0,-.004,1,1.15,.55));pup.add(at(S(.046,pupilM),0,0,.012,1,1.15,.6));pup.add(at(S(.022,glint),.024,.035,.04));pup.add(at(S(.01,glint),-.02,-.03,.038));
    const lid=at(G0(),0,0,0,.9,1.14,.64);eg.add(lid);lid.add(new T.Mesh(new T.SphereGeometry(.145,24,12,0,2*PI,0,PI/2),lidM));
    const brow=at(C(.026,.12,dark),0,.17,.06);brow.rotation.z=PI/2;eg.add(brow);
    const tr=at(S(.032,tear),s*.02,-.17,.02,1,1.4,1);tr.visible=false;eg.add(tr);eyes[s]={eg,pup,lid,brow,tear:tr};}
  const mouth=at(G0(),0,hy(1.585),.49);head.add(mouth);
  const smile=new T.Mesh(new T.TorusGeometry(.075,.015,8,20,PI),dark);smile.rotation.z=PI;smile.position.y=.02;
  const buck=at(new T.Mesh(new T.BoxGeometry(.065,.055,.02),toothM),0,-.065,-.005);buck.add(new T.Mesh(new T.BoxGeometry(.003,.055,.022),dark));
  const sm=G0();sm.add(smile,buck);
  const op=G0();op.add(at(S(.09,mouthIn),0,-.03,-.03,1.05,.85,.45));op.add(at(S(.055,tongue),0,-.08,0,1.1,.5,.5));op.add(at(new T.Mesh(new T.BoxGeometry(.075,.04,.02),toothM),0,.026,.01));
  const fr=new T.Mesh(new T.TorusGeometry(.058,.014,8,20,PI),dark);fr.position.y=-.04;
  const oo=at(new T.Mesh(new T.TorusGeometry(.042,.019,10,20),mouthIn),0,-.03,0,1,1.3,1);oo.add(at(new T.Mesh(new T.CircleGeometry(.042,16),mouthIn),0,0,-.005));
  const grr=at(new T.Mesh(new T.BoxGeometry(.18,.07,.03),teeth),0,-.02,0);
  mouth.add(sm,op,fr,oo,grr);const MOUTH={smile:sm,open:op,frown:fr,o:oo,grr};
  const ears={'-1':bone.earL,'1':bone.earR};
  // gorro
  const hat=at(G0(),.02,hy(2.12),-.02);hat.rotation.z=-.22;head.add(hat);
  const trim=new T.Mesh(new T.TorusGeometry(.31,.08,16,44),fluff);trim.rotation.x=PI/2;trim.scale.set(1,.9,1);trim.castShadow=true;hat.add(trim);
  const cone=new T.Mesh(new T.CylinderGeometry(.14,.32,.34,36,1),hatM);cone.position.y=.18;cone.castShadow=true;hat.add(cone);
  const tip=at(G0(),0,.34,0);tip.rotation.z=-1.1;hat.add(tip);
  const cone2=new T.Mesh(new T.CylinderGeometry(.03,.14,.36,28,1),hatM);cone2.position.y=.17;cone2.castShadow=true;tip.add(cone2);
  tip.add(at(S(.1,fluff),0,.37,0));
  // efectos
  const fx={sweat:at(S(.045,tear),.4,hy(2.05),.2,1,1.5,1),steam:G0(),spark:G0(),vein:G0()};head.add(fx.sweat);
  for(const s of[-1,1])for(let i=0;i<3;i++)fx.steam.add(at(S(.05+i*.015,steam),s*(.5+i*.05),hy(2.2)+i*.11,-.05));head.add(fx.steam);
  for(let i=0;i<8;i++){const a=i/8*2*PI;fx.spark.add(at(new T.Mesh(new T.OctahedronGeometry(.045),spark),Math.cos(a)*1.0,1.3+Math.sin(a)*.8,.2));}root.add(fx.spark);
  const vm=new T.MeshBasicMaterial({color:0xe63950});for(const a of[.6,-.6]){const v=new T.Mesh(new T.CapsuleGeometry(.012,.07,4,8),vm);v.rotation.z=a;fx.vein.add(v);}at(fx.vein,.25,hy(2.08),.3);head.add(fx.vein);
  // dedo que señala y "bíceps" (para conservar las animaciones)
  const arms={};for(const s of[-1,1]){const n=s<0?'L':'R';const finger=at(C(.035,.12,lidM),0,-.17,.02);finger.visible=false;bone['ha'+n].add(finger);
    arms[s]={sh:bone['sh'+n],el:bone['el'+n],fist:bone['ha'+n],bic:new T.Object3D(),finger};}
  const legs={'-1':{hip:bone.thL,knee:bone.knL},'1':{hip:bone.thR,knee:bone.knR}};
  const torso=bone.spine,pecs=[new T.Object3D(),new T.Object3D()],abs=[],neck=bone.neck;
  rig={root,body,legs,torso,pecs,abs,arms,neck,head,eyes,MOUTH,mouth,ears,tip,tailG,fx,stail};
}

/* ---------- poses (ángulos en radianes; brazo izquierdo s=-1, derecho s=1) ---------- */
const P={
  idle:{L:[0,-.72,-.3,1.75],R:[0,.72,-.3,-1.75]},
  flex:{L:[-.15,-1.5,0,-1.75],R:[-.15,1.5,0,1.75]},
  laugh:{L:[-.45,-.35,-.9,1.35],R:[-1.45,.22,0,0]},
  sad:{L:[.08,-.1,0,.15],R:[.08,.1,0,-.15]},
  shock:{L:[-.7,-.95,-.4,2.0],R:[-.7,.95,-.4,-2.0]},
  angry:{L:[-.55,-.45,-1.65,.25],R:[-.55,.45,-1.65,-.25]},
  wave:{L:[0,-.72,-.3,1.75],R:[-.15,2.1,0,.5]},
  stretch:{L:[-.1,-2.2,0,.6],R:[-.1,2.2,0,-.6]},
};
const E={  // expresión: boca, ojos (0 abierto … 1 cerrado), cejas (inclinación, altura), cuerpo
  '':{m:'smile',lid:0,bz:0,by:0,pup:1},cheer:{m:'open',lid:.88,bz:-.15,by:.03,pup:1},laugh:{m:'open',lid:.92,bz:.25,by:.02,pup:1},
  sad:{m:'frown',lid:.35,bz:.45,by:.01,pup:1},shock:{m:'o',lid:0,bz:0,by:.06,pup:.7},angry:{m:'grr',lid:.25,bz:-.5,by:-.025,pup:.9},
  smug:{m:'smile',lid:.5,bz:.1,by:0,pup:1,smirk:1}};
function lidRot(v){return lerp(-1.57,1.57,clamp(v,0,1))} // -1.57 abierto, 0 medio, 1.57 cerrado

/* ---------- estado por cada .buddy ---------- */
const states=new WeakMap();
function stOf(el){let s=states.get(el);if(!s){s={seed:Math.random()*100,arms:null,lidL:0,lidR:0,blinkAt:performance.now()+1500+Math.random()*2500,earAt:0,earS:1,look:[0,0],lookAt:0,poseKey:'idle',k:0};states.set(el,s);}return s;}
function animate(el,now,dt){
  const s=stOf(el),mood=el.dataset.mood||'',act=el.dataset.act||'',t=now/1000+s.seed;const ex=E[mood]||E[''];
  let pose=({cheer:'flex',laugh:'laugh',sad:'sad',shock:'shock',angry:'angry'})[mood]||'idle';
  if(!mood&&act==='flex')pose='flex';if(!mood&&act==='wave')pose='wave';if(!mood&&act==='stretch')pose='stretch';
  if(el.id==='prizeBuddy')pose='flex';
  const tgt=P[pose],k=1-Math.pow(.0009,dt);
  if(!s.arms)s.arms={L:tgt.L.slice(),R:tgt.R.slice()};
  for(const side of['L','R'])for(let i=0;i<4;i++)s.arms[side][i]=lerp(s.arms[side][i],tgt[side][i],k);
  const {root,body,legs,torso,pecs,abs,arms,neck,head,eyes,MOUTH,mouth,ears,tip,tailG,fx,stail}=rig;
  // cuerpo
  let by=Math.sin(t*2.2)*.012,bsx=1,bsy=1,brz=0,bx=0,hrz=Math.sin(t*1.1)*.05,hrx=0,hry=Math.sin(t*.7)*.12;
  if(mood==='cheer'){const p=(t*1.45)%1;const hop=Math.max(0,Math.sin(p*PI*2));by=hop*.18;bsy=1+(p<.12?-.08:.03*hop);bsx=1/bsy;hrz=Math.sin(t*9)*.08;}
  else if(mood==='laugh'){by=Math.abs(Math.sin(t*12))*.03;brz=Math.sin(t*12)*.035;hrx=-.28+Math.sin(t*12)*.06;hry=.15;}
  else if(mood==='sad'){by=-.03+Math.sin(t*1.2)*.01;hrx=.32;hrz=.08;bsy=.98;}
  else if(mood==='shock'){const q=clamp(((now-(s.shockT||(s.shockT=now)))/900),0,1);by=Math.sin(q*PI)*.25;bsy=1+Math.sin(q*PI)*.06;bsx=1/bsy;hrx=-.1;}
  else if(mood==='angry'){bx=Math.sin(t*55)*.012;hrx=.12;brz=Math.sin(t*40)*.01;}
  else if(mood==='smug'){hrz=-.16+Math.sin(t*1.6)*.03;brz=Math.sin(t*1.6)*.03;hry=.18;}
  if(mood!=='shock')s.shockT=0;
  if(act==='stretch'&&!mood){bsy=1.06;bsx=.97;hrx=-.2;}
  root.position.set(bx,0,0);body.position.y=by;body.scale.set(bsx,bsy,bsx);body.rotation.z=brz;
  root.rotation.y=Math.sin(t*.45)*.22+(mood==='laugh'?.25:0);
  neck.rotation.set(hrx,hry,hrz);
  const br=1+Math.sin(t*2.2)*.02;torso.scale.set(br,1+Math.sin(t*2.2)*.012,br);
  const pump=(mood==='cheer'||act==='flex'||el.id==='prizeBuddy')?1+Math.max(0,Math.sin(t*9))*.22:1;
  pecs.forEach(p=>p.scale.set(1.15*(mood==='cheer'?1+Math.max(0,Math.sin(t*9+1))*.08:1),.78,.55));
  // brazos
  for(const sd of[-1,1]){const a=arms[sd],v=s.arms[sd<0?'L':'R'];a.sh.rotation.set(v[0],0,v[1]);a.el.rotation.set(v[2],0,v[3]);
    a.bic.scale.set(pump,1.25*pump,pump);a.finger.visible=(mood==='laugh'&&sd===1);
    if(pose==='wave'&&sd===1)a.el.rotation.z=.35+Math.sin(t*14)*.45;
    if(mood==='laugh'&&sd===1)a.sh.rotation.x=-1.45+Math.sin(t*12)*.05;}
  // piernas
  for(const sd of[-1,1]){const L=legs[sd];L.hip.rotation.set(0,0,sd*.06);L.knee.rotation.set(0,0,-sd*.04);if(mood==='cheer'){L.hip.rotation.x=-Math.max(0,Math.sin(t*1.45*2*PI))*.25;L.knee.rotation.x=Math.max(0,Math.sin(t*1.45*2*PI))*.5;}}
  // cola, gorro, bufanda
  tailG.rotation.set(Math.sin(t*2.6)*.12,Math.sin(t*3.2)*.35*(mood==='cheer'?1.8:mood==='sad'?.3:1),0);
  tip.rotation.z=-1.1+Math.sin(t*2.3)*.18+(mood==='cheer'?Math.sin(t*9)*.25:0);stail.rotation.z=.18+Math.sin(t*1.7)*.06;
  // orejas: tic de vez en cuando
  if(now>s.earAt){s.earAt=now+2500+Math.random()*4500;s.earS=Math.random()<.5?-1:1;s.earT=now;}
  const et=(now-(s.earT||0))/260,tw=et<1?Math.sin(et*PI)*.45:0;
  for(const sd of[-1,1]){let r=sd*(-.12);if(mood==='sad')r=sd*(-.75);if(mood==='shock')r=sd*.25;if(sd===s.earS)r+=-sd*tw;ears[sd].rotation.set(mood==='sad'?.3:0,0,r);}
  // mirada
  if(now>s.lookAt){s.lookAt=now+1200+Math.random()*2600;s.look=Math.random()<.35?[0,0]:[(Math.random()-.5)*.07,(Math.random()-.5)*.04];}
  if(act==='look'){s.look=[Math.sin(t*3)*.045,0];}
  if(mood==='sad')s.look=[0,-.035];if(mood==='smug')s.look=[.035,-.01];if(mood==='laugh'||mood==='cheer')s.look=[0,0];
  // parpadeo
  let blink=0;if(now>s.blinkAt){const bt=(now-s.blinkAt)/150;if(bt>=1){s.blinkAt=now+2200+Math.random()*3200;}else blink=Math.sin(bt*PI);}
  for(const sd of[-1,1]){const e=eyes[sd];let lid=Math.max(ex.lid,blink);if(act==='wink'&&sd===-1&&!mood)lid=1;if(ex.smirk&&sd===1)lid=.35;
    const kk=sd<0?'lidL':'lidR';s[kk]=lerp(s[kk],lid,1-Math.pow(.00001,dt));e.lid.rotation.x=lidRot(s[kk]);
    e.pup.position.x=lerp(e.pup.position.x,s.look[0],k);e.pup.position.y=lerp(e.pup.position.y,s.look[1],k);e.pup.scale.setScalar(ex.pup);
    let bz=ex.bz*sd,byy=.15+ex.by;if(ex.smirk&&sd===1){bz=-.25;byy=.19;}if(act==='wink'&&sd===-1&&!mood){byy=.12;bz=-.2*sd;}
    e.brow.rotation.z=PI/2-bz;e.brow.position.y=lerp(e.brow.position.y,byy,k);
    e.tear.visible=(mood==='laugh'||mood==='sad');if(e.tear.visible){const dp=((t*(mood==='sad'?1:1.6))%1);e.tear.position.y=-.13-dp*.12;e.tear.scale.setScalar(.6+dp*.6);}}
  // boca
  let mk=ex.m;if(!mood&&act==='stretch')mk='o';if(!mood&&act==='wink')mk='smile';
  for(const n in MOUTH)MOUTH[n].visible=(n===mk);
  mouth.rotation.z=(ex.smirk||(act==='wink'&&!mood))?.3:0;mouth.position.x=(ex.smirk||(act==='wink'&&!mood))?.03:0;
  if(mk==='open')MOUTH.open.scale.set(1,mood==='laugh'?.9+Math.abs(Math.sin(t*12))*.35:1,1);
  // efectos
  fx.sweat.visible=mood==='shock';if(fx.sweat.visible)fx.sweat.position.y=.5-((t*.7)%1)*.15;
  fx.steam.visible=mood==='angry';if(fx.steam.visible)fx.steam.children.forEach((c,i)=>{const p=(t*1.2+i*.33)%1;c.position.y=.62+p*.35;c.scale.setScalar(.6+p);c.material.opacity=.85*(1-p);});
  fx.vein.visible=mood==='angry';if(fx.vein.visible)fx.vein.scale.setScalar(1+Math.abs(Math.sin(t*8))*.3);
  fx.spark.visible=(mood==='cheer'||act==='flex'||el.id==='prizeBuddy');if(fx.spark.visible)fx.spark.children.forEach((c,i)=>{c.rotation.y=t*3+i;c.scale.setScalar(.6+.5*Math.abs(Math.sin(t*4+i)));});
}

/* ---------- bucle: un renderizador, muchos lienzos ---------- */
let last=performance.now(),acc=0,FPS=30,ema=8;
function visible(el){if(!el.isConnected||!el.offsetParent)return false;const r=el.getBoundingClientRect();return r.width>8&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;}
function ensureCanvas(el){let c=el.querySelector(':scope>canvas.b3d');if(!c){c=document.createElement('canvas');c.className='b3d';el.prepend(c);el.classList.add('has3d');}return c;}
function frame(now){requestAnimationFrame(frame);if(document.hidden)return;const dt=Math.min(.1,(now-last)/1000);acc+=dt;last=now;const playing=!document.querySelector('#play')?.hidden&&!document.querySelector('.dlg,.sheet,.drx');const heavy=!!document.querySelector('.a3 canvas, .c3');const fps=heavy?6:playing?Math.min(FPS,12):FPS;if(acc<1/fps)return;const d=acc;acc=0;
  const list=[...document.querySelectorAll('.buddy')].filter(e=>visible(e)&&e.getBoundingClientRect().width>=62);if(!list.length)return;const t0=performance.now();
  for(const el of list){const c=ensureCanvas(el);const r=el.getBoundingClientRect(),dpr=G.Q.pr();
    const cw=Math.round(r.width*dpr),ch=Math.round(cw*H/W);if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch;}
    animate(el,now,d);R.render(scene,cam);const g=c.getContext('2d');g.clearRect(0,0,cw,ch);g.drawImage(R.domElement,0,0,cw,ch);}
  ema=ema*.9+(performance.now()-t0)/list.length*.1;if(ema>16&&FPS>15)FPS=15;if(ema>32&&R.shadowMap.enabled){R.shadowMap.enabled=false;FPS=10;}
}
(async()=>{try{T=await import('./three.module.min.js');
  R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});R.setPixelRatio(1);R.setSize(W,H,false);R.setClearColor(0x000000,0);
  R.shadowMap.enabled=G.Q.lvl>1;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.outputColorSpace=T.SRGBColorSpace;
  if(!R.getContext())throw 0;build();ok=true;G.buddy3d=true;requestAnimationFrame(frame);}catch(e){console.warn('DonaRta 3D no disponible; se usa el dibujo 2D.');}})();
})();
