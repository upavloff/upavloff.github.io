export const venues = {
  arXiv: 'arXiv preprint',
  'ACM DLT': 'ACM Distributed Ledger Technologies: Research and Practice',
  OPODIS: 'International Conference on Principles of Distributed Systems',
  DSN: 'IEEE/IFIP International Conference on Dependable Systems and Networks',
  AlgoTel: 'Rencontres Francophones sur les Aspects Algorithmiques des Télécommunications',
  'ACM SAC': 'ACM/SIGAPP Symposium on Applied Computing',
};

export const ME = 'Ulysse Pavloff';
const CEA = [ME, 'Yackolley Amoussou-Guenou', 'Sara Tucci-Piergiovanni'];

const vaultPost = {
  title: 'Optimal Dynamic Fees for L2s: A Vault Approach',
  url: 'https://ethresear.ch/t/optimal-dynamic-fees-for-l2s-a-vault-approach/26293',
  date: '2026-11',
};

export const papers = [
  {
    title: vaultPost.title,
    authors: [ME, 'Lin Oshitani'],
    venue: 'arXiv',
    year: 2026,
    post: vaultPost.url,
    url: 'https://arxiv.org/abs/2611.20838',
    file: { label: 'pdf', href: 'https://arxiv.org/pdf/2611.20838' },
  },
  {
    title: 'Ethereum Proof-of-Stake and the Probabilistic Bouncing Attack',
    authors: CEA,
    venue: 'ACM DLT',
    year: 2025,
    url: 'https://doi.org/10.1145/3705615',
  },
  {
    title: 'Incentive Compatibility of Ethereum’s PoS Consensus Protocol',
    authors: CEA,
    venue: 'OPODIS',
    year: 2024,
    url: 'https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.OPODIS.2024.7',
    file: { label: 'pdf', href: '/Incentive_Compatibility_of_Ethereum_s_consensus_protocol.pdf' },
  },
  {
    title: 'Byzantine Attacks Exploiting Penalties in Ethereum PoS',
    authors: CEA,
    venue: 'DSN',
    year: 2024,
    url: 'https://doi.org/10.1109/DSN58291.2024.00020',
    file: { label: 'arxiv', href: 'https://arxiv.org/abs/2404.16363' },
  },
  {
    title: 'Exploitation des amendes dans Ethereum PoS',
    lang: 'fr',
    authors: CEA,
    venue: 'AlgoTel',
    year: 2024,
    note: 'In French',
    url: 'https://hal.science/hal-04565783v1',
    file: { label: 'hal', href: 'https://hal.science/hal-04565783v1' },
  },
  {
    title: 'The Synchronization Power of Auditable Registers',
    authors: ['Hagit Attiya', 'Antonella Del Pozzo', 'Alessia Milani', ME, 'Alexandre Rapetti'],
    venue: 'OPODIS',
    year: 2023,
    url: 'https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.OPODIS.2023.4',
    file: { label: 'arxiv', href: 'https://arxiv.org/abs/2308.16600' },
  },
  {
    title: 'Ethereum Proof-of-Stake under Scrutiny',
    authors: CEA,
    venue: 'ACM SAC',
    year: 2023,
    url: 'https://doi.org/10.1145/3555776.3577655',
    file: { label: 'arxiv', href: 'https://arxiv.org/abs/2210.16070' },
  },
  {
    title: 'Sequential Elimination Voting Games',
    authors: [ME, 'Tristan Cazenave', 'Jérôme Lang'],
    venue: 'arXiv',
    year: 2022,
    url: 'https://arxiv.org/abs/2210.08844',
    file: { label: 'pdf', href: 'https://arxiv.org/pdf/2210.08844' },
  },
];

export const thesis = {
  title: 'A Game-Theoretic Approach to the Study of Blockchain’s Robustness',
  url: 'https://arxiv.org/abs/2411.19175',
  authors: [ME],
  file: { label: 'pdf', href: '/manuscript-UlyssePavloff-EN.pdf' },
  year: 2024,
};

// date: YYYY-MM-DD, or YYYY-MM when the day is unknown.
export const posts = [
  vaultPost,
  { title: 'The L2 Fee Vault', url: 'https://ethresear.ch/t/the-l2-fee-vault-pricing-l1-costs-with-feedback-control/24656', date: '2026-04-15' },
  { title: 'zk-SNARK Construction - Part 2', url: 'https://hackmd.io/@upavloff/Byqn_Ii8n', date: '2024-11-03' },
  { title: 'Inactivity Leak unveiled', url: 'https://ethresear.ch/t/inactivity-leak-unveiled/19774', date: '2024-06-10' },
  { title: 'zk-SNARK Construction - Part 1', url: 'https://hackmd.io/@upavloff/H1BSKz0Ai', date: '2024-06-04' },
  { title: 'STARK from the bottom', url: 'https://hackmd.io/@upavloff/ry6EWIXdj', date: '2023-02-25' },
  { title: 'Introduction to Zero-Knowledge Proofs', url: 'https://hackmd.io/@upavloff/ryHfMRMIs', date: '2023-02-01' },
  { title: 'Randomness in Ethereum - Consensus Layer', url: 'https://nodeguardians.io/adventure/consensus-randao/part-1', date: '2022-10-28' },
  { title: 'Randomness in Ethereum - Execution Layer', url: 'https://nodeguardians.io/adventure/vrf/part-1', date: '2022-10-01' },
  { title: 'Introduction to Randomness', url: 'https://nodeguardians.io/adventure/introduction-randomness/part-1', date: '2022-09-13' },
];

export const talks = [
  { title: 'Incentive Compatibility of Ethereum’s PoS Consensus Protocol', event: 'IC3 conference', place: 'Princeton, USA', date: '2026-06', slides: '/talks/IC3_presentation.pdf' },
  { title: 'Byzantine Attacks Exploiting Penalties in Ethereum PoS', event: 'Scientific DILS day', place: 'Palaiseau, France', date: '2025-01' },
  { title: 'A Game-Theoretic Analysis of Blockchain Robustness', event: 'PhD defense', place: 'Palaiseau, France', date: '2024-11' },
  { title: 'Byzantine Attacks Exploiting Penalties in Ethereum PoS', event: 'DSN', place: 'Brisbane, Australia', date: '2024-08' },
  { title: 'Exploitation des amendes dans Ethereum PoS', lang: 'fr', event: 'AlgoTel', place: 'Saint-Briac, France', date: '2024-05' },
  { title: 'Ethereum PoS and the Probabilistic Bouncing Attack', event: 'Apéro Défi', place: 'Paris, France', date: '2024-02' },
  { title: 'Intro to zk-SNARKs', event: 'Blockchain Bytes (invited)', place: 'Palaiseau, France', date: '2023-06' },
  { title: 'Ethereum PoS under Scrutiny', event: 'ACM SAC', place: 'Tallinn, Estonia', date: '2023-03' },
  { title: 'Ethereum PoS', event: 'Blockchain@X (invited)', place: 'Paris, France', date: '2023-02' },
  { title: 'Ethereum Consensus Protocol', event: 'Blockchain Bytes (invited)', place: 'Palaiseau, France', date: '2022-03' },
];

export const cvPdf = '/Pavloff_CV.pdf';
