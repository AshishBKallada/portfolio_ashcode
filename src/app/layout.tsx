import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Archivo, Inter_Tight } from "next/font/google";
import { site } from "@/content/site";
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

export const metadata: Metadata = {
  title: `${site.name} — ${site.title.join(" ")}`,
  description: site.description,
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
            Between projects (arrows, swipe, keys) the push runs sideways instead. */}
        <ViewTransition
          default={{ "project-next": "push-left", "project-prev": "push-right", default: "page-push" }}
        >
          {children}
        </ViewTransition>
      </body>
    </html>
  );
}
