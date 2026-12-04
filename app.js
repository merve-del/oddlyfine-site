{
const INK='#1E1B2E',CREAM='#FFF4DC',PAL=['#FF5E5B','#FFD23F','#FF9EC4','#B79CF5','#4D9DE0','#6FDDA0'];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NS='http://www.w3.org/2000/svg';const mk=(p,t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const OF=window.OF,ORD=OF.order,LT=OF.letters;
const view=document.getElementById('view');

/* ---------- ikonlar (telefon alt menüsü) ---------- */
const IC={
 ev0:'<path d="M4 12 13 4l9 8v10H4z"/><circle cx="13" cy="16" r="3" fill="#FF5E5B"/>',
 ofis:'<rect x="3" y="8" width="20" height="14" rx="2"/><path d="M9 8V5h8v3M3 14h20"/>',
 dizi:'<rect x="3" y="6" width="20" height="14" rx="3"/><path d="M9 2l4 4 4-4M9 23h8"/>',
 laf:'<path d="M4 5h18v12H11l-5 4v-4H4z"/><path d="M8 11h10" stroke="#FF5E5B"/>',
 yumak:'<circle cx="13" cy="13" r="9"/><path d="M6 9q7-4 14 2M5 14q8-5 16 2M8 20q5-6 12-3"/>',
 film:'<rect x="3" y="9" width="20" height="13" rx="2"/><path d="M3 9 21 4l1 4M8 7.5l2 3M14 6l2 3"/>',
 igne:'<path d="M5 21 20 6"/><ellipse cx="20.5" cy="5.5" rx="2" ry="3.4" transform="rotate(45 20.5 5.5)"/><path d="M3 9q4 2 6-2" stroke="#FF5E5B"/>',
 not:'<path d="M6 3h11l4 4v16H6z"/><path d="M10 10h7M10 14h7M10 18h4"/>',
 ev:'<path d="M5 13V9a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v4"/><path d="M3 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v6H3z"/><path d="M6 19v2M20 19v2"/>'};
const icon=k=>`<svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#1E1B2E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
document.getElementById('links').innerHTML=ORD.map(k=>`<a href="#/${k}" style="--c:${LT[k].c}" aria-label="${LT[k].L} sayfası">${LT[k].L}</a>`).join('');
document.getElementById('tab').innerHTML=`<a href="#/" style="--c:#FFF4DC" aria-label="ana sayfa">${icon('ev0')}</a>`+ORD.map(k=>`<a href="#/${k}" style="--c:${LT[k].c}" aria-label="${LT[k].L} sayfası">${icon(LT[k].icon)}</a>`).join('');

/* ---------- arka plan: akan iplikler ---------- */
const bg=document.getElementById('bg'),bx=bg.getContext('2d');let BW,BH,strands=[];
function bgSize(){const d=devicePixelRatio||1;BW=innerWidth;BH=innerHeight;bg.width=BW*d;bg.height=BH*d;bx.setTransform(d,0,0,d,0,0);
 strands=Array.from({length:Math.round(BW/24)},()=>({x:Math.random()*BW,y:Math.random()*BH*1.4-BH*.2,l:80+Math.random()*220,v:.25+Math.random()*.9,a:Math.random()*6,w:.7+Math.random()*1.1,c:PAL[Math.random()*6|0],st:Math.random()<.35}))}
function bgDraw(t){bx.clearRect(0,0,BW,BH);for(const s of strands){bx.strokeStyle=s.c;bx.globalAlpha=.32;bx.lineWidth=s.w;bx.setLineDash(s.st?[6,6]:[]);bx.beginPath();for(let k=0;k<=s.l;k+=8){const x=s.x+Math.sin((s.y+k)/60+s.a+t/1800)*14;k?bx.lineTo(x,s.y+k):bx.moveTo(x,s.y)}bx.stroke();
 bx.globalAlpha=.6;bx.fillStyle=s.c;bx.beginPath();bx.arc(s.x+Math.sin((s.y+s.l)/60+s.a+t/1800)*14,s.y+s.l,1.8,0,7);bx.fill();
 if(!reduce){s.y+=s.v;if(s.y>BH+20){s.y=-s.l-Math.random()*200;s.x=Math.random()*BW}}}bx.globalAlpha=1;bx.setLineDash([])}

/* ---------- geçiş perdesi ---------- */
const cur=document.getElementById('curtain');
function go(hash,x,y,c){if(reduce){location.hash=hash;return}cur.style.setProperty('--x',x+'px');cur.style.setProperty('--y',y+'px');cur.style.setProperty('--c',c);cur.classList.add('on');setTimeout(()=>{if(location.hash===hash){route()}else location.hash=hash},430)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#/"]');if(!a||e.metaKey||e.ctrlKey)return;e.preventDefault();const r=a.getBoundingClientRect();go(a.getAttribute('href'),r.left+r.width/2,r.top+r.height/2,getComputedStyle(a).getPropertyValue('--c')||'#FFD23F')});

/* ---------- hero: iplere asılı harfler; harfi çek, sayfası açılsın ---------- */
const LS=[{f:'oddly0.png',w:182,h:227,ax:82,k:'o'},{f:'oddly1.png',w:170,h:227,ax:84,k:'d'},{f:'oddly2.png',w:169,h:227,ax:72,k:'d'},{f:'oddly3.png',w:152,h:227,ax:52,k:'l'},{f:'oddly4.png',w:179,h:227,ax:38,k:'y'},{f:'fine0.png',w:157,h:221,ax:81,k:'f'},{f:'fine1.png',w:74,h:221,ax:32,k:'i'},{f:'fine2.png',w:186,h:221,ax:153,k:'n'},{f:'fine3.png',w:160,h:221,ax:76,k:'e'}];
let sign=null,lets=[],ropes=[],sc=1;
function buildSign(){sign=document.getElementById('sign');lets=[];ropes=[];if(!sign)return;const ss=sign.querySelector('svg');ss.innerHTML='';const SW=sign.clientWidth,SH=sign.clientHeight;sc=Math.min(SW/1000,SH/560);
 [LS.slice(0,5),LS.slice(5)].forEach((row,ri)=>{const gap=14*sc,tw=row.reduce((a,l)=>a+l.w*sc,0)+gap*(row.length-1);let x=(SW-tw)/2;const y0=ri?SH*.52:SH*.04,sag=ri?22*sc:30*sc;
  const x0=x-40*sc,x1=x+tw+40*sc;ropes.push({x0,x1,y0});
  const dd=`M${x0} ${y0} Q${(x0+x1)/2} ${y0+sag*2} ${x1} ${y0}`;mk(ss,'path',{d:dd,fill:'none',stroke:INK,'stroke-width':6*sc+2,'stroke-linecap':'round'});mk(ss,'path',{d:dd,fill:'none',stroke:'#FF5E5B','stroke-width':3*sc+1,'stroke-dasharray':`${14*sc} ${10*sc}`});
  for(const l of row){const px=x+l.ax*sc,u=(px-x0)/(x1-x0),py=(1-u)*(1-u)*y0+2*u*(1-u)*(y0+sag*2)+u*u*y0;
   const G=mk(ss,'g',{});const str=mk(G,'line',{x1:0,y1:0,x2:0,y2:26*sc,stroke:INK,'stroke-width':2.5});
   const im=mk(G,'image',{href:l.f,x:-l.ax*sc,y:22*sc,width:l.w*sc,height:l.h*sc,tabindex:0,role:'link','aria-label':LT[l.k].L+' sayfasını aç'});
   mk(ss,'circle',{cx:px,cy:py,r:6*sc+2,fill:CREAM,stroke:INK,'stroke-width':2.5});
   const o={G,str,im,px,py,a:0,w:0,len:(l.h*.6+26)*sc,L:-l.ax*sc-gap/2-.5,R:(l.w-l.ax)*sc+gap/2+.5,m:1,row:ri,pull:0,pv:0,k:l.k,drag:null,hold:false};lets.push(o);
   im.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();o.drag={x:e.clientX,y:e.clientY,a0:o.a,lx:e.clientX,mode:null,max:0};im.setPointerCapture(e.pointerId)});
   im.addEventListener('pointermove',e=>{const d=o.drag;if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;d.max=Math.max(d.max,Math.hypot(dx,dy));
    if(!d.mode&&d.max>8)d.mode=dy>Math.abs(dx)?'pull':'swing';
    if(d.mode==='pull')o.pull=Math.max(0,Math.min(90*sc+30,dy));
    if(d.mode==='swing'){o.hold=true;const na=Math.max(-1.1,Math.min(1.1,d.a0+dx/o.len));o.w=(na-o.a)*.6;o.a=na}});
   const up=e=>{const d=o.drag;if(!d)return;o.drag=null;o.hold=false;
    if(d.mode==='pull'){if(o.pull>40)release(o,e.clientX,e.clientY)}
    else if(!d.mode){const r=im.getBoundingClientRect();kick(o,e.clientX<r.left+r.width/2?1:-1)}};
   im.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});im.addEventListener('pointerup',up);im.addEventListener('pointercancel',up);
   im.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const r=im.getBoundingClientRect();release(o,r.left+r.width/2,r.top+r.height/2)}if(e.key===' '){e.preventDefault();kick(o,1)}});
   x+=l.w*sc+gap}});
 /* açılış: O'yu geri çekip bırak, sıra sıra çarpışsınlar */
 if(!reduce&&!buildSign.done){buildSign.done=1;setTimeout(()=>{if(lets[0]){lets[0].a=-.55;lets[0].w=0}if(lets[8]){lets[8].a=.45;lets[8].w=0}},700)}}
function kick(o,dir){o.w+=dir*.055}
function release(o,x,y){o.pv=-14;o.go=1;setTimeout(()=>go('#/'+o.k,x,y,LT[o.k].c),260)}
function pushAt(cx,cy,dx){for(const l of lets){if(l.hold)continue;const lx=l.px+Math.sin(l.a)*l.len,ly=l.py+Math.cos(l.a)*l.len,d=Math.hypot(cx-lx,cy-ly);if(d<90*sc+20)l.w+=dx*.0006*(1-d/(90*sc+20))}}
let lastX=null;
function signEvents(){if(!sign)return;sign.addEventListener('pointermove',e=>{if(e.buttons)return;const r=sign.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(lastX!==null)pushAt(x,y,x-lastX);lastX=x});sign.addEventListener('pointerleave',()=>lastX=null)}
/* fizik: her harf gerçek bir sarkaç; komşular çarpışınca momentum aktarılır (Newton beşiği) */
const GRAV=.62,STEPS=10,E=.97;
const edgeR=l=>l.px+l.R*Math.cos(l.a)+l.len*Math.sin(l.a),edgeL=l=>l.px+l.L*Math.cos(l.a)+l.len*Math.sin(l.a);
function signStep(){const dt=1/STEPS;
 for(let s=0;s<STEPS;s++){
  for(const l of lets){if(l.hold)continue;l.w+=-(GRAV/l.len)*Math.sin(l.a)*dt;l.w*=.9993;l.a+=l.w*dt;if(Math.abs(l.a)>1.2){l.a=Math.sign(l.a)*1.2;l.w*=-.5}}
  for(let it=0;it<3;it++)for(let i=0;i<lets.length-1;i++){const A=lets[i],B=lets[i+1];if(A.row!==B.row)continue;
   const ov=edgeR(A)-edgeL(B);if(ov<=0)continue;
   const va=A.w*A.len,vb=B.w*B.len;
   if(va>vb){let na,nb;
    if(A.hold){na=va;nb=va+E*(va-vb)}else if(B.hold){nb=vb;na=vb-E*(va-vb)}
    else{const ma=A.m,mb=B.m;na=(ma*va+mb*vb-mb*E*(va-vb))/(ma+mb);nb=(ma*va+mb*vb+ma*E*(va-vb))/(ma+mb)}
    A.w=na/A.len;B.w=nb/B.len}
   if(A.hold)B.a+=ov/B.len;else if(B.hold)A.a-=ov/A.len;else{const f=B.m/(A.m+B.m);A.a-=ov*f/A.len;B.a+=ov*(1-f)/B.len}}}
 for(const l of lets){
  if(!l.drag||l.drag.mode!=='pull'){if(l.go){l.pv+=1.6;l.pull+=l.pv}else{l.pv+=-l.pull*.18;l.pv*=.78;l.pull+=l.pv}}
  const p=Math.max(-10,l.pull);l.str.setAttribute('y2',26*sc+p);l.im.setAttribute('transform',`translate(0 ${p})`);
  l.G.setAttribute('transform',`translate(${l.px} ${l.py}) rotate(${-l.a*57.2958})`)}}

/* ---------- sayfa boyu ip ---------- */
const rope=document.getElementById('rope'),r1=document.getElementById('r1'),r2=document.getElementById('r2'),rm=document.getElementById('rmask'),ball=document.getElementById('ball');let RL=1;
function buildRope(){const H=document.documentElement.scrollHeight,W=document.documentElement.clientWidth;rope.setAttribute('height',H);rope.setAttribute('width',W);rope.style.height=H+'px';const sy=scrollY;let x,y;
 if(sign&&ropes[1]){const sr=sign.getBoundingClientRect();x=ropes[1].x1+sr.left;y=ropes[1].y0+sr.top+sy}else{const n=document.querySelector('nav').getBoundingClientRect();x=W-30;y=n.bottom+sy-4}
 let d=`M${x} ${y}`,side=1;
 const knots=[...document.querySelectorAll('[data-knot] .badge')].map(b=>{const r=b.getBoundingClientRect();return[r.left+r.width/2,r.top+sy+r.height/2,r.width/2]});
 const ex=Math.min(W-26,W*.95);d+=` C${x+60} ${y+80} ${ex} ${y+60} ${ex} ${y+160}`;x=ex;y+=160;
 const fe=document.getElementById('endknot').getBoundingClientRect();const fy=fe.top+sy-38;
 knots.forEach(([kx,ky,kr],q)=>{const R=kr+14,ent=kx+R;d+=` C${x} ${Math.max(y+40,ky-200)} ${ent+R*1.6} ${ky-R*1.6} ${ent} ${ky}`;
  d+=` A${R} ${R} 0 1 1 ${kx-R} ${ky} A${R} ${R} 0 1 1 ${kx+R} ${ky}`;
  if(q===knots.length-1){d+=` C${kx+R*1.5} ${ky+R*2.5} ${W/2} ${fy-110} ${W/2} ${fy}`;x=W/2;y=fy;return}
  const side=kx<W/2?1:-1;const nx=side>0?Math.min(W-22,W*.96):Math.max(22,W*.04);d+=` C${kx+R*2} ${ky+R*3} ${nx} ${ky+140} ${nx} ${ky+260}`;x=nx;y=ky+260});
 if(!knots.length)d+=` C${x} ${fy-120} ${W/2} ${fy-90} ${W/2} ${fy}`;
 [r1,r2,rm].forEach(p=>p.setAttribute('d',d));RL=rm.getTotalLength();rm.setAttribute('stroke-dasharray',RL+' '+RL);ropeScroll()}
function ropeScroll(){const H=document.documentElement.scrollHeight-innerHeight;let k=H>0?scrollY/H:1;k=Math.min(1,.05+k);const len=RL*k;rm.setAttribute('stroke-dashoffset',RL-len);
 const p=rm.getPointAtLength(len);ball.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${len*.8}) scale(${1-k*.6})`);
 document.querySelectorAll('.blob').forEach(b=>b.style.transform=`translateY(${scrollY*+b.dataset.p}px)`)}
addEventListener('scroll',ropeScroll,{passive:true});

/* ---------- oyunlar (tek renk, her harfe bir tane) ---------- */
const txt=(x,s,X,Y)=>{x.font='11px "Press Start 2P",monospace';x.textAlign='center';const m=x.measureText(s).width;x.fillStyle=CREAM;x.fillRect(X-m/2-8,Y-15,m+16,22);x.strokeStyle=INK;x.lineWidth=2;x.strokeRect(X-m/2-8,Y-15,m+16,22);x.fillStyle=INK;x.fillText(s,X,Y)};
const hiGet=k=>{try{return+localStorage.getItem('of-'+k)||0}catch(e){return 0}},hiSet=(k,v)=>{try{localStorage.setItem('of-'+k,v)}catch(e){}};
const over=(g,a,b)=>{txt(g.x,a,g.w/2,g.h/2-12);txt(g.x,b||'TEKRAR İÇİN DOKUN',g.w/2,g.h/2+16)};
const rec=g=>{if(g.sc>g.hi){g.hi=g.sc|0;hiSet(g.key,g.hi)}if(!g._sent){g._sent=1;dispatchEvent(new CustomEvent('of-skor',{detail:{k:g.key,p:g.sc|0}}));setTimeout(()=>g._sent=0,1500)}};
const G={};
/* O: ofis kaçışı (koşu) */
G.runner={init(g){Object.assign(g,{st:'idle',y:0,vy:0,obs:[],t:0,sp:5,sc:0})},
 tap(g){if(g.st!=='run'){G.runner.init(g);g.st='run';return}if(g.y===0)g.vy=11},key(g,k){if(k===' '||k==='ArrowUp')this.tap(g)},
 step(g){const{x,w,h}=g,Gd=h-40;x.lineWidth=2;x.strokeStyle=INK;x.setLineDash([10,6]);x.beginPath();x.moveTo(0,Gd+1);x.lineTo(w,Gd+1);x.stroke();x.setLineDash([]);
  if(g.st==='run'){g.t++;g.sp+=.0025;g.sc+=.15;g.vy-=.6;g.y=Math.max(0,g.y+g.vy);if(g.y===0)g.vy=0;
   if(g.t%Math.max(46,95-g.sp*4|0)===0&&Math.random()<.85)g.obs.push({x:w+20,k:Math.random()<.5?0:1});g.obs.forEach(o=>o.x-=g.sp);g.obs=g.obs.filter(o=>o.x>-40);
   for(const o of g.obs){const ow=o.k?22:30,oh=o.k?40:20;if(o.x<74&&o.x+ow>46&&g.y<oh-4){g.st='over';rec(g)}}}
  const bxp=60,byp=Gd-16-g.y;x.lineWidth=2.5;/* kahve kupası koşuyor */x.save();x.translate(bxp,byp);x.rotate(g.st==='run'&&g.y>0?-.2:0);x.strokeRect(-11,-12,22,26);x.beginPath();x.arc(13,0,6,-1.4,1.4);x.stroke();
  if(g.st==='run'){const s=Math.sin(g.t*.4)*5;x.beginPath();x.moveTo(-5,14);x.lineTo(-5-s,22);x.moveTo(5,14);x.lineTo(5+s,22);x.stroke()}else{x.beginPath();x.moveTo(-5,14);x.lineTo(-5,22);x.moveTo(5,14);x.lineTo(5,22);x.stroke()}
  x.beginPath();x.moveTo(-5,-17);x.quadraticCurveTo(-1,-22,-5,-27);x.moveTo(4,-17);x.quadraticCurveTo(8,-22,4,-27);x.stroke();x.restore();
  for(const o of g.obs){x.lineWidth=2.5;if(o.k){/* sandalye */x.beginPath();x.moveTo(o.x,Gd-40);x.lineTo(o.x,Gd);x.moveTo(o.x,Gd-18);x.lineTo(o.x+22,Gd-18);x.lineTo(o.x+22,Gd);x.stroke()}
   else{/* toplantı davet zarfı */x.strokeRect(o.x,Gd-20,30,20);x.beginPath();x.moveTo(o.x,Gd-20);x.lineTo(o.x+15,Gd-8);x.lineTo(o.x+30,Gd-20);x.stroke()}}
  if(g.st==='idle')txt(x,'DOKUN / BOŞLUK: BAŞLA',w/2,70);if(g.st==='over')over(g,'TOPLANTIYA YAKALANDIN');
  return `MESAİ ${g.sc|0} · REKOR ${g.hi}`}};
/* D: spoiler yağmuru (yakala) */
G.catch={init(g){Object.assign(g,{st:'idle',ex:.5,it:[],sc:0,lv:3,t:0})},
 tap(g,px){if(g.st!=='run'){G.catch.init(g);g.st='run'}g.ex=Math.max(.05,Math.min(.95,px))},move(g,px){if(g.st==='run')g.ex=Math.max(.05,Math.min(.95,px))},
 key(g,k){if(k===' '&&g.st!=='run')this.tap(g,.5);if(k==='ArrowLeft')g.ex=Math.max(.05,g.ex-.07);if(k==='ArrowRight')g.ex=Math.min(.95,g.ex+.07)},
 step(g){const{x,w,h}=g,ex=g.ex*w,ey=h-30;
  if(g.st==='run'){g.t++;if(g.t%32===0)g.it.push({x:20+Math.random()*(w-40),y:-20,b:Math.random()<.3,v:1.6+Math.random()*1.4+g.sc*.03,r:Math.random()*6});
   for(const o of g.it){o.y+=o.v;o.r+=.03;if(o.y>ey-12&&o.y<ey+8&&Math.abs(o.x-ex)<38){o.dead=1;if(o.b){g.lv--;if(!g.lv){g.st='over';rec(g)}}else g.sc++}else if(o.y>h+20)o.dead=1}g.it=g.it.filter(o=>!o.dead)}
  x.strokeStyle=INK;x.lineWidth=2.5;for(const o of g.it){x.save();x.translate(o.x,o.y);x.rotate(o.r);if(o.b){x.beginPath();x.arc(0,0,12,0,7);x.stroke();x.font='10px "Press Start 2P"';x.fillStyle=INK;x.textAlign='center';x.fillText('S!',1,5)}else{x.strokeRect(-11,-11,22,22);x.beginPath();x.moveTo(-5,0);x.lineTo(-1,5);x.lineTo(6,-5);x.stroke()}x.restore()}
  x.beginPath();x.rect(ex-36,ey-12,72,30);x.moveTo(ex-36,ey-12);x.lineTo(ex,ey+6);x.lineTo(ex+36,ey-12);x.stroke();
  if(g.st==='idle')txt(x,'DOKUN: BAŞLA · ZARFI KAYDIR',w/2,80);if(g.st==='over')over(g,'SPOILER YEDİN!');
  return `SKOR ${g.sc} · CAN ${'♥'.repeat(g.lv)} · REKOR ${g.hi}`}};
/* L: labirent / İplik-Man */
const MAP=['###################','#.......#.......o.#','#.##.##.#.##.##.#.#','#.................#','#.##.#.#####.#.##.#','#....#...#...#....#','###.####.#.####.###','#........P........#','###################'];
const DIR={L:[-1,0],R:[1,0],U:[0,-1],D:[0,1]};
G.maze={pad:1,init(g){g.m=MAP.map(r=>r.split(''));g.dots=0;g.m.forEach((r,j)=>r.forEach((c,i)=>{if(c==='.'||c==='o')g.dots++;if(c==='P'){g.p={i,j};r[i]=' '}}));Object.assign(g,{gh:{i:9,j:3},dir:'L',nd:'L',st:'idle',eat:0,t:0,sc:0})},
 turn(g,d){g.nd=d;if(g.st!=='run'){if(g.st!=='idle')this.init(g);g.st='run'}},
 tap(g){if(g.st!=='run')this.turn(g,g.nd)},swipe(g,d){this.turn(g,d)},key(g,k){const m={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D'}[k];if(m)this.turn(g,m)},
 step(g){const{x,w,h}=g,T=Math.min(w/19,h/9),ox=(w-T*19)/2,oy=(h-T*9)/2,free=(i,j)=>g.m[j]&&g.m[j][i]&&g.m[j][i]!=='#';
  if(g.st==='run'&&++g.t%9===0){const[nx,ny]=DIR[g.nd];if(free(g.p.i+nx,g.p.j+ny))g.dir=g.nd;const[dx,dy]=DIR[g.dir];if(free(g.p.i+dx,g.p.j+dy)){g.p.i+=dx;g.p.j+=dy}
   const c=g.m[g.p.j][g.p.i];if(c==='.'||c==='o'){g.m[g.p.j][g.p.i]=' ';g.eat++;g.sc=g.eat;if(g.eat===g.dots){g.st='win';rec(g)}}
   if(g.t%18===0){const o=Object.entries(DIR).filter(([k,[a,b]])=>free(g.gh.i+a,g.gh.j+b));o.sort((A,B)=>Math.hypot(g.gh.i+A[1][0]-g.p.i,g.gh.j+A[1][1]-g.p.j)-Math.hypot(g.gh.i+B[1][0]-g.p.i,g.gh.j+B[1][1]-g.p.j));const ch=Math.random()<.75?o[0]:o[Math.random()*o.length|0];g.gh.i+=ch[1][0];g.gh.j+=ch[1][1]}
   if(g.gh.i===g.p.i&&g.gh.j===g.p.j){g.st='over';rec(g)}}
  x.strokeStyle=INK;x.lineWidth=2;g.m.forEach((r,j)=>r.forEach((c,i)=>{const X=ox+i*T,Y=oy+j*T;if(c==='#'){x.fillStyle=INK;x.globalAlpha=.85;x.fillRect(X+1,Y+1,T-2,T-2);x.globalAlpha=1}else if(c==='.'){x.beginPath();x.moveTo(X+T/2-3,Y+T/2);x.lineTo(X+T/2+3,Y+T/2);x.stroke()}else if(c==='o'){x.beginPath();x.arc(X+T/2,Y+T/2,4,0,7);x.stroke()}}));
  const px=ox+g.p.i*T+T/2,py=oy+g.p.j*T+T/2,mo=Math.abs(Math.sin(g.t/3))*.7,an={R:0,D:1.57,L:3.14,U:-1.57}[g.dir];x.fillStyle=INK;x.beginPath();x.moveTo(px,py);x.arc(px,py,T*.38,an+mo*.6,an-mo*.6+6.28);x.closePath();x.fill();
  const gx=ox+g.gh.i*T+T/2,gy=oy+g.gh.j*T+T/2;x.beginPath();x.arc(gx-5,gy+5,4,0,7);x.arc(gx+5,gy+5,4,0,7);x.stroke();x.beginPath();x.moveTo(gx-3,gy+2);x.lineTo(gx+6,gy-9);x.moveTo(gx+3,gy+2);x.lineTo(gx-6,gy-9);x.stroke();
  if(g.st==='idle')txt(x,'OK TUŞU / KAYDIR: BAŞLA',w/2,h/2+4);if(g.st==='over')txt(x,'MAKAS KESTİ! DOKUN',w/2,h/2+4);if(g.st==='win')txt(x,'TÜM İLMEKLER SENİN!',w/2,h/2+4);
  return `İLMEK ${g.eat} / ${g.dots} · REKOR ${g.hi}`}};
/* Y: yoga dengesi */
G.yoga={init(g){Object.assign(g,{st:'idle',a:0,va:0,t:0,sc:0,push:0})},
 tap(g,px){if(g.st!=='run'){G.yoga.init(g);g.st='run';g.va=(Math.random()<.5?-1:1)*.004;return}g.va+=px<.5?-.012:.012},
 key(g,k){if(k===' '&&g.st!=='run')this.tap(g,.5);if(k==='ArrowLeft')this.tap(g,0);if(k==='ArrowRight')this.tap(g,1)},
 step(g){const{x,w,h}=g;
  if(g.st==='run'){g.t++;g.sc=g.t/60;const lvl=1+g.t/1800;g.va+=g.a*.0011*lvl+(Math.random()-.5)*.0016*lvl;g.va*=.985;g.a+=g.va;if(Math.abs(g.a)>.75){g.st='over';g.sc=Math.floor(g.sc);rec(g)}}
  const fx=w/2,fy=h-22;x.strokeStyle=INK;x.lineWidth=2;x.setLineDash([10,6]);x.beginPath();x.moveTo(fx-120,fy+1);x.lineTo(fx+120,fy+1);x.stroke();x.setLineDash([]);
  x.strokeRect(fx-60,fy-2,120,5);/* mat */
  x.save();x.translate(fx,fy);x.rotate(g.a);x.lineWidth=3;x.lineCap='round';
  x.beginPath();x.moveTo(0,0);x.lineTo(0,-70);/* bacak+gövde */x.moveTo(0,-42);x.lineTo(-18,-30);x.lineTo(0,-22);/* ağaç bacak */
  x.moveTo(0,-112);x.lineTo(0,-70);x.moveTo(0,-100);x.quadraticCurveTo(-22,-122,-4,-150);x.moveTo(0,-100);x.quadraticCurveTo(22,-122,4,-150);x.stroke();
  x.beginPath();x.arc(0,-124,11,0,7);x.fillStyle=CREAM;x.fill();x.stroke();
  /* yüz: dengeye göre */const m=Math.abs(g.a);x.lineWidth=2;x.beginPath();x.arc(-4,-126,1.5,0,7);x.arc(4,-126,1.5,0,7);x.fillStyle=INK;x.fill();x.beginPath();if(m<.35){x.arc(0,-121,4,.2,2.9)}else{x.moveTo(-4,-118);x.lineTo(4,-118)}x.stroke();x.restore();
  x.font='9px "Press Start 2P"';x.fillStyle=INK;x.textAlign='left';x.fillText('◀ SOL',14,h-12);x.textAlign='right';x.fillText('SAĞ ▶',w-14,h-12);
  if(g.st==='idle')txt(x,'DOKUN: NAMASTE, BAŞLA',w/2,40);if(g.st==='over')over(g,'DÜŞTÜN. İÇİN RAHAT MI?');
  return `DENGE ${g.sc.toFixed(1)} SN · REKOR ${g.hi}`}};
/* F: uçan mısır (flappy) */
G.flappy={init(g){Object.assign(g,{st:'idle',y:110,vy:0,pp:[],t:0,sc:0})},
 tap(g){if(g.st!=='run'){G.flappy.init(g);g.st='run'}g.vy=-5.2},key(g,k){if(k===' '||k==='ArrowUp')this.tap(g)},
 step(g){const{x,w,h}=g,BX=w*.22;
  if(g.st==='run'){g.t++;g.vy+=.32;g.y+=g.vy;if(g.t%95===0)g.pp.push({x:w+20,gy:60+Math.random()*(h-120),done:0});g.pp.forEach(p=>p.x-=2.4);g.pp=g.pp.filter(p=>p.x>-40);
   for(const p of g.pp){if(!p.done&&p.x+14<BX){p.done=1;g.sc++}if(Math.abs(p.x-BX)<24&&Math.abs(g.y-p.gy)>34)g.st='over'}if(g.y>h-12||g.y<12)g.st='over';if(g.st==='over')rec(g)}
  x.strokeStyle=INK;x.lineWidth=2.5;for(const p of g.pp){for(const[a,b]of[[0,p.gy-38],[p.gy+38,h]]){x.strokeRect(p.x-14,a,28,b-a);for(let yy=a+6;yy<b-6;yy+=14){x.strokeRect(p.x-10,yy,4,6);x.strokeRect(p.x+6,yy,4,6)}}}
  x.save();x.translate(BX,g.y);x.rotate(Math.max(-.5,Math.min(.8,g.vy/8)));x.fillStyle=CREAM;x.beginPath();for(const[a,b,r]of[[-6,2,8],[6,2,8],[0,-6,9],[-8,-6,6],[8,-6,6]])x.moveTo(a+r,b),x.arc(a,b,r,0,7);x.fill();x.stroke();x.restore();
  if(g.st==='idle')txt(x,'DOKUN / BOŞLUK: UÇ',w/2,70);if(g.st==='over')over(g,'FİLM KOPTU');
  return `SAHNE ${g.sc} · REKOR ${g.hi}`}};
/* İ: iğne deliği */
G.needle={init(g){Object.assign(g,{st:'idle',t:0,sc:0,lv:3,sh:null,sp:.03,ph:0,fx:0})},
 tap(g){if(g.st!=='run'){G.needle.init(g);g.st='run';return}if(!g.sh)g.sh={x:40}},key(g,k){if(k===' ')this.tap(g)},
 step(g){const{x,w,h}=g,cy=h/2,NX=w*.72,ey=cy+Math.sin(g.ph)*(h*.32);
  if(g.st==='run'){g.ph+=g.sp;if(g.sh){g.sh.x+=14;if(g.sh.x>=NX){const ok=Math.abs(ey-cy)<12;if(ok){g.sc++;g.sp*=1.12;g.fx=20}else{g.lv--;g.fx=-20;if(!g.lv){g.st='over';rec(g)}}g.sh=null}}}
  x.strokeStyle=INK;x.lineWidth=2.5;
  /* iğne */x.beginPath();x.moveTo(NX,ey+26);x.lineTo(NX,h+10);x.moveTo(NX,ey-26);x.lineTo(NX,-10);x.stroke();x.beginPath();x.ellipse(NX,ey,5,12,0,0,7);x.stroke();
  /* hedef çizgisi */x.setLineDash([4,6]);x.lineWidth=1.5;x.beginPath();x.moveTo(30,cy);x.lineTo(w-20,cy);x.stroke();x.setLineDash([]);x.lineWidth=2.5;
  /* makara ve iplik */x.strokeRect(14,cy-16,22,32);x.beginPath();for(let k=-12;k<=12;k+=6){x.moveTo(14,cy+k);x.lineTo(36,cy+k)}x.stroke();
  const tip=g.sh?g.sh.x:40;x.beginPath();x.moveTo(36,cy);x.lineTo(tip,cy);x.stroke();x.beginPath();x.arc(tip,cy,3,0,7);x.fillStyle=INK;x.fill();
  if(g.fx){const ok=g.fx>0;txt(x,ok?'GEÇTİ!':'KAÇTI',w*.4,40);g.fx+=ok?-1:1}
  if(g.st==='idle')txt(x,'DOKUN: İPLİĞİ FIRLAT',w/2,40);if(g.st==='over')over(g,'GÖZLÜK LAZIM');
  return `İLMEK ${g.sc} · CAN ${'♥'.repeat(Math.max(0,g.lv))} · REKOR ${g.hi}`}};
/* N: nozul (katman üst üste) */
G.stack={init(g){Object.assign(g,{st:'idle',ls:[],cur:null,dir:1,sc:0,cam:0,fall:[]})},
 newL(g){const top=g.ls[g.ls.length-1];g.cur={x:0,w:top.w,y:top.y-14};g.dir=1},
 tap(g){if(g.st!=='run'){G.stack.init(g);g.st='run';const w0=g.w*.36;g.ls=[{x:(g.w-w0)/2,w:w0,y:g.h-24}];this.newL(g);return}
  const top=g.ls[g.ls.length-1],c=g.cur,l=Math.max(c.x,top.x),r=Math.min(c.x+c.w,top.x+top.w);
  if(r-l<=2){g.fall.push({...c,vy:0});g.st='over';rec(g);return}
  if(c.x<l)g.fall.push({x:c.x,w:l-c.x,y:c.y,vy:0});if(c.x+c.w>r)g.fall.push({x:r,w:c.x+c.w-r,y:c.y,vy:0});
  g.ls.push({x:l,w:r-l,y:c.y});g.sc++;this.newL(g)},key(g,k){if(k===' ')this.tap(g)},
 step(g){const{x,w,h}=g;
  if(g.st==='run'&&g.cur){const sp=2.2+g.sc*.12;g.cur.x+=g.dir*sp;if(g.cur.x+g.cur.w>w-10){g.dir=-1}if(g.cur.x<10){g.dir=1}}
  const top=g.ls.length?g.ls[g.ls.length-1].y:h;const want=Math.max(0,(h*.55)-top);g.cam+=(want-g.cam)*.1;
  x.save();x.translate(0,g.cam);x.strokeStyle=INK;x.lineWidth=2;
  for(const l of g.ls){x.strokeRect(l.x,l.y,l.w,12);for(let k=l.x+6;k<l.x+l.w-2;k+=8){x.beginPath();x.moveTo(k,l.y+3);x.lineTo(k,l.y+9);x.stroke()}}
  for(const f of g.fall){f.vy+=.5;f.y+=f.vy;x.globalAlpha=.5;x.strokeRect(f.x,f.y,f.w,12);x.globalAlpha=1}g.fall=g.fall.filter(f=>f.y<h+200-g.cam);
  if(g.cur&&g.st==='run'){const c=g.cur;x.strokeRect(c.x,c.y,c.w,12);const nx=c.x+c.w/2;x.lineWidth=2.5;/* nozul */x.beginPath();x.moveTo(nx-14,c.y-34);x.lineTo(nx+14,c.y-34);x.lineTo(nx+6,c.y-14);x.lineTo(nx-6,c.y-14);x.closePath();x.stroke();x.beginPath();x.moveTo(nx-30,c.y-40);x.lineTo(nx+30,c.y-40);x.stroke()}
  x.restore();
  if(g.st==='idle')txt(x,'DOKUN: KATMANI BIRAK',w/2,50);if(g.st==='over')over(g,'BASKI BOZULDU');
  return `KATMAN ${g.sc} · REKOR ${g.hi}`}};
/* E: kamera kapat (köstebek) */
G.whack={init(g){Object.assign(g,{st:'idle',cells:Array.from({length:6},()=>({s:0,t:0})),sc:0,lv:3,t:0})},
 rect(g,i){const cw=Math.min(150,(g.w-60)/3),ch=Math.min(90,(g.h-40)/2),ox=(g.w-cw*3-20)/2,oy=(g.h-ch*2-10)/2;return[ox+(i%3)*(cw+10),oy+(i/3|0)*(ch+10),cw,ch]},
 tap(g,px,py){if(g.st!=='run'){G.whack.init(g);g.st='run';return}const X=px*g.w,Y=py*g.h;g.cells.forEach((c,i)=>{const[a,b,cw,ch]=this.rect(g,i);if(X>a&&X<a+cw&&Y>b&&Y<b+ch&&c.s){if(c.s===1){g.sc++;c.s=3;c.t=12}else if(c.s===2){g.lv--;c.s=0;if(!g.lv){g.st='over';rec(g)}}}})},
 key(g,k){if(k===' '&&g.st!=='run')this.tap(g,0,0)},
 step(g){const{x,w,h}=g;
  if(g.st==='run'){g.t++;const rate=Math.max(26,60-g.sc);if(g.t%rate===0){const e=g.cells.map((c,i)=>c.s?-1:i).filter(i=>i>=0);if(e.length){const c=g.cells[e[Math.random()*e.length|0]];c.s=Math.random()<.22?2:1;c.t=Math.max(50,110-g.sc*2)}}
   for(const c of g.cells)if(c.s){c.t--;if(c.t<=0){if(c.s===1){g.lv--;if(!g.lv){g.st='over';rec(g)}}c.s=0}}}
  x.strokeStyle=INK;g.cells.forEach((c,i)=>{const[a,b,cw,ch]=this.rect(g,i);x.lineWidth=2.5;x.strokeRect(a,b,cw,ch);const mx=a+cw/2,my=b+ch/2;x.lineWidth=2;
   if(c.s===1||c.s===2){x.beginPath();x.arc(mx,my-4,14,0,7);x.stroke();x.beginPath();x.arc(mx-5,my-6,1.6,0,7);x.arc(mx+5,my-6,1.6,0,7);x.fillStyle=INK;x.fill();x.beginPath();x.arc(mx,my+26,22,3.4,6);x.stroke();
    if(c.s===2){x.beginPath();x.moveTo(mx,my+10);x.lineTo(mx-4,my+20);x.lineTo(mx,my+26);x.lineTo(mx+4,my+20);x.closePath();x.stroke();x.font='7px "Press Start 2P"';x.textAlign='left';x.fillText('SAHİBİ',a+5,b+12)}
    else{x.font='7px "Press Start 2P"';x.textAlign='left';x.fillText('● KAMERA',a+5,b+12)}}
   else if(c.s===3){x.beginPath();x.moveTo(mx-12,my-8);x.lineTo(mx+12,my+8);x.moveTo(mx+12,my-8);x.lineTo(mx-12,my+8);x.stroke();c.t--;if(c.t<=0)c.s=0}
   else{x.font='7px "Press Start 2P"';x.textAlign='center';x.fillStyle=INK;x.globalAlpha=.5;x.fillText('KAMERA KAPALI',mx,my+3);x.globalAlpha=1}});
  if(g.st==='idle')txt(x,'DOKUN: TOPLANTI BAŞLASIN',w/2,h/2);if(g.st==='over')over(g,'HERKES SENİ GÖRDÜ');
  return `KAPATILAN ${g.sc} · CAN ${'♥'.repeat(Math.max(0,g.lv))} · REKOR ${g.hi}`}};

let game=null;
function mountGame(key,kind){const c=document.getElementById('gc'),hud=document.getElementById('ghud');if(!c)return game=null;const x=c.getContext('2d');const E=G[kind];
 const g={c,x,w:0,h:240,key,E,hud,hi:hiGet(key),vis:true};E.init(g);
 const rs=()=>{const d=devicePixelRatio||1;g.w=c.clientWidth;c.width=g.w*d;c.height=g.h*d;x.setTransform(d,0,0,d,0,0)};rs();g.rs=rs;
 new IntersectionObserver(es=>g.vis=es[0].isIntersecting).observe(c);
 const rel=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
 c.addEventListener('pointerdown',e=>{g.sx=e.clientX;g.sy=e.clientY;const[a,b]=rel(e);E.tap(g,a,b)});
 c.addEventListener('pointermove',e=>{if(E.move){const[a]=rel(e);E.move(g,a)}});
 c.addEventListener('pointerup',e=>{if(!E.swipe)return;const dx=e.clientX-g.sx,dy=e.clientY-g.sy;if(Math.hypot(dx,dy)>20)E.swipe(g,Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U'))});
 const pad=document.getElementById('pad');if(pad&&E.pad){pad.classList.add('on');pad.addEventListener('click',e=>{const b=e.target.closest('button');if(b)E.turn(g,b.dataset.d)})}
 return game=g}
addEventListener('keydown',e=>{if(!game)return;const k=e.key;if(![' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k))return;const r=game.c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;if(document.activeElement&&document.activeElement.tagName==='A')return;e.preventDefault();game.E.key(game,k)});

/* ---------- sayfalar ---------- */
const lafHTML=(s,c,i)=>{const t=esc(s).replace(/~([^~]+)~/g,'<s>$1</s>');return `<article class="card"><div class="laf" style="--c:${c}"><span style="--r:${[-3,2,-1.5,3][i%4]}deg">${t}</span><em>LAF</em></div><div class="t"><b>Laf kartı</b><i>yakında</i></div></article>`};
const tint=(c,i)=>[c,'#FFF4DC','#fff'][i%3];
const LAF=s=>{const l=(s.laf&&s.laf[0])||(s.hero&&s.hero.join(' '))||'oddly fine';return '“'+String(l).replace(/\s*\/\s*/g,' ')+'”'};
function home(){const doors=ORD.map(k=>{const L=LT[k];return `<a class="door" href="#/${k}" data-knot style="--c:${L.c}"><span class="badge">${L.L}</span><span><h3>${L.L} · ${esc(L.series.map(s=>s.n.toLocaleLowerCase('tr')).slice(0,3).join(', '))}</h3><span class="chips">${L.series.map(s=>`<span class="chip">${esc(s.n)}</span>`).join('')}</span><span class="go">▶ OYUN: ${esc(L.game.t)}</span></span></a>`}).join('');
 return `<section class="hero"><div id="sign" aria-label="oddly fine: iplere asılı balon harfler. Harfe dokun, birbirine çarpsınlar. Aşağı çekince o harfin sayfası açılır."><svg></svg></div>
 <p class="motto"><span>kadim dertler, yeni sürüm.</span></p><p class="hint">harfe dokun ya da yana çek: birbirine çarpsınlar · aşağı çek: sayfası açılsın</p></section>
 <div class="wrap"><div class="doors">${doors}</div><section class="fiyat" id="fiyat"><div class="knot" data-knot><span class="badge" style="--c:#FFD23F">₺</span><div><h2>Fiyat listesi</h2><p class="sub">Her yerde tek fiyat. Sitemizden alırsan kargo bedava.</p></div></div>
 <div class="plist">
  <article class="pc" style="--c:#FF9EC4"><span class="pi">✂</span><h3>A3 sticker sayfası</h3><p>Bir serinin ~10 sticker'ı tek sayfada, kesimli.</p><b>349 TL</b></article>
  <article class="pc" style="--c:#4D9DE0"><span class="pi">☕</span><h3>Kupa</h3><p>Bembeyaz 11 oz seramik, etiketini sen seç.</p><b>549 TL</b></article>
  <article class="pc" style="--c:#FF966E"><span class="pi">👕</span><h3>Tişört</h3><p>%100 pamuk, kalın kumaş. Karakter sırtta, küçük "oddly fine" göğüste.</p><b>899 TL</b></article>
 </div>
 <p class="pnote">Hediye mi arıyorsun? <a href="#paket" class="pklink">Özel gün paketini kendin karıştır ↓</a> · Haftanın liderlerine o haftanın etiketleri hediye.</p></section>
 <section class="paket" id="paket"></section></div>`}

function karHTML(s,L,k,j){const P=s.laf.map(x=>x.split(' / '));const kp=n=>`${s.kar}_${n}.webp`;
 return `<section class="series${j?'':' act'}" id="s-${k}-${j}" data-j="${j}"><div class="knot" data-knot><span class="badge sm" style="--c:${s.kc}">${L.L}${j+1}</span><div><h2>${esc(LAF(s))}</h2><p class="sub">${esc(s.d)}</p></div></div>
 <div class="kar" style="--kc:${s.kc};--tc:${s.tc||'#fff'};--bg:url(${s.kar}_${s.foto?'1':'bg'}.webp)" data-i="0" data-v="tas" data-kar="${s.kar}"${s.foto?' data-foto="1"':''}><div class="kstage" tabindex="0" aria-label="lafı değiştirmek için dokun">
  ${s.foto?'':`<div class="kt">${P.map(([a,b],i)=>`<p class="${i?'':'on'}" style="--n:${b.replace(/\.$/,'').length}"><span><small>${esc(a)}</small><b>${esc(b.replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase().replace(/\.$/,''))}</b></span></p>`).join('')}</div>`}
  <img class="kimg" src="${s.kar}_${s.foto?'1':'bg'}.webp" alt="oddly fine laf kartı">${s.foto?`<div class="kmugv mugbox" data-k="w_${s.kar}_1.jpg" data-tag="" data-sel="0"><canvas class="mugcv km" width="1000" height="1000" aria-label="kupa önizlemesi"></canvas><div class="kchips" hidden></div></div>`:'<span class="ksig">oddlyfine.art</span>'}
  <div class="ktis"><img class="tb" src="${s.kar}_t1.webp" alt="oddly fine tişört, sırt baskısı" loading="lazy"><img class="tf" src="tis_on.webp" alt="tişört önü, göğüste oddly fine" loading="lazy"><button class="kflip" type="button">önünü gör ↻</button></div><span class="ktap">dokun · sıradaki laf ↻</span></div>
  <div class="info"><div class="ptabs ktabs" role="tablist">${s.foto?`<button role="tab" data-v="tas" aria-selected="true">✂ sticker</button><button role="tab" data-v="kup" aria-selected="false">☕ kupa</button>`:`<button role="tab" data-v="tas" aria-selected="true">✂ sticker · kupa</button>`}<button role="tab" data-v="tis" aria-selected="false">👕 tişört</button></div><h3>Laf seç <span>sticker · kupa · tişört</span></h3><p class="quote">Her lafı ayrı bir tasarım. <b>Sticker, kupa ya da tişört; sen seç.</b></p>
  <p class="plab">laflar · ${P.length}</p><div class="klist">${P.map(([a,b],i)=>`<button class="${i?'':'on'}" data-i="${i}">${esc(b)}</button>`).join('')}</div>
  <ul class="specs vt-tas"><li>sticker 349 TL</li><li>kupa 549 TL</li><li>tişört 899 TL</li></ul><ul class="specs vt-tis"><li>%100 pamuk</li><li>S – XXL</li><li>sırtta karakter</li><li>göğüste küçük logo</li></ul>
  <div class="buy vt-tas"><span class="price">549 TL</span><span class="note">kupa · sticker sayfası 349 TL · sitemizden alırsan kargo bedava</span></div><div class="buy vt-tis"><span class="price">899 TL</span><span class="note">tişört · sitemizden alırsan kargo bedava</span></div></div></div>
 <p class="plab shlab">tüm laflar · dokun, yukarıda dene</p><div class="shelf">${P.map(([a,b],i)=>`<button class="card kcard" data-i="${i}"><img src="${kp(i+1)}" alt="${esc(a+' '+b)}" loading="lazy"><div class="t"><b>${esc(b)}</b><i>seç ↑</i></div></button>`).join('')}</div></section>`}
function karSet(box,i){const ps=box.querySelectorAll('.kt p'),bs=box.querySelectorAll('.klist button');const N=ps.length||bs.length;i=(i+N)%N;box.dataset.i=i;ps.forEach((p,q)=>p.classList.toggle('on',q===i));bs.forEach((b,q)=>b.classList.toggle('on',q===i));if(box.dataset.foto){box.querySelector('.kimg').src=`${box.dataset.kar}_${i+1}.webp`;{const mb=box.querySelector('.kmugv');mb.dataset.k=`w_${box.dataset.kar}_${i+1}.jpg`;if(mb._go||box.dataset.v==='kup'){window.mugBox&&mugBox(mb)}}}const tb=box.querySelector('.tb');if(tb)tb.src=`${box.dataset.kar}_t${i+1}.webp`;const im=box.querySelector(box.dataset.v==='tis'?'.ktis':box.dataset.v==='kup'?'.kmugv':'.kimg');im.classList.remove('hop');void im.offsetWidth;im.classList.add('hop')}
document.addEventListener('click',e=>{const f=e.target.closest('.kflip');if(f){const box=f.closest('.kar');box.classList.toggle('front');f.textContent=box.classList.contains('front')?'sırtını gör ↻':'önünü gör ↻';return}
 const kt=e.target.closest('.ktabs button');if(kt){const box=kt.closest('.kar'),v=kt.dataset.v;if(box.dataset.v===v)return;box.dataset.v=v;if(v==='kup'){const mb=box.querySelector('.kmugv');if(mb&&!mb._go&&window.mugBox)mugBox(mb)}box.classList.remove('front');box.querySelector('.kflip').textContent='önünü gör ↻';kt.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===kt));const t=kt.parentNode;t.classList.remove('sq');void t.offsetWidth;t.classList.add('sq');return}
 const b=e.target.closest('.klist button');if(b){karSet(b.closest('.kar'),+b.dataset.i);return}const st=e.target.closest('.kstage');if(st){const box=st.closest('.kar');karSet(box,+box.dataset.i+1)}});
document.addEventListener('keydown',e=>{const st=e.target.closest&&e.target.closest('.kstage');if(st&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const box=st.closest('.kar');karSet(box,+box.dataset.i+1)}});
const ROT=[-6,4,-3,7],KP='';
function prodHTML(s,L,j){const st=n=>`st/st_${s.st}_${n}.webp`,h=s.hero||['',''];
 const fl=[0,1,2].map(n=>`<img class="fl f${n}" src="${st(n)}" alt="" loading="lazy">`).join('');
 const peek=[0,1,2,3].map(n=>`<img src="${st(n)}" alt="oddly fine sticker" loading="lazy" style="--r:${ROT[n]}deg">`).join('');
 return `<div class="prod mugbox${j%2?' flip':''}" style="--c:${L.c}" data-v="sticker" data-k="${KP}k_${s.st}.jpg" data-tag="${L.L} · ${esc(s.n.toLocaleLowerCase('tr'))}">
 <div class="stage"><div class="paper"><img src="${s.sheet}" alt="oddly fine A3 sticker sayfası" loading="lazy"><span class="peel"></span></div>${fl}<span class="stamp">A3 · 11 sticker</span>
  <div class="mugs"><canvas class="mugcv" width="1000" height="1000" aria-label="kupa önizlemesi"></canvas><span class="mspin">kupa hazırlanıyor…</span></div></div>
 <div class="info"><div class="ptabs" role="tablist"><button role="tab" data-v="sticker" aria-selected="true">✂ sticker</button><button role="tab" data-v="kupa" aria-selected="false">☕ kupa</button></div>
  <div class="pv pv-sticker"><h3>A3 <span>sticker sayfası</span></h3>
  <p class="quote">“${esc(h[0])}” <b>${esc(h[1])}</b></p>
  <ul class="specs"><li>A3 · 29,7 × 42 cm</li><li>11 kesimli sticker</li><li>vinil</li><li>tek tek soyulur</li></ul>
  <p class="plab pk">içinden çıkanlardan</p><div class="peek">${peek}</div>
  <div class="buy"><span class="price">349 TL</span><span class="note">sitemizden alırsan kargo bedava</span></div></div>
  <div class="pv pv-kupa"><h3>Laflı <span>kupa</span></h3><p class="quote">Kupana hangi laf gelsin? <b>Etiketini seç.</b></p>
  <p class="plab">etiket seçenekleri · 11</p><div class="kchips"></div>
  <ul class="specs"><li>bembeyaz seramik</li><li>11 oz · standart kupa</li><li>tam renk baskı</li></ul>
  <div class="buy"><span class="price">549 TL</span><span class="note">sitemizden alırsan kargo bedava</span></div></div></div></div>`}
function serList(k){const L=LT[k];return L.series.map((s,j)=>{if(s.iller){const IL=OF.iller;const p2=n=>String(n).padStart(2,'0');
  return `<section class="series" id="s-${k}-${j}" data-j="${j}"><div class="knot" data-knot><span class="badge sm" style="--c:${tint(L.c,j)}">${L.L}${j+1}</span><div><h2>${esc(LAF(s))}</h2><p class="sub">${esc(s.d)}</p></div></div>
  <div class="ilwrap"><label class="ilsel">ilini seç<select>${IL.map(([n,il])=>`<option value="${p2(n)}">${p2(n)} ${esc(il)}</option>`).join('')}</select></label><div class="plates" role="list">${IL.map(([n,il],q)=>`<button class="pl${q?'':' on'}" data-n="${p2(n)}" data-il="${esc(il)}" role="listitem"><i>TR</i><b>${p2(n)}</b> ${esc(il)}</button>`).join('')}</div>
  <figure class="ilfig"><img id="ilimg" src="il01.jpg" alt="01 Adana A3 sticker sayfası"><figcaption id="ilcap">01 Adana · A3 sayfa · 11 sticker</figcaption></figure></div>
  <div class="prod mugbox ilmug" id="ilmug" style="--c:${L.c}" data-v="kupa" data-k="${KP}k_il01.jpg" data-plate="01 Adana"><div class="stage"><div class="mugs"><canvas class="mugcv" width="1000" height="1000" aria-label="il kupası önizlemesi"></canvas><span class="mspin">kupa hazırlanıyor…</span></div></div>
  <div class="info"><div class="pv pv-kupa"><h3><span id="ilkn">01 Adana</span> <span>kupası</span></h3><p class="quote">Yukarıdan ilini seç, sonra kupana gelecek etiketi seç.</p>
  <p class="plab">etiket seçenekleri · 11</p><div class="kchips"></div>
  <ul class="specs"><li>bembeyaz seramik</li><li>11 oz · standart kupa</li><li>tam renk baskı</li></ul>
  <div class="buy"><span class="price">549 TL</span><span class="note">sitemizden alırsan kargo bedava</span></div></div></div></div></section>`}
  if(s.kar)return karHTML(s,L,k,j);
  const sheet='';
  const prod=s.sheet?prodHTML(s,L,j):'';
  const cards=sheet+s.items.map(([f,n,p])=>`<article class="card"><img src="${f}" alt="${esc(n)}" loading="lazy"><div class="t"><b>${esc(n)}</b><i>${esc(p)}</i></div></article>`).join('')+(s.sheet?'':(s.laf||[]).map((t,m)=>lafHTML(t,tint(L.c,m+j),m)).join(''));
  return `<section class="series" id="s-${k}-${j}" data-j="${j}"><div class="knot" data-knot><span class="badge sm" style="--c:${tint(L.c,j)}">${L.L}${j+1}</span><div><h2>${esc(LAF(s))}</h2><p class="sub">${esc(s.d)}</p></div></div>
  ${prod}</section>`})}
function cover(s,L){if(s.kar)return `${s.kar}_1.webp`;if(s.iller)return 'il06.jpg';if(s.sheet)return s.sheet;return (s.items[0]||[])[0]||''}
function kinds(s){const r=[];if(s.sheet||s.kar||s.iller)r.push('✂');if(s.st||s.iller||s.foto)r.push('☕');if(s.kar)r.push('👕');return r}
function serCard(k,s,j){const L=LT[k],im=cover(s,L);
 return `<button class="sc" data-k="${k}" data-j="${j}" style="--c:${s.kc||tint(L.c,j)}"><span class="scim${s.kar?' kar':''}">${im?`<img src="${im}" alt="" loading="lazy">`:`<span class="soon">ilmek ilmek geliyor</span>`}</span>
 <span class="sct"><b>${esc(LAF(s))}</b><span>${esc(s.d)}</span><i>${kinds(s).map(x=>`<em>${x}</em>`).join('')||'<em>yakında</em>'}</i></span></button>`}
function page(k){const L=LT[k],i=ORD.indexOf(k),prev=ORD[(i+ORD.length-1)%ORD.length],next=ORD[(i+1)%ORD.length];
 return `<div class="wrap"><section class="sec"><div class="knot" data-knot><span class="badge" style="--c:${L.c}">${L.L}</span><div><h1>${L.L} sayfası</h1><p class="sub">${esc(L.tag)}. Önce bir el oyun, sonra seriler.</p></div></div>
 <div class="game"><div class="ghead"><span>${esc(L.game.t)}</span><span id="ghud"></span></div><canvas id="gc" tabindex="0" aria-label="${esc(L.game.t)}: ${esc(L.game.d)}"></canvas>
 <div class="pad" id="pad"><button data-d="L" aria-label="sol">◀</button><button data-d="U" aria-label="yukarı">▲</button><button data-d="D" aria-label="aşağı">▼</button><button data-d="R" aria-label="sağ">▶</button></div></div>
 <p class="gdesc">${esc(L.game.d)}</p></section>
 <section class="raf"><div class="knot" data-knot><span class="badge sm" style="--c:${L.c}">${L.L}</span><div><h2>${L.L} serileri</h2><p class="sub">Bir seriye dokun: sticker, kupa ve tişörtü orada.</p></div></div>
 <div class="scs">${L.series.map((s,j)=>serCard(k,s,j)).join('')}</div></section>
 <div class="next"><a class="back" href="#/${prev}" style="--c:${LT[prev].c}">← ${LT[prev].L}</a><a class="back" href="#/">ana sayfa</a><a class="back" href="#/${next}" style="--c:${LT[next].c}">${LT[next].L} →</a></div></div>`}

/* ---------- seri penceresi ---------- */
let SH=null;
function openSheet(k,j,v,push){const L=LT[k],n=L.series.length;j=(j+n)%n;const html=serList(k)[j];
 if(!SH){SH=document.createElement('div');SH.className='sheet';SH.innerHTML=`<div class="shbg"></div><div class="shin" role="dialog" aria-modal="true"><div class="shhd"><button class="shp" aria-label="önceki seri">‹</button><span class="sht"></span><button class="shn" aria-label="sonraki seri">›</button><button class="shx" aria-label="kapat">✕</button></div><div class="shbd"></div></div>`;document.body.appendChild(SH);
  SH.addEventListener('click',e=>{if(e.target.closest('.shx')||e.target.classList.contains('shbg'))closeSheet();
   if(e.target.closest('.shp'))openSheet(SH.dataset.k,+SH.dataset.j-1);if(e.target.closest('.shn'))openSheet(SH.dataset.k,+SH.dataset.j+1)});
  let y0=null;SH.querySelector('.shhd').addEventListener('touchstart',e=>{y0=e.touches[0].clientY},{passive:true});SH.querySelector('.shhd').addEventListener('touchend',e=>{if(y0!==null&&e.changedTouches[0].clientY-y0>70)closeSheet();y0=null},{passive:true})}
 SH.dataset.k=k;SH.dataset.j=j;const s=L.series[j];
 SH.querySelector('.sht').innerHTML=`<span class="badge sm" style="--c:${s.kc||tint(L.c,j)}">${L.L}${j+1}</span>${esc(LAF(s))}`;
 const bd=SH.querySelector('.shbd');bd.innerHTML=html;bd.scrollTop=0;
 SH.querySelectorAll('.shp,.shn').forEach(b=>b.hidden=n<2);
 if(!SH.classList.contains('on')){SH.classList.add('on');document.documentElement.classList.add('noscroll');if(push!==false)history.pushState({sheet:1},'',location.href)}
 window.mugWatch&&mugWatch(bd);
 if(v){const b=bd.querySelector(`.ptabs button[data-v="${v}"]`);if(b&&b.getAttribute('aria-selected')!=='true')b.click()}}
function closeSheet(fromPop){if(!SH||!SH.classList.contains('on'))return;SH.classList.remove('on');document.documentElement.classList.remove('noscroll');SH.querySelector('.shbd').innerHTML='';if(!fromPop&&history.state&&history.state.sheet)history.back()}
addEventListener('popstate',()=>closeSheet(true));
addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
document.addEventListener('click',e=>{const c=e.target.closest('.sc,.uk');if(!c)return;if(c.dataset.go){location.hash=c.dataset.go;return}openSheet(c.dataset.k,+c.dataset.j,c.dataset.v)});

/* ---------- ürünler: yalın katalog ---------- */
function urunList(){const U=[];ORD.forEach(k=>{const L=LT[k];L.series.forEach((s,j)=>{const base={k,j,c:s.kc||tint(L.c,j)};
  if(s.foto)U.push({...base,t:'kupa',v:'kup',img:`${s.kar}_m1.webp`,ad:LAF(s),alt:`kupa · ${s.laf.length} farklı laf`,f:'549 TL'});
  if(s.kar){U.push({...base,t:'sticker',v:'tas',img:`${s.kar}_paket.webp`,ad:LAF(s),alt:`sticker seti · ${s.laf.length} sticker`,f:'349 TL'});
   U.push({...base,t:'tisort',v:'tis',img:`${s.kar}_t1.webp`,ad:LAF(s),alt:`tişört · ${s.laf.length} farklı laf`,f:'899 TL'})}
  if(s.iller){U.push({...base,t:'sticker',img:'il06.jpg',ad:'81 il sticker sayfası',alt:'ilini seç',f:'349 TL'});U.push({...base,t:'kupa',img:'mug/il.webp',ad:'İl kupası',alt:'ilini seç',f:'549 TL'})}
  if(s.sheet&&s.st){U.push({...base,t:'sticker',v:'sticker',img:s.sheet,ad:LAF(s),alt:`A3 sticker sayfası · 11 sticker`,f:'349 TL'});U.push({...base,t:'kupa',v:'kupa',img:`mug/${s.st}.webp`,ad:LAF(s),alt:`kupa · 11 laf seçeneği`,f:'549 TL'})}
 })});return U}
const UT=[['hepsi','hepsi'],['sticker','✂ sticker'],['kupa','☕ kupa'],['tisort','👕 tişört'],['paket','🎁 paket']];
function urunler(){const U=urunList();const n=t=>t==='hepsi'?U.length+1:t==='paket'?1:U.filter(u=>u.t===t).length;
 return `<div class="wrap urun"><section class="sec"><h1>Ürünler</h1><p class="sub">Hepsi tek fiyat. Sitemizden alırsan kargo bedava.</p>
 <div class="uf" role="tablist">${UT.map(([v,l],i)=>`<button role="tab" data-f="${v}" aria-selected="${!i}">${l} <small>${n(v)}</small></button>`).join('')}</div>
 <div class="ug" data-f="hepsi">
 <button class="uk" data-t="paket" data-go="#/" data-pk="1" style="--c:#7BE0A0"><span class="ukim pk">🎁<b>kendin karıştır</b></span><span class="ukt"><b>Özel gün paketi</b><span>tişört + kupa + sticker</span><i>fiyat seçimine göre</i></span></button>
 ${['tisort','kupa','sticker'].map(t=>U.filter(u=>u.t===t).map(u=>`<button class="uk" data-t="${u.t}" data-k="${u.k}" data-j="${u.j}" data-v="${u.v||''}" style="--c:${u.c}"><span class="ukim ${u.t}"><img src="${u.img}" alt="" loading="lazy"></span><span class="ukt"><b>${esc(u.ad)}</b><span>${esc(u.alt)}</span><i>${u.f}</i></span></button>`).join('')).join('')}
 </div></section></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('.uf button');if(!b)return;const g=document.querySelector('.ug');g.dataset.f=b.dataset.f;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b))});
document.addEventListener('click',e=>{const p=e.target.closest('.uk[data-pk]');if(!p)return;e.stopImmediatePropagation();location.hash='#/';setTimeout(()=>{const el=document.getElementById('paket');el&&el.scrollIntoView({behavior:'smooth'})},700)},true);

const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,POWS={kupa:['şlap!','yapıştı!','hop!'],sticker:['fırt!','geri döndü!','pıt!']};
function stageFx(p,v){if(RM)return;const st=p.querySelector('.stage'),R=st.getBoundingClientRect(),tx=R.width*.5,ty=R.height*.56;
 if(v==='kupa'){const src=p.querySelector('.fl.f0');if(src){const r=src.getBoundingClientRect(),c=src.cloneNode();c.className='flyst';c.style.cssText=`left:${r.left-R.left}px;top:${r.top-R.top}px;width:${r.width}px`;st.appendChild(c);
  const dx=tx-(r.left-R.left)-r.width/2,dy=ty-(r.top-R.top)-r.height/2;
  c.animate([{transform:'translate(0,0) rotate(-8deg) scale(1)'},{transform:`translate(${dx*.5}px,${dy*.5-R.height*.22}px) rotate(200deg) scale(.9)`,offset:.55},{transform:`translate(${dx}px,${dy}px) rotate(370deg) scale(.32)`}],{duration:720,easing:'cubic-bezier(.4,0,.3,1)'}).onfinish=()=>{c.remove();burst(st,tx,ty,v)}}else burst(st,tx,ty,v)}
 else setTimeout(()=>burst(st,tx,R.height*.45,v),260)}
function burst(st,x,y,v){const cols=['#FFD23F','#FF5E5B','#FF9EC4','#4D9DE0','#7BE0A0','#C4A7F5'];
 for(let i=0;i<12;i++){const d=document.createElement('i');d.className='dot';d.style.cssText=`left:${x-6}px;top:${y-6}px;background:${cols[i%6]}`;st.appendChild(d);const a=i/12*Math.PI*2+Math.random()*.4,L=60+Math.random()*70;
  d.animate([{transform:'translate(0,0) scale(.4)',opacity:1},{transform:`translate(${Math.cos(a)*L}px,${Math.sin(a)*L}px) scale(1)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*L*1.2}px,${Math.sin(a)*L*1.2+20}px) scale(.2)`,opacity:0}],{duration:650+Math.random()*250,easing:'cubic-bezier(.2,.8,.4,1)'}).onfinish=()=>d.remove()}
 const w=document.createElement('b');w.className='pow';const ws=POWS[v];w.textContent=ws[Math.random()*ws.length|0];w.style.cssText=`left:${x}px;top:${y-70}px`;st.appendChild(w);
 w.animate([{transform:'scale(0) rotate(-20deg)',opacity:1},{transform:'scale(1.25) rotate(6deg)',offset:.35},{transform:'scale(1) rotate(-4deg)',opacity:1,offset:.75},{transform:'translateY(-24px) scale(.9)',opacity:0}],{duration:950,easing:'ease-out'}).onfinish=()=>w.remove()}
document.addEventListener('click',e=>{const b=e.target.closest('.prod .ptabs button');if(!b)return;const p=b.closest('.prod'),v=b.dataset.v;if(p.dataset.v===v)return;p.dataset.v=v;p.querySelectorAll('.ptabs button').forEach(x=>x.setAttribute('aria-selected',x===b));
 const t=b.parentNode;t.classList.remove('sq');void t.offsetWidth;t.classList.add('sq');stageFx(p,v);if(v==='kupa'&&!p._mug){p._mug=1;window.mugBox&&mugBox(p)}});
function route(){const h=location.hash;
 if(h.startsWith('#s-')||h==='#paket')return;/* sayfa içi seri bağlantısı */
 closeSheet(true);const U=h.startsWith('#/urunler');const k=U?null:(h.match(/^#\/(\w)$/)||[])[1];const ok=k&&LT[k];
 view.innerHTML=U?urunler():ok?page(k):home();document.title=U?'oddly fine · ürünler':ok?`oddly fine · ${LT[k].L}`:'oddly fine · kadim dertler, yeni sürüm.';
 document.querySelector('.urunbtn')&&document.querySelector('.urunbtn').toggleAttribute('aria-current',U);
 document.querySelectorAll('#links a,#tab a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')===(ok?'#/'+k:'#/')));
 scrollTo(0,0);document.documentElement.style.setProperty('--navh',document.querySelector('nav').offsetHeight+'px');buildSign();signEvents();window.paketMount&&paketMount();game=ok?mountGame(k,LT[k].game.k):null;
 requestAnimationFrame(()=>{buildRope();cur.classList.remove('on')});
 view.querySelectorAll('img').forEach(im=>im.addEventListener('load',buildRope,{once:true}));window.mugWatch&&mugWatch(view)}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{const b=e.target.closest('.pl');if(!b)return;document.querySelectorAll('.pl.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');const ss=document.querySelector('.ilsel select');if(ss)ss.value=b.dataset.n;
 const img=document.getElementById('ilimg');img.src=`il${b.dataset.n}.jpg`;img.alt=`${b.dataset.n} ${b.dataset.il} A3 sticker sayfası`;document.getElementById('ilcap').textContent=`${b.dataset.n} ${b.dataset.il} · A3 sayfa · 11 sticker`;
 const mb=document.getElementById('ilmug');if(mb){document.getElementById('ilkn').textContent=b.dataset.n+' '+b.dataset.il;mb.dataset.sel=mb.dataset.sel||0;window.mugBox&&mugBox(mb,{k:KP+'k_il'+b.dataset.n+'.jpg',plate:b.dataset.n+' '+b.dataset.il})}
 });

/* ---------- döngü ---------- */
function frame(t){bgDraw(t);signStep(t);if(game&&game.vis){game.x.clearRect(0,0,game.w,game.h);const s=game.E.step(game);if(game.hud&&s)game.hud.textContent=s}requestAnimationFrame(frame)}
bgSize();route();
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{bgSize();buildSign();if(game)game.rs();buildRope()},150)});
addEventListener('load',buildRope);document.fonts&&document.fonts.ready.then(buildRope);
requestAnimationFrame(frame);
}


document.addEventListener('click',e=>{const a=e.target.closest('a.pklink');if(a){e.preventDefault();document.getElementById('paket').scrollIntoView({behavior:'smooth'})}});

document.addEventListener('change',e=>{const s=e.target.closest('.ilsel select');if(!s)return;const b=document.querySelector(`.pl[data-n="${s.value}"]`);b&&b.click()});

document.addEventListener('click',e=>{const c=e.target.closest('.kcard');if(!c)return;const box=c.closest('.series').querySelector('.kar');karSet(box,+c.dataset.i);box.querySelector('.kstage').scrollIntoView({behavior:'smooth',block:'start'})});
