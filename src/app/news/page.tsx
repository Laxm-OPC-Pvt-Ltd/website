import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { newsByDate } from "@/lib/content";
import { BASE_URL, canonicalUrl } from "@/lib/metadata";
import { breadcrumbSchema, newsListingSchema } from "@/lib/schema";

const description =
  "Product launches, company updates and announcements from Laxm OPC Private Limited.";

export const metadata: Metadata = {
  title: "News & Announcements",
  description,
  alternates: { canonical: canonicalUrl("/news") },
  openGraph: {
    title: "Laxm News & Announcements",
    description,
    url: canonicalUrl("/news"),
    siteName: "Laxm",
    type: "website",
    images: ["/laxm_logo.png"],
  },
};

export default function NewsIndex() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-6 pt-24 pb-16">
      <JsonLd data={newsListingSchema(newsByDate)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          { name: "News", url: `${BASE_URL}/news` },
        ])}
      />
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          News &amp; Announcements
        </h1>
        <p className="text-lg text-gray-300 mb-12">{description}</p>
        <ul className="space-y-6">
          {newsByDate.map((item) => (
            <li key={item.id}>
              <Link
                href={`/news/${item.id}`}
                className="group block bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-[var(--gold)] transition-colors"
              >
                <p className="text-xs text-gray-400 mb-2">
                  <time dateTime={item.publishDate}>{item.publishDate}</time>
                  {item.category ? ` • ${item.category}` : null}
                </p>
                <h2 className="text-xl font-bold text-white mb-2 group-hover:text-[var(--gold)]">
                  {item.title}
                </h2>
                <p className="text-sm text-gray-300">{item.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
