import { Showcase } from "@/components/Showcase";
import { links, projects, site } from "@/content/site";

export default function Home() {
  return <Showcase site={site} links={links} projects={projects} />;
}
