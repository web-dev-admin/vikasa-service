import React from 'react';

interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders XSS-safe JSON-LD structured data as a native <script> tag.
 * Per Next.js 16 documentation, escapes '<' to '\\u003c'.
 */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
