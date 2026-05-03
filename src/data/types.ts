export type Bilingual = { en: string; zh: string };

export type Era = "genesis" | "platform" | "defi" | "scaling" | "zk" | "future";

export type TimelineEvent = {
  id: string;
  date: string; // YYYY or YYYY-MM
  era: Era;
  title: Bilingual;
  innovation: Bilingual;
  cause: Bilingual;
  impact: Bilingual;
};

export type LayerId = "consensus" | "contract" | "scaling" | "privacy";

export type LayerCell = {
  id: string;
  layer: LayerId;
  name: Bilingual;
  year: string;
  era: Era;
  solves: Bilingual;
  leaves: Bilingual;
  example: Bilingual;
};

export type ProtocolClass = "l1" | "l2" | "privacy" | "app";

export type Protocol = {
  id: string;
  name: string;
  cls: ProtocolClass;
  consensus: Bilingual;
  effectiveTps: number;
  finality: Bilingual;
  decentralization: number;
  scalability: number;
  security: number;
  privacy: number;
  notes: Bilingual;
};

export type ZKScheme = {
  id: string;
  name: string;
  what: Bilingual;
  tradeoffs: Bilingual;
  where: Bilingual;
  retired: Bilingual;
};

export type EcoNodeType = "protocol" | "app" | "builder" | "infra";

export type EcoNode = {
  id: string;
  label: string;
  type: EcoNodeType;
  blurb: Bilingual;
  /** Position in 0..1 normalized space (we map to viewBox at render time) */
  x: number;
  y: number;
};

export type EcoEdge = { from: string; to: string };

export type FutureBand = {
  id: string;
  title: Bilingual;
  axis: { en: string; zh: string };
  unit: { en: string; zh: string };
  /** Three series: optimistic, baseline, pessimistic — values aligned with `years` */
  years: number[];
  optimistic: number[];
  baseline: number[];
  pessimistic: number[];
  assumption: Bilingual;
  flip: Bilingual;
};

export type PsyFlowStep = {
  k: "deposit" | "transfer" | "withdraw";
  name: Bilingual;
  onchain: Bilingual;
  offchain: Bilingual;
  proof: Bilingual;
};
