const BASE_URL = "https://theredletterclub.com";

export default function sitemap() {
  const routes = [
    "/",
    "/about",
    "/services/art-prints",
    "/services/mail-club",
    "/services/postcards",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.8,
  }));
}