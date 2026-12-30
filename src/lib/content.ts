import { posts, type Post } from "@/data/posts";
import { newsArticles, type NewsArticle } from "@/data/news";

/** Indexable HTML pages. The single source for sitemaps and AI endpoints. */
export const PRIORITY_PATHS = [
  "/",
  "/services",
  "/products",
  "/about",
  "/contact",
  "/faqs",
  "/blog",
  "/news",
];

export const SECONDARY_PATHS = [
  "/ai-assistant",
  "/privacy-policy",
  "/cookie-policy",
  "/terms-of-service",
  "/terms-and-conditions",
  "/refund-policy",
];

export const postModified = (post: Post) => post.updated ?? post.date;
export const newsModified = (item: NewsArticle) =>
  item.updated ?? item.publishDate;

export const postsByDate = [...posts].sort((a, b) =>
  b.date.localeCompare(a.date),
);
export const newsByDate = [...newsArticles].sort((a, b) =>
  b.publishDate.localeCompare(a.publishDate),
);

const latest = (dates: string[]) => dates.sort().at(-1) ?? "";
export const latestPostDate = latest(posts.map(postModified));
export const latestNewsDate = latest(newsArticles.map(newsModified));
export const latestContentDate = latest([latestPostDate, latestNewsDate]);

/** Same category first, then shared tags, then most recent. */
export function relatedPosts(post: Post, limit = 3): Post[] {
  const tags = new Set(post.tags?.map((t) => t.toLowerCase()));
  const score = (p: Post) =>
    (p.category === post.category ? 3 : 0) +
    (p.tags?.filter((t) => tags.has(t.toLowerCase())).length ?? 0);
  return postsByDate
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}
