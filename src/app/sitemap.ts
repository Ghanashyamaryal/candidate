import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://knowyourcandidate.com.np";

  // Static routes
  const routes = [
    "",
    "/blog",
    "/candidates",
    "/compare",
    "/about",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" as const : "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  // Dynamic candidate routes (in real app, fetch from API)
  const candidateIds = ["1", "2", "3", "4", "5", "6"];
  const candidateRoutes = candidateIds.map((id) => ({
    url: `${baseUrl}/candidates/${id}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...routes, ...candidateRoutes];
}
