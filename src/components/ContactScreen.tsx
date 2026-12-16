"use client";

import { useEffect, useState } from "react";
import { ScrollNav } from "@/components/ScrollNav";
import { BackHome } from "@/components/BackHome";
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

/** Secondary small text: the ink at reduced strength, still above 4.5:1 on the ground. */
const soft = "text-fg/62";

/** Small grid column: a soft label over its content, both at the small text size. */
function Col({ label, children, delay }: { label: string; children: React.ReactNode; delay: number }) {
  return (
    <div className="animate-rise" style={{ animationDelay: `${delay}ms` }}>
      <p className={soft}>{label}</p>
      <div className="mt-2 space-y-1">{children}</div>
    </div>
  );
}

/** A small text link whose underline appears and whose arrow slides on hover. */
function SmallLink({ href, children, external = true }: { href: string; children: React.ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group inline-flex min-h-6 items-center gap-1.5 hover:opacity-100"
    >
      <span className="underline decoration-transparent underline-offset-[3px] transition-[text-decoration-color] duration-300 group-hover:decoration-current">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      >
        ↗
      </span>
    </a>
  );
}


/**
 * Contact screen, set like a white editorial poster: one huge line (the email,
 * which is the action and the title) and everything else in small text on a
 * three-column grid.
 */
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

  const [user, domain] = site.email.split("@");

  return (
    <main className="flex min-h-dvh flex-col px-(--gutter) py-(--pad) text-[13px] leading-[1.45]">
      <ScrollNav>
        <BackHome />
      </ScrollNav>

      {/* Small text on three columns. */}
      <section className="mt-[clamp(28px,6vh,72px)] grid grid-cols-3 gap-x-[clamp(16px,2vw,32px)] gap-y-7 max-md:grid-cols-2">

        <Col label="Write" delay={0}>
          <p>
            <SmallLink href={`mailto:${site.email}`} external={false}>
              {site.email}
            </SmallLink>
          </p>
          <p className="pt-2">
            <button
              type="button"
              onClick={copy}
              aria-live="polite"
              className="inline-flex h-11 items-center rounded-full bg-fg px-5 text-bg transition-[translate,background-color] duration-200 hover:-translate-y-px hover:bg-tint active:translate-y-0"
            >
              {copied ? "Copied" : "Copy address"}
            </button>
          </p>
        </Col>

        <Col label="Elsewhere" delay={80}>
          {links.map((l) => (
            <p key={l.label}>
              <SmallLink href={l.href}>{l.label}</SmallLink>
            </p>
          ))}
          <p>
            <SmallLink href={site.resumeUrl}>Resume (PDF)</SmallLink>
          </p>
        </Col>

        <Col label="Based in" delay={160}>
          <p>{site.location}</p>
          <p className={`tabular-nums ${soft}`}>{time ? `${time} local time, IST` : "IST, UTC+5:30"}</p>
          <p className={soft}>Open to new roles.</p>
        </Col>
      </section>

      {/* The one huge line, and the page title: the address itself. */}
      <h1 className="order-last mt-auto pt-[clamp(40px,7vh,80px)] pb-[0.1em] animate-rise font-head font-black leading-[0.9] tracking-[-0.045em] whitespace-nowrap [animation-delay:400ms] text-[min(7.2vw,14vh)] md:text-[min(7.37vw,14vh)]">
        <a href={`mailto:${site.email}`} aria-label={`Email ${site.email}`} className="group hover:opacity-100">
          <span className="transition-colors duration-300 group-hover:text-tint">{user}</span>
          <span className={`${soft} transition-colors duration-300 group-hover:text-fg`}>@{domain}</span>
        </a>
      </h1>

    </main>
  );
}
