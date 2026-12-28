import type { SVGProps } from "react";

/**
 * Hand-drawn icon set for the site. Every glyph is built on a 24-unit grid with
 * a 1.6 stroke so the set reads as one family; nothing here comes from an icon
 * library. Size with `size` (width/height), colour with `currentColor`.
 */
type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
});

/** Opens elsewhere: shaft leaves the frame from the lower-left. */
export const ArrowUpRight = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <path d="M6 18 18 6" />
    <path d="M9 6h9v9" />
  </svg>
);

/** Back to a parent view. */
export const ArrowLeft = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <path d="M19 12H5" />
    <path d="m11 6-6 6 6 6" />
  </svg>
);

/** Location: a map pin with a hollow centre. */
export const Pin = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <path d="M12 21s-6.5-5.4-6.5-10.2A6.5 6.5 0 0 1 12 4a6.5 6.5 0 0 1 6.5 6.8C18.5 15.6 12 21 12 21Z" />
    <circle cx="12" cy="10.8" r="2.2" />
  </svg>
);

/** Résumé: a page with a folded corner and two text lines. */
export const Document = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <path d="M6 3h8l4 4v14H6Z" />
    <path d="M14 3v4h4" />
    <path d="M9 12h6M9 16h4" />
  </svg>
);

/** Mobile menu: two rules, the lower one short. */
export const Menu = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <path d="M4 8h16M4 16h10" />
  </svg>
);

/** Close: a plain cross. */
export const Close = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

/** Mail: envelope with flap. */
export const Mail = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

/** Person: head and shoulders. */
export const User = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </svg>
);

/** Folder: tabbed file folder. */
export const Folder = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <path d="M3 7a1 1 0 0 1 1-1h5l2 2.5h9a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" />
  </svg>
);

/** Briefcase: work history. */
export const Briefcase = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <rect x="3" y="8" width="18" height="11" rx="1.5" />
    <path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8" />
    <path d="M3 13h18" />
  </svg>
);

/** Wrench: skills. */
export const Wrench = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <path d="M15.5 4a5 5 0 0 0-4.6 6.9L4 17.8 6.2 20l6.9-6.9A5 5 0 0 0 20 8.5l-3 3-2.5-.5-.5-2.5 3-3A5 5 0 0 0 15.5 4Z" />
  </svg>
);

/** Lock: dashboard gate. */
export const Lock = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <rect x="5" y="11" width="14" height="9" rx="1.5" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    <path d="M12 15v2" />
  </svg>
);

/** Sign out: door frame with an arrow leaving it. */
export const SignOut = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <path d="M10 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4" />
    <path d="M15 8l4 4-4 4" />
    <path d="M19 12H9" />
  </svg>
);

/** Refresh: two arcs chasing each other. */
export const Refresh = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <path d="M20 12a8 8 0 0 1-13.7 5.6" />
    <path d="M4 12a8 8 0 0 1 13.7-5.6" />
    <path d="M18 3v4h-4M6 21v-4h4" />
  </svg>
);

/** Loading: an open ring, rotated by CSS. */
export const Spinner = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <path d="M12 3a9 9 0 1 0 9 9" />
  </svg>
);

/**
 * Source code mark: a rounded square holding a branch node. Stands in for the
 * GitHub logo without copying it.
 */
export const CodeMark = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
    <circle cx="9" cy="9" r="1.6" />
    <circle cx="15" cy="15" r="1.6" />
    <path d="M9 10.6V13a2 2 0 0 0 2 2h2.4" />
  </svg>
);

/** Professional network mark: a framed "in" drawn from strokes. */
export const NetworkMark = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
    <path d="M8 10.5V16" />
    <circle cx="8" cy="7.8" r="0.9" fill="currentColor" stroke="none" />
    <path d="M11.8 16v-3.2a2 2 0 0 1 4 0V16M11.8 10.5V16" />
  </svg>
);

/** Short-post mark: two crossing strokes. */
export const CrossMark = ({ size = 16, ...props }: IconProps) => (
  <svg {...base(size)} {...props}>
    <path d="M5 5l14 14M19 5 5 19" />
  </svg>
);
