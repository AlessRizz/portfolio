import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date("2026-12-12T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
