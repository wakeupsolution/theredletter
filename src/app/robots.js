const BASE_URL = "https://theredletterclub.in";

export default function robots() {
  const allowedBots = [
    "*",
    "Googlebot",
    "Google-Extended",
    "GoogleOther",
    "bingbot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "GPTBot",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Perplexity-User",
    "Meta-ExternalAgent",
    "Meta-WebIndexer",
    "Applebot",
  ];

  return {
    rules: allowedBots.map((bot) => ({
      userAgent: bot,
      allow: "/",
    })),

    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}