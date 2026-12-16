import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Archivo, Inter_Tight } from "next/font/google";
import { site, siteUrl } from "@/content/site";
import { Loader } from "@/components/Loader";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const sans = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
  display: "swap",
});

/** Variable width axis gives the wide, heavy headline. */
const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});

/**
 * Site-wide defaults. Each page sets its own title, description and canonical
 * URL; the title template adds the name, and app/opengraph-image.tsx gives
 * every page a link preview unless it brings its own image.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.fullName} — Full stack developer in Kochi`,
    template: `%s — ${site.fullName}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.fullName, url: siteUrl }],
  creator: site.fullName,
  openGraph: { type: "website", siteName: `${site.fullName} (${site.name})`, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d16" },
  ],
};

/** Sets the saved theme before paint, so there is no flash. */
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Loader />
        <SmoothScroll />
        {/* Page change: the old page is pushed up and out, the new one rises in under it.
            Between projects (arrows, swipe, keys) the push runs sideways instead.
            No enter animation: on first load it would draw the page above the Loader. */}
        <ViewTransition
          enter="none"
          default={{ "project-next": "push-left", "project-prev": "push-right", default: "page-push" }}
        >
          {children}
        </ViewTransition>
      </body>
    </html>
  );
}
