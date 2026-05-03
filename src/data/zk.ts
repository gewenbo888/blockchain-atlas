import type { ZKScheme } from "./types";

export const ZK_SCHEMES: ZKScheme[] = [
  {
    id: "groth16",
    name: "Groth16 (zk-SNARK)",
    what: {
      en: "Smallest proofs (~200B) and fastest verification (constant). Pre-quantum security; requires a circuit-specific trusted setup ceremony.",
      zh: "最小证明（约 200B）与最快验证（常数时间）。前量子安全；每个电路需要一次受信任设置仪式。",
    },
    tradeoffs: {
      en: "Trusted setup per circuit; circuit changes mean a new ceremony.",
      zh: "每个电路一次受信任设置；电路改动意味着重新做仪式。",
    },
    where: {
      en: "Zcash Sapling, original Tornado Cash, many fixed-circuit verifiers.",
      zh: "Zcash Sapling、早期 Tornado Cash、许多固定电路的链上验证器。",
    },
    retired: { en: "Honest verifier; broadcast-time witness availability.", zh: "诚实验证者；见证在广播时的可见性。" },
  },
  {
    id: "plonk",
    name: "PLONK / PLONKish",
    what: {
      en: "Universal SNARK with a single setup that supports any circuit up to a fixed size. Custom gates, lookups, and recursive composition.",
      zh: "通用 SNARK，单次设置即可支持任意大小受限的电路。支持自定义门、lookup 与递归组合。",
    },
    tradeoffs: {
      en: "Universal trusted setup; larger proof and verification cost than Groth16.",
      zh: "通用受信任设置；证明与验证成本大于 Groth16。",
    },
    where: {
      en: "zkSync Era, Aztec, halo2-based provers.",
      zh: "zkSync Era、Aztec、基于 halo2 的证明器。",
    },
    retired: { en: "Per-circuit ceremonies.", zh: "‘每电路一仪式’的设置假设。" },
  },
  {
    id: "stark",
    name: "STARKs",
    what: {
      en: "Hash-based, transparent (no trusted setup), post-quantum. Larger proofs than SNARKs but provers are faster on big circuits.",
      zh: "基于哈希、透明（无受信任设置）、抗量子。证明体积大于 SNARK，但在大电路上证明器更快。",
    },
    tradeoffs: {
      en: "Larger proofs and higher verification cost on-chain; fewer verifiers in production EVM than SNARK families.",
      zh: "证明更大、链上验证更贵；生产 EVM 的验证器数量少于 SNARK 系。",
    },
    where: {
      en: "Starknet, Polygon Miden, RISC Zero.",
      zh: "Starknet、Polygon Miden、RISC Zero。",
    },
    retired: { en: "Trusted setup; quantum-vulnerable assumptions.", zh: "受信任设置；与量子相关的假设。" },
  },
  {
    id: "halo2",
    name: "Halo / Halo2 (recursive PLONKish)",
    what: {
      en: "PLONKish proofs that can verify other proofs of themselves — recursion without a separate verifier circuit.",
      zh: "可以校验其他同类型证明的 PLONKish 证明——无需独立的验证器电路即可递归。",
    },
    tradeoffs: { en: "Engineering complexity; lookup-table sizing for verifier circuits.", zh: "工程复杂；验证器电路的 lookup 表规模需要权衡。" },
    where: { en: "Zcash Orchard, Scroll, Pluto.", zh: "Zcash Orchard、Scroll、Pluto。" },
    retired: { en: "Single-shot proofs as the only deployment model.", zh: "‘单次证明’作为唯一部署模式的限制。" },
  },
  {
    id: "ringsig",
    name: "Ring signatures (related primitive)",
    what: {
      en: "Cryptographic primitive that proves the signer is one of a fixed set without revealing which. Predates ZK in privacy use.",
      zh: "一种密码原语：证明签名者属于某个固定集合，但不揭示具体是谁。在隐私应用中早于 ZK。",
    },
    tradeoffs: { en: "Anonymity set bounded by ring size; no general computation.", zh: "匿名集受限于 ring 大小；不支持通用计算。" },
    where: { en: "Monero, MimbleWimble (related).", zh: "Monero、MimbleWimble（相近思路）。" },
    retired: { en: "Sender identifiability for the specific ring.", zh: "‘特定 ring 内’的发送者身份可识别性。" },
  },
];
