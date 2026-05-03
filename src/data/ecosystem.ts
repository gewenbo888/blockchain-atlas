import type { EcoEdge, EcoNode } from "./types";

/* Layout: x,y in 0..1 normalized space. Roughly groups protocols / apps / infra / builders. */

export const ECO_NODES: EcoNode[] = [
  // L1s — left column
  { id: "btc", label: "Bitcoin", type: "protocol", x: 0.06, y: 0.18, blurb: { en: "Monetary base.", zh: "货币底层。" } },
  { id: "eth", label: "Ethereum", type: "protocol", x: 0.18, y: 0.5, blurb: { en: "Programmable settlement.", zh: "可编程结算层。" } },
  { id: "sol", label: "Solana", type: "protocol", x: 0.06, y: 0.78, blurb: { en: "High-throughput L1.", zh: "高吞吐 L1。" } },
  { id: "cosmos", label: "Cosmos / IBC", type: "protocol", x: 0.06, y: 0.42, blurb: { en: "App-chain ecosystem.", zh: "应用链生态。" } },

  // L2s — middle column
  { id: "arb", label: "Arbitrum", type: "protocol", x: 0.34, y: 0.32, blurb: { en: "Optimistic rollup.", zh: "Optimistic Rollup。" } },
  { id: "op", label: "OP Stack", type: "protocol", x: 0.34, y: 0.45, blurb: { en: "Modular optimistic rollup.", zh: "模块化 Optimistic Rollup。" } },
  { id: "zksync", label: "zkSync", type: "protocol", x: 0.34, y: 0.6, blurb: { en: "Production ZK-EVM.", zh: "生产级 ZK-EVM。" } },
  { id: "scroll", label: "Scroll", type: "protocol", x: 0.34, y: 0.72, blurb: { en: "Bytecode-equivalent ZK-EVM.", zh: "字节码等价 ZK-EVM。" } },
  { id: "starknet", label: "Starknet", type: "protocol", x: 0.34, y: 0.85, blurb: { en: "Cairo ZK rollup.", zh: "Cairo ZK Rollup。" } },

  // Privacy — right of L2 column
  { id: "zcash", label: "Zcash", type: "protocol", x: 0.55, y: 0.18, blurb: { en: "Original shielded pool.", zh: "屏蔽池起点。" } },
  { id: "aztec", label: "Aztec", type: "protocol", x: 0.55, y: 0.32, blurb: { en: "Programmable privacy.", zh: "可编程隐私。" } },
  { id: "psy", label: "Psy Protocol", type: "protocol", x: 0.62, y: 0.5, blurb: { en: "ZK bridge & privacy layer.", zh: "ZK 跨链桥与隐私层。" } },

  // Infra
  { id: "celestia", label: "Celestia", type: "infra", x: 0.5, y: 0.7, blurb: { en: "Modular DA.", zh: "模块化数据可用性。" } },
  { id: "eigenlayer", label: "EigenLayer", type: "infra", x: 0.5, y: 0.83, blurb: { en: "Restaking.", zh: "再质押。" } },
  { id: "ipfs", label: "IPFS / Filecoin", type: "infra", x: 0.78, y: 0.78, blurb: { en: "Decentralized storage.", zh: "去中心化存储。" } },

  // Apps
  { id: "uniswap", label: "Uniswap", type: "app", x: 0.78, y: 0.3, blurb: { en: "AMM DEX.", zh: "AMM 交易所。" } },
  { id: "aave", label: "Aave", type: "app", x: 0.78, y: 0.4, blurb: { en: "Lending market.", zh: "借贷市场。" } },
  { id: "lido", label: "Lido", type: "app", x: 0.78, y: 0.5, blurb: { en: "Liquid staking.", zh: "流动性质押。" } },
  { id: "opensea", label: "OpenSea / Blur", type: "app", x: 0.92, y: 0.3, blurb: { en: "NFT markets.", zh: "NFT 市场。" } },
  { id: "lens", label: "Farcaster / Lens", type: "app", x: 0.92, y: 0.42, blurb: { en: "Social protocols.", zh: "社交协议。" } },
  { id: "worldcoin", label: "World", type: "app", x: 0.92, y: 0.55, blurb: { en: "Proof of personhood.", zh: "人格证明。" } },

  // Builders
  { id: "ef", label: "Ethereum Foundation", type: "builder", x: 0.18, y: 0.32, blurb: { en: "Stewards Ethereum protocol research.", zh: "以太坊协议研究的看护方。" } },
  { id: "matter", label: "Matter Labs", type: "builder", x: 0.22, y: 0.6, blurb: { en: "Builds zkSync.", zh: "zkSync 的开发方。" } },
  { id: "scroll-team", label: "Scroll team", type: "builder", x: 0.22, y: 0.72, blurb: { en: "Builds Scroll.", zh: "Scroll 的开发方。" } },
  { id: "aztec-team", label: "Aztec Labs", type: "builder", x: 0.5, y: 0.32, blurb: { en: "Builds Aztec.", zh: "Aztec 的开发方。" } },
  { id: "psy-team", label: "Psy Labs", type: "builder", x: 0.62, y: 0.4, blurb: { en: "Builds Psy Protocol.", zh: "Psy 协议的开发方。" } },
];

export const ECO_EDGES: EcoEdge[] = [
  // L2s settle to Ethereum
  { from: "arb", to: "eth" },
  { from: "op", to: "eth" },
  { from: "zksync", to: "eth" },
  { from: "scroll", to: "eth" },
  { from: "starknet", to: "eth" },

  // Privacy chains settle / live near Ethereum
  { from: "aztec", to: "eth" },

  // Apps run on chains
  { from: "uniswap", to: "eth" },
  { from: "uniswap", to: "arb" },
  { from: "uniswap", to: "op" },
  { from: "aave", to: "eth" },
  { from: "aave", to: "arb" },
  { from: "lido", to: "eth" },
  { from: "opensea", to: "eth" },
  { from: "opensea", to: "sol" },
  { from: "lens", to: "op" },
  { from: "worldcoin", to: "op" },

  // Infra
  { from: "arb", to: "celestia" },
  { from: "op", to: "celestia" },
  { from: "op", to: "eigenlayer" },
  { from: "opensea", to: "ipfs" },

  // Builders → protocols
  { from: "ef", to: "eth" },
  { from: "matter", to: "zksync" },
  { from: "scroll-team", to: "scroll" },
  { from: "aztec-team", to: "aztec" },
  { from: "psy-team", to: "psy" },

  // Psy connects across chains
  { from: "psy", to: "eth" },
  { from: "psy", to: "arb" },
  { from: "psy", to: "op" },
  { from: "psy", to: "zksync" },
  { from: "psy", to: "scroll" },
  { from: "psy", to: "btc" },
  { from: "psy", to: "sol" },

  // IBC zone (illustrative)
  { from: "cosmos", to: "celestia" },
];
