/* oddly fine · harf → seri → ürün haritası
   Yeni seri eklemek: ilgili harfin series dizisine bir nesne ekle.
   items: [görsel, ürün adı, fiyat]  · laf: Grok/Gemini laflar (görseli gelene kadar laf kartı olarak görünür) */
window.OF = {
order: ['o','d','l','y','f','i','n','e'],
letters: {
o: {L:'O', c:'#FF5E5B', name:'O sayfası', tag:'ofis, ocak, oddly fine', icon:'ofis',
  game:{t:'OFİS KAÇIŞI', k:'runner', d:'Toplantı davetlerinin ve sandalyelerin üstünden atla. Mesai bitene kadar dayan.'},
  series:[
   {n:'Oddly fine', d:'Ana seri. Oddly ama fine.', items:[['paket6.jpg','20 sticker paketi, hepsi bir arada','199 TL']]},
   {n:'Ofis', d:'Plaza önü kadrosu, toplantı tahtı, bütçe onayı bekleyenler.', trend:'Yıl sonu bütçe toplantıları ve son sprint baskısı.',
    items:[['paket2.jpg','Ofis belgeseli paketi','199 TL'],['seri4.jpg','Görev tamamlandı: çarşamba','199 TL']],
    laf:['bütçe onaylanmadı. yine.','hallederiz. (halletmedik)','toplantı bitti. iş başladı.']},
   {n:'Ocak', d:'Yeni yıl planları, eski maaş.', trend:'Ocak hazırlıkları erken başladı.', items:[], laf:['ocak geldi. para gitmedi.','yeni yıl. eski maaş.','plan yaptım. (yapmadım)']},
   {n:'Ölmeyen kadro', d:'Her şeyi atlatan kadro. Hala buradayız.', items:[['paket1.jpg','Ölmeyen kadro paketi','199 TL']]}
  ]},
d: {L:'D', c:'#FF9EC4', name:'D sayfası', tag:'dizi, dertler, dergi', icon:'dizi',
  game:{t:'SPOILER YAĞMURU', k:'catch', d:'Sticker\'ları zarfa topla, spoiler bombalarına dokunma.'},
  series:[
   {n:'Dizi', d:'Altyazı, jenerik, önceki bölümlerde.', trend:'Yıl sonu dizi finalleri ve "önceki bölümlerde" nostaljisi.', items:[['seri5.jpg','Sezon finali: taht','199 TL']], laf:['sezon finali: maaş gelmedi.','önceki bölümlerde: idare ettik.','jenerik bitti. iş devam.']},
   {n:'Dertler', d:'Kadim kadro. Kadim dertler, yeni sürüm.', trend:'Soğuk hava ve geçim dertleri.', items:[['paket4.jpg','Kadim dertler paketi','199 TL'],['seri1.jpg','Kadim dertler, yeni sürüm','199 TL']], laf:['kira ödendi. ısıtma değil.','kadim dert. yeni fatura.','hala buradayım. soğukta.']},
   {n:'Dergi', d:'Kapak manşetleri gibi laflar. Yakında.', items:[], laf:[]}
  ]},
l: {L:'L', c:'#FFD23F', name:'L sayfası', tag:'laf, liste, labirent', icon:'laf',
  game:{t:'LABİRENT · İPLİK-MAN', k:'maze', d:'İlmekleri topla, makastan kaç. Ok tuşları, kaydırma ya da ekrandaki tuşlar.'},
  series:[
   {n:'Laf', d:'Üstü çizili söz, dürüst cevap.', trend:'Yılbaşı sözleri ve dürüst itiraflar.', items:[['paket5.jpg','Laf paketi: dürüst sürüm','199 TL']], laf:['~mutluyum~ idare eder','~hedef koydum~ unuttum','~kutlayacağım~ uyuyacağım']},
   {n:'Liste', d:'Hediye listesi, alışveriş listesi, pişmanlık listesi.', trend:'Yılbaşı hediye ve alışveriş listeleri.', items:[], laf:['liste yaptım. para yok.','hediye almadım. (aldım)','indirim bitti. pişmanlık kaldı.']}
  ]},
y: {L:'Y', c:'#B79CF5', name:'Y sayfası', tag:'yaşam, yılbaşı, yumak, yoga', icon:'yumak',
  game:{t:'YOGA DENGESİ', k:'yoga', d:'Ağaç duruşu. Sola ya da sağa dokunarak dengede tut. Ne kadar dayanırsın?'},
  series:[
   {n:'Yaşam', d:'Sokak röportajları, soru ve dürüst cevap.', trend:'Kar yağışı ve sokak röportajı paylaşımları.', items:[['paket0.jpg','Fatura & kombi paketi','199 TL']], laf:['— nasılsınız? — soğuk.','kar yağdı. kira yağmadı.','sokaktayım. (evdeyim)']},
   {n:'Yılbaşı', d:'Kutlama var, bütçe yok.', trend:'Yılbaşı hazırlıkları ve fine-ish beklentiler.', items:[['paket3.jpg','Yılbaşı: bütçe sürümü','199 TL']], laf:['yılbaşı geldi. enerji gelmedi.','kutlama var. bütçe yok.','yeni yıl. eski dert.','karar verdim. (vermedim)']},
   {n:'Yumak', d:'Bizim ip. İlmek ilmek dertler. Yakında.', items:[], laf:[]},
   {n:'Yoga', d:'Esneklik: sadece toplantı saatinde. Yakında.', items:[], laf:[]}
  ]},
f: {L:'F', c:'#4D9DE0', name:'F sayfası', tag:'film, final, fine-ish', icon:'film',
  game:{t:'UÇAN MISIR', k:'flappy', d:'Patlamış mısır film şeritlerinin arasından geçsin. Dokun ya da boşluk.'},
  series:[
   {n:'Film', d:'Afiş, jenerik, klaket. Yan karakter enerjisi.', trend:'Yıl sonu film izleme ve jenerik esprileri.', items:[['seri6.jpg','Yan karakter enerjisi','199 TL']], laf:['jenerikte adım yok.','film bitti. hayat devam.','klaket düştü. ben kaldım.']},
   {n:'Final', d:'2026 finali. Sezon bitti hissi.', trend:'"Sezon bitti" hissi ofiste ve evde.', items:[], laf:['sezon finali. maaş ara.','final geldi. enerji gitti.','bitti dedi. başlamadı.']},
   {n:'Fine-ish', d:'Kelime + -ish. iyi-ish, uyandım-ish.', items:[], laf:['iyi-ish','uyandım-ish','yetişkin-ish']}
  ]},
i: {L:'İ', c:'#6FDDA0', name:'İ sayfası', tag:'işittiklerim, indirim, iğne', icon:'igne',
  game:{t:'İĞNE DELİĞİ', k:'needle', d:'İpliği iğnenin deliğinden geçir. Doğru anda dokun, iğne hızlanıyor.'},
  series:[
   {n:'İşittiklerim', d:'Konuşma balonları. Bir dakikan var mı? (bir saat sürdü)', trend:'Yılbaşı konuşmaları balon tarzı paylaşımlarda.', items:[['seri2.jpg','Ofiste işittiklerim','199 TL']], laf:['bir dakikanı alabilir miyim? (saat oldu)','duydum. inanmadım.','konuşma bitti. dert kaldı.']},
   {n:'İndirim', d:'Yüzde yetmiş indirim, yüzde yüz pişmanlık.', trend:'Yıl sonu indirimleri ve pişmanlık alışverişi.', items:[], laf:['%70 indirim. %100 pişmanlık.','aldım. (gerek yoktu)','indirim bitti. borç kaldı.']}
  ]},
n: {L:'N', c:'#FF5E5B', name:'N sayfası', tag:'not, nostalji, nöbet, nozul', icon:'not',
  game:{t:'NOZUL', k:'stack', d:'3D yazıcı katman katman basar. Katmanı doğru anda bırak, kule yükselsin.'},
  series:[
   {n:'Not', d:'El yazısı, defter kenarı, dünün to-do\'su.', trend:'Yılbaşı notları ve hedefler.', items:[['seri3.jpg','Not sticker\'ları: dünün to-do\'su','199 TL']], laf:['NOT: bugün de idare.','not aldım. unuttum.','hedef yazdım. (sildim)']},
   {n:'Nostalji', d:'Eskiden daha iyiydi. (değildi)', trend:'Yıl sonu "eskiden daha iyiydi" konuşmaları.', items:[], laf:['eskiden idare ederdi. (şimdi de)','nostalji yaptım. fatura geldi.','eski günler. yeni kira.']},
   {n:'Nöbet', d:'Gece vardiyası, ofis nöbeti, ben buradayım.', trend:'Yıl sonu gece vardiyaları ve ofis nöbetleri.', items:[], laf:['nöbet bende. uyku sende.','gece nöbeti. gündüz dert.','hala buradayım. (uyumuyorum)']}
  ]},
e: {L:'E', c:'#FFD23F', name:'E sayfası', tag:'evde, erteleme', icon:'ev',
  game:{t:'KAMERA KAPAT', k:'whack', d:'Toplantıda kamerası açık kalanları kapat. Toplantı sahibine dokunma!'},
  series:[
   {n:'Evde', d:'Kamera açık, enerji kapalı. Robot süpürge bebeğimiz.', trend:'Soğukta evde kalma ve kamera açık/kapalı paylaşımları.', items:[['seri0.jpg','Robot süpürge: 6 aylık bebek','199 TL']], laf:['mikrofon kapalı. dert açık.','evdeyim. (işteyim)','kamera açık. enerji kapalı.']},
   {n:'Erteleme', d:'Yarın yaparım. (yaptım)', trend:'Yıl sonu işlerini erteleme.', items:[], laf:['yarın yaparım. (yaptım)','erteledim. (yine)','son gün. ilk gün.']}
  ]}
}};
