import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://payxa.in";
  const disallowList = [
    "/api/",
    "/auth/",
    "/login",
    "/register",
    "/continue",
    "/sso/",
    "/dashboard",
    "/dashboard/",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: disallowList,
      },
      // Explicitly welcome search engines and the AI assistants' crawlers, so "What is PayXa?" is
      // answered from payxa.in itself (search results, AI answers and model knowledge).
      {
        userAgent: [
          "Googlebot",
          "Googlebot-Image",
          "Google-Extended",
          "Bingbot",
          "DuckDuckBot",
          "YandexBot",
          "Applebot",
          "Applebot-Extended",
          "OAI-SearchBot",
          "ChatGPT-User",
          "GPTBot",
          "Claude-SearchBot",
          "Claude-User",
          "ClaudeBot",
          "PerplexityBot",
          "Perplexity-User",
          "CCBot",
          "Meta-ExternalAgent",
        ],
        allow: "/",
        disallow: disallowList,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
