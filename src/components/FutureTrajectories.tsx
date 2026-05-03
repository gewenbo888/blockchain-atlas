"use client";

import { useLang } from "@/i18n/LangProvider";
import { FUTURE_BANDS } from "@/data/futures";
import type { FutureBand } from "@/data/types";

export function FutureTrajectories() {
  const { t, s, lang } = useLang();
  return (
    <section id="future" className="relative border-t border-[var(--line)] bg-[var(--bg-soft)]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[300px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.future.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.future.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[700px] self-end">
            {s(t.future.sub)}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
          {FUTURE_BANDS.map((b) => (
            <BandCard key={b.id} b={b} lang={lang} tFields={t.future.fields} bandsLabels={t.future.bands} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BandCard({
  b,
  lang,
  tFields,
  bandsLabels,
}: {
  b: FutureBand;
  lang: "en" | "zh";
  tFields: { assumption: { en: string; zh: string }; flip: { en: string; zh: string } };
  bandsLabels: { optimistic: { en: string; zh: string }; baseline: { en: string; zh: string }; pessimistic: { en: string; zh: string } };
}) {
  const W = 460;
  const H = 220;
  const PAD = 32;

  const allValues = [...b.optimistic, ...b.baseline, ...b.pessimistic];
  const minV = 0;
  const maxV = Math.max(...allValues) * 1.1;

  const xAt = (i: number) => PAD + (i / (b.years.length - 1)) * (W - PAD * 2);
  const yAt = (v: number) => H - PAD - ((v - minV) / (maxV - minV)) * (H - PAD * 2);

  const path = (series: number[]) =>
    series.map((v, i) => `${i === 0 ? "M" : "L"}${xAt(i)},${yAt(v)}`).join(" ");

  const bandPath =
    b.optimistic.map((v, i) => `${i === 0 ? "M" : "L"}${xAt(i)},${yAt(v)}`).join(" ") +
    " " +
    b.pessimistic
      .slice()
      .reverse()
      .map((v, i) => `L${xAt(b.years.length - 1 - i)},${yAt(v)}`)
      .join(" ") +
    " Z";

  return (
    <div className="bg-[var(--panel)] p-5 lg:p-6">
      <h3 className="font-display text-[18px] tracking-tight mb-4">
        {lang === "zh" ? b.title.zh : b.title.en}
      </h3>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        {/* Y grid */}
        {[0.25, 0.5, 0.75, 1].map((f) => {
          const y = PAD + (1 - f) * (H - PAD * 2);
          return (
            <g key={f}>
              <line x1={PAD} y1={y} x2={W - PAD} y2={y} stroke="var(--line)" strokeWidth="0.6" />
              <text
                x={PAD - 6}
                y={y + 3}
                textAnchor="end"
                fontFamily="var(--font-mono)"
                fontSize="9"
                fill="var(--ink-mute)"
              >
                {Math.round(maxV * f).toLocaleString()}
              </text>
            </g>
          );
        })}
        {/* X labels */}
        {b.years.map((yr, i) => (
          <text
            key={yr}
            x={xAt(i)}
            y={H - PAD + 14}
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize="9"
            fill="var(--ink-mute)"
          >
            {yr}
          </text>
        ))}

        {/* Band */}
        <path d={bandPath} fill="var(--accent)" fillOpacity="0.08" stroke="none" />

        {/* Lines */}
        <path d={path(b.pessimistic)} fill="none" stroke="var(--bad)" strokeWidth="1.4" />
        <path d={path(b.baseline)} fill="none" stroke="var(--ink)" strokeWidth="1.6" />
        <path d={path(b.optimistic)} fill="none" stroke="var(--good)" strokeWidth="1.4" />
      </svg>

      <div className="flex items-center gap-x-4 gap-y-1 flex-wrap mt-3 text-[10.5px] font-mono uppercase tracking-[0.14em]">
        <span className="flex items-center gap-1.5 text-[var(--good)]">
          <span className="dot" style={{ background: "var(--good)" }} />
          {bandsLabels.optimistic[lang]}
        </span>
        <span className="flex items-center gap-1.5 text-[var(--ink)]">
          <span className="dot" style={{ background: "var(--ink)" }} />
          {bandsLabels.baseline[lang]}
        </span>
        <span className="flex items-center gap-1.5 text-[var(--bad)]">
          <span className="dot" style={{ background: "var(--bad)" }} />
          {bandsLabels.pessimistic[lang]}
        </span>
        <span className="ml-auto text-[var(--ink-mute)]">{b.unit[lang]}</span>
      </div>

      <div className="font-mono text-[10px] tracking-[0.16em] uppercase mt-5 mb-1.5 text-[var(--accent)]">
        {tFields.assumption[lang]}
      </div>
      <p className="text-[13px] leading-[1.6] text-[var(--ink-soft)]">
        {lang === "zh" ? b.assumption.zh : b.assumption.en}
      </p>

      <div className="font-mono text-[10px] tracking-[0.16em] uppercase mt-4 mb-1.5 text-[var(--bad)]">
        {tFields.flip[lang]}
      </div>
      <p className="text-[13px] leading-[1.6] text-[var(--ink-soft)]">
        {lang === "zh" ? b.flip.zh : b.flip.en}
      </p>
    </div>
  );
}
