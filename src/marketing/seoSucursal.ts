import type { Metadata } from "next";
import type { Empresa } from "@/empresas";
import { SITE_URL } from "@/marketing/seo";

const keywordsPorEmpresa: Record<string, string[]> = {
  "pinturas-prisa": [
    "Pinturas Prisa",
    "pinturas Martínez de la Torre",
    "impermeabilizantes Veracruz",
    "acabados profesionales",
    "pinturas para obra",
    "distribuidora de pinturas Veracruz",
  ],
  "grupo-heyna": [
    "Grupo Constructor Heyna",
    "renta de maquinaria Martínez de la Torre",
    "maquinaria pesada Veracruz",
    "excavadoras renta",
    "retroexcavadora Veracruz",
    "renta de equipo de construcción",
  ],
  disensa: [
    "Disensa",
    "ferretería Martínez de la Torre",
    "materiales de construcción Veracruz",
    "cemento Holcim",
    "ferretería profesional",
    "materiales para obra Veracruz",
  ],
};

export function metadataDeSucursal(empresa: Empresa): Metadata {
  const url = `${SITE_URL}/${empresa.id}`;
  const titulo = `${empresa.nombre} · ${empresa.giro} en Martínez de la Torre`;
  const descripcion = empresa.descripcionLarga;

  return {
    title: titulo,
    description: descripcion,
    keywords: keywordsPorEmpresa[empresa.id] ?? [],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "es_MX",
      url,
      siteName: "Casa Vázquez",
      title: titulo,
      description: descripcion,
      images: [
        {
          url: `${SITE_URL}/og-${empresa.id}.png`,
          width: 1200,
          height: 630,
          alt: `${empresa.nombre} — ${empresa.giro} en Martínez de la Torre, Veracruz`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: descripcion,
      images: [`${SITE_URL}/og-${empresa.id}.png`],
    },
  };
}

export function schemaOrganizationDivision(empresa: Empresa) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: empresa.nombre,
      description: empresa.descripcionLarga,
      url: `${SITE_URL}/${empresa.id}`,
      telephone: empresa.telefonoFormatoLink,
      email: empresa.email,
      image: `${SITE_URL}/og-${empresa.id}.png`,
      parentOrganization: {
        "@type": "Organization",
        name: "Casa Vázquez",
        url: SITE_URL,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Martínez de la Torre",
        addressRegion: "Veracruz",
        addressCountry: "MX",
      },
      makesOffer: empresa.servicios.map((servicio) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: servicio,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Casa Vázquez",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: empresa.nombre,
          item: `${SITE_URL}/${empresa.id}`,
        },
      ],
    },
  ];
}
