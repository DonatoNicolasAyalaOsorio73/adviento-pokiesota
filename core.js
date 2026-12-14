/* Utilidades compartidas por todos los retos */
(function(){
'use strict';
const G=window.G={games:{}};

G.$=(s,r=document)=>r.querySelector(s);
G.h=function(tag,props,...kids){
  const e=document.createElement(tag);
  if(props)for(const k in props){const v=props[k];
    if(k==='class')e.className=v;
    else if(k==='style')e.style.cssText=v;
    else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);
    else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v);}
  for(const kid of kids.flat(9)){if(kid==null||kid===false)continue;e.append(kid.nodeType?kid:document.createTextNode(kid));}
  return e;
};
const NS='http://www.w3.org/2000/svg';
G.svg=function(tag,attrs,...kids){
  const e=document.createElementNS(NS,tag);
  if(attrs)for(const k in attrs)e.setAttribute(k,attrs[k]);
  for(const kid of kids.flat(9)){if(kid==null)continue;e.append(kid.nodeType?kid:document.createTextNode(kid));}
  return e;
};
G.shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
G.rnd=(n)=>Math.floor(Math.random()*n);
G.pick=a=>a[Math.floor(Math.random()*a.length)];
G.clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
G.sleep=ms=>new Promise(r=>setTimeout(r,ms));
G.DIR={U:[-1,0],D:[1,0],L:[0,-1],R:[0,1]};

/* ---------- Sonido (se crea con el primer toque) ---------- */
let ac=null;G.muted=false;
function audio(){
  if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();}catch(e){ac=null;}}
  if(ac&&ac.state==='suspended')ac.resume();
  return ac;
}
G.audio=audio;
G.tone=function(f,d=0.12,type='sine',vol=0.14,when=0){
  if(G.muted)return;const a=audio();if(!a)return;
  const t=a.currentTime+when,o=a.createOscillator(),g=a.createGain();
  o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
  o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+0.03);
};
G.sfx={
  tap:()=>G.tone(540,.05,'triangle',.07),
  ok:()=>{G.tone(660,.1,'triangle',.11);G.tone(880,.14,'triangle',.11,.08);},
  bad:()=>G.tone(190,.2,'sawtooth',.07),
  pop:()=>G.tone(880,.07,'sine',.09),
  win:()=>[523,659,784,1047,1319].forEach((f,i)=>G.tone(f,.26,'triangle',.13,i*.1)),
  vib:(n=12)=>{try{navigator.vibrate&&navigator.vibrate(n);}catch(e){}}
};

/* ---------- Entrada direccional ---------- */
G.bindSwipe=function(el,cb,min=22){
  let s=null;el.style.touchAction='none';
  const dn=e=>{s=[e.clientX,e.clientY];};
  const up=e=>{if(!s)return;const dx=e.clientX-s[0],dy=e.clientY-s[1];s=null;
    if(Math.max(Math.abs(dx),Math.abs(dy))<min)return;
    cb(Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U'));};
  const cn=()=>{s=null;};
  el.addEventListener('pointerdown',dn);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',cn);
  return()=>{el.removeEventListener('pointerdown',dn);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',cn);};
};
G.bindKeys=function(cb){
  const m={ArrowUp:'U',ArrowDown:'D',ArrowLeft:'L',ArrowRight:'R',w:'U',s:'D',a:'L',d:'R'};
  const f=e=>{if(m[e.key]){e.preventDefault();cb(m[e.key]);}};
  addEventListener('keydown',f);return()=>removeEventListener('keydown',f);
};
const ARROW={U:'M12 19V6M6 11l6-6 6 6',D:'M12 5v13M6 13l6 6 6-6',L:'M19 12H6M11 6l-6 6 6 6',R:'M5 12h13M13 6l6 6-6 6'};
G.dpad=function(cb,{repeat=true}={}){
  const box=G.h('div',{class:'dpad'});const timers=new Set();
  for(const d of['U','L','D','R']){
    const b=G.h('button',{class:d.toLowerCase(),'aria-label':{U:'Arriba',D:'Abajo',L:'Izquierda',R:'Derecha'}[d]});
    b.append(G.svg('svg',{viewBox:'0 0 24 24',fill:'none',stroke:'#3d3869','stroke-width':'2.8','stroke-linecap':'round','stroke-linejoin':'round'},G.svg('path',{d:ARROW[d]})));
    let t=null,t2=null;
    const stop=()=>{clearTimeout(t2);clearInterval(t);timers.delete(t);timers.delete(t2);};
    b.addEventListener('pointerdown',e=>{e.preventDefault();cb(d);if(repeat){t2=setTimeout(()=>{t=setInterval(()=>cb(d),115);timers.add(t);},260);timers.add(t2);}});
    ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,stop));
    box.append(b);
  }
  box._stop=()=>timers.forEach(t=>{clearInterval(t);clearTimeout(t);});
  return box;
};

/* ---------- Dibujo de gatos para las pegatinas ---------- */
G.catFace=function(i){
  const furs=['#f4a259','#9aa5b8','#fff1e6','#4a4e69','#e07a5f','#81b29a','#ffd166','#c9a0b0','#8f7fa8','#7fcdd8','#f2cc8f','#cdb4db','#b5e48c','#ff9fb2','#d9a066'];
  const fur=furs[i%furs.length],f=i%5;
  const dark=['#3a2e39','#2d3047'][i%2];
  let extra='';
  if(f===0)extra='<path d="M18 22l-3-9 9 5zM46 22l3-9-9 5z" fill="none"/><ellipse cx="22" cy="41" rx="4" ry="2.6" fill="#ff9fb2" opacity=".8"/><ellipse cx="42" cy="41" rx="4" ry="2.6" fill="#ff9fb2" opacity=".8"/>';
  if(f===1)extra='<path d="M44 14l8-5v11zM44 14l-8-5v11z" fill="#ff6b9d"/><circle cx="44" cy="14" r="2.6" fill="#b82547"/>';
  if(f===2)extra='<g fill="none" stroke="'+dark+'" stroke-width="2"><circle cx="24" cy="33" r="6.5"/><circle cx="40" cy="33" r="6.5"/><path d="M30.5 33h3"/></g>';
  if(f===3)extra='<path d="M32 4l8 15H24z" fill="#6fbcff"/><circle cx="32" cy="4" r="3" fill="#fff"/><path d="M26 15h12" stroke="#fff" stroke-width="2"/>';
  if(f===4)extra='<g stroke="'+dark+'" stroke-width="2.4" stroke-linecap="round"><path d="M28 15v6M32 14v7M36 15v6"/></g>';
  const eyes=f===2?'':'<circle cx="24" cy="33" r="3" fill="'+dark+'"/><circle cx="40" cy="33" r="3" fill="'+dark+'"/><circle cx="25" cy="32" r="1" fill="#fff"/><circle cx="41" cy="32" r="1" fill="#fff"/>';
  const eyes2=f===2?'<circle cx="24" cy="33" r="2" fill="'+dark+'"/><circle cx="40" cy="33" r="2" fill="'+dark+'"/>':'';
  return '<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M10 28L12 8l16 11zM54 28L52 8 36 19z" fill="'+fur+'"/><path d="M14 24l1-9 8 6zM50 24l-1-9-8 6z" fill="#ff9fb2" opacity=".8"/><ellipse cx="32" cy="36" rx="23" ry="20" fill="'+fur+'"/>'+eyes+eyes2+'<path d="M29 41h6l-3 3z" fill="'+dark+'"/><path d="M32 44v2.5M32 46.5q-3 3-6 1M32 46.5q3 3 6 1" fill="none" stroke="'+dark+'" stroke-width="1.5" stroke-linecap="round"/><g stroke="'+dark+'" stroke-width="1" opacity=".55"><path d="M8 40l9 1M8 45l9-2M56 40l-9 1M56 45l-9-2"/></g>'+extra+'</svg>';
};
})();

/* ===== Calidad automática según el teléfono =====
   Empieza según la memoria y los núcleos del equipo y baja sola si los cuadros tardan. */
(function(){const mem=navigator.deviceMemory||4,cores=navigator.hardwareConcurrency||4,small=Math.min(screen.width,screen.height)<=430;
  let lvl=(mem<=2||cores<=2)?0:(mem<=4&&cores<=4)?1:2;try{const f=localStorage.getItem('adv26q2');if(f!==null)lvl=+f;}catch(e){}
  const Q=G.Q={get lvl(){return lvl;},
    pr:()=>Math.min(devicePixelRatio||1,[1.5,1.75,2][lvl]),
    shadow:()=>lvl>0,map:()=>[256,512,1024][lvl],aa:()=>lvl>1,
    soft:()=>lvl>1,
    down(){if(lvl>0){lvl--;try{localStorage.setItem('adv26q2',String(lvl));}catch(e){}return true;}return false;},
    // vigila los cuadros de un bucle y avisa cuando hay que bajar la calidad
    meter(onDown){let ema=16,n=0,cool=0;return dt=>{ema=ema*.92+dt*1000*.08;n++;if(cool>0){cool--;return;}if(n>90&&ema>30){n=0;cool=120;if(Q.down())onDown&&onDown(lvl);}};}};
})();

/* Espacio real libre dentro del escenario (descontando márgenes), para que ningún tablero se salga */
G.avail=()=>{const st=document.getElementById('stage');if(!st||!st.clientWidth)return{w:Math.min(innerWidth,560)-44,h:innerHeight-330};
  const cs=getComputedStyle(st),px=v=>parseFloat(v)||0;// se dejan 7 px por lado para el aro decorativo del tablero
  return{w:Math.floor(st.clientWidth-px(cs.paddingLeft)-px(cs.paddingRight)-14),h:Math.floor(st.clientHeight-px(cs.paddingTop)-px(cs.paddingBottom)-14)};};
