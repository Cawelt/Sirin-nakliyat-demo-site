import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ManifestStrip from "@/components/ManifestStrip";
import Heritage from "@/components/Heritage";
import Services from "@/components/Services";
import Fleet from "@/components/Fleet";
import References from "@/components/References";
import Branches from "@/components/Branches";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ManifestStrip />
        <Heritage />
        <Services />
        <Fleet />
        <References />
        <Branches />
        <Contact />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
