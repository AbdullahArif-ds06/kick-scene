/** Simple inline SVG icons — no icon library needed. */
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24', 'aria-hidden': true }

export const ArrowIcon = (p) => (<svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>)
export const TagIcon = (p) => (<svg {...base} {...p}><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" /><circle cx="7.5" cy="7.5" r="1.5" /></svg>)
export const ShieldIcon = (p) => (<svg {...base} {...p}><path d="M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></svg>)
export const SparkIcon = (p) => (<svg {...base} {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" /></svg>)
export const CapIcon = (p) => (<svg {...base} {...p}><path d="M2 9l10-5 10 5-10 5L2 9Z" /><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6" /></svg>)
export const SearchIcon = (p) => (<svg {...base} {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>)
export const CheckIcon = (p) => (<svg {...base} {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><path d="m8 12 3 3 5-6" /></svg>)
export const ChatIcon = (p) => (<svg {...base} {...p}><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.3A8.5 8.5 0 1 1 21 12Z" /></svg>)
export const CloseIcon = (p) => (<svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>)
export const InstagramIcon = (p) => (<svg {...base} {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></svg>)
export const WhatsappIcon = (p) => (<svg {...base} {...p}><path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.1l-4.7 1.4Z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.6-2-1-1 .8a4 4 0 0 1-2.2-2.2l.8-1-1-2L9 9.5Z" /></svg>)
export const MailIcon = (p) => (<svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg>)

/** Sneaker silhouette — used as an image fallback. */
export const SneakerGlyph = (p) => (
  <svg viewBox="0 0 120 60" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M6 40c0-6 3-10 8-12l14-6c4-2 7-6 9-10l2-4c1-2 3-3 5-2l5 3c2 1 4 1 6 0l3-2c2-1 4 0 5 2 3 8 10 14 20 17l18 5c6 2 11 6 12 12v3H6v-6Z" opacity=".9" />
    <rect x="4" y="48" width="112" height="7" rx="3.5" opacity=".5" />
  </svg>
)
export const HeartIcon = (p) => (<svg {...base} {...p}><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z" /></svg>)
export const UserIcon = (p) => (<svg {...base} {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>)
