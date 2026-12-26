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
            Stop losing $400+/mo on 12% platform fees. Renting fragmented SaaS &amp; AI APIs drains $1,739 and 20+ hours every week, however closed wrappers lock you out of your own margins. After 30 days auditing 83 live tools, step 1 is bundling all 81 self-hosted Node/CLI kits ($59 vs $1,739 — save $1,680) plus the 180k-word Reality Sovereignty Digital OS ($29) with 0%-fee 5-chain USDC/USDT, PayPal &amp; WeChat/Alipay checkout.
            {" "}
            <span className="opacity-85">
              散买各类 SaaS 与 AI API 每月烧掉 $1,739 和每周 20+ 小时，但是闭源套壳平台依然锁死你的利润率。耗时 30 天实测 83 款在线工具后，第 1 步是直接把 81 套自托管 Node/CLI 源码包（$59 对比单买 $1,739 立省 $1,680）与 18 万字《现实主权》数字 OS（¥99 / $29）打包交付，支持 5 链 USDC/USDT、PayPal 与微信支付宝 0 抽成秒发。
            </span>
          </p>
          <div className="flex flex-wrap gap-3 font-mono text-[11px] tracking-[0.12em] uppercase">
            <a href="https://psyverse.fun/pay?src=blockchain-atlas&sku=sovereign-ai#arsenal" target="_blank" rel="noreferrer" className="px-3.5 py-2 rounded border border-[var(--accent)] text-[var(--accent)] hover:opacity-85 transition-opacity">
              All-81-Kit Bundle ($59 · Save $1,680) →
            </a>
            <a href="https://psyverse.fun/pay?src=blockchain-atlas&sku=master" target="_blank" rel="noreferrer" className="px-3.5 py-2 rounded border border-[var(--line)] text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors">
              Reality Sovereignty ($29 / ¥99) →
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=blockchain-atlas" target="_blank" rel="noreferrer" className="px-3.5 py-2 rounded border border-[var(--line)] text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors">
              83 Live Tools →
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
