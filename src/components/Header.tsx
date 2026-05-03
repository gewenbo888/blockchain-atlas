"use client";

import { useLang } from "@/i18n/LangProvider";

const NAV = [
  { href: "#timeline", key: "timeline" as const },
  { href: "#tech", key: "tech" as const },
  { href: "#protocols", key: "protocols" as const },
  { href: "#zk", key: "zk" as const },
  { href: "#psy", key: "psy" as const },
  { href: "#ecosystem", key: "ecosystem" as const },
  { href: "#future", key: "future" as const },
];

export function Header() {
  const { lang, toggle, t, s } = useLang();
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] backdrop-blur-md bg-[rgba(6,8,16,0.78)]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden>
            <g stroke="var(--accent)" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <rect x="6" y="6" width="8" height="8" rx="1.5" />
              <rect x="18" y="6" width="8" height="8" rx="1.5" />
              <rect x="6" y="18" width="8" height="8" rx="1.5" />
              <rect x="18" y="18" width="8" height="8" rx="1.5" />
              <line x1="14" y1="10" x2="18" y2="10" />
              <line x1="14" y1="22" x2="18" y2="22" />
              <line x1="10" y1="14" x2="10" y2="18" />
              <line x1="22" y1="14" x2="22" y2="18" />
            </g>
          </svg>
          <span className="font-display text-[15px] tracking-tight font-medium">
            {s(t.meta.siteName)}
            <span className="text-[var(--ink-mute)] ml-2 hidden md:inline font-normal">
              · {s(t.meta.tagline)}
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-6">
          {NAV.map((n) => (
            <a
              key={n.key}
              href={n.href}
              className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors"
            >
              {s(t.nav[n.key])}
            </a>
          ))}
        </nav>

        <button
          onClick={toggle}
          className="font-mono text-[11px] tracking-[0.14em] uppercase border border-[var(--line)] hover:border-[var(--accent)] rounded px-3 py-1.5 text-[var(--ink-soft)] hover:text-[var(--ink)] transition-all flex items-center gap-2"
          aria-label="Toggle language"
        >
          <span className={lang === "en" ? "text-[var(--accent)]" : ""}>EN</span>
          <span className="text-[var(--ink-mute)]">|</span>
          <span className={lang === "zh" ? "text-[var(--accent)]" : ""}>中文</span>
        </button>
      </div>
    </header>
  );
}
