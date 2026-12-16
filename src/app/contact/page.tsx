import type { Metadata } from "next";
import { ContactScreen } from "@/components/ContactScreen";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Contact — ${site.name}`,
  description: `Get in touch with ${site.fullName}: ${site.email}, ${site.location}.`,
};

export default function ContactPage() {
  return <ContactScreen />;
}
