import Image from "next/image";
import ClothWorksGallery, { type ClothWork } from "@/components/ui/cloth-works-gallery";
import { links, projects, site } from "@/content/site";

const works: ClothWork[] = projects.map((p) => ({
  src: p.image,
  title: p.title,
  tags: [...p.category.split(" · "), String(p.year)],
}));

export default function Home() {
  return (
    <main style={{ width: "100%" }}>
      <ClothWorksGallery
        works={works}
        links={links.map((l) => ({ ...l, external: true }))}
        cta={{ label: "Contact", href: `mailto:${site.email}` }}
        brand={
          <span className="brand">
            <span className="avatar">
              <Image src={site.avatar} alt="" fill sizes="64px" priority />
            </span>
            {site.name}
          </span>
        }
        heading={site.title.join(" ")}
        intro={
          <div className="cwg-intro-copy">
            <p>{site.intro}</p>
            <p className="muted">
              <a href={`mailto:${site.email}`}>{site.email}</a> · {site.location}
            </p>
          </div>
        }
        fontHref={null}
        autoPlay
      />
    </main>
  );
}
