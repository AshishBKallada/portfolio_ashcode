import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AcLogo } from "@/components/ui/AcLogo";
import { site } from "@/content/site";

/** Top-bar group on the inner pages: ← AC logo (home), then the theme switch. */
export function BackHome({ arrow = true }: { arrow?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-[13px]"
        aria-label={arrow ? undefined : `${site.name} — home`}
      >
        {arrow && <span aria-hidden="true">←</span>}
        <AcLogo className="block h-[15px] w-auto" title={site.name} />
      </Link>
      <ThemeToggle />
    </span>
  );
}
