import React from "react";

interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders structured Schema.org JSON-LD while escaping `<` characters
 * to prevent accidental closing `</script>` tag breakout.
 */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
