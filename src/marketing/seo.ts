import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mycasavazquez.com";

export const metadataPrincipal: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Casa Vázquez · Pinturas, Maquinaria y Ferretería",
    template: "%s | Casa Vázquez",
  },
  description:
    "Grupo industrial Casa Vázquez: Pinturas Prisa, Grupo Constructor Heyna y Disensa. Pinturas, renta de maquinaria y ferretería para la construcción.",
  keywords: [
    "Casa Vázquez",
    "Pinturas Prisa",
    "Grupo Constructor Heyna",
    "Disensa",
    "renta de maquinaria",
    "pinturas",
    "ferretería",
    "construcción",
    "impermeabilizantes",
    "Martínez de la Torre",
    "Veracruz",
    "materiales de construcción",
  ],
  authors: [{ name: "Casa Vázquez" }],
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: SITE_URL,
    siteName: "Casa Vázquez",
    title: "Casa Vázquez · Pinturas, Maquinaria y Ferretería",
    description:
      "Tres divisiones especializadas en Martínez de la Torre, Veracruz. Pinturas Prisa, Grupo Constructor Heyna y Disensa.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Casa Vázquez · Pinturas, Maquinaria y Ferretería",
    description:
      "Grupo comercial con tres divisiones especializadas en construcción. Martínez de la Torre, Veracruz.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/**
 * Schema.org LocalBusiness structured data.
 * Mejora SEO local y permite rich snippets en Google.
 */
export const schemaLocalBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Casa Vázquez",
  description:
    "Grupo industrial con tres divisiones: Pinturas Prisa, Grupo Constructor Heyna y Disensa.",
  url: SITE_URL,
  telephone: "+522321480361",
  email: "contacto@mycasavazquez.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Martínez de la Torre",
    addressRegion: "Veracruz",
    addressCountry: "MX",
  },
  sameAs: [],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios Casa Vázquez",
    itemListElement: [
      {
        "@type": "Offer",
        url: `${SITE_URL}/pinturas-prisa`,
        itemOffered: {
          "@type": "Service",
          name: "Pinturas e impermeabilizantes",
          provider: {
            "@type": "Organization",
            name: "Pinturas Prisa",
            url: `${SITE_URL}/pinturas-prisa`,
          },
        },
      },
      {
        "@type": "Offer",
        url: `${SITE_URL}/grupo-heyna`,
        itemOffered: {
          "@type": "Service",
          name: "Renta de maquinaria",
          provider: {
            "@type": "Organization",
            name: "Grupo Constructor Heyna",
            url: `${SITE_URL}/grupo-heyna`,
          },
        },
      },
      {
        "@type": "Offer",
        url: `${SITE_URL}/disensa`,
        itemOffered: {
          "@type": "Service",
          name: "Ferretería y materiales",
          provider: {
            "@type": "Organization",
            name: "Disensa",
            url: `${SITE_URL}/disensa`,
          },
        },
      },
    ],
  },
};
