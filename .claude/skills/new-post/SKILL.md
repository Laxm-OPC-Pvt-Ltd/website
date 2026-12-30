---
name: new-post
description: Write, add or update a blog post or news item on the Laxm website, including research, internal links and index regeneration. Use when asked for a new article, post, announcement or content refresh.
---

# Add or update a post

1. Read `docs/CONTENT_INDEX.md`. If a post already covers the topic, update it instead of adding a near-duplicate.
2. Research with current primary sources. Open each page you cite and confirm that it says what you claim.
3. Add the entry at the top of the array in `src/data/posts.ts` (or `news.ts`). Read only the first entry there for the shape.
4. Run `npm run content`, fix every error, and review the warnings. Then run `npm run type-check`.

## Content rules

- Title: 70 characters or fewer, no ` | Laxm`. Excerpt: 200 or fewer, stating what the reader gets.
- `contentHtml`: an `<article>` of `<section>`s with h2 and h3, never h1. Open with a TL;DR list.
- Give the answer first, and phrase headings as questions where a reader would ask one.
- Link two or more related posts or service pages with relative URLs.
- Every number needs a link to its source, or a clear label that it is an invented example.
- Offer something first-hand: a checklist, worked example or finding from real work. Google's AI guide ranks this above technical tweaks.
- Write for the reader. Do not leave notes to the author, such as "Cite X for Y", in the text.
- Use `author: "Laxm"` unless the named person has approved the text.
- News must record something that happened. Get the facts from the user, and never invent partners, dates or results.

## After deployment

IndexNow accepts new URLs at `POST /api/indexnow` with the `x-indexnow-token` header. This contacts an outside service, so do it only when the user asks.
