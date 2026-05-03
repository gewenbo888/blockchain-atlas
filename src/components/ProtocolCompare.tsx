"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { PROTOCOLS } from "@/data/protocols";
import type { Protocol, ProtocolClass } from "@/data/types";

const CLASS_COLOR: Record<ProtocolClass, string> = {
  l1: "var(--era-platform)",
  l2: "var(--era-scaling)",
  privacy: "var(--era-zk)",
  app: "var(--accent)",
};

export function ProtocolCompare() {
  const { t, s, lang } = useLang();
  const [filter, setFilter] = useState<"all" | ProtocolClass>("all");
  const [selected, setSelected] = useState<string[]>(["eth", "zksync", "psy"]);
  const [sortKey, setSortKey] = useState<keyof Protocol | "tps">("decentralization");

  const visible = useMemo(() => {
    let list = filter === "all" ? PROTOCOLS : PROTOCOLS.filter((p) => p.cls === filter);
    list = [...list].sort((a, b) => {
      if (sortKey === "tps") return b.effectiveTps - a.effectiveTps;
      const av = (a as unknown as Record<string, number>)[sortKey] ?? 0;
      const bv = (b as unknown as Record<string, number>)[sortKey] ?? 0;
      return bv - av;
    });
    return list;
  }, [filter, sortKey]);

  function toggleSelect(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= 4 ? [...prev.slice(1), id] : [...prev, id],
    );
  }

  return (
    <section id="protocols" className="relative border-t border-[var(--line)] bg-[var(--bg-soft)]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[300px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.protocols.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.protocols.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[700px] self-end">
            {s(t.protocols.sub)}
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_460px] gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
          {/* Table */}
          <div className="bg-[var(--panel)] p-5 lg:p-6 overflow-x-auto">
            {/* Filter */}
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)]">
                {lang === "zh" ? "筛选" : "Filter"}
              </span>
              {(["all", "l1", "l2", "privacy"] as const).map((k) => (
                <button
                  key={k}
                  onClick={() => setFilter(k)}
                  className={`chip cursor-pointer ${filter === k ? "" : "opacity-50"}`}
                  style={
                    filter === k
                      ? {
                          color: k === "all" ? "var(--accent)" : CLASS_COLOR[k as ProtocolClass],
                          borderColor: k === "all" ? "var(--accent)" : CLASS_COLOR[k as ProtocolClass],
                        }
                      : undefined
                  }
                >
                  {k === "all" ? (lang === "zh" ? "全部" : "All") : s(t.protocols.classes[k as ProtocolClass])}
                </button>
              ))}

              <span className="ml-4 font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)]">
                {lang === "zh" ? "排序" : "Sort"}
              </span>
              {(
                [
                  ["decentralization", t.protocols.axes.decentralization],
                  ["scalability", t.protocols.axes.scalability],
                  ["security", t.protocols.axes.security],
                  ["privacy", t.protocols.axes.privacy],
                  ["tps", t.protocols.cols.tps],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  onClick={() => setSortKey(k as typeof sortKey)}
                  className={`chip cursor-pointer ${sortKey === k ? "" : "opacity-50"}`}
                  style={sortKey === k ? { color: "var(--accent)", borderColor: "var(--accent)" } : undefined}
                >
                  {s(label)}
                </button>
              ))}
            </div>

            <table className="w-full text-[12.5px]">
              <thead>
                <tr className="text-left font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-mute)]">
                  <th className="pb-3 font-normal pr-2">{s(t.protocols.cols.protocol)}</th>
                  <th className="pb-3 font-normal pr-2">{s(t.protocols.cols.type)}</th>
                  <th className="pb-3 font-normal pr-2">{s(t.protocols.cols.consensus)}</th>
                  <th className="pb-3 font-normal text-right tabular pr-2">{s(t.protocols.cols.tps)}</th>
                  <th className="pb-3 font-normal text-right pr-2">{s(t.protocols.cols.finality)}</th>
                  <th className="pb-3 font-normal text-right tabular">{s(t.protocols.axes.decentralization)}</th>
                  <th className="pb-3 font-normal text-right tabular">{s(t.protocols.axes.scalability)}</th>
                  <th className="pb-3 font-normal text-right tabular">{s(t.protocols.axes.security)}</th>
                  <th className="pb-3 font-normal text-right tabular">{s(t.protocols.axes.privacy)}</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((p) => {
                  const sel = selected.includes(p.id);
                  return (
                    <tr
                      key={p.id}
                      className={`border-t border-[var(--line)] cursor-pointer hover-row ${sel ? "bg-[rgba(0,210,255,0.04)]" : ""}`}
                      onClick={() => toggleSelect(p.id)}
                    >
                      <td className="py-3 pr-2">
                        <div className="font-display text-[14px] flex items-center gap-2">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${sel ? "" : "opacity-40"}`}
                            style={{ background: CLASS_COLOR[p.cls] }}
                          />
                          {p.name}
                        </div>
                      </td>
                      <td className="py-3 pr-2">
                        <span className="chip" style={{ color: CLASS_COLOR[p.cls], borderColor: CLASS_COLOR[p.cls] }}>
                          {s(t.protocols.classes[p.cls])}
                        </span>
                      </td>
                      <td className="py-3 pr-2 text-[var(--ink-soft)]">{lang === "zh" ? p.consensus.zh : p.consensus.en}</td>
                      <td className="py-3 pr-2 text-right tabular text-[var(--ink-soft)]">
                        {p.effectiveTps.toLocaleString()}
                      </td>
                      <td className="py-3 pr-2 text-right text-[var(--ink-soft)] text-[11.5px]">
                        {lang === "zh" ? p.finality.zh : p.finality.en}
                      </td>
                      <td className="py-3 text-right">
                        <Bar value={p.decentralization} />
                      </td>
                      <td className="py-3 text-right">
                        <Bar value={p.scalability} />
                      </td>
                      <td className="py-3 text-right">
                        <Bar value={p.security} />
                      </td>
                      <td className="py-3 text-right">
                        <Bar value={p.privacy} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--ink-mute)] mt-4">
              {lang === "zh" ? "点击行：在右侧雷达图中显示/隐藏（最多 4 个）。" : "Click a row: toggle in the radar (up to 4 shown)."}
            </div>
          </div>

          {/* Radar */}
          <div className="bg-[var(--panel-soft)] p-5 lg:p-6 flex flex-col items-center">
            <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-4">
              {lang === "zh" ? "雷达对比" : "Radar comparison"}
            </div>
            <RadarChart selected={selected} lang={lang} t={t.protocols.axes} />
            <div className="mt-5 grid grid-cols-2 gap-2 w-full">
              {selected.map((id) => {
                const p = PROTOCOLS.find((x) => x.id === id)!;
                return (
                  <div key={id} className="flex items-center gap-2 text-[12px]">
                    <span
                      className="inline-block w-3 h-1 rounded-full"
                      style={{ background: CLASS_COLOR[p.cls] }}
                    />
                    <span className="text-[var(--ink-soft)]">{p.name}</span>
                  </div>
                );
              })}
            </div>
            {/* Notes for selected */}
            <div className="mt-6 w-full space-y-3 text-[12.5px] text-[var(--ink-soft)] leading-[1.55]">
              {selected.map((id) => {
                const p = PROTOCOLS.find((x) => x.id === id)!;
                return (
                  <div key={id} className="border-l-2 pl-3" style={{ borderColor: CLASS_COLOR[p.cls] }}>
                    <span className="font-display text-[13px] text-[var(--ink)]">{p.name}: </span>
                    {lang === "zh" ? p.notes.zh : p.notes.en}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Bar({ value }: { value: number }) {
  return (
    <div className="flex items-center justify-end gap-2">
      <div className="w-16 h-1.5 rounded-full bg-[var(--line)] overflow-hidden">
        <div className="h-full bg-[var(--ink)]" style={{ width: `${value}%` }} />
      </div>
      <span className="font-mono text-[11px] tabular text-[var(--ink-soft)] w-7 text-right">
        {value}
      </span>
    </div>
  );
}

function RadarChart({
  selected,
  lang,
  t,
}: {
  selected: string[];
  lang: "en" | "zh";
  t: { decentralization: { en: string; zh: string }; scalability: { en: string; zh: string }; security: { en: string; zh: string }; privacy: { en: string; zh: string } };
}) {
  const W = 380;
  const H = 380;
  const cx = W / 2;
  const cy = H / 2;
  const R = 130;
  const N = 4;
  const axes = [
    lang === "zh" ? t.decentralization.zh : t.decentralization.en,
    lang === "zh" ? t.scalability.zh : t.scalability.en,
    lang === "zh" ? t.security.zh : t.security.en,
    lang === "zh" ? t.privacy.zh : t.privacy.en,
  ];
  const angle = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / N;
  const point = (i: number, v: number) => {
    const r = (v / 100) * R;
    return [cx + r * Math.cos(angle(i)), cy + r * Math.sin(angle(i))];
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[380px]">
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <polygon
          key={f}
          points={Array.from({ length: N })
            .map((_, i) => {
              const r = R * f;
              return `${cx + r * Math.cos(angle(i))},${cy + r * Math.sin(angle(i))}`;
            })
            .join(" ")}
          fill="none"
          stroke="var(--line)"
          strokeWidth="0.8"
        />
      ))}
      {Array.from({ length: N }).map((_, i) => (
        <line
          key={i}
          x1={cx}
          y1={cy}
          x2={cx + R * Math.cos(angle(i))}
          y2={cy + R * Math.sin(angle(i))}
          stroke="var(--line)"
          strokeWidth="0.8"
        />
      ))}
      {axes.map((label, i) => {
        const r = R + 18;
        const x = cx + r * Math.cos(angle(i));
        const y = cy + r * Math.sin(angle(i));
        return (
          <text
            key={label}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily="var(--font-mono)"
            fontSize="10"
            letterSpacing="2"
            fill="var(--ink-mute)"
          >
            {label.toUpperCase()}
          </text>
        );
      })}
      {selected.map((id) => {
        const p = PROTOCOLS.find((x) => x.id === id);
        if (!p) return null;
        const c = CLASS_COLOR[p.cls];
        const pts = [p.decentralization, p.scalability, p.security, p.privacy].map((v, i) =>
          point(i, v),
        );
        return (
          <g key={id}>
            <polygon
              points={pts.map((pt) => `${pt[0]},${pt[1]}`).join(" ")}
              fill={c}
              fillOpacity="0.12"
              stroke={c}
              strokeWidth="1.4"
            />
            {pts.map((pt, i) => (
              <circle key={i} cx={pt[0]} cy={pt[1]} r="2.6" fill={c} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}
