import type { Metadata } from "next";
import { ogImage } from "@/lib/jsonld";
import { ContactScreen } from "@/components/ContactScreen";
import { site } from "@/content/site";

const description = `Get in touch with ${site.fullName}, full stack developer in ${site.location}: ${site.email}.`;

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", images: [ogImage], title: `Contact — ${site.fullName}`, description },
};

export default function ContactPage() {
  return <ContactScreen />;
}
