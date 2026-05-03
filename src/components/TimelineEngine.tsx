"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { TIMELINE } from "@/data/timeline";
import type { Era, TimelineEvent } from "@/data/types";

const ERA_ORDER: Era[] = ["genesis", "platform", "defi", "scaling", "zk", "future"];
const ERA_CLASS: Record<Era, string> = {
  genesis: "era-genesis",
  platform: "era-platform",
  defi: "era-defi",
  scaling: "era-scaling",
  zk: "era-zk",
  future: "era-future",
};
const ERA_VAR: Record<Era, string> = {
  genesis: "var(--era-genesis)",
  platform: "var(--era-platform)",
  defi: "var(--era-defi)",
  scaling: "var(--era-scaling)",
  zk: "var(--era-zk)",
  future: "var(--era-future)",
};

export function TimelineEngine() {
  const { t, s, lang } = useLang();
  const [activeEras, setActiveEras] = useState<Set<Era>>(new Set(ERA_ORDER));
  const [openId, setOpenId] = useState<string | null>(null);

  const events = useMemo(
    () => TIMELINE.filter((e) => activeEras.has(e.era)).sort((a, b) => a.date.localeCompare(b.date)),
    [activeEras],
  );

  function toggleEra(era: Era) {
    setActiveEras((prev) => {
      const next = new Set(prev);
      if (next.has(era)) {
        next.delete(era);
        if (next.size === 0) ERA_ORDER.forEach((e) => next.add(e));
      } else {
        next.add(era);
      }
      return next;
    });
  }

  return (
    <section id="timeline" className="relative border-t border-[var(--line)] bg-[var(--bg-soft)]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[300px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.timeline.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.timeline.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[700px] self-end">
            {s(t.timeline.sub)}
          </p>
        </div>

        {/* Era filter */}
        <div className="panel p-4 lg:p-5 mb-8">
          <div className="flex flex-wrap gap-2">
            {ERA_ORDER.map((era) => {
              const active = activeEras.has(era);
              return (
                <button
                  key={era}
                  onClick={() => toggleEra(era)}
                  className={`chip ${active ? ERA_CLASS[era] : ""} cursor-pointer transition-all ${active ? "" : "opacity-50"}`}
                >
                  <span className="dot" style={{ background: ERA_VAR[era] }} />
                  {s(t.timeline.eras[era])}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline list */}
        <div className="relative">
          {/* Spine */}
          <div
            className="absolute left-[18px] lg:left-[26px] top-2 bottom-2 w-px"
            style={{
              background:
                "linear-gradient(180deg, var(--era-genesis), var(--era-platform), var(--era-defi), var(--era-scaling), var(--era-zk), var(--era-future))",
              opacity: 0.5,
            }}
          />

          <div className="space-y-3">
            {events.map((e) => (
              <EventRow
                key={e.id}
                e={e}
                open={openId === e.id}
                onClick={() => setOpenId(openId === e.id ? null : e.id)}
                lang={lang}
                tLabels={{
                  innovation: s(t.timeline.fields.innovation),
                  cause: s(t.timeline.fields.cause),
                  impact: s(t.timeline.fields.impact),
                  era: s(t.timeline.eras[e.era]),
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EventRow({
  e,
  open,
  onClick,
  lang,
  tLabels,
}: {
  e: TimelineEvent;
  open: boolean;
  onClick: () => void;
  lang: "en" | "zh";
  tLabels: { innovation: string; cause: string; impact: string; era: string };
}) {
  return (
    <div className="relative pl-12 lg:pl-16">
      {/* Node dot */}
      <div
        className="absolute left-[14px] lg:left-[22px] top-5 w-2.5 h-2.5 rounded-full ring-4 ring-[var(--bg-soft)]"
        style={{ background: ERA_VAR[e.era] }}
      />
      <button
        onClick={onClick}
        className={`w-full text-left panel hover:border-[${ERA_VAR[e.era]}] transition-all p-5 lg:p-6 hover-row`}
      >
        <div className="flex items-baseline gap-4 flex-wrap">
          <div className="font-mono text-[12px] tabular text-[var(--ink-mute)]">{e.date}</div>
          <span className={`chip ${ERA_CLASS[e.era]}`}>
            <span className="dot" style={{ background: ERA_VAR[e.era] }} />
            {tLabels.era}
          </span>
          <h3 className="font-display text-[18px] lg:text-[20px] tracking-tight">
            {lang === "zh" ? e.title.zh : e.title.en}
          </h3>
          <span className="ml-auto font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-mute)]">
            {open ? "−" : "+"}
          </span>
        </div>

        {open && (
          <div className="grid md:grid-cols-3 gap-5 mt-5 step-in">
            <Field label={tLabels.innovation} text={lang === "zh" ? e.innovation.zh : e.innovation.en} color={ERA_VAR[e.era]} />
            <Field label={tLabels.cause} text={lang === "zh" ? e.cause.zh : e.cause.en} color="var(--ink-mute)" />
            <Field label={tLabels.impact} text={lang === "zh" ? e.impact.zh : e.impact.en} color="var(--accent)" />
          </div>
        )}
      </button>
    </div>
  );
}

function Field({ label, text, color }: { label: string; text: string; color: string }) {
  return (
    <div>
      <div className="font-mono text-[10px] tracking-[0.16em] uppercase mb-2" style={{ color }}>
        {label}
      </div>
      <p className="text-[13.5px] leading-[1.65] text-[var(--ink-soft)]">{text}</p>
    </div>
  );
}
