/* ===== Progreso en la nube =====
   La jugadora (invitada por correo como editora) guarda su progreso en el documento prog/pokiesota.
   El dueño del calendario solo lo lee y lo edita desde el panel secreto; nunca lo sobrescribe jugando. */
(function(){
const h=G.h,$=s=>document.querySelector(s);const DOC='prog/pokiesota';
let db=null,user=null,owner=false,ref=null,ready=false,pushing=false,pend=false,remote=null,lastPushed=0;
const KEYS=['adv26said','adv26epic','adv26epic2'];
const localTs=()=>Number(localStorage.getItem('adv26ts')||0);
function chip(text,kind){let c=$('#cloudChip');if(!c){c=h('div',{id:'cloudChip',class:'cloud-chip'});const host=$('#count')||document.body;host.after(c);}c.textContent=text;c.dataset.k=kind;}
function snapshot(){const o={state:JSON.parse(JSON.stringify(G.ctl.state)),ts:localTs()||Date.now(),by:'player',extra:{}};KEYS.forEach(k=>{try{const v=localStorage.getItem(k);if(v!=null)o.extra[k]=v;}catch(e){}});return o;}
function applyRemote(d){try{KEYS.forEach(k=>{if(d.extra&&d.extra[k]!=null)localStorage.setItem(k,d.extra[k]);else localStorage.removeItem(k);});localStorage.setItem('adv26ts',String(d.ts||Date.now()));}catch(e){}G.ctl.apply(d.state||{});}
async function push(){if(!ref||owner)return;if(pushing){pend=true;return;}pushing=true;try{const o=snapshot();lastPushed=o.ts;await ref.set(o);chip('Progreso guardado en la nube','ok');}catch(e){const perm=e&&/permission|denied|invalid|unauth|forbidden/i.test(String(e.code||e.message||''));chip(perm?'Progreso guardado en este celular':'Sin conexión: guardado en este celular','local');if(perm)ref=null;}pushing=false;if(pend){pend=false;push();}}
let t=0;G.cloudSave=()=>{if(!ref||owner)return;clearTimeout(t);t=setTimeout(push,1200);};
(async()=>{chip('Progreso guardado en este celular','local');
  try{db=await claude.use('db');user=await claude.use('user');owner=user?!!(await user.isOwner()):false;}catch(e){db=null;}
  if(!db){return;}
  ref=db.doc(DOC);
  if(owner){chip('Modo creador: tu progreso no toca el de ella','owner');ref.onSnapshot(s=>{remote=s.exists?s.data():null;if(!s.metadata.hasPendingWrites)G.cloudAdminRefresh&&G.cloudAdminRefresh();},()=>{});return;}
  let first=true;const timer=setTimeout(()=>{if(first)chip('Guardado en este celular (la nube no responde)','local');},10000);
  ref.onSnapshot(s=>{const d=s.exists?s.data():null;if(!s.metadata.fromCache)clearTimeout(timer);
      if(first&&!s.metadata.fromCache){first=false;if(!d){if(localTs())push();else chip('Progreso guardado en la nube','ok');return;}
        if((d.ts||0)>localTs())applyRemote(d);else if(localTs()>(d.ts||0))push();chip('Progreso guardado en la nube','ok');return;}
      if(d&&!s.metadata.hasPendingWrites&&d.by==='admin'&&(d.ts||0)>localTs()){applyRemote(d);G.talk&&G.talk('Psst… alguien con poderes de creador acaba de tocar tu progreso. Yo no fui. Esta vez.','laugh',4500);}},
    e=>{chip('Guardado en este celular','local');});
})();
G.cloud={ok:()=>!!(db&&owner&&ref),remote:()=>remote,write:st=>ref.set({state:st,ts:Date.now(),by:'admin',extra:(remote&&remote.extra)||{}})};
})();
