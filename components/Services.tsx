import {
  TruckIcon,
  GlobeIcon,
  ContainerIcon,
  RailIcon,
  RouteIcon,
  ArrowIcon,
} from "./icons";

const SERVICES = [
  {
    code: "KARA · TR",
    name: "Yurtiçi Taşımacılık",
    desc:
      "81 il genelinde parsiyel ve komple yük taşımacılığı. Tekstilden ağır sanayiye, zamanında ve sigortalı teslimat.",
    Icon: TruckIcon,
  },
  {
    code: "TR → EU / ASIA",
    name: "Yurtdışı Taşımacılık",
    desc:
      "Avrupa ve Asya hatlarında gümrük süreçleriyle uçtan uca yönetilen uluslararası karayolu taşımacılığı.",
    Icon: GlobeIcon,
  },
  {
    code: "CTR · LİMAN",
    name: "Konteyner Taşımacılığı",
    desc:
      "Liman–depo–fabrika arasında konteyner çekimi. 180+ römork ve konteyner kapasitesiyle kesintisiz akış.",
    Icon: ContainerIcon,
  },
  {
    code: "RAIL · BLOK TREN",
    name: "Demiryolu Taşımacılığı",
    desc:
      "Yüksek tonajlı yükler için ekonomik ve çevreci blok tren çözümleri; kara taşımacılığıyla entegre.",
    Icon: RailIcon,
  },
];

export default function Services() {
  return (
    <section className="section section--ink" id="hizmetler">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Hizmetler · Taşıma Modları</span>
          <h2 className="section-title">
            Her yük için doğru koridor.
          </h2>
          <p className="section-lead">
            Tek elden yönetilen kara, deniz konteyneri ve demiryolu çözümleri.
            Hangi mod en verimliyse onu kuruyor, yükünüzü kapıdan kapıya
            taşıyoruz.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map(({ code, name, desc, Icon }, i) => (
            <article
              className="svc"
              key={name}
              data-reveal
              style={{ "--reveal-delay": `${i * 0.07}s` } as React.CSSProperties}
            >
              <span className="svc__code">{code}</span>
              <Icon className="svc__icon" size={34} />
              <h3 className="svc__name">{name}</h3>
              <p className="svc__desc">{desc}</p>
              <span className="svc__link">
                Detaylar <ArrowIcon size={15} />
              </span>
            </article>
          ))}

          <article className="svc svc--wide" data-reveal>
            <RouteIcon className="svc__icon" size={40} />
            <div className="svc__body">
              <span className="svc__code">ŞİRİN TRANS · TR → KZ / UZ / TM / KG</span>
              <h3 className="svc__name" style={{ marginTop: ".5rem" }}>
                Orta Asya Hattı
              </h3>
              <p className="svc__desc">
                Türkiye&apos;den Kazakistan, Özbekistan, Türkmenistan ve
                Kırgızistan&apos;a uzanan özel koridorumuz. Uzun mesafe
                lojistiğinde gümrükten teslimata tek muhatap.
              </p>
            </div>
            <a href="#iletisim" className="svc__link">
              Hattı Konuşalım <ArrowIcon size={15} />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
