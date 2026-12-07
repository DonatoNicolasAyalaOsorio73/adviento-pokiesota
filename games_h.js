/* Juegos exclusivos del día 24 */
(function(){
'use strict';
const {rnd,clamp}=G;const TAU=Math.PI*2;
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);};
const txt=(c,s,x,y,size=16,col='#fff',al='center')=>{c.font=`900 ${size}px Nunito,ui-rounded,system-ui,sans-serif`;c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';c.fillText(s,x,y);};
const hearts=(n,m)=>'♥'.repeat(Math.max(0,n))+'♡'.repeat(Math.max(0,m-n));
const parts=()=>{let a=[];return{add(x,y,col,n=12,sp=160){for(let i=0;i<n;i++){const an=Math.random()*TAU,v=40+Math.random()*sp;a.push({x,y,vx:Math.cos(an)*v,vy:Math.sin(an)*v,l:1,col,r:2+Math.random()*3});}},
  draw(c,dt,g=200){a.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=g*dt;p.l-=dt*1.4;c.globalAlpha=Math.max(0,p.l);c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.fill();c.globalAlpha=1;});a=a.filter(p=>p.l>0);}};};
const floats=()=>{let a=[];return{add(x,y,t,col='#fff'){a.push({x,y,t,col,l:1});},draw(c,dt){a.forEach(f=>{f.y-=40*dt;f.l-=dt*1.2;c.globalAlpha=Math.max(0,f.l);txt(c,f.t,f.x,f.y,16,f.col);c.globalAlpha=1;});a=a.filter(f=>f.l>0);}};};
const sky=(c,W,H,a,b)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);};

/* 1. REMOS ENTRE ICEBERGS */
G.games.row=cx=>{const goal=cx.opts.goal||500,LIV=cx.opts.lives||3;let dist=0,x=0,vx=0,spd=55,lives=LIV,inv=0,ice=[],fish=[],nextI=1,last='',oarL=0,oarR=0,nf=0;const P=parts(),Fl=floats();
  const A=G.arena(cx,{title:'Remos entre icebergs',text:'Toca a la izquierda para remar con el remo izquierdo y a la derecha para el derecho. Alterna para ir más rápido. Un remo empuja el bote hacia el lado contrario. Esquiva los icebergs.',btn:'¡A remar!',frame,minH:360});
  const {W,H,c}=A;x=W/2;const BY=H-90;
  const say=()=>cx.say(`${Math.floor(dist)}/${goal} m · Vidas ${hearts(lives,LIV)} · Peces ${nf}`);
  A.cv.addEventListener('pointerdown',e=>{if(!A.on)return;const[px]=A.pt(e);const side=px<W/2?'L':'R';
    if(side==='L'){vx+=70;oarL=1;}else{vx-=70;oarR=1;}
    if(last&&last!==side){spd=Math.min(150,spd+16);}else spd=Math.max(45,spd-6);last=side;G.tone(side==='L'?330:392,.05,'sine',.07);});
  function frame(dt,t){sky(c,W,H,'#16234a','#5a8fd0');const off=dist*8;
    for(let i=0;i<14;i++){const y=((i*53+off)%(H+40))-20;c.strokeStyle='#ffffff22';c.lineWidth=2;c.beginPath();c.moveTo((i*97)%W,y);c.quadraticCurveTo((i*97)%W+20,y-6,(i*97)%W+40,y);c.stroke();}
    if(A.on){dist+=spd*dt/6;spd=Math.max(45,spd-12*dt);vx*=Math.pow(.25,dt);x=clamp(x+vx*dt+Math.sin(t*.8)*14*dt,22,W-22);inv=Math.max(0,inv-dt);oarL=Math.max(0,oarL-dt*4);oarR=Math.max(0,oarR-dt*4);
      nextI-=dt;if(nextI<=0){const w=30+rnd(40);ice.push({x:20+Math.random()*(W-40),y:-40,w});if(Math.random()<.4)fish.push({x:20+Math.random()*(W-40),y:-80});nextI=clamp(1.3-dist/goal*.7,.55,1.3)*(.7+Math.random()*.6);}
      const mv=spd*dt*1.4;ice.forEach(o=>{o.y+=mv;if(!o.hit&&inv<=0&&Math.abs(o.x-x)<o.w/2+14&&Math.abs(o.y-BY)<o.w/2.6+16){o.hit=true;lives--;inv=1.3;G.sfx.bad();G.watch('hit');P.add(x,BY,'#bfe8ff',14);say();if(lives<=0){A.end();cx.lose('El bote chocó con un iceberg','Alterna los remos para avanzar rápido y usa un solo remo para esquivar.');}}});
      fish.forEach(f=>{f.y+=mv;if(!f.got&&Math.hypot(f.x-x,f.y-BY)<26){f.got=true;nf++;G.tone(880,.06,'sine',.08);Fl.add(f.x,f.y,'+1 pez','#ffd166');say();}});
      ice=ice.filter(o=>o.y<H+60);fish=fish.filter(f=>f.y<H+40&&!f.got);
      if(Math.floor(dist/10)!==Math.floor((dist-spd*dt/6)/10))say();
      if(dist>=goal*.9&&dist<goal*.95)G.prank(['¡Puse tres icebergs juntos! Jajaja, ya llegabas.','El último tramo lo decoré con hielo. Feliz Navidad.'],()=>{[-1,0,1].forEach(k=>ice.push({x:clamp(x+k*60,30,W-30),y:-60-Math.abs(k)*40,w:44}));});
      if(dist>=goal){A.end();G.sfx.ok();setTimeout(cx.win,600);}}
    ice.forEach(o=>{c.fillStyle='#e8f6ff';c.beginPath();c.moveTo(o.x-o.w/2,o.y+o.w/3);c.lineTo(o.x-o.w/3,o.y-o.w/3);c.lineTo(o.x+o.w/5,o.y-o.w/2.4);c.lineTo(o.x+o.w/2,o.y+o.w/3);c.closePath();c.fill();c.fillStyle='#9fd0ff';c.beginPath();c.moveTo(o.x+o.w/5,o.y-o.w/2.4);c.lineTo(o.x+o.w/2,o.y+o.w/3);c.lineTo(o.x+o.w/6,o.y+o.w/3);c.closePath();c.fill();});
    fish.forEach(f=>{c.fillStyle='#ffb86b';c.beginPath();c.ellipse(f.x,f.y,10,6,0,0,TAU);c.fill();c.beginPath();c.moveTo(f.x-8,f.y);c.lineTo(f.x-15,f.y-6);c.lineTo(f.x-15,f.y+6);c.fill();});
    if(!(inv>0&&Math.floor(inv*12)%2)){c.save();c.translate(x,BY);c.rotate(clamp(vx/600,-.3,.3));
      c.strokeStyle='#8a5a3c';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-10,0);c.lineTo(-30-oarL*6,10-oarL*18);c.moveTo(10,0);c.lineTo(30+oarR*6,10-oarR*18);c.stroke();
      c.fillStyle='#a0663a';c.beginPath();c.moveTo(-14,-22);c.quadraticCurveTo(0,-34,14,-22);c.lineTo(12,20);c.quadraticCurveTo(0,28,-12,20);c.closePath();c.fill();c.fillStyle='#c98549';c.beginPath();c.ellipse(0,0,9,18,0,0,TAU);c.fill();
      c.fillStyle='#ff9fbf';c.beginPath();c.arc(0,-2,7,0,TAU);c.fill();c.fillStyle='#e8455a';c.beginPath();c.moveTo(-6,-6);c.lineTo(0,-16);c.lineTo(6,-6);c.fill();c.restore();}
    rr(c,12,12,W-24,10,5);c.fillStyle='#ffffff55';c.fill();rr(c,12,12,(W-24)*clamp(dist/goal,0,1),10,5);c.fillStyle='#ffd166';c.fill();
    txt(c,'◀ remo izq.',W*.22,H-22,12,'#ffffffaa');txt(c,'remo der. ▶',W*.78,H-22,12,'#ffffffaa');P.draw(c,dt);Fl.draw(c,dt);}
  say();};

/* 2. EL SOMBRERO EN EL VIENTO */
G.games.hatwind=cx=>{const goal=cx.opts.goal||7,TIME=cx.opts.time||40;let caught=0,time=TIME,hx=0,hy=0,vx=60,vy=0,gust=0,birds=[],nb=2,stun=0;const P=parts(),Fl=floats();
  const A=G.arena(cx,{title:'El sombrero en el viento',text:`El viento se lleva el sombrero del barquero. Atrápalo ${goal} veces antes de que se acabe el tiempo: cada vez que lo agarras, el viento lo vuelve a soplar más fuerte. No toques a las gaviotas.`,btn:'¡A atraparlo!',frame,minH:360});
  const {W,H,c}=A;hx=W/2;hy=H/2;
  const say=()=>cx.say(`Sombrero ${caught}/${goal} · ${Math.ceil(time)} s`);
  A.cv.addEventListener('pointerdown',e=>{if(!A.on||stun>0)return;const[x,y]=A.pt(e);
    const bd=birds.find(b=>Math.hypot(b.x-x,b.y-y)<26);if(bd){stun=.8;caught=Math.max(0,caught-1);G.sfx.bad();G.watch('bird');Fl.add(x,y,'¡Gaviota! -1','#ff6b8a');say();return;}
    if(Math.hypot(hx-x,hy-y)<34){caught++;G.sfx.ok();P.add(hx,hy,'#ffd166',16);Fl.add(hx,hy-20,'¡Atrapado!','#ffd166');G.watch('catch',{n:caught});
      const a=Math.random()*TAU,s=140+caught*30;vx=Math.cos(a)*s;vy=Math.sin(a)*s;say();
      if(caught===goal-1)G.prank(['¡Soplé yo! Jajaja, ya lo tenías.','El viento soy yo. Wuuuu.'],()=>{vx*=1.6;vy*=1.6;time+=4;});
      if(caught>=goal){A.end();setTimeout(cx.win,600);}}else{G.tone(200,.05,'sine',.05);}});
  function frame(dt,t){sky(c,W,H,'#2f5d8f','#bfe6ff');c.fillStyle='#8a5a3c';c.fillRect(0,H-40,W,40);for(let i=0;i<W;i+=40){c.fillStyle='#a0663a';c.fillRect(i,H-40,36,40);}
    for(let i=0;i<5;i++){c.fillStyle='#c98549';rr(c,10+i*(W/5),H-80,W/5-16,40,6);c.fill();}
    if(A.on){time-=dt;stun=Math.max(0,stun-dt);gust-=dt;if(gust<=0){const a=Math.random()*TAU;vx+=Math.cos(a)*120;vy+=Math.sin(a)*120;gust=.8+Math.random()*1.2;}
      const sp=Math.hypot(vx,vy),mx=130+caught*35;if(sp>mx){vx*=mx/sp;vy*=mx/sp;}hx+=vx*dt;hy+=vy*dt;
      if(hx<24||hx>W-24){vx*=-1;hx=clamp(hx,24,W-24);}if(hy<40||hy>H-100){vy*=-1;hy=clamp(hy,40,H-100);}
      if(birds.length<nb+Math.floor(caught/2)&&Math.random()<dt*.8){const l=Math.random()<.5;birds.push({x:l?-30:W+30,y:50+Math.random()*(H-180),v:(l?1:-1)*(90+Math.random()*70)});}
      birds.forEach(b=>{b.x+=b.v*dt;});birds=birds.filter(b=>b.x>-50&&b.x<W+50);
      if(Math.floor(time*4)!==Math.floor((time+dt)*4))say();
      if(time<=0){A.end();cx.lose('El sombrero se fue volando','Anticipa hacia dónde va: el viento cambia cada segundo. Y no toques a las gaviotas.');}}
    birds.forEach(b=>{const w=Math.sin(t*14)*8;c.fillStyle='#fff';c.beginPath();c.ellipse(b.x,b.y,14,8,0,0,TAU);c.fill();c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.moveTo(b.x-4,b.y);c.lineTo(b.x-16,b.y-10-w);c.moveTo(b.x+4,b.y);c.lineTo(b.x+16,b.y-10-w);c.stroke();c.fillStyle='#ffb347';c.beginPath();c.moveTo(b.x+(b.v>0?13:-13),b.y);c.lineTo(b.x+(b.v>0?20:-20),b.y+2);c.lineTo(b.x+(b.v>0?13:-13),b.y+4);c.fill();});
    c.save();c.translate(hx,hy);c.rotate(Math.sin(t*4)*.4+vx/400);c.fillStyle='#3d3869';c.beginPath();c.ellipse(0,6,28,8,0,0,TAU);c.fill();rr(c,-15,-18,30,24,8);c.fill();c.fillStyle='#e8455a';c.fillRect(-15,0,30,6);c.restore();
    for(let i=0;i<6;i++){const y=((i*70+t*60)%H);c.strokeStyle='#ffffff55';c.lineWidth=2;c.beginPath();c.moveTo((i*91+t*120)%W,y);c.lineTo((i*91+t*120)%W+30,y-4);c.stroke();}
    rr(c,12,12,W-24,10,5);c.fillStyle='#ffffff55';c.fill();rr(c,12,12,(W-24)*clamp(time/TIME,0,1),10,5);c.fillStyle=time<10?'#ff6b8a':'#7fe0c0';c.fill();P.draw(c,dt);Fl.draw(c,dt);}
  say();};

/* 3. ESPEJOS DE CRISTAL (rayo de luz) */
G.games.mirrors=cx=>{const R=cx.opts.rows||7,C=cx.opts.cols||6;let grid,start,target,moves=0,over=false;const DV={R:[0,1],L:[0,-1],U:[-1,0],D:[1,0]};
  const turn=(d,m)=>m==='/'?{R:'U',U:'R',L:'D',D:'L'}[d]:{R:'D',D:'R',L:'U',U:'L'}[d];
  function gen(){for(let tr=0;tr<500;tr++){grid=Array.from({length:R},()=>Array(C).fill(null));const sr=rnd(R);let r=sr,c=0,d='R',seen=new Set(),mir=0,ok=true,steps=0;
      while(r>=0&&c>=0&&r<R&&c<C){const k=r*C+c;if(seen.has(k)){ok=false;break;}seen.add(k);steps++;
        if(steps>1&&Math.random()<.34){const m=Math.random()<.5?'/':'\\';const nd=turn(d,m);const nr=r+DV[nd][0],nc=c+DV[nd][1];if(nr>=0&&nc>=0&&nr<R&&nc<C&&!seen.has(nr*C+nc)){grid[r][c]={m,sol:m};d=nd;mir++;}}
        const nr=r+DV[d][0],nc=c+DV[d][1];if(nr<0||nc<0||nr>=R||nc>=C){target=[r,c];break;}r=nr;c=nc;}
      if(!ok||mir<(cx.opts.min||4)||steps<9||grid[target[0]][target[1]])continue;
      start=sr;let dec=0;while(dec<(cx.opts.decoys||4)){const a=rnd(R),b=rnd(C);if(!grid[a][b]&&!seen.has(a*C+b)){grid[a][b]={m:Math.random()<.5?'/':'\\',sol:null};dec++;}}
      grid.flat().forEach(g=>{if(g&&Math.random()<.75)g.m=g.m==='/'?'\\':'/';});if(trace().hit)continue;return;}}
  function trace(){let r=start,c=0,d='R';const path=[[r,-1]];let n=0;while(r>=0&&c>=0&&r<R&&c<C&&n++<200){path.push([r,c]);if(r===target[0]&&c===target[1])return{path,hit:true};const g=grid[r][c];if(g)d=turn(d,g.m);r+=DV[d][0];c+=DV[d][1];}path.push([r,c]);return{path,hit:false};}
  gen();const sz=G.fit(C+1,R,400,52);
  const wrap=G.h('div',{class:'board nopad mirr'});const cv=G.h('canvas',{width:(C+1)*sz*2,height:R*sz*2,style:`width:${(C+1)*sz}px;height:${R*sz}px;touch-action:none`});wrap.append(cv);cx.host.append(wrap,G.h('p',{class:'tip'},'Toca un espejo para girarlo. Guía el rayo de luz hasta el cristal de la puerta.'));
  const c=cv.getContext('2d');c.scale(2,2);let raf=0,tt=0;
  cv.addEventListener('pointerdown',e=>{if(over)return;const b=cv.getBoundingClientRect(),col=Math.floor((e.clientX-b.left)/(b.width/(C+1)))-1,row=Math.floor((e.clientY-b.top)/(b.height/R));if(col<0||row<0||row>=R||col>=C)return;const g=grid[row][col];if(!g)return;g.m=g.m==='/'?'\\':'/';moves++;G.tone(700,.05,'triangle',.06);if(moves%5===0)G.watch('turn',{n:moves});
    const tr=trace();cx.say(`Giros: ${moves}${tr.hit?' · ¡Llegó la luz!':''}`);if(tr.hit){over=true;G.sfx.ok();setTimeout(cx.win,900);}});
  function draw(){tt+=1/60;c.fillStyle='#1d1a3a';c.fillRect(0,0,(C+1)*sz,R*sz);
    for(let r=0;r<R;r++)for(let k=0;k<C;k++){c.fillStyle=(r+k)%2?'#262252':'#2c2860';c.fillRect((k+1)*sz,r*sz,sz,sz);}
    c.fillStyle='#ffd166';c.beginPath();c.arc(sz*.5,start*sz+sz/2,sz*.28,0,TAU);c.fill();
    const tx=(target[1]+1)*sz+sz/2,ty=target[0]*sz+sz/2;c.save();c.translate(tx,ty);c.rotate(tt);c.fillStyle='#8fd0ff';c.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;c.lineTo(Math.cos(a)*sz*.32,Math.sin(a)*sz*.32);}c.fill();c.restore();
    const tr=trace();c.strokeStyle='#fff6b0';c.lineWidth=4;c.shadowColor='#ffd166';c.shadowBlur=12;c.beginPath();tr.path.forEach(([r,k],i)=>{const x=(k+1)*sz+sz/2,y=r*sz+sz/2;i?c.lineTo(x,y):c.moveTo(x,y);});c.stroke();c.shadowBlur=0;
    for(let r=0;r<R;r++)for(let k=0;k<C;k++){const g=grid[r][k];if(!g)continue;const x=(k+1)*sz+sz/2,y=r*sz+sz/2,s=sz*.36;c.strokeStyle='#cfe6ff';c.lineWidth=6;c.lineCap='round';c.beginPath();if(g.m==='/'){c.moveTo(x-s,y+s);c.lineTo(x+s,y-s);}else{c.moveTo(x-s,y-s);c.lineTo(x+s,y+s);}c.stroke();c.strokeStyle='#ffffff';c.lineWidth=2;c.stroke();}
    raf=requestAnimationFrame(draw);}
  draw();cx.on(()=>cancelAnimationFrame(raf));cx.say('Giros: 0');};

/* 4. SALTOS DE GALLETA (mantén para cargar) */
G.games.cookiejump=cx=>{const goal=cx.opts.goal||10,LIV=cx.opts.lives||3;let plats=[],px=0,py=0,vx=0,vy=0,state='idle',charge=0,holding=false,jumps=0,lives=LIV,camX=0,crumble=0;const P=parts(),Fl=floats();
  const A=G.arena(cx,{title:'Saltos de galleta',text:`El puente se rompió en galletas flotantes. Mantén presionado para cargar el salto y suelta para saltar. Más carga, más lejos. Las galletas se desmoronan si te quedas mucho tiempo. Llega a la ${goal}ª galleta.`,btn:'¡A saltar!',start:()=>{},frame,minH:340});
  const {W,H,c}=A;const BY=H-110;
  const mk=i=>({x:i?plats[i-1].x+90+rnd(80)+Math.min(40,i*4):40,w:i?clamp(70-i*3,40,70):90,y:BY-(i?rnd(40):0)});
  for(let i=0;i<=goal+1;i++)plats.push(mk(i));px=plats[0].x+30;py=plats[0].y;let cur=0;
  const say=()=>cx.say(`Galleta ${cur}/${goal} · Vidas ${hearts(lives,LIV)}`);
  A.cv.addEventListener('pointerdown',e=>{e.preventDefault();if(A.on&&state==='idle'){holding=true;charge=0;}});
  const rel=()=>{if(!holding||!A.on)return;holding=false;if(state!=='idle')return;state='air';const p=clamp(charge,0,1);vx=120+p*330;vy=-(380+p*240);G.tone(500+p*300,.08,'triangle',.08);};
  A.cv.addEventListener('pointerup',rel);A.cv.addEventListener('pointercancel',rel);
  function frame(dt,t){sky(c,W,H,'#ffd9a8','#fff4d6');const mx=camX;c.fillStyle='#fff';c.fillRect(0,H-60,W,60);for(let i=0;i<10;i++){c.fillStyle='#ffffffaa';c.beginPath();c.ellipse((i*80-mx*.3)%(W+80),H-60,40,10,0,0,TAU);c.fill();}
    if(A.on){if(holding){charge=Math.min(1.15,charge+dt*.9);}
      if(state==='idle'){crumble+=dt;if(cur>0&&crumble>3.2){state='air';vx=0;vy=0;G.watch('crumble');Fl.add(px-camX,py-40,'¡Se desmoronó!','#e8455a');P.add(px-camX,py,'#c98549',14);plats[cur].gone=true;}}
      if(state==='air'){vy+=1100*dt;px+=vx*dt;py+=vy*dt;
        for(let i=0;i<plats.length;i++){const p=plats[i];if(p.gone||vy<0)continue;if(px>p.x-6&&px<p.x+p.w+6&&py>=p.y&&py-vy*dt<=p.y+2){py=p.y;state='idle';vx=0;vy=0;crumble=0;
          if(i>cur){const center=Math.abs(px-(p.x+p.w/2))<p.w*.18;cur=i;jumps++;G.sfx.ok();P.add(px-camX,py,'#ffd166',center?18:8);Fl.add(px-camX,py-30,center?'¡Perfecto!':'¡Bien!','#e8455a');if(center)G.watch('perfect');
            if(cur===goal-1)G.prank(['¡Mordí la siguiente galleta! Jajaja, ya llegabas.','Ñam. Me comí un pedacito de tu próxima galleta.'],()=>{const n=plats[cur+1];n.w=Math.max(30,n.w-22);n.x+=18;});
            if(cur>=goal){A.end();setTimeout(cx.win,700);}}say();break;}}
        if(py>H+40){lives--;G.sfx.bad();G.watch('fall');say();if(lives<=0){A.end();cx.lose('Te caíste a la leche helada','Mira la distancia y carga con calma. Cuando la barra se pone roja, te pasaste.');return;}
          state='idle';const p=plats[cur];if(p.gone){p.gone=false;}px=p.x+p.w/2;py=p.y;crumble=0;}}
      camX+=((px-W*.3)-camX)*Math.min(1,dt*3);}
    plats.forEach((p,i)=>{if(p.gone)return;const x=p.x-camX;if(x<-100||x>W+100)return;const sh=i===cur&&state==='idle'&&crumble>2?Math.sin(t*40)*2:0;
      c.fillStyle='#c98549';c.beginPath();c.ellipse(x+p.w/2+sh,p.y+10,p.w/2,14,0,0,TAU);c.fill();c.fillStyle='#e8b77a';c.beginPath();c.ellipse(x+p.w/2+sh,p.y+4,p.w/2,12,0,0,TAU);c.fill();
      c.fillStyle='#7a4a2e';[[-.25,0],[.15,-2],[.3,3]].forEach(([a,b])=>{c.beginPath();c.arc(x+p.w/2+a*p.w+sh,p.y+4+b,3,0,TAU);c.fill();});if(i===goal){txt(c,'META',x+p.w/2,p.y-30,14,'#e8455a');}});
    const hx=px-camX;c.save();c.translate(hx,py);const sq=holding?1-charge*.25:1;c.scale(1/sq*.9+.1,sq);c.fillStyle='#ff9fbf';c.beginPath();c.ellipse(0,-14,13,14,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-4,-18,3,0,TAU);c.arc(5,-18,3,0,TAU);c.fill();c.fillStyle='#3d3869';c.beginPath();c.arc(-3,-18,1.6,0,TAU);c.arc(6,-18,1.6,0,TAU);c.fill();c.fillStyle='#e8455a';c.beginPath();c.moveTo(-10,-24);c.lineTo(0,-40);c.lineTo(10,-24);c.fill();c.restore();
    if(holding){const p=clamp(charge,0,1);rr(c,hx-30,py-60,60,8,4);c.fillStyle='#ffffffaa';c.fill();rr(c,hx-30,py-60,60*p,8,4);c.fillStyle=charge>1?'#e8455a':'#2f9e63';c.fill();
      c.fillStyle='#3d386955';for(let k=1;k<7;k++){const tt2=k*.09,vx2=120+p*330,vy2=-(380+p*240);c.beginPath();c.arc(hx+vx2*tt2,py+vy2*tt2+550*tt2*tt2,3,0,TAU);c.fill();}}
    P.draw(c,dt);Fl.draw(c,dt);}
  say();};

/* 5. GUERRA DE BOLAS DE NIEVE (resortera) */
G.games.sling=cx=>{const shots0=cx.opts.shots||14;let shots=shots0,balls=[],sold=[],blocks=[],drag=null,wave=0,downs=0;const P=parts(),Fl=floats();
  const A=G.arena(cx,{title:'Guerra de bolas de nieve',text:'Arrastra hacia atrás desde la resortera y suelta para lanzar. Derriba a todos los soldados de nieve en tres oleadas. Las bolas son pocas: apunta bien.',btn:'¡Fuego!',frame,minH:340});
  const {W,H,c}=A;const GY=H-50,SX=60,SY=GY-60;
  function setWave(){sold=[];blocks=[];const base=W*.55;const n=[2,3,4][wave];for(let i=0;i<n;i++){const x=base+((W-base-30)/n)*i+20,hh=20+rnd(3)*22;blocks.push({x:x-16,y:GY-hh,w:32,h:hh});sold.push({x,y:GY-hh-16,r:14,down:false});}
    if(wave>0)blocks.push({x:base-30,y:GY-70-wave*15,w:14,h:70+wave*15});}
  setWave();const say=()=>cx.say(`Oleada ${wave+1}/3 · Bolas ${shots} · Derribados ${downs}`);
  A.cv.addEventListener('pointerdown',e=>{if(!A.on||shots<=0)return;const[x,y]=A.pt(e);if(Math.hypot(x-SX,y-SY)<70){drag={x,y};A.cv.setPointerCapture(e.pointerId);}});
  A.cv.addEventListener('pointermove',e=>{if(drag){const[x,y]=A.pt(e);drag.x=x;drag.y=y;}});
  A.cv.addEventListener('pointerup',()=>{if(!drag)return;const dx=SX-drag.x,dy=SY-drag.y,p=Math.min(1,Math.hypot(dx,dy)/90);drag=null;if(p<.12)return;
    const a=Math.atan2(dy,dx);balls.push({x:SX,y:SY,vx:Math.cos(a)*p*560,vy:Math.sin(a)*p*560,l:4});shots--;G.tone(300,.08,'triangle',.08);say();});
  function frame(dt,t){sky(c,W,H,'#cfe6ff','#f5f9ff');c.fillStyle='#fff';c.fillRect(0,GY,W,H-GY);c.fillStyle='#e6eefc';c.fillRect(0,GY,W,6);
    if(A.on){balls.forEach(b=>{b.vy+=520*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;
        if(b.y>GY-5){b.l=0;P.add(b.x,GY,'#fff',8);}
        blocks.forEach(k=>{if(b.l>0&&b.x>k.x&&b.x<k.x+k.w&&b.y>k.y&&b.y<k.y+k.h){b.l=0;P.add(b.x,b.y,'#bfe8ff',10);G.tone(200,.05,'square',.05);}});
        sold.forEach(s=>{if(b.l>0&&!s.down&&Math.hypot(b.x-s.x,b.y-s.y)<s.r+7){s.down=true;b.l=0;downs++;G.sfx.ok();P.add(s.x,s.y,'#fff',18);Fl.add(s.x,s.y-30,'¡Derribado!','#e8455a');G.watch('down',{n:downs});say();}});});
      balls=balls.filter(b=>b.l>0&&b.x<W+40);
      if(sold.every(s=>s.down)&&!balls.length){wave++;if(wave>=3){A.end();setTimeout(cx.win,600);}else{G.watch('wave');cx.toast('¡Oleada superada!');shots+=2;setWave();say();if(wave===2)G.prank(['¡Les construí un muro a los soldados! Jajaja.','Le di un casco a cada soldado. Bueno, un muro.'],()=>{blocks.push({x:W*.5,y:GY-110,w:16,h:110});});}}
      else if(shots<=0&&!balls.length&&sold.some(s=>!s.down)){A.end();cx.lose('Te quedaste sin bolas de nieve','Arrastra más lejos para más fuerza. Mira los puntitos: muestran la curva.');}}
    blocks.forEach(k=>{c.fillStyle='#bfe8ff';rr(c,k.x,k.y,k.w,k.h,4);c.fill();c.fillStyle='#ffffff88';c.fillRect(k.x+3,k.y+3,k.w-6,4);});
    sold.forEach(s=>{if(s.down){c.fillStyle='#fff';c.beginPath();c.ellipse(s.x,GY-4,16,6,0,0,TAU);c.fill();return;}const b=Math.sin(t*3+s.x)*1.5;c.fillStyle='#fff';c.beginPath();c.arc(s.x,s.y+b,s.r,0,TAU);c.fill();c.beginPath();c.arc(s.x,s.y-16+b,10,0,TAU);c.fill();
      c.fillStyle='#3d3869';c.beginPath();c.arc(s.x-3,s.y-17+b,1.8,0,TAU);c.arc(s.x+3,s.y-17+b,1.8,0,TAU);c.fill();c.fillStyle='#5aa8e6';c.fillRect(s.x-10,s.y-28+b,20,5);c.fillStyle='#ff9f43';c.beginPath();c.moveTo(s.x,s.y-15+b);c.lineTo(s.x+7,s.y-13+b);c.lineTo(s.x,s.y-12+b);c.fill();});
    c.strokeStyle='#8a5a3c';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(SX,GY);c.lineTo(SX,SY+10);c.moveTo(SX,SY+10);c.lineTo(SX-12,SY-10);c.moveTo(SX,SY+10);c.lineTo(SX+12,SY-10);c.stroke();
    if(drag){c.strokeStyle='#e8455a';c.lineWidth=3;c.beginPath();c.moveTo(SX-12,SY-10);c.lineTo(drag.x,drag.y);c.lineTo(SX+12,SY-10);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(drag.x,drag.y,8,0,TAU);c.fill();
      const dx=SX-drag.x,dy=SY-drag.y,p=Math.min(1,Math.hypot(dx,dy)/90),a=Math.atan2(dy,dx),vx=Math.cos(a)*p*560,vy=Math.sin(a)*p*560;c.fillStyle='#3d386966';for(let k=1;k<9;k++){const tt=k*.07;c.beginPath();c.arc(SX+vx*tt,SY+vy*tt+260*tt*tt,2.5,0,TAU);c.fill();}}
    balls.forEach(b=>{c.fillStyle='#fff';c.strokeStyle='#cfe6ff';c.lineWidth=2;c.beginPath();c.arc(b.x,b.y,7,0,TAU);c.fill();c.stroke();});
    for(let i=0;i<shots;i++){c.fillStyle='#fff';c.strokeStyle='#cfe6ff';c.beginPath();c.arc(16+i*12,20,5,0,TAU);c.fill();c.stroke();}
    P.draw(c,dt);Fl.draw(c,dt);}
  say();};

/* 6. BENGALAS A TIEMPO */
G.games.sparkler=cx=>{const goal=cx.opts.goal||10,TOT=cx.opts.total||14;let tries=0,ok=0,pos=0,dir=1,speed=.9,zone=.5,zw=.22,fw=[],cool=0;const P=parts();
  const A=G.arena(cx,{title:'Bengalas a tiempo',text:`Los soldados de nieve bailan si ven fuegos artificiales. Toca cuando la aguja esté en la zona dorada. Necesitas ${goal} de ${TOT}. La zona se mueve y se encoge.`,btn:'¡Que empiece el show!',frame,minH:340});
  const {W,H,c}=A;const say=()=>cx.say(`Fuegos ${ok}/${goal} · Bengalas ${TOT-tries}`);
  A.cv.addEventListener('pointerdown',()=>{if(!A.on||cool>0)return;tries++;cool=.35;const hit=Math.abs(pos-zone)<zw/2;
    if(hit){ok++;G.sfx.ok();const x=W*.2+Math.random()*W*.6,y=H*.25+Math.random()*H*.2;fw.push({x,y,t:0});['#ff6b8a','#ffd166','#7fe0c0','#8fd0ff','#c9b8ff'].forEach(col=>P.add(x,y,col,10,200));G.watch(Math.abs(pos-zone)<zw/6?'perfect':'hit');
      zw=Math.max(.08,zw-.012);speed=Math.min(2.1,speed+.08);zone=.15+Math.random()*.7;if(ok===goal-1)G.prank(['¡Mojé la mecha! Jajaja.','Le eché nieve a tu bengala. Ups.'],()=>{zw=Math.max(.07,zw*.7);speed+=.3;});}
    else{G.sfx.bad();G.watch('miss');P.add(W/2,H*.7,'#9aa0b8',8,60);}
    say();if(ok>=goal){A.end();setTimeout(cx.win,900);}else if(TOT-tries<goal-ok){A.end();cx.lose('Se acabaron las bengalas','No toques apenas entra: espera a que la aguja esté en el centro dorado.');}});
  function frame(dt,t){sky(c,W,H,'#1b1a45','#4a3f8f');for(let i=0;i<30;i++){c.fillStyle='#ffffff88';c.beginPath();c.arc((i*53)%W,(i*37)%(H*.6),1.2,0,TAU);c.fill();}
    c.fillStyle='#2c2457';for(let i=0;i<6;i++){c.fillRect(i*W/6+4,H-110-(i%2)*20,W/6-8,120);}
    if(A.on){cool=Math.max(0,cool-dt);pos+=dir*speed*dt;if(pos>1){pos=1;dir=-1;}if(pos<0){pos=0;dir=1;}}
    const bx=24,bw=W-48,by=H-50;rr(c,bx,by,bw,18,9);c.fillStyle='#ffffff33';c.fill();rr(c,bx+bw*(zone-zw/2),by,bw*zw,18,9);c.fillStyle='#ffd166';c.fill();rr(c,bx+bw*(zone-zw/6),by,bw*zw/3,18,9);c.fillStyle='#ffb000';c.fill();
    c.fillStyle='#fff';c.fillRect(bx+bw*pos-2,by-8,4,34);
    fw.forEach(f=>{f.t+=dt;c.strokeStyle=`rgba(255,240,180,${Math.max(0,1-f.t)})`;c.lineWidth=2;for(let k=0;k<12;k++){const a=k/12*TAU,r=f.t*90;c.beginPath();c.moveTo(f.x+Math.cos(a)*r*.6,f.y+Math.sin(a)*r*.6);c.lineTo(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r);c.stroke();}});fw=fw.filter(f=>f.t<1.2);
    P.draw(c,dt,60);}
  say();};

/* 7. CHOCOLATE EN LOS FRASCOS */
G.games.pour=cx=>{const goal=cx.opts.goal||6;let jar=0,level=0,flow=0,holding=false,lo=.6,hi=.75,jw=90,done=0,state='fill',fails=0,wait=0;const P=parts(),Fl=floats();const MAXF=cx.opts.fails||3;
  const A=G.arena(cx,{title:'Chocolate en los frascos',text:`Mantén presionado para servir chocolate caliente y derretir el frasco. Debes llenarlo hasta la franja dorada: el chorro sigue cayendo un poquito cuando sueltas. Llena ${goal} frascos. Si te pasas ${MAXF} veces, se acaba.`,btn:'¡A servir!',frame,minH:340});
  const {W,H,c}=A;const say=()=>cx.say(`Frascos ${done}/${goal} · Derrames ${fails}/${MAXF}`);
  const next=()=>{jar++;level=0;flow=0;state='fill';const k=done/goal;jw=clamp(90-k*35+rnd(10),44,100);const band=clamp(.16-k*.08,.06,.16);lo=.45+Math.random()*.35;hi=lo+band;};
  A.cv.addEventListener('pointerdown',e=>{e.preventDefault();if(A.on&&state==='fill')holding=true;});const up=()=>{holding=false;};A.cv.addEventListener('pointerup',up);A.cv.addEventListener('pointercancel',up);
  function frame(dt,t){sky(c,W,H,'#3b2a2a','#6a4a3a');c.fillStyle='#8a5a3c';c.fillRect(0,H-60,W,60);
    const jh=170,jx=W/2-jw/2,jy=H-60-jh,rate=.38+done*.05;
    if(A.on){if(state==='fill'){if(holding)flow=Math.min(1,flow+dt*6);else flow=Math.max(0,flow-dt*2.2);level+=flow*rate*dt;
        if(level>1){state='spill';fails++;G.sfx.bad();G.watch('spill');Fl.add(W/2,jy-20,'¡Se derramó!','#ff6b8a');say();wait=1.1;if(fails>=MAXF){A.end();cx.lose('Se derramó todo el chocolate','Suelta antes de llegar a la franja: el chorro sigue cayendo un momento.');}}
        else if(!holding&&flow<=0.01&&level>0.02){if(level>=lo&&level<=hi){state='ok';done++;G.sfx.ok();P.add(W/2,jy,'#ffd166',18);Fl.add(W/2,jy-20,Math.abs(level-(lo+hi)/2)<(hi-lo)/6?'¡Perfecto!':'¡Bien!','#ffd166');G.watch('fill',{n:done});say();wait=1;
            if(done===goal-1)G.prank(['¡Le di un empujoncito al frasco! Jajaja, ahora es más chiquito.','Cambié el frasco por uno de juguete. Suerte.'],()=>{});}
          else if(level<lo){state='fill';}else{state='spill';fails++;G.sfx.bad();G.watch('spill');say();wait=1.1;if(fails>=MAXF){A.end();cx.lose('Se derramó todo el chocolate','Suelta antes de llegar a la franja.');}}}}
      else{wait-=dt;if(wait<=0){if(done>=goal){A.end();setTimeout(cx.win,300);state='end';}else if(state!=='end')next();}}}
    c.fillStyle='#c98549';rr(c,W/2-40,10,80,40,10);c.fill();c.fillStyle='#a0663a';c.fillRect(W/2-6,46,12,14);
    if(flow>0){c.fillStyle='#6b3a22';c.fillRect(W/2-4*flow,60,8*flow,jy+jh*(1-level)-60);}
    c.fillStyle='#ffffff22';rr(c,jx,jy,jw,jh,14);c.fill();c.strokeStyle='#fff';c.lineWidth=3;rr(c,jx,jy,jw,jh,14);c.stroke();
    c.save();rr(c,jx,jy,jw,jh,14);c.clip();const lv=Math.min(level,1.1);c.fillStyle='#7a4428';c.fillRect(jx,jy+jh*(1-lv),jw,jh*lv+4);c.fillStyle='#9a5a38';c.beginPath();for(let x=0;x<=jw;x+=6)c.lineTo(jx+x,jy+jh*(1-lv)+Math.sin(x/8+t*6)*2);c.lineTo(jx+jw,jy+jh*(1-lv)+8);c.lineTo(jx,jy+jh*(1-lv)+8);c.fill();c.restore();
    c.fillStyle='#ffd16655';c.fillRect(jx-10,jy+jh*(1-hi),jw+20,jh*(hi-lo));c.strokeStyle='#ffd166';c.lineWidth=2;c.strokeRect(jx-10,jy+jh*(1-hi),jw+20,jh*(hi-lo));
    if(state==='spill'){c.fillStyle='#7a4428';c.beginPath();c.ellipse(W/2,H-58,jw,10,0,0,TAU);c.fill();}
    txt(c,'Mantén para servir',W/2,H-28,13,'#ffffffaa');P.draw(c,dt);Fl.draw(c,dt);}
  next();jar=0;say();};

/* 8. CABLE DE LUCES (no toques los bordes) */
G.games.buzz=cx=>{const LIV=cx.opts.lives||3;let lives=LIV,prog=0,dragging=false,rx=0,ry=0,cp=0,inv=0,pts=[];const P=parts();
  const A=G.arena(cx,{title:'El cable de luces',text:'Arrastra la chispa de luz por dentro del cable mágico, de un extremo al otro, sin tocar los bordes. Si tocas, pierdes una vida y vuelves al último foco encendido.',btn:'¡A conectar!',frame,minH:360});
  const {W,H,c}=A;const N=140;
  for(let i=0;i<=N;i++){const k=i/N,y=40+k*(H-80);const x=W/2+Math.sin(k*9.5)*(W*.3)*Math.sin(k*3+.6)+Math.sin(k*23)*12;pts.push([x,y]);}
  const width=i=>clamp(26-i/N*12,13,26);const cps=[0,35,70,105];rx=pts[0][0];ry=pts[0][1];
  const say=()=>cx.say(`Recorrido ${Math.round(prog/N*100)}% · Vidas ${hearts(lives,LIV)}`);
  const near=(x,y)=>{let best=1e9,bi=0;for(let i=Math.max(0,prog-12);i<=Math.min(N,prog+12);i++){const d=Math.hypot(pts[i][0]-x,pts[i][1]-y);if(d<best){best=d;bi=i;}}return[best,bi];};
  A.cv.addEventListener('pointerdown',e=>{if(!A.on)return;const[x,y]=A.pt(e);if(Math.hypot(x-rx,y-ry)<34){dragging=true;A.cv.setPointerCapture(e.pointerId);}});
  A.cv.addEventListener('pointermove',e=>{if(!dragging||!A.on||inv>0)return;const[x,y]=A.pt(e);rx=x;ry=y;const[dd,bi]=near(x,y);
    if(dd>width(bi)){dragging=false;lives--;inv=.8;G.sfx.bad();G.watch('zap');P.add(x,y,'#ffd166',18);say();if(lives<=0){A.end();cx.lose('Se quemó el cable','Ve despacio en las curvas: el cable se pone más angosto al final.');return;}
      const back=cps.filter(c2=>c2<=prog).pop()||0;prog=back;rx=pts[back][0];ry=pts[back][1];return;}
    if(bi>prog){prog=bi;cps.forEach(c2=>{if(prog>=c2&&c2>cp){cp=c2;G.sfx.ok();G.watch('cp');}});if(prog>=N*.85)G.prank(['¡Moví el cable un poquito! Jajaja.','El ratón sacudió el cable. Ups.'],()=>{for(let i=Math.ceil(N*.85);i<=N;i++)pts[i][0]+=Math.sin(i)*10;});say();if(prog>=N){A.end();G.sfx.ok();setTimeout(cx.win,600);}}});
  A.cv.addEventListener('pointerup',()=>{dragging=false;});
  function frame(dt,t){sky(c,W,H,'#141238','#2c2850');inv=Math.max(0,inv-dt);
    c.lineCap='round';c.lineJoin='round';for(let pass=0;pass<2;pass++){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=pass?'#2c2850':'#5a4aa0';c.lineWidth=pass?40:46;}
    for(let i=0;i<N;i++){c.strokeStyle=i<prog?'#5a4aa0':'#3b3470';c.lineWidth=width(i)*2;c.beginPath();c.moveTo(pts[i][0],pts[i][1]);c.lineTo(pts[i+1][0],pts[i+1][1]);c.stroke();}
    for(let i=0;i<N;i+=7){const on=i<prog;c.fillStyle=on?['#ff6b8a','#ffd166','#7fe0c0','#8fd0ff'][(i/7)%4]:'#ffffff22';c.beginPath();c.arc(pts[i][0]+width(i)+6,pts[i][1],4,0,TAU);c.fill();}
    cps.forEach(k=>{c.fillStyle=k<=cp?'#2f9e63':'#ffffff44';c.beginPath();c.arc(pts[k][0],pts[k][1],7,0,TAU);c.fill();});
    c.fillStyle='#ffcf33';c.beginPath();c.arc(pts[N][0],pts[N][1]+10,12,0,TAU);c.fill();txt(c,'árbol',pts[N][0],pts[N][1]+30,11,'#ffd166');
    const pulse=1+Math.sin(t*10)*.15;c.fillStyle='#fff6b0';c.shadowColor='#ffd166';c.shadowBlur=16;c.beginPath();c.arc(rx,ry,8*pulse,0,TAU);c.fill();c.shadowBlur=0;
    if(!dragging&&A.on)txt(c,'Toca la chispa y arrastra',W/2,H-16,12,'#ffffffaa');P.draw(c,dt);}
  say();};

/* 9. JEFE FINAL: DON ESCARCHA */
G.games.frostboss=cx=>{const O=cx.opts;const MAXHP=O.hp||100,LIV=O.lives||5;let hp=MAXHP,lives=LIV,px=0,py=0,tx=0,ty=0,inv=0,shots=[],bolts=[],pat=0,patT=2,fireT=0,phase=1,shield=O.shield?1:0,said={},stopped=false,bx=0,lightsN=0,pickups=[];const P=parts(),Fl=floats();
  const A=G.arena(cx,{title:'Duelo contra Don Escarcha',text:'Arrastra el dedo para moverte y esquivar el hielo. Mientras mantienes el dedo, lanzas luces al mago. Recoge las estrellas tibias: te devuelven vida. Don Escarcha tiene tres fases.',btn:'¡A salvar la Navidad!',frame,minH:400});
  const {W,H,c}=A;px=W/2;py=H-70;tx=px;ty=py;bx=W/2;let held=false;
  const say=()=>cx.say(`Don Escarcha ${Math.max(0,Math.round(hp/MAXHP*100))}% · Vidas ${hearts(lives,LIV)}${shield?' · Copito te cubre':''}`);
  A.cv.addEventListener('pointerdown',e=>{held=true;A.cv.setPointerCapture(e.pointerId);const[x,y]=A.pt(e);tx=x;ty=Math.max(H*.45,y-40);});
  A.cv.addEventListener('pointermove',e=>{if(!held)return;const[x,y]=A.pt(e);tx=x;ty=clamp(y-40,H*.45,H-30);});
  A.cv.addEventListener('pointerup',()=>{held=false;});
  const speakB=(t)=>{bubble={t,l:3};};let bubble=null;
  function pattern(){const lv=phase;if(pat%3===0){for(let k=-3;k<=3;k++)shots.push({x:bx,y:110,vx:k*45*(1+lv*.15),vy:150+lv*25});}
    else if(pat%3===1){const a=Math.atan2(py-110,px-bx);for(let k=0;k<3+lv;k++)shots.push({x:bx,y:110,vx:Math.cos(a)*(190+k*25),vy:Math.sin(a)*(190+k*25)});}
    else{for(let k=0;k<6+lv*2;k++)shots.push({x:20+Math.random()*(W-40),y:-10-Math.random()*120,vx:0,vy:140+lv*30+Math.random()*60});}
    pat++;}
  function frame(dt,t){sky(c,W,H,'#0f1a3a','#3f5fb8');for(let i=0;i<26;i++){c.fillStyle='#ffffff66';c.beginPath();c.arc((i*61+t*15)%W,(i*43+t*40)%H,1.5,0,TAU);c.fill();}
    if(A.on&&!stopped){px+=(tx-px)*Math.min(1,dt*12);py+=(ty-py)*Math.min(1,dt*12);bx=W/2+Math.sin(t*.9)*W*.28;inv=Math.max(0,inv-dt);
      patT-=dt;if(patT<=0){pattern();patT=clamp(2.1-phase*.4,.9,2.1);}
      fireT-=dt;if(held&&fireT<=0){bolts.push({x:px,y:py-14});fireT=.18;G.tone(900,.02,'sine',.03);}
      bolts.forEach(b=>{b.y-=420*dt;if(!b.hit&&Math.abs(b.x-bx)<34&&Math.abs(b.y-100)<34){b.hit=true;hp-=1+(O.bonus||0)*.5;P.add(b.x,b.y,'#ffd166',4,90);}});bolts=bolts.filter(b=>b.y>-10&&!b.hit);
      shots.forEach(s=>{s.x+=s.vx*dt;s.y+=s.vy*dt;if(!s.gone&&inv<=0&&Math.hypot(s.x-px,s.y-py)<16){s.gone=true;if(shield){shield=0;G.watch('cover');Fl.add(px,py-30,'¡Copito te cubrió!','#8fd0ff');}else{lives--;inv=1.2;G.sfx.bad();G.watch('hit');P.add(px,py,'#bfe8ff',14);}say();
          if(lives<=0){A.end();cx.lose('Don Escarcha te congeló','Mantente lejos del centro cuando lanza el abanico y muévete de lado cuando apunta hacia ti.');}}});shots=shots.filter(s=>!s.gone&&s.y<H+20&&s.x>-20&&s.x<W+20);
      if(Math.random()<dt*.18)pickups.push({x:30+Math.random()*(W-60),y:-10});
      pickups.forEach(p=>{p.y+=90*dt;if(!p.got&&Math.hypot(p.x-px,p.y-py)<24){p.got=true;lightsN++;if(lives<LIV){lives++;Fl.add(px,py-30,'+1 vida','#ffd166');}G.sfx.ok();say();}});pickups=pickups.filter(p=>!p.got&&p.y<H+20);
      const fr=hp/MAXHP;
      if(fr<.66&&!said.p2){said.p2=1;phase=2;speakB('¡Basta de juegos! ¡Ventisca!');G.watch('phase2');}
      if(fr<.33&&!said.p3){said.p3=1;phase=3;speakB('¿Por qué… por qué sigues brillando?');G.watch('phase3');}
      if(fr<.08&&!said.pr)G.prank(['¡Le di una bebida caliente a Don Escarcha! Jajaja, se recuperó un poco.','Ups, le presté mi bufanda al mago. Se curó.'],()=>{hp+=MAXHP*.12;});
      if(fr<.2&&O.kind&&!said.hug){said.hug=1;stopped=true;G.sheet?G.sheet('Don Escarcha baja el bastón','Está temblando. Por primera vez en siglos, alguien no le tiene miedo. ¿Qué haces?',{mood:'',list:[
          ['Ofrecerle un abrazo','primary',()=>{cx.report&&cx.report({spared:['wizard']});A.end();G.watch('hug');setTimeout(cx.win,500);}],['Terminar el duelo','ghost',()=>{stopped=false;}]]}):stopped=false;}
      if(hp<=0){hp=0;A.end();P.add(bx,100,'#fff',40,220);setTimeout(cx.win,900);}
      if(Math.random()<dt*2)say();}
    // mago
    const bob=Math.sin(t*2)*4;c.save();c.translate(bx,100+bob);c.fillStyle='#5a7fd6';c.beginPath();c.moveTo(-30,40);c.lineTo(-14,-6);c.lineTo(14,-6);c.lineTo(30,40);c.closePath();c.fill();c.fillStyle='#dff2ff';c.beginPath();c.arc(0,-14,16,0,TAU);c.fill();
    c.fillStyle='#3f5fb8';c.beginPath();c.moveTo(-18,-20);c.lineTo(0,-56);c.lineTo(18,-20);c.closePath();c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(-12,-6);c.quadraticCurveTo(0,26,12,-6);c.fill();
    c.fillStyle='#3d3869';c.beginPath();c.arc(-6,-15,2.5,0,TAU);c.arc(6,-15,2.5,0,TAU);c.fill();c.strokeStyle='#8a6a4a';c.lineWidth=4;c.beginPath();c.moveTo(30,-20);c.lineTo(30,40);c.stroke();c.fillStyle='#8fd0ff';c.beginPath();c.arc(30,-24,7+Math.sin(t*6)*1.5,0,TAU);c.fill();c.restore();
    rr(c,20,14,W-40,10,5);c.fillStyle='#ffffff33';c.fill();rr(c,20,14,(W-40)*clamp(hp/MAXHP,0,1),10,5);c.fillStyle=phase===3?'#ff6b8a':phase===2?'#ffb86b':'#8fd0ff';c.fill();txt(c,'Don Escarcha',W/2,34,11,'#ffffffcc');
    if(bubble){bubble.l-=dt;c.globalAlpha=clamp(bubble.l,0,1);c.font='900 13px Nunito,sans-serif';const tw=c.measureText(bubble.t).width+20;rr(c,clamp(bx-tw/2,6,W-tw-6),44,tw,26,13);c.fillStyle='#fff';c.fill();txt(c,bubble.t,clamp(bx,tw/2+6,W-tw/2-6),57,13,'#3d3869');c.globalAlpha=1;if(bubble.l<=0)bubble=null;}
    shots.forEach(s=>{c.save();c.translate(s.x,s.y);c.rotate(Math.atan2(s.vy,s.vx));c.fillStyle='#bfe8ff';c.beginPath();c.moveTo(10,0);c.lineTo(-6,-5);c.lineTo(-6,5);c.closePath();c.fill();c.restore();});
    bolts.forEach(b=>{c.fillStyle='#ffd166';c.shadowColor='#ffd166';c.shadowBlur=10;c.beginPath();c.arc(b.x,b.y,4,0,TAU);c.fill();c.shadowBlur=0;});
    pickups.forEach(p=>{c.save();c.translate(p.x,p.y);c.rotate(t*2);c.fillStyle='#ffcf33';c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5,r=i%2?5:11;c.lineTo(Math.sin(a)*r,-Math.cos(a)*r);}c.fill();c.restore();});
    if(!(inv>0&&Math.floor(inv*12)%2)){c.save();c.translate(px,py);c.fillStyle='#ff9fbf';c.beginPath();c.ellipse(0,0,13,15,0,0,TAU);c.fill();c.fillStyle='#e8455a';c.beginPath();c.moveTo(-10,-10);c.lineTo(0,-28);c.lineTo(10,-10);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-4,-3,3,0,TAU);c.arc(5,-3,3,0,TAU);c.fill();c.fillStyle='#3d3869';c.beginPath();c.arc(-3,-3,1.6,0,TAU);c.arc(6,-3,1.6,0,TAU);c.fill();
      if(shield){c.strokeStyle='#8fd0ffaa';c.lineWidth=3;c.beginPath();c.arc(0,0,22,0,TAU);c.stroke();}c.restore();}
    if(A.on&&!held)txt(c,'Mantén el dedo para moverte y disparar',W/2,H-14,12,'#ffffffaa');P.draw(c,dt,40);Fl.draw(c,dt);}
  say();};
})();
