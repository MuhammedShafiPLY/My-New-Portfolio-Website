import type { JsonLdValue } from "@/lib/seo";

interface JsonLdProps {
  data: JsonLdValue;
  id?: string;
}

/**
 * Renders safely serialized JSON-LD structured data for App Router pages.
 * Escapes `<` characters to prevent premature `</script>` termination.
 */
export function JsonLd({ data, id }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
