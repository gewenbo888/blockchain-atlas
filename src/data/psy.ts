import type { Bilingual, PsyFlowStep } from "./types";

export const PSY_ARCHITECTURE: { id: string; name: Bilingual; role: Bilingual }[] = [
  {
    id: "user-cli",
    name: { en: "User wallet", zh: "用户钱包" },
    role: {
      en: "Holds keys, generates ZK proofs of ownership and inclusion locally before broadcasting.",
      zh: "持有密钥；在广播前本地生成‘所有权’与‘包含性’的 ZK 证明。",
    },
  },
  {
    id: "psy-node",
    name: { en: "Psy node", zh: "Psy 节点" },
    role: {
      en: "Maintains the global Merkle state of notes; serves inclusion paths; processes blocks of shielded transactions.",
      zh: "维护全局票据的 Merkle 状态；提供包含路径；批量处理屏蔽交易。",
    },
  },
  {
    id: "prover",
    name: { en: "Recursive prover", zh: "递归证明器" },
    role: {
      en: "Aggregates per-transaction proofs into a single recursive proof per block. Bridges its statement across chains.",
      zh: "把每笔交易的证明聚合为每区块一份递归证明。把该证明的陈述跨链传递。",
    },
  },
  {
    id: "relayer",
    name: { en: "Relayer", zh: "中继器" },
    role: {
      en: "Submits proofs and metadata to each chain's verifier contract. Stateless: cannot censor a user who runs their own.",
      zh: "把证明与元数据提交到每条链的验证合约。无状态：用户自跑中继即可避免被审查。",
    },
  },
  {
    id: "verifier",
    name: { en: "On-chain verifier contract", zh: "链上验证合约" },
    role: {
      en: "On every supported chain. Verifies the recursive proof against a hard-coded verification key. Releases or accepts assets accordingly.",
      zh: "部署在每条受支持链上。用硬编码的验证密钥校验递归证明。据此释放或接收资产。",
    },
  },
  {
    id: "indexer",
    name: { en: "Indexer", zh: "索引器" },
    role: {
      en: "Reads chain events and rebuilds public-state views. Anyone can run one. The protocol does not depend on it for safety.",
      zh: "读取链上事件并重建公开状态视图。任何人都可以运行。协议安全性不依赖它。",
    },
  },
];

export const PSY_FLOWS: PsyFlowStep[] = [
  {
    k: "deposit",
    name: { en: "Deposit (chain → Psy)", zh: "存入（链 → Psy）" },
    onchain: {
      en: "User sends asset to the verifier contract on chain X. The contract emits an event with a commitment hash, not the user's address linkage.",
      zh: "用户把资产发到链 X 上的验证合约。合约发出包含‘承诺哈希’的事件——不是用户地址的链接。",
    },
    offchain: {
      en: "User locally generates a note (commitment, nullifier seed, value, asset, owner pubkey). Note is added to the Psy Merkle tree by the Psy node when the deposit event is finalized.",
      zh: "用户本地生成一张‘票据’（承诺、空字符种子、面额、资产、持有者公钥）。当存入事件终态化后，Psy 节点把它加入 Psy 的 Merkle 树。",
    },
    proof: {
      en: "No client proof needed for deposit — the chain itself attests to the deposited value. Inclusion in the Psy tree is checked at next-step proof time.",
      zh: "存入阶段无需用户提供证明——链本身即对存入金额作出陈述。下一步使用时再证明它已在 Psy 树中。",
    },
  },
  {
    k: "transfer",
    name: { en: "Private transfer (within Psy)", zh: "屏蔽转账（在 Psy 内）" },
    onchain: {
      en: "Recursive ZK proof submitted to the verifier contract on its 'home' chain along with new commitments and spent-nullifiers. Verifier accepts only if the proof verifies.",
      zh: "向‘归属’链上的验证合约提交递归 ZK 证明，附带新承诺与已花空字符。仅当证明通过时合约才接受。",
    },
    offchain: {
      en: "User proves: (1) one-of-many ownership of input notes, (2) value conservation, (3) correct re-randomization of output notes. Senders, recipients, and amounts remain hidden.",
      zh: "用户证明：（1）对输入票据的‘多选一’所有权，（2）金额守恒，（3）输出票据的正确再随机化。发送方、接收方、金额始终保持隐藏。",
    },
    proof: {
      en: "Per-transaction proof recursed into per-block proof. Public inputs: state-root before, state-root after, list of nullifiers, list of new commitments.",
      zh: "每笔交易的证明被递归聚合到每区块的证明中。公开输入：变更前状态根、变更后状态根、空字符列表、新承诺列表。",
    },
  },
  {
    k: "withdraw",
    name: { en: "Withdraw (Psy → chain)", zh: "取出（Psy → 链）" },
    onchain: {
      en: "Verifier on chain Y receives a proof that a specified commitment is spent on Psy and authorizes a public payout to a specified address. The payout is unlinked to the original deposit.",
      zh: "链 Y 上的验证合约收到一份证明：指定承诺已在 Psy 上被花费；据此授权向指定地址公开支付。这笔支付与最初的存入无可链路关系。",
    },
    offchain: {
      en: "User generates a withdraw proof binding (note ownership) ∧ (amount) ∧ (recipient public address). The Psy node has nothing to sign.",
      zh: "用户生成取款证明，绑定（票据所有权）∧（金额）∧（公开接收地址）。Psy 节点无需签名任何东西。",
    },
    proof: {
      en: "Recursive: the same per-block proof structure as transfers, with the public payout commitment as one of the public inputs.",
      zh: "递归式：与转账采用相同的每区块证明结构，公开支付承诺作为公共输入之一。",
    },
  },
];

export const PSY_VS_BRIDGES: {
  axis: Bilingual;
  traditional: Bilingual;
  psy: Bilingual;
}[] = [
  {
    axis: { en: "Trust model", zh: "信任模型" },
    traditional: { en: "Honest majority of multisig signers or validator committee.", zh: "多签签名人或验证人委员会的诚实多数。" },
    psy: { en: "Cryptographic verification. No honest-majority assumption.", zh: "密码学验证。不需要诚实多数假设。" },
  },
  {
    axis: { en: "Failure mode", zh: "失败模式" },
    traditional: { en: "Key compromise → unbounded loss (≥ $2.5B lost 2022–2024).", zh: "密钥被攻陷 → 无上限损失（2022–2024 累计 ≥ 25 亿美元）。" },
    psy: { en: "Bug in verifier circuit → bounded by code review and formal verification.", zh: "验证电路 bug → 上限由代码审计与形式化验证给出。" },
  },
  {
    axis: { en: "Censorship", zh: "抗审查" },
    traditional: { en: "Operator can block transfers per address.", zh: "运营方可以按地址阻止转账。" },
    psy: { en: "Anyone can act as relayer; user can self-relay. No address-list policy on the protocol.", zh: "任何人都可以做中继；用户可以自跑中继。协议层不存在地址清单策略。" },
  },
  {
    axis: { en: "Privacy", zh: "隐私" },
    traditional: { en: "Public source and destination on both chains.", zh: "两条链上的源与目都公开。" },
    psy: { en: "Source and destination unlinked; amount hidden in private mode.", zh: "源与目无可链路关系；私密模式下金额被隐藏。" },
  },
  {
    axis: { en: "Cross-chain composability", zh: "跨链可组合性" },
    traditional: { en: "Custom message-passing per pair of chains.", zh: "每对链需要专门的消息传递。" },
    psy: { en: "One verification key per chain, one recursive proof shape across all chains.", zh: "每条链一份验证密钥；所有链共用同一种递归证明形态。" },
  },
  {
    axis: { en: "Latency", zh: "延迟" },
    traditional: { en: "Bound by signer round-trips and committee finality.", zh: "受签名人之间的往返与委员会终态时间限制。" },
    psy: { en: "Bound by proof generation + verifier finality on the destination chain.", zh: "受证明生成时间 + 目标链验证终态时间限制。" },
  },
  {
    axis: { en: "Operational surface", zh: "运维面" },
    traditional: { en: "Hot wallets, key ceremonies, KYT pipelines per integration.", zh: "热钱包、密钥仪式、每个集成的 KYT 管线。" },
    psy: { en: "Public verifier contract per chain. No keys to rotate.", zh: "每条链上一份公开验证合约。没有需要轮换的密钥。" },
  },
];

export const PSY_NOTES: Bilingual[] = [
  {
    en: "Psy treats the bridge as an artifact of cryptography, not of governance. Removing the committee removes the largest historical attack surface in the field — bridges are responsible for the majority of crypto losses since 2022, and almost all of those compromises trace back to multisig or signer key theft.",
    zh: "Psy 把‘桥’视为密码学的产物，而不是治理的产物。去掉委员会，就去掉了行业历史上最大的攻击面——2022 年之后多数加密损失发生在桥上，而几乎所有这些被攻陷都源于多签或签名密钥失窃。",
  },
  {
    en: "Recursion is load-bearing: per-transaction proofs aggregate into per-block proofs, which aggregate further across chains. Without recursion the verification cost would not be feasible on EVM chains.",
    zh: "递归是承重的：每笔交易的证明聚合为每区块的证明，再跨链进一步聚合。没有递归，EVM 链上的验证成本无法承受。",
  },
  {
    en: "Privacy is built in, not bolted on. The same circuits that prove correctness already hide the sender, recipient, and amount on the Psy side; selective disclosure is added by viewing-key, not removed by audit.",
    zh: "隐私是与生俱来的，不是事后加上的。同一份证明既证明正确性，也在 Psy 一侧隐藏发送方、接收方与金额；选择性披露通过‘视图密钥’实现，而不是靠审计去揭示。",
  },
  {
    en: "Position in the evolution: Psy is what 'a bridge' looks like once cryptography catches up to the field's biggest unsolved governance problem. It belongs alongside zkEVMs and shielded payments as the third leg of the ZK-everywhere thesis.",
    zh: "在演进中的位置：当密码学追上‘领域最大的未解治理问题’时，Psy 就是‘桥’的样子。它与 zkEVM、屏蔽支付一起，构成 ZK-Everywhere 假说的第三条腿。",
  },
];

export const PSY_PROBLEM: Bilingual = {
  en: "From 2022–2024, more than $2.5B in user funds were lost to bridge exploits. Almost all of these were committee or multisig compromises — not protocol bugs. Psy makes the failure mode 'a bug in a public, audited verifier circuit', not 'a key in a private process is stolen'.",
  zh: "2022–2024 年间，超过 25 亿美元的用户资金因桥被攻陷而损失。几乎所有损失源于委员会或多签被攻陷——而不是协议本身的漏洞。Psy 把失败模式从‘私密流程中的某把密钥被盗’改写为‘可公开审计的验证电路里的一个 bug’。",
};
