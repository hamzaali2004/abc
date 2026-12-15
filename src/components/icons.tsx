// Bespoke Imperio icon set — 24px grid, 1.25 stroke, square caps, mitred joins.
// One accent dot per icon (filled with the brand colour) keeps the family consistent.
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };
const base = ({ size = 24, className, ...r }: P) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "square" as const,
  strokeLinejoin: "miter" as const,
  className,
  "aria-hidden": true,
  ...r,
});
const Dot = ({ cx, cy, r = 1.6 }: { cx: number; cy: number; r?: number }) => (
  <circle cx={cx} cy={cy} r={r} fill="var(--primary)" stroke="none" />
);

export const ArrowUpRight = (p: P) => (
  <svg {...base(p)}>
    <path d="M7.5 16.5 16.5 7.5M9.5 7.5h7v7" />
  </svg>
);
export const ArrowRight = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h13M13 7l5 5-5 5" />
  </svg>
);
export const ChevronRight = (p: P) => (
  <svg {...base(p)}>
    <path d="m10 7 5 5-5 5" />
  </svg>
);
export const ChevronLeft = (p: P) => (
  <svg {...base(p)}>
    <path d="m14 7-5 5 5 5" />
  </svg>
);
export const ChevronDown = (p: P) => (
  <svg {...base(p)}>
    <path d="m7 10 5 5 5-5" />
  </svg>
);
export const Plus = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 6v12M6 12h12" />
  </svg>
);
export const Check = (p: P) => (
  <svg {...base(p)}>
    <path d="m6 12.5 4 4 8-9" />
  </svg>
);
export const Star = (p: P) => (
  <svg {...base(p)} fill="currentColor" stroke="none">
    <path d="m12 4 2.2 5.3 5.8.5-4.4 3.8 1.3 5.6L12 16.3l-4.9 2.9 1.3-5.6L4 9.8l5.8-.5Z" />
  </svg>
);

export const Bot = (p: P) => (
  <svg {...base(p)}>
    <rect x="4.5" y="8" width="15" height="11" rx="3" />
    <path d="M12 8V4.5M9 13v1.5M15 13v1.5M2.5 12.5v2M21.5 12.5v2" />
    <Dot cx={12} cy={4} />
  </svg>
);
export const Workflow = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="4" width="6" height="6" rx="1.5" />
    <rect x="14.5" y="14" width="6" height="6" rx="1.5" />
    <path d="M9.5 7h4a3 3 0 0 1 3 3v4" />
    <Dot cx={6.5} cy={17} />
    <path d="M6.5 10v5" />
  </svg>
);
export const Code2 = (p: P) => (
  <svg {...base(p)}>
    <path d="m8 7.5-4.5 4.5L8 16.5M16 7.5l4.5 4.5-4.5 4.5M13.5 5.5l-3 13" />
  </svg>
);
export const Plug = (p: P) => (
  <svg {...base(p)}>
    <path d="M9 3.5V8M15 3.5V8M6.5 8h11v3a5.5 5.5 0 0 1-11 0V8ZM12 16.5v4" />
    <Dot cx={12} cy={11.5} r={1.3} />
  </svg>
);
export const LineChart = (p: P) => (
  <svg {...base(p)}>
    <path d="M3.5 4v16.5H20.5" />
    <path d="m7 15 4-4.5 3 2.5 5-6" />
    <Dot cx={19} cy={7} />
  </svg>
);
export const Headphones = (p: P) => (
  <svg {...base(p)}>
    <path d="M4.5 15v-3a7.5 7.5 0 0 1 15 0v3" />
    <rect x="3.5" y="14" width="4" height="6" rx="1.5" />
    <rect x="16.5" y="14" width="4" height="6" rx="1.5" />
    <Dot cx={12} cy={4.5} r={1.2} />
  </svg>
);
export const ShieldCheck = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3.5 19.5 6v5.5c0 4.3-3.1 7.7-7.5 9-4.4-1.3-7.5-4.7-7.5-9V6L12 3.5Z" />
    <path d="m9 12 2.2 2.2L15.5 10" />
  </svg>
);
export const Gauge = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 17a8 8 0 1 1 16 0" />
    <path d="M12 17l4-5" />
    <Dot cx={12} cy={17} r={1.8} />
    <path d="M7 11.5l-1-1M12 9V7.5M17 11.5l1-1" />
  </svg>
);
export const GitBranch = (p: P) => (
  <svg {...base(p)}>
    <circle cx="7" cy="5.5" r="2" />
    <circle cx="7" cy="18.5" r="2" />
    <path d="M7 7.5v9M7 14c0-4 10-2.5 10-6.5" />
    <Dot cx={17} cy={6} r={2} />
  </svg>
);
export const Lock = (p: P) => (
  <svg {...base(p)}>
    <rect x="5" y="10.5" width="14" height="10" rx="2" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    <Dot cx={12} cy={15.5} />
  </svg>
);
export const Layers = (p: P) => (
  <svg {...base(p)}>
    <path d="m12 4 8.5 4.5L12 13 3.5 8.5 12 4Z" />
    <path d="m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5" />
    <Dot cx={12} cy={8.5} r={1.3} />
  </svg>
);

export const Building = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 20V8l8-4v16M12 10h8v10M2 20h20M7 10v2M7 15v2M16 13v2M16 17v3" />
    <Dot cx={12} cy={4} r={1.2} />
  </svg>
);
export const PlusCross = (p: P) => (
  <svg {...base(p)}>
    <path d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5V4Z" />
    <Dot cx={12} cy={12} r={1.3} />
  </svg>
);
export const Truck = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 6h11v11H3V6ZM14 10h4l3 4v3h-7M17 10v4h4" />
    <circle cx="7" cy="18" r="2" />
    <circle cx="18" cy="18" r="2" />
    <Dot cx={7} cy={10} r={1.2} />
  </svg>
);
export const Sun = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
    <Dot cx={12} cy={12} r={1.3} />
  </svg>
);
export const Wallet = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 7V5h14v3M4 8h16v12H4V8ZM20 12h-6v4h6" />
    <Dot cx={16} cy={14} r={1} />
  </svg>
);
export const Wrench = (p: P) => (
  <svg {...base(p)}>
    <path d="M14 4a6 6 0 0 0-7 7L3 18l3 3 7-7a6 6 0 0 0 7-7l-4 4-3-3 4-4Z" />
  </svg>
);
export const ShoppingBag = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 8h14l1 13H4L5 8ZM8 8V6a4 4 0 0 1 8 0v2" />
    <Dot cx={12} cy={14} />
  </svg>
);
export const Briefcase = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="7" width="18" height="14" rx="2" />
    <path d="M8 7V3h8v4M3 12l9 3 9-3" />
    <Dot cx={12} cy={14.5} r={1.2} />
  </svg>
);
export const Globe = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z" />
    <Dot cx={12} cy={12} r={1.3} />
  </svg>
);
export const Scales = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3v18M7 21h10M4 7h16M5 7l-3 7h6L5 7ZM19 7l-3 7h6l-3-7Z" />
    <Dot cx={12} cy={7} r={1.3} />
  </svg>
);
export const Car = (p: P) => (
  <svg {...base(p)}>
    <path d="m5 10 2-6h10l2 6M3 10h18v8H3v-8ZM5 18v3M19 18v3M6 14h2M16 14h2" />
    <Dot cx={12} cy={10} r={1.2} />
  </svg>
);
export const People = (p: P) => (
  <svg {...base(p)}>
    <circle cx="10" cy="7" r="3" />
    <path d="M3 21v-4a7 7 0 0 1 14 0v4M17 4a3 3 0 0 1 0 6M18 13a5 5 0 0 1 4 5v3" />
    <Dot cx={10} cy={17} r={1.3} />
  </svg>
);
export const Utensils = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18M18 21V3c-4 3-4 9 0 10" />
  </svg>
);
export const Dumbbell = (p: P) => (
  <svg {...base(p)}>
    <path d="M8 12h8M4 6h4v12H4V6ZM16 6h4v12h-4V6ZM2 9v6M22 9v6" />
    <Dot cx={12} cy={12} r={1.2} />
  </svg>
);
export const Monitor = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="4" width="18" height="13" rx="1" />
    <path d="M12 17v4M8 21h8" />
    <Dot cx={12} cy={10} />
  </svg>
);
export const Calculator = (p: P) => (
  <svg {...base(p)}>
    <rect x="5" y="2" width="14" height="20" rx="1" />
    <path d="M8 6h8M8 11h1M14 11h2M8 15h1M14 15h2M8 19h1M14 19h2" />
    <Dot cx={8.5} cy={11} r={1} />
  </svg>
);
export const Graduation = (p: P) => (
  <svg {...base(p)}>
    <path d="m2 8 10-5 10 5-10 5L2 8ZM6 10v7c4 3 8 3 12 0v-7M22 8v8" />
    <Dot cx={12} cy={8} r={1.3} />
  </svg>
);
export const Mail = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="5" width="18" height="14" rx="1" />
    <path d="m3 6 9 7 9-7" />
    <Dot cx={12} cy={13} r={1.1} />
  </svg>
);
export const Ruler = (p: P) => (
  <svg {...base(p)}>
    <path d="m3 16 13-13 5 5L8 21l-5-5ZM7 12l2 2M10 9l2 2M13 6l2 2" />
    <Dot cx={7} cy={17} r={1} />
  </svg>
);
export const Heart = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 21 4 13C-2 6 7-1 12 6c5-7 14 0 8 7l-8 8Z" />
    <Dot cx={12} cy={13} r={1.2} />
  </svg>
);
export const RotateCcw = (p: P) => (
  <svg {...base(p)}>
    <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9" />
    <path d="M4.5 4.5V9H9" />
    <Dot cx={12} cy={12} r={1.4} />
  </svg>
);
export const Instagram = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
    <circle cx="12" cy="12" r="4" />
    <Dot cx={17.2} cy={6.8} r={1.2} />
  </svg>
);
