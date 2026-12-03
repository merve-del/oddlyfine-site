/* oddly fine · özel gün paketi: tişört, kupa, sticker'ı karıştır. Sticker her pakette var. Fiyat yok, sipariş açılınca sepette. */
(()=>{
const OF=window.OF,ORD=OF.order,LT=OF.letters;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cap=s=>s.replace(/i/g,'İ').replace(/ı/g,'I').toUpperCase();
// seçenek listeleri
const TIS=[],KUP=[],STK=[];
ORD.forEach(k=>{const L=LT[k];L.series.forEach(s=>{
  if(s.kar){s.laf.forEach((x,i)=>TIS.push({v:`${s.kar}_t${i+1}`,t:`${s.ad} · ${x.split(' / ')[1].replace(/\.$/,'')}`,img:`${s.kar}_t${i+1}.webp`}));
    STK.push({v:'kar_'+s.kar,t:`${s.ad} serisi`,img:`${s.kar}_paket.webp`});
    if(s.foto)s.laf.forEach((x,i)=>KUP.push({v:`${s.kar}_${i+1}`,t:`${L.L} · ${s.n} · ${x.split(' / ')[1].replace(/\.$/,'')}`,k:`w_${s.kar}_${i+1}.jpg`,tag:'',one:1}))}
  if(s.st){KUP.push({v:s.st,t:`${L.L} · ${s.n}`,k:`k_${s.st}.jpg`,tag:`${L.L} · ${s.n.toLocaleLowerCase('tr')}`});
    if(s.sheet)STK.push({v:s.st,t:`${L.L} · ${s.n}`,img:s.sheet})}
  if(s.iller)STK.push({v:'il',t:`${L.L} · 81 il`,img:'il06.jpg'});
})});
const GUN=['Yılbaşı','Sevgililer günü','Doğum günü','Yeni iş','Veda','Öylesine'];
const HAZIR=[
  {ad:'Tam takım',d:'Tişört, kupa ve sticker. Hepsi aynı dertten.',ic:'👕☕✂',s:{t:1,k:1,n:1},c:'#FF966E'},
  {ad:'Kahve molası',d:'Kupa ve sticker. Masaya koy, laf etsin.',ic:'☕✂',s:{t:0,k:1,n:1},c:'#4D9DE0'},
  {ad:'Giyilebilir dert',d:'Tişört ve sticker. Sırtında taşı.',ic:'👕✂',s:{t:1,k:0,n:1},c:'#F2AAB6'},
  {ad:'Sticker bombası',d:'Üç farklı A3 sticker sayfası.',ic:'✂✂✂',s:{t:0,k:0,n:3},c:'#96E0B4'}];
const S={t:1,k:1,n:1,tis:TIS[0].v,kup:KUP[0].v,stk:[STK[0].v,STK[1].v,STK[2].v],gun:'Yılbaşı',not:''};
try{Object.assign(S,JSON.parse(localStorage.getItem('of_paket')||'{}'))}catch(e){}
const opt=(L,sel)=>L.map(o=>`<option value="${esc(o.v)}"${o.v===sel?' selected':''}>${esc(o.t)}</option>`).join('');
const by=(L,v)=>L.find(o=>o.v===v)||L[0];

function html(){return `<div class="knot" data-knot><span class="badge" style="--c:#7BE0A0">🎁</span><div><h2>Özel gün paketleri</h2><p class="sub">Tişört, kupa, sticker: istediğini karıştır. Sticker her pakette var, kraft zarfta, not kartıyla gelir.</p></div></div>
 <div class="hazir">${HAZIR.map((h,i)=>`<button class="hz" data-h="${i}" style="--c:${h.c}"><span class="hi">${h.ic}</span><b>${h.ad}</b><span>${h.d}</span><i>bununla başla →</i></button>`).join('')}</div>
 <div class="pk">
  <div class="pkst" aria-live="polite">
   <span class="pkrib"></span>
   <img class="pkt" alt="">
   <div class="pkm mugbox" data-v="kupa" data-k="${by(KUP,S.kup).k}" data-tag="${esc(by(KUP,S.kup).tag)}" data-sel="0"><canvas class="mugcv" width="1000" height="1000" aria-label="kupa önizlemesi"></canvas><div class="kchips" hidden></div></div>
   <div class="pks"></div>
   <p class="pkn"></p>
  </div>
  <div class="pkc">
   <p class="plab">1 · içinde ne olsun?</p>
   <div class="pkx"><button data-x="t">👕 tişört</button><button data-x="k">☕ kupa</button><span class="pklock">✂ sticker <b>her pakette</b>
    <span class="pkn2"><button data-n="-1" aria-label="sticker sayfası azalt">−</button><output></output><button data-n="1" aria-label="sticker sayfası artır">+</button></span></span></div>
   <p class="plab">2 · tasarımları seç</p>
   <label class="pkf f-t">👕 tişörtün sırtı<select data-s="tis">${opt(TIS,S.tis)}</select></label>
   <label class="pkf f-k">☕ kupanın serisi<select data-s="kup">${opt(KUP,S.kup)}</select></label>
   <div class="pkf f-k"><span>kupaya gelecek laf</span><div class="kchips pkch"></div></div>
   <div class="pkss"></div>
   <p class="plab">3 · hangi gün için?</p>
   <div class="pkg">${GUN.map(g=>`<button data-g="${g}">${g}</button>`).join('')}</div>
   <label class="pkf">✍ not kartına ne yazalım?<textarea maxlength="140" rows="2" placeholder="ör. yeni yılın da oddly ama fine olsun."></textarea></label>
   <div class="pksum"></div>
   <button class="pkgo">paketimi hazırla 🎁</button><p class="pkmsg" hidden></p>
  </div></div>`}

function save(){try{localStorage.setItem('of_paket',JSON.stringify(S))}catch(e){}}
function draw(root){
 const st=root.querySelector('.pkst'),pk=root.querySelector('.pk');
 pk.dataset.t=S.t;pk.dataset.k=S.k;
 root.querySelectorAll('.pkx [data-x]').forEach(b=>b.setAttribute('aria-pressed',!!S[b.dataset.x]));
 root.querySelector('.pkn2 output').textContent=S.n+' sayfa';
 root.querySelectorAll('.pkg button').forEach(b=>b.classList.toggle('on',b.dataset.g===S.gun));
 // sticker seçimleri
 const ss=root.querySelector('.pkss');
 ss.innerHTML=Array.from({length:S.n},(_,i)=>`<label class="pkf">✂ sticker sayfası${S.n>1?' '+(i+1):''}<select data-st="${i}">${opt(STK,S.stk[i])}</select></label>`).join('');
 // önizleme
 const t=by(TIS,S.tis);st.querySelector('.pkt').src=t.img;st.querySelector('.pkt').alt='tişört: '+t.t;
 st.querySelector('.pks').innerHTML=Array.from({length:S.n},(_,i)=>{const o=by(STK,S.stk[i]);return `<img src="${o.img}" alt="sticker sayfası: ${esc(o.t)}" style="--i:${i}">`}).join('');
 st.querySelector('.pkrib').textContent=S.gun.toLocaleLowerCase('tr');
 st.querySelector('.pkn').textContent=S.not||'not kartın burada';st.querySelector('.pkn').classList.toggle('bos',!S.not);
 // özet
 const it=[];if(S.t)it.push(`1 tişört <i>${esc(t.t)}</i>`);if(S.k)it.push(`1 kupa <i>${esc(by(KUP,S.kup).t)}</i>`);
 it.push(`${S.n} A3 sticker sayfası <i>${S.stk.slice(0,S.n).map(v=>esc(by(STK,v).t)).join(', ')}</i>`);it.push(`kraft zarf + not kartı <i>${esc(S.gun.toLocaleLowerCase('tr'))}</i>`);
 root.querySelector('.pksum').innerHTML=`<p class="plab">paketin</p><ul>${it.map(x=>`<li>${x}</li>`).join('')}</ul><p class="pkfi">Fiyat seçimine göre sepette çıkar.</p>`;
 save();
}
function mug(root){const o=by(KUP,S.kup),m=root.querySelector('.pkm');const ch=root.querySelector('.pkch');ch.parentNode.style.display=o.one?'none':'';
 // mug.js çipleri kupanın kutusunda arar: çipleri kutuya taşıyıp geri alıyoruz
 const hid=m.querySelector('.kchips');window.mugBox&&mugBox(m,{k:o.k,tag:o.tag});
 ch.innerHTML=hid.innerHTML.replace(/class="kchip/g,'class="kc2');ch.querySelectorAll('.kc2').forEach(c=>c.addEventListener('click',()=>{ch.querySelectorAll('.kc2').forEach(x=>x.classList.toggle('on',x===c));const hc=m.querySelector(`.kchip[data-i="${c.dataset.i}"]`);hc&&hc.click();pop(root,'.pkm')}))}
function pop(root,sel){const e=root.querySelector(sel);if(!e||matchMedia('(prefers-reduced-motion:reduce)').matches)return;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}

window.paketMount=function(){const root=document.getElementById('paket');if(!root||root._on)return;root._on=1;root.innerHTML=html();
 root.querySelector('textarea').value=S.not;S.stk=[0,1,2].map(i=>S.stk[i]||STK[i].v);
 draw(root);
 const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();mug(root)}},{rootMargin:'300px'});io.observe(root);
 root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.x){S[b.dataset.x]=S[b.dataset.x]?0:1;draw(root);pop(root,b.dataset.x==='t'?'.pkt':'.pkm');return}
  if(b.dataset.n){S.n=Math.max(1,Math.min(3,S.n+(+b.dataset.n)));draw(root);pop(root,'.pks');return}
  if(b.dataset.g){S.gun=b.dataset.g;draw(root);pop(root,'.pkrib');return}
  if(b.dataset.h){const h=HAZIR[+b.dataset.h];Object.assign(S,h.s);draw(root);root.querySelectorAll('.hz').forEach(x=>x.classList.toggle('on',x===b));
   root.querySelector('.pk').scrollIntoView({behavior:'smooth',block:'start'});pop(root,'.pkst');return}
  if(b.classList.contains('pkgo')){const m=root.querySelector('.pkmsg');m.hidden=false;m.textContent='Siparişler çok yakında açılıyor. Paketin bu cihazda kayıtlı; açıldığında kaldığın yerden devam edersin.';pop(root,'.pkmsg')}});
 root.addEventListener('change',e=>{const s=e.target;
  if(s.dataset.s==='tis'){S.tis=s.value;draw(root);pop(root,'.pkt')}
  else if(s.dataset.s==='kup'){S.kup=s.value;root.querySelector('.pkm').dataset.sel=0;draw(root);mug(root);pop(root,'.pkm')}
  else if(s.dataset.st){S.stk[+s.dataset.st]=s.value;draw(root);pop(root,'.pks')}});
 root.addEventListener('input',e=>{if(e.target.tagName==='TEXTAREA'){S.not=e.target.value.trim();const n=root.querySelector('.pkn');n.textContent=S.not||'not kartın burada';n.classList.toggle('bos',!S.not);save()}});
};
if(document.getElementById('paket'))paketMount();
})();
