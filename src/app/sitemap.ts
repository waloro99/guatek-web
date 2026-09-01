import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/site";

/**
 * Sitemap principal del sitio.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
