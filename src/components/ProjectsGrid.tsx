"use client";

import Image from "next/image";
import { AcLogo } from "@/components/ui/AcLogo";
import Link from "next/link";
import { ScrollNav } from "@/components/ScrollNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useMemo, useState } from "react";
import { slugOf } from "@/content/details";
import { kinds, projects, site, type Kind } from "@/content/site";

type Filter = "All" | Kind;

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
    <main className="pg">
      <ScrollNav>
        <span className="pg-brand">
          <Link href="/" className="pg-back">
            <span aria-hidden="true">←</span> <AcLogo className="brand-logo" title={site.name} />
          </Link>
          <ThemeToggle />
        </span>
      </ScrollNav>

      <div className="pg-head">
        <h1 className="pg-title">
          Projects<sup>({projects.length})</sup>
        </h1>
        <div className="pg-lede">
          <p>{site.intro}</p>
        </div>
      </div>

      <nav className="pg-tabs" aria-label="Filter projects">
        {(["All", ...kinds] as Filter[]).map((k) => (
          <button
            key={k}
            className={filter === k ? "is-active" : undefined}
            aria-pressed={filter === k}
            onClick={() => setFilter(k)}
          >
            {k}
            <sup>{counts.get(k)}</sup>
          </button>
        ))}
      </nav>

      <ul className="pg-grid">
        {shown.map((p, i) => (
          <li key={p.index} className="pg-card">
            <Link href={`/projects/${slugOf(p.title)}`} className="pg-link">
              <div className="pg-media">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                  priority={i < 2}
                />
                <span className="pg-num">{p.index}</span>
              </div>
              <h2 className="pg-name">
                {p.title}
                <span className="pg-year">{p.year}</span>
              </h2>
              <p className="pg-sum">{p.summary}</p>
              <ul className="pg-tags">
                {p.kinds.map((k) => (
                  <li key={k}>{k}</li>
                ))}
                <li className="pg-stack">{p.category.split(" · ").pop()}</li>
              </ul>
            </Link>
          </li>
        ))}
      </ul>

      <footer className="pg-foot">
        <span>© {site.year}</span>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </footer>
    </main>
  );
}
