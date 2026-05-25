import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mycasavazquez.com";

export const metadataPrincipal: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Casa Vázquez · Pinturas, Maquinaria y Ferretería en Martínez de la Torre",
    template: "%s | Casa Vázquez",
  },
  description:
    "Grupo comercial Casa Vázquez en Martínez de la Torre, Veracruz: Pinturas Prisa, Grupo Constructor Heyna y Disensa. Pinturas, renta de maquinaria pesada, ferretería y materiales de construcción.",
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
    "materiales de construcción en Martínez de la Torre",
    "renta de maquinaria Veracruz",
    "ferretería Martínez de la Torre",
    "pinturas Prisa Veracruz",
    "impermeabilizantes Veracruz",
    "maquinaria pesada Martínez de la Torre",
  ],
  authors: [{ name: "Casa Vázquez" }],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: SITE_URL,
    siteName: "Casa Vázquez",
    title: "Casa Vázquez · Pinturas, Maquinaria y Ferretería en Martínez de la Torre",
    description:
      "Tres divisiones especializadas en Martínez de la Torre, Veracruz. Pinturas Prisa, Grupo Constructor Heyna y Disensa.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Casa Vázquez — Pinturas, Maquinaria y Ferretería en Martínez de la Torre, Veracruz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Casa Vázquez · Pinturas, Maquinaria y Ferretería",
    description:
      "Grupo comercial con tres divisiones especializadas en construcción. Martínez de la Torre, Veracruz.",
    images: [`${SITE_URL}/og-image.png`],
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
    "Grupo comercial con tres divisiones especializadas en construcción: Pinturas Prisa, Grupo Constructor Heyna y Disensa. Martínez de la Torre, Veracruz.",
  url: SITE_URL,
  telephone: "+522321480361",
  email: "contacto@mycasavazquez.com",
  image: `${SITE_URL}/og-image.png`,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. 20 de Noviembre",
    addressLocality: "Martínez de la Torre",
    addressRegion: "Veracruz",
    postalCode: "93600",
    addressCountry: "MX",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 20.0674,
    longitude: -97.0589,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "14:00",
    },
  ],
  sameAs: [
    "https://www.facebook.com/mycasavazquez",
    "https://www.instagram.com/mycasavazquez",
  ],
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

export const schemaFAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Cuánto tarda una cotización formal?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Respondemos cotizaciones en un máximo de 24 horas hábiles. Solo necesitamos los datos de tu proyecto: tipo de obra, cantidades estimadas y ubicación de entrega. Para pedidos de materiales estándar la respuesta suele ser el mismo día.",
      },
    },
    {
      "@type": "Question",
      name: "¿La maquinaria incluye operador y mantenimiento?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí. Toda la maquinaria de Grupo Constructor Heyna se renta con operador certificado ante la STPS y el mantenimiento preventivo está incluido en la tarifa. No hay costos ocultos por servicio ni combustible dentro del horario contratado.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué métodos de pago aceptan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Aceptamos transferencia bancaria, depósito en efectivo, tarjeta de débito y crédito, y cheque empresarial (sujeto a verificación). Para clientes recurrentes manejamos líneas de crédito con plazos de 15 a 30 días. Emitimos factura CFDI al momento.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cubren toda la región o solo cierta zona?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nuestra cobertura principal es Martínez de la Torre y municipios aledaños: Tlapacoyan, Misantla, San Rafael, Nautla y Papantla. Para proyectos de mayor volumen podemos coordinar entregas en toda la zona norte de Veracruz. Consulta disponibilidad con tu asesor.",
      },
    },
    {
      "@type": "Question",
      name: "¿Emiten facturación electrónica al momento?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí. Generamos CFDI 4.0 al momento de la compra o dentro de las 24 horas siguientes. Solo necesitamos tu Constancia de Situación Fiscal vigente. También emitimos complementos de pago para operaciones en parcialidades.",
      },
    },
  ],
};
