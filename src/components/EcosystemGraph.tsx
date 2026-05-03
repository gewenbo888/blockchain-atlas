"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { ECO_EDGES, ECO_NODES } from "@/data/ecosystem";
import type { EcoNodeType } from "@/data/types";

const TYPE_COLOR: Record<EcoNodeType, string> = {
  protocol: "var(--era-platform)",
  app: "var(--accent)",
  builder: "var(--era-genesis)",
  infra: "var(--era-scaling)",
};

export function EcosystemGraph() {
  const { t, s, lang } = useLang();
  const [active, setActive] = useState<string | null>("psy");

  const W = 1100;
  const H = 600;
  const PAD = 60;

  const xy = (n: { x: number; y: number }) => ({
    x: PAD + n.x * (W - 2 * PAD),
    y: PAD + n.y * (H - 2 * PAD),
  });

  const edgesOf = useMemo(() => {
    if (!active) return new Set<string>();
    const ids = new Set<string>();
    for (const e of ECO_EDGES) {
      if (e.from === active || e.to === active) {
        ids.add(`${e.from}→${e.to}`);
      }
    }
    return ids;
  }, [active]);

  const neighborIds = useMemo(() => {
    if (!active) return new Set<string>();
    const ids = new Set<string>([active]);
    for (const e of ECO_EDGES) {
      if (e.from === active) ids.add(e.to);
      if (e.to === active) ids.add(e.from);
    }
    return ids;
  }, [active]);

  return (
    <section id="ecosystem" className="relative border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[300px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.ecosystem.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.ecosystem.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[700px] self-end">
            {s(t.ecosystem.sub)}
          </p>
        </div>

        <div className="panel p-4 lg:p-6 overflow-x-auto">
          <div className="flex flex-wrap gap-x-5 gap-y-2 mb-4 text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--ink-mute)]">
            {(["protocol", "app", "infra", "builder"] as EcoNodeType[]).map((tp) => (
              <span key={tp} className="flex items-center gap-1.5" style={{ color: TYPE_COLOR[tp] }}>
                <span className="dot" style={{ background: TYPE_COLOR[tp] }} />
                {s(t.ecosystem.legend[tp])}
              </span>
            ))}
            <span className="ml-auto italic-serif text-[var(--ink-mute)] normal-case">
              {s(t.ecosystem.instructions)}
            </span>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto min-w-[800px]">
            {/* Edges */}
            {ECO_EDGES.map((e) => {
              const a = ECO_NODES.find((n) => n.id === e.from);
              const b = ECO_NODES.find((n) => n.id === e.to);
              if (!a || !b) return null;
              const A = xy(a);
              const B = xy(b);
              const isActive = edgesOf.has(`${e.from}→${e.to}`);
              return (
                <line
                  key={`${e.from}-${e.to}`}
                  x1={A.x}
                  y1={A.y}
                  x2={B.x}
                  y2={B.y}
                  stroke={isActive ? "var(--accent)" : "var(--line)"}
                  strokeWidth={isActive ? 1.4 : 0.7}
                  strokeOpacity={isActive ? 1 : active ? 0.25 : 0.7}
                />
              );
            })}

            {/* Nodes */}
            {ECO_NODES.map((n) => {
              const P = xy(n);
              const inFocus = !active || neighborIds.has(n.id);
              const isActive = active === n.id;
              const c = TYPE_COLOR[n.type];
              return (
                <g
                  key={n.id}
                  onClick={() => setActive(active === n.id ? null : n.id)}
                  style={{ cursor: "pointer" }}
                  opacity={inFocus ? 1 : 0.32}
                >
                  <circle
                    cx={P.x}
                    cy={P.y}
                    r={isActive ? 14 : 9}
                    fill={c}
                    fillOpacity={isActive ? 0.22 : 0.12}
                    stroke={c}
                    strokeWidth={isActive ? 1.6 : 1.1}
                  />
                  <text
                    x={P.x + 14}
                    y={P.y + 4}
                    fontFamily="var(--font-mono)"
                    fontSize="11"
                    fill={isActive ? "var(--ink)" : "var(--ink-soft)"}
                  >
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Active node details */}
          {active && (() => {
            const n = ECO_NODES.find((x) => x.id === active);
            if (!n) return null;
            const ins = ECO_EDGES.filter((e) => e.to === active).map((e) => e.from);
            const outs = ECO_EDGES.filter((e) => e.from === active).map((e) => e.to);
            return (
              <div className="panel-soft mt-5 p-5 grid sm:grid-cols-3 gap-5">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase mb-1.5" style={{ color: TYPE_COLOR[n.type] }}>
                    {s(t.ecosystem.legend[n.type])}
                  </div>
                  <div className="font-display text-[18px]">{n.label}</div>
                  <p className="text-[13px] text-[var(--ink-soft)] mt-2">{lang === "zh" ? n.blurb.zh : n.blurb.en}</p>
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase mb-1.5 text-[var(--ink-mute)]">
                    {lang === "zh" ? "依赖于" : "Depends on"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {outs.map((id) => (
                      <button
                        key={id}
                        className="chip cursor-pointer hover:border-[var(--accent)]"
                        onClick={() => setActive(id)}
                      >
                        {ECO_NODES.find((x) => x.id === id)?.label ?? id}
                      </button>
                    ))}
                    {outs.length === 0 && <span className="text-[12px] text-[var(--ink-mute)] italic-serif">—</span>}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase mb-1.5 text-[var(--ink-mute)]">
                    {lang === "zh" ? "被依赖" : "Depended on by"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ins.map((id) => (
                      <button
                        key={id}
                        className="chip cursor-pointer hover:border-[var(--accent)]"
                        onClick={() => setActive(id)}
                      >
                        {ECO_NODES.find((x) => x.id === id)?.label ?? id}
                      </button>
                    ))}
                    {ins.length === 0 && <span className="text-[12px] text-[var(--ink-mute)] italic-serif">—</span>}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
