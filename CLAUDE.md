# Laxm website

Marketing site and blog for Laxm OPC Private Limited: Next.js 16 App Router, React 19, Tailwind 4, TypeScript. Production is https://www.thelaxm.com. There is no database; content lives in TypeScript files.

## Read less

- Start with `docs/CONTENT_INDEX.md` (generated) for what posts and news exist. Do not read `src/data/posts.ts` or `src/data/news.ts` whole: they are over 150 KB together. Grep for the slug, then read that range.
- Do not read lockfiles, `.next/`, `public/llms-full*.txt` or `tsconfig.tsbuildinfo`.
- Filter long command output with `tail` or `grep`.

## Where things are

| Need | File |
| --- | --- |
| Posts, news, FAQs | `src/data/{posts,news,faqs}.ts` |
| Page lists, sort order, related posts | `src/lib/content.ts` |
| JSON-LD builders | `src/lib/schema.ts`, rendered with `src/components/JsonLd.tsx` |
| Article pages | `src/app/blog/[slug]/page.tsx`, `src/app/news/[id]/page.tsx` |
| Crawler files | `src/app/{robots,sitemap}.ts`, `sitemap-llm.xml/`, `feed.xml/`, `ai/`, `.well-known/ai.txt/` |
| Article styles | `.richtext` in `src/app/globals.css` |
| Admin editor (rewrites `posts.ts`) | `src/app/admin`, `src/lib/postsFile.ts` |

## Commands

- `npm run content`: validate content, then regenerate the index, `llms.txt` and `llms-full.txt`. Also runs before every build.
- `npm run content:links`: the same, plus a check of every outbound link. 403 often means the site blocks bots; confirm in a browser.
- `scripts/content.mjs` relies on Node 22.18+ to run TypeScript directly. Do not import the `typescript` package in scripts: version 7 has no JavaScript compiler API.
- `npm run type-check` and `npm run lint` are cached and independent, so run them in parallel.
- `npm run crawl:check -- <origin>`: reads a running site as raw HTML and checks status, canonicals, JSON-LD and links. Default origin is `http://localhost:3123` (`npm run build`, then `npx next start -p 3123`).
- `npm run build`: run when routes, metadata or data shape change. Never run it while `next dev` is running; both write to `.next`.

## Rules

- Render JSON-LD with `<JsonLd>`, never `next/script`: many AI crawlers do not run JavaScript.
- A new static page goes in `PRIORITY_PATHS` or `SECONDARY_PATHS` in `src/lib/content.ts`, which feeds the sitemap and link checker.
- The root layout adds `| Laxm` to titles. Do not add it again.
- When you edit a post, set `updated`. Never change `slug` or `date` on a published post.
- If you add a field to `Post`, add it in `src/lib/postsFile.ts` too, or the admin editor will drop it.
- Never invent statistics, clients, partners or results. Link each figure to its source.
- To write a post or news item, use the `new-post` skill.
