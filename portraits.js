/* ===== Retratos de los personajes que hablan =====
   Cada personaje que dice algo en un diálogo aparece con su retrato: los animalitos y hadas se
   pintan con el mismo motor 3D de juguete de las aventuras; Don Quesito y Don Cítrico son dibujos. */
(function(){
const C=(o)=>o;
const CHARS={
  'Sastre Topo':C({kind:'mole',col:'#8a6a5a',belly:'#e8cdb8',ears:'round',snout:'long',snoutCol:'#f5c6c6',nose:'#ff7d97',glasses:true,scarf:'#4fc3ff',apron:'#5b86e0'}),
  'Topín':C({kind:'mole',col:'#a6806b',belly:'#f0d6c2',ears:'round',snout:'long',snoutCol:'#f5c6c6',nose:'#ff7d97',hat:'santa'}),
  'Bruja Slime':C({kind:'witch',col:'#a8e6b8',skin:'#b8f0c8',dress:'#7b4fc4',hat:'witch',hatCol:'#5a2f9a',ears:'pointy',belly:'#d8ffe0'}),
  'Granjera Sandía':C({kind:'bunny',col:'#ffffff',belly:'#ffe8f0',ears:'long',snout:true,snoutCol:'#fff3f6',nose:'#ff8fa6',hat:'straw',apron:'#7cc96a',tail:'bunny'}),
  'Doña Espuma':C({kind:'bunny',col:'#bfe0ff',belly:'#ffffff',ears:'round',snout:true,snoutCol:'#e6f2ff',nose:'#ff9fbf',hat:'bun',hair:'#ff9ec8',apron:'#ffffff'}),
  'Don Pingo':C({kind:'penguin',col:'#2c2a3a',belly:'#ffffff',beak:'#ffb02e',hat:'top',wings:true}),
  'Banquero Pingüino':C({kind:'penguin',col:'#2c2a3a',belly:'#ffffff',beak:'#ffb02e',hat:'top',wings:true}),
  'Alcaldesa Pingüina':C({kind:'penguin',col:'#2c2a3a',belly:'#ffffff',beak:'#ffb02e',wings:true,hat:'bun',hair:'#d8d8e8',scarf:'#e63950'}),
  'Pingüino Patinador':C({kind:'penguin',col:'#33405a',belly:'#ffffff',beak:'#ffb02e',wings:true,hat:'santa',scarf:'#4fc3ff'}),
  'Hada de los Juegos':{kind:'fairy',col:'#c49cff'},'Hada de los Sueños':{kind:'fairy',col:'#a8b8ff'},'Hada Costurera':{kind:'fairy',col:'#ffb3d9'},'Espíritu del Bosque':{kind:'fairy',col:'#9ae8b0'},
  'Copito':C({col:'#ffffff',belly:'#f2f6ff',hat:'top',hatCol:'#2c2a3a',scarf:'#e63950',snout:true,snoutCol:'#ffffff',nose:'#ff8c2a'}),
  'Don Escarcha':C({kind:'witch',col:'#cfe8ff',skin:'#e0f0ff',dress:'#4a7ad0',hat:'witch',hatCol:'#2f4f9a',ears:'pointy',belly:'#ffffff',glasses:true}),
  'Barquero':C({col:'#8a5a3a',belly:'#e8c8a0',ears:'round',snout:true,snoutCol:'#e8c8a0',nose:'#3a2010',hat:'straw',scarf:'#3a7ad0'}),
  'Rata Exploradora':C({col:'#9a9aa8',belly:'#e8e8f0',ears:'round',snout:'long',snoutCol:'#f0d0d8',nose:'#ff7d97',hat:'straw',tail:'cat',scarf:'#ff9a3a'}),
  'Pintora Pixel':C({col:'#ffb3d9',belly:'#ffffff',ears:'pointy',tail:'cat',snout:true,snoutCol:'#ffffff',nose:'#ff6fae',hat:'bun',hair:'#7b4fc4',apron:'#4fc3ff'}),
  'Osito Pastelero':C({col:'#b07a4a',belly:'#f0d8b8',ears:'round',snout:true,snoutCol:'#f0d8b8',nose:'#3a2010',apron:'#ffffff',scarf:'#ff6fae',hat:'bun',hair:'#ffffff'}),
  'Mono Jefe':C({col:'#8a5a3a',belly:'#f0c8a0',ears:'round',snout:true,snoutCol:'#f0c8a0',nose:'#5a3020',hat:'santa',scarf:'#4fc3ff'}),
  'Entrenador Ardilla':C({col:'#e0894a',belly:'#ffe3c4',ears:'pointy',tail:'squirrel',snout:true,snoutCol:'#ffe3c4',nose:'#5a3a2a',hat:'guard',hatCol:'#e63950',scarf:'#ffffff'}),
  'Capitana Ardilla':C({col:'#d9773a',belly:'#ffe3c4',ears:'pointy',tail:'squirrel',snout:true,snoutCol:'#ffe3c4',nose:'#5a3a2a',hat:'top',hatCol:'#3a4a8a',scarf:'#ffd23f'}),
  'Detective Hurón':C({col:'#c8a888',belly:'#f5ebe0',ears:'round',snout:'long',snoutCol:'#f5ebe0',nose:'#3a2a2a',hat:'top',hatCol:'#6a5040',glasses:true,tail:'cat'}),
  'Chef Galleta':C({col:'#c8844a',belly:'#e8a868',ears:'round',hat:'bun',hair:'#ffffff',apron:'#ffffff',nose:'#ff6f6f',snout:true,snoutCol:'#e8a868'}),
  'Caballero Retirado':C({col:'#7a7a8a',belly:'#e0e0e8',ears:'round',snout:true,snoutCol:'#ffffff',nose:'#2a2a3a',hat:'guard',hatCol:'#c0c4d0',glasses:true,scarf:'#7b4fc4'}),
  'Búho del Museo':C({col:'#a07a5a',belly:'#e8d4b8',beak:'#ffb02e',bigEyes:1.4,wings:true,glasses:true}),
  'Búho Guardián':C({col:'#8a6a4a',belly:'#e8d4b8',beak:'#ffb02e',bigEyes:1.4,wings:true,hat:'guard'}),
  'Alcalde del Salón':C({col:'#b89080',belly:'#f0dcd0',ears:'round',snout:true,snoutCol:'#f0dcd0',nose:'#5a3a30',hat:'top',hatCol:'#e63950',scarf:'#ffd23f'}),
  'Abuela Gata':C({col:'#f2f2f2',belly:'#ffffff',ears:'pointy',tail:'cat',glasses:true,hat:'bun',hair:'#d0d0d8',scarf:'#ff9ec8',snout:true,snoutCol:'#ffffff',nose:'#ff8fa6'}),
  'Nuez':C({col:'#e0894a',belly:'#ffe3c4',ears:'pointy',tail:'squirrel',snout:true,snoutCol:'#ffe3c4',nose:'#5a3a2a'}),
  'Ulises':C({col:'#a07a5a',belly:'#e8d4b8',beak:'#ffb02e',hat:'guard',bigEyes:1.4,wings:true}),
  'Misha':C({col:'#9aa1b8',belly:'#e8ebf5',ears:'pointy',tail:'cat',glasses:true,snout:true,snoutCol:'#e8ebf5',nose:'#ff8fa6'}),
  'Relojero':C({col:'#a08a74',belly:'#efe0cc',ears:'round',snout:'long',snoutCol:'#efe0cc',nose:'#3a2a2a',hat:'top',hatCol:'#6a5040',glasses:true}),
  'Soldado de nieve':C({col:'#ffffff',belly:'#f2f6ff',hat:'guard',hatCol:'#3a4a8a',snout:true,snoutCol:'#ffffff',nose:'#ff8c2a'}),
  'Gato negro':C({col:'#2a2933',belly:'#3d3b48',ears:'pointy',tail:'cat',snout:true,snoutCol:'#3d3b48',nose:'#ff8fa6',scarf:'#ffd23f'}),
  'Hámster':C({col:'#f0b46a',belly:'#fff1dc',ears:'round',snout:true,snoutCol:'#fff1dc',nose:'#ff8fa6'}),
  'Dragoncito':C({col:'#ff9ec8',belly:'#ffe0ee',ears:'pointy',wings:true,snout:true,snoutCol:'#ffd0e4',nose:'#ff5f9e'}),
  'Máscara':C({col:'#c2186b',belly:'#ffd166',ears:'pointy',snout:false}),
  'Pilón':C({col:'#74d462',belly:'#c8f0b0',ears:'goblin',hat:'santa'})
};
/* personajes que no son animalitos: dibujados a mano en vector */
const SVGP={
  'Don Quesito':`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd84d"/><stop offset="1" stop-color="#f2a91a"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ffe174"/></linearGradient><radialGradient id="h" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#c9790a"/><stop offset="1" stop-color="#f7c43b"/></radialGradient></defs>
    <path d="M18 130 L142 130 L142 52 L18 88 Z" fill="url(#a)" stroke="#b8730c" stroke-width="4" stroke-linejoin="round"/><path d="M18 88 L142 52 L128 38 L30 76 Z" fill="url(#b)" stroke="#b8730c" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="118" cy="112" rx="10" ry="8" fill="url(#h)"/><ellipse cx="128" cy="80" rx="7" ry="6" fill="url(#h)"/><ellipse cx="30" cy="116" rx="6" ry="7" fill="url(#h)"/>
    <ellipse cx="58" cy="100" rx="11" ry="13" fill="#fff" stroke="#5b3a0a" stroke-width="2.5"/><ellipse cx="92" cy="94" rx="11" ry="13" fill="#fff" stroke="#5b3a0a" stroke-width="2.5"/><circle cx="61" cy="102" r="6" fill="#2b1a05"/><circle cx="95" cy="96" r="6" fill="#2b1a05"/><circle cx="63" cy="99" r="2" fill="#fff"/><circle cx="97" cy="93" r="2" fill="#fff"/>
    <ellipse cx="46" cy="118" rx="7" ry="4" fill="#ff8a7a" opacity=".6"/><ellipse cx="106" cy="112" rx="7" ry="4" fill="#ff8a7a" opacity=".6"/><path d="M66 118 Q76 127 86 115" fill="none" stroke="#5b3a0a" stroke-width="3" stroke-linecap="round"/></svg>`,
  'Don Cítrico':`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><defs><radialGradient id="l" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff9a8"/><stop offset=".55" stop-color="#ffe03a"/><stop offset="1" stop-color="#e8b400"/></radialGradient></defs>
    <path d="M80 30 C120 30 146 56 146 88 C146 118 118 140 80 140 C42 140 14 118 14 88 C14 56 40 30 80 30 Z" fill="url(#l)" stroke="#b88a00" stroke-width="4"/><path d="M80 30 q-4 -14 6 -20" stroke="#6a8a2a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M86 18 q22 -8 30 8 q-18 8 -30 -8z" fill="#7cc95a" stroke="#3f7a2a" stroke-width="2.5"/>
    <g fill="#e8c400" opacity=".6"><circle cx="40" cy="70" r="2"/><circle cx="120" cy="66" r="2"/><circle cx="110" cy="120" r="2"/><circle cx="44" cy="116" r="2"/></g>
    <ellipse cx="62" cy="84" rx="10" ry="12" fill="#fff" stroke="#5a4500" stroke-width="2.5"/><ellipse cx="98" cy="84" rx="10" ry="12" fill="#fff" stroke="#5a4500" stroke-width="2.5"/><circle cx="64" cy="86" r="5.5" fill="#2b2005"/><circle cx="100" cy="86" r="5.5" fill="#2b2005"/><circle cx="66" cy="83" r="2" fill="#fff"/><circle cx="102" cy="83" r="2" fill="#fff"/>
    <path d="M50 68 q12 -7 22 -2 M88 66 q10 -5 22 2" stroke="#5a4500" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M64 110 Q80 118 96 108" fill="none" stroke="#5a4500" stroke-width="3" stroke-linecap="round"/><path d="M60 104 q20 -6 40 0" stroke="#5a4500" stroke-width="3" fill="none" stroke-linecap="round" opacity=".0"/>
    <ellipse cx="46" cy="102" rx="7" ry="4" fill="#ff9a6a" opacity=".5"/><ellipse cx="114" cy="102" rx="7" ry="4" fill="#ff9a6a" opacity=".5"/></svg>`
};
const cache={},pending={};
const hash=s=>{let h=0;for(const ch of s)h=(h*31+ch.charCodeAt(0))>>>0;return h;};
function specFor(name){if(CHARS[name])return CHARS[name];const PAL=['#f4a259','#9aa5b8','#c9a0b0','#8ecae6','#b8e0d2','#cdb4db'],h=hash(name);
  return {col:PAL[h%PAL.length],belly:'#fff3e4',ears:['round','pointy','long'][h%3],snout:true,snoutCol:'#fff3e4',nose:'#ff8fa6',scarf:['#e63950','#4fc3ff','#ffd23f'][h%3]};}
function get(name){if(!name||name==='DonaRta')return Promise.resolve(null);if(cache[name])return Promise.resolve(cache[name]);
  if(SVGP[name]){cache[name]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(SVGP[name]);return Promise.resolve(cache[name]);}
  if(!pending[name])pending[name]=new Promise(res=>{const tryNow=()=>{if(!G.A3||!G.A3.portraits)return setTimeout(tryNow,300);G.A3.portraits([specFor(name)],200).then(([u])=>{cache[name]=u;res(u);}).catch(()=>res(null));};tryNow();});
  return pending[name];}
G.portrait={get,has:n=>!!(CHARS[n]||SVGP[n]),prefetch:names=>{names.forEach(n=>get(n));}};
/* conecta los retratos al cuadro de diálogo */
const mo=new MutationObserver(()=>{document.querySelectorAll('.dlg-box:not([data-p])').forEach(box=>{box.dataset.p=1;const face=box.querySelector('.dlg-face'),nm=box.querySelector('.tb-name');if(!face||!nm)return;
  const port=document.createElement('div');port.className='dlg-port';const ring=document.createElement('i');port.append(ring);face.after(port);
  const upd=()=>{const who=nm.textContent.trim();if(!who||who==='DonaRta'||face.style.visibility!=='hidden'){port.hidden=true;face.style.display='';return;}
    face.style.display='none';port.hidden=false;port.dataset.who=who;port.classList.remove('ok','pop');port.style.backgroundImage='';ring.textContent=who.split(' ').map(w=>w[0]).join('').slice(0,2);
    void port.offsetWidth;port.classList.add('pop');
    get(who).then(u=>{if(u&&port.dataset.who===who){port.style.backgroundImage=`url("${u}")`;port.classList.add('ok');}});};
  new MutationObserver(upd).observe(nm,{childList:true,characterData:true,subtree:true});upd();});});
mo.observe(document.body,{childList:true});
/* precalienta los retratos de quien va a hablar hoy */
setTimeout(()=>{try{['Hada de los Juegos','Sastre Topo','Bruja Slime','Granjera Sandía','Hada de los Sueños','Doña Espuma'].forEach((n,i)=>setTimeout(()=>get(n),i*700));}catch(e){}},6000);
})();
