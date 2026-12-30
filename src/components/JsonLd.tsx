/**
 * Server-rendered JSON-LD. Use this instead of next/script, which injects
 * after hydration and leaves the data out of the raw HTML crawlers read.
 */
export default function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
