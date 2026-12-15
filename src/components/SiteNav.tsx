"use client";

import { links, site } from "@/content/site";

/** Top-right nav from the original design: plain links, resume and the theme dot. */
export function SiteNav() {
  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <header className="nav">
      <nav aria-label="Elsewhere">
        {links.map((l, i) => (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
            {l.label}
            {i < links.length - 1 ? "," : ""}
          </a>
        ))}
      </nav>
      <a className="resume-btn" href={site.resumeUrl} target="_blank" rel="noreferrer">
        Resume <span aria-hidden="true">↗</span>
      </a>
      <button className="theme" onClick={toggleTheme} aria-label="Toggle dark mode" />
    </header>
  );
}
