"use client";

import { useLang } from "@/i18n/LangProvider";
import { TECH_CELLS } from "@/data/tech";
import type { LayerCell, LayerId } from "@/data/types";

const LAYERS: LayerId[] = ["consensus", "contract", "scaling", "privacy"];
const LAYER_VAR: Record<LayerId, string> = {
  consensus: "var(--layer-consensus)",
  contract: "var(--layer-contract)",
  scaling: "var(--layer-scaling)",
  privacy: "var(--layer-privacy)",
};

export function TechMap() {
  const { t, s, lang } = useLang();

  return (
    <section id="tech" className="relative border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[300px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.tech.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.tech.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[700px] self-end">
            {s(t.tech.sub)}
          </p>
        </div>

        <div className="space-y-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
          {LAYERS.map((layer) => {
            const cells = TECH_CELLS.filter((c) => c.layer === layer).sort((a, b) =>
              a.year.localeCompare(b.year),
            );
            return (
              <div key={layer} className="bg-[var(--panel)]">
                {/* Layer header row */}
                <div className="flex items-center gap-3 px-5 lg:px-6 py-3 border-b border-[var(--line)] bg-[var(--bg-soft)]">
                  <span className="dot" style={{ background: LAYER_VAR[layer] }} />
                  <div className="font-mono text-[11px] tracking-[0.16em] uppercase" style={{ color: LAYER_VAR[layer] }}>
                    {s(t.tech.layers[layer])}
                  </div>
                  <div className="font-display text-[16px]">{s(t.tech.layers[layer])}</div>
                </div>
                {/* Cells row */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--line)]">
                  {cells.map((c) => (
                    <CellCard key={c.id} c={c} lang={lang} tFields={t.tech.fields} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CellCard({
  c,
  lang,
  tFields,
}: {
  c: LayerCell;
  lang: "en" | "zh";
  tFields: { solves: { en: string; zh: string }; leaves: { en: string; zh: string }; example: { en: string; zh: string } };
}) {
  const colorVar = LAYER_VAR[c.layer];
  return (
    <div className="bg-[var(--panel)] p-5 lg:p-6 hover:bg-[var(--panel-soft)] transition-colors">
      <div className="flex items-baseline justify-between gap-3">
        <div className="font-display text-[16px] tracking-tight">
          {lang === "zh" ? c.name.zh : c.name.en}
        </div>
        <div className="font-mono text-[11px] tabular text-[var(--ink-mute)]">{c.year}</div>
      </div>

      <div className="font-mono text-[10px] tracking-[0.16em] uppercase mt-3 mb-1" style={{ color: colorVar }}>
        {tFields.solves[lang]}
      </div>
      <p className="text-[13px] leading-[1.55] text-[var(--ink)]">{lang === "zh" ? c.solves.zh : c.solves.en}</p>

      <div className="font-mono text-[10px] tracking-[0.16em] uppercase mt-3 mb-1 text-[var(--bad)]">
        {tFields.leaves[lang]}
      </div>
      <p className="text-[13px] leading-[1.55] text-[var(--ink-soft)]">{lang === "zh" ? c.leaves.zh : c.leaves.en}</p>

      <div className="font-mono text-[10px] tracking-[0.16em] uppercase mt-3 mb-1 text-[var(--ink-mute)]">
        {tFields.example[lang]}
      </div>
      <p className="text-[12.5px] leading-[1.5] italic-serif text-[var(--ink-soft)]">
        {lang === "zh" ? c.example.zh : c.example.en}
      </p>
    </div>
  );
}
