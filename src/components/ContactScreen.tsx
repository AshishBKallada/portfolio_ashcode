"use client";

import { useEffect, useState } from "react";
import { AsciiPortrait } from "@/components/AsciiPortrait";
import { ScrollNav } from "@/components/ScrollNav";
import { BackHome } from "@/components/BackHome";
import { links, site } from "@/content/site";

const row = "grid grid-cols-[110px_1fr] gap-4 border-b border-fg/12 py-3";
const rowLabel = "text-[11px] font-semibold tracking-[0.06em] uppercase";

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
    <main className="flex min-h-dvh flex-col px-(--gutter) py-(--pad) text-sm">
      <ScrollNav>
        <BackHome />
      </ScrollNav>

      {/* Details left, half-block portrait right. */}
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] gap-[clamp(24px,4vw,64px)] max-md:grid-cols-1">
        <div className="flex flex-1 flex-col justify-center py-[clamp(24px,5vh,64px)]">
          <p className="animate-fade text-muted [animation-delay:100ms]">Contact</p>
          <h1 className="mt-3.5 animate-fade font-head font-black leading-[0.86] tracking-[-0.035em] [font-stretch:112%] text-[clamp(56px,min(9vw,15vh),150px)] [animation-delay:200ms] md:text-[clamp(48px,min(5.6vw,13vh),120px)]">
            Let&rsquo;s build
            <br />
            something.
          </h1>

          <div className="mt-[clamp(28px,5vh,56px)] flex animate-fade flex-wrap items-center gap-x-5 gap-y-3.5 [animation-delay:300ms]">
            {/* Underline draws in from the left on hover. */}
            <a
              href={`mailto:${site.email}`}
              className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-left-bottom bg-no-repeat text-[clamp(22px,2.6vw,40px)] tracking-[-0.02em] transition-[background-size] duration-450 ease-out-soft hover:bg-[length:100%_1px] hover:opacity-100"
            >
              {site.email}
            </a>
            <button
              type="button"
              className="rounded-full border border-fg/22 px-3.5 py-1.5 text-xs transition-colors hover:bg-fg hover:text-bg"
              onClick={copy}
              aria-live="polite"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <dl className="mt-[clamp(28px,5vh,56px)] grid max-w-[560px] animate-fade border-t border-fg/12 [animation-delay:400ms]">
            <div className={row}>
              <dt className={rowLabel}>Based in</dt>
              <dd className="text-muted">
                {site.location}
                {time && <span className="tabular-nums"> · {time} local time</span>}
              </dd>
            </div>
            {rows.map((r) => (
              <div key={r.label} className={row}>
                <dt className={rowLabel}>{r.label}</dt>
                <dd className="text-muted">
                  <a href={r.href} target="_blank" rel="noreferrer" className="hover:text-fg hover:opacity-100">
                    {r.value} <span aria-hidden="true">↗</span>
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="relative my-[clamp(16px,3vh,40px)] min-h-0 animate-[fade_1.2s_ease_350ms_both] max-md:h-[70vh]">
          <AsciiPortrait src={site.avatar} className="absolute inset-0 size-full" />
        </figure>
      </div>
    </main>
  );
}
