import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/admin/"],
      },
      {
        userAgent: [
          "GPTBot",             // OpenAI GPT
          "OAI-SearchBot",      // OpenAI Search
          "Google-Extended",    // Google Gemini
          "ChatGPT-User",       // ChatGPT user-requested fetches
          "ClaudeBot",          // Anthropic training
          "Claude-SearchBot",   // Claude search index
          "Claude-User",        // Claude user-requested fetches
          "anthropic-ai",       // Anthropic general crawler
          "PerplexityBot",      // Perplexity AI
          "Perplexity-User",    // Perplexity user-requested fetches
          "CCBot",              // Common Crawl
          "YouBot",             // You.com AI
          "meta-externalagent", // Meta AI
          "Applebot",           // Apple AI
          "Amazonbot",          // Amazon Alexa AI
        ],
        allow: [
          "/",
          "/llms.txt",
          "/llms-full.txt",
          "/sitemap.xml",
          "/sitemap-llm.xml",
          "/feed.xml",
          "/ai/",
          "/api/faqs",
          "/api/faqs/search",
          "/api/content",
          "/api/llms-full",
        ],
        disallow: ["/admin/", "/api/admin/"],
      },
    ],
    sitemap: [
      "https://www.thelaxm.com/sitemap.xml",
      "https://www.thelaxm.com/sitemap-llm.xml",
    ],
    host: "https://www.thelaxm.com",
  };
}
