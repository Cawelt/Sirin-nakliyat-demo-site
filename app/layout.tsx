import type { Metadata } from "next";
import { Schibsted_Grotesk, Hanken_Grotesk, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const display = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const body = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const mono = Spline_Sans_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sirinnakliyat.com"),
  title: {
    default: "Şirin Nakliyat — 1930'dan bugüne yük yolda, söz yerde",
    template: "%s | Şirin Nakliyat",
  },
  description:
    "Yurtiçinden Orta Asya'ya kara, demiryolu ve konteyner taşımacılığı. 90 yılı aşkın tecrübe, 105+ araçlık öz filo, 7 şube. C2 ve R1 belgeli kurumsal lojistik çözümleri.",
  keywords: [
    "nakliyat",
    "lojistik",
    "yurtiçi taşımacılık",
    "yurtdışı taşımacılık",
    "konteyner taşımacılığı",
    "demiryolu taşımacılığı",
    "Konya nakliyat",
    "Şirin Trans",
    "Orta Asya lojistik",
  ],
  openGraph: {
    title: "Şirin Nakliyat — 1930'dan bugüne",
    description:
      "90 yılı aşkın tecrübe, 105+ araçlık öz filo. Yurtiçi, yurtdışı, konteyner ve demiryolu taşımacılığı.",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        {children}
      </body>
    </html>
  );
}
