import Image from "next/image";
import ClothWorksGallery, { type ClothWork } from "@/components/ui/cloth-works-gallery";
import { ContactBlind } from "@/components/ContactBlind";
import { SiteNav } from "@/components/SiteNav";
import { ThemedTubes } from "@/components/ThemedTubes";
import { projects, site } from "@/content/site";

const works: ClothWork[] = projects.map((p) => ({
  src: p.image,
  title: p.title,
  tags: [...p.category.split(" · "), String(p.year)],
}));

export default function Home() {
  return (
    <main style={{ width: "100%" }}>
      <ContactBlind />
      <ThemedTubes />
      <ClothWorksGallery
        works={works}
        links={[]}
        cta={null}
        headerEnd={<SiteNav />}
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
