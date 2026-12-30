import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { newsArticles } from "@/data/news";
import { newsModified } from "@/lib/content";
import { BASE_URL, canonicalUrl } from "@/lib/metadata";
import { breadcrumbSchema, newsArticleSchema } from "@/lib/schema";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return newsArticles.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const item = newsArticles.find((n) => n.id === id);
  if (!item) return {};
  return {
    title: item.title,
    description: item.description,
    alternates: { canonical: canonicalUrl(`/news/${id}`) },
    openGraph: {
      title: item.title,
      description: item.description,
      type: "article",
      url: canonicalUrl(`/news/${id}`),
      siteName: "Laxm",
      publishedTime: item.publishDate,
      modifiedTime: newsModified(item),
      images: [item.image ?? "/laxm_logo.png"],
    },
  };
}

export default async function NewsPage({ params }: Props) {
  const { id } = await params;
  const item = newsArticles.find((n) => n.id === id);
  if (!item) return notFound();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-6 pt-24 pb-16">
      <JsonLd data={newsArticleSchema(item)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          { name: "News", url: `${BASE_URL}/news` },
          { name: item.title, url: `${BASE_URL}/news/${id}` },
        ])}
      />
      <div className="mx-auto max-w-4xl">
        <Link href="/news" className="text-sm text-[var(--gold)]">
          ← All news
        </Link>
        <h1 className="text-3xl md:text-4xl font-bold text-white mt-6 mb-4 leading-tight">
          {item.title}
        </h1>
        <p className="text-lg text-gray-300 mb-6">{item.description}</p>
        <p className="text-sm text-gray-400 pb-8 mb-10 border-b border-slate-700">
          {item.author ?? "Laxm"} •{" "}
          <time dateTime={item.publishDate}>{item.publishDate}</time>
        </p>
        {item.contentHtml ? (
          <div
            className="richtext max-w-none"
            dangerouslySetInnerHTML={{ __html: item.contentHtml }}
          />
        ) : null}
        {item.references?.length ? (
          <div className="mt-10 pt-8 border-t border-slate-700">
            <h2 className="text-sm text-gray-400 mb-4 font-semibold">
              References
            </h2>
            <ul className="space-y-3 text-sm">
              {item.references.map((ref) => (
                <li key={ref.url}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--gold)] underline"
                  >
                    {ref.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
