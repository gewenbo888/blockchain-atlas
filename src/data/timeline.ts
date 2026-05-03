import type { TimelineEvent } from "./types";

export const TIMELINE: TimelineEvent[] = [
  {
    id: "satoshi-paper",
    date: "2008-10",
    era: "genesis",
    title: { en: "Bitcoin whitepaper", zh: "比特币白皮书" },
    innovation: {
      en: "First viable solution to the double-spend problem in an open, permissionless network — Nakamoto consensus over a Merkle-chained ledger secured by Hashcash-style PoW.",
      zh: "在开放、无需许可的网络中第一次可行地解决双重花费问题——基于 Hashcash 风格 PoW 的中本聪共识，构建在 Merkle 链结的账本之上。",
    },
    cause: {
      en: "The 2008 financial crisis re-opened a long-running cypherpunk question: can a settlement system exist without a trusted issuer?",
      zh: "2008 金融危机重新打开了一个赛博朋克老问题：能否存在一个不需要受信发行方的结算系统？",
    },
    impact: {
      en: "Created the entire field. Every later chain inherits the architectural shape (chain of blocks, signed transactions, public ledger).",
      zh: "造出了整个领域。后续每一条链都继承了它的架构形态（区块链、签名交易、公开账本）。",
    },
  },
  {
    id: "genesis-block",
    date: "2009-01",
    era: "genesis",
    title: { en: "Bitcoin genesis block", zh: "比特币创世区块" },
    innovation: {
      en: "First mined block (#0) with the Times headline embedded. Activates the network.",
      zh: "第一个被挖出的区块（#0），其中嵌入了《泰晤士报》头条。网络启动。",
    },
    cause: {
      en: "Implementation of the whitepaper.",
      zh: "白皮书的具体实现。",
    },
    impact: {
      en: "Zero-state trust experiment goes live; first 'monetary cryptocurrency' begins issuance schedule.",
      zh: "‘零状态信任实验’上线；第一份‘货币型加密资产’开始按表发行。",
    },
  },
  {
    id: "btc-pizza",
    date: "2010-05",
    era: "genesis",
    title: { en: "10,000 BTC for two pizzas", zh: "用 10,000 BTC 换两块比萨" },
    innovation: { en: "First documented commercial transaction with bitcoin.", zh: "比特币第一次有据可查的商业交易。" },
    cause: { en: "Voluntary economic experiment to attach a fiat price.", zh: "为了给比特币赋予法币价格的自发实验。" },
    impact: { en: "Marks the start of bitcoin's price discovery and 'currency' framing.", zh: "标志着比特币的价格发现与‘货币’叙事的起点。" },
  },
  {
    id: "ethereum-yp",
    date: "2014-04",
    era: "platform",
    title: { en: "Ethereum yellow paper", zh: "以太坊黄皮书" },
    innovation: {
      en: "A Turing-complete state machine on top of Nakamoto consensus — currency becomes a special case of computation.",
      zh: "在中本聪共识上构建了一台图灵完备的状态机——货币变成了计算的一个特例。",
    },
    cause: {
      en: "Bitcoin's scripting language was deliberately limited; programmable contracts required a new base layer.",
      zh: "比特币的脚本被故意限制；可编程合约需要新的基础层。",
    },
    impact: {
      en: "Enables every later DeFi, NFT, and rollup primitive. Defines the EVM as a de facto industry interface.",
      zh: "使后来的 DeFi、NFT、Rollup 原语成为可能。EVM 成为事实上的行业接口。",
    },
  },
  {
    id: "ethereum-launch",
    date: "2015-07",
    era: "platform",
    title: { en: "Ethereum mainnet launch", zh: "以太坊主网启动" },
    innovation: {
      en: "Live programmable smart-contract platform with Solidity as the dominant high-level language.",
      zh: "可编程智能合约平台正式上线，Solidity 成为主要高级语言。",
    },
    cause: { en: "Two years of research after the yellow paper.", zh: "黄皮书之后两年的研究工作。" },
    impact: {
      en: "Application-layer innovation moves to Ethereum; Bitcoin keeps its 'monetary base' role.",
      zh: "应用层创新迁移到以太坊；比特币保留‘货币基础’的角色。",
    },
  },
  {
    id: "the-dao",
    date: "2016-06",
    era: "platform",
    title: { en: "The DAO hack and fork", zh: "The DAO 被攻击与硬分叉" },
    innovation: {
      en: "First high-stakes governance event: the chain forks at the social layer to reverse a re-entrancy exploit.",
      zh: "第一次高风险治理事件：在社会层硬分叉以回滚重入攻击。",
    },
    cause: { en: "A reentrancy bug drained ~$60M of ETH from a DAO contract.", zh: "重入漏洞从 DAO 合约抽走约 6000 万美元 ETH。" },
    impact: {
      en: "Birth of Ethereum vs Ethereum Classic; doctrine 'code is law' weakens; smart-contract auditing becomes a discipline.",
      zh: "以太坊与以太坊经典的分裂诞生；‘代码即法律’开始松动；智能合约审计成为一门学科。",
    },
  },
  {
    id: "ico-boom",
    date: "2017-01",
    era: "platform",
    title: { en: "ICO era peaks", zh: "ICO 浪潮达到顶峰" },
    innovation: { en: "ERC-20 turns token issuance into a copy-paste primitive.", zh: "ERC-20 把代币发行变成可复制粘贴的原语。" },
    cause: {
      en: "Liquid token markets + global retail access produce a fundraising mechanism that bypasses traditional gatekeepers.",
      zh: "代币流动市场 + 全球零售渠道，产生了绕过传统看门人的融资机制。",
    },
    impact: {
      en: "Hundreds of billions raised, much of it to projects that never shipped; regulators take notice; norms tighten.",
      zh: "数千亿美元被募集，很多项目从未交付；监管开始关注；规范收紧。",
    },
  },
  {
    id: "uniswap-v1",
    date: "2018-11",
    era: "defi",
    title: { en: "Uniswap v1 — automated market maker", zh: "Uniswap v1——自动做市商" },
    innovation: {
      en: "Constant-product AMM (x·y=k). No order book. Liquidity provided by anyone, swaps executed by anyone, with deterministic price.",
      zh: "恒定乘积做市（x·y=k）。无订单簿。任何人都可以提供流动性，任何人都可以兑换，价格由公式决定。",
    },
    cause: {
      en: "Order-book DEXes failed to attract liquidity; AMMs solved the bootstrap problem.",
      zh: "订单簿 DEX 难以吸引流动性；AMM 解决了冷启动问题。",
    },
    impact: {
      en: "Becomes the dominant DEX architecture; foundation for Curve, Balancer, every v2/v3 generation.",
      zh: "成为 DEX 主导架构；Curve、Balancer 与所有 v2/v3 世代均建立其上。",
    },
  },
  {
    id: "defi-summer",
    date: "2020-06",
    era: "defi",
    title: { en: "DeFi Summer", zh: "DeFi 之夏" },
    innovation: {
      en: "Yield-farming + governance tokens (COMP, YFI, AAVE) wire incentives directly into protocol use.",
      zh: "流动性挖矿 + 治理代币（COMP、YFI、AAVE）把激励直接接入协议使用。",
    },
    cause: { en: "AMM liquidity + composability across protocols + ETH spare capacity post-2018 winter.", zh: "AMM 流动性 + 协议间可组合 + 2018 寒冬后 ETH 的空闲容量。" },
    impact: {
      en: "Total value locked crosses $10B in months; 'money legos' becomes the dominant developer framing.",
      zh: "TVL 在数月内突破 100 亿美元；‘货币乐高’成为主流开发者叙事。",
    },
  },
  {
    id: "nft-boom",
    date: "2021-03",
    era: "defi",
    title: { en: "NFT mainstream moment", zh: "NFT 进入主流" },
    innovation: {
      en: "ERC-721 + IPFS + on-chain provenance produces a primitive for non-fungible digital ownership at internet scale.",
      zh: "ERC-721 + IPFS + 链上来源记录，造出在互联网规模上‘非同质化数字所有权’的原语。",
    },
    cause: { en: "Beeple's $69M auction at Christie's; CryptoPunks + BAYC carry the cultural narrative.", zh: "Beeple 在佳士得 6900 万美元拍卖；CryptoPunks 与 BAYC 接住文化叙事。" },
    impact: {
      en: "Brings non-financial users on-chain; later collapse exposes the fragility of speculation-driven adoption.",
      zh: "把非金融用户带上链；后续崩盘暴露出‘以投机驱动的采用’的脆弱。",
    },
  },
  {
    id: "optimism-mainnet",
    date: "2021-12",
    era: "scaling",
    title: { en: "Optimistic rollups go mainnet", zh: "Optimistic Rollup 主网上线" },
    innovation: {
      en: "Off-chain execution with on-chain fraud proofs. EVM equivalent. Fees one to two orders of magnitude lower.",
      zh: "链下执行 + 链上欺诈证明。与 EVM 等价。手续费下降一到两个数量级。",
    },
    cause: { en: "Ethereum L1 fees consistently > $20 per swap; user demand outstripped the base layer.", zh: "以太坊 L1 单笔兑换长期 > 20 美元；用户需求超出基础层承受能力。" },
    impact: {
      en: "Establishes the rollup-centric roadmap; activity migrates from L1.",
      zh: "确立‘以 Rollup 为中心’的路线图；活动从 L1 迁出。",
    },
  },
  {
    id: "merge",
    date: "2022-09",
    era: "scaling",
    title: { en: "The Merge — Ethereum to Proof of Stake", zh: "The Merge——以太坊切换为 PoS" },
    innovation: {
      en: "Replaces Nakamoto-style PoW with Casper FFG + LMD-GHOST proof-of-stake, cutting energy use ~99.95%.",
      zh: "用 Casper FFG + LMD-GHOST 的 PoS 取代 Nakamoto 风格 PoW，能耗下降约 99.95%。",
    },
    cause: { en: "Energy-cost critique + roadmap to enable sharding without centralizing block production.", zh: "能源成本的批评，加上‘在不导致出块中心化的前提下分片’的路线图。" },
    impact: {
      en: "Enables EIP-4844 and full PBS; redefines validator economics.",
      zh: "为 EIP-4844 与完整 PBS 铺路；重塑验证人经济。",
    },
  },
  {
    id: "zksync-era",
    date: "2023-03",
    era: "zk",
    title: { en: "First production ZK-EVM rollups", zh: "第一批生产级 ZK-EVM Rollup" },
    innovation: {
      en: "ZK proofs for general EVM execution at production scale. Compresses thousands of L2 transactions into one L1 verification.",
      zh: "在生产规模上对通用 EVM 执行做 ZK 证明。把数千笔 L2 交易压缩为一次 L1 验证。",
    },
    cause: { en: "PLONK / Halo / STARK breakthroughs in 2019–2022 made EVM-equivalent provers viable.", zh: "2019–2022 的 PLONK / Halo / STARK 突破，让 EVM 等价证明器变得可行。" },
    impact: {
      en: "Sets the long-term direction: every L2, every bridge, eventually every L1, becomes a ZK-verified machine.",
      zh: "定下长期方向：每一条 L2、每一座桥，最终每一条 L1，都会变成 ZK 校验的机器。",
    },
  },
  {
    id: "eip4844",
    date: "2024-03",
    era: "scaling",
    title: { en: "EIP-4844 (proto-danksharding)", zh: "EIP-4844（原始 Danksharding）" },
    innovation: {
      en: "Introduces blob-carrying transactions: data the L1 stores cheaply for ~2 weeks, optimized for rollup data availability.",
      zh: "引入 blob 交易：L1 上以低价短期（约两周）存储的数据，专为 Rollup 数据可用性优化。",
    },
    cause: { en: "Rollup data fees were the dominant L2 cost; L1 needed a path beyond calldata.", zh: "Rollup 的数据费是 L2 主要成本；L1 需要 calldata 之外的路径。" },
    impact: { en: "L2 fees fall ~10×; rollup-centric scaling thesis becomes operationally true.", zh: "L2 手续费下降约 10 倍；‘以 Rollup 为中心’的扩容论从此进入实操阶段。" },
  },
  {
    id: "psy-launch",
    date: "2026-04",
    era: "zk",
    title: { en: "Psy Protocol — ZK bridge & privacy layer", zh: "Psy 协议——ZK 跨链桥与隐私层" },
    innovation: {
      en: "A bridge whose state transitions are verified on every chain by recursive zero-knowledge proofs. No multisig. No committee. The bridge is the proof.",
      zh: "桥的每一次状态变更都由递归式零知识证明在每条链上被验证。无多签，无委员会。桥本身就是证明。",
    },
    cause: { en: "Bridge hacks, 2022–2024, accounted for the largest losses in the space — almost all multisig or committee compromises.", zh: "2022–2024 跨链桥被攻击造成行业最大损失——几乎全部源于多签或委员会被攻陷。" },
    impact: {
      en: "Demonstrates that a chain-agnostic ZK bridge can replace honest-majority assumptions with cryptographic verification end-to-end.",
      zh: "证明一座链无关的 ZK 桥可以用端到端的密码学验证取代‘诚实多数’假设。",
    },
  },
  {
    id: "future-zkall",
    date: "2027",
    era: "future",
    title: { en: "ZK-everywhere thesis", zh: "ZK-Everywhere 假说" },
    innovation: {
      en: "Projected: every cross-chain operation, every bridge, and an increasing share of L1 state are verified by recursive ZK proofs.",
      zh: "预测：每一次跨链、每一座桥，以及越来越大份额的 L1 状态，都由递归 ZK 证明验证。",
    },
    cause: {
      en: "Proof generation cost has fallen ~100× since 2022 and continues to fall; the market is repricing every honest-majority bridge.",
      zh: "证明生成成本自 2022 年起已下降约 100 倍并持续下降；市场正在重新定价每一座‘诚实多数’的桥。",
    },
    impact: {
      en: "If the curves hold, custodial bridges become an anti-pattern by ~2028.",
      zh: "若曲线维持，约 2028 年起托管型桥将成为反模式。",
    },
  },
];
