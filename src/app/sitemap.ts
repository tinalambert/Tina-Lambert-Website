import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "/", changeFrequency: "monthly", priority: 1 },
    { url: "/about", changeFrequency: "monthly", priority: 0.8 },
    { url: "/journey", changeFrequency: "monthly", priority: 0.8 },
    { url: "/portfolio", changeFrequency: "monthly", priority: 0.7 },
    { url: "/twin", changeFrequency: "monthly", priority: 0.8 },
  ];
}
