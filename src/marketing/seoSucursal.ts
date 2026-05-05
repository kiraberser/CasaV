import type { Metadata } from "next";
import type { Empresa } from "@/empresas";
import { SITE_URL } from "@/marketing/seo";

export function metadataDeSucursal(empresa: Empresa): Metadata {
  const url = `${SITE_URL}/${empresa.id}`;
  const titulo = `${empresa.nombre} · ${empresa.giro}`;
  const descripcion = empresa.descripcionLarga;
  const ogImage = `/og-${empresa.id}.jpg`;

  return {
    title: titulo,
    description: descripcion,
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
          url: ogImage,
          width: 1200,
          height: 630,
          alt: empresa.nombre,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: descripcion,
      images: [ogImage],
    },
  };
}

export function schemaOrganizationDivision(empresa: Empresa) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: empresa.nombre,
    description: empresa.descripcionLarga,
    url: `${SITE_URL}/${empresa.id}`,
    telephone: empresa.telefonoFormatoLink,
    email: empresa.email,
    parentOrganization: {
      "@type": "Organization",
      name: "Casa Vázquez",
      url: SITE_URL,
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "MX",
    },
    makesOffer: empresa.servicios.map((servicio) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: servicio,
      },
    })),
  };
}
