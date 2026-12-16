import type { SVGProps } from "react";

/** AC monogram — exported from the Figma component "Logo / AC Monogram". */
export function AcLogo({
  title = "Ash Code",
  ...props
}: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg
      viewBox="0 0 396 200"
      fill="currentColor"
      role="img"
      aria-label={title}
      {...props}
    >
      <path d="M56 200H0L17.0146 154.626L79.1816 136.943L56 200Z" />
      <path d="M224 138C224 144.667 227.333 148 234 148H340V200H216C214.622 200 213.276 199.967 211.963 199.902L212 200H156L127.739 123.131L224 95.751V138Z" />
      <path d="M396 200H354V158H396V200Z" />
      <path d="M172 93.333V44C172 14.6667 186.667 0 216 0H340V48.7549L328.594 52H234C227.333 52 224 55.3333 224 62V81.751L123.079 110.457L106 64L84.9297 121.309L22.8916 138.955L75 0H137L172 93.333Z" />
    </svg>
  );
}
