import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://workers.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/overview",
    "/rankings",
    "/records",
    "/events",
    "/clan",
    "/join",
    "/about",
    "/member",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/overview" ? "hourly" : "daily",
    priority: route === "" ? 1 : route === "/overview" || route === "/rankings" ? 0.9 : 0.8,
  }));
}
