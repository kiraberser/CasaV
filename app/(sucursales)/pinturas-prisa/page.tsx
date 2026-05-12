import type { Metadata } from "next";
import { pinturasPrisa } from "@/empresas";
import { metadataDeSucursal, schemaOrganizationDivision } from "@/marketing/seoSucursal";
import { NavbarSucursal } from "@/ui/sucursales/NavbarSucursal";
import { FooterSucursal } from "@/ui/sucursales/FooterSucursal";
import { ContactoSucursal } from "@/ui/sucursales/ContactoSucursal";
import { WhatsAppFlotanteSucursal } from "@/ui/sucursales/WhatsAppFlotanteSucursal";
import { HeroPrisa } from "@/empresas/pinturas-prisa/ui/HeroPrisa";
import { ServiciosPrisa } from "@/empresas/pinturas-prisa/ui/ServiciosPrisa";
import { SobrePrisa } from "@/empresas/pinturas-prisa/ui/SobrePrisa";
import { GaleriaPrisa } from "@/empresas/pinturas-prisa/ui/GaleriaPrisa";
import { UbicacionPrisa } from "@/empresas/pinturas-prisa/ui/UbicacionPrisa";
import { RedesSocialesSucursal } from "@/ui/sucursales/RedesSocialesSucursal";
import type { PostRed } from "@/ui/sucursales/RedesSocialesSucursal";

const postsPrisa: PostRed[] = [
  // Reemplaza estas URLs con posts reales de Pinturas Prisa
  { url: "https://www.instagram.com/p/EXAMPLE_1/", tipo: "instagram" },
  { url: "https://www.instagram.com/p/EXAMPLE_2/", tipo: "instagram" },
  { url: "https://www.instagram.com/p/EXAMPLE_3/", tipo: "instagram" },
];

export const metadata: Metadata = metadataDeSucursal(pinturasPrisa);

export default function PaginaPinturasPrisa() {
  return (
    <div className="bg-prisa-navy">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaOrganizationDivision(pinturasPrisa)),
        }}
      />
      <NavbarSucursal empresa={pinturasPrisa} />
      <main>
        <HeroPrisa />
        <ServiciosPrisa />
        <SobrePrisa />
        <GaleriaPrisa />
        <ContactoSucursal empresa={pinturasPrisa} />
        <RedesSocialesSucursal
          empresa={pinturasPrisa}
          posts={postsPrisa}
          titulo="Síguenos en redes"
          subtitulo="Proyectos, tips de color y novedades de Pinturas Prisa."
        />
        <UbicacionPrisa />
      </main>
      <FooterSucursal empresa={pinturasPrisa} />
      <WhatsAppFlotanteSucursal empresa={pinturasPrisa} />
    </div>
  );
}
