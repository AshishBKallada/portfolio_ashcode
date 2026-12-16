import type { Metadata } from "next";
import { AcLogo } from "@/components/ui/AcLogo";
import Image from "next/image";
import Link from "next/link";
import { ScrollNav } from "@/components/ScrollNav";
import { SwipeNav } from "@/components/SwipeNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { notFound } from "next/navigation";
import { details, slugOf } from "@/content/details";
import { projects, site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: slugOf(p.title) }));
}

function find(slug: string) {
  const i = projects.findIndex((p) => slugOf(p.title) === slug);
  return i < 0 ? null : { i, p: projects[i] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const hit = find((await params).slug);
  if (!hit) return {};
  return { title: `${hit.p.title} — ${site.name}`, description: hit.p.summary };
}

/** One project: number and name, overview, the image and a spec list. */
export default async function ProjectPage({ params }: Props) {
  const hit = find((await params).slug);
  if (!hit) notFound();
  const { i, p } = hit;
  const d = details[p.index];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  const specs: [string, string][] = [
    ["Project", p.title],
    ["Sector", d?.sector ?? "—"],
    ["Role", d?.role ?? "—"],
    ["Platform", p.kinds.filter((k) => k === "Web" || k === "Mobile").join(" / ") || "—"],
    ["Stack", d?.stack ?? p.category],
    ["Year", String(p.year)],
  ];

  return (
    <main className="pd">
      <SwipeNav prevHref={`/projects/${slugOf(prev.title)}`} nextHref={`/projects/${slugOf(next.title)}`} />
      <ScrollNav>
        <Link href="/projects" className="pg-back">
          <span aria-hidden="true">←</span> All projects
        </Link>
        <span className="pg-brand">
          <Link href="/" className="pg-back" aria-label={`${site.name} — home`}>
            <AcLogo className="brand-logo" title={site.name} />
          </Link>
          <ThemeToggle />
        </span>
      </ScrollNav>

      <h1 className="pd-title">
        <span className="pd-num">{p.index}</span>
        {p.title}
      </h1>
      <p className="pd-overview">{d?.overview ?? p.summary}</p>

      <div className="pd-body">
        <div className="pd-media">
          <Image src={p.image} alt={p.alt} fill sizes="(max-width: 760px) 100vw, 66vw" priority />
        </div>
        <aside className="pd-side">
          <p>{p.summary}</p>
          <dl className="pd-specs">
            {specs.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <footer className="pd-foot">
        <Link href="/" className="pd-home" aria-label="Home">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 10.5 12 3l9 7.5" />
            <path d="M5 9.5V21h5v-6h4v6h5V9.5" />
          </svg>
        </Link>
        <Link href={`/projects/${slugOf(prev.title)}`} transitionTypes={["project-prev"]}>
          <span aria-hidden="true">←</span> {prev.title}
        </Link>
        <span className="pd-count">
          {p.index} / {String(projects.length).padStart(2, "0")}
        </span>
        <Link href={`/projects/${slugOf(next.title)}`} transitionTypes={["project-next"]}>
          {next.title} <span aria-hidden="true">→</span>
        </Link>
      </footer>
    </main>
  );
}
