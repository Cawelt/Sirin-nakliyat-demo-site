"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PhoneIcon, ArrowIcon } from "./icons";

const LINKS = [
  { href: "#kurumsal", label: "Kurumsal" },
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#filo", label: "Filo" },
  { href: "#referanslar", label: "Referanslar" },
  { href: "#subeler", label: "Şubeler" },
  { href: "#iletisim", label: "İletişim" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container header__inner">
        <a href="#top" className="brand" aria-label="Şirin Nakliyat ana sayfa">
          <Image
            className="brand__logo"
            src="/sirin-logo.png"
            alt="Şirin"
            width={150}
            height={64}
            priority
          />
          <span className="brand__divider" aria-hidden />
          <span className="brand__lockup">
            <span className="brand__word">NAKLİYAT</span>
            <span className="brand__tag">EST. 1930 · LOJİSTİK</span>
          </span>
        </a>

        <nav className="nav" aria-label="Ana menü">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav__link">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="header__cta">
          <a href="tel:+903322516222" className="header__phone">
            <PhoneIcon size={16} />
            <span className="header__phone-num">0332 251 62 22</span>
          </a>
          <a href="#iletisim" className="btn btn--accent header__cta-btn">
            Teklif Al <ArrowIcon size={15} className="btn__arrow" />
          </a>
          <button
            className={`burger${open ? " is-open" : ""}`}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-nav${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
      >
        <nav className="mobile-nav__links" aria-label="Mobil menü">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
              <ArrowIcon size={18} />
            </a>
          ))}
        </nav>
        <a
          href="tel:+903322516222"
          className="mobile-nav__phone"
          onClick={() => setOpen(false)}
        >
          <PhoneIcon size={18} /> 0332 251 62 22
        </a>
        <a
          href="#iletisim"
          className="btn btn--accent mobile-nav__cta"
          onClick={() => setOpen(false)}
        >
          Teklif Al <ArrowIcon size={15} />
        </a>
      </div>
    </>
  );
}
