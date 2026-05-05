import type { MetadataRoute } from "next";
import { SITE_URL } from "@/marketing/seo";
import { divisiones } from "@/empresas";

export default function sitemap(): MetadataRoute.Sitemap {
  const fecha = new Date();

  const sucursales: MetadataRoute.Sitemap = divisiones.map((d) => ({
    url: `${SITE_URL}/${d.id}`,
    lastModified: fecha,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: fecha,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...sucursales,
    {
      url: `${SITE_URL}/aviso-de-privacidad`,
      lastModified: fecha,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terminos`,
      lastModified: fecha,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
