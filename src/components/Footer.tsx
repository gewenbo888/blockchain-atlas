"use client";

import { useLang } from "@/i18n/LangProvider";

export function Footer() {
  const { t, s } = useLang();
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-14 lg:py-16">
        <div className="mb-10 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-6">
          <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--accent)] mb-2">
            Sovereign Infrastructure · 独立开发者与硅基变现工具栈
          </div>
          <p className="text-[13.5px] leading-[1.7] text-[var(--ink-soft)] mb-4">
            Renting fragmented Web3 &amp; AI APIs drains $1,663+/yr and 20h of setup tax. After 29 days auditing 79 live x402/MCP tools, however, we packaged the 77-Kit Sovereign AI Bundle ($59 vs $1,663, 0% cut) &amp; the 180k-word Digital OS ($29 / ¥99) with instant 5-chain USDC &amp; PayPal checkout.
            {" "}
            <span className="opacity-85">
              经过 29 天实测 79 款在线 x402/MCP 工具，打包 77 件套源码合辑（$59 省 $1,604，0% 抽成）与《现实主权》（¥99/$29），支持 Base/Arbitrum/Polygon USDC、PayPal 与微信支付宝秒级解锁。
            </span>
          </p>
          <div className="flex flex-wrap gap-3 font-mono text-[11px] tracking-[0.12em] uppercase">
            <a href="https://sovereign-ai.psyverse.fun?src=blockchain-atlas" target="_blank" rel="noreferrer" className="px-3.5 py-2 rounded border border-[var(--accent)] text-[var(--accent)] hover:opacity-85 transition-opacity">
              77-Kit Bundle ($59) →
            </a>
            <a href="https://psyverse.fun/pay?src=blockchain-atlas" target="_blank" rel="noreferrer" className="px-3.5 py-2 rounded border border-[var(--line)] text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors">
              Reality Sovereignty ($29 / ¥99) →
            </a>
            <a href="https://ai-for-money.psyverse.fun?src=blockchain-atlas" target="_blank" rel="noreferrer" className="px-3.5 py-2 rounded border border-[var(--line)] text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors">
              AI for Money →
            </a>
            <a href="https://psyverse.fun/payment?src=blockchain-atlas" target="_blank" rel="noreferrer" className="px-3.5 py-2 rounded border border-[var(--line)] text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors">
              5-Chain USDC / PayPal / QR →
            </a>
          </div>
        </div>
        <div className="grid lg:grid-cols-[1fr_400px] gap-10 lg:gap-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <svg width="20" height="20" viewBox="0 0 32 32" aria-hidden>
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
              <span className="font-display text-[14px]">{s(t.meta.siteName)}</span>
            </div>
            <p className="text-[13.5px] leading-[1.7] text-[var(--ink-soft)] max-w-[480px] font-serif">
              {s(t.footer.line1)}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.14em] uppercase">
              <a
                href="https://psyverse.fun"
                className="text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                {s(t.footer.portfolio)} →
              </a>
              <a
                href="mailto:gewenbo84@gmail.com"
                className="text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors"
              >
                {s(t.footer.contact)} →
              </a>
              <a
                href="https://github.com/gewenbo888/blockchain-atlas"
                className="text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                Github →
              </a>
            </div>
          </div>
          <div className="panel-soft p-5 lg:p-6">
            <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-2">
              {s(t.footer.method)}
            </div>
            <p className="text-[12.5px] leading-[1.65] text-[var(--ink-soft)] font-serif">
              {s(t.footer.methodText)}
            </p>
          </div>
        </div>
        <div className="divider my-10" />
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--ink-mute)]">
          <span>© 2026 Gewenbo</span>
          <span>Blockchain Atlas · 区块链图谱 · v0.1</span>
        </div>
      </div>
    </footer>
  );
}
