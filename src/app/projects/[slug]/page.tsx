import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScrollNav } from "@/components/ScrollNav";
import { SwipeNav } from "@/components/SwipeNav";
import { BackHome } from "@/components/BackHome";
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
    // Desktop: one screen, the image takes whatever height is left.
    <main className="min-h-dvh px-(--gutter) pt-(--pad) text-sm md:flex md:h-dvh md:min-h-0 md:flex-col md:overflow-hidden">
      <SwipeNav prevHref={`/projects/${slugOf(prev.title)}`} nextHref={`/projects/${slugOf(next.title)}`} />
      <ScrollNav className="md:relative md:flex-none">
        <Link href="/projects" className="inline-flex items-center gap-2 text-[13px]">
          <span aria-hidden="true">←</span> All projects
        </Link>
        <BackHome arrow={false} />
      </ScrollNav>

      <h1 className="mt-[clamp(32px,5vw,72px)] flex flex-none items-baseline gap-[0.35em] font-head font-black leading-[0.86] tracking-[-0.035em] [font-stretch:112%] text-[clamp(44px,6.5vw,108px)] md:mt-[clamp(12px,2.4vh,32px)] md:text-[clamp(40px,min(5.6vw,9vh),96px)]">
        <span className="font-body text-[0.42em] font-medium tracking-normal text-muted tabular-nums [font-stretch:100%]">
          {p.index}
        </span>
        {p.title}
      </h1>
      <p className="mt-[clamp(18px,2vw,28px)] max-w-[82ch] flex-none text-[clamp(15px,1.15vw,18px)] leading-[1.55] md:mt-[clamp(10px,1.6vh,20px)]">
        {d?.overview ?? p.summary}
      </p>

      <div className="mt-[clamp(28px,3vw,48px)] grid grid-cols-[minmax(0,2.4fr)_minmax(240px,0.8fr)] gap-[clamp(10px,1.2vw,18px)] max-md:grid-cols-1 md:mt-[clamp(14px,2.4vh,32px)] md:min-h-0 md:flex-1">
        <div className="relative aspect-[16/11] overflow-hidden bg-fg/6 md:aspect-auto md:h-full md:min-h-0">
          <Image
            src={p.image}
            alt={p.alt}
            fill
            sizes="(max-width: 760px) 100vw, 66vw"
            priority
            className="object-cover"
          />
        </div>
        <aside className="flex flex-col gap-6 leading-[1.55] md:overflow-auto">
          <p>{p.summary}</p>
          <dl className="grid gap-2.5 text-xs">
            {specs.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[9ch_1fr] gap-3 border-t border-fg/10 pt-2.5">
                <dt className="text-[10.5px] font-bold tracking-[0.06em] text-fg uppercase">{k}</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      {/* Home, previous, counter and next sit together in the middle. */}
      <footer className="mt-[clamp(48px,6vw,96px)] flex flex-none items-center justify-center gap-[clamp(24px,4vw,56px)] border-t border-fg/12 py-3.5 text-xs text-muted md:mt-[clamp(12px,2vh,24px)] [&>a]:inline-flex [&>a]:items-center [&>a]:gap-1.5 [&>a]:text-fg">
        <Link
          href="/"
          className="grid size-8 place-items-center rounded-full border border-fg/22 transition-colors hover:bg-fg hover:text-bg hover:opacity-100"
          aria-label="Home"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 10.5 12 3l9 7.5" />
            <path d="M5 9.5V21h5v-6h4v6h5V9.5" />
          </svg>
        </Link>
        <Link href={`/projects/${slugOf(prev.title)}`} transitionTypes={["project-prev"]}>
          <span aria-hidden="true">←</span> {prev.title}
        </Link>
        <span className="tabular-nums">
          {p.index} / {String(projects.length).padStart(2, "0")}
        </span>
        <Link href={`/projects/${slugOf(next.title)}`} transitionTypes={["project-next"]}>
          {next.title} <span aria-hidden="true">→</span>
        </Link>
      </footer>
    </main>
  );
}
