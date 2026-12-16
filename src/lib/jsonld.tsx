import { links, site, siteUrl } from "@/content/site";

/** The person behind the site, shared by every page's structured data. */
export const person = {
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: site.fullName,
  alternateName: site.name,
  jobTitle: site.title.join(" "),
  description: site.description,
  email: `mailto:${site.email}`,
  image: `${siteUrl}${site.avatar}`,
  url: siteUrl,
  address: { "@type": "PostalAddress", addressLocality: "Kochi", addressRegion: "Kerala", addressCountry: "IN" },
  sameAs: links.map((l) => l.href),
  knowsAbout: ["React", "Next.js", "React Native", "TypeScript", "Node.js", "RAG", "LLM applications"],
} as const;

/**
 * Renders schema.org data as JSON-LD. `<` is escaped so no string in the data
 * can close the script tag (as the Next.js JSON-LD guide recommends).
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }}
    />
  );
}

/**
 * The shared link preview (app/opengraph-image.tsx). A page that sets its own
 * openGraph replaces the parent's, so pages without their own picture list it.
 */
export const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.fullName}, ${site.title.join(" ").toLowerCase()}` };
