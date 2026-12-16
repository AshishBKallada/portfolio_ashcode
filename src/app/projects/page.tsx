import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Projects — ${site.name}`,
  description: site.intro,
};

export default function ProjectsPage() {
  return <ProjectsGrid />;
}
