const p = {
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};

/** Small line icons used for generic app/integration tiles. */
export function Glyph({ name }: { name: string }) {
  switch (name) {
    case "mail":
      return (<svg viewBox="0 0 24 24" {...p}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg>);
    case "chat":
      return (<svg viewBox="0 0 24 24" {...p}><path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4z" /></svg>);
    case "doc":
      return (<svg viewBox="0 0 24 24" {...p}><path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5M10 13h6M10 17h4" /></svg>);
    case "sheet":
      return (<svg viewBox="0 0 24 24" {...p}><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 10h16M4 15h16M10 4v16" /></svg>);
    case "cal":
      return (<svg viewBox="0 0 24 24" {...p}><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M4 10h16M9 3v4M15 3v4" /></svg>);
    case "bolt":
      return (<svg viewBox="0 0 24 24" {...p}><path d="M13 3 5 14h6l-1 7 8-11h-6z" /></svg>);
    case "video":
      return (<svg viewBox="0 0 24 24" {...p}><rect x="3" y="6" width="13" height="12" rx="3" /><path d="m16 10 5-3v10l-5-3" /></svg>);
    case "db":
      return (<svg viewBox="0 0 24 24" {...p}><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" /></svg>);
    case "code":
      return (<svg viewBox="0 0 24 24" {...p}><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" /></svg>);
    case "cloud":
      return (<svg viewBox="0 0 24 24" {...p}><path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z" /></svg>);
    case "spark":
      return (<svg viewBox="0 0 24 24" {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></svg>);
    case "chart":
      return (<svg viewBox="0 0 24 24" {...p}><path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6" /></svg>);
    case "users":
      return (<svg viewBox="0 0 24 24" {...p}><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0M16 4a3 3 0 0 1 0 6M21 20a6 6 0 0 0-4-5.6" /></svg>);
    case "check":
      return (<svg viewBox="0 0 24 24" {...p}><rect x="4" y="4" width="16" height="16" rx="4" /><path d="m8.5 12 2.5 2.5 4.5-5" /></svg>);
    default:
      return (<svg viewBox="0 0 24 24" {...p}><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0M17 11h4M19 9v4" /></svg>);
  }
}
