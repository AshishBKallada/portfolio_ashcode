"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollNav } from "@/components/ScrollNav";
import { BackHome } from "@/components/BackHome";
import { useMemo, useState } from "react";
import { slugOf } from "@/content/details";
import { kinds, projects, site, type Kind } from "@/content/site";

type Filter = "All" | Kind;

/** A small pill: project kind, or (dashed) its main stack. */
const tag = "rounded-full border border-fg/18 px-[9px] py-[3px] text-[9.5px] tracking-[0.06em] uppercase";

/** The full project list: big title, filter tabs, a two-column card grid. */
export function ProjectsGrid() {
  const [filter, setFilter] = useState<Filter>("All");

  const counts = useMemo(() => {
    const c = new Map<Filter, number>([["All", projects.length]]);
    for (const k of kinds)
      c.set(k, projects.filter((p) => p.kinds.includes(k)).length);
    return c;
  }, []);

  const shown =
    filter === "All"
      ? projects
      : projects.filter((p) => p.kinds.includes(filter));

  return (
    <main className="min-h-dvh px-(--gutter) pt-(--pad) pb-16 text-sm">
      <ScrollNav>
        <BackHome />
      </ScrollNav>

      <div className="mt-[clamp(40px,8vw,120px)] grid grid-cols-[1fr_minmax(0,36ch)] items-end gap-6 max-md:grid-cols-1">
        <h1 className="font-head font-black leading-[0.86] tracking-[-0.035em] [font-stretch:112%] text-[clamp(56px,9vw,150px)]">
          Projects
          <sup className="relative top-[0.6em] ml-[0.15em] align-top text-[0.18em] tracking-normal tabular-nums">
            ({projects.length})
          </sup>
        </h1>
        <div className="leading-normal text-muted">
          <p>{site.intro}</p>
        </div>
      </div>

      <nav
        className="mt-[clamp(28px,4vw,56px)] flex flex-wrap gap-[clamp(14px,1.6vw,24px)] border-b border-fg/12 pb-3.5"
        aria-label="Filter projects"
      >
        {(["All", ...kinds] as Filter[]).map((k) => (
          <button
            key={k}
            className={`text-[13px] font-medium transition-colors hover:text-fg hover:opacity-100 ${filter === k ? "text-fg" : "text-muted"}`}
            aria-pressed={filter === k}
            onClick={() => setFilter(k)}
          >
            {k}
            <sup className="ml-[3px] text-[10px] tabular-nums">{counts.get(k)}</sup>
          </button>
        ))}
      </nav>

      <ul className="mt-[clamp(20px,2.4vw,36px)] grid list-none grid-cols-2 gap-x-[clamp(14px,1.6vw,24px)] gap-y-[clamp(28px,3vw,48px)] max-md:grid-cols-1">
        {shown.map((p, i) => (
          <li key={p.index}>
            <Link href={`/projects/${slugOf(p.title)}`} className="group block hover:opacity-100">
              <div className="relative aspect-[16/10] overflow-hidden bg-fg/6">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                  priority={i < 2}
                  className="object-cover transition-[scale] duration-900 ease-out-soft group-hover:scale-104"
                />
                <span className="absolute top-2.5 right-3 text-[11px] text-white tabular-nums mix-blend-difference">
                  {p.index}
                </span>
              </div>
              <h2 className="mt-3.5 flex items-baseline justify-between text-[clamp(16px,1.3vw,19px)] font-semibold">
                {p.title}
                <span className="text-xs font-medium text-muted tabular-nums">{p.year}</span>
              </h2>
              <p className="mt-1 text-muted">{p.summary}</p>
              <ul className="mt-3 flex list-none flex-wrap gap-1.5">
                {p.kinds.map((k) => (
                  <li key={k} className={tag}>
                    {k}
                  </li>
                ))}
                <li className={`${tag} border-dashed text-muted`}>{p.category.split(" · ").pop()}</li>
              </ul>
            </Link>
          </li>
        ))}
      </ul>

      <footer className="mt-[clamp(48px,6vw,96px)] flex justify-between gap-4 border-t border-fg/12 pt-4 pb-(--pad) text-xs text-muted">
        <span>© {site.year}</span>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </footer>
    </main>
  );
}
