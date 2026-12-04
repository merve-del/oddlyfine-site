/* oddly fine · harf → seri → ürün haritası
   Yeni seri eklemek: ilgili harfin series dizisine bir nesne ekle.
   items: [görsel, ürün adı, fiyat]  · laf: Grok/Gemini laflar (görseli gelene kadar laf kartı olarak görünür) */
window.OF = {
order: ['o','d','l','y','f','i','n','e'],
letters: {
o: {L:'O', c:'#FF5E5B', name:'O sayfası', tag:'ofis, ocak, oddly fine', icon:'ofis',
  game:{t:'OFİS KAÇIŞI', k:'runner', d:'Toplantı davetlerinin ve sandalyelerin üstünden atla. Mesai bitene kadar dayan.'},
  series:[
   {n:'Oddly fine', d:'Ana seri. Oddly ama fine.', sheet:'seri_o_oddlyfine.jpg',st:'o_oddlyfine',hero:['nasılsın?','oddly ama fine.'], items:[['paket6.jpg','20 sticker paketi, hepsi bir arada','349 TL']]},
   {n:'Ofis', d:'Plaza önü kadrosu, toplantı tahtı, bütçe onayı bekleyenler.', sheet:'seri_o_ofis.jpg',st:'o_ofis',hero:['toplantı bitti','iş şimdi başladı'], trend:'Yıl sonu bütçe toplantıları ve son sprint baskısı.',
    items:[['paket2.jpg','Ofis belgeseli paketi','349 TL'],['seri4.jpg','Görev tamamlandı: çarşamba','349 TL']],
    laf:['bütçe onaylanmadı. yine.','hallederiz. (halletmedik)','toplantı bitti. iş başladı.']},
   {n:'Ocak', d:'Yeni yıl planları, eski maaş.', sheet:'seri_o_ocak.jpg',st:'o_ocak',hero:['yeni yıl geldi','eski maaşla karşıladık'], trend:'Ocak hazırlıkları erken başladı.', items:[], laf:['ocak geldi. para gitmedi.','yeni yıl. eski maaş.','plan yaptım. (yapmadım)']},
   {n:'Ölmeyen kadro', d:'Her şeyi atlatan kadro. Hala buradayız.', sheet:'seri_o_olmeyenkadro.jpg',st:'o_olmeyenkadro',hero:['her şey değişti','biz hala buradayız'], items:[['paket1.jpg','Ölmeyen kadro paketi','349 TL']]}
  ]},
d: {L:'D', c:'#FF9EC4', name:'D sayfası', tag:'dizi, dertler, dergi', icon:'dizi',
  game:{t:'SPOILER YAĞMURU', k:'catch', d:'Sticker\'ları zarfa topla, spoiler bombalarına dokunma.'},
  series:[
   {n:'Dizi',sheet:'seri_d_dizi.jpg',st:'d_dizi',hero:['önceki bölümlerde','yine idare ettik'], d:'Altyazı, jenerik, önceki bölümlerde.', trend:'Yıl sonu dizi finalleri ve "önceki bölümlerde" nostaljisi.', items:[['seri5.jpg','Sezon finali: taht','349 TL']], laf:['sezon finali: maaş gelmedi.','önceki bölümlerde: idare ettik.','jenerik bitti. iş devam.']},
   {n:'Dertler',sheet:'seri_d_dertler.jpg',st:'d_dertler',hero:['dertler eski','güncellemesi yeni'], d:'Kadim kadro. Kadim dertler, yeni sürüm.', trend:'Soğuk hava ve geçim dertleri.', items:[['paket4.jpg','Kadim dertler paketi','349 TL'],['seri1.jpg','Kadim dertler, yeni sürüm','349 TL']], laf:['kira ödendi. ısıtma değil.','kadim dert. yeni fatura.','hala buradayım. soğukta.']},
   {n:'Dergi',sheet:'seri_d_dergi.jpg',st:'d_dergi',hero:['kapak konusu','pazartesi neden var?'], d:'Kapak manşetleri gibi laflar.', items:[], laf:[]}
  ]},
l: {L:'L', c:'#FFD23F', name:'L sayfası', tag:'laf, liste, labirent', icon:'laf',
  game:{t:'LABİRENT · İPLİK-MAN', k:'maze', d:'İlmekleri topla, makastan kaç. Ok tuşları, kaydırma ya da ekrandaki tuşlar.'},
  series:[
   {n:'Laf',sheet:'seri_l_laf.jpg',st:'l_laf',hero:['söylediğim: sorun değil','kastettiğim: sorun'], d:'Üstü çizili söz, dürüst cevap.', trend:'Yılbaşı sözleri ve dürüst itiraflar.', items:[['paket5.jpg','Laf paketi: dürüst sürüm','349 TL']], laf:['~mutluyum~ idare eder','~hedef koydum~ unuttum','~kutlayacağım~ uyuyacağım']},
   {n:'Liste',sheet:'seri_l_liste.jpg',st:'l_liste',hero:['yapılacaklar listesi','liste yapıldı, iş bitti'], d:'Hediye listesi, alışveriş listesi, pişmanlık listesi.', trend:'Yılbaşı hediye ve alışveriş listeleri.', items:[], laf:['liste yaptım. para yok.','hediye almadım. (aldım)','indirim bitti. pişmanlık kaldı.']}
  ]},
y: {L:'Y', c:'#B79CF5', name:'Y sayfası', tag:'yaşam, yılbaşı, yumak, yoga', icon:'yumak',
  game:{t:'YOGA DENGESİ', k:'yoga', d:'Ağaç duruşu. Sola ya da sağa dokunarak dengede tut. Ne kadar dayanırsın?'},
  series:[
   {n:'Yaşam',sheet:'seri_y_yasam.jpg',st:'y_yasam',hero:['nasılsınız?','nasıl olayım, salı'], d:'Sokak röportajları, soru ve dürüst cevap.', trend:'Kar yağışı ve sokak röportajı paylaşımları.', items:[['paket0.jpg','Fatura & kombi paketi','349 TL']], laf:['— nasılsınız? — soğuk.','kar yağdı. kira yağmadı.','sokaktayım. (evdeyim)']},
   {n:'Yılbaşı',sheet:'seri_y_yilbasi.jpg',st:'y_yilbasi',hero:['kutlama var','bütçe yok'], d:'Kutlama var, bütçe yok.', trend:'Yılbaşı hazırlıkları ve fine-ish beklentiler.', items:[['paket3.jpg','Yılbaşı: bütçe sürümü','349 TL']], laf:['yılbaşı geldi. enerji gelmedi.','kutlama var. bütçe yok.','yeni yıl. eski dert.','karar verdim. (vermedim)']},
   {n:'Yumak',sheet:'seri_y_yumak.jpg',st:'y_yumak',hero:['ipin ucunu kaçırdık','yumak olduk'], d:'Bizim ip. İlmek ilmek dertler.', items:[], laf:[]},
   {n:'Yoga',sheet:'seri_y_yoga.jpg',st:'y_yoga',hero:['derin nefes aldım','fatura gördüm, tuttum'], d:'Esneklik: sadece toplantı saatinde.', items:[], laf:[]}
  ]},
f: {L:'F', c:'#4D9DE0', name:'F sayfası', tag:'film, final, fine-ish', icon:'film',
  game:{t:'UÇAN MISIR', k:'flappy', d:'Patlamış mısır film şeritlerinin arasından geçsin. Dokun ya da boşluk.'},
  series:[
   {n:'Film',sheet:'seri_f_film.jpg',st:'f_film',hero:['film bitti','jenerikte adım yok'], d:'Afiş, jenerik, klaket. Yan karakter enerjisi.', trend:'Yıl sonu film izleme ve jenerik esprileri.', items:[['seri6.jpg','Yan karakter enerjisi','349 TL']], laf:['jenerikte adım yok.','film bitti. hayat devam.','klaket düştü. ben kaldım.']},
   {n:'Final',sheet:'seri_f_final.jpg',st:'f_final',hero:['2026 finali geldi','devam filmi onaylandı'], d:'2026 finali. Sezon bitti hissi.', trend:'"Sezon bitti" hissi ofiste ve evde.', items:[], laf:['sezon finali. maaş ara.','final geldi. enerji gitti.','bitti dedi. başlamadı.']},
   {n:'Fine-ish',sheet:'seri_f_fineish.jpg',st:'f_fineish',hero:['iyi-ish','uyandım-ish'], d:'Kelime + -ish. iyi-ish, uyandım-ish.', items:[], laf:['iyi-ish','uyandım-ish','yetişkin-ish']}
  ]},
i: {L:'İ', c:'#6FDDA0', name:'İ sayfası', tag:'iller, işittiklerim, indirim, iğne', icon:'igne',
  game:{t:'İĞNE DELİĞİ', k:'needle', d:'İpliği iğnenin deliğinden geçir. Doğru anda dokun, iğne hızlanıyor.'},
  series:[
   {n:'81 il', d:'Her il için bir A3 sticker sayfası: plaka kartında güncel bir dert, altında 10 yöresel laf. Plakanı seç, sayfana bak.', iller:true, items:[]},
   {n:'İşittiklerim',sheet:'seri_i_isittiklerim.jpg',st:'i_isittiklerim',hero:['bir dakikanı alabilir miyim?','bir saat sürdü'], d:'Konuşma balonları. Bir dakikan var mı? (bir saat sürdü)', trend:'Yılbaşı konuşmaları balon tarzı paylaşımlarda.', items:[['seri2.jpg','Ofiste işittiklerim','349 TL']], laf:['bir dakikanı alabilir miyim? (saat oldu)','duydum. inanmadım.','konuşma bitti. dert kaldı.']},
   {n:'İndirim',sheet:'seri_i_indirim.jpg',st:'i_indirim',hero:['yüzde yetmiş indirim','yüzde yüz pişmanlık'], d:'Yüzde yetmiş indirim, yüzde yüz pişmanlık.', trend:'Yıl sonu indirimleri ve pişmanlık alışverişi.', items:[], laf:['%70 indirim. %100 pişmanlık.','aldım. (gerek yoktu)','indirim bitti. borç kaldı.']}
  ]},
n: {L:'N', c:'#FF5E5B', name:'N sayfası', tag:'not, nostalji, nöbet, nozul', icon:'not',
  game:{t:'NOZUL', k:'stack', d:'3D yazıcı katman katman basar. Katmanı doğru anda bırak, kule yükselsin.'},
  series:[
   {n:'Not',sheet:'seri_n_not.jpg',st:'n_not',hero:['NOT:','bugün de idare ettik'], d:'El yazısı, defter kenarı, dünün to-do\'su.', trend:'Yılbaşı notları ve hedefler.', items:[['seri3.jpg','Not sticker\'ları: dünün to-do\'su','349 TL']], laf:['NOT: bugün de idare.','not aldım. unuttum.','hedef yazdım. (sildim)']},
   {n:'Nostalji',sheet:'seri_n_nostalji.jpg',st:'n_nostalji',hero:['eskiden her şey daha iyiydi','değildi'], d:'Eskiden daha iyiydi. (değildi)', trend:'Yıl sonu "eskiden daha iyiydi" konuşmaları.', items:[], laf:['eskiden idare ederdi. (şimdi de)','nostalji yaptım. fatura geldi.','eski günler. yeni kira.']},
   {n:'Nöbet',sheet:'seri_n_nobet.jpg',st:'n_nobet',hero:['nöbet bende','uyku sende'], d:'Gece vardiyası, ofis nöbeti, ben buradayım.', trend:'Yıl sonu gece vardiyaları ve ofis nöbetleri.', items:[], laf:['nöbet bende. uyku sende.','gece nöbeti. gündüz dert.','hala buradayım. (uyumuyorum)']}
  ]},
e: {L:'E', c:'#FFD23F', name:'E sayfası', tag:'evde, erteleme', icon:'ev',
  game:{t:'KAMERA KAPAT', k:'whack', d:'Toplantıda kamerası açık kalanları kapat. Toplantı sahibine dokunma!'},
  series:[
   {n:'Evde',sheet:'seri_e_evde.jpg',st:'e_evde',hero:['kamera açık','enerji kapalı'], d:'Kamera açık, enerji kapalı. Robot süpürge bebeğimiz.', trend:'Soğukta evde kalma ve kamera açık/kapalı paylaşımları.', items:[['seri0.jpg','Robot süpürge: 6 aylık bebek','349 TL']], laf:['mikrofon kapalı. dert açık.','evdeyim. (işteyim)','kamera açık. enerji kapalı.']},
   {n:'Erteleme',sheet:'seri_e_erteleme.jpg',st:'e_erteleme',hero:['yarın yaparım','dedim, yaptım (yapmadım)'], d:'Yarın yaparım. (yaptım)', trend:'Yıl sonu işlerini erteleme.', items:[], laf:['yarın yaparım. (yaptım)','erteledim. (yine)','son gün. ilk gün.']}
  ]}
},
iller: [[1, "Adana"], [2, "Adıyaman"], [3, "Afyonkarahisar"], [4, "Ağrı"], [5, "Amasya"], [6, "Ankara"], [7, "Antalya"], [8, "Artvin"], [9, "Aydın"], [10, "Balıkesir"], [11, "Bilecik"], [12, "Bingöl"], [13, "Bitlis"], [14, "Bolu"], [15, "Burdur"], [16, "Bursa"], [17, "Çanakkale"], [18, "Çankırı"], [19, "Çorum"], [20, "Denizli"], [21, "Diyarbakır"], [22, "Edirne"], [23, "Elazığ"], [24, "Erzincan"], [25, "Erzurum"], [26, "Eskişehir"], [27, "Gaziantep"], [28, "Giresun"], [29, "Gümüşhane"], [30, "Hakkari"], [31, "Hatay"], [32, "Isparta"], [33, "Mersin"], [34, "İstanbul"], [35, "İzmir"], [36, "Kars"], [37, "Kastamonu"], [38, "Kayseri"], [39, "Kırklareli"], [40, "Kırşehir"], [41, "Kocaeli"], [42, "Konya"], [43, "Kütahya"], [44, "Malatya"], [45, "Manisa"], [46, "Kahramanmaraş"], [47, "Mardin"], [48, "Muğla"], [49, "Muş"], [50, "Nevşehir"], [51, "Niğde"], [52, "Ordu"], [53, "Rize"], [54, "Sakarya"], [55, "Samsun"], [56, "Siirt"], [57, "Sinop"], [58, "Sivas"], [59, "Tekirdağ"], [60, "Tokat"], [61, "Trabzon"], [62, "Tunceli"], [63, "Şanlıurfa"], [64, "Uşak"], [65, "Van"], [66, "Yozgat"], [67, "Zonguldak"], [68, "Aksaray"], [69, "Bayburt"], [70, "Karaman"], [71, "Kırıkkale"], [72, "Batman"], [73, "Şırnak"], [74, "Bartın"], [75, "Ardahan"], [76, "Iğdır"], [77, "Yalova"], [78, "Karabük"], [79, "Kilis"], [80, "Osmaniye"], [81, "Düzce"]]
};

/* karakter serileri */
OF.letters.d.series.push({"n": "Diva Tiftik", "d": "Tiftik: Ankara keçisi, diva. Kendi lafları, kendi tavrı.", "kar": "tiftik", "kc": "#F2AAB6", "ad": "Tiftik", "laf": ["mesai başladı ama ben / başlamadım.", "kameram kapalı çünkü / huzurluyum.", "herkes beni anlamak zorunda değil / anlasa iyi olur.", "erken kalkmak başarıysa / başarısızım."], "items": []});
OF.letters.o.series.push({"n": "Ofis Kedisi Tekir Bey", "d": "Tekir Bey: ofis kedisi. Kendi lafları, kendi tavrı.", "kar": "tekir", "kc": "#FF966E", "ad": "Tekir Bey", "laf": ["mail'ini gördüm / cevaplamadım.", "deadline yaklaşıyor ben / uzaklaşıyorum.", "“5 dakikalık toplantı” dediler / inandım.", "sabah enerjim / yükleniyor…"], "items": []});
OF.letters.i.series.push({"n": "İskele Martısı Mehmet", "d": "Martı Mehmet: simit mafyası. Kendi lafları, kendi tavrı.", "kar": "marti", "kc": "#8CC4F0", "ad": "Martı Mehmet", "laf": ["paylaşmayı severim / seninkini.", "simit benimdi / artık değil.", "planım yok ama / kanadım var."], "items": []});
OF.letters.y.series.push({"n": "Yavaş Kadir", "d": "Kaplumbağa Kadir: erteleme ustası. Kendi lafları, kendi tavrı.", "kar": "kaplumbaga", "tc": "#1E1B2E", "kc": "#96E0B4", "ad": "Kaplumbağa Kadir", "laf": ["bu erteleme değil / strateji.", "yavaşım ama / gelmiyorum.", "yarın başlarım dedim / yarın da dedim."], "items": []});
OF.letters.e.series.push({"n": "Ego", "d": "Aile albümünden fırlamış özgüven. Haklı değil ama emin.", "kar": "ego", "foto": true, "kc": "#F6C85F", "tc": "#ffffff", "ad": "Ego", "laf": ["fikrim yok ama / çok net.", "maaşım az ama / tavrım tam.", "toplantıya geç kaldım ama / ilk ben konuştum."], "items": []});
OF.letters.n.series.push({"n": "Neyse ne", "d": "Gözlüğü taktık, dert yok. Kriz başkasının olsun.", "kar": "neyse", "foto": true, "kc": "#9ED3F0", "tc": "#1E1B2E", "ad": "Neyse ne", "laf": ["mail geldi, / bakarız.", "kriz var dediler, / güneşlenmeye devam.", "stres benim için / sadece bir öneri."], "items": []});
OF.letters.i.series.push({"n": "İkonik", "d": "Flaş patladı, poz hazır. Geç kalmıyoruz, giriş yapıyoruz.", "kar": "ikonik", "foto": true, "kc": "#C9A24A", "tc": "#ffffff", "ad": "İkonik", "laf": ["geç kalmadım, / giriş yaptım.", "mesaja geç döndüm / çünkü yaşıyordum.", "drama yok, / sadece standartlarım var."], "items": []});
OF.letters.d.series.push({"n": "Derin", "d": "Gece, sokak lambası, ağır laflar. Sonu hep sıradan bir şeye çıkar.", "kar": "derin", "foto": true, "kc": "#3B4A6B", "tc": "#ffffff", "ad": "Derin", "laf": ["bazen insan değil / şarj biter.", "herkes değişir, / wifi şifresi değişmez.", "geçmiş geçmiştir / ama ekstre gelir."], "items": []});
OF.letters.l.series.push({"n": "Lüks", "d": "Havuz başı, gözlük, sıfır sorumluluk. Hayat yorucu, biz değiliz.", "kar": "luks", "foto": true, "kc": "#7FD3E6", "tc": "#ffffff", "ad": "Lüks", "laf": ["hedeflerim var, / hepsi yarında.", "sakin görünüyorum çünkü / bildirimler kapalı.", "bugün bir şey başardım: / çamaşır astım.", "hafta sonu planım: / yok. mükemmel.", "planım belli: / akışına bırak.", "kimseye kızgın değilim, / sadece açım."], "items": []});
OF.letters.f.series.push({"n": "Fikrim var", "d": "Toplantıda söz almaya hazır, kimse sormasa da.", "kar": "fikir", "foto": true, "kc": "#F7B6C8", "tc": "#1E1B2E", "ad": "Fikrim var", "laf": ["deadline'ı unutmadım, / görmezden geldim.", "fikrimi sormadınız ama / söyleyeceğim.", "bütçemiz yok ama / vizyonumuz var.", "anlamadılarsa / slayt çoğaltırım.", "dinlenmiyorum, / veri topluyorum.", "yapay zeka işimi almaz, / önce ben bırakırım."], "items": []});
OF.letters.e.series.push({"n": "Ekran başı", "d": "Kanepe, laptop, kapalı kamera. Evden çalışmanın gerçek yüzü.", "kar": "ekran", "foto": true, "kc": "#B7C08A", "tc": "#ffffff", "ad": "Ekran başı", "laf": ["kahvemi almadan / konuşmuyorum.", "pazartesi bana değil, / size geldi.", "online görünüyorum ama / orada değilim.", "sorun bende değil, / wifi'da.", "seni dinliyorum ama / sesin kapalı.", "her şeyi kontrol ediyorum, / özellikle buzdolabını."], "items": []});
