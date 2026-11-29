/**
 * Structured data for search engines, rendered as a JSON-LD <script> on the
 * server (Next.js guide: app/guides/json-ld). "<" is escaped so the data can
 * never close the script tag.
 */
export function JsonLd({ data }: { data: unknown }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
