import type { MetadataRoute } from "next";

/* Open to search engines and AI assistants alike: being cited by ChatGPT,
   Claude, Perplexity and Google's AI answers is part of the plan. */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: "/api/" },
    ],
    sitemap: "https://kodo.build/sitemap.xml",
    host: "https://kodo.build",
  };
}
