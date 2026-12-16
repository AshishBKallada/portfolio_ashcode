import Link from "next/link";
import { ScrollNav } from "@/components/ScrollNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AcLogo } from "@/components/ui/AcLogo";
import { site } from "@/content/site";
import { skills } from "@/content/skills";

/**
 * Skills & tools: a logo cloud (after Nexus UI "Logo Clouds" on 21st.dev).
 * Centred heading and subline, then rows of icons with small names. A soft
 * blur wave rolls across the cloud; hovering one icon brings it forward.
 */
export function SkillsScreen() {
  return (
    <main className="sk">
      <ScrollNav>
        <span className="pg-brand">
          <Link href="/" className="pg-back">
            <span aria-hidden="true">←</span> <AcLogo className="brand-logo" title={site.name} />
          </Link>
          <ThemeToggle />
        </span>
      </ScrollNav>

      <section className="sk-body">
        <h1 className="sk-title">Skills &amp; tools</h1>
        <p className="sk-sub">What I build with, across web, mobile and AI projects.</p>

        <ul className="sk-cloud">
          {skills.map((k, i) => (
            <li key={k.name} style={{ "--i": i } as React.CSSProperties}>
              <span className="sk-icon" aria-hidden="true">
                {k.icon ? (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d={k.icon.path} />
                  </svg>
                ) : (
                  <span className="sk-mono">{k.mono}</span>
                )}
              </span>
              <span className="sk-name">{k.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
