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
        <ContactoSucursal empresa={pinturasPrisa} />
      </main>
      <FooterSucursal empresa={pinturasPrisa} />
      <WhatsAppFlotanteSucursal empresa={pinturasPrisa} />
    </div>
  );
}
