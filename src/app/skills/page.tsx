import type { Metadata } from "next";
import { SkillsScreen } from "@/components/SkillsScreen";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Skills & tools — ${site.name}`,
  description: `Languages, frameworks and tools ${site.fullName} works with.`,
};

export default function SkillsPage() {
  return <SkillsScreen />;
}
