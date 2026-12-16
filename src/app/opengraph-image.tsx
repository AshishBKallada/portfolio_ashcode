import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/** The link preview for social apps and chat: name, title and place on the site's white ground. */
export const alt = `${site.fullName}, ${site.title.join(" ").toLowerCase()} in ${site.location}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#fcfcfc",
          color: "#0b0f24",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#6a6d79" }}>
          <span>{site.name}</span>
          <span>{site.location}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>{site.fullName}</div>
          <div style={{ marginTop: 28, fontSize: 40, color: "#16206b" }}>
            Self-taught full stack developer · Frontend · AI
          </div>
        </div>
      </div>
    ),
    size,
  );
}
