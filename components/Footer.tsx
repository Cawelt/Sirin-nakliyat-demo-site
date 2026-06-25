import Image from "next/image";

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M14 8.5h2.5V5.5H14c-2 0-3.5 1.5-3.5 3.5v2H8v3h2.5V21h3v-7H16l.5-3H13.5V9c0-.3.2-.5.5-.5z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Image
              className="footer__logo"
              src="/sirin-logo.png"
              alt="Şirin Nakliyat"
              width={170}
              height={72}
            />
            <p>
              1930&apos;dan bugüne yurtiçi ve uluslararası lojistik. Yük yolda,
              söz yerde.
            </p>
            <div className="footer__social">
              <a href="#" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href="#" aria-label="Facebook">
                <FacebookIcon />
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h4>Hizmetler</h4>
            <a href="#hizmetler">Yurtiçi Taşımacılık</a>
            <a href="#hizmetler">Yurtdışı Taşımacılık</a>
            <a href="#hizmetler">Konteyner</a>
            <a href="#hizmetler">Demiryolu</a>
            <a href="#hizmetler">Şirin Trans</a>
          </div>

          <div className="footer__col">
            <h4>Kurumsal</h4>
            <a href="#kurumsal">Tarihçe</a>
            <a href="#filo">Filo &amp; Belgeler</a>
            <a href="#referanslar">Referanslar</a>
            <a href="#subeler">Şubeler</a>
            <a href="#iletisim">İletişim</a>
          </div>

          <div className="footer__col">
            <h4>Merkez</h4>
            <p>Konya OSB, Konya</p>
            <a href="tel:+903322516222">0332 251 62 22</a>
            <a href="mailto:info@sirinnakliyat.com.tr">
              info@sirinnakliyat.com.tr
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="footer__copy">
            © 2026 Şirin Nakliyecilik San. Tic. Ltd. Şti. · Tüm hakları
            saklıdır.
          </span>
          <span className="footer__legal">
            <a href="#">Gizlilik</a>
            <a href="#">KVKK</a>
          </span>
        </div>
      </div>

      <div className="footer__demo">
        TASARIM DEMOSU · ŞİRİN NAKLİYAT İÇİN HAZIRLANMIŞTIR · İÇERİK TEMSİLÎDİR
      </div>
    </footer>
  );
}
