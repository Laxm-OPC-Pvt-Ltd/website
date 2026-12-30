/**
 * Reads a running site as a simple crawler would: raw HTML, no JavaScript.
 *   node scripts/crawl-check.mjs [origin]   (default http://localhost:3123)
 * Also works against production after a deployment.
 */
const origin = (process.argv[2] ?? "http://localhost:3123").replace(/\/$/, "");
const SITE = "https://www.thelaxm.com";
const local = (url) => url.replace(SITE, origin);
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const problems = [];

async function get(url) {
  const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(20000) });
  return { status: res.status, body: await res.text() };
}
async function pool(list, fn, size = 8) {
  const queue = [...list];
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (queue.length) {
        const next = queue.shift();
        try {
          await fn(next);
        } catch (e) {
          problems.push(`${next}: ${e.message}`);
        }
      }
    }),
  );
}

const pages = locs((await get(`${origin}/sitemap.xml`)).body);
const machine = locs((await get(`${origin}/sitemap-llm.xml`)).body);
if (!pages.length || !machine.length) problems.push("a sitemap is empty");
const listing = [2, 3].map((n) => `${SITE}/blog?page=${n}`);
const links = new Set();

await pool([...pages, ...listing], async (url) => {
  const { status, body } = await get(local(url));
  const bad = (m) => problems.push(`${url}: ${m}`);
  if (status !== 200) return bad(`status ${status}`);
  const canonical = body.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical?.replace(/\/$/, "") !== url.replace(/\/$/, "")) bad(`canonical is ${canonical}`);
  if (/<meta name="robots"[^>]*noindex/.test(body)) bad("noindex");
  const h1 = (body.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) bad(`${h1} h1 elements`);
  const title = body.match(/<title>([^<]*)/)?.[1] ?? "";
  if (!title || /Laxm \| Laxm$/.test(title)) bad(`title "${title}"`);
  if (!/<meta name="description" content="[^"]+/.test(body)) bad("no description");
  const types = [...body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap((m) => JSON.parse(m[1])["@type"]);
  if (/\/blog\/./.test(url) && !types.includes("BlogPosting")) bad("no BlogPosting in raw HTML");
  if (/\/news\/./.test(url) && !types.includes("NewsArticle")) bad("no NewsArticle in raw HTML");
  for (const [, href] of body.matchAll(/<a [^>]*href="(\/[^"#]*|https:\/\/www\.thelaxm\.com[^"#]*)/g))
    links.add((href.startsWith("/") ? SITE + href : href).replace(/&amp;/g, "&"));
});

const rest = [...new Set([...machine, ...links])].filter((u) => !pages.includes(u));
await pool(rest, async (url) => {
  const { status } = await get(local(url));
  if (status !== 200) problems.push(`${url}: status ${status}`);
});

for (const p of problems) console.error(p);
console.log(`${pages.length} sitemap pages, ${rest.length} other URLs, ${problems.length} problems`);
process.exitCode = problems.length ? 1 : 0;
