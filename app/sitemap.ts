import type { MetadataRoute } from "next";
import { SITE_URL } from "@/marketing/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const fecha = new Date();

  return [
    {
      url: SITE_URL,
      lastModified: fecha,
      changeFrequency: "weekly",
      priority: 1,
    },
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
