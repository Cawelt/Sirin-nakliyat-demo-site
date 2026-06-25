"use client";

import { useState } from "react";
import { PhoneIcon, MailIcon, PinIcon, TickIcon, ArrowIcon } from "./icons";

const CHANNELS = [
  {
    Icon: PhoneIcon,
    label: "Telefon · Merkez",
    value: "0332 251 62 22",
    href: "tel:+903322516222",
  },
  {
    Icon: MailIcon,
    label: "Kurumsal E-Posta",
    value: "info@sirinnakliyat.com.tr",
    href: "mailto:info@sirinnakliyat.com.tr",
  },
  {
    Icon: PhoneIcon,
    label: "Şirin Trans · Uluslararası",
    value: "+90 533 135 28 82",
    href: "tel:+905331352882",
  },
  {
    Icon: PinIcon,
    label: "Genel Müdürlük",
    value: "Konya Organize Sanayi Bölgesi, Konya / Türkiye",
    href: undefined,
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section className="section section--navy" id="iletisim">
      <div className="container">
        <div className="contact__layout">
          <div data-reveal>
            <span className="eyebrow">Teklif & İletişim</span>
            <h2 className="section-title">
              Yükünüzü anlatın, güzergâhı biz kuralım.
            </h2>
            <p className="section-lead">
              Çıkış–varış, yük türü ve tonajı paylaşın; aynı gün içinde
              fiyatlandırılmış bir taşıma planıyla dönüş yapalım.
            </p>

            <div className="contact__channels">
              {CHANNELS.map(({ Icon, label, value, href }) => (
                <div className="channel" key={label}>
                  <Icon className="channel__icon" />
                  <div>
                    <div className="channel__label">{label}</div>
                    <div className="channel__value">
                      {href ? <a href={href}>{value}</a> : value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div data-reveal style={{ "--reveal-delay": "0.12s" } as React.CSSProperties}>
            {sent ? (
              <div className="form">
                <div className="form__sent">
                  <TickIcon className="tick" size={44} />
                  <h3>Talebiniz alındı.</h3>
                  <p>
                    En kısa sürede operasyon ekibimiz sizinle iletişime geçecek.
                  </p>
                </div>
              </div>
            ) : (
              <form
                className="form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div className="form__row">
                  <div className="field">
                    <label htmlFor="ad">Ad Soyad</label>
                    <input id="ad" name="ad" required placeholder="Adınız" />
                  </div>
                  <div className="field">
                    <label htmlFor="firma">Firma</label>
                    <input id="firma" name="firma" placeholder="Firma adı" />
                  </div>
                </div>

                <div className="form__row">
                  <div className="field">
                    <label htmlFor="tel">Telefon</label>
                    <input
                      id="tel"
                      name="tel"
                      type="tel"
                      required
                      placeholder="05xx xxx xx xx"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="eposta">E-Posta</label>
                    <input
                      id="eposta"
                      name="eposta"
                      type="email"
                      placeholder="ornek@firma.com"
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="hizmet">Taşıma Türü</label>
                  <select id="hizmet" name="hizmet" defaultValue="">
                    <option value="" disabled>
                      Seçiniz
                    </option>
                    <option>Yurtiçi Taşımacılık</option>
                    <option>Yurtdışı Taşımacılık</option>
                    <option>Konteyner Taşımacılığı</option>
                    <option>Demiryolu Taşımacılığı</option>
                    <option>Şirin Trans · Orta Asya</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="mesaj">Güzergâh & Yük Bilgisi</label>
                  <textarea
                    id="mesaj"
                    name="mesaj"
                    placeholder="Örn: Konya → Almatı, 18 ton tekstil, paletli"
                  />
                </div>

                <button type="submit" className="btn btn--accent">
                  Teklif İste <ArrowIcon className="btn__arrow" />
                </button>
                <p className="form__note">
                  Demo form · gönderim simüle edilir, veri saklanmaz
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
