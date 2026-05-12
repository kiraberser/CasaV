import type { Metadata } from "next";
import { grupoHeyna } from "@/empresas";
import { metadataDeSucursal, schemaOrganizationDivision } from "@/marketing/seoSucursal";
import { NavbarSucursal } from "@/ui/sucursales/NavbarSucursal";
import { FooterSucursal } from "@/ui/sucursales/FooterSucursal";
import { ContactoSucursal } from "@/ui/sucursales/ContactoSucursal";
import { WhatsAppFlotanteSucursal } from "@/ui/sucursales/WhatsAppFlotanteSucursal";
import { HeroHeyna } from "@/empresas/grupo-heyna/ui/HeroHeyna";
import { MaquinariaHeyna } from "@/empresas/grupo-heyna/ui/MaquinariaHeyna";
import { ServiciosHeyna } from "@/empresas/grupo-heyna/ui/ServiciosHeyna";
import { SobreHeyna } from "@/empresas/grupo-heyna/ui/SobreHeyna";

export const metadata: Metadata = metadataDeSucursal(grupoHeyna);

export default function PaginaGrupoHeyna() {
  return (
    <div className="bg-heyna-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaOrganizationDivision(grupoHeyna)),
        }}
      />
      <NavbarSucursal empresa={grupoHeyna} />
      <main>
        <HeroHeyna />
        <MaquinariaHeyna />
        <ServiciosHeyna />
        <SobreHeyna />
        <ContactoSucursal empresa={grupoHeyna} />
      </main>
      <FooterSucursal empresa={grupoHeyna} />
      <WhatsAppFlotanteSucursal empresa={grupoHeyna} />
    </div>
  );
}
