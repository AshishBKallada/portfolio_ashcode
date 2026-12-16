import type { Metadata } from "next";
import { ogImage } from "@/lib/jsonld";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { projects, site } from "@/content/site";

const description = `${projects.length} projects by ${site.fullName}: AI products, healthcare apps and government platforms, built with React, Next.js and React Native.`;

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects", images: [ogImage], title: `Projects — ${site.fullName}`, description },
};

export default function ProjectsPage() {
  return <ProjectsGrid />;
}
