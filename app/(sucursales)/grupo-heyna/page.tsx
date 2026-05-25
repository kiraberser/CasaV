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
import { EventosSantaCruzHeyna } from "@/empresas/grupo-heyna/ui/EventosSantaCruzHeyna";
import { UbicacionHeyna } from "@/empresas/grupo-heyna/ui/UbicacionHeyna";
import { RedesSocialesSucursal } from "@/ui/sucursales/RedesSocialesSucursal";
import type { PostRed } from "@/ui/sucursales/RedesSocialesSucursal";

const postsHeyna: PostRed[] = [
  // Reemplaza estas URLs con posts reales de Grupo Heyna
  { url: "https://www.instagram.com/p/EXAMPLE_1/", tipo: "instagram" },
  { url: "https://www.instagram.com/p/EXAMPLE_2/", tipo: "instagram" },
  { url: "https://www.instagram.com/p/EXAMPLE_3/", tipo: "instagram" },
];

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
        <EventosSantaCruzHeyna />
        <ContactoSucursal empresa={grupoHeyna} />
        <RedesSocialesSucursal
          empresa={grupoHeyna}
          posts={postsHeyna}
          titulo="Síguenos en redes"
          subtitulo="Obras, maquinaria y novedades de Grupo Heyna."
        />
        <UbicacionHeyna />
      </main>
      <FooterSucursal empresa={grupoHeyna} />
      <WhatsAppFlotanteSucursal empresa={grupoHeyna} />
    </div>
  );
}
