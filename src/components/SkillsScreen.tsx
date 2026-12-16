import { BackHome } from "@/components/BackHome";
import { ScrollNav } from "@/components/ScrollNav";
import { skills, tools, type Skill } from "@/content/skills";

/**
 * Skills & tools: a logo cloud (after Nexus UI "Logo Clouds" on 21st.dev).
 * Centred heading and subline, then two clouds: skills left, tools right. A soft
 * blur wave rolls across the cloud; hovering one icon brings it forward.
 */
export function SkillsScreen() {
  return (
    <main className="flex min-h-dvh flex-col px-(--gutter) py-(--pad) text-sm">
      <ScrollNav>
        <BackHome />
      </ScrollNav>

      <section className="flex flex-1 flex-col items-center justify-center py-[clamp(16px,3vh,48px)] text-center">
        <h1 className="animate-fade font-head text-[clamp(26px,2.4vw,34px)] font-extrabold tracking-[-0.02em] [animation-delay:100ms]">
          Skills &amp; tools
        </h1>
        <p className="mt-2.5 animate-fade text-muted [animation-delay:200ms]">
          What I build with, across web, mobile and AI projects.
        </p>

        <div className="mt-[clamp(28px,4.5vh,52px)] grid w-full max-w-[1320px] grid-cols-2 items-start max-md:grid-cols-1 max-md:gap-9">
          <Cloud title="Skills" items={skills} offset={0} />
          <Cloud title="Tools" items={tools} offset={skills.length} divider />
        </div>
      </section>
    </main>
  );
}

/** One labelled cloud; `offset` keeps the stagger running on across both. */
function Cloud({
  title,
  items,
  offset,
  divider = false,
}: {
  title: string;
  items: Skill[];
  offset: number;
  divider?: boolean;
}) {
  return (
    <section
      className={`px-[clamp(12px,2vw,32px)] ${divider ? "border-fg/10 md:border-l" : ""}`}
      aria-label={title}
    >
      <h2 className="text-[11px] font-semibold tracking-[0.08em] text-muted uppercase">{title}</h2>
      <ul className="mt-[22px] flex list-none flex-wrap justify-center gap-x-[clamp(6px,0.8vw,14px)] gap-y-[18px]">
        {items.map((k, i) => (
          <li
            key={k.name}
            className="group flex w-[78px] animate-sk cursor-default flex-col items-center gap-2"
            // Enter staggered, then the blur wave rolls across in the same order.
            style={{ animationDelay: `${250 + (offset + i) * 18}ms, ${2500 + (offset + i) * 45}ms` }}
          >
            <span
              className="grid size-8 place-items-center text-tint transition-transform duration-300 ease-out-soft group-hover:-translate-y-[3px] group-hover:scale-112 dark:text-tint-soft"
              aria-hidden="true"
            >
              {k.icon ? (
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-7">
                  <path d={k.icon.path} />
                </svg>
              ) : (
                <span className="grid h-7 min-w-8 place-items-center rounded-[7px] border-[1.5px] border-current px-1 text-[10px] font-bold tracking-[0.02em]">
                  {k.mono}
                </span>
              )}
            </span>
            <span className="text-[11px] leading-[1.25] font-medium text-muted transition-colors group-hover:text-fg">
              {k.name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
