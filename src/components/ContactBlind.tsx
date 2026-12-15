import { AnnouncementPullCord } from "@/components/ui/roller-blind-announcement-bar";
import { links, site } from "@/content/site";

/** Contact on a pull-down blind, hanging from the top centre over the page. */
export function ContactBlind() {
  const linkedin = links.find((l) => l.label === "LinkedIn");
  return (
    <div className="fixed inset-x-0 top-0 z-[100]">
      <AnnouncementPullCord
        cordClassName="left-1/2 -translate-x-1/2"
        message="Got a project in mind? Let's build it together."
        action={{ label: "Email me", href: `mailto:${site.email}` }}
        secondary={linkedin ? { label: "or message on LinkedIn ↗", href: linkedin.href } : undefined}
        pullLabel="Pull to show contact details"
        closeLabel="Pull to roll contact details up"
      />
    </div>
  );
}
