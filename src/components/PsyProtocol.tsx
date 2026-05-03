"use client";

import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { PSY_ARCHITECTURE, PSY_FLOWS, PSY_NOTES, PSY_PROBLEM, PSY_VS_BRIDGES } from "@/data/psy";

export function PsyProtocol() {
  const { t, s, lang } = useLang();
  const [activeFlow, setActiveFlow] = useState<"deposit" | "transfer" | "withdraw">("deposit");
  const flow = PSY_FLOWS.find((f) => f.k === activeFlow)!;

  return (
    <section id="psy" className="relative border-t border-[var(--line)] bg-[var(--bg-soft)]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[300px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.psy.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.psy.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[700px] self-end">
            {s(t.psy.sub)}
          </p>
        </div>

        {/* Architecture overview */}
        <div className="mb-10">
          <SectionHeader index="01" title={s(t.psy.sections.arch)} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
            {PSY_ARCHITECTURE.map((c, i) => (
              <div key={c.id} className="bg-[var(--panel)] p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-mute)]">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span className="dot" style={{ background: "var(--era-zk)" }} />
                </div>
                <h3 className="font-display text-[16px] tracking-tight mb-2">
                  {lang === "zh" ? c.name.zh : c.name.en}
                </h3>
                <p className="text-[13px] leading-[1.55] text-[var(--ink-soft)]">
                  {lang === "zh" ? c.role.zh : c.role.en}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ZK verification + cross-chain explainer */}
        <div className="grid lg:grid-cols-2 gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden mb-10">
          <div className="bg-[var(--panel)] p-6 lg:p-8">
            <SectionHeader index="02" title={s(t.psy.sections.zk)} compact />
            <p className="text-[14px] leading-[1.7] text-[var(--ink-soft)] mt-3">
              {lang === "zh"
                ? "每一笔屏蔽交易在客户端生成一份证明：‘我拥有树中的某张票据；我没有重复花费；面额守恒；输出票据被正确再随机化。’ 多笔交易被聚合为单一递归证明（每区块一份）。这份递归证明随后在每条受支持链的‘验证合约’上被核验。一份证明，统一规范，多链复用。"
                : "Each shielded transaction generates a client-side proof: 'I own a note in the tree; I am not double-spending; value is conserved; output notes are correctly re-randomized.' Per-transaction proofs are aggregated into a single recursive proof per block. That recursive proof is then verified by the 'verifier contract' on each supported chain. One proof. Uniform spec. Many chains."}
            </p>
            <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--ink-mute)] mt-5 mb-2">
              {lang === "zh" ? "公共输入" : "Public inputs"}
            </div>
            <ul className="text-[13px] leading-[1.6] text-[var(--ink-soft)] space-y-1.5">
              <li>· state-root<sub className="font-mono">before</sub></li>
              <li>· state-root<sub className="font-mono">after</sub></li>
              <li>· {lang === "zh" ? "空字符列表（已花票据）" : "list of nullifiers (spent notes)"}</li>
              <li>· {lang === "zh" ? "新承诺列表（新票据）" : "list of new commitments (new notes)"}</li>
              <li>· {lang === "zh" ? "公开支付（仅取款时）" : "public payouts (withdrawals only)"}</li>
            </ul>
          </div>

          <div className="bg-[var(--panel)] p-6 lg:p-8">
            <SectionHeader index="03" title={s(t.psy.sections.cross)} compact />
            <p className="text-[14px] leading-[1.7] text-[var(--ink-soft)] mt-3">
              {lang === "zh"
                ? "每条受支持链上有一份验证合约（Solidity / Move / Cairo / Bitcoin Script-extension 形式因链而异），它持有一份硬编码的‘验证密钥’。Psy 不预设‘消息总线’或‘签名委员会’；同一种递归证明形态在每条链上被分别校验。Psy 通过证明把状态在各链之间携带，而不是通过签名。"
                : "Every supported chain holds a verifier contract (Solidity / Move / Cairo / Bitcoin Script-extension, depending on the chain) with a hard-coded verification key. Psy assumes no 'message bus' or 'signing committee'; the same recursive proof shape is verified on each chain separately. State travels across chains carried by proofs, not by signatures."}
            </p>
            <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--ink-mute)] mt-5 mb-2">
              {lang === "zh" ? "结论" : "Consequence"}
            </div>
            <p className="text-[13.5px] leading-[1.6] italic-serif text-[var(--accent)]">
              {lang === "zh"
                ? "桥不是基础设施。桥是证明。"
                : "The bridge is not infrastructure. The bridge is the proof."}
            </p>
          </div>
        </div>

        {/* Flow diagram */}
        <div className="mb-10">
          <SectionHeader index="04" title={s(t.psy.sections.flows)} />

          {/* Flow tabs */}
          <div className="flex flex-wrap gap-2 mb-5">
            {(["deposit", "transfer", "withdraw"] as const).map((k) => {
              const active = activeFlow === k;
              return (
                <button
                  key={k}
                  onClick={() => setActiveFlow(k)}
                  className={`chip cursor-pointer ${active ? "" : "opacity-50"}`}
                  style={active ? { color: "var(--era-zk)", borderColor: "var(--era-zk)" } : undefined}
                >
                  {s(t.psy.flowSteps[k])}
                </button>
              );
            })}
          </div>

          {/* Flow visualization */}
          <div className="panel p-6 lg:p-8 mb-5">
            <FlowDiagram which={activeFlow} lang={lang} />
          </div>

          {/* Flow detail */}
          <div className="grid md:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
            <FlowField
              label={s(t.psy.flowFields.onchain)}
              text={lang === "zh" ? flow.onchain.zh : flow.onchain.en}
              color="var(--accent)"
            />
            <FlowField
              label={s(t.psy.flowFields.offchain)}
              text={lang === "zh" ? flow.offchain.zh : flow.offchain.en}
              color="var(--era-zk)"
            />
            <FlowField
              label={s(t.psy.flowFields.proof)}
              text={lang === "zh" ? flow.proof.zh : flow.proof.en}
              color="var(--good)"
            />
          </div>
        </div>

        {/* Versus traditional bridges */}
        <div className="mb-10">
          <SectionHeader index="05" title={s(t.psy.sections.compare)} />
          <div className="panel overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="text-left font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-mute)]">
                  <th className="px-5 py-3 font-normal w-[180px]">
                    {lang === "zh" ? "维度" : "Axis"}
                  </th>
                  <th className="px-5 py-3 font-normal text-[var(--ink-soft)]">
                    {lang === "zh" ? "传统跨链桥" : "Traditional bridge"}
                  </th>
                  <th className="px-5 py-3 font-normal" style={{ color: "var(--era-zk)" }}>
                    Psy
                  </th>
                </tr>
              </thead>
              <tbody>
                {PSY_VS_BRIDGES.map((row) => (
                  <tr key={row.axis.en} className="border-t border-[var(--line)]">
                    <td className="px-5 py-4 font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink)]">
                      {lang === "zh" ? row.axis.zh : row.axis.en}
                    </td>
                    <td className="px-5 py-4 text-[var(--ink-soft)] leading-[1.55]">
                      {lang === "zh" ? row.traditional.zh : row.traditional.en}
                    </td>
                    <td className="px-5 py-4 text-[var(--ink)] leading-[1.55]" style={{ borderLeft: "1px solid var(--era-zk)", borderLeftStyle: "dashed" }}>
                      {lang === "zh" ? row.psy.zh : row.psy.en}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* What it solves + why different + position */}
        <div className="grid lg:grid-cols-2 gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
          <div className="bg-[var(--panel)] p-6 lg:p-8">
            <SectionHeader index="06" title={s(t.psy.problemTitle)} compact />
            <p className="text-[14px] leading-[1.7] text-[var(--ink-soft)] mt-3 font-serif">
              {lang === "zh" ? PSY_PROBLEM.zh : PSY_PROBLEM.en}
            </p>
          </div>
          <div className="bg-[var(--panel)] p-6 lg:p-8">
            <SectionHeader index="07" title={s(t.psy.notesTitle)} compact />
            <ul className="space-y-3 mt-3">
              {PSY_NOTES.map((note, i) => (
                <li key={i} className="flex gap-3">
                  <span className="font-mono text-[10px] tabular text-[var(--era-zk)] mt-1.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[13.5px] leading-[1.6] text-[var(--ink-soft)] font-serif italic-serif">
                    {lang === "zh" ? note.zh : note.en}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ index, title, compact }: { index: string; title: string; compact?: boolean }) {
  return (
    <div className={`flex items-baseline gap-3 ${compact ? "" : "mb-5"}`}>
      <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--era-zk)]">
        {index}
      </span>
      <h3 className="font-display text-[20px] lg:text-[22px] tracking-tight">{title}</h3>
    </div>
  );
}

function FlowField({ label, text, color }: { label: string; text: string; color: string }) {
  return (
    <div className="bg-[var(--panel)] p-5 lg:p-6">
      <div className="font-mono text-[10px] tracking-[0.16em] uppercase mb-2" style={{ color }}>
        {label}
      </div>
      <p className="text-[13px] leading-[1.6] text-[var(--ink-soft)]">{text}</p>
    </div>
  );
}

function FlowDiagram({
  which,
  lang,
}: {
  which: "deposit" | "transfer" | "withdraw";
  lang: "en" | "zh";
}) {
  const W = 880;
  const H = 200;
  const labels = {
    chainX: lang === "zh" ? "源链" : "Chain X",
    chainY: lang === "zh" ? "目标链" : "Chain Y",
    psy: "Psy",
    user: lang === "zh" ? "用户钱包" : "User wallet",
    verifier: lang === "zh" ? "验证合约" : "Verifier",
    proof: lang === "zh" ? "递归证明 π" : "recursive proof π",
    note: lang === "zh" ? "票据" : "note",
    spent: lang === "zh" ? "已花" : "spent",
    payout: lang === "zh" ? "公开支付" : "public payout",
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
      {/* Lanes */}
      <text x="20" y="30" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="2" fill="var(--ink-mute)">
        {labels.chainX.toUpperCase()}
      </text>
      <text x="20" y="100" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="2" fill="var(--era-zk)">
        PSY
      </text>
      <text x="20" y="170" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="2" fill="var(--ink-mute)">
        {labels.chainY.toUpperCase()}
      </text>

      {/* Lane lines */}
      <line x1="120" y1="30" x2={W - 20} y2="30" stroke="var(--line)" />
      <line x1="120" y1="100" x2={W - 20} y2="100" stroke="var(--era-zk)" strokeOpacity="0.4" />
      <line x1="120" y1="170" x2={W - 20} y2="170" stroke="var(--line)" />

      {/* Boxes */}
      <Box x={140} y={15} w={150} h={30} label={labels.user} color="var(--accent)" />
      <Box x={140} y={85} w={150} h={30} label={labels.psy + " · " + labels.note} color="var(--era-zk)" />
      <Box x={140} y={155} w={150} h={30} label={labels.user} color="var(--accent)" />

      {which === "deposit" && (
        <>
          {/* User → ChainX verifier */}
          <Box x={400} y={15} w={170} h={30} label={labels.verifier + " · X"} color="var(--ink-soft)" />
          <Arrow x1={290} y1={30} x2={400} y2={30} text="value→" lang={lang} />
          <Arrow x1={485} y1={45} x2={485} y2={85} text="commit" />
          <Box x={400} y={85} w={170} h={30} label={lang === "zh" ? "Psy 状态根 ↑" : "Psy state root ↑"} color="var(--era-zk)" />
        </>
      )}

      {which === "transfer" && (
        <>
          <Box x={350} y={85} w={170} h={30} label={labels.proof} color="var(--era-zk)" />
          <Arrow x1={290} y1={100} x2={350} y2={100} text="prove" />
          <Box x={580} y={85} w={150} h={30} label={lang === "zh" ? "Psy 节点·区块" : "Psy node · block"} color="var(--era-zk)" />
          <Arrow x1={520} y1={100} x2={580} y2={100} text="aggregate" />
          <Arrow x1={655} y1={85} x2={655} y2={45} text="verify ↑" />
          <Arrow x1={655} y1={115} x2={655} y2={155} text="verify ↓" />
          <Box x={580} y={15} w={150} h={30} label={labels.verifier + " · X"} color="var(--ink-soft)" />
          <Box x={580} y={155} w={150} h={30} label={labels.verifier + " · Y"} color="var(--ink-soft)" />
        </>
      )}

      {which === "withdraw" && (
        <>
          <Box x={350} y={85} w={170} h={30} label={labels.proof + " · " + labels.spent} color="var(--era-zk)" />
          <Arrow x1={290} y1={100} x2={350} y2={100} text="prove" />
          <Arrow x1={520} y1={115} x2={580} y2={155} text="payout ↘" />
          <Box x={580} y={155} w={170} h={30} label={labels.verifier + " · Y"} color="var(--ink-soft)" />
          <Arrow x1={665} y1={185} x2={665} y2={170} text={labels.payout} />
          <Box x={580} y={15} w={170} h={30} label={lang === "zh" ? "（不依赖源链）" : "(source chain not used)"} color="var(--ink-mute)" dim />
        </>
      )}
    </svg>
  );
}

function Box({
  x,
  y,
  w,
  h,
  label,
  color,
  dim,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  color: string;
  dim?: boolean;
}) {
  return (
    <g opacity={dim ? 0.45 : 1}>
      <rect x={x} y={y} width={w} height={h} rx="4" fill="var(--panel-soft)" stroke={color} strokeWidth="1.2" />
      <text
        x={x + w / 2}
        y={y + h / 2 + 4}
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fill={color}
      >
        {label}
      </text>
    </g>
  );
}

function Arrow({
  x1,
  y1,
  x2,
  y2,
  text,
  lang,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  text: string;
  lang?: "en" | "zh";
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);
  const ux = dx / len;
  const uy = dy / len;
  const headBack = 8;
  const hx = x2 - headBack * ux;
  const hy = y2 - headBack * uy;
  const perpX = -uy * 4;
  const perpY = ux * 4;

  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--accent)" strokeWidth="1.2" />
      <polygon
        points={`${x2},${y2} ${hx + perpX},${hy + perpY} ${hx - perpX},${hy - perpY}`}
        fill="var(--accent)"
      />
      <text
        x={(x1 + x2) / 2}
        y={(y1 + y2) / 2 - 6}
        textAnchor="middle"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill="var(--ink-soft)"
      >
        {text}
      </text>
    </g>
  );
}
