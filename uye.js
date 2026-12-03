/* oddly fine · üyelik + haftalık liderler (Supabase) */
(function(){
const CFG=window.OF_SB||{};const ON=!!(CFG.url&&CFG.key&&window.supabase);
const sb=ON?window.supabase.createClient(CFG.url,CFG.key):null;
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let user=null,nick=null;
const MIN={o:150,d:25,l:40,y:20,f:10,i:10,n:12,e:25};

/* nav butonu */
const nav=document.querySelector('nav');const btn=document.createElement('button');btn.className='uyebtn';nav.appendChild(btn);
function paint(){btn.innerHTML=user?(nick?`★ ${E(nick)}`:'★ takma ad seç'):'giriş yap';document.querySelectorAll('.lb').forEach(lbPaint)}
btn.addEventListener('click',()=>user&&nick?menu():modal());

/* modal */
const dlg=document.createElement('div');dlg.className='uyedlg';dlg.hidden=true;document.body.appendChild(dlg);
function close(){dlg.hidden=true}
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-x]'))close()});
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
function modal(){
 if(!ON){dlg.innerHTML=`<div class="ubox"><button data-x aria-label="kapat">×</button><h3>Üyelik çok yakında</h3><p>Skorların haftalık tabloya girecek, her harfin haftalık liderine o haftanın etiketleri hediye.</p></div>`;dlg.hidden=false;return}
 if(user&&!nick)return nickForm();
 dlg.innerHTML=`<div class="ubox"><button data-x aria-label="kapat">×</button><h3>Gel, skorun yazılsın</h3><p>Her harfin haftalık 1.'sine o haftanın etiketleri hediye.</p>
 <button class="ugo" id="ug">Google ile devam et</button><p class="or">ya da e-postana giriş linki gönderelim</p>
 <form id="um"><input type="email" required placeholder="e-posta" autocomplete="email"><button class="ugo">link gönder</button></form><p class="umsg" id="umsg"></p></div>`;dlg.hidden=false;
 dlg.querySelector('#ug').onclick=()=>sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.href.split('#')[0]+location.hash}});
 dlg.querySelector('#um').onsubmit=async e=>{e.preventDefault();const em=e.target.querySelector('input').value.trim();const {error}=await sb.auth.signInWithOtp({email:em,options:{emailRedirectTo:location.href}});dlg.querySelector('#umsg').textContent=error?'olmadı: '+error.message:'linki gönderdik, e-postana bak.'};
}
function nickForm(){dlg.innerHTML=`<div class="ubox"><button data-x aria-label="kapat">×</button><h3>Tabloda hangi adla görünelim?</h3><p>3–20 karakter. Harf, rakam, alt çizgi.</p>
 <form id="un"><input required minlength="3" maxlength="20" pattern="[A-Za-z0-9_.çğıöşüÇĞİÖŞÜ\\-]{3,20}" placeholder="takma ad"><button class="ugo">kaydet</button></form><p class="umsg" id="umsg"></p></div>`;dlg.hidden=false;
 dlg.querySelector('#un').onsubmit=async e=>{e.preventDefault();const v=e.target.querySelector('input').value.trim();const {error}=await sb.from('profiles').upsert({id:user.id,nick:v});
  if(error){dlg.querySelector('#umsg').textContent=/duplicate|unique/.test(error.message)?'bu ad alınmış, başka bir tane dene.':'olmadı: '+error.message;return}nick=v;close();paint();flush()}}
function menu(){dlg.innerHTML=`<div class="ubox"><button data-x aria-label="kapat">×</button><h3>★ ${E(nick)}</h3><p>Skorların otomatik kaydediliyor. Her pazartesi 00:00'da tablo sıfırlanır.</p><button class="ugo ghost" id="uo">çıkış yap</button></div>`;dlg.hidden=false;
 dlg.querySelector('#uo').onclick=async()=>{await sb.auth.signOut();close()}}

/* skor gönderme: oyun bitince app.js 'of-skor' olayı atar */
let pend=null;
async function send(k,p){if(!ON||!user||!nick){pend={k,p};return false}
 const {error}=await sb.rpc('submit_score',{p_harf:k,p_puan:Math.floor(p)});if(!error)lbLoad(k);return !error}
function flush(){if(pend){const x=pend;pend=null;send(x.k,x.p)}}
addEventListener('of-skor',e=>{const {k,p}=e.detail;if(p<=0)return;send(k,p).then(ok=>{const n=document.querySelector('.lb[data-k="'+k+'"] .lbme');if(n)n.textContent=ok?`skorun kaydedildi: ${Math.floor(p)}`:(ON&&!user?`${Math.floor(p)} puan! giriş yap, tabloya yazalım.`:'')})});

/* liderlik tablosu */
const cache={};
function monday(){const n=new Date(),d=(n.getDay()+6)%7;const m=new Date(n);m.setHours(0,0,0,0);m.setDate(n.getDate()-d+7);return m}
function left(){const ms=monday()-new Date(),d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5);return d?`${d} gün ${h} saat`:`${h} saat`}
async function lbLoad(k){if(!ON)return;const {data}=await sb.rpc('leaderboard',{p_harf:k,p_limit:5});cache[k]=data||[];document.querySelectorAll('.lb[data-k="'+k+'"]').forEach(lbPaint)}
function lbPaint(el){const k=el.dataset.k,L=(window.OF&&OF.letters[k])||{L:k.toUpperCase()},rows=cache[k];
 el.innerHTML=`<div class="lbh"><b>Haftanın liderleri</b><span>sıfırlanmaya ${left()}</span></div>
 <p class="lbgift">🎁 Pazartesi 1. olan, en az <b>${MIN[k]}</b> puanla, ${E(L.L)} sayfasının bu haftaki etiket setini kazanır.</p>
 ${!ON?'<p class="lbempty">tablo çok yakında açılıyor</p>':rows==null?'<p class="lbempty">yükleniyor…</p>':rows.length?`<ol>${rows.map(r=>`<li class="${r.nick===nick?'me':''}"><i>${r.sira}</i><span>${E(r.nick)}</span><b>${r.puan}</b></li>`).join('')}</ol>`:'<p class="lbempty">bu hafta henüz skor yok. ilk sen ol.</p>'}
 <p class="lbme"></p>${ON&&!user?'<button class="ugo sm" data-uye>giriş yap, skorun yazılsın</button>':''}`;
 const b=el.querySelector('[data-uye]');if(b)b.onclick=modal}
function mount(){document.querySelectorAll('.game').forEach(g=>{if(g.nextElementSibling&&g.nextElementSibling.classList.contains('lb'))return;const k=(location.hash.match(/^#\/(\w)/)||[])[1];if(!k)return;
 const el=document.createElement('div');el.className='lb';el.dataset.k=k;g.parentNode.insertBefore(el,g.nextElementSibling);lbPaint(el);lbLoad(k)})}
new MutationObserver(mount).observe(document.getElementById('view')||document.body,{childList:true});
addEventListener('hashchange',()=>setTimeout(mount,50));setTimeout(mount,300);

/* oturum */
async function who(u){user=u||null;nick=null;if(user){const {data}=await sb.from('profiles').select('nick').eq('id',user.id).maybeSingle();nick=data&&data.nick;if(!nick)nickForm();else flush()}paint()}
if(ON){sb.auth.getSession().then(({data})=>who(data.session&&data.session.user));sb.auth.onAuthStateChange((_e,s)=>who(s&&s.user))}
paint();
})();
