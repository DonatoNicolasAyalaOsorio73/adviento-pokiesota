/* ===== Banda sonora original: una canción por juego, con orquesta sintetizada =====
   Cada día tiene su propia melodía (semilla del día), su estilo según lo que pasa en el juego
   y dos capas sincronizadas: la base tranquila y una capa de tensión (tambores, cuerdas rápidas)
   que sube sola cuando queda poco tiempo o cuando las cosas salen mal. Al ganar suena una fanfarria
   y al perder una frase triste. Todo se genera en el teléfono con WebAudio: no hay archivos. */
(function(){
'use strict';
const OLD=G.music;const AC=window.AudioContext||window.webkitAudioContext,OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
if(!AC||!OAC)return;
const SR=24000;
const SCALES={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],lydian:[0,2,4,6,7,9,11],harm:[0,2,3,5,7,8,11],mixo:[0,2,4,5,7,9,10]};
/* estilos: qué siente cada juego */
const STY={
  hero:{mode:'major',roots:[62,60,65],bpm:[100,108],prog:[[0,3,4,0,5,3,1,4],[0,4,5,3,0,3,4,4]],lead:'ocarina',arp:'harp',bass:'pizz',pad:.5,perc:'hand',tense:'march'},
  playful:{mode:'major',roots:[65,67,64],bpm:[118,128],prog:[[0,5,3,4,0,5,1,4],[0,3,0,4,5,3,1,4]],lead:'flute',arp:'marimba',bass:'pizz',pad:.3,perc:'shaker',tense:'pop'},
  action:{mode:'dorian',roots:[62,64,57],bpm:[136,146],prog:[[0,6,5,6,0,6,3,4],[0,5,6,0,0,3,6,6]],lead:'horn',arp:'stacc',bass:'drive',pad:.45,perc:'drums',tense:'drive'},
  battle:{mode:'harm',roots:[62,57,64],bpm:[120,128],prog:[[0,5,6,4,0,5,3,4],[0,3,4,0,5,6,4,4]],lead:'horn',arp:'stacc',bass:'drive',pad:.6,perc:'timp',tense:'war'},
  adventure:{mode:'mixo',roots:[60,62,65],bpm:[110,118],prog:[[0,6,3,0,0,6,4,4],[0,3,6,3,0,5,6,4]],lead:'ocarina',arp:'harp',bass:'pizz',pad:.55,perc:'hand',tense:'march'},
  puzzle:{mode:'major',roots:[70,65,67],bpm:[92,100],prog:[[0,3,1,4,0,3,4,4],[0,1,3,4,5,1,4,4]],lead:'clar',arp:'marimba',bass:'pizz',pad:.3,perc:'tick',tense:'tick'},
  mystery:{mode:'minor',roots:[57,60,62],bpm:[88,96],prog:[[0,3,0,4,0,5,3,4],[0,5,3,4,0,3,6,4]],lead:'clar',arp:'pizzHi',bass:'pizz',pad:.4,perc:'tick',tense:'tick'},
  suspense:{mode:'harm',roots:[57,60,53],bpm:[72,80],prog:[[0,0,5,5,3,3,4,4],[0,5,0,4,0,5,3,4]],lead:'flute',arp:'harp',bass:'drone',pad:.7,perc:'heart',tense:'heart'},
  ocean:{mode:'lydian',roots:[62,64,67],bpm:[84,92],prog:[[0,1,0,1,5,4,3,4],[0,1,5,4,0,1,3,4]],lead:'ocarina',arp:'harp',bass:'sus',pad:.7,perc:'waves',tense:'march'},
  snow:{mode:'major',roots:[67,69,64],bpm:[96,104],prog:[[0,4,5,3,0,4,3,4],[0,3,4,5,3,1,4,4]],lead:'flute',arp:'celesta',bass:'pizz',pad:.5,perc:'sleigh',tense:'pop'},
  amb:{mode:'lydian',roots:[62,65],bpm:[70,74],prog:[[0,1,5,4,0,1,3,4],[0,4,1,0,5,3,1,4]],lead:null,arp:'celesta',arpSparse:1,bass:'sus',pad:.9,perc:'none',tense:'none',vol:.45},
  epic:{mode:'harm',roots:[62,60],bpm:[112,118],prog:[[0,5,6,4,0,3,4,4],[0,6,5,6,3,4,0,0]],lead:'horn',arp:'harp',bass:'drive',pad:.7,perc:'timp',tense:'war'},
  dream:{mode:'lydian',roots:[65,67,62],bpm:[76,84],prog:[[0,1,5,4,0,1,3,4],[0,4,1,0,5,3,1,4]],lead:'flute',arp:'celesta',bass:'sus',pad:.8,perc:'none',tense:'heart'}};
const DAYCFG={
  1:{st:'playful',lead:'whistle',arp:'marimba',root:65,bpm:124},2:{st:'action',lead:'violin',arp:'stacc',root:62,bpm:148,mode:'major'},3:{st:'suspense',lead:'musicbox',arp:'harp',root:57,bpm:74},
  4:{st:'battle',lead:'horn',arp:'stacc',root:62,bpm:124},5:{st:'puzzle',lead:'accordion',arp:'pizzHi',root:67,bpm:108},6:{st:'adventure',lead:'ocarina',arp:'harp',root:60,bpm:112},
  7:{st:'playful',lead:'musicbox',arp:'celesta',root:69,bpm:116},8:{st:'puzzle',lead:'clar',arp:'marimba',root:65,bpm:96},9:{st:'adventure',lead:'flute',arp:'guitar',root:62,bpm:116},
  10:{st:'action',lead:'steel',arp:'marimba',root:64,bpm:140,mode:'major'},11:{st:'ocean',lead:'violin',arp:'harp',root:62,bpm:86},12:{st:'amb',root:65,bpm:72},
  13:{st:'adventure',lead:'ocarina',arp:'stacc',root:62,bpm:128,mode:'mixo'},14:{st:'adventure',lead:'violin',arp:'kalimba',root:65,bpm:108},15:{st:'puzzle',lead:'musicbox',arp:'kalimba',root:64,bpm:92,mode:'lydian'},
  16:{st:'mystery',lead:'clar',arp:'pizzHi',root:57,bpm:92},17:{st:'mystery',lead:'whistle',arp:'guitar',root:62,bpm:100,mode:'dorian'},18:{st:'battle',lead:'violin',arp:'stacc',root:64,bpm:128},
  19:{st:'adventure',lead:'ocarina',arp:'guitar',root:67,bpm:120,mode:'major'},20:{st:'amb',root:62,bpm:70},21:{st:'snow',lead:'flute',arp:'celesta',root:67,bpm:100},
  22:{st:'dream',lead:'musicbox',arp:'harp',root:65,bpm:80},23:{st:'adventure',lead:'ocarina',arp:'celesta',root:64,bpm:104,mode:'major'},24:{st:'epic',lead:'horn',arp:'harp',root:62,bpm:116}};
{const M=window.DAYMAP;if(M){const old=Object.assign({},DAYCFG);Object.keys(DAYCFG).forEach(k=>delete DAYCFG[k]);Object.keys(old).forEach(d=>{DAYCFG[M.fromOrig(+d)]=old[d];});}}
const DAYSTY={};for(const d in DAYCFG)DAYSTY[d]=DAYCFG[d].st;
const OLDMAP={cute:'hero',suspense:'suspense',action:'action',dream:'dream'};

function rng(seed){let s=(seed*2654435761)>>>0||1;return()=>((s=(s^(s<<13))>>>0,s=(s^(s>>>17))>>>0,s=(s^(s<<5))>>>0)/4294967296);}
const mf=m=>440*Math.pow(2,(m-69)/12);

/* ---------- instrumentos ---------- */
function kit(ctx,out){
  const nb=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  const env=(g,t,a,peak,d,sus=0,rel=.1,len=0)=>{g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);if(len){g.gain.setTargetAtTime(peak*sus,t+a,d/3);g.gain.setTargetAtTime(0.0001,t+len,rel/3);}else g.gain.setTargetAtTime(0.0001,t+a,d/3);};
  const osc=(type,f,t,end,det=0)=>{const o=ctx.createOscillator();o.type=type;o.frequency.value=f;o.detune.value=det;o.start(t);o.stop(end);return o;};
  const gn=(v=1)=>{const g=ctx.createGain();g.gain.value=v;return g;};
  const filt=(type,f,q=.7)=>{const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;return b;};
  const pan=p=>{if(ctx.createStereoPanner){const s=ctx.createStereoPanner();s.pan.value=p;return s;}return gn();};
  const noise=(t,len,f,type='bandpass',q=1,v=.3,p=0,dst=out)=>{const s=ctx.createBufferSource();s.buffer=nb;const b=filt(type,f,q),g=gn(0),pp=pan(p);s.connect(b).connect(g).connect(pp).connect(dst);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.0001,t+len);s.start(t,Math.random()*.5);s.stop(t+len+.02);};
  const I={
    ocarina(t,m,d,v,p=0){const f=mf(m),g=gn(0),lp=filt('lowpass',2600),pp=pan(p);lp.connect(g).connect(pp).connect(out);
      const a=osc('sine',f,t,t+d+.3),b=osc('triangle',f,t,t+d+.3),bg=gn(.22);a.connect(lp);b.connect(bg).connect(lp);
      const lfo=osc('sine',5.2,t,t+d+.3),lg=gn(0);lfo.connect(lg);lg.connect(a.frequency);lg.connect(b.frequency);lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.006,t+Math.min(.35,d));
      env(g,t,.05,v*.27,0,1,.16,d);noise(t,.08,f*2,'bandpass',3,v*.04,p);},
    flute(t,m,d,v,p=0){const f=mf(m),g=gn(0),pp=pan(p);g.connect(pp).connect(out);const a=osc('sine',f,t,t+d+.3);a.connect(g);const h=osc('sine',f*2,t,t+d+.3),hg=gn(.12);h.connect(hg).connect(g);
      const lfo=osc('sine',5.6,t,t+d+.3),lg=gn(f*.004);lfo.connect(lg).connect(a.frequency);env(g,t,.07,v*.28,0,1,.18,d);noise(t,d*.8,f*1.5,'bandpass',2,v*.025,p);},
    clar(t,m,d,v,p=0){const f=mf(m),g=gn(0),lp=filt('lowpass',1700,1.2),pp=pan(p);lp.connect(g).connect(pp).connect(out);osc('square',f,t,t+d+.3).connect(lp);const s=osc('sine',f,t,t+d+.3),sg=gn(.6);s.connect(sg).connect(lp);env(g,t,.03,v*.28,0,1,.1,d);},
    horn(t,m,d,v,p=0){const f=mf(m),g=gn(0),lp=filt('lowpass',500,1.5),pp=pan(p);lp.frequency.setValueAtTime(500,t);lp.frequency.linearRampToValueAtTime(1900,t+.12);lp.frequency.setTargetAtTime(1200,t+.15,.3);
      lp.connect(g).connect(pp).connect(out);for(const dt of[-7,6])osc('sawtooth',f,t,t+d+.4,dt).connect(lp);env(g,t,.07,v*.22,0,1,.18,d);},
    pad(t,ms,d,v){const g=gn(0),lp=filt('lowpass',880,.5);lp.connect(g).connect(out);for(const m of ms){for(const dt of[-8,7]){const o=osc('sawtooth',mf(m),t,t+d+1,dt),pp=pan(dt/12);o.connect(pp).connect(lp);}osc('sine',mf(m),t,t+d+1).connect(gn(1.4)).connect(lp);}
      env(g,t,.7,v*.04,0,1,.9,d);},
    piano(t,m,d,v,p=0){const f=mf(m),g=gn(0),lp=filt('lowpass',3400,.4),pp=pan(p);lp.connect(g).connect(pp).connect(out);const len=Math.min(2.6,Math.max(.9,d+1.1));
      [[1,1],[2,.42],[3,.16],[4,.07],[5.02,.03]].forEach(([k,a],i)=>{const o=osc(i?'sine':'triangle',f*k,t,t+len+.1,i===1?2:0),og=gn(a);o.connect(og).connect(lp);og.gain.setValueAtTime(a,t);og.gain.exponentialRampToValueAtTime(0.0001,t+len/(1+i*.6));});
      g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v*.36,t+.006);g.gain.setTargetAtTime(v*.2,t+.01,.25);g.gain.setTargetAtTime(0.0001,t+Math.max(d,.2),.35);noise(t,.03,2200,'bandpass',1,v*.02,p);},
    strings(t,m,d,v,p=0){const f=mf(m),g=gn(0),lp=filt('lowpass',1500,.5),pp=pan(p);lp.connect(g).connect(pp).connect(out);[-9,0,8].forEach(dt=>osc('sawtooth',f,t,t+d+.6,dt).connect(lp));osc('sine',f,t,t+d+.6).connect(gn(1.2)).connect(lp);
      const lfo=osc('sine',5,t,t+d+.6),lg=gn(f*.004);lfo.connect(lg);env(g,t,Math.min(.35,d*.5),v*.09,0,1,.35,d);},
    harp(t,m,d,v,p=0){const f=mf(m),g=gn(0),lp=filt('lowpass',3200),pp=pan(p);lp.connect(g).connect(pp).connect(out);osc('triangle',f,t,t+1.8).connect(lp);const s=osc('sine',f*2,t,t+1.8),sg=gn(.3);s.connect(sg).connect(lp);
      g.gain.setValueAtTime(v*.32,t);g.gain.exponentialRampToValueAtTime(0.0001,t+1.6);},
    celesta(t,m,d,v,p=0){const f=mf(m),g=gn(0),pp=pan(p);g.connect(pp).connect(out);osc('sine',f,t,t+1.5).connect(g);const s=osc('sine',f*4.01,t,t+.5),sg=gn(.25);s.connect(sg).connect(g);g.gain.setValueAtTime(v*.3,t);g.gain.exponentialRampToValueAtTime(0.0001,t+1.3);},
    marimba(t,m,d,v,p=0){const f=mf(m),g=gn(0),pp=pan(p);g.connect(pp).connect(out);osc('sine',f,t,t+.7).connect(g);const s=osc('sine',f*3.93,t,t+.15),sg=gn(.35);s.connect(sg).connect(g);g.gain.setValueAtTime(v*.42,t);g.gain.exponentialRampToValueAtTime(0.0001,t+.55);},
    violin(t,m,d,v,p=0){const f=mf(m),g=gn(0),lp=filt('lowpass',1900,.6),pp=pan(p);osc('sine',f,t,t+d+.4).connect(gn(.9)).connect(lp);lp.connect(g).connect(pp).connect(out);const os=[-6,5].map(dt=>osc('sawtooth',f,t,t+d+.4,dt));os.forEach(o=>o.connect(lp));
      const lfo=osc('sine',5.4,t,t+d+.4),lg=gn(0);lfo.connect(lg);os.forEach(o=>lg.connect(o.frequency));lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.006,t+Math.min(.4,d));env(g,t,.12,v*.15,0,1,.25,d);},
    guitar(t,m,d,v,p=0){const f=mf(m),g=gn(0),lp=filt('lowpass',3200,1.1),pp=pan(p);lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(500,t+.6);lp.connect(g).connect(pp).connect(out);
      osc('sawtooth',f,t,t+1.2).connect(lp);osc('triangle',f*2,t,t+1.2).connect(gn(.4)).connect(lp);g.gain.setValueAtTime(v*.26,t);g.gain.exponentialRampToValueAtTime(0.0001,t+Math.max(.5,Math.min(1.1,d*1.5)));},
    kalimba(t,m,d,v,p=0){const f=mf(m),g=gn(0),pp=pan(p);g.connect(pp).connect(out);osc('sine',f,t,t+1).connect(g);osc('sine',f*5.4,t,t+.08).connect(gn(.3)).connect(g);g.gain.setValueAtTime(v*.38,t);g.gain.exponentialRampToValueAtTime(0.0001,t+.9);},
    musicbox(t,m,d,v,p=0){const f=mf(m+12),g=gn(0),pp=pan(p);g.connect(pp).connect(out);osc('sine',f,t,t+1.8).connect(g);osc('sine',f*3,t,t+.6).connect(gn(.18)).connect(g);osc('sine',f*5.04,t,t+.25).connect(gn(.08)).connect(g);
      g.gain.setValueAtTime(v*.34,t);g.gain.exponentialRampToValueAtTime(0.0001,t+1.6);},
    accordion(t,m,d,v,p=0){const f=mf(m),g=gn(0),lp=filt('lowpass',2100),tr=gn(1),pp=pan(p);lp.connect(tr).connect(g).connect(pp).connect(out);[-11,0,10].forEach((dt,i)=>osc(i===1?'sawtooth':'square',f,t,t+d+.3,dt).connect(lp));
      const lfo=osc('sine',6.2,t,t+d+.3),lg=gn(.18);lfo.connect(lg).connect(tr.gain);env(g,t,.04,v*.12,0,1,.12,d);},
    whistle(t,m,d,v,p=0){const f=mf(m+12),g=gn(0),pp=pan(p);g.connect(pp).connect(out);const o=osc('sine',f*.97,t,t+d+.2);o.frequency.linearRampToValueAtTime(f,t+.05);o.connect(g);
      const lfo=osc('sine',6,t,t+d+.2),lg=gn(f*.008);lfo.connect(lg).connect(o.frequency);env(g,t,.03,v*.3,0,1,.08,d);noise(t,d*.7,f,'bandpass',4,v*.025,p);},
    steel(t,m,d,v,p=0){const f=mf(m),g=gn(0),pp=pan(p);g.connect(pp).connect(out);osc('sine',f,t,t+1).connect(g);osc('sine',f*2.01,t,t+.6).connect(gn(.45)).connect(g);osc('sine',f*3.02,t,t+.3).connect(gn(.2)).connect(g);
      g.gain.setValueAtTime(v*.36,t);g.gain.exponentialRampToValueAtTime(0.0001,t+.8);},
    pizzHi(t,m,d,v,p=0){I.pizz(t,m,d,v*.8,p,true);},
    pizz(t,m,d,v,p=0,hi){const f=mf(m),g=gn(0),lp=filt('lowpass',hi?1800:900),pp=pan(p);lp.connect(g).connect(pp).connect(out);osc('triangle',f,t,t+.6).connect(lp);osc('sawtooth',f,t,t+.6).connect(gn(.25)).connect(lp);g.gain.setValueAtTime(v*.5,t);g.gain.exponentialRampToValueAtTime(0.0001,t+.38);},
    stacc(t,m,d,v,p=0){const f=mf(m),g=gn(0),lp=filt('lowpass',2400),pp=pan(p);lp.connect(g).connect(pp).connect(out);for(const dt of[-6,5])osc('sawtooth',f,t,t+.3,dt).connect(lp);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v*.12,t+.01);g.gain.exponentialRampToValueAtTime(0.0001,t+.2);},
    bass(t,m,d,v){const f=mf(m),g=gn(0),lp=filt('lowpass',420);lp.connect(g).connect(out);osc('triangle',f,t,t+d+.2).connect(lp);osc('sine',f,t,t+d+.2).connect(lp);env(g,t,.02,v*.55,0,.8,.12,d);},
    timp(t,m,v){const f=mf(m),o=osc('sine',f*1.2,t,t+1.2),g=gn(0);o.frequency.exponentialRampToValueAtTime(f,t+.06);o.connect(g).connect(out);g.gain.setValueAtTime(v*.7,t);g.gain.exponentialRampToValueAtTime(0.0001,t+1.1);noise(t,.12,300,'lowpass',.5,v*.25);},
    kick(t,v){const o=osc('sine',130,t,t+.3),g=gn(0);o.frequency.exponentialRampToValueAtTime(42,t+.14);o.connect(g).connect(out);g.gain.setValueAtTime(v*.85,t);g.gain.exponentialRampToValueAtTime(0.0001,t+.28);},
    snare(t,v){noise(t,.16,2400,'highpass',.7,v*.32);const o=osc('triangle',190,t,t+.1),g=gn(0);o.connect(g).connect(out);g.gain.setValueAtTime(v*.25,t);g.gain.exponentialRampToValueAtTime(0.0001,t+.09);},
    tom(t,f,v){const o=osc('sine',f*1.4,t,t+.4),g=gn(0);o.frequency.exponentialRampToValueAtTime(f,t+.08);o.connect(g).connect(out);g.gain.setValueAtTime(v*.5,t);g.gain.exponentialRampToValueAtTime(0.0001,t+.35);},
    hat(t,v,p=.3){noise(t,.045,8000,'highpass',.7,v*.12,p);},
    shaker(t,v,p=-.3){noise(t,.06,6500,'bandpass',1.4,v*.12,p);},
    hand(t,v,hi){const f=hi?260:170,o=osc('sine',f*1.3,t,t+.3),g=gn(0);o.frequency.exponentialRampToValueAtTime(f,t+.05);o.connect(g).connect(out);g.gain.setValueAtTime(v*.32,t);g.gain.exponentialRampToValueAtTime(0.0001,t+.22);},
    tick(t,v,hi){const o=osc('square',hi?2400:1800,t,t+.03),g=gn(0),hp=filt('highpass',1200);o.connect(hp).connect(g).connect(out);g.gain.setValueAtTime(v*.05,t);g.gain.exponentialRampToValueAtTime(0.0001,t+.025);},
    sleigh(t,v){for(let i=0;i<3;i++)noise(t+i*.012,.12,9000+i*700,'bandpass',8,v*.1,(i-1)*.4);},
    wave(t,d,v){const s=ctx.createBufferSource();s.buffer=nb;s.loop=true;const b=filt('lowpass',600),g=gn(0);s.connect(b).connect(g).connect(out);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v*.18,t+d*.45);g.gain.linearRampToValueAtTime(0.0001,t+d);b.frequency.setValueAtTime(300,t);b.frequency.linearRampToValueAtTime(1100,t+d*.45);b.frequency.linearRampToValueAtTime(300,t+d);s.start(t);s.stop(t+d+.05);}
  };
  return I;
}
function reverbIR(ctx,sec=1.8){const n=Math.floor(ctx.sampleRate*sec),b=ctx.createBuffer(2,n,ctx.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2);}return b;}
function chain(ctx,wet=.28){const bus=ctx.createGain(),dry=ctx.createGain(),cv=ctx.createConvolver(),wg=ctx.createGain(),comp=ctx.createDynamicsCompressor();cv.buffer=reverbIR(ctx);dry.gain.value=1;wg.gain.value=wet;
  comp.threshold.value=-16;comp.ratio.value=3;comp.attack.value=.01;comp.release.value=.25;bus.connect(dry).connect(comp);bus.connect(cv).connect(wg).connect(comp);comp.connect(ctx.destination);return bus;}

/* ---------- composición ---------- */
const SOFT={lead:{horn:'violin',accordion:'piano',steel:'piano',clar:'piano',whistle:'ocarina'},arp:{stacc:'pizzHi',guitar:'piano',marimba:'harp'},perc:{drums:'hand',timp:'hand',tick:'shaker',heart:'hand'},tense:{drive:'strings',war:'strings',march:'strings',pop:'pluck',tick:'pluck',heart:'strings'}};
function soften(S){S.lead=SOFT.lead[S.lead]||S.lead;S.arp=SOFT.arp[S.arp]||S.arp;S.perc=SOFT.perc[S.perc]||S.perc;if(S.bass==='drive')S.bass='pizz';S.tense=SOFT.tense[S.tense]||S.tense;
  if(S.mode==='harm')S.mode='minor';return S;}
function compose(name,seed,cfg){const S=soften(Object.assign({},STY[name],cfg||{})),r=rng(seed),sc=SCALES[S.mode],r0=r(),root=S.root||S.roots[Math.floor(r0*S.roots.length)],r1=r(),bpm=Math.min(124,S.bpm&&S.bpm.length?S.bpm[0]+Math.floor(r1*(S.bpm[1]-S.bpm[0]+1)):S.bpm);
  const prog=S.prog[Math.floor(r()*S.prog.length)].concat(S.prog[Math.floor(r()*S.prog.length)]);const bars=prog.length,beat=60/bpm;
  const deg=(d)=>root+sc[((d%7)+7)%7]+12*Math.floor(d/7);
  const chordDegs=c=>[c,c+2,c+4];
  // motivos rítmicos de dos compases (en corcheas; total 16)
  const RH=[[3,1,2,2,4,2,2],[2,2,2,2,6,2],[1,1,2,4,2,2,4],[3,1,4,2,2,4],[2,1,1,4,4,4],[4,2,2,3,1,4]];
  const m1=RH[Math.floor(r()*RH.length)],m2=RH[Math.floor(r()*RH.length)];
  // contornos (pasos de escala) reutilizables para que la melodía tenga identidad
  const contour=n=>{const c=[];let x=0;for(let i=0;i<n;i++){x+=[-2,-1,-1,0,1,1,2,3][Math.floor(r()*8)];x=Math.max(-3,Math.min(5,x));c.push(x);}return c;};
  const c1=contour(m1.length),c2=contour(m2.length);
  const mel=[];const plan=[[m1,c1,0],[m1,c1,1],[m2,c2,0],['cad'],[m1,c1,0],[m1,c1,2],[m2,c2,1],['end']];
  for(let p=0;p<8;p++){const bar0=p*2,ch=prog[bar0%bars],pl=plan[p];let t=bar0*4*beat;
    if(pl[0]==='cad'||pl[0]==='end'){const c=prog[(bar0+1)%bars];const fin=pl[0]==='end'?7:c+7+2;mel.push([t,deg(7+ch+(pl[0]==='end'?2:0)),beat*2]);mel.push([t+beat*2,deg(7+ch+1),beat*2]);mel.push([t+beat*4,deg(pl[0]==='end'?7:fin),beat*3.5]);continue;}
    const [rh,co,var_]=pl;let e=0;rh.forEach((len,i)=>{const bar=bar0+(e>=8?1:0),cc=prog[bar%bars];let d=7+cc+co[i]+(var_===1?1:var_===2?2:0);
      if(e%4===0){const cds=chordDegs(7+cc);d=cds.reduce((a,b)=>Math.abs(b-d)<Math.abs(a-d)?b:a);}
      mel.push([t+e*beat/2,deg(d),len*beat/2*.95]);e+=len;});}
  return {S,root,bpm,beat,prog,bars,deg,chordDegs,mel,len:bars*4*beat,r};}

async function renderSong(name,seed,layer,cfg){const C=compose(name,seed,cfg),S=C.S,tail=2.6,ctx=new OAC(2,Math.ceil((C.len+tail)*SR),SR);const out=chain(ctx,name==='suspense'||name==='dream'||name==='ocean'?.4:.26);const I=kit(ctx,out);
  const {beat,prog,bars,deg}=C;const r=rng(seed*7+3);
  for(let b=0;b<bars;b++){const t0=b*4*beat,ch=prog[b],cd=C.chordDegs(ch);
    if(layer==='base'){
      if(S.pad)I.pad(t0,[deg(cd[0]),deg(cd[1]),deg(cd[2]),deg(cd[0]+7)],4*beat,S.pad*.9);
      // arpegio
      const pat=S.arp==='harp'||S.arp==='celesta'?[0,1,2,3,2,1,2,3]:S.arp==='marimba'?[0,2,1,2,0,2,3,2]:[0,1,2,1,0,1,2,1];
      if(S.arp!=='stacc')for(let i=0;i<8;i++){if(S.arpSparse&&(i%3||Math.random()<.4))continue;if(S.arp==='pizzHi'&&i%2)continue;const k=pat[i],dg=k===3?cd[0]+7:cd[k];I[S.arp](t0+i*beat/2,deg(dg)+(S.arp==='celesta'?12:0),beat/2,.7+((i%4===0)?.2:0),(i%2?.35:-.35));}
      // bajo
      const bd=deg(cd[0])-24;
      if(S.bass==='pizz'){I.pizz(t0,bd,beat,1);I.pizz(t0+2*beat,deg(cd[2])-24,beat,.85);if(r()<.5)I.pizz(t0+3.5*beat,bd+12,beat,.6);}
      else if(S.bass==='drive'){for(let i=0;i<8;i++)I.bass(t0+i*beat/2,bd,beat*.4,i%2?.6:.9);}
      else I.bass(t0,bd,4*beat*.95,S.bass==='drone'?.8:.7);
      // percusión suave
      for(let i=0;i<8;i++){const t=t0+i*beat/2;
        if(S.perc==='shaker')I.shaker(t,i%2?.6:1);if(S.perc==='sleigh'&&i%2===0)I.sleigh(t,i%4?.6:1);
        if(S.perc==='hand'&&(i===0||i===3||i===4||i===6))I.hand(t,i===0?.6:.35,i===3||i===6);
        if(S.perc==='tick')I.tick(t,1,i%4===0);if(S.perc==='heart'&&(i===0||i===1))I.kick(t+(i?beat*.25:0),.35);
        if(S.perc==='timp'&&(i===0||i===4))I.timp(t,deg(cd[0])-24,.6);if(S.perc==='drums'){if(i%4===0)I.kick(t,.7);if(i%2)I.hat(t,.7);}}
      if(S.perc==='waves'&&b%2===0)I.wave(t0,8*beat,1);
    }else{ // capa de tensión, sincronizada
      const T=S.tense;
      if(T==='strings'){I.strings(t0,deg(cd[0]),4*beat*.98,.7,-.3);I.strings(t0,deg(cd[2]),4*beat*.98,.55,.3);
        for(let i=0;i<8;i++){const t=t0+i*beat/2;I.pizz(t,deg(cd[i%3])-12,beat/2,i%2?.45:.7,(i%2?.35:-.35));}
        for(let i=0;i<16;i+=2){I.violin(t0+i*beat/4,deg(cd[(i/2)%3])+12,beat/4*.9,.22,(i%4?.3:-.3));}
        if(b%2===0)I.timp(t0,deg(cd[0])-24,.22);}
      if(T==='pluck'){for(let i=0;i<8;i++){const t=t0+i*beat/2;I.pizzHi(t,deg(cd[(i*2)%3])+(i%2?12:0),beat/2,.55,(i%2?.4:-.4));if(i%2)I.celesta(t,deg(cd[i%3])+12,beat/2,.35,(i%4<2)?-.5:.5);}
        for(let i=0;i<8;i++)I.shaker(t0+i*beat/2,i%2?.35:.55);}
    }}
  if(layer==='base'&&S.lead){const L=S.lead;C.mel.forEach(([t,m,d],i)=>I[L](t,m,d,.85+(i%5===0?.15:0),.05));
    // segunda voz (armonía en terceras) en la segunda mitad para dar cuerpo
    C.mel.forEach(([t,m,d])=>{if(t>=C.len/2&&d>beat*.9){const harm=m-(SCALES[S.mode].includes((m-C.root+3+120)%12)?3:4);I[L==='violin'?'violin':L==='piano'?'piano':'flute'](t,harm,d,.32,.4);}});}
  const buf=await ctx.startRendering();
  // pliega la cola de reverberación al inicio para que el bucle no tenga costura
  const L=Math.round(C.len*SR),T=buf.length-L,ctx2=new OAC(2,L,SR),loop=ctx2.createBuffer(2,L,SR);
  for(let c=0;c<2;c++){const a=buf.getChannelData(c),o=loop.getChannelData(c);o.set(a.subarray(0,L));for(let i=0;i<T&&i<L;i++)o[i]+=a[L+i];}
  return {buf:loop,C};}

async function renderJingle(kind,name,seed,cfg){const C=compose(name,seed,cfg),S=C.S,ctx=new OAC(2,SR*4,SR),out=chain(ctx,.32),I=kit(ctx,out),{deg}=C,b=.16;
  if(kind==='win'){[0,2,4,7,4,7].forEach((d,i)=>I.strings(i*b,deg(d+7)-12,i===5?1.6:b*1.6,.9,0));[0,2,4,7,4,7].forEach((d,i)=>I[S.lead||'celesta'](i*b,deg(d+7),i===5?1.6:b*1.6,.8,.2));
    I.pad(5*b,[deg(0),deg(2),deg(4),deg(7)],1.8,.8);I.timp(5*b,deg(0)-24,.45);for(let i=0;i<6;i++)I.celesta(5*b+i*.08,deg(7+i*2)+12,.2,.6,(i%2?.4:-.4));}
  else{[4,3,1,0].forEach((d,i)=>I[S.lead||'celesta'](i*.32,deg(d+7)-(i===3?0:0),i===3?1.5:.3,.7,0));I.pad(.96,[deg(0)-1,deg(2)-1,deg(4)],1.6,.6);I.pizz(0,deg(0)-24,.3,1);I.pizz(.96,deg(0)-25,.3,1);}
  return ctx.startRendering();}

/* ---------- reproductor ----------
   La base suena en un elemento <audio> (así se oye aunque el iPhone esté en silencio);
   la capa de tensión va por WebAudio, sincronizada con la base. Mientras la canción se crea,
   suena la melodía corta de siempre para que nunca haya silencio. */
let ac=null,master=null,tense=null,cur=null,tenseLvl=0,badAt=0,want=null,timer=0,el=null,jel=null,unlocked=false,playingNew=false;const cache={};
const SIL=(()=>{const n=2205,dv=new DataView(new ArrayBuffer(44+n*2)),ws=(o,s)=>{for(let i=0;i<s.length;i++)dv.setUint8(o+i,s.charCodeAt(i));};ws(0,'RIFF');dv.setUint32(4,36+n*2,true);ws(8,'WAVE');ws(12,'fmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,22050,true);dv.setUint32(28,44100,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);ws(36,'data');dv.setUint32(40,n*2,true);return URL.createObjectURL(new Blob([dv.buffer],{type:'audio/wav'}));})();
function mkEl(){const a=new Audio();a.setAttribute('playsinline','');a.preload='auto';return a;}
function unlock(){if(unlocked)return;unlocked=true;try{A();}catch(e){}for(const a of[el||(el=mkEl()),jel||(jel=mkEl())]){try{a.src=SIL;a.muted=false;const p=a.play();if(p&&p.then)p.then(()=>{if(a.src===SIL&&!a.loop)a.pause();}).catch(()=>{unlocked=false;});}catch(e){}}}
['pointerdown','touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,unlock,{capture:true,passive:true}));
function A(){if(!ac){try{ac=(G.audio&&G.audio())||new AC();}catch(e){ac=new AC();}master=ac.createGain();master.gain.value=G.muted?0:.5;master.connect(ac.destination);}if(ac.state==='suspended')ac.resume();return ac;}
function wavURL(buf,gain=1){const n=buf.length,sr=buf.sampleRate,ch=[buf.getChannelData(0),buf.getChannelData(buf.numberOfChannels>1?1:0)];let pk=0;for(const c of ch)for(let i=0;i<n;i+=7)pk=Math.max(pk,Math.abs(c[i]));let ss=0,nn=0;for(const c of ch)for(let i=0;i<n;i+=13){ss+=c[i]*c[i];nn++;}const rms=Math.sqrt(ss/Math.max(1,nn))||1e-4;const g=gain*Math.min(pk>0?.98/pk:1,.12/rms);
  const dv=new DataView(new ArrayBuffer(44+n*4)),ws=(o,s)=>{for(let i=0;i<s.length;i++)dv.setUint8(o+i,s.charCodeAt(i));};
  ws(0,'RIFF');dv.setUint32(4,36+n*4,true);ws(8,'WAVE');ws(12,'fmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,2,true);dv.setUint32(24,sr,true);dv.setUint32(28,sr*4,true);dv.setUint16(32,4,true);dv.setUint16(34,16,true);ws(36,'data');dv.setUint32(40,n*4,true);
  let o=44,i=0;const step=60000;const L=ch[0],Rr=ch[1];
  return new Promise(res=>{const work=()=>{const e=Math.min(n,i+step);for(;i<e;i++){let v=L[i]*g;v=v>1?1:v<-1?-1:v;dv.setInt16(o,v*32767,true);v=Rr[i]*g;v=v>1?1:v<-1?-1:v;dv.setInt16(o+2,v*32767,true);o+=4;}
    if(i<n)setTimeout(work,0);else res(URL.createObjectURL(new Blob([dv.buffer],{type:'audio/wav'})));};work();});}
function songFor(name,dd){const day=dd||(G.ctl&&G.ctl.cur&&G.ctl.cur.d)||0;const cfg=DAYCFG[day]||null;const st=cfg?cfg.st:(OLDMAP[name]||'hero');return{st,seed:day*97+st.length*13+5,cfg};}
function get(st,seed,cfg){const k=st+'#'+seed;if(!cache[k]){const b=renderSong(st,seed,'base',cfg).then(async x=>{x.url=await wavURL(x.buf,(STY[st].vol||1));return x;});let tp=null;
  cache[k]={b,T:()=>tp||(tp=STY[st].tense==='none'?new Promise(()=>{}):b.then(()=>renderSong(st,seed,'tense',cfg)))};}return cache[k];}
/* transiciones: fundidos suaves (en iPhone el volumen de <audio> es fijo; ahí el corte se suaviza con la capa WebAudio) */
const VOL=.55;let elB=null,fadeT=new Map();
const volOK=(()=>{try{const a=new Audio();a.volume=.5;return Math.abs(a.volume-.5)<.01;}catch(e){return false;}})();
function fadeEl(a,to,ms,done){if(!a)return done&&done();clearInterval(fadeT.get(a));if(!volOK||ms<=0){try{a.volume=Math.max(0,Math.min(1,to));}catch(e){}done&&done();return;}
  const from=a.volume,t0=performance.now();const id=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;try{a.volume=Math.max(0,Math.min(1,from+(to-from)*e));}catch(x){}
    if(k>=1){clearInterval(id);fadeT.delete(a);done&&done();}},30);fadeT.set(a,id);}
function fadeOutStop(a,ms){if(!a||a.paused)return;fadeEl(a,0,ms,()=>{if(a.volume<.02||!volOK){try{a.pause();}catch(e){}}});}
let duck=1;function target(){return VOL*duck*(G.paused?.5:1);}
function stopAll(ms=900){clearInterval(timer);timer=0;playingNew=false;fadeOutStop(el,ms);fadeOutStop(elB,ms);
  if(tense&&ac){const T0=tense;try{T0.g.gain.cancelScheduledValues(ac.currentTime);T0.g.gain.setTargetAtTime(0.0001,ac.currentTime,ms/4000);T0.s.stop(ac.currentTime+ms/1000+.3);}catch(e){}}tense=null;}
function syncTense(buf){if(!el||!ac||!playingNew)return;const old=tense;A();const s=ac.createBufferSource();s.buffer=buf;s.loop=true;const g=ac.createGain();g.gain.value=0.0001;s.connect(g).connect(master);
  const off=(el.currentTime||0)%buf.duration;s.start(ac.currentTime+.03,off+.03);g.gain.setTargetAtTime(Math.max(0.0001,tenseLvl*.9),ac.currentTime+.03,.08);tense={s,g,buf,t0:ac.currentTime+.03-off};
  if(old){try{old.g.gain.setTargetAtTime(0.0001,ac.currentTime,.06);old.s.stop(ac.currentTime+.4);}catch(e){}}}
function intensityLoop(){clearInterval(timer);timer=setInterval(()=>{if(!playingNew||!el)return;
  const txt=((document.querySelector('#status')||{}).textContent||'')+' '+((document.querySelector('.a3-hud,.hud')||{}).textContent||'');
  let sec=null,m=txt.match(/⏱\s*(\d+):(\d\d)/);if(m)sec=+m[1]*60+ +m[2];else{m=txt.match(/(?:Tiempo|⏱)[^\d]{0,4}(\d+)\s*s?/i)||txt.match(/(\d+)\s*s\b/);if(m)sec=+m[1];}
  let tg=0;if(sec!=null)tg=sec<=10?1:sec<=25?.75:sec<=45?.35:0;if(Date.now()-badAt<7000)tg=Math.max(tg,.7);if(G.paused)tg=Math.min(tg,.2);if(G.music._force!=null)tg=G.music._force;
  tenseLvl+=(tg-tenseLvl)*.25;if(!fadeT.has(el)&&volOK&&Math.abs(el.volume-target())>.02)fadeEl(el,target(),500);if(!tense)return;
  const exp=((ac.currentTime-tense.t0)%tense.buf.duration+tense.buf.duration)%tense.buf.duration,real=(el.currentTime||0)%tense.buf.duration;let drift=Math.abs(exp-real);drift=Math.min(drift,tense.buf.duration-drift);
  if(drift>.08)syncTense(tense.buf);try{tense.g.gain.setTargetAtTime(G.muted?0.0001:tenseLvl*.9*duck,ac.currentTime,.4);}catch(e){}},500);}
function swapTo(url,fadeIn=1400){const old=el;el=(elB&&elB!==old)?elB:mkEl();elB=old;el.loop=true;el.src=url;el.muted=!!G.muted;try{el.volume=volOK?0:VOL;}catch(e){}
  const p=el.play();if(p&&p.catch)p.catch(()=>{});if(old)fadeOutStop(old,fadeIn);fadeEl(el,target(),fadeIn);return p;}
G.music={_render:async(st,seed,cfg,layer)=>{const x=await renderSong(st,seed,layer||"base",cfg);return await wavURL(x.buf,1);},
  start(name,day){const wasPlaying=el&&!el.paused;want=null;clearInterval(timer);playingNew=false;if(tense&&ac){try{tense.g.gain.setTargetAtTime(0.0001,ac.currentTime,.2);tense.s.stop(ac.currentTime+1);}catch(e){}tense=null;}
    if(!name){stopAll();return;}try{A();}catch(e){}duck=1;const {st,seed,cfg}=(name&&typeof name==='object')?{st:name.st,seed:name.seed||131,cfg:name}:songFor(name,day);const token={};want=token;cur={st,seed,cfg};
    const P=get(st,seed,cfg);let ready=false;
    // si la canción aún no está lista, entra con suavidad un tema corto y luego se funde con la canción completa
    const ph=setTimeout(()=>{if(ready||want!==token||!OLD||!OLD._r)return;try{swapTo(OLD._r(OLDMAP[name]?name:'cute'),900);}catch(e){}},wasPlaying?250:0);
    P.b.then(b=>{ready=true;clearTimeout(ph);if(want!==token)return;const pl=swapTo(b.url,1800);playingNew=true;if(pl&&pl.catch)pl.catch(()=>{playingNew=false;});
      tenseLvl=0;intensityLoop();setTimeout(()=>{if(want!==token)return;const go=()=>P.T().then(t=>{if(want===token&&playingNew)syncTense(t.buf);}).catch(()=>{});(window.requestIdleCallback||setTimeout)(go,{timeout:4000});},5000);}).catch(e=>{ready=true;});},
  stop(){want=null;stopAll(900);},
  mute(m){if(el)el.muted=m;if(elB)elB.muted=m;if(jel)jel.muted=m;if(master&&ac)master.gain.setTargetAtTime(m?0:.5,ac.currentTime,.05);OLD&&OLD.mute(m);},
  tension(v){this._force=v;},bad(){badAt=Date.now();},
  async jingle(kind){if(G.muted||(!playingNew&&kind==='lose'))return;const c=cur||songFor('cute');
    // la música baja con suavidad, suena la frase y luego se despide
    duck=kind==='win'?.3:.15;if(el&&volOK)fadeEl(el,target(),350);if(tense&&ac)try{tense.g.gain.setTargetAtTime(0.0001,ac.currentTime,.12);}catch(e){}
    try{const buf=await renderJingle(kind,c.st,c.seed,c.cfg);jel=jel||mkEl();jel.loop=false;jel.src=await wavURL(buf,.9);jel.volume=volOK?.9:1;jel.play().catch(()=>{});}catch(e){}
    setTimeout(()=>{want=null;stopAll(kind==='win'?1600:900);},kind==='win'?700:250);},
  _dbg:()=>({state:ac&&ac.state,el:el&&!el.paused,vol:el&&+el.volume.toFixed(2),src:el&&el.src.slice(0,10),tense:!!tense,cur:cur&&cur.st,newOn:playingNew}),_force:null,_r:OLD&&OLD._r,styleOf:d=>DAYSTY[d]||'hero',
  prerender(d){const {st,seed,cfg}=songFor('',d);const P=get(st,seed,cfg);return P.b;}
};
/* empieza a preparar la canción apenas ella toca un día (mientras lee la historia) */
document.addEventListener('click',e=>{const d=e.target.closest&&e.target.closest('[data-d]');if(d&&DAYCFG[d.dataset.d]){const x=songFor('',+d.dataset.d);get(x.st,x.seed,x.cfg);}},true);
/* engancha eventos: errores suben la tensión; ganar = fanfarria; perder = frase triste */
const w0=G.watch;G.watch=function(evt,data){try{if(/bad|wrong|hit|bump|miss|fall|hurt|lost|limit|fumble|nightmare|crow/.test(evt))G.music.bad();}catch(e){}return w0&&w0.apply(this,arguments);};
const b0=G.sfx.bad;G.sfx.bad=function(){G.music.bad();return b0.apply(this,arguments);};
const wn=G.sfx.win;G.sfx.win=function(){if(playingNew)G.music.jingle('win');else wn.apply(this,arguments);};
/* precalienta la canción de hoy mientras ella mira el calendario */
setTimeout(()=>{try{const d=new Date();if(d.getMonth()===11&&DAYSTY[d.getDate()]){const x=songFor('',d.getDate());get(x.st,x.seed,x.cfg);}}catch(e){}},4000);
})();
