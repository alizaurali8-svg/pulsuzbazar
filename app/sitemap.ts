import type { MetadataRoute } from "next";

const SITE_URL = "https://watcham-az.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-28"),
      changeFrequency: "daily",
      priority: 1,
    },
  ];
}
