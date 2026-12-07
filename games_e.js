/* Juegos de acción: gatitos, hámster, cuentas, dulces, máscaras, escudo */
(function(){
'use strict';
const {h,shuffle,rnd,clamp}=G;
const TAU=Math.PI*2;

/* ---------- Arena: lienzo que se ajusta a la pantalla ---------- */
G.arena=(cx,o)=>{
  const host=cx.host;
  const W=Math.floor(Math.min((host.clientWidth||innerWidth)-8,400));
  const H=Math.floor(clamp((host.clientHeight||innerHeight-300)-14,o.minH||300,o.maxH||600));
  const cv=h('canvas',{width:W*2,height:H*2,style:`width:${W}px;height:${H}px;touch-action:none;display:block`}),c=cv.getContext('2d');c.scale(2,2);
  const wrap=h('div',{class:'board nopad arena'},cv);
  let raf=0,last=0,run=false,ended=false;
  const A={cv,c,W,H,wrap,get on(){return run&&!ended;},end(){ended=true;},
    pt(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];}};
  const veil=h('div',{class:'veil'},h('div',{class:'big-emoji'},o.emoji||''),h('h3',{},o.title),h('p',{},o.text),
    h('button',{class:'btn primary',onclick:()=>{G.audio();veil.remove();run=true;o.start&&o.start();}},o.btn||'¡Vamos!'));
  wrap.append(veil);host.append(wrap);
  let stopped=false;A.stop=()=>{stopped=true;cancelAnimationFrame(raf);};
  const fr=ts=>{if(stopped)return;const dt=G.paused?0:Math.min(.04,(ts-(last||ts))/1000);last=ts;c.save();try{o.frame(dt,ts/1000);}catch(err){console.error(err);}c.restore();raf=requestAnimationFrame(fr);};
  raf=requestAnimationFrame(fr);cx.on(()=>cancelAnimationFrame(raf));
  return A;
};
const rr=(c,x,y,w,hh,r)=>{c.beginPath();c.roundRect(x,y,w,hh,r);};
const txt=(c,s,x,y,size=16,col='#3d3869',al='center',w=900)=>{c.font=`${w} ${size}px Nunito,ui-rounded,system-ui,sans-serif`;c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';c.fillText(s,x,y);};
const floaters=()=>{let a=[];return{add(x,y,t,col='#ff6b9d'){a.push({x,y,t,col,l:1});},draw(c,dt){a.forEach(f=>{f.y-=46*dt;f.l-=dt*1.3;c.globalAlpha=Math.max(0,f.l);txt(c,f.t,f.x,f.y,17,f.col);c.globalAlpha=1;});a=a.filter(f=>f.l>0);}};};
const sparks=()=>{let a=[];return{add(x,y,col,n=12){for(let i=0;i<n;i++){const an=Math.random()*TAU,v=60+Math.random()*160;a.push({x,y,vx:Math.cos(an)*v,vy:Math.sin(an)*v,l:1,col,r:2+Math.random()*3});}},
  draw(c,dt){a.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=200*dt;p.l-=dt*1.8;c.globalAlpha=Math.max(0,p.l);c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.fill();c.globalAlpha=1;});a=a.filter(p=>p.l>0);}};};
const hearts=(n,max)=>'♥'.repeat(Math.max(0,n))+'♡'.repeat(Math.max(0,max-n));
const heartP=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x,y+r*.9);c.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.8,y-r*1.4,x,y-r*.5);c.bezierCurveTo(x+r*.8,y-r*1.4,x+r*1.6,y-r*.2,x,y+r*.9);c.fill();};
const crownP=(c,x,y,s)=>{c.fillStyle='#ffcf33';c.strokeStyle='#e09b00';c.lineWidth=2;c.beginPath();c.moveTo(x-s,y+s*.5);c.lineTo(x-s,y-s*.3);c.lineTo(x-s*.5,y+s*.1);c.lineTo(x,y-s*.6);c.lineTo(x+s*.5,y+s*.1);c.lineTo(x+s,y-s*.3);c.lineTo(x+s,y+s*.5);c.closePath();c.fill();c.stroke();};
const flowerP=(c,x,y,r,col)=>{c.fillStyle=col;for(let i=0;i<5;i++){const a=i/5*TAU;c.beginPath();c.arc(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6,r*.5,0,TAU);c.fill();}c.fillStyle='#ffe066';c.beginPath();c.arc(x,y,r*.4,0,TAU);c.fill();};
const faceP=(c,x,y,s)=>{c.fillStyle='#3d3869';c.beginPath();c.arc(x-s*.28,y,s*.09,0,TAU);c.arc(x+s*.28,y,s*.09,0,TAU);c.fill();c.fillStyle='#ff9fbf';c.globalAlpha=.8;c.beginPath();c.ellipse(x-s*.48,y+s*.17,s*.13,s*.08,0,0,TAU);c.ellipse(x+s*.48,y+s*.17,s*.13,s*.08,0,0,TAU);c.fill();c.globalAlpha=1;
  c.strokeStyle='#3d3869';c.lineWidth=Math.max(1.2,s*.06);c.lineCap='round';c.beginPath();c.arc(x,y+s*.1,s*.1,.3,Math.PI-.3);c.stroke();};
/* Bombones y chocolates (día 7: el premio es un squishy de chocolate) */
G.candy=(c,k,x,y,s)=>{const r=s*.42;c.save();c.translate(x,y);
  const grad=(a,b)=>{const g=c.createLinearGradient(0,-r,0,r);g.addColorStop(0,a);g.addColorStop(1,b);return g;};
  c.shadowColor='rgba(60,25,5,.35)';c.shadowBlur=s*.08;c.shadowOffsetY=s*.05;
  if(k===0){ // tableta de chocolate con leche
    c.fillStyle=grad('#9a6038','#5e3218');rr(c,-r,-r*.9,r*2,r*1.8,r*.22);c.fill();c.shadowColor='transparent';
    c.fillStyle='#b9784a';for(let a=0;a<2;a++)for(let b=0;b<2;b++){rr(c,-r*.86+a*r*.9,-r*.76+b*r*.8,r*.8,r*.7,r*.12);c.fill();}
    c.fillStyle='#d79b6a66';for(let a=0;a<2;a++)for(let b=0;b<2;b++){rr(c,-r*.8+a*r*.9,-r*.72+b*r*.8,r*.68,r*.16,r*.08);c.fill();}}
  else if(k===1){ // corazón de chocolate amargo con hilo rosa
    c.fillStyle=grad('#5a3220','#2c160b');c.beginPath();c.moveTo(0,r);c.bezierCurveTo(-r*1.35,r*.05,-r*1.05,-r*.95,0,-r*.5);c.bezierCurveTo(r*1.05,-r*.95,r*1.35,r*.05,0,r);c.fill();c.shadowColor='transparent';
    c.strokeStyle='#ff9ec4';c.lineWidth=s*.045;c.beginPath();c.moveTo(-r*.7,-r*.25);for(let i=0;i<5;i++)c.quadraticCurveTo(-r*.55+i*r*.3,-r*.05+(i%2?-.25:.25)*r,-r*.4+i*r*.3,-r*.2);c.stroke();}
  else if(k===2){ // trufa de chocolate blanco
    c.fillStyle=grad('#fff8ec','#e8d2b4');c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.shadowColor='transparent';
    c.strokeStyle='#8a5530';c.lineWidth=s*.04;c.beginPath();for(let i=0;i<4;i++){c.moveTo(-r*.8,-r*.45+i*r*.3);c.quadraticCurveTo(0,-r*.7+i*r*.3,r*.8,-r*.4+i*r*.3);}c.stroke();}
  else if(k===3){ // bombón de fresa con chispitas
    c.fillStyle=grad('#ff9cc0','#e0577f');c.beginPath();c.arc(0,r*.15,r,Math.PI,0);c.lineTo(r,r*.5);c.quadraticCurveTo(0,r*.75,-r,r*.5);c.closePath();c.fill();c.shadowColor='transparent';
    c.fillStyle='#5a3220';rr(c,-r*1.02,r*.4,r*2.04,r*.5,r*.2);c.fill();
    ['#fff','#ffe066','#7fd1ff','#a6f0a6'].forEach((col,i)=>{c.fillStyle=col;for(let j=0;j<2;j++){c.save();c.translate((-.6+i*.35+j*.15)*r,(-.55+j*.35+(i%2)*.12)*r);c.rotate(i+j);rr(c,-r*.09,-r*.03,r*.18,r*.06,r*.03);c.fill();c.restore();}});}
  else if(k===4){ // cuadrito de chocolate con menta
    c.fillStyle=grad('#6b3d22','#3a1e0e');rr(c,-r*.95,-r*.95,r*1.9,r*1.9,r*.3);c.fill();c.shadowColor='transparent';
    c.fillStyle='#8fe0b8';rr(c,-r*.95,-r*.12,r*1.9,r*.36,r*.05);c.fill();c.fillStyle='#c9f5df';rr(c,-r*.95,-r*.12,r*1.9,r*.1,r*.05);c.fill();
    c.fillStyle='#4a9a6a';c.beginPath();c.ellipse(r*.35,-r*.6,r*.3,r*.14,-.5,0,TAU);c.fill();}
  else{ // chocolate envuelto en papel dorado (caramelo adentro)
    const g=c.createLinearGradient(-r,0,r,0);g.addColorStop(0,'#c98a12');g.addColorStop(.45,'#ffe27a');g.addColorStop(1,'#b8770c');c.fillStyle=g;
    c.beginPath();c.moveTo(-r*.6,0);c.lineTo(-r*1.2,-r*.5);c.lineTo(-r*1.05,0);c.lineTo(-r*1.2,r*.5);c.closePath();c.moveTo(r*.6,0);c.lineTo(r*1.2,-r*.5);c.lineTo(r*1.05,0);c.lineTo(r*1.2,r*.5);c.closePath();c.fill();
    c.beginPath();c.ellipse(0,0,r*.75,r*.7,0,0,TAU);c.fill();c.shadowColor='transparent';c.strokeStyle='#a8680a';c.lineWidth=s*.03;c.stroke();
    c.fillStyle='#7a3f12';c.beginPath();c.ellipse(0,0,r*.42,r*.38,0,0,TAU);c.fill();}
  c.shadowColor='transparent';c.fillStyle='#ffffff66';c.beginPath();c.ellipse(-r*.38,-r*.45,r*.22,r*.11,-.6,0,TAU);c.fill();
  faceP(c,0,k===3?-r*.12:k===4?r*.5:k===5?0:k===1?-r*.05:r*.05,r*(k===5?.7:.88));c.restore();};


/* ===== 1. GATITOS TRAVIESOS (pegatinas) ===== */
const FUR=[['#f4a259','#d9823a','tabby'],['#9aa5b8','#7d879c','plain'],['#fff1e6','#e8d3c2','calico'],['#4a4e69','#383b52','plain'],['#e07a5f','#c25f45','tabby'],['#c9a0b0','#ad8496','plain'],['#ffd166','#e8b44a','tabby'],['#f2f2f2','#d9d9d9','spots']];
function drawCat(c,x,y,s,v,st,t){const [f1,f2,pat]=FUR[v%FUR.length];const gold=st.gold,sleepy=st.sleepy&&!st.awake,happy=st.happy;
  const fur=gold?'#ffd54a':f1,fd=gold?'#e6a800':f2;
  // cola y cuerpo
  c.strokeStyle=fd;c.lineWidth=s*.2;c.lineCap='round';c.beginPath();c.moveTo(x+s*.55,y+s*1.1);c.quadraticCurveTo(x+s*1.25,y+s*.7+Math.sin(t*5+v)*s*.15,x+s*1.05,y+s*.05+Math.sin(t*5+v)*s*.2);c.stroke();
  c.fillStyle=fd;c.beginPath();c.ellipse(x,y+s*.95,s*.62,s*.6,0,0,TAU);c.fill();c.fillStyle=fur;c.beginPath();c.ellipse(x,y+s*.9,s*.55,s*.55,0,0,TAU);c.fill();
  c.fillStyle='#fff8';c.beginPath();c.ellipse(x,y+s*.98,s*.3,s*.36,0,0,TAU);c.fill();
  if(!gold){c.fillStyle=['#ff6b9d','#7fe0c0','#8fd0ff','#ffd166'][v%4];c.beginPath();c.ellipse(x,y+s*.5,s*.36,s*.09,0,0,TAU);c.fill();c.fillStyle='#ffcf33';c.beginPath();c.arc(x,y+s*.6,s*.08,0,TAU);c.fill();}
  // orejas
  [[-1],[1]].forEach(([k])=>{c.fillStyle=fur;c.beginPath();c.moveTo(x+k*s*.62,y-s*.2);c.lineTo(x+k*s*.5,y-s*.98);c.lineTo(x+k*s*.12,y-s*.6);c.closePath();c.fill();
    c.fillStyle='#ffb3c6';c.beginPath();c.moveTo(x+k*s*.52,y-s*.32);c.lineTo(x+k*s*.46,y-s*.78);c.lineTo(x+k*s*.22,y-s*.55);c.closePath();c.fill();});
  // cabeza
  const g=c.createRadialGradient(x-s*.25,y-s*.4,s*.1,x,y,s*.95);g.addColorStop(0,'#fff8');g.addColorStop(.25,fur);g.addColorStop(1,fd);
  c.fillStyle=g;c.beginPath();c.ellipse(x,y-s*.12,s*.8,s*.68,0,0,TAU);c.fill();
  // patrón
  c.save();c.beginPath();c.ellipse(x,y-s*.12,s*.8,s*.68,0,0,TAU);c.clip();
  if(pat==='tabby'&&!gold){c.strokeStyle=fd;c.lineWidth=s*.08;c.lineCap='round';[-.18,0,.18].forEach(o=>{c.beginPath();c.moveTo(x+o*s,y-s*.78);c.lineTo(x+o*s*.8,y-s*.5);c.stroke();});
    c.beginPath();c.moveTo(x-s*.8,y-s*.15);c.lineTo(x-s*.55,y-s*.12);c.moveTo(x+s*.8,y-s*.15);c.lineTo(x+s*.55,y-s*.12);c.stroke();}
  if(pat==='calico'&&!gold){c.fillStyle='#f4a259';c.beginPath();c.ellipse(x-s*.45,y-s*.45,s*.35,s*.3,0,0,TAU);c.fill();c.fillStyle='#4a4e69';c.beginPath();c.ellipse(x+s*.5,y-s*.5,s*.28,s*.24,0,0,TAU);c.fill();}
  if(pat==='spots'&&!gold){c.fillStyle='#4a4e69';[[-.4,-.5,.16],[.35,-.1,.12],[.1,-.62,.1]].forEach(([a,b2,r])=>{c.beginPath();c.arc(x+a*s,y+b2*s,r*s,0,TAU);c.fill();});}
  c.restore();
  // hocico
  c.fillStyle='#fff6';c.beginPath();c.ellipse(x,y+s*.08,s*.36,s*.24,0,0,TAU);c.fill();
  // ojos
  const ey=y-s*.14;
  if(sleepy||happy){c.strokeStyle='#2d2840';c.lineWidth=s*.08;c.lineCap='round';[-1,1].forEach(k=>{c.beginPath();if(happy)c.arc(x+k*s*.3,ey+s*.04,s*.1,Math.PI*1.1,Math.PI*1.9);else{c.moveTo(x+k*s*.3-s*.11,ey);c.lineTo(x+k*s*.3+s*.11,ey);}c.stroke();});}
  else{const blink=Math.sin(t*2+v)>.97;[-1,1].forEach(k=>{if(blink){c.strokeStyle='#2d2840';c.lineWidth=s*.07;c.beginPath();c.moveTo(x+k*s*.3-s*.1,ey);c.lineTo(x+k*s*.3+s*.1,ey);c.stroke();return;}
      c.fillStyle='#2d2840';c.beginPath();c.ellipse(x+k*s*.3,ey,s*.13,s*.16,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+k*s*.3-s*.04,ey-s*.06,s*.05,0,TAU);c.arc(x+k*s*.3+s*.05,ey+s*.05,s*.025,0,TAU);c.fill();});}
  // nariz y boca
  c.fillStyle='#ff8fab';c.beginPath();c.moveTo(x-s*.07,y+s*.02);c.lineTo(x+s*.07,y+s*.02);c.lineTo(x,y+s*.09);c.closePath();c.fill();
  c.strokeStyle='#2d2840';c.lineWidth=s*.05;c.lineCap='round';c.beginPath();c.moveTo(x,y+s*.09);c.quadraticCurveTo(x-s*.07,y+s*.2,x-s*.15,y+s*.13);c.moveTo(x,y+s*.09);c.quadraticCurveTo(x+s*.07,y+s*.2,x+s*.15,y+s*.13);c.stroke();
  c.fillStyle='#ff9fbf';c.globalAlpha=.55;c.beginPath();c.ellipse(x-s*.52,y+s*.04,s*.12,s*.07,0,0,TAU);c.ellipse(x+s*.52,y+s*.04,s*.12,s*.07,0,0,TAU);c.fill();c.globalAlpha=1;
  c.strokeStyle='#2d284066';c.lineWidth=s*.03;[[-1,-.02],[-1,.08],[1,-.02],[1,.08]].forEach(([k,o])=>{c.beginPath();c.moveTo(x+k*s*.4,y+o*s);c.lineTo(x+k*s*.85,y+o*s-s*.05*(o<0?1:-1));c.stroke();});
  // patitas en la caja
  c.fillStyle=fur;[-1,1].forEach(k=>{c.beginPath();c.ellipse(x+k*s*.42,y+s*.6,s*.2,s*.15,0,0,TAU);c.fill();c.fillStyle='#ffb3c6';c.beginPath();c.arc(x+k*s*.42,y+s*.63,s*.06,0,TAU);c.fill();c.fillStyle=fur;});
  if(gold)crownP(c,x,y-s*.92,s*.3);
  if(sleepy){txt(c,'z',x+s*.75,y-s*.7-Math.sin(t*3)*3,s*.3,'#7b74a8');txt(c,'z',x+s*.95,y-s*.95-Math.sin(t*3+1)*3,s*.22,'#7b74a8');}
  if(happy)heartP(c,x+s*.75,y-s*.7,s*.18,'#ff6b9d');}
const SAYS={cat:['¡Miau!','¡Aquí!','nya~','prrr','¿Me viste?','¡Atrápame!','miau miau'],gold:['¡Soy de oro!','¡Brillo!'],sleepy:['zzz…','cinco minutitos…'],dog:['¡Guau!','grrr','¡Guau guau!'],duck:['cuac','¡cuac cuac!'],yarn:['¡Juega conmigo!'],fish:['¡Cómeme!','blub'],dona:['¡Tócame!']};
const pickSay=k=>Math.random()<.5?(SAYS[k]||[''])[rnd((SAYS[k]||['']).length)]:'';
G.games.catcats=cx=>{
  const goal=cx.opts.goal||55,TIME=cx.opts.time||45,PEN=cx.opts.pen||5;
  const CAT=new Set(['cat','gold','sleepy']),isCat=k=>CAT.has(k);
  let score=0,time=TIME,combo=0,spawnT=.5,escaped=0,said={},started=false,flyT=6,flyer=null,miss=0;const fl=floaters(),sp=sparks();
  const A=G.arena(cx,{title:'Gatitos traviesos',text:`Toca SOLO a los gatitos (de todos los colores, también los negros y los grises). Junta ${goal} pegatinas en ${TIME} segundos. El dorado vale 3 y el dormilón 2. Las rachas suman extra. Todo lo que no es gato quita ${PEN}: el perro, el pato de goma, el ovillo, el pescado… y yo, si me asomo. Tocar una caja vacía quita 1.`,btn:'¡A cazar pegatinas!',start:()=>{started=true;G.watch('start');},frame});
  const {W,H,c}=A,top=46,gw=W/3,gh=(H-top)/3;
  const holes=[...Array(9).keys()].map(i=>({x:(i%3)*gw+gw/2,y:top+(i/3|0)*gh+gh*.62,on:false,up:0,t:0,life:1,kind:'cat',v:0,hit:false}));if(window.__T)window.__T.st={holes,gh,gw,A,isCat,get score(){return score}};
  const say=()=>cx.say(`Pegatinas ${score}/${goal} · ${Math.ceil(time)} s${combo>=3?' · Racha '+combo:''}`);
  const NAME={dog:'¡Perro!',duck:'¡Pato de goma!',yarn:'¡Ovillo!',fish:'¡Pescado!',dona:'¡Era yo!'};
  A.cv.addEventListener('pointerdown',e=>{if(!A.on)return;const[x,y]=A.pt(e);let best=null,bd=1e9;const s0=Math.min(gw,gh)*.36;
    // el objetivo incluye su burbuja de texto: tocar el «¡Miau!» cuenta como tocar al gato
    holes.forEach(o=>{if(!o.on||o.hit||o.up<.3)return;const cy=o.y-gh*.25,inBody=Math.hypot(x-o.x,y-cy)<Math.min(gw,gh)*.58,inBubble=o.say&&Math.abs(x-o.x)<gw*.48&&y>o.y-s0*2.25-18&&y<o.y-s0*2.25+16;
      if(inBody||inBubble){const d=Math.hypot(x-o.x,y-cy);if(d<bd){bd=d;best=o;}}});
    if(!best){// solo es error tocar una caja vacía; tocar el fondo, la barra o los mensajes no cuenta
      const box=holes.find(o=>Math.abs(x-o.x)<s0*1.3&&y>o.y-s0*1.6&&y<o.y+s0*.95);
      if(box&&!box.on){score=Math.max(0,score-1);miss++;if(combo>=4)G.watch('combolost',{n:combo});combo=0;fl.add(box.x,box.y-gh*.3,'-1 vacía','#9a93c4');G.tone(220,.06,'square',.04);say();}
      return;}
    best.hit=true;best.t=Math.min(best.t,best.life);
    if(!isCat(best.kind)){score=Math.max(0,score-PEN);combo=0;G.sfx.bad();G.shake&&G.shake();fl.add(best.x,best.y-gh*.5,NAME[best.kind]+' −'+PEN,'#e8455a');G.watch(best.kind==='dog'?'dog':'decoy',{score,kind:best.kind});}
    else{const base=best.kind==='gold'?3:best.kind==='sleepy'?2:1,v=base+(combo>=10?2:combo>=5?1:0);score+=v;combo++;escaped=0;G.tone(620+Math.min(combo,14)*30,.07,'triangle',.1);sp.add(best.x,best.y-gh*.3,best.kind==='gold'?'#ffcf33':'#ff9fbf');fl.add(best.x,best.y-gh*.5,'+'+v,best.kind==='gold'?'#e0a100':'#ff6b9d');
      if(best.kind==='gold')G.watch('gold',{score});else if(best.kind==='sleepy')G.watch('sleepy');else G.watch('hit',{score,combo});
      if(combo===6)G.watch('combo',{n:combo});if(combo===12)G.watch('combo2',{n:combo});
      if(!said.half&&score>=goal/2){said.half=1;G.watch('half',{score,goal,time:Math.ceil(time)});}}
    // broma de DonaRta: no roba puntos; se mete en las cajas para confundirte un ratito
    if(score>=goal-8&&score<goal)G.prank(window.PRANKS.catcats,()=>{let n=0;holes.filter(o=>!o.on).slice(0,3).forEach(o=>{o.on=true;o.hit=false;o.up=0;o.t=0;o.kind='dona';o.say='¡Tócame!';o.life=1.1;n++;});});
    say();if(score>=goal){A.end();G.sfx.ok();setTimeout(cx.win,600);}});
  function drawDecoy(k,x,y,s,t){c.save();
    if(k==='duck'){const g=c.createRadialGradient(x-s*.2,y-s*.3,s*.1,x,y,s*.9);g.addColorStop(0,'#fff6a6');g.addColorStop(1,'#ffd23f');c.fillStyle=g;c.beginPath();c.ellipse(x,y+s*.25,s*.75,s*.5,0,0,TAU);c.fill();c.beginPath();c.arc(x+s*.15,y-s*.3,s*.42,0,TAU);c.fill();
      c.fillStyle='#ff8c2a';c.beginPath();c.ellipse(x+s*.55,y-s*.22,s*.26,s*.11,0,0,TAU);c.fill();c.fillStyle='#2d2840';c.beginPath();c.arc(x+s*.25,y-s*.38,s*.07,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+s*.27,y-s*.4,s*.025,0,TAU);c.fill();
      c.fillStyle='#ffc61a';c.beginPath();c.ellipse(x-s*.2,y+s*.15,s*.32,s*.18,-.4,0,TAU);c.fill();}
    else if(k==='yarn'){const g=c.createRadialGradient(x-s*.25,y-s*.3,s*.1,x,y,s*.8);g.addColorStop(0,'#ffc2dc');g.addColorStop(1,'#e8558f');c.fillStyle=g;c.beginPath();c.arc(x,y,s*.7,0,TAU);c.fill();
      c.strokeStyle='#ffffff88';c.lineWidth=s*.05;for(let i=0;i<5;i++){c.beginPath();c.ellipse(x,y,s*.68,s*(.15+i*.12),i*.6+t*.3,0,TAU);c.stroke();}
      c.strokeStyle='#e8558f';c.lineWidth=s*.06;c.beginPath();c.moveTo(x+s*.6,y+s*.3);c.quadraticCurveTo(x+s*1.1,y+s*.6,x+s*.9,y+s*.95);c.stroke();}
    else if(k==='fish'){c.translate(x,y);c.rotate(-.3+Math.sin(t*8)*.15);const g=c.createLinearGradient(0,-s*.4,0,s*.4);g.addColorStop(0,'#9fd8ff');g.addColorStop(1,'#3a8fd6');c.fillStyle=g;
      c.beginPath();c.ellipse(0,0,s*.75,s*.38,0,0,TAU);c.fill();c.beginPath();c.moveTo(-s*.6,0);c.lineTo(-s*1.05,-s*.35);c.lineTo(-s*1.05,s*.35);c.closePath();c.fill();
      c.fillStyle='#fff';c.beginPath();c.arc(s*.4,-s*.08,s*.12,0,TAU);c.fill();c.fillStyle='#2d2840';c.beginPath();c.arc(s*.43,-s*.08,s*.06,0,TAU);c.fill();
      c.strokeStyle='#2f78bd';c.lineWidth=s*.04;[-.1,.15,.4].forEach(k=>{c.beginPath();c.arc(k*s,0,s*.25,-.9,.9);c.stroke();});}
    else if(k==='dona'){// DonaRta asomándose: ratón gris con gorro navideño
      c.fillStyle='#d9d4ea';[-1,1].forEach(q=>{c.beginPath();c.arc(x+q*s*.62,y-s*.45,s*.36,0,TAU);c.fill();});c.fillStyle='#ffa3c0';[-1,1].forEach(q=>{c.beginPath();c.arc(x+q*s*.62,y-s*.45,s*.22,0,TAU);c.fill();});
      const g=c.createRadialGradient(x-s*.2,y-s*.3,s*.1,x,y,s*.85);g.addColorStop(0,'#f4f2fb');g.addColorStop(1,'#c9c3dc');c.fillStyle=g;c.beginPath();c.ellipse(x,y,s*.62,s*.58,0,0,TAU);c.fill();
      c.fillStyle='#fff';c.beginPath();c.ellipse(x,y+s*.2,s*.32,s*.22,0,0,TAU);c.fill();c.fillStyle='#ff5c8d';c.beginPath();c.ellipse(x,y+s*.08,s*.1,s*.07,0,0,TAU);c.fill();
      c.fillStyle='#2d2840';[-1,1].forEach(q=>{c.beginPath();c.arc(x+q*s*.22,y-s*.12,s*.07,0,TAU);c.fill();});
      c.strokeStyle='#2d2840';c.lineWidth=s*.05;c.beginPath();c.moveTo(x-s*.12,y+s*.3);c.quadraticCurveTo(x,y+s*.4,x+s*.15,y+s*.26);c.stroke();
      c.fillStyle='#e63950';c.beginPath();c.moveTo(x-s*.5,y-s*.42);c.quadraticCurveTo(x,y-s*1.2,x+s*.7,y-s*.75);c.lineTo(x+s*.5,y-s*.42);c.closePath();c.fill();c.fillStyle='#fff';rr(c,x-s*.55,y-s*.5,s*1.1,s*.16,s*.08);c.fill();c.beginPath();c.arc(x+s*.72,y-s*.75,s*.12,0,TAU);c.fill();}
    c.restore();}
  function drawDog(x,y,s){
    // orejas caídas
    c.fillStyle='#8a5a3c';c.beginPath();c.ellipse(x-s*.78,y+s*.05,s*.26,s*.5,.35,0,TAU);c.fill();c.beginPath();c.ellipse(x+s*.78,y+s*.05,s*.26,s*.5,-.35,0,TAU);c.fill();
    // cabeza
    const g=c.createRadialGradient(x-s*.25,y-s*.35,s*.1,x,y,s*.9);g.addColorStop(0,'#f7dfb6');g.addColorStop(1,'#e2b680');c.fillStyle=g;c.beginPath();c.ellipse(x,y,s*.78,s*.72,0,0,TAU);c.fill();
    // mancha en el ojo
    c.fillStyle='#c98f5e';c.beginPath();c.ellipse(x+s*.3,y-s*.18,s*.24,s*.2,.3,0,TAU);c.fill();
    // hocico
    c.fillStyle='#fff6ea';c.beginPath();c.ellipse(x,y+s*.3,s*.42,s*.3,0,0,TAU);c.fill();
    // nariz
    c.fillStyle='#3d3869';c.beginPath();c.ellipse(x,y+s*.14,s*.14,s*.1,0,0,TAU);c.fill();c.fillStyle='#ffffff99';c.beginPath();c.arc(x-s*.04,y+s*.11,s*.03,0,TAU);c.fill();
    // ojos enojados
    c.fillStyle='#3d3869';c.beginPath();c.arc(x-s*.3,y-s*.12,s*.08,0,TAU);c.arc(x+s*.3,y-s*.12,s*.08,0,TAU);c.fill();
    c.strokeStyle='#5a3a26';c.lineWidth=Math.max(2,s*.08);c.lineCap='round';c.beginPath();c.moveTo(x-s*.48,y-s*.34);c.lineTo(x-s*.16,y-s*.24);c.moveTo(x+s*.48,y-s*.34);c.lineTo(x+s*.16,y-s*.24);c.stroke();
    // boca gruñona con colmillitos
    c.strokeStyle='#3d3869';c.lineWidth=Math.max(1.6,s*.06);c.beginPath();c.moveTo(x-s*.2,y+s*.42);c.quadraticCurveTo(x,y+s*.32,x+s*.2,y+s*.42);c.stroke();
    c.fillStyle='#fff';c.beginPath();c.moveTo(x-s*.15,y+s*.38);c.lineTo(x-s*.1,y+s*.47);c.lineTo(x-s*.06,y+s*.36);c.fill();c.beginPath();c.moveTo(x+s*.15,y+s*.38);c.lineTo(x+s*.1,y+s*.47);c.lineTo(x+s*.06,y+s*.36);c.fill();
    // mejillas y collar rojo
    c.fillStyle='#ff9fbf';c.globalAlpha=.6;c.beginPath();c.ellipse(x-s*.5,y+s*.22,s*.1,s*.06,0,0,TAU);c.ellipse(x+s*.5,y+s*.22,s*.1,s*.06,0,0,TAU);c.fill();c.globalAlpha=1;
    c.fillStyle='#e8455a';rr(c,x-s*.5,y+s*.62,s,s*.14,s*.07);c.fill();c.fillStyle='#ffd166';c.beginPath();c.arc(x,y+s*.78,s*.09,0,TAU);c.fill();
    // "grr"
    txt(c,'grr',x+s*.95,y-s*.7,Math.max(10,s*.32),'#8a5a3c');}
  function frame(dt,t){
    const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ffe3ef');g.addColorStop(1,'#e3f0ff');c.fillStyle=g;c.fillRect(0,0,W,H);
    for(let i=0;i<9;i++){c.fillStyle='#ffffffaa';c.beginPath();c.arc((i*71+t*14)%(W+40)-20,(i*53+t*22)%H,2.2,0,TAU);c.fill();}
    if(A.on){time-=dt;const prog=clamp(1-time/TIME,0,1);spawnT-=dt;
      if(spawnT<=0){const free=holes.filter(o=>!o.on);const n=prog>.5&&Math.random()<.35?2:1;
        for(let k=0;k<n&&free.length;k++){const o=free.splice(rnd(free.length),1)[0],r=Math.random();o.on=true;o.hit=false;o.awake=false;o.up=0;o.t=0;
          const dec=.22+prog*.14;o.kind=r<.07?'gold':r<.07+dec?['dog','duck','yarn','fish','dog'][rnd(5)]:r<.17+dec?'sleepy':'cat';o.say=pickSay(o.kind);o.v=rnd(FUR.length);
          o.life=clamp(1.0-prog*.45,.52,1.0)*(o.kind==='gold'?.7:o.kind==='sleepy'?1.25:isCat(o.kind)?1:1.3);}
        spawnT=clamp(.5-prog*.22,.26,.5)*(.75+Math.random()*.5);}
      // distracción: cosas que cruzan la pantalla (no se tocan, solo despistan)
      flyT-=dt;if(flyT<=0&&!flyer){flyT=4+Math.random()*4;flyer={x:-60,y:top+gh*(.3+Math.random()*2),k:['balloon','bird','leaf'][rnd(3)],v:120+Math.random()*90,ph:Math.random()*6};}
      if(!said.t10&&time<=10){said.t10=1;G.watch('time10',{score,goal,left:goal-score});}
      if(time<=0){time=0;A.end();say();cx.lose('¡Se acabó el tiempo!',`Juntaste ${score} de ${goal}. Toca apenas asomen la cabeza y no pierdas tiempo con el perro.`);}
      if(Math.floor(time*4)!==Math.floor((time+dt)*4))say();}
    rr(c,12,12,W-24,14,7);c.fillStyle='#ffffffcc';c.fill();rr(c,12,12,(W-24)*clamp(time/TIME,0,1),14,7);c.fillStyle=time<10?'#ff6b9d':'#7fe0c0';c.fill();
    holes.forEach(o=>{const s=Math.min(gw,gh)*.36;
      c.fillStyle='#c69c74';rr(c,o.x-s*1.25,o.y-s*.3,s*2.5,s*.6,s*.3);c.fill();
      if(o.on){o.t+=dt;const tgt=o.hit?0:(o.t<o.life?1:0);o.up+=(tgt-o.up)*Math.min(1,dt*(o.hit?16:12));
        if(o.t>o.life+.25&&o.up<.05){o.on=false;if(!o.hit&&isCat(o.kind)&&A.on){combo=0;escaped++;if(escaped===4){G.watch('escape',{n:escaped});escaped=0;}}}
        c.save();c.beginPath();c.rect(o.x-s*1.4,o.y-s*3,s*2.8,s*3);c.clip();
        const yy=o.y+s*1.25-o.up*s*2.15,wob=Math.sin(t*14+o.x)*.04*o.up;c.translate(o.x,yy);c.rotate(wob);
        if(o.kind==='dog')drawDog(0,0,s*.95);else if(!isCat(o.kind))drawDecoy(o.kind,0,0,s*.95,t);
        else{if(o.kind==='gold'){c.shadowColor='#ffcf33';c.shadowBlur=18;}drawCat(c,0,0,s*1.05,o.v,{gold:o.kind==='gold',sleepy:o.kind==='sleepy',awake:o.awake,happy:o.hit},t);c.shadowBlur=0;}
        c.restore();
        if(o.say&&o.up>.75&&!o.hit){const bx=o.x,by=o.y-s*2.25;c.font=`900 ${Math.max(11,s*.34)}px Nunito,sans-serif`;const tw=c.measureText(o.say).width+14;c.fillStyle='#ffffffee';rr(c,bx-tw/2,by-12,tw,22,11);c.fill();c.beginPath();c.moveTo(bx-4,by+10);c.lineTo(bx+4,by+10);c.lineTo(bx,by+16);c.fill();txt(c,o.say,bx,by-1,Math.max(11,s*.34),isCat(o.kind)?'#e8455a':'#8a5a3c');}}
      const fg=c.createLinearGradient(0,o.y,0,o.y+s);fg.addColorStop(0,'#ffcfa0');fg.addColorStop(1,'#eaa877');c.fillStyle=fg;rr(c,o.x-s*1.3,o.y,s*2.6,s*.95,s*.35);c.fill();
      c.fillStyle='#e8455a';c.fillRect(o.x-s*.12,o.y,s*.24,s*.95);c.fillStyle='#ffffff66';rr(c,o.x-s*1.1,o.y+s*.12,s*.9,s*.16,s*.08);c.fill();});
    if(flyer){flyer.x+=flyer.v*dt;const fy=flyer.y+Math.sin(t*3+flyer.ph)*14;c.save();c.globalAlpha=.92;
      if(flyer.k==='balloon'){c.fillStyle='#ff6b9d';c.beginPath();c.ellipse(flyer.x,fy,18,22,0,0,TAU);c.fill();c.fillStyle='#ffffff88';c.beginPath();c.ellipse(flyer.x-6,fy-8,5,8,-.4,0,TAU);c.fill();c.strokeStyle='#8a7fb0';c.lineWidth=1.5;c.beginPath();c.moveTo(flyer.x,fy+22);c.quadraticCurveTo(flyer.x-8,fy+40,flyer.x+4,fy+58);c.stroke();}
      else if(flyer.k==='bird'){c.strokeStyle='#5a5480';c.lineWidth=4;c.lineCap='round';const w=Math.sin(t*14)*10;c.beginPath();c.moveTo(flyer.x-18,fy-w);c.quadraticCurveTo(flyer.x-8,fy-6,flyer.x,fy);c.quadraticCurveTo(flyer.x+8,fy-6,flyer.x+18,fy-w);c.stroke();}
      else{c.translate(flyer.x,fy);c.rotate(t*3);c.fillStyle='#ffb84d';c.beginPath();c.ellipse(0,0,14,7,0,0,TAU);c.fill();c.strokeStyle='#d98a1f';c.lineWidth=2;c.beginPath();c.moveTo(-14,0);c.lineTo(14,0);c.stroke();}
      c.restore();if(flyer.x>W+60)flyer=null;}
    sp.draw(c,dt);fl.draw(c,dt);}
  say();
};

/* ===== 2. HÁMSTER MARATONISTA (corredor con paisajes, agacharse y puntos de control) ===== */
const ZONES=[
  {name:'la Pradera Dulce',sky:['#bfe6ff','#fff0f6'],far:'#bfe8cf',ground:'#8fd6a8',stripe:'#7cc897',deco:'flower',types:['rock','pit','rock','pencil']},
  {name:'el Bosque Nevado',sky:['#d6e6ff','#f5f9ff'],far:'#e6eefc',ground:'#ffffff',stripe:'#dfe8f7',deco:'pine',types:['rock','double','snowball','pit','pencil']},
  {name:'el Pueblo Navideño',sky:['#2c2a6b','#7a5fc4'],far:'#4a3f8f',ground:'#e9e4ff',stripe:'#d3c9f7',deco:'house',types:['bird','rock','snowball','double','pit']},
  {name:'la Cumbre de Caramelo',sky:['#ffb3c6','#ffe3b8'],far:'#ff9fbf',ground:'#fff3f8',stripe:'#ffd1e0',deco:'cane',types:['bird','double','snowball','pit','pencil','bird']}];
const mix=(a,b,k)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('');};
G.games.runner=cx=>{
  const goal=cx.opts.goal||1000,LIVES=cx.opts.lives||3,HARD=!!cx.opts.hard,CP=250,zl=goal/ZONES.length;
  let start=cx.opts.from||0;
  let x=78,y=0,vy=0,jumps=0,dist=start,speed=230,lives=LIVES,inv=0,obs=[],seeds=[],stars=[],nextObs=420,nextSeed=200,seedsN=0,t0=0,slide=0,squash=0,star=0,lastZone=-1,lastCP=start,dust=[],started=false,swipe=null,falling=0;
  const fl=floaters(),sp=sparks();
  const A=G.arena(cx,{title:'Hámster maratonista',text:`Toca para saltar, y otra vez en el aire para doble salto. Desliza el dedo hacia abajo para agacharte bajo los pájaros. Corre ${goal} metros por cuatro paisajes.${start?` Empiezas desde el punto de control de ${start} m.`:''}`,btn:start?'¡Seguir corriendo!':'¡A correr!',start:()=>{started=true;G.watch('start');},frame,minH:330});
  const {W,H,c}=A,GY=H-74;y=GY;
  const say=()=>cx.say(`${Math.floor(dist)}/${goal} m · Vidas ${hearts(lives,LIVES)} · Semillas ${seedsN}${star>0?' · Estrella':''}`);
  const jump=()=>{if(!A.on||falling)return;slide=0;if(y>=GY-1){vy=-610;jumps=1;squash=-.25;G.tone(520,.08,'triangle',.08);}else if(jumps<2){vy=-530;jumps=2;G.tone(720,.08,'triangle',.08);sp.add(x,y-10,'#ffffff',8);G.watch('dbl');}};
  const duck=()=>{if(!A.on||falling)return;if(y<GY-1){vy=Math.max(vy,520);}slide=.65;G.tone(300,.06,'sine',.06);};
  if(window.__T)window.__T.st={get obs(){return obs},get x(){return x},get y(){return y},GY,get vy(){return vy},get jumps(){return jumps},jump,duck,get dist(){return dist},get speed(){return speed},get on(){return A.on},get lives(){return lives},get W(){return W}};
  A.cv.addEventListener('pointerdown',e=>{e.preventDefault();swipe={y:e.clientY,t:performance.now(),done:false};});
  A.cv.addEventListener('pointermove',e=>{if(swipe&&!swipe.done&&e.clientY-swipe.y>28){swipe.done=true;duck();}});
  A.cv.addEventListener('pointerup',()=>{if(swipe&&!swipe.done)jump();swipe=null;});
  const kd=e=>{if(e.code==='Space'||e.key==='ArrowUp'){e.preventDefault();jump();}if(e.key==='ArrowDown'){e.preventDefault();duck();}};addEventListener('keydown',kd);cx.on(()=>removeEventListener('keydown',kd));
  const zoneAt=m=>Math.min(ZONES.length-1,Math.floor(m/zl));
  function spawnObs(){const prog=dist/goal,Z=ZONES[zoneAt(dist)],k=Z.types[rnd(Z.types.length)];
    if(k==='double'){obs.push({x:W+20,w:26,h:26,k:'rock'});obs.push({x:W+20+118+rnd(26),w:26,h:30,k:'rock'});}
    else if(k==='pit')obs.push({x:W+20,w:70+rnd(24),h:0,k:'pit'});
    else if(k==='bird')obs.push({x:W+20,w:34,h:22,k:'bird',fy:GY-46});
    else if(k==='snowball')obs.push({x:W+20,w:30,h:30,k:'snow',vx:90+rnd(60)});
    else if(k==='pencil')obs.push({x:W+20,w:20,h:52,k:'pencil'});
    else obs.push({x:W+20,w:30,h:28,k:'rock'});
    nextObs=clamp((HARD?380:440)-prog*140,HARD?230:270,460)+Math.random()*170;}
  function hurt(msg,kind){if(inv>0||star>0)return;lives--;inv=1.4;G.sfx.bad();fl.add(x,y-56,msg,'#ff6b9d');G.watch('hit',{kind:kind||(msg==='¡Al pozo!'?'pit':'')});say();
    if(lives<=0){A.end();const cp=lastCP;
      cx.lose('El hámster se cansó',`Llegaste a ${Math.floor(dist)} m. ${cp?`Tu último punto de control fue a los ${cp} m.`:'Todavía no llegaste a ningún punto de control.'}`,()=>mountFrom(0),
        {retryLabel:'Empezar desde el inicio',buttons:[...(cp?[[`Volver al punto de control (${cp} m)`,'primary',()=>mountFrom(cp)]]:[]),['Ya no puedo: dame el regalo','ghost sm',()=>cx.trap()]]});}}
  function mountFrom(m){A.stop();document.querySelectorAll('.veil.lose').forEach(e=>e.remove());cx.host.innerHTML='';G.games.runner(Object.assign({},cx,{opts:Object.assign({},cx.opts,{from:m})}));}
  function hamster(px,py){const blinkInv=inv>0&&Math.floor(inv*12)%2;
    const air=py<GY-1,sl=slide>0,ph=t0*17,bob=air?0:Math.abs(Math.sin(ph))*2.2;
    // sombra en el suelo
    const hgt=clamp((GY-py)/120,0,1);c.fillStyle=`rgba(40,30,70,${.22*(1-hgt*.7)})`;c.beginPath();c.ellipse(px,GY+2,24*(1-hgt*.4),5*(1-hgt*.4),0,0,TAU);c.fill();
    if(blinkInv)return;
    c.save();c.translate(px,py-bob);
    const sx=sl?1.28:1+(squash<0?-squash*.5:squash*.35),sy=sl?.6:1-(squash<0?-squash*.8:squash*.45)+(air?.05:0);
    c.scale(sx,sy);if(air)c.rotate(clamp(vy/1800,-.25,.3));
    if(star>0){c.shadowColor=`hsl(${(t0*400)%360},90%,65%)`;c.shadowBlur=22;}
    // patas: marcha de cuatro patas con articulación (muslo + pata)
    const leg=(hx,hy,phase,front,far)=>{const sw=air?(front?-.9:.9):sl?(front?-1.2:1.2):Math.sin(ph+phase)*.9;const lift=air?0:Math.max(0,Math.sin(ph+phase))*4;
      const kx=hx+Math.sin(sw)*7,ky=hy+7-lift*.5,fx2=kx+Math.sin(sw*.6+.3)*5,fy2=hy+13-lift;
      c.strokeStyle=far?'#c97a3a':'#e08f4a';c.lineWidth=far?6:7;c.lineCap='round';c.beginPath();c.moveTo(hx,hy);c.lineTo(kx,ky);c.lineTo(fx2,fy2);c.stroke();
      c.fillStyle=far?'#e8a9a0':'#ffc2b8';c.beginPath();c.ellipse(fx2+2,fy2+1,4.2,2.6,0,0,TAU);c.fill();};
    leg(-11,-10,Math.PI,false,true);leg(9,-10,0,true,true);
    // cola
    c.fillStyle='#f4c38a';c.beginPath();c.ellipse(-24,-16,4,3,-.5,0,TAU);c.fill();
    // cuerpo con volumen
    const bg=c.createRadialGradient(-4,-30,4,0,-18,30);bg.addColorStop(0,'#ffd9a8');bg.addColorStop(.55,'#f2a95e');bg.addColorStop(1,'#c9773a');
    c.fillStyle=bg;c.beginPath();c.ellipse(0,-19,24,17,0,0,TAU);c.fill();
    // pancita
    const pg=c.createRadialGradient(6,-12,2,6,-12,14);pg.addColorStop(0,'#fffaf2');pg.addColorStop(1,'#f6e2c8');c.fillStyle=pg;c.beginPath();c.ellipse(7,-12,13,9,0,0,TAU);c.fill();
    // cabeza
    const hg=c.createRadialGradient(10,-34,3,13,-28,20);hg.addColorStop(0,'#ffe0b8');hg.addColorStop(.6,'#f4ad62');hg.addColorStop(1,'#d0803f');
    c.fillStyle=hg;c.beginPath();c.ellipse(13,-27,15,13,.15,0,TAU);c.fill();
    // cachetes
    c.fillStyle='#fff3e2';c.beginPath();c.ellipse(19,-21,8,6.5,0,0,TAU);c.fill();
    // orejas
    c.fillStyle='#d9823a';c.beginPath();c.ellipse(4,-38,5.5,6.5,-.4,0,TAU);c.fill();c.fillStyle='#ffb8c6';c.beginPath();c.ellipse(4.5,-37.5,3,4,-.4,0,TAU);c.fill();
    c.fillStyle='#d9823a';c.beginPath();c.ellipse(15,-40,5,6,.2,0,TAU);c.fill();c.fillStyle='#ffb8c6';c.beginPath();c.ellipse(15,-39.5,2.6,3.6,.2,0,TAU);c.fill();
    // ojo con brillo
    const blink=Math.sin(t0*2.6)>.97;
    if(blink){c.strokeStyle='#2b2438';c.lineWidth=2;c.beginPath();c.moveTo(16,-29);c.lineTo(22,-29);c.stroke();}
    else{c.fillStyle='#1d1830';c.beginPath();c.ellipse(19,-29,3.4,4,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(20.2,-30.4,1.3,0,TAU);c.fill();c.globalAlpha=.6;c.beginPath();c.arc(18,-27.5,.7,0,TAU);c.fill();c.globalAlpha=1;}
    // nariz que se mueve y bigotes
    const tw=Math.sin(t0*12)*.6;c.fillStyle='#ff7a93';c.beginPath();c.ellipse(27.5,-24+tw,2.4,1.9,0,0,TAU);c.fill();
    c.strokeStyle='#8a5a3c88';c.lineWidth=1;[[-1],[0],[1]].forEach(([k])=>{c.beginPath();c.moveTo(25,-22+k*1.5);c.lineTo(34,-24+k*3.5);c.stroke();});
    c.fillStyle='#ff9fbf';c.globalAlpha=.55;c.beginPath();c.ellipse(17,-21,4,2.4,0,0,TAU);c.fill();c.globalAlpha=1;
    // gorro navideño con pompón que rebota
    c.fillStyle='#e8455a';c.beginPath();c.moveTo(2,-37);c.quadraticCurveTo(10,-58-bob,26,-46);c.lineTo(22,-38);c.closePath();c.fill();
    c.fillStyle='#fff';rr(c,0,-40,24,5,2.5);c.fill();c.beginPath();c.arc(27,-46+Math.sin(ph)*1.5,3.6,0,TAU);c.fill();
    // patas cercanas (delante del cuerpo)
    leg(-6,-8,Math.PI*.5,false,false);leg(13,-8,Math.PI*1.5,true,false);
    c.restore();}
  function deco(Z,off,t){c.fillStyle=Z.far;
    if(Z.deco==='flower'||Z.deco==='pine'){c.beginPath();c.moveTo(0,GY);for(let i=0;i<=W;i+=10)c.lineTo(i,GY-40-Math.sin((i+off*.35)/70)*22);c.lineTo(W,GY);c.fill();}
    if(Z.deco==='pine'){for(let i=0;i<6;i++){const px=((i*90-off*.6)%(W+90)+W+90)%(W+90)-45;c.fillStyle='#7cc79a';c.beginPath();c.moveTo(px,GY-70);c.lineTo(px-18,GY-20);c.lineTo(px+18,GY-20);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(px,GY-70);c.lineTo(px-7,GY-52);c.lineTo(px+7,GY-52);c.fill();c.fillStyle='#8a5a3c';c.fillRect(px-3,GY-20,6,12);}}
    if(Z.deco==='house'){for(let i=0;i<4;i++){const px=((i*130-off*.5)%(W+130)+W+130)%(W+130)-65,hh=40+(i%2)*14;c.fillStyle='#5a4aa0';c.fillRect(px-26,GY-hh,52,hh);c.fillStyle='#e8455a';c.beginPath();c.moveTo(px-32,GY-hh);c.lineTo(px,GY-hh-24);c.lineTo(px+32,GY-hh);c.fill();
      c.fillStyle='#ffd166';c.fillRect(px-14,GY-hh+12,10,10);c.fillRect(px+4,GY-hh+12,10,10);for(let k=0;k<6;k++){c.fillStyle=['#ff6b8a','#7fe0c0','#ffd166'][k%3];c.globalAlpha=.6+.4*Math.sin(t*4+k+i);c.beginPath();c.arc(px-28+k*11,GY-hh-2+Math.sin(k)*2,2.4,0,TAU);c.fill();c.globalAlpha=1;}}
      for(let i=0;i<24;i++){c.fillStyle='#ffffffaa';c.beginPath();c.arc((i*61)%W,(i*37+t*30)%(GY-40),1.4,0,TAU);c.fill();}}
    if(Z.deco==='cane'){for(let i=0;i<5;i++){const px=((i*110-off*.55)%(W+110)+W+110)%(W+110)-55;c.lineWidth=8;c.lineCap='round';c.strokeStyle='#fff';c.beginPath();c.moveTo(px,GY);c.lineTo(px,GY-60);c.arc(px+12,GY-60,12,Math.PI,0);c.stroke();c.strokeStyle='#e8455a';c.setLineDash([6,6]);c.stroke();c.setLineDash([]);}}
    if(Z.deco==='flower'){for(let i=0;i<8;i++){const px=((i*70-off)%(W+70)+W+70)%(W+70)-35;flowerP(c,px,GY+16,5,i%2?'#ffb3d9':'#fff');}}}
  function frame(dt,t){t0=t;const zi=zoneAt(dist),Z=ZONES[zi],Zn=ZONES[Math.min(ZONES.length-1,zi+1)],k=clamp(((dist%zl)/zl-.88)/.12,0,1);
    const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,mix(Z.sky[0],Zn.sky[0],k));g.addColorStop(1,mix(Z.sky[1],Zn.sky[1],k));c.fillStyle=g;c.fillRect(0,0,W,H);
    const off=dist*10;
    if(zi<2){c.fillStyle='#ffffffcc';for(let i=0;i<4;i++){const cx0=((i*150-off*.15)%(W+120)+W+120)%(W+120)-60;c.beginPath();c.arc(cx0,50+i*18,16,0,TAU);c.arc(cx0+18,44+i*18,20,0,TAU);c.arc(cx0+38,52+i*18,14,0,TAU);c.fill();}}
    if(zi===1){for(let i=0;i<30;i++){c.fillStyle='#fff';c.beginPath();c.arc((i*47+t*20)%W,(i*29+t*40)%GY,1.6,0,TAU);c.fill();}}
    deco(Z,off,t);
    c.fillStyle=mix(Z.ground,Zn.ground,k);c.fillRect(0,GY,W,H-GY);c.fillStyle=Z.stripe;for(let i=0;i<W+40;i+=40)c.fillRect(i-(off%40),GY+12,20,6);
    // pozos
    obs.forEach(o=>{if(o.k==='pit'){c.fillStyle='#3d386955';c.fillRect(o.x,GY,o.w,H-GY);c.fillStyle='#2c2850';c.fillRect(o.x+4,GY+4,o.w-8,H-GY);}});
    if(A.on){const prog=dist/goal;speed=(230+prog*150)*(HARD?1.15:1);const mv=speed*dt;dist+=mv/10;
      slide=Math.max(0,slide-dt);squash+=(0-squash)*Math.min(1,dt*10);star=Math.max(0,star-dt);
      const overPit=obs.some(o=>o.k==='pit'&&x>o.x+8&&x<o.x+o.w-8);
      vy+=1750*dt;y+=vy*dt;
      if(y>=GY&&!overPit&&!falling){if(vy>300){squash=.35;for(let i=0;i<5;i++)dust.push({x:x-10+Math.random()*20,y:GY,vx:-40-Math.random()*60,vy:-30-Math.random()*40,l:.5});}y=GY;vy=0;jumps=0;}
      if(y>GY+6&&!falling){falling=1;hurt('¡Al pozo!');}
      if(falling&&y>H+30){falling=0;y=GY-120;vy=0;inv=Math.max(inv,1.2);obs=obs.filter(o=>o.k!=='pit'||o.x>x+40);}
      inv=Math.max(0,inv-dt);nextObs-=mv;if(nextObs<=0)spawnObs();
      nextSeed-=mv;if(nextSeed<=0){if(Math.random()<.05)stars.push({x:W+20,y:GY-90});else seeds.push({x:W+20,y:GY-30-rnd(100)});nextSeed=110+rnd(190);}
      const hh=slide>0?20:38;
      obs.forEach(o=>{o.x-=mv+(o.vx||0)*dt;if(o.k==='pit'||o.hitDone)return;
        const top=o.k==='bird'?o.fy-o.h/2:GY-o.h,bot=o.k==='bird'?o.fy+o.h/2:GY;
        if(x+13>o.x&&x-15<o.x+o.w&&y-hh<bot&&y>top+4){o.hitDone=true;hurt(o.k==='bird'?'¡Pájaro!':'¡Auch!',o.k);}});
      seeds.forEach(s=>{s.x-=mv;if(!s.got&&Math.hypot(s.x-x,s.y-(y-20))<26){s.got=true;seedsN++;G.tone(880,.05,'sine',.08);if(seedsN%10===0){G.watch('seed10');if(lives<LIVES){lives++;fl.add(x,y-60,'+1 vida','#ff6b9d');}}say();}});
      stars.forEach(s=>{s.x-=mv;if(!s.got&&Math.hypot(s.x-x,s.y-(y-20))<30){s.got=true;star=4.5;G.sfx.ok();G.watch('star');fl.add(x,y-60,'¡Estrella!','#ffcf33');}});
      obs=obs.filter(o=>o.x>-120);seeds=seeds.filter(s=>s.x>-20&&!s.got);stars=stars.filter(s=>s.x>-20&&!s.got);
      if(zi!==lastZone){if(lastZone>=0||start){G.watch('zone',{z:Z.name});cx.toast('Llegaste a '+Z.name);}lastZone=zi;}
      const cpNow=Math.floor(dist/CP)*CP;if(cpNow>lastCP&&cpNow<goal){lastCP=cpNow;G.sfx.ok();G.watch('cp',{m:cpNow});fl.add(x+40,GY-90,'Punto de control','#2f9e63');}
      if(Math.floor(dist/10)!==Math.floor((dist-mv/10)/10))say();
      if(dist>=goal*.88&&dist<goal*.95)G.prank(window.PRANKS.runner,()=>{obs.push({x:W+20,w:26,h:26,k:'rock'},{x:W+150,w:80,h:0,k:'pit'},{x:W+330,w:34,h:22,k:'bird',fy:GY-46});nextObs=520;});
      if(dist>=goal){A.end();G.sfx.ok();say();setTimeout(cx.win,700);}}
    // banderas de control
    for(let m=CP;m<goal;m+=CP){const fx=x+(m-dist)*10;if(fx<-20||fx>W+20)continue;c.fillStyle='#3d3869';c.fillRect(fx,GY-70,3,70);c.fillStyle=m<=lastCP?'#2f9e63':'#e8455a';c.beginPath();c.moveTo(fx+3,GY-70);c.lineTo(fx+26,GY-62);c.lineTo(fx+3,GY-54);c.fill();}
    obs.forEach(o=>{if(o.k==='rock'){c.fillStyle='#b8b3d6';rr(c,o.x,GY-o.h,o.w,o.h,10);c.fill();c.fillStyle='#3d3869';c.beginPath();c.arc(o.x+o.w*.35,GY-o.h*.55,2,0,TAU);c.arc(o.x+o.w*.65,GY-o.h*.55,2,0,TAU);c.fill();}
      else if(o.k==='pencil'){c.fillStyle='#ffd166';c.fillRect(o.x,GY-o.h+10,o.w,o.h-10);c.fillStyle='#ff9fbf';c.fillRect(o.x,GY-o.h+10,o.w,8);c.fillStyle='#f3c9a6';c.beginPath();c.moveTo(o.x,GY-o.h+10);c.lineTo(o.x+o.w/2,GY-o.h-4);c.lineTo(o.x+o.w,GY-o.h+10);c.fill();}
      else if(o.k==='snow'){c.save();c.translate(o.x+o.w/2,GY-o.h/2);c.rotate(-t*8);c.fillStyle='#fff';c.strokeStyle='#b8d6ff';c.lineWidth=2;c.beginPath();c.arc(0,0,o.w/2,0,TAU);c.fill();c.stroke();c.strokeStyle='#d6e6ff';c.beginPath();c.moveTo(-8,0);c.lineTo(8,0);c.stroke();c.restore();}
      else if(o.k==='bird'){const fy=o.fy+Math.sin(t*6+o.x/30)*3,wing=Math.sin(t*16)*8;c.fillStyle='#8fd0ff';c.beginPath();c.ellipse(o.x+17,fy,15,10,0,0,TAU);c.fill();c.fillStyle='#6fb3e6';c.beginPath();c.moveTo(o.x+12,fy-2);c.lineTo(o.x+20,fy-12-wing);c.lineTo(o.x+26,fy-2);c.fill();
        c.fillStyle='#ffb347';c.beginPath();c.moveTo(o.x+2,fy);c.lineTo(o.x-6,fy+3);c.lineTo(o.x+2,fy+5);c.fill();c.fillStyle='#3d3869';c.beginPath();c.arc(o.x+8,fy-3,2,0,TAU);c.fill();}});
    seeds.forEach(s=>{c.save();c.translate(s.x,s.y);c.rotate(t*3);c.fillStyle='#5a4632';c.beginPath();c.ellipse(0,0,4,7,0,0,TAU);c.fill();c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.moveTo(0,-5);c.lineTo(0,5);c.stroke();c.restore();});
    stars.forEach(s=>{c.save();c.translate(s.x,s.y);c.rotate(t*2);c.fillStyle='#ffcf33';c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5,r=i%2?6:14;c.lineTo(Math.sin(a)*r,-Math.cos(a)*r);}c.fill();c.restore();});
    dust.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;c.globalAlpha=Math.max(0,p.l*2);c.fillStyle='#ffffff';c.beginPath();c.arc(p.x,p.y,3,0,TAU);c.fill();c.globalAlpha=1;});dust=dust.filter(p=>p.l>0);
    if(A.on&&y>=GY-1&&Math.random()<.25)dust.push({x:x-14,y:GY-2,vx:-60,vy:-10,l:.3});
    hamster(x,y);
    rr(c,12,12,W-24,10,5);c.fillStyle='#ffffffcc';c.fill();rr(c,12,12,(W-24)*clamp(dist/goal,0,1),10,5);c.fillStyle='#ff9fbf';c.fill();
    for(let m=CP;m<goal;m+=CP){c.fillStyle=m<=lastCP?'#2f9e63':'#3d386955';c.beginPath();c.arc(12+(W-24)*m/goal,17,3.5,0,TAU);c.fill();}
    if(A.on&&dist-start<40){txt(c,'Toca: saltar · Desliza abajo: agacharte',W/2,40,12,ZONES[zi].deco==='house'?'#ffffffcc':'#3d3869aa');}
    if(flyer){flyer.x+=flyer.v*dt;const fy=flyer.y+Math.sin(t*3+flyer.ph)*14;c.save();c.globalAlpha=.92;
      if(flyer.k==='balloon'){c.fillStyle='#ff6b9d';c.beginPath();c.ellipse(flyer.x,fy,18,22,0,0,TAU);c.fill();c.fillStyle='#ffffff88';c.beginPath();c.ellipse(flyer.x-6,fy-8,5,8,-.4,0,TAU);c.fill();c.strokeStyle='#8a7fb0';c.lineWidth=1.5;c.beginPath();c.moveTo(flyer.x,fy+22);c.quadraticCurveTo(flyer.x-8,fy+40,flyer.x+4,fy+58);c.stroke();}
      else if(flyer.k==='bird'){c.strokeStyle='#5a5480';c.lineWidth=4;c.lineCap='round';const w=Math.sin(t*14)*10;c.beginPath();c.moveTo(flyer.x-18,fy-w);c.quadraticCurveTo(flyer.x-8,fy-6,flyer.x,fy);c.quadraticCurveTo(flyer.x+8,fy-6,flyer.x+18,fy-w);c.stroke();}
      else{c.translate(flyer.x,fy);c.rotate(t*3);c.fillStyle='#ffb84d';c.beginPath();c.ellipse(0,0,14,7,0,0,TAU);c.fill();c.strokeStyle='#d98a1f';c.lineWidth=2;c.beginPath();c.moveTo(-14,0);c.lineTo(14,0);c.stroke();}
      c.restore();if(flyer.x>W+60)flyer=null;}
    sp.draw(c,dt);fl.draw(c,dt);}
  say();
};

/* ===== 6. CUENTAS A SU RANURA ===== */
G.games.beads=cx=>{
  const goal=cx.opts.goal||24,LIVES=cx.opts.lives||3,COLS=4,COL=['#ff8fb6','#ffd166','#7fe0c0','#b8a1ff'];
  let slots=[0,1,2,3],beads=[],score=0,lives=LIVES,spawnT=.3,shuf=0;const fl=floaters(),sp=sparks();
  const A=G.arena(cx,{emoji:'',title:'Cuentas a su ranura',text:`Toca a la izquierda o derecha para mover la cuenta que va más abajo. Cada cuenta debe caer en la ranura de su color. Llena ${goal}. Cada 6 aciertos las ranuras cambian de lugar.`,btn:'¡A ordenar!',frame});
  const {W,H,c}=A,cw=W/COLS,SY=H-64;
  const say=()=>cx.say(`Cuentas ${score}/${goal} · Vidas ${hearts(lives,LIVES)}`);
  const lowest=()=>beads.filter(b=>!b.done).sort((a,b)=>b.y-a.y)[0];
  A.cv.addEventListener('pointerdown',e=>{if(!A.on)return;const b=lowest();if(!b)return;const[x]=A.pt(e);const d=x<W/2?-1:1;const nc=clamp(b.col+d,0,COLS-1);if(nc!==b.col){b.col=nc;G.sfx.tap();}});
  const kd=e=>{const b=lowest();if(!b||!A.on)return;if(e.key==='ArrowLeft')b.col=clamp(b.col-1,0,COLS-1);if(e.key==='ArrowRight')b.col=clamp(b.col+1,0,COLS-1);};addEventListener('keydown',kd);cx.on(()=>removeEventListener('keydown',kd));
  function frame(dt,t){
    const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#f3edff');g.addColorStop(1,'#ffeef6');c.fillStyle=g;c.fillRect(0,0,W,H);
    for(let i=1;i<COLS;i++){c.strokeStyle='#e6defa';c.lineWidth=2;c.setLineDash([6,8]);c.beginPath();c.moveTo(i*cw,40);c.lineTo(i*cw,SY);c.stroke();c.setLineDash([]);}
    if(A.on){const prog=score/goal;spawnT-=dt;
      if(spawnT<=0){const rain=Math.random()<.08;beads.push({col:rnd(COLS),x:0,y:-16,k:rain?-1:rnd(4),v:95+prog*95+Math.random()*20});spawnT=clamp(1.7-prog*.8,.85,1.7);}
      beads.forEach(b=>{if(b.done)return;b.y+=b.v*dt;
        if(b.y>=SY){b.done=true;const ok=b.k<0||slots[b.col]===b.k;const bx=b.col*cw+cw/2;
          if(ok){score++;G.tone(700+score*12,.08,'triangle',.1);sp.add(bx,SY,b.k<0?'#ffcf33':COL[b.k]);fl.add(bx,SY-30,'+1');
            if(score%6===0&&score<goal){shuf=1;G.watch('shuffle');const o=slots.slice();do{slots=shuffle(slots);}while(slots.every((v,i)=>v===o[i]));cx.toast(' ¡Las ranuras cambiaron!');}}
          else{lives--;G.sfx.bad();G.watch('wrong');fl.add(bx,SY-30,'¡Ups!','#7b74a8');}
          if(score===goal-3)G.prank(window.PRANKS.beads,()=>{const o=slots.slice();do{slots=shuffle(slots);}while(slots.every((v,i)=>v===o[i]));shuf=1.5;beads.forEach(bb=>bb.v*=1.35);});
          say();if(score>=goal){A.end();G.sfx.ok();setTimeout(cx.win,600);}else if(lives<=0){A.end();cx.lose('Se regaron las cuentas','Mueve primero la cuenta más baja (la que brilla). Mira las ranuras antes de que caiga.');}}});
      beads=beads.filter(b=>!b.done);}
    shuf=Math.max(0,shuf-dt*1.5);
    slots.forEach((k,i)=>{const x=i*cw+6,y=SY+6+Math.sin(shuf*10+i)*shuf*6;rr(c,x,y,cw-12,48,16);c.fillStyle=COL[k];c.fill();c.fillStyle='#ffffff66';rr(c,x+8,y+6,cw-28,8,4);c.fill();
      rr(c,x+cw/2-22,y+16,32,22,11);c.fillStyle='#ffffffaa';c.fill();});
    const lw=lowest();
    beads.forEach(b=>{b.x+=((b.col*cw+cw/2)-b.x||0)*(b.x?Math.min(1,dt*18):1);if(!b.x)b.x=b.col*cw+cw/2;const r=Math.min(cw*.28,20);
      if(b===lw){c.strokeStyle='#ff6b9d';c.lineWidth=3;c.beginPath();c.arc(b.x,b.y,r+6+Math.sin(t*10)*2,0,TAU);c.stroke();}
      const gr=c.createRadialGradient(b.x-r*.3,b.y-r*.3,2,b.x,b.y,r);
      if(b.k<0){gr.addColorStop(0,'#fff');gr.addColorStop(1,`hsl(${(t*200)%360},90%,70%)`);}else{gr.addColorStop(0,'#fff');gr.addColorStop(1,COL[b.k]);}
      c.fillStyle=gr;c.beginPath();c.arc(b.x,b.y,r,0,TAU);c.fill();c.fillStyle='#3d386955';c.beginPath();c.arc(b.x,b.y,r*.22,0,TAU);c.fill();});
    txt(c,'◀ toca aquí',W*.25,22,12,'#b4aed6');txt(c,'toca aquí ▶',W*.75,22,12,'#b4aed6');
    if(flyer){flyer.x+=flyer.v*dt;const fy=flyer.y+Math.sin(t*3+flyer.ph)*14;c.save();c.globalAlpha=.92;
      if(flyer.k==='balloon'){c.fillStyle='#ff6b9d';c.beginPath();c.ellipse(flyer.x,fy,18,22,0,0,TAU);c.fill();c.fillStyle='#ffffff88';c.beginPath();c.ellipse(flyer.x-6,fy-8,5,8,-.4,0,TAU);c.fill();c.strokeStyle='#8a7fb0';c.lineWidth=1.5;c.beginPath();c.moveTo(flyer.x,fy+22);c.quadraticCurveTo(flyer.x-8,fy+40,flyer.x+4,fy+58);c.stroke();}
      else if(flyer.k==='bird'){c.strokeStyle='#5a5480';c.lineWidth=4;c.lineCap='round';const w=Math.sin(t*14)*10;c.beginPath();c.moveTo(flyer.x-18,fy-w);c.quadraticCurveTo(flyer.x-8,fy-6,flyer.x,fy);c.quadraticCurveTo(flyer.x+8,fy-6,flyer.x+18,fy-w);c.stroke();}
      else{c.translate(flyer.x,fy);c.rotate(t*3);c.fillStyle='#ffb84d';c.beginPath();c.ellipse(0,0,14,7,0,0,TAU);c.fill();c.strokeStyle='#d98a1f';c.lineWidth=2;c.beginPath();c.moveTo(-14,0);c.lineTo(14,0);c.stroke();}
      c.restore();if(flyer.x>W+60)flyer=null;}
    sp.draw(c,dt);fl.draw(c,dt);}
  say();
};

/* ===== 7. DULCERÍA DERRETIDA (combina 3) ===== */
G.m3={
  KINDS:6,
  make(R,C){let g;do{g=Array.from({length:R},()=>Array.from({length:C},()=>rnd(this.KINDS)));}while(this.find(g).length||!this.hasMove(g));return g;},
  find(g){const R=g.length,C=g[0].length,runs=[];
    for(let r=0;r<R;r++){let s=0;for(let c=1;c<=C;c++){if(c<C&&g[r][c]===g[r][s]&&g[r][c]>=0)continue;if(c-s>=3)runs.push({r,c:s,len:c-s,hz:true});s=c;}}
    for(let c=0;c<C;c++){let s=0;for(let r=1;r<=R;r++){if(r<R&&g[r][c]===g[s][c]&&g[r][c]>=0)continue;if(r-s>=3)runs.push({r:s,c,len:r-s,hz:false});s=r;}}
    return runs;},
  hasMove(g){const R=g.length,C=g[0].length;for(let r=0;r<R;r++)for(let c=0;c<C;c++)for(const[a,b]of[[0,1],[1,0]]){const y=r+a,x=c+b;if(y>=R||x>=C)continue;
    [g[r][c],g[y][x]]=[g[y][x],g[r][c]];const ok=this.find(g).length>0;[g[r][c],g[y][x]]=[g[y][x],g[r][c]];if(ok)return true;}return false;},
  clearSet(g,runs){const R=g.length,C=g[0].length,s=new Set();runs.forEach(u=>{for(let k=0;k<u.len;k++)s.add(u.hz?u.r*C+u.c+k:(u.r+k)*C+u.c);
    if(u.len>=4){if(u.hz)for(let x=0;x<C;x++)s.add(u.r*C+x);else for(let y=0;y<R;y++)s.add(y*C+u.c);}});return s;}
};
G.games.match3=cx=>{
  const R=8,C=7,goal=cx.opts.goal||1500,MOVES=cx.opts.moves||22,EM=['','','','','',''];
  let g=G.m3.make(R,C),tiles=[],score=0,moves=MOVES,busy=false,drag=null,sel=null,chain=0,started=false;const fl=floaters(),sp=sparks();
  const A=G.arena(cx,{emoji:'',title:'Chocolatería derretida',text:`Desliza un chocolate hacia su vecino para hacer filas de 3 o más. ¡Cuatro seguidos explotan toda la línea! Llega a ${goal} puntos en ${MOVES} movimientos.`,btn:'¡A derretir chocolates!',start:()=>{started=true;},frame,minH:360});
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
    if(score>=goal){A.end();G.sfx.ok();setTimeout(cx.win,700);return;}
    if(moves<=0){A.end();cx.lose('Se derritió todo',`Hiciste ${score} de ${goal}. Busca hacer filas de 4: explotan la línea completa y dan muchos puntos.`);return;}
    if(!G.m3.hasMove(g)){cx.toast('Sin jugadas: ¡revolviendo dulces!');do{const fl2=g.flat();const sh=shuffle(fl2);for(let r=0;r<R;r++)for(let cc=0;cc<C;cc++){g[r][cc]=sh[r*C+cc];T(r,cc).k=g[r][cc];}}while(G.m3.find(g).length||!G.m3.hasMove(g));}}
  async function resolve(){for(;;){const runs=G.m3.find(g);if(!runs.length)return;chain++;const set=G.m3.clearSet(g,runs);
      const pts=set.size*10*chain;score+=pts;const big=runs.some(u=>u.len>=4);
      let mx=0,my=0;set.forEach(i=>{const t=tiles[i];t.pop=1;mx+=t.x;my+=t.y;sp.add(t.x+s/2,t.y+s/2,['#a0522d','#ff6b9d','#e0b080','#ff9fe0','#c9b8ff','#ffb86b'][t.k],5);});
      fl.add(mx/set.size+s/2,my/set.size,`+${pts}${chain>1?' x'+chain:''}`,big?'#ff6b9d':'#3d3869');
      G.tone(520+chain*90,.12,'triangle',.1);if(chain>1)G.watch('cascade');else if(big)G.watch('line');if(big){G.tone(260,.25,'square',.06);G.shake();cx.toast(chain>1?'¡Cascada dulce!':'¡Línea explosiva!');}
      say();await G.sleep(230);
      set.forEach(i=>{g[i/C|0][i%C]=-1;});
      for(let cc=0;cc<C;cc++){let w=R-1;for(let r=R-1;r>=0;r--){if(g[r][cc]>=0){if(w!==r){g[w][cc]=g[r][cc];tiles[w*C+cc]=tiles[r*C+cc];g[r][cc]=-1;}w--;}}
        for(let r=w,n=1;r>=0;r--,n++){g[r][cc]=rnd(G.m3.KINDS);tiles[r*C+cc]={k:g[r][cc],x:ox+cc*s,y:oy-n*s,sc:1,pop:0};}}
      await G.sleep(260);}}
  function frame(dt,t){
    const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#ffe9f2');bg.addColorStop(1,'#f0e6ff');c.fillStyle=bg;c.fillRect(0,0,W,H);
    rr(c,12,12,W-24,12,6);c.fillStyle='#ffffffcc';c.fill();rr(c,12,12,(W-24)*clamp(score/goal,0,1),12,6);c.fillStyle='#ff8fb6';c.fill();
    txt(c,`${moves} movimientos`,W/2,36,13,'#7b74a8');
    rr(c,ox-6,oy-6,s*C+12,s*R+12,18);c.fillStyle='#ffffffb0';c.fill();
    for(let r=0;r<R;r++)for(let cc=0;cc<C;cc++){if((r+cc)%2){c.fillStyle='#f6efff';c.fillRect(ox+cc*s,oy+r*s,s,s);}}
    c.save();rr(c,ox-6,oy-6,s*C+12,s*R+12,18);c.clip();
    for(let r=0;r<R;r++)for(let cc=0;cc<C;cc++){const tl=T(r,cc);if(!tl)continue;const tx=ox+cc*s,ty=oy+r*s;tl.x+=(tx-tl.x)*Math.min(1,dt*16);tl.y+=(ty-tl.y)*Math.min(1,dt*13);
      let sc=1;if(tl.pop>0){tl.pop=Math.max(0,tl.pop-dt*4.5);sc=tl.pop;}
      const isSel=sel&&sel[0]===r&&sel[1]===cc;if(isSel)sc=1.12+Math.sin(t*10)*.05;
      if(sc<=0.02)continue;c.save();c.translate(tl.x+s/2,tl.y+s/2);c.scale(sc,sc);
      if(isSel){c.fillStyle='#ffd6e7';c.beginPath();c.arc(0,0,s*.48,0,TAU);c.fill();}
      G.candy(c,tl.k,0,0,s);c.restore();}
    c.restore();sp.draw(c,dt);fl.draw(c,dt);}
  say();
};

/* ===== 13. ROMPE LAS MÁSCARAS (bola y barra) ===== */
G.games.breakout=cx=>{
  const LIVES=cx.opts.lives||4;
  let lives=LIVES,balls=[],pw=0,wide=0,bricks=[],drops=[],started=false,stuck=true,px=0;const fl=floaters(),sp=sparks();
  const A=G.arena(cx,{emoji:'',title:'Rompe las máscaras',text:'Arrastra el dedo para mover la barra y suelta para lanzar la bola. Rompe todas las máscaras y atrapa los poderes: amarillo agranda la barra, azul suma bolas y rosado da una vida.',btn:'¡A romper!',start:()=>{started=true;},frame,minH:380});
  const {W,H,c}=A,PY=H-34,COLS=7,ROWS=6,bw=(W-20)/COLS,bh=22,COLC=['#ff8fb6','#ffb86b','#ffd166','#7fe0c0','#8fd0ff','#b8a1ff'];px=W/2;
  for(let r=0;r<ROWS;r++)for(let cc=0;cc<COLS;cc++){const tough=(r===0||(r===2&&cc%2===0));bricks.push({x:10+cc*bw,y:48+r*(bh+6),w:bw-6,h:bh,hp:tough?2:1,col:COLC[r],pw:Math.random()<.16?['wide','multi','life'][rnd(3)]:null});}
  const total=bricks.length;
  const say=()=>cx.say(`Quedan ${bricks.length} de ${total} · Vidas ${hearts(lives,LIVES)}`);
  const pwW=()=>wide>0?120:80;
  const newBall=()=>({x:px,y:PY-12,vx:0,vy:0,r:7});
  balls=[newBall()];
  if(window.__T)window.__T.st={get balls(){return balls},get px(){return px},set px(v){px=v},A,launch:()=>launch(),PY,get drops(){return drops},get bricks(){return bricks}};const launch=()=>{if(!stuck||!A.on)return;stuck=false;const b=balls[0];const a=-Math.PI/2+(Math.random()-.5)*.6;b.vx=Math.cos(a)*300;b.vy=Math.sin(a)*300;G.tone(600,.06,'triangle',.08);};
  A.cv.addEventListener('pointerdown',e=>{A.cv.setPointerCapture(e.pointerId);px=clamp(A.pt(e)[0],pwW()/2,W-pwW()/2);});
  A.cv.addEventListener('pointermove',e=>{px=clamp(A.pt(e)[0],pwW()/2,W-pwW()/2);});
  A.cv.addEventListener('pointerup',launch);
  const kd=e=>{if(e.key==='ArrowLeft')px=clamp(px-40,pwW()/2,W-pwW()/2);if(e.key==='ArrowRight')px=clamp(px+40,pwW()/2,W-pwW()/2);if(e.code==='Space')launch();};addEventListener('keydown',kd);cx.on(()=>removeEventListener('keydown',kd));
  function mask(b){const x=b.x+b.w/2,y=b.y+b.h/2;c.fillStyle='#fff';c.beginPath();c.ellipse(x-b.w*.16,y,b.w*.14,b.h*.28,0,0,TAU);c.ellipse(x+b.w*.16,y,b.w*.14,b.h*.28,0,0,TAU);c.fill();
    c.fillStyle='#3d3869';c.beginPath();c.arc(x-b.w*.16,y,2.5,0,TAU);c.arc(x+b.w*.16,y,2.5,0,TAU);c.fill();
    const hr=Math.min(b.h*.2,6),hy=y-b.h*.02;c.fillStyle='#ff3d6e';c.beginPath();c.moveTo(x,hy+hr);c.bezierCurveTo(x-hr*1.4,hy,x-hr*.9,hy-hr*1.1,x,hy-hr*.35);c.bezierCurveTo(x+hr*.9,hy-hr*1.1,x+hr*1.4,hy,x,hy+hr);c.fill();}
  function frame(dt,t){
    const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#2f2a6b');bg.addColorStop(1,'#7a5fc4');c.fillStyle=bg;c.fillRect(0,0,W,H);
    for(let i=0;i<20;i++){c.fillStyle='#ffffff55';c.beginPath();c.arc((i*53)%W,(i*97+t*8)%H,1.3,0,TAU);c.fill();}
    wide=Math.max(0,wide-dt);const PW=pwW();px=clamp(px,PW/2,W-PW/2);
    if(A.on){
      balls.forEach(b=>{if(stuck){b.x=px;b.y=PY-12;return;}
        const steps=3;for(let k=0;k<steps;k++){b.x+=b.vx*dt/steps;b.y+=b.vy*dt/steps;
          if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx);}if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx);}if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy);}
          if(b.vy>0&&b.y+b.r>=PY&&b.y<PY+10&&Math.abs(b.x-px)<PW/2+b.r){const off=(b.x-px)/(PW/2),sp0=Math.min(430,Math.hypot(b.vx,b.vy)*1.01);const a=-Math.PI/2+off*1.05;b.vx=Math.cos(a)*sp0;b.vy=Math.sin(a)*sp0;b.y=PY-b.r;G.tone(420,.04,'sine',.07);}
          for(const br of bricks){if(br.dead)continue;const nx=clamp(b.x,br.x,br.x+br.w),ny=clamp(b.y,br.y,br.y+br.h);if(Math.hypot(b.x-nx,b.y-ny)>b.r)continue;
            const ox2=Math.min(b.x+b.r-br.x,br.x+br.w-(b.x-b.r)),oy2=Math.min(b.y+b.r-br.y,br.y+br.h-(b.y-b.r));if(ox2<oy2)b.vx*=-1;else b.vy*=-1;
            br.hp--;if(br.hp<=0){br.dead=true;sp.add(br.x+br.w/2,br.y+br.h/2,br.col,10);G.tone(700+rnd(300),.06,'triangle',.08);if(br.pw)drops.push({x:br.x+br.w/2,y:br.y,k:br.pw});}else G.tone(300,.05,'square',.05);break;}}
        if(b.y>H+20)b.lost=true;});
      const before=bricks.length;bricks=bricks.filter(b=>!b.dead);if(bricks.length!==before){say();if(before>total/2&&bricks.length<=total/2)G.watch('half');}
      balls=balls.filter(b=>!b.lost);
      if(!balls.length){lives--;G.sfx.bad();G.watch('lost');say();if(lives<=0){A.end();cx.lose('Se escapó la bola','Pega con la orilla de la barra para darle ángulo. Atrapa los para tener más bolas.');}else{balls=[newBall()];stuck=true;fl.add(W/2,H/2,'Toca para lanzar','#fff');}}
      drops.forEach(d=>{d.y+=140*dt;if(!d.got&&d.y>PY-10&&d.y<PY+12&&Math.abs(d.x-px)<PW/2+10){d.got=true;G.sfx.ok();G.watch('power');
        if(d.k==='wide'){wide=12;fl.add(d.x,PY-30,'¡Barra grande!','#ffd166');}else if(d.k==='life'){lives=Math.min(LIVES+2,lives+1);fl.add(d.x,PY-30,'+1','#ff8fb6');say();}
        else{const b0=balls[0]||newBall();for(let k=0;k<2;k++){const a=-Math.PI/2+(k?.5:-.5);balls.push({x:b0.x,y:b0.y,vx:Math.cos(a)*300,vy:Math.sin(a)*300,r:7});}fl.add(d.x,PY-30,'¡Más bolas!','#8fd0ff');}}});
      drops=drops.filter(d=>!d.got&&d.y<H+20);
      if(bricks.length&&bricks.length<=3)G.prank(window.PRANKS.breakout,()=>{for(let cc=1;cc<6;cc++)bricks.push({x:10+cc*bw,y:48+2*(bh+6),w:bw-6,h:bh,hp:1,col:'#ff6b8a',pw:null});say();});
      if(!bricks.length){A.end();G.sfx.ok();setTimeout(cx.win,700);}}
    bricks.forEach(b=>{rr(c,b.x,b.y,b.w,b.h,8);c.fillStyle=b.hp>1?'#ffffff':b.col;c.fill();if(b.hp>1){c.strokeStyle=b.col;c.lineWidth=3;c.stroke();}mask(b);if(b.pw){txt(c,'•',b.x+b.w-7,b.y+6,12,'#fff');}});
    drops.forEach(d=>{const col={wide:'#ffd166',multi:'#8fd0ff',life:'#ff8fb6'}[d.k];rr(c,d.x-16,d.y-11,32,22,11);c.fillStyle=col;c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke();if(d.k==='life')heartP(c,d.x,d.y,6,'#fff');else if(d.k==='wide')txt(c,'+',d.x,d.y+1,18,'#fff');else{c.fillStyle='#fff';[-7,0,7].forEach(o=>{c.beginPath();c.arc(d.x+o,d.y,3,0,TAU);c.fill();});}});
    const PW2=pwW();rr(c,px-PW2/2,PY,PW2,12,6);const pg=c.createLinearGradient(0,PY,0,PY+12);pg.addColorStop(0,'#fff');pg.addColorStop(1,'#ffb3cc');c.fillStyle=pg;c.fill();
    balls.forEach(b=>{c.fillStyle='#fff';c.shadowColor='#ffd6e7';c.shadowBlur=12;c.beginPath();c.arc(b.x,b.y,b.r,0,TAU);c.fill();c.shadowBlur=0;});
    if(stuck&&A.on)txt(c,'Toca para lanzar',W/2,PY-40,14,'#ffffffcc');
    if(flyer){flyer.x+=flyer.v*dt;const fy=flyer.y+Math.sin(t*3+flyer.ph)*14;c.save();c.globalAlpha=.92;
      if(flyer.k==='balloon'){c.fillStyle='#ff6b9d';c.beginPath();c.ellipse(flyer.x,fy,18,22,0,0,TAU);c.fill();c.fillStyle='#ffffff88';c.beginPath();c.ellipse(flyer.x-6,fy-8,5,8,-.4,0,TAU);c.fill();c.strokeStyle='#8a7fb0';c.lineWidth=1.5;c.beginPath();c.moveTo(flyer.x,fy+22);c.quadraticCurveTo(flyer.x-8,fy+40,flyer.x+4,fy+58);c.stroke();}
      else if(flyer.k==='bird'){c.strokeStyle='#5a5480';c.lineWidth=4;c.lineCap='round';const w=Math.sin(t*14)*10;c.beginPath();c.moveTo(flyer.x-18,fy-w);c.quadraticCurveTo(flyer.x-8,fy-6,flyer.x,fy);c.quadraticCurveTo(flyer.x+8,fy-6,flyer.x+18,fy-w);c.stroke();}
      else{c.translate(flyer.x,fy);c.rotate(t*3);c.fillStyle='#ffb84d';c.beginPath();c.ellipse(0,0,14,7,0,0,TAU);c.fill();c.strokeStyle='#d98a1f';c.lineWidth=2;c.beginPath();c.moveTo(-14,0);c.lineTo(14,0);c.stroke();}
      c.restore();if(flyer.x>W+60)flyer=null;}
    sp.draw(c,dt);fl.draw(c,dt);}
  say();
};

/* ===== 18. EL ESCUDO VALIENTE ===== */
G.games.shield=cx=>{
  const goal=cx.opts.goal||35,LIVES=cx.opts.lives||4;
  let dir=0,blocked=0,lives=LIVES,shots=[],spawnT=1,inv=0,swing=0,started=false;const fl=floaters(),sp=sparks();
  const A=G.arena(cx,{emoji:'',title:'El escudo valiente',text:`Los ataques llegan desde arriba, abajo, izquierda y derecha. Toca hacia ese lado para girar tu escudo. Bloquea ${goal}. Un círculo rosado aparece justo por donde viene cada ataque.`,btn:'¡En guardia!',start:()=>{started=true;},frame,minH:360});
  const {W,H,c}=A,CX=W/2,CY=H/2+10,RAD=Math.min(W,H)/2-20,V=[[0,-1],[1,0],[0,1],[-1,0]];
  const say=()=>cx.say(`${blocked}/${goal} bloqueados · Vidas ${hearts(lives,LIVES)}`);
  const setDir=(x,y)=>{const dx=x-CX,dy=y-CY;dir=Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0);swing=1;G.tone(380,.04,'triangle',.06);};if(window.__T)window.__T.st={get shots(){return shots},CX,CY,A,setDir};
  A.cv.addEventListener('pointerdown',e=>{if(A.on)setDir(...A.pt(e));});
  const kd=e=>{const m={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3}[e.key];if(m!==undefined&&A.on){dir=m;swing=1;}};addEventListener('keydown',kd);cx.on(()=>removeEventListener('keydown',kd));
  function frame(dt,t){
    const bg=c.createRadialGradient(CX,CY,20,CX,CY,Math.max(W,H));bg.addColorStop(0,'#d9f7e3');bg.addColorStop(1,'#8fd6a8');c.fillStyle=bg;c.fillRect(0,0,W,H);
    for(let i=0;i<16;i++){const a=i/16*TAU,x=CX+Math.cos(a)*(RAD+6),y=CY+Math.sin(a)*(RAD+6);flowerP(c,x,y,7,i%2?'#ffb3d9':'#ffffff');}
    c.strokeStyle='#ffffff88';c.lineWidth=2;c.setLineDash([4,8]);V.forEach(([a,b])=>{c.beginPath();c.moveTo(CX+a*40,CY+b*40);c.lineTo(CX+a*RAD,CY+b*RAD);c.stroke();});c.setLineDash([]);
    if(A.on){const prog=blocked/goal;spawnT-=dt;
      if(spawnT<=0){const d=rnd(4),sp0=150+prog*130;shots.push({d,r:RAD+10,v:sp0,warn:.55,k:Math.random()<.12?'fire':'arrow'});
        if(prog>.35&&Math.random()<.3){let d2=(d+1+rnd(3))%4;shots.push({d:d2,r:RAD+10+90,v:sp0,warn:.55,k:'arrow'});}
        spawnT=clamp(1.25-prog*.6,.6,1.25)*(.8+Math.random()*.4);}
      inv=Math.max(0,inv-dt);
      shots.forEach(s=>{if(s.warn>0){s.warn-=dt;return;}s.r-=s.v*dt;
        if(s.r<=46&&!s.done){s.done=true;const[a,b]=V[s.d],x=CX+a*46,y=CY+b*46;
          if(s.d===dir){blocked++;if(blocked===10)G.watch('b10');if(blocked===20)G.watch('b20');G.tone(980,.06,'square',.07);sp.add(x,y,'#ffe066',10);fl.add(x,y-14,blocked%10===0?'¡Diez seguidos!':'¡Bloqueado!','#e0a100');}
          else{lives--;G.sfx.bad();G.watch('hit');inv=.6;fl.add(x,y-14,'¡Ay!','#ff6b9d');}
          if(blocked===goal-4)G.prank(window.PRANKS.shield,()=>{[0,2,1,3].forEach((dd,i)=>shots.push({d:dd,r:RAD+10+i*70,v:190,warn:.45,k:'arrow'}));});
          say();if(blocked>=goal){A.end();G.sfx.ok();setTimeout(cx.win,700);}else if(lives<=0){A.end();cx.lose('Te dieron','Mira el círculo rosado: aparece por donde va a llegar el ataque. Gira el escudo apenas lo veas.');}}});
      shots=shots.filter(s=>!s.done);}
    shots.forEach(s=>{const[a,b]=V[s.d];
      if(s.warn>0){const x=CX+a*(RAD-8),y=CY+b*(RAD-8),k=1-s.warn/.55;c.globalAlpha=clamp(k*1.6,0,1);c.fillStyle='#ff6b9d';c.beginPath();c.arc(x,y,9+k*5,0,TAU);c.fill();txt(c,'!',x,y+1,15,'#fff');c.globalAlpha=1;return;}
      const x=CX+a*s.r,y=CY+b*s.r;c.save();c.translate(x,y);c.rotate(Math.atan2(-b,-a));
      if(s.k==='fire'){c.fillStyle='#ff8a5c';c.beginPath();c.arc(0,0,9,0,TAU);c.fill();c.fillStyle='#ffd166';c.beginPath();c.arc(-2,0,5,0,TAU);c.fill();}
      else{c.strokeStyle='#8a6a4a';c.lineWidth=3;c.beginPath();c.moveTo(-22,0);c.lineTo(6,0);c.stroke();c.fillStyle='#9aa5b8';c.beginPath();c.moveTo(12,0);c.lineTo(2,-6);c.lineTo(2,6);c.fill();c.fillStyle='#ff9fbf';c.beginPath();c.moveTo(-22,0);c.lineTo(-28,-6);c.lineTo(-18,0);c.lineTo(-28,6);c.fill();}
      c.restore();});
    // héroe: pollito caballero
    const bl=inv>0&&Math.floor(inv*20)%2;
    if(!bl){c.fillStyle='#fff3b0';c.beginPath();c.arc(CX,CY,26,0,TAU);c.fill();c.fillStyle='#9fe3b8';c.beginPath();c.arc(CX,CY-4,27,Math.PI*1.05,Math.PI*1.95);c.fill();
      c.fillStyle='#3d3869';c.beginPath();c.arc(CX-8,CY+2,3,0,TAU);c.arc(CX+8,CY+2,3,0,TAU);c.fill();c.fillStyle='#ffb347';c.beginPath();c.moveTo(CX-4,CY+8);c.lineTo(CX+4,CY+8);c.lineTo(CX,CY+13);c.fill();
      c.fillStyle='#ffb3cc';c.beginPath();c.ellipse(CX-15,CY+9,4,2.5,0,0,TAU);c.ellipse(CX+15,CY+9,4,2.5,0,0,TAU);c.fill();}
    swing=Math.max(0,swing-dt*5);
    c.save();c.translate(CX,CY);c.rotate(dir*Math.PI/2);c.translate(0,-46-swing*6);
    c.fillStyle='#6fa8ff';c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(-22,-6);c.quadraticCurveTo(0,-14,22,-6);c.lineTo(18,6);c.quadraticCurveTo(0,14,-18,6);c.closePath();c.fill();c.stroke();
    c.fillStyle='#ffd166';c.beginPath();c.moveTo(0,-7);c.lineTo(5,1);c.lineTo(-5,1);c.fill();c.restore();
    if(flyer){flyer.x+=flyer.v*dt;const fy=flyer.y+Math.sin(t*3+flyer.ph)*14;c.save();c.globalAlpha=.92;
      if(flyer.k==='balloon'){c.fillStyle='#ff6b9d';c.beginPath();c.ellipse(flyer.x,fy,18,22,0,0,TAU);c.fill();c.fillStyle='#ffffff88';c.beginPath();c.ellipse(flyer.x-6,fy-8,5,8,-.4,0,TAU);c.fill();c.strokeStyle='#8a7fb0';c.lineWidth=1.5;c.beginPath();c.moveTo(flyer.x,fy+22);c.quadraticCurveTo(flyer.x-8,fy+40,flyer.x+4,fy+58);c.stroke();}
      else if(flyer.k==='bird'){c.strokeStyle='#5a5480';c.lineWidth=4;c.lineCap='round';const w=Math.sin(t*14)*10;c.beginPath();c.moveTo(flyer.x-18,fy-w);c.quadraticCurveTo(flyer.x-8,fy-6,flyer.x,fy);c.quadraticCurveTo(flyer.x+8,fy-6,flyer.x+18,fy-w);c.stroke();}
      else{c.translate(flyer.x,fy);c.rotate(t*3);c.fillStyle='#ffb84d';c.beginPath();c.ellipse(0,0,14,7,0,0,TAU);c.fill();c.strokeStyle='#d98a1f';c.lineWidth=2;c.beginPath();c.moveTo(-14,0);c.lineTo(14,0);c.stroke();}
      c.restore();if(flyer.x>W+60)flyer=null;}
    sp.draw(c,dt);fl.draw(c,dt);}
  say();
};
})();
