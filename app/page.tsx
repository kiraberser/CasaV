import { Navbar } from "@/ui/Navbar";
import { Hero } from "@/ui/Hero";
import { SobreNosotros } from "@/ui/SobreNosotros";
import { Marcas } from "@/ui/Marcas";
import { Divisiones } from "@/ui/Divisiones";
import { Gallery } from "@/ui/Gallery";
import { Proceso } from "@/ui/Proceso";
import { Testimonios } from "@/ui/Testimonios";
import { FAQ } from "@/ui/FAQ";
import { Contacto } from "@/ui/Contacto";
import { Footer } from "@/ui/Footer";
import { WhatsAppFlotante } from "@/ui/WhatsAppFlotante";
import { BannerCookies } from "@/ui/BannerCookies";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SobreNosotros />
        <Marcas />
        <Divisiones />
        <Gallery />
        <Proceso />
        <Testimonios />
        <FAQ />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppFlotante />
      <BannerCookies />
    </>
  );
}
