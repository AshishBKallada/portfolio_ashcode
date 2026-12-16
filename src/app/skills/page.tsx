import type { Metadata } from "next";
import { ogImage } from "@/lib/jsonld";
import { SkillsScreen } from "@/components/SkillsScreen";
import { site } from "@/content/site";

const description = `Languages, frameworks and tools ${site.fullName} works with: React, Next.js, React Native, TypeScript, Node.js, MongoDB, PostgreSQL, AWS and AI tooling.`;

export const metadata: Metadata = {
  title: "Skills & tools",
  description,
  alternates: { canonical: "/skills" },
  openGraph: { url: "/skills", images: [ogImage], title: `Skills & tools — ${site.fullName}`, description },
};

export default function SkillsPage() {
  return <SkillsScreen />;
}
