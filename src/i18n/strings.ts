export type Lang = "en" | "zh";

export const STRINGS = {
  meta: {
    siteName: { en: "Blockchain Atlas", zh: "区块链图谱" },
    tagline: {
      en: "The evolution of blockchain, cryptography, and decentralized systems",
      zh: "区块链、密码学与去中心化系统的演进",
    },
  },
  nav: {
    timeline: { en: "Timeline", zh: "时间线" },
    tech: { en: "Tech Map", zh: "技术图谱" },
    protocols: { en: "Protocols", zh: "协议对比" },
    zk: { en: "ZK Layer", zh: "零知识层" },
    psy: { en: "Psy Protocol", zh: "Psy 协议" },
    ecosystem: { en: "Ecosystem", zh: "生态" },
    future: { en: "Future", zh: "未来" },
    premise: { en: "Premise", zh: "前提" },
  },
  hero: {
    eyebrow: { en: "Blockchain Atlas · A Psyverse research surface", zh: "区块链图谱 · Psyverse 研究界面" },
    title1: { en: "A structured", zh: "一份" },
    titleEm: { en: "atlas", zh: "结构化图谱" },
    title2: { en: " of how decentralized systems became real.", zh: "：去中心化系统是如何变成现实的。" },
    sub: {
      en:
        "Not a feed. Not a hype reel. A structured atlas of how blockchain, cryptography, and decentralized systems evolved — and why each turn happened. Timeline. Technology layers. Protocol comparison. Zero-knowledge. Ecosystem graph. A deep dive on Psy Protocol. The future trajectories.",
      zh:
        "这里不是信息流，也不是行情秀。它是一份结构化图谱：区块链、密码学与去中心化系统如何演进，以及每一次拐弯的原因。时间线、技术分层、协议对比、零知识、生态图、Psy 协议深度解析、未来轨迹。",
    },
    cta1: { en: "Open the timeline", zh: "打开时间线" },
    cta2: { en: "Read the premise", zh: "阅读前提" },
    statEvents: { en: "timeline events", zh: "时间线事件" },
    statLayers: { en: "technology layers", zh: "技术层" },
    statProtocols: { en: "protocols compared", zh: "对比协议" },
    statZK: { en: "ZK implementations", zh: "ZK 实现" },
  },
  premise: {
    eyebrow: { en: "Premise · 前提", zh: "前提 · Premise" },
    title: {
      en: "Blockchain is what cryptography looks like once it has consequences.",
      zh: "区块链是密码学拥有了后果之后的样子。",
    },
    blocks: [
      {
        n: "01",
        h: { en: "History first, hype never.", zh: "先讲历史，从不讲炒作。" },
        p: {
          en:
            "We organize the field by the technical decisions that produced it: a satoshi paper that solved double-spend, a stateful machine that turned currency into computation, a rollup that turned computation into compressed proofs. Every section is built on what came before.",
          zh:
            "我们按‘产生这个领域的技术决定’来组织内容：解决了双重花费的中本聪论文、把货币变成计算的有状态机器、把计算压缩成证明的 Rollup。每一节都建立在前一节之上。",
        },
      },
      {
        n: "02",
        h: { en: "Architectures over coins.", zh: "看架构，不看币。" },
        p: {
          en:
            "We compare protocols on the same four axes — decentralization, scalability, security, privacy — and show what each design buys and what it pays. Tickers come and go. Architectures persist.",
          zh:
            "我们在同样的四条轴上对比协议——去中心化、可扩展性、安全、隐私——展示每种设计的‘买到的东西’和‘付出的代价’。代码会来去；架构会留下。",
        },
      },
      {
        n: "03",
        h: { en: "The Psy section is the load-bearing one.", zh: "Psy 那一节是承重的。" },
        p: {
          en:
            "Psy Protocol is included not as advertising but as the present-day end of the cryptographic line that started in 2008: ZK-verified state, no multisig, no committee, cross-chain by proof. We show why it is technically distinct, and where it sits in the evolution.",
          zh:
            "把 Psy 协议放进来不是为了宣传，而是因为它处在 2008 年起步的那条密码学路径的当下终点：ZK 校验的状态、无多签、无委员会、跨链靠证明。我们展示它在技术上为何不同，以及它在演进中的位置。",
        },
      },
      {
        n: "04",
        h: { en: "Future curves, not promises.", zh: "未来是曲线，不是承诺。" },
        p: {
          en:
            "The Future section sketches scaling, privacy, and AI×chain trajectories as bands of possibility, not point estimates. The atlas tells you where the field is, where it could go, and what would have to be true for it to get there.",
          zh:
            "‘未来’这一节把扩容、隐私、AI×链勾勒成‘可能性带’，而不是单点估计。图谱告诉你这个领域在哪里、可能走到哪里、要达到那里需要什么前提为真。",
        },
      },
    ],
  },
  timeline: {
    eyebrow: { en: "Module 01 · Timeline Engine", zh: "模块 01 · 时间线引擎" },
    title: { en: "2008 → present → next.", zh: "2008 → 现在 → 下一步。" },
    sub: {
      en:
        "Filter by era. Each event records the technical innovation, the cause, and the downstream impact. Hover the spine for context; click an event to expand.",
      zh:
        "按时代筛选。每个事件记录其技术创新、起因，以及后续影响。把鼠标移到主轴上看上下文；点击事件展开。",
    },
    eras: {
      genesis: { en: "Genesis · 2008–2014", zh: "起源 · 2008–2014" },
      platform: { en: "Platform · 2014–2018", zh: "平台 · 2014–2018" },
      defi: { en: "DeFi & NFTs · 2018–2021", zh: "DeFi 与 NFT · 2018–2021" },
      scaling: { en: "Scaling · 2021–2024", zh: "扩容 · 2021–2024" },
      zk: { en: "ZK & Privacy · 2023→", zh: "ZK 与隐私 · 2023→" },
      future: { en: "Future · 2026→", zh: "未来 · 2026→" },
    },
    fields: {
      innovation: { en: "Technical innovation", zh: "技术创新" },
      cause: { en: "Why it happened", zh: "为什么发生" },
      impact: { en: "Downstream impact", zh: "后续影响" },
    },
  },
  tech: {
    eyebrow: { en: "Module 02 · Technology Evolution Map", zh: "模块 02 · 技术演进图" },
    title: { en: "Four layers, four trajectories.", zh: "四层，四条轨迹。" },
    sub: {
      en:
        "Consensus, smart contracts, scaling, and privacy. Each row is a layer. Each cell is a generation, with what it solved and what it left unsolved.",
      zh:
        "共识、智能合约、扩容、隐私。每一行是一层；每个格子是一代实现，写明它解决了什么、还剩下什么没解决。",
    },
    layers: {
      consensus: { en: "Consensus", zh: "共识机制" },
      contract: { en: "Smart Contracts", zh: "智能合约" },
      scaling: { en: "Scaling", zh: "扩容方案" },
      privacy: { en: "Privacy", zh: "隐私技术" },
    },
    fields: {
      solves: { en: "Solves", zh: "解决了" },
      leaves: { en: "Leaves open", zh: "留下未解" },
      example: { en: "Example", zh: "代表" },
    },
  },
  protocols: {
    eyebrow: { en: "Module 03 · Protocol Comparison", zh: "模块 03 · 协议对比" },
    title: { en: "Same four axes. Different bets.", zh: "同样四条轴。不同的押注。" },
    sub: {
      en:
        "Every L1 / L2 / privacy chain is a position on the same four axes — decentralization, scalability, security, privacy. The radar shows the position; the table shows the price.",
      zh:
        "每一条 L1 / L2 / 隐私链都是同样四条轴上的一组坐标——去中心化、可扩展性、安全、隐私。雷达显示坐标；表格显示代价。",
    },
    axes: {
      decentralization: { en: "Decentralization", zh: "去中心化" },
      scalability: { en: "Scalability", zh: "可扩展性" },
      security: { en: "Security", zh: "安全" },
      privacy: { en: "Privacy", zh: "隐私" },
    },
    cols: {
      protocol: { en: "Protocol", zh: "协议" },
      type: { en: "Type", zh: "类型" },
      consensus: { en: "Consensus", zh: "共识" },
      tps: { en: "Effective TPS", zh: "有效 TPS" },
      finality: { en: "Finality", zh: "终态时间" },
    },
    classes: {
      l1: { en: "L1", zh: "L1" },
      l2: { en: "L2", zh: "L2" },
      privacy: { en: "Privacy L1", zh: "隐私 L1" },
      app: { en: "App-chain", zh: "应用链" },
    },
  },
  zk: {
    eyebrow: { en: "Module 04 · Zero-Knowledge & Privacy", zh: "模块 04 · 零知识与隐私" },
    title: { en: "Compute proven. Inputs hidden.", zh: "把计算证明出来，把输入藏起来。" },
    sub: {
      en:
        "Zero-knowledge proofs let one party prove a statement is true without revealing why. The spec is small. The applications are not. We list the schemes, the systems built on them, and what trust assumptions each retires.",
      zh:
        "零知识证明让一方在‘不揭示理由’的前提下证明一条陈述为真。规范很小，应用不小。我们列出方案、建立其上的系统、以及它们各自取消了哪些信任假设。",
    },
    sections: {
      schemes: { en: "Schemes", zh: "方案" },
      systems: { en: "Systems built on ZK", zh: "建立在 ZK 上的系统" },
      retired: { en: "Trust retired", zh: "被取消的信任假设" },
    },
    fields: {
      what: { en: "What it is", zh: "是什么" },
      tradeoffs: { en: "Tradeoffs", zh: "取舍" },
      where: { en: "Where used", zh: "用在哪里" },
    },
  },
  psy: {
    eyebrow: { en: "Module 05 · Psy Protocol Deep Dive", zh: "模块 05 · Psy 协议深度解析" },
    title: { en: "A bridge with no committee.", zh: "一座没有委员会的桥。" },
    sub: {
      en:
        "Psy Protocol is a ZK-verified bridging and privacy layer. Every state transition — deposit, transfer, withdraw — is enforced by recursive zero-knowledge proofs that any chain's verifier contract can check. There is no multisig. There is no validator committee. The bridge is the proof.",
      zh:
        "Psy 协议是一个由 ZK 校验的跨链与隐私层。每一次状态变更——存入、转账、取出——都由递归式零知识证明强制；任何链上的验证合约都能核验。没有多签，没有验证人委员会。桥本身就是证明。",
    },
    sections: {
      arch: { en: "Architecture overview", zh: "架构概览" },
      zk: { en: "ZK-based verification", zh: "基于 ZK 的校验" },
      cross: { en: "Cross-chain design", zh: "跨链设计" },
      flows: { en: "Deposit & withdrawal flows", zh: "存入与取出流程" },
      compare: { en: "Versus traditional bridges", zh: "对比传统跨链桥" },
      position: { en: "Position in the evolution", zh: "在演进中的位置" },
    },
    flowSteps: {
      deposit: { en: "Deposit", zh: "存入" },
      transfer: { en: "Private transfer", zh: "私密转账" },
      withdraw: { en: "Withdraw", zh: "取出" },
    },
    flowFields: {
      onchain: { en: "On-chain", zh: "链上" },
      offchain: { en: "Off-chain", zh: "链下" },
      proof: { en: "Proof", zh: "证明" },
    },
    notesTitle: { en: "Why it is different", zh: "为什么不同" },
    problemTitle: { en: "What it solves", zh: "它解决什么" },
  },
  ecosystem: {
    eyebrow: { en: "Module 06 · Ecosystem Graph", zh: "模块 06 · 生态图" },
    title: { en: "Protocols, builders, applications.", zh: "协议、开发者、应用。" },
    sub: {
      en:
        "Click a node to anchor it; the graph highlights its dependencies and dependents. The graph is built from public-record relationships, not market lists.",
      zh:
        "点击节点可锚定它；图会高亮它的依赖与被依赖者。图基于公开关系构建，不是行情榜单。",
    },
    legend: {
      protocol: { en: "Protocol", zh: "协议" },
      app: { en: "Application", zh: "应用" },
      builder: { en: "Builder / team", zh: "开发者 / 团队" },
      infra: { en: "Infrastructure", zh: "基础设施" },
    },
    instructions: {
      en: "Click a node. Hover an edge.",
      zh: "点击节点；悬停连线。",
    },
  },
  future: {
    eyebrow: { en: "Module 07 · Future of Blockchain", zh: "模块 07 · 未来" },
    title: { en: "Three trajectories. Each with a load-bearing assumption.", zh: "三条轨迹，每条都有一项关键假设。" },
    sub: {
      en:
        "Scaling. Privacy adoption. AI × chain convergence. We sketch each as a band of possibility — what the optimistic, baseline, and pessimistic curves look like, and which assumption flips one into another.",
      zh:
        "扩容、隐私采用、AI × 链的融合。我们把它们各自画成‘可能性带’——乐观、基线、悲观三条曲线长什么样，以及哪个假设的翻转会把它们互相推向另一种。",
    },
    cards: {
      scaling: { en: "Scaling", zh: "扩容" },
      privacy: { en: "Privacy adoption", zh: "隐私采用" },
      ai: { en: "AI × chain", zh: "AI × 链" },
    },
    bands: {
      optimistic: { en: "Optimistic", zh: "乐观" },
      baseline: { en: "Baseline", zh: "基线" },
      pessimistic: { en: "Pessimistic", zh: "悲观" },
    },
    fields: {
      assumption: { en: "Load-bearing assumption", zh: "关键假设" },
      flip: { en: "What flips it", zh: "什么会翻转它" },
    },
  },
  footer: {
    line1: {
      en:
        "Blockchain Atlas is part of the Psyverse — a portfolio of small, sharp, single-idea sites by Gewenbo.",
      zh:
        "区块链图谱是 Psyverse 的一部分——由 Gewenbo 制作的、聚焦单一想法的小而精的站点合集。",
    },
    portfolio: { en: "Psyverse portfolio", zh: "Psyverse 作品集" },
    contact: { en: "Contact", zh: "联系" },
    method: { en: "Method note", zh: "方法说明" },
    methodText: {
      en:
        "Data is curated and editorial. Numerical scores are analyst-authored estimates calibrated to public benchmarks. The atlas is updated periodically as the field moves; the canonical source for each event is linked in the underlying repo.",
      zh:
        "本图谱的数据由分析者整理并编辑。打分是基于公开基准的估计值。本图谱随领域演进定期更新；每个事件的权威来源在源码仓库中给出。",
    },
  },
} as const;
