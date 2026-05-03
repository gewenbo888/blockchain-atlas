"use client";

import { useLang } from "@/i18n/LangProvider";
import { ZK_SCHEMES } from "@/data/zk";

export function ZKLayer() {
  const { t, s, lang } = useLang();
  return (
    <section id="zk" className="relative border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[300px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.zk.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.zk.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[700px] self-end">
            {s(t.zk.sub)}
          </p>
        </div>

        {/* Conceptual diagram */}
        <div className="panel-soft p-6 lg:p-8 mb-8">
          <div className="grid lg:grid-cols-[1fr_auto_1fr] items-center gap-6 lg:gap-10">
            <div>
              <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-2">
                {lang === "zh" ? "证明者" : "Prover"}
              </div>
              <div className="font-display text-[20px] tracking-tight mb-1">
                {lang === "zh" ? "我知道一个秘密 w" : "I know a secret w"}
              </div>
              <p className="text-[13px] leading-[1.55] text-[var(--ink-soft)]">
                {lang === "zh"
                  ? "使得某个公开陈述 S(x, w) 成立。我不告诉你 w；我只给你一份小小的、可被任何人在常数时间核验的证明 π。"
                  : "such that a public statement S(x, w) holds. I will not show you w. I will give you a small proof π that anyone can verify in constant-ish time."}
              </p>
            </div>
            <div className="flex justify-center">
              <svg width="120" height="80" viewBox="0 0 120 80" aria-hidden>
                <line x1="6" y1="40" x2="114" y2="40" stroke="var(--accent)" strokeWidth="1.4" />
                <polygon points="114,40 106,36 106,44" fill="var(--accent)" />
                <text x="60" y="32" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--ink-soft)">
                  π
                </text>
              </svg>
            </div>
            <div>
              <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-2">
                {lang === "zh" ? "验证器" : "Verifier"}
              </div>
              <div className="font-display text-[20px] tracking-tight mb-1">
                {lang === "zh" ? "我接受 π 当且仅当陈述成立" : "I accept iff the statement is true"}
              </div>
              <p className="text-[13px] leading-[1.55] text-[var(--ink-soft)]">
                {lang === "zh"
                  ? "我能确认陈述为真，且不学到任何关于 w 的信息——这就是‘零知识’三个字真正的意思。"
                  : "I learn that the statement is true and I learn nothing else about w — that is what 'zero-knowledge' literally means."}
              </p>
            </div>
          </div>
        </div>

        {/* Schemes table */}
        <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-3">
          {s(t.zk.sections.schemes)}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
          {ZK_SCHEMES.map((z) => (
            <div key={z.id} className="bg-[var(--panel)] p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="font-display text-[18px] tracking-tight">{z.name}</div>
                <span className="dot" style={{ background: "var(--era-zk)" }} />
              </div>

              <Field label={s(t.zk.fields.what)} text={lang === "zh" ? z.what.zh : z.what.en} color="var(--era-zk)" />
              <Field label={s(t.zk.fields.tradeoffs)} text={lang === "zh" ? z.tradeoffs.zh : z.tradeoffs.en} color="var(--bad)" />
              <Field label={s(t.zk.fields.where)} text={lang === "zh" ? z.where.zh : z.where.en} color="var(--accent)" />
              <Field label={s(t.zk.sections.retired)} text={lang === "zh" ? z.retired.zh : z.retired.en} color="var(--good)" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Field({ label, text, color }: { label: string; text: string; color: string }) {
  return (
    <>
      <div className="font-mono text-[10px] tracking-[0.16em] uppercase mt-4 mb-1.5" style={{ color }}>
        {label}
      </div>
      <p className="text-[13px] leading-[1.55] text-[var(--ink-soft)]">{text}</p>
    </>
  );
}
