# Şirin Nakliyat — Demo Site

[Şirin Nakliyat](https://www.sirinnakliyat.com/) için hazırlanmış, modern ve kurumsal bir
web sitesi **tasarım demosudur**. Mevcut sitenin yeniden tasarımı amacıyla geliştirilmiştir.
İçerikteki sevkiyat verileri, bazı referanslar ve görseller temsilîdir.

> **Not:** Bu bir konsept/demo çalışmasıdır; canlı sistem değildir.

## Öne çıkanlar

- **Marka kimliği:** Lacivert + mavi kurumsal palet, marka kırmızısı vurgu olarak.
- **Tipografi:** Schibsted Grotesk (başlık) · Hanken Grotesk (gövde) · Spline Sans Mono (veri/etiket).
- **İmza öğesi:** Canlı "Sevkiyat Panosu" — monospace kalkış panosu estetiği.
- **Bölümler:** Hero · Tarihçe (1930→bugün) · Hizmetler · Filo & Belgeler · Referanslar · Şubeler · İletişim/Teklif.
- **Tam responsive:** Masaüstü, tablet ve mobilde sorunsuz; erişilebilir mobil menü.
- **Erişilebilirlik:** Klavye odağı, `prefers-reduced-motion` desteği, anlamlı etiketler.

## Teknoloji

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- El yazımı CSS tasarım sistemi (framework bağımsız), `next/font` ile Google Fonts

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production derlemesi
npm run start    # production sunucusu
```

## Proje yapısı

```
app/             # layout, sayfa, global tasarım sistemi (globals.css)
components/      # Header, Hero, Services, Fleet, References, Branches, Contact, Footer ...
public/          # logo ve ikon varlıkları
```

---

Tasarım & geliştirme: **Cawelt** · İçerik temsilîdir.
