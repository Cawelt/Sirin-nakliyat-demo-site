const MILESTONES = [
  {
    year: "1930",
    title: "Kuruluş — Hacı Osman Şirin",
    body:
      "Şirin ailesinin nakliyecilikteki ilk kuşağı. Konya'dan başlayan, sözüne güvenilen bir taşımacılık geleneği.",
  },
  {
    year: "1992",
    title: "Kurumsallaşma",
    body:
      "Şirin Nakliyecilik San. Tic. Ltd. Şti.'nin kurulmasıyla aile işletmesi kurumsal kimliğine kavuştu.",
  },
  {
    year: "1993 – 1995",
    title: "Şube ağının genişlemesi",
    body:
      "Ardı ardına açılan yeni şubelerle hizmet alanı Anadolu'dan sanayi bölgelerine ve limanlara yayıldı.",
  },
  {
    year: "2015",
    title: "Şirin Trans · Orta Asya koridoru",
    body:
      "Uluslararası taşımacılık markası Şirin Trans ile Kazakistan, Özbekistan ve Türkmenistan hatları devreye girdi.",
  },
  {
    year: "2026",
    title: "Bugün",
    body:
      "7 şube, 105+ araçlık öz filo ve C2 · R1 yetki belgeleriyle yurtiçi ve yurtdışı kurumsal lojistikte güvenilir adres.",
    now: true,
  },
];

export default function Heritage() {
  return (
    <section className="section section--light" id="kurumsal">
      <div className="container">
        <div className="heritage__layout">
          <aside className="heritage__aside" data-reveal>
            <span className="eyebrow">Kurumsal · Tarihçe</span>
            <p className="heritage__quote">
              Üç kuşak, tek bir ilke: <span>yük yerine ulaşana kadar iş bitmez.</span>
            </p>
            <p className="heritage__sign">
              — HACI OSMAN ŞİRİN&apos;DEN BUGÜNE
            </p>
          </aside>

          <div className="timeline">
            {MILESTONES.map((m, i) => (
              <div
                className={`tl${m.now ? " tl--now" : ""}`}
                key={m.year}
                data-reveal
                style={{ "--reveal-delay": `${i * 0.08}s` } as React.CSSProperties}
              >
                <div className="tl__year">{m.year}</div>
                <h3 className="tl__title">{m.title}</h3>
                <p className="tl__body">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
