const BRANCHES = [
  { code: "KON", city: "Konya Merkez", phone: "0332 251 62 22", tel: "+903322516222", note: "Genel Müdürlük" },
  { code: "KÜT", city: "Kütahya", phone: "0274 225 09 31", tel: "+902742250931", note: "Bölge Şube" },
  { code: "IST", city: "İstanbul", phone: "0535 108 31 31", tel: "+905351083131", note: "Marmara Operasyon" },
  { code: "GBZ", city: "Gebze", phone: "0262 644 78 74", tel: "+902626447874", note: "Liman & Konteyner" },
  { code: "İSK", city: "İskenderun", phone: "0533 415 89 47", tel: "+905334158947", note: "Akdeniz Hattı" },
  { code: "BND", city: "Bandırma", phone: "0535 104 16 66", tel: "+905351041666", note: "Demiryolu & Liman" },
  { code: "TRS", city: "Şirin Trans", phone: "0533 135 28 82", tel: "+905331352882", note: "Orta Asya Koridoru" },
];

export default function Branches() {
  return (
    <section className="section section--light" id="subeler">
      <div className="container">
        <div className="section-head" data-reveal>
          <span className="eyebrow">Şube Ağı · 7 Nokta</span>
          <h2 className="section-title">Yola en yakın şube her zaman elinizin altında.</h2>
          <p className="section-lead">
            Sanayi bölgelerinden limanlara, yükünüzün geçtiği her noktada bir
            ekibimiz var.
          </p>
        </div>

        <div className="branches__grid">
          {BRANCHES.map((b, i) => (
            <div
              className="branch"
              key={b.code}
              data-reveal
              style={{ "--reveal-delay": `${(i % 3) * 0.06}s` } as React.CSSProperties}
            >
              <div className="branch__head">
                <span className="branch__code">{b.code}</span>
                <span className="branch__line" style={{ marginTop: 0 }}>
                  {b.note}
                </span>
              </div>
              <h3 className="branch__name">{b.city}</h3>
              <div className="branch__line">
                <a href={`tel:${b.tel}`}>{b.phone}</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
