import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://richardalvarez.info" },
    { url: "https://richardalvarez.info/how-i-work-with-ai" },
    { url: "https://richardalvarez.info/for-hvac-companies" },
  ];
}
