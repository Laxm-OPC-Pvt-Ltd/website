import { latestContentDate, newsByDate, postsByDate } from "@/lib/content";
import { BASE_URL } from "@/lib/metadata";

export const dynamic = "force-static";

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function GET() {
  const items = [
    ...postsByDate.map((p) => ({
      title: p.title,
      summary: p.excerpt,
      date: p.date,
      url: `${BASE_URL}/blog/${p.slug}`,
    })),
    ...newsByDate.map((n) => ({
      title: n.title,
      summary: n.description,
      date: n.publishDate,
      url: `${BASE_URL}/news/${n.id}`,
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Laxm Insights and News</title>
<link>${BASE_URL}/blog</link>
<description>Articles and announcements from Laxm OPC Private Limited</description>
<language>en</language>
<lastBuildDate>${new Date(latestContentDate).toUTCString()}</lastBuildDate>
<atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${items
  .map(
    (i) =>
      `<item><title>${esc(i.title)}</title><link>${i.url}</link><guid>${i.url}</guid><pubDate>${new Date(i.date).toUTCString()}</pubDate><description>${esc(i.summary)}</description></item>`,
  )
  .join("\n")}
</channel></rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
