import { ArrowIcon } from "./icons";

const ROUTES = [
  { from: "KON", to: "IST", meta: "TEKSTİL · 14T", status: "yolda", s: "Yolda" },
  { from: "TR", to: "KZ", meta: "ŞİRİN TRANS · 22T", status: "gumruk", s: "Gümrük" },
  { from: "İZM", to: "GBZ", meta: "KONTEYNER · 28T", status: "yolda", s: "Yolda" },
  { from: "BND", to: "ISK", meta: "DEMİRYOLU · 60T", status: "teslim", s: "Teslim" },
];

const TRUST = [
  { v: "95+", l: "Yıl Tecrübe" },
  { v: "105+", l: "Öz Araç" },
  { v: "7", l: "Şube" },
];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__grid-bg" />
      <div className="hero__glow" />

      <div className="container hero__inner">
        <div data-reveal>
          <span className="eyebrow">1930&apos;dan bugüne · uluslararası lojistik</span>

          <h1 className="hero__title">
            Yükünüz yolda,
            <br />
            <em>sözümüz yerde.</em>
          </h1>

          <p className="hero__lead">
            Yurtiçinden Orta Asya&apos;ya; kara, demiryolu ve konteyner
            taşımacılığında üç kuşaktır aynı disiplin. 105 araçlık öz filomuzla
            yükünüzü zamanında ve eksiksiz teslim ediyoruz.
          </p>

          <div className="hero__actions">
            <a href="#iletisim" className="btn btn--accent">
              Teklif Alın <ArrowIcon className="btn__arrow" />
            </a>
            <a href="#filo" className="btn btn--ghost">
              Filomuzu İnceleyin
            </a>
          </div>

          <dl className="hero__trust">
            {TRUST.map((t) => (
              <div key={t.l}>
                <dt>{t.v}</dt>
                <dd>{t.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__board" data-reveal style={{ "--reveal-delay": "0.15s" } as React.CSSProperties}>
          <div className="board">
            <div className="board__top">
              <span className="board__title">Sevkiyat Panosu</span>
              <span className="board__live">
                <span className="dot" /> CANLI
              </span>
            </div>

            {ROUTES.map((r) => (
              <div className="board__row" key={`${r.from}-${r.to}`}>
                <span>
                  <span className="board__route">
                    {r.from} <span className="arr">→</span> {r.to}
                  </span>
                  <span className="board__meta" style={{ display: "block", marginTop: 4 }}>
                    {r.meta}
                  </span>
                </span>
                <span className="board__status" data-s={r.status}>
                  {r.s}
                </span>
              </div>
            ))}

            <div className="board__foot">
              Temsilî sevkiyat verisi · gerçek zamanlı takip yakında
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
