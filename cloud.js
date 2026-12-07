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
  if(owner){chip('Modo creador: tu progreso no toca el de ella','owner');ref.onSnapshot(s=>{remote=s.exists?s.data():null;G.cloudAdminRefresh&&G.cloudAdminRefresh();},()=>{});return;}
  let first=true;const timer=setTimeout(()=>{if(first)chip('Guardado en este celular (la nube no responde)','local');},10000);
  ref.onSnapshot(s=>{const d=s.exists?s.data():null;if(!s.metadata.fromCache)clearTimeout(timer);
      if(first&&!s.metadata.fromCache){first=false;if(!d){if(localTs())push();else chip('Progreso guardado en la nube','ok');return;}
        if((d.ts||0)>localTs())applyRemote(d);else if(localTs()>(d.ts||0))push();chip('Progreso guardado en la nube','ok');return;}
      if(d&&!s.metadata.hasPendingWrites&&d.by==='admin'&&(d.ts||0)>localTs()){applyRemote(d);G.talk&&G.talk('Psst… alguien con poderes de creador acaba de tocar tu progreso. Yo no fui. Esta vez.','laugh',4500);}},
    e=>{chip('Guardado en este celular','local');});
})();
/* ---------- Panel secreto: progreso de ella ---------- */
G.cloudAdmin=(box,DAYS)=>{const sec=h('div',{class:'ad-cloud'});box.append(sec);
  const draw=()=>{sec.innerHTML='';sec.append(h('h4',{},'Progreso de la Pokiesota'));
    if(!db){sec.append(h('p',{},'La nube no está disponible en esta vista. Abre el calendario con tu cuenta de Claude para verla.'));return;}
    if(!owner){sec.append(h('p',{},'Solo el creador del calendario puede ver y editar el progreso de ella desde aquí.'));return;}
    if(!remote){sec.append(h('p',{},'Todavía no hay progreso guardado en la nube. Aparece cuando ella juegue con su cuenta de Claude, invitada por correo como editora.'));return;}
    const st=JSON.parse(JSON.stringify(remote.state||{}));['done','claimed','fails','easy','mocked'].forEach(k=>st[k]=st[k]||{});
    const when=new Date(remote.ts||0);sec.append(h('p',{class:'ad-when'},`Última actualización: ${when.toLocaleString('es-CO')}${remote.by==='admin'?' (editado por ti)':''} · ${Object.keys(st.done).length} de 24 retos superados · ${Object.keys(st.claimed).length} premios reclamados`));
    const tbl=h('div',{class:'ad-grid'});tbl.append(h('b',{},'Día'),h('b',{},'Superado'),h('b',{},'Reclamado'),h('b',{},'Fallos'),h('b',{},''));
    DAYS.forEach(def=>{const d=def.d;const cd=h('input',{type:'checkbox'});cd.checked=!!st.done[d];const cc=h('input',{type:'checkbox'});cc.checked=!!st.claimed[d];
      cd.onchange=()=>{if(cd.checked)st.done[d]=Date.now();else{delete st.done[d];delete st.claimed[d];cc.checked=false;}};cc.onchange=()=>{if(cc.checked){st.claimed[d]=Date.now();st.done[d]=st.done[d]||Date.now();cd.checked=true;}else delete st.claimed[d];};
      const rs=h('button',{class:'btn ghost xs'},'Reiniciar');rs.onclick=()=>{G.ctl.resetDayRaw(st,d);cd.checked=false;cc.checked=false;fl.textContent='0';rs.textContent='Listo';};
      const fl=h('span',{},String(st.fails[d]||0)+(st.easy[d]?' · fácil':st.mocked[d]?' · difícil':''));
      tbl.append(h('span',{title:def.title},`${d} · ${def.title}`),cd,cc,fl,rs);});
    sec.append(tbl);
    const msg=h('p',{class:'ad-when'},'');const save=h('button',{class:'btn primary'},'Guardar cambios en su progreso');
    save.onclick=async()=>{save.disabled=true;try{await ref.set({state:st,ts:Date.now(),by:'admin',extra:remote.extra||{}});msg.textContent='Guardado. Ella lo verá la próxima vez que abra el calendario (o al instante si lo tiene abierto).';}catch(e){msg.textContent='No se pudo guardar: '+(e&&e.code||'error');}save.disabled=false;};
    const wipe=h('button',{class:'btn ghost'},'Reiniciar TODO su progreso');wipe.onclick=async()=>{if(!wipe.dataset.s){wipe.dataset.s=1;wipe.textContent='Toca otra vez para confirmar';return;}try{await ref.set({state:{},ts:Date.now(),by:'admin',extra:{}});msg.textContent='Progreso de ella reiniciado.';}catch(e){msg.textContent='No se pudo: '+(e&&e.code||'error');}};
    sec.append(h('div',{class:'ad-btns'},save,wipe),msg);};
  G.cloudAdminRefresh=()=>{if(sec.isConnected&&!sec.contains(document.activeElement))draw();};draw();};
})();
