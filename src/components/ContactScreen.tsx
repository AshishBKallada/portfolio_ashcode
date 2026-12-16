"use client";

import Link from "next/link";
import { AcLogo } from "@/components/ui/AcLogo";
import { useEffect, useState } from "react";
import { AsciiPortrait } from "@/components/AsciiPortrait";
import { ScrollNav } from "@/components/ScrollNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { links, site } from "@/content/site";

/** Local time in Kochi, updated every 30 s. */
function useKochiTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/** Contact screen: big heading, the email with a copy button, and a short list of where else to find me. */
export function ContactScreen() {
  const time = useKochiTime();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const rows = [
    ...links.map((l) => ({
      label: l.label,
      value: l.href.replace(/^https?:\/\/(www\.)?/, ""),
      href: l.href,
    })),
    { label: "Resume", value: "Download PDF", href: site.resumeUrl },
  ];

  return (
    <main className="ct">
      <ScrollNav>
        <span className="pg-brand">
          <Link href="/" className="pg-back">
            <span aria-hidden="true">←</span>{" "}
            <AcLogo className="brand-logo" title={site.name} />
          </Link>
          <ThemeToggle />
        </span>
      </ScrollNav>

      <div className="ct-grid">
        <div className="ct-body">
          <p className="ct-kicker">Contact</p>
          <h1 className="ct-title">
            Let&rsquo;s build
            <br />
            something.
          </h1>

          <div className="ct-mail">
            <a href={`mailto:${site.email}`} className="ct-email">
              {site.email}
            </a>
            <button
              type="button"
              className="ct-copy"
              onClick={copy}
              aria-live="polite"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <dl className="ct-list">
            <div>
              <dt>Based in</dt>
              <dd>
                {site.location}
                {time && <span className="ct-time"> · {time} local time</span>}
              </dd>
            </div>
            {rows.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>
                  <a href={r.href} target="_blank" rel="noreferrer">
                    {r.value} <span aria-hidden="true">↗</span>
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="ct-art">
          <AsciiPortrait src={site.avatar} className="ct-canvas" />
        </figure>
      </div>
    </main>
  );
}
