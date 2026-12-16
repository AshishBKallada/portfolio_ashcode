import { skills } from "@/content/skills";

/** Icon-only grid of every resume skill; the name shows on hover. */
export function SkillGrid({ className = "" }: { className?: string }) {
  return (
    <ul className={`skill-grid ${className}`} aria-label="Skills">
      {skills.map((k) => (
        <li key={k.name} data-label={k.name} tabIndex={0} aria-label={k.name}>
          {k.icon ? (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={k.icon.path} />
            </svg>
          ) : (
            <span aria-hidden="true">{k.mono}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
