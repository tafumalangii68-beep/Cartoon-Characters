import type { NavIconName } from "@/lib/site-config";

/** Small colored icons for dropdown menu items (decorative). */
export default function NavIcon({ name, className = "h-5 w-5" }: { name: NavIconName; className?: string }) {
  const p = { "aria-hidden": true, className, viewBox: "0 0 24 24" } as const;
  switch (name) {
    case "grid":
      return (
        <svg {...p} fill="#17685d">
          <rect x="3" y="3" width="8" height="8" rx="2" /><rect x="13" y="3" width="8" height="8" rx="2" />
          <rect x="3" y="13" width="8" height="8" rx="2" /><rect x="13" y="13" width="8" height="8" rx="2" />
        </svg>
      );
    case "star":
      return <svg {...p} fill="#f5b82e"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.5l1.3-6.6L2.5 9.3l6.6-.8z" /></svg>;
    case "flame":
      return <svg {...p} fill="#ef5b2b"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.2 1.6 1 2.6 2 3 0-3-1-6 1-9.5z" /></svg>;
    case "layers":
      return (
        <svg {...p} fill="none" stroke="#e8792f" strokeWidth="2.4" strokeLinejoin="round">
          <path d="M12 3l9 5-9 5-9-5z" fill="#fbd3a8" /><path d="M3 13l9 5 9-5" /><path d="M3 17.5l9 5 9-5" />
        </svg>
      );
    case "az":
      return (
        <svg {...p}>
          <rect x="1.5" y="4" width="21" height="16" rx="4" fill="#202522" />
          <text x="12" y="15.8" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff" fontFamily="system-ui, sans-serif">A–Z</text>
        </svg>
      );
    case "heart":
      return <svg {...p} fill="#e5374b"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" /></svg>;
    case "smile":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="10" fill="#202522" />
          <circle cx="8.5" cy="10" r="1.4" fill="#fbd96a" /><circle cx="15.5" cy="10" r="1.4" fill="#fbd96a" />
          <path d="M7.5 14c2.5 3 6.5 3 9 0" stroke="#fbd96a" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "sparkles":
      return (
        <svg {...p} fill="#f5b82e">
          <path d="M10 3l1.8 5.2L17 10l-5.2 1.8L10 17l-1.8-5.2L3 10l5.2-1.8z" />
          <path d="M18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z" />
        </svg>
      );
    case "paw":
      return (
        <svg {...p} fill="#ef7a2b">
          <ellipse cx="6" cy="10" rx="2.2" ry="2.8" /><ellipse cx="10" cy="6" rx="2.2" ry="2.8" />
          <ellipse cx="14.5" cy="6" rx="2.2" ry="2.8" /><ellipse cx="18.5" cy="10" rx="2.2" ry="2.8" />
          <path d="M12 11c3 0 6 4.5 6 7 0 2-2 2.5-3.2 2-1-.4-1.8-.8-2.8-.8s-1.8.4-2.8.8C8 20.5 6 20 6 18c0-2.5 3-7 6-7z" />
        </svg>
      );
    case "person":
      return <svg {...p} fill="#2f7fd8"><circle cx="12" cy="7.5" r="4.5" /><path d="M3.5 21c0-4.7 3.8-8 8.5-8s8.5 3.3 8.5 8z" /></svg>;
    case "robot":
      return (
        <svg {...p}>
          <path d="M12 2v3" stroke="#3b6fb6" strokeWidth="2" strokeLinecap="round" /><circle cx="12" cy="2.5" r="1.5" fill="#e5374b" />
          <rect x="4" y="6" width="16" height="12" rx="3" fill="#3b6fb6" />
          <circle cx="9" cy="12" r="2" fill="#fff" /><circle cx="15" cy="12" r="2" fill="#fff" />
          <rect x="1.5" y="10" width="2.5" height="5" rx="1" fill="#3b6fb6" /><rect x="20" y="10" width="2.5" height="5" rx="1" fill="#3b6fb6" />
          <rect x="8" y="19" width="8" height="3" rx="1" fill="#3b6fb6" />
        </svg>
      );
    case "monster":
      return (
        <svg {...p}>
          <path d="M5 6L3 2l4 3M19 6l2-4-4 3" fill="#7b4fd6" />
          <circle cx="12" cy="13" r="9" fill="#7b4fd6" />
          <circle cx="8.5" cy="11.5" r="2" fill="#fff" /><circle cx="15.5" cy="11.5" r="2" fill="#fff" />
          <circle cx="8.5" cy="11.8" r="1" fill="#202522" /><circle cx="15.5" cy="11.8" r="1" fill="#202522" />
          <path d="M8 16c2.5 2 5.5 2 8 0" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "alien":
      return (
        <svg {...p}>
          <path d="M12 2c5 0 8.5 3.6 8.5 8.5 0 5.5-5 11.5-8.5 11.5S3.5 16 3.5 10.5C3.5 5.6 7 2 12 2z" fill="#2eb14a" />
          <path d="M6.5 10.5c2.5-.3 4 1 4.2 3.2-2.4.4-4-.8-4.2-3.2zM17.5 10.5c-2.5-.3-4 1-4.2 3.2 2.4.4 4-.8 4.2-3.2z" fill="#14321b" />
        </svg>
      );
    case "tv":
      return (
        <svg {...p}>
          <path d="M8 2l4 4 4-4" stroke="#2f7fd8" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="2" y="6" width="20" height="15" rx="3.5" fill="#2f7fd8" /><rect x="5" y="9" width="14" height="9" rx="2" fill="#bfe0ff" />
        </svg>
      );
    case "clapper":
      return (
        <svg {...p}>
          <rect x="2" y="9" width="20" height="13" rx="2" fill="#2f7fd8" />
          <path d="M2.5 4.5l18-3 .8 4.4-18 3z" fill="#2f7fd8" />
          <path d="M6 4l2.5 3.5M11 3.2l2.5 3.5M16 2.4l2.5 3.5" stroke="#fff" strokeWidth="1.6" />
          <path d="M6 13l3 2.5L6 18zM11 13l3 2.5-3 2.5z" fill="#fff" />
        </svg>
      );
    case "shield":
      return (
        <svg {...p} fill="none" stroke="#3b5fd6" strokeWidth="2.2" strokeLinejoin="round">
          <path d="M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z" fill="#dde6ff" />
        </svg>
      );
    case "mask":
      return (
        <svg {...p} fill="#e01e37">
          <path d="M2 8c3-1 6-1 10 1 4-2 7-2 10-1-.3 5-2.5 8.5-6.5 8.5-1.8 0-2.8-1.4-3.5-2.6-.7 1.2-1.7 2.6-3.5 2.6C4.5 16.5 2.3 13 2 8z" />
          <ellipse cx="7.5" cy="11" rx="2.3" ry="1.5" fill="#fff" /><ellipse cx="16.5" cy="11" rx="2.3" ry="1.5" fill="#fff" />
        </svg>
      );
    case "people":
      return (
        <svg {...p} fill="#f59a2b">
          <circle cx="8" cy="8" r="3.5" /><circle cx="16.5" cy="9" r="3" />
          <path d="M1.5 20c0-3.9 2.9-6.5 6.5-6.5s6.5 2.6 6.5 6.5z" /><path d="M13 20c.3-3.2 1.8-5 3.5-5 2.6 0 5 1.8 5 5z" />
        </svg>
      );
    case "crown":
      return (
        <svg {...p}>
          <path d="M2.5 8l4.5 4L12 4l5 8 4.5-4-2 12h-15z" fill="#f5b82e" />
          <circle cx="12" cy="15" r="1.6" fill="#e5374b" /><circle cx="7.5" cy="15.5" r="1.2" fill="#2f7fd8" /><circle cx="16.5" cy="15.5" r="1.2" fill="#2f7fd8" />
        </svg>
      );
    case "bolt":
      return <svg {...p} fill="#f5b82e"><path d="M13.5 1.5L4 13.5h6.5L9 22.5l10-12.5h-6.5z" /></svg>;
    case "wizard":
      return (
        <svg {...p}>
          <path d="M13 2L6 18h12z" fill="#6b4fd6" /><path d="M3 18.5c3-1.5 15-1.5 18 0-1 2.5-17 2.5-18 0z" fill="#4a35a6" />
          <path d="M11 9l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" fill="#fbd96a" />
        </svg>
      );
  }
}
