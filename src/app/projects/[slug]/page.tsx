import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScrollNav } from "@/components/ScrollNav";
import { SwipeNav } from "@/components/SwipeNav";
import { notFound } from "next/navigation";
import { details, slugOf } from "@/content/details";
import { projects, site, siteUrl } from "@/content/site";
import { JsonLd, person } from "@/lib/jsonld";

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
  const { p } = hit;
  const description = details[p.index]?.overview ?? p.summary;
  const url = `/projects/${slugOf(p.title)}`;
  return {
    title: `${p.title}: ${p.category}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title: `${p.title} — ${site.fullName}`,
      description,
      images: [{ url: p.image, width: 1120, height: 700, alt: p.alt }],
    },
  };
}

/** One project: name and specs, the overview, the captioned image on the right three quarters, then previous and next. */
export default async function ProjectPage({ params }: Props) {
  const hit = find((await params).slug);
  if (!hit) notFound();
  const { i, p } = hit;
  const d = details[p.index];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  const specs: [string, string][] = [
    ["Sector", d?.sector ?? "—"],
    ["Role", d?.role ?? "—"],
    ["Platform", p.kinds.filter((k) => k === "Web" || k === "Mobile").join(" / ") || "—"],
    ["Year", String(p.year)],
    ["Stack", d?.stack ?? p.category],
  ];

  return (
    // Desktop: one screen; the picture takes the height left.
    <main className="min-h-dvh px-(--gutter) pt-(--pad) text-[13px] leading-[1.45] md:flex md:h-dvh md:min-h-0 md:flex-col md:overflow-hidden">
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "CreativeWork",
              name: p.title,
              headline: `${p.title}: ${p.category}`,
              description: d?.overview ?? p.summary,
              image: `${siteUrl}${p.image}`,
              url: `${siteUrl}/projects/${slugOf(p.title)}`,
              dateCreated: String(p.year),
              genre: d?.sector,
              keywords: d?.stack,
              creator: { "@id": person["@id"] },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
                { "@type": "ListItem", position: 2, name: "Projects", item: `${siteUrl}/projects` },
                { "@type": "ListItem", position: 3, name: p.title },
              ],
            },
          ],
        }}
      />
      <SwipeNav prevHref={`/projects/${slugOf(prev.title)}`} nextHref={`/projects/${slugOf(next.title)}`} />
      <ScrollNav className="md:relative md:flex-none">
        <Link href="/projects" className="group inline-flex items-center gap-2 hover:opacity-100">
          <span aria-hidden="true" className="transition-transform duration-300 ease-out-soft group-hover:-translate-x-0.5">
            ←
          </span>
          All projects
        </Link>
      </ScrollNav>

      {/* Left half: title and specs. Right half: overview. */}
      <header className="mt-[clamp(24px,4vw,56px)] grid flex-none grid-cols-4 gap-x-[clamp(16px,2vw,32px)] gap-y-6 max-md:grid-cols-1">
        <div className="col-span-2 max-md:contents">
          <h1 className="animate-rise text-[clamp(32px,3.2vw,52px)] leading-none font-medium tracking-[-0.035em]">
            {p.title}
          </h1>
          <dl className="mt-[clamp(24px,3vw,40px)] grid max-w-[720px] animate-rise grid-cols-4 gap-x-[clamp(16px,2vw,32px)] gap-y-3 [animation-delay:160ms] max-md:order-3 max-md:mt-0 max-md:grid-cols-2">
            {specs.map(([k, v]) => (
              <div key={k} className={k === "Stack" ? "col-span-4 max-md:col-span-2" : ""}>
                <dt className="text-fg/62">{k}</dt>
                <dd className="mt-0.5">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="col-span-2 max-w-[40ch] animate-rise text-[clamp(18px,1.6vw,26px)] leading-[1.28] tracking-[-0.015em] [animation-delay:80ms] max-md:order-2 max-md:col-span-1">
          {d?.overview ?? p.summary}
        </p>
      </header>

      {/* Caption row and picture on the right three quarters. On desktop the box is a size
          container: the picture is as wide as it can be while its height still fits the
          screen, so nothing is cropped and the page never scrolls. */}
      <div className="mt-[clamp(40px,6vw,88px)] grid grid-cols-4 gap-x-[clamp(16px,2vw,32px)] max-md:grid-cols-1 md:mt-[clamp(20px,4vh,56px)] md:min-h-0 md:flex-1">
        <div className="col-span-3 col-start-2 max-md:col-span-1 max-md:col-start-1 md:flex md:min-h-0 md:justify-end md:[container-type:size]">
          <figure className="md:w-[min(100cqw,calc((100cqh-28px)*1.6))]">
            <figcaption className="grid h-7 grid-cols-[auto_1fr_auto] items-start gap-x-4">
              <span className="tabular-nums">({p.index})</span>
              <span className="font-semibold">{p.title}</span>
              <span className="text-fg/62">
                <span className="max-md:hidden">{p.category} · </span>
                <span className="tabular-nums">{p.year}</span>
              </span>
            </figcaption>
            <div className="relative aspect-[16/10] animate-[fade_1s_ease_200ms_both] overflow-hidden bg-fg/6">
              <Image src={p.image} alt={p.alt} fill sizes="(max-width: 760px) 100vw, 75vw" priority className="object-cover" />
            </div>
          </figure>
        </div>
      </div>

      {/* Previous at the left edge, home and counter in the middle, next at the right edge. */}
      <footer className="grid flex-none grid-cols-[1fr_auto_1fr] items-center gap-4 py-[clamp(12px,2.2vh,24px)]">
        <Link
          href={`/projects/${slugOf(prev.title)}`}
          transitionTypes={["project-prev"]}
          className="group inline-flex min-h-11 items-center gap-2 justify-self-start hover:opacity-100"
        >
          <span aria-hidden="true" className="transition-transform duration-300 ease-out-soft group-hover:-translate-x-1">
            ←
          </span>
          <span>
            <span className="text-fg/62 max-sm:sr-only">Previous </span>
            {prev.title}
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            aria-label="Home"
            className="grid size-11 place-items-center rounded-full bg-fg/6 transition-colors hover:bg-fg hover:text-bg hover:opacity-100"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5 9.5V21h5v-6h4v6h5V9.5" />
            </svg>
          </Link>
          <span className="tabular-nums text-fg/62">
            {i + 1} of {projects.length}
          </span>
        </div>
        <Link
          href={`/projects/${slugOf(next.title)}`}
          transitionTypes={["project-next"]}
          className="group inline-flex min-h-11 items-center gap-2 justify-self-end text-right hover:opacity-100"
        >
          <span>
            <span className="text-fg/62 max-sm:sr-only">Next </span>
            {next.title}
          </span>
          <span aria-hidden="true" className="transition-transform duration-300 ease-out-soft group-hover:translate-x-1">
            →
          </span>
        </Link>
      </footer>
    </main>
  );
}
