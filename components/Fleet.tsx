import { TickIcon } from "./icons";

const STATS = [
  { num: "105", plus: "+", label: "Çekici & Kamyon" },
  { num: "180", plus: "+", label: "Römork & Konteyner" },
  { num: "81", plus: "", label: "İl Teslimat Ağı" },
  { num: "7/24", plus: "", label: "Operasyon Takibi" },
];

const POINTS = [
  {
    t: "Öz filo, taşeronsuz",
    d: "Yük başkasının değil, Şirin Nakliyat'ın aracında. Bakımlı, takip edilebilir, tek elden sorumluluk.",
  },
  {
    t: "C2 ve R1 yetki belgeleri",
    d: "Yurtiçi ve uluslararası eşya taşımacılığında yasal yetki ve sigorta güvencesi.",
  },
  {
    t: "Zamanında teslim disiplini",
    d: "Planlanan güzergâh, canlı durum bildirimi ve teslimde geri bildirim — üç kuşaktır değişmeyen söz.",
  },
];

export default function Fleet() {
  return (
    <section className="section section--light" id="filo">
      <div className="container">
        <div className="fleet__layout">
          <div data-reveal>
            <span className="eyebrow">Filo & Kapasite</span>
            <h2 className="section-title">
              Sözü taşıyan, çelik kadar sağlam bir filo.
            </h2>
            <p className="section-lead">
              Büyük tonajı kaldıran kapasite, onu güvenle yöneten disiplinle
              birleşince ortaya çıkan şey basit: yükünüz vaktinde, eksiksiz
              yerinde.
            </p>

            <div className="stats">
              {STATS.map((s) => (
                <div className="stat" key={s.label}>
                  <div className="stat__num">
                    {s.num}
                    {s.plus && <em>{s.plus}</em>}
                  </div>
                  <div className="stat__label">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="certs">
              <span className="cert">
                <span className="dot" /> C2 YETKİ BELGESİ
              </span>
              <span className="cert">
                <span className="dot" /> R1 YETKİ BELGESİ
              </span>
              <span className="cert">
                <span className="dot" /> SRC · YÜK SİGORTASI
              </span>
            </div>
          </div>

          <div className="fleet__list" data-reveal style={{ "--reveal-delay": "0.12s" } as React.CSSProperties}>
            {POINTS.map((p) => (
              <div className="fleet__item" key={p.t}>
                <TickIcon className="tick" />
                <p>
                  <strong>{p.t}.</strong> {p.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
