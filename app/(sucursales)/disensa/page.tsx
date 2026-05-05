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
        <ContactoSucursal empresa={disensa} />
      </main>
      <FooterSucursal empresa={disensa} />
      <WhatsAppFlotanteSucursal empresa={disensa} />
    </div>
  );
}
