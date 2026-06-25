const CLIENTS = [
  { name: "ETİ MADEN", sector: "Madencilik" },
  { name: "PTT", sector: "Lojistik · Kamu" },
  { name: "YURTBAY SERAMİK", sector: "Yapı Malzemeleri" },
  { name: "DEĞİRMENÖZÜ", sector: "İhale · Taşıma" },
  { name: "KONYA OSB", sector: "Sanayi" },
  { name: "ANADOLU TEKSTİL", sector: "Tekstil" },
  { name: "EGE LİMAN", sector: "Konteyner" },
  { name: "TRANS ASYA", sector: "Uluslararası" },
];

export default function References() {
  return (
    <section className="section section--ink" id="referanslar">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Referanslar · Güven</span>
          <h2 className="section-title">
            Türkiye&apos;nin köklü kurumları yükünü bize emanet ediyor.
          </h2>
          <p className="section-lead">
            Kamudan ağır sanayiye uzanan iş ortaklarımız, uzun soluklu
            anlaşmaların güven üzerine kurulduğunu biliyor.
          </p>
        </div>

        <div className="refs__grid">
          {CLIENTS.map((c, i) => (
            <div
              className="ref"
              key={c.name}
              data-reveal
              style={{ "--reveal-delay": `${(i % 4) * 0.06}s` } as React.CSSProperties}
            >
              <span className="ref__name">{c.name}</span>
              <span className="ref__sector">{c.sector}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
