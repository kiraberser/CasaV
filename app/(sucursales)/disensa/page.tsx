import type { Metadata } from "next";
import { disensa } from "@/empresas";
import { metadataDeSucursal, schemaOrganizationDivision } from "@/marketing/seoSucursal";
import { NavbarSucursal } from "@/ui/sucursales/NavbarSucursal";
import { FooterSucursal } from "@/ui/sucursales/FooterSucursal";
import { ContactoSucursal } from "@/ui/sucursales/ContactoSucursal";
import { WhatsAppFlotanteSucursal } from "@/ui/sucursales/WhatsAppFlotanteSucursal";
import { HeroDisensa } from "@/empresas/disensa/ui/HeroDisensa";
import { ServiciosDisensa } from "@/empresas/disensa/ui/ServiciosDisensa";
import { SobreDisensa } from "@/empresas/disensa/ui/SobreDisensa";
import { GaleriaDisensa } from "@/empresas/disensa/ui/GaleriaDisensa";
import { UbicacionDisensa } from "@/empresas/disensa/ui/UbicacionDisensa";
import { RedesSocialesSucursal } from "@/ui/sucursales/RedesSocialesSucursal";
import type { PostRed } from "@/ui/sucursales/RedesSocialesSucursal";

const postsDisensa: PostRed[] = [
  // Reemplaza estas URLs con posts reales de Disensa
  { url: "https://www.instagram.com/p/EXAMPLE_1/", tipo: "instagram" },
  { url: "https://www.instagram.com/p/EXAMPLE_2/", tipo: "instagram" },
  { url: "https://www.instagram.com/p/EXAMPLE_3/", tipo: "instagram" },
];

export const metadata: Metadata = metadataDeSucursal(disensa);

export default function PaginaDisensa() {
  return (
    <div className="bg-disensa-red">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaOrganizationDivision(disensa)),
        }}
      />
      <NavbarSucursal empresa={disensa} />
      <main>
        <HeroDisensa />
        <ServiciosDisensa />
        <SobreDisensa />
        <GaleriaDisensa />
        <ContactoSucursal empresa={disensa} />
        <RedesSocialesSucursal
          empresa={disensa}
          posts={postsDisensa}
          titulo="Síguenos en redes"
          subtitulo="Materiales, entregas y novedades de Disensa."
        />
        <UbicacionDisensa />
      </main>
      <FooterSucursal empresa={disensa} />
      <WhatsAppFlotanteSucursal empresa={disensa} />
    </div>
  );
}
