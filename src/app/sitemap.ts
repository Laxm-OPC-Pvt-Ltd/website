import type { MetadataRoute } from "next";
import {
  latestNewsDate,
  latestPostDate,
  newsByDate,
  newsModified,
  postModified,
  postsByDate,
  PRIORITY_PATHS,
  SECONDARY_PATHS,
} from "@/lib/content";
import { canonicalUrl } from "@/lib/metadata";

// HTML pages only; machine-readable files are in sitemap-llm.xml.
// lastModified is set only where we know the real edit date.
const listingDates: Record<string, string> = {
  "/blog": latestPostDate,
  "/news": latestNewsDate,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[...PRIORITY_PATHS, ...SECONDARY_PATHS].map((path) => ({
      url: canonicalUrl(path),
      ...(listingDates[path] ? { lastModified: listingDates[path] } : {}),
    })),
    ...postsByDate.map((post) => ({
      url: canonicalUrl(`/blog/${post.slug}`),
      lastModified: postModified(post),
    })),
    ...newsByDate.map((item) => ({
      url: canonicalUrl(`/news/${item.id}`),
      lastModified: newsModified(item),
    })),
  ];
}
