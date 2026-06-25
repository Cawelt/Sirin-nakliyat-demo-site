const ITEMS = [
  "105+ ÖZ ARAÇ",
  "180+ RÖMORK & KONTEYNER",
  "7 ŞUBE · 3 KITA",
  "C2 · R1 YETKİ BELGELİ",
  "ORTA ASYA KORİDORU",
  "DEMİRYOLU · KARA · KONTEYNER",
  "1930'DAN BUGÜNE",
];

export default function ManifestStrip() {
  // Rendered twice so the -50% translate loops seamlessly.
  const loop = [...ITEMS, ...ITEMS];
  return (
    <div className="strip" aria-hidden>
      <div className="strip__track">
        {loop.map((item, i) => (
          <span className="strip__item" key={i}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
