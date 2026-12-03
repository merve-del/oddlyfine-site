# oddly fine · oddlyfine.art

Statik site: `index.html` + `app.js` + `data.js` + görseller (aynı klasörde). Derleme yok, sunucu gerekmez.

- Yeni seri / ürün eklemek: `data.js` içinde ilgili harfin `series` listesine satır ekle.
- Oyunlar ve animasyonlar: `app.js`.

## Yayın: GitHub Pages
1. Bu klasörü bir GitHub deposuna yükle (ör. `oddlyfine-site`).
2. Depo → Settings → Pages → Source: **Deploy from a branch**, Branch: **main / (root)** → Save.
3. Custom domain: `oddlyfine.art` (CNAME dosyası zaten var) → **Enforce HTTPS** işaretle (DNS oturduktan sonra açılır).

## GoDaddy DNS (oddlyfine.art)
Alan adı → DNS → Kayıtlar. Önce mevcut "Parked" / forwarding A kaydını sil, sonra ekle:

| Tür | Ad | Değer |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | KULLANICI_ADI.github.io |

GoDaddy'de "Forwarding" açıksa kapat. DNS'in yayılması birkaç dakika ile birkaç saat sürebilir.
