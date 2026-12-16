/**
 * Inline SVG icon set — no external dependency. Icons inherit `currentColor`.
 */

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const IconMenu = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const IconClose = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const IconGlobe = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" />
  </svg>
);
export const IconSearch = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </svg>
);
export const IconCart = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.5a2 2 0 0 0 2-1.5L20 8H6" />
    <circle cx="10" cy="20" r="1.4" />
    <circle cx="17" cy="20" r="1.4" />
  </svg>
);
export const IconArrowLeft = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
export const IconArrowRight = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const IconPhone = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M5 4h3l2 5-2.2 1.4a12 12 0 0 0 5.8 5.8L15 14l5 2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2A2 2 0 0 1 5 4Z" />
  </svg>
);
export const IconPin = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);
export const IconClock = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5V12l3.4 2" />
  </svg>
);
export const IconCheck = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M4 12.5l5 5L20 6.5" /></svg>
);
export const IconBolt = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8Z" /></svg>
);
export const IconBulb = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M9 18h6M10 21h4" />
    <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1.1 2H14.5c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3Z" />
  </svg>
);
export const IconLayers = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M12 3l9 5-9 5-9-5 9-5Z" />
    <path d="M3 13l9 5 9-5" />
  </svg>
);
export const IconWrench = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M14.5 6.5a4 4 0 1 0 5 5L21 10l-7-7-1.5 1.5.8 2Zm0 0L4 17l3 3 10.5-10.5" />
  </svg>
);
export const IconTruck = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M3 6h11v10H3zM14 9h4l3 3.5V16h-7z" />
    <circle cx="7" cy="18" r="1.8" />
    <circle cx="17" cy="18" r="1.8" />
  </svg>
);
export const IconTag = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M3 12V4h8l10 10-8 8-10-10Z" />
    <circle cx="7.5" cy="8.5" r="1.4" />
  </svg>
);
export const IconHeadset = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="3" y="13" width="4" height="6" rx="2" />
    <rect x="17" y="13" width="4" height="6" rx="2" />
  </svg>
);
export const IconShield = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M12 3l7 2.6v5.7c0 4.3-2.9 7.6-7 9.7-4.1-2.1-7-5.4-7-9.7V5.6L12 3Z" />
    <path d="M9 12l2.2 2.2L15.2 10" />
  </svg>
);
export const IconStar = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12 3l2.7 5.7 6.3.8-4.6 4.4 1.2 6.2L12 17.2 6.4 20.1l1.2-6.2L3 9.5l6.3-.8L12 3Z" />
  </svg>
);
export const IconQuote = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M9.5 7C6.9 7 5 9.1 5 11.8c0 2.3 1.5 4.1 3.7 4.1.5 0 1-.1 1.4-.3-.4 1.5-1.6 2.6-3.2 2.9v1.5c3.6-.4 6.1-3.2 6.1-7.4C13 9.1 11.6 7 9.5 7Zm9 0C15.9 7 14 9.1 14 11.8c0 2.3 1.5 4.1 3.7 4.1.5 0 1-.1 1.4-.3-.4 1.5-1.6 2.6-3.2 2.9v1.5c3.6-.4 6.1-3.2 6.1-7.4C22 9.1 20.6 7 18.5 7Z" />
  </svg>
);
export const IconFacebook = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M13.5 21v-7.4h2.5l.4-2.9h-2.9V8.8c0-.8.2-1.4 1.4-1.4h1.6V4.8c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2H8v2.9h2.1V21h3.4Z" />
  </svg>
);
export const IconInstagram = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);
export const IconWhatsapp = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 20l1.3-4A8 8 0 1 1 12 20a8 8 0 0 1-4-1l-4 1Z" />
    <path d="M9 10.5c0 2.5 2 4.5 4.5 4.5" />
    <path d="M9 10.5V9.8c0-.5.8-.7 1-.2l.6 1.3c.1.3 0 .5-.2.7l-.4.4" />
  </svg>
);
export const IconBox = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M21 8l-9-5-9 5 9 5 9-5Z" />
    <path d="M3 8v8l9 5 9-5V8" />
    <path d="M12 13v8" />
  </svg>
);
export const IconMessage = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z" />
  </svg>
);
export const IconReceipt = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
    <path d="M9 8h6M9 12h6" />
  </svg>
);
export const IconSettings = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 2h-4l-.5 2.7a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.5A7 7 0 0 0 5 12a7 7 0 0 0 .1 1.2l-2 1.5 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 22h4l.5-2.7a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2Z" />
  </svg>
);
export const IconDashboard = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="1.6" />
    <rect x="13" y="3.5" width="7.5" height="7.5" rx="1.6" />
    <rect x="3.5" y="13" width="7.5" height="7.5" rx="1.6" />
    <rect x="13" y="13" width="7.5" height="7.5" rx="1.6" />
  </svg>
);
export const IconPlus = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>
);
export const IconTrash = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
  </svg>
);
export const IconEdit = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M4 20h4l10-10-4-4L4 16v4Z" />
    <path d="M14 6l4 4" />
  </svg>
);
export const IconReply = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M9 8L4 12l5 4" />
    <path d="M4 12h9a7 7 0 0 1 7 7v1" />
  </svg>
);
export const IconUser = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <circle cx="12" cy="8" r="3.6" />
    <path d="M4.5 20c0-4 3.4-6.4 7.5-6.4s7.5 2.4 7.5 6.4" />
  </svg>
);
export const IconTrending = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M3 17l6-6 4 4 8-8" />
    <path d="M15 7h6v6" />
  </svg>
);
export const IconLogout = (p) => (
  <svg viewBox="0 0 24 24" {...base} {...p}>
    <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" />
    <path d="M16 8l4 4-4 4M20 12H9" />
  </svg>
);

export const categoryIcons = {
  bolt: IconBolt,
  bulb: IconBulb,
  layers: IconLayers,
  wrench: IconWrench,
};