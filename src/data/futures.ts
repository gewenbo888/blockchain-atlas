import type { FutureBand } from "./types";

const YEARS = [2024, 2025, 2026, 2027, 2028, 2029, 2030];

export const FUTURE_BANDS: FutureBand[] = [
  {
    id: "scaling",
    title: { en: "Scaling — effective L2 TPS", zh: "扩容——L2 有效 TPS" },
    axis: { en: "Year", zh: "年份" },
    unit: { en: "TPS", zh: "TPS" },
    years: YEARS,
    optimistic: [400, 1500, 6000, 18000, 45000, 90000, 160000],
    baseline: [400, 900, 2200, 5500, 11000, 20000, 35000],
    pessimistic: [400, 700, 1100, 1700, 2400, 3300, 4500],
    assumption: {
      en: "Proof-generation cost continues to fall ≥2× per year and EIP-4844 follow-ons (full Danksharding) ship before 2028.",
      zh: "证明生成成本每年下降 ≥2 倍，且 EIP-4844 的后续（完整 Danksharding）在 2028 前上线。",
    },
    flip: {
      en: "If completion of Danksharding slips past 2028 OR proof-cost curves stall, baseline collapses to pessimistic.",
      zh: "如果 Danksharding 完成被推迟到 2028 之后，或证明成本曲线停滞，‘基线’会向‘悲观’坍缩。",
    },
  },
  {
    id: "privacy",
    title: { en: "Privacy adoption — % of L2 value in shielded form", zh: "隐私采用——L2 上以屏蔽形式存在的价值占比" },
    axis: { en: "Year", zh: "年份" },
    unit: { en: "%", zh: "%" },
    years: YEARS,
    optimistic: [0.4, 1.5, 5, 14, 28, 45, 60],
    baseline: [0.4, 1.0, 2.5, 6, 12, 22, 35],
    pessimistic: [0.4, 0.8, 1.4, 2.4, 3.6, 5, 7],
    assumption: {
      en: "Compliance UX matures (selective disclosure + traveling viewing keys) and at least one major institution pilots a shielded settlement leg.",
      zh: "合规 UX 成熟（选择性披露 + 可携视图密钥），且至少一家大型机构试点屏蔽结算路径。",
    },
    flip: {
      en: "A high-profile sanctions enforcement action against a major shielded protocol pulls baseline toward pessimistic.",
      zh: "对一个主流屏蔽协议的高曝光制裁会把‘基线’拉向‘悲观’。",
    },
  },
  {
    id: "ai",
    title: { en: "AI × chain — % of on-chain transactions initiated by autonomous agents", zh: "AI × 链——由自治代理发起的链上交易占比" },
    axis: { en: "Year", zh: "年份" },
    unit: { en: "%", zh: "%" },
    years: YEARS,
    optimistic: [1, 4, 12, 28, 45, 60, 72],
    baseline: [1, 3, 8, 18, 30, 42, 52],
    pessimistic: [1, 2, 4, 6, 9, 13, 17],
    assumption: {
      en: "Agent-grade signing UX (passkey-bound session keys + per-action policy proofs) ships at scale; agent reputation systems exist.",
      zh: "代理级签名 UX（与 passkey 绑定的会话密钥 + 每动作策略证明）规模化上线；代理信誉系统出现。",
    },
    flip: {
      en: "A coordinated agent-led economic incident triggers blanket throttling at the wallet/RPC layer.",
      zh: "一次由代理协同发起的经济事件，触发钱包/RPC 层的整体限速。",
    },
  },
];
