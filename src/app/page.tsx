import type { Metadata } from "next";
import { Showcase } from "@/components/Showcase";
import { links, projects, site, siteUrl } from "@/content/site";
import { JsonLd, person } from "@/lib/jsonld";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: `${site.fullName} — Full stack developer in Kochi`, description: site.description },
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: site.fullName, alternateName: site.name, inLanguage: "en" },
            { "@type": "ProfilePage", url: siteUrl, name: `${site.fullName} — portfolio`, mainEntity: person, isPartOf: { "@id": `${siteUrl}/#website` } },
          ],
        }}
      />
      <Showcase site={site} links={links} projects={projects} />
    </>
  );
}
