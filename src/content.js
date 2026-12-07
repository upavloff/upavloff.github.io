import consensusLayer from './assets/consensus_layer.webp';
import executionLayer from './assets/execution_layer.webp';
import inactivityLeak from './assets/inactivityLeakPictureOptimized.jpeg';
import introRandomness from './assets/intro_randomness.webp';
import introSnark from './assets/introSNARK.png';
import l2FeeVault from './assets/L2feeVault.jpeg';
import snarkCircuit from './assets/snarkCircuit.png';
import snarkFormula from './assets/snarkForumla.png';
import stark from './assets/stark.png';

// Full venue names appear as a tooltip on the short name.
export const venues = {
  arXiv: 'arXiv preprint',
  'ACM DLT': 'ACM Distributed Ledger Technologies: Research and Practice',
  OPODIS: 'International Conference on Principles of Distributed Systems',
  DSN: 'IEEE/IFIP International Conference on Dependable Systems and Networks',
  AlgoTel: 'Rencontres Francophones sur les Aspects Algorithmiques des Télécommunications',
  'ACM SAC': 'ACM/SIGAPP Symposium on Applied Computing',
};

const ME = 'Ulysse Pavloff';
const CEA = [ME, 'Yackolley Amoussou-Guenou', 'Sara Tucci-Piergiovanni'];

export const papers = [
  {
    title: 'Optimal Dynamic Fees for L2s: A Vault Approach',
    authors: [ME, 'Lin Oshitani'],
    venue: 'arXiv',
    year: 2026,
    url: 'https://arxiv.org/abs/2611.20838',
    file: { label: 'PDF', href: 'https://arxiv.org/pdf/2611.20838' },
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
    file: { label: 'PDF', href: '/Incentive_Compatibility_of_Ethereum_s_consensus_protocol.pdf' },
  },
  {
    title: 'Byzantine Attacks Exploiting Penalties in Ethereum PoS',
    authors: CEA,
    venue: 'DSN',
    year: 2024,
    url: 'https://doi.org/10.1109/DSN58291.2024.00020',
    file: { label: 'arXiv', href: 'https://arxiv.org/abs/2404.16363' },
  },
  {
    title: 'Exploitation des amendes dans Ethereum PoS',
    lang: 'fr',
    authors: CEA,
    venue: 'AlgoTel',
    year: 2024,
    note: 'In French',
    url: 'https://hal.science/hal-04565783v1',
    file: { label: 'HAL', href: 'https://hal.science/hal-04565783v1' },
  },
  {
    title: 'The Synchronization Power of Auditable Registers',
    authors: ['Hagit Attiya', 'Antonella Del Pozzo', 'Alessia Milani', ME, 'Alexandre Rapetti'],
    venue: 'OPODIS',
    year: 2023,
    url: 'https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.OPODIS.2023.4',
    file: { label: 'arXiv', href: 'https://arxiv.org/abs/2308.16600' },
  },
  {
    title: 'Ethereum Proof-of-Stake under Scrutiny',
    authors: CEA,
    venue: 'ACM SAC',
    year: 2023,
    url: 'https://doi.org/10.1145/3555776.3577655',
    file: { label: 'arXiv', href: 'https://arxiv.org/abs/2210.16070' },
  },
  {
    title: 'Sequential Elimination Voting Games',
    authors: [ME, 'Tristan Cazenave', 'Jérôme Lang'],
    venue: 'arXiv',
    year: 2022,
    url: 'https://arxiv.org/abs/2210.08844',
    file: { label: 'PDF', href: 'https://arxiv.org/pdf/2210.08844' },
  },
];

export const thesis = {
  title: 'A Game-Theoretic Approach to the Study of Blockchain’s Robustness',
  url: 'https://arxiv.org/abs/2411.19175',
  file: '/manuscript-UlyssePavloff-EN.pdf',
  meta: 'PhD thesis · Université Paris-Saclay · 2024',
};

// date: YYYY-MM-DD, or YYYY-MM when the day is unknown.
export const posts = [
  { title: 'Optimal Dynamic Fees for L2s: A Vault Approach', url: 'https://ethresear.ch/t/optimal-dynamic-fees-for-l2s-a-vault-approach/26293', date: '2026-11' },
  { title: 'The L2 Fee Vault', url: 'https://ethresear.ch/t/the-l2-fee-vault-pricing-l1-costs-with-feedback-control/24656', date: '2026-04-15', image: l2FeeVault },
  { title: 'zk-SNARK Construction - Part 2', url: 'https://hackmd.io/@upavloff/Byqn_Ii8n', date: '2024-11-03', image: snarkFormula },
  { title: 'Inactivity Leak unveiled', url: 'https://ethresear.ch/t/inactivity-leak-unveiled/19774', date: '2024-06-10', image: inactivityLeak },
  { title: 'zk-SNARK Construction - Part 1', url: 'https://hackmd.io/@upavloff/H1BSKz0Ai', date: '2024-06-04', image: snarkCircuit },
  { title: 'STARK from the bottom', url: 'https://hackmd.io/@upavloff/ry6EWIXdj', date: '2023-02-25', image: stark },
  { title: 'Introduction to Zero-Knowledge Proofs', url: 'https://hackmd.io/@upavloff/ryHfMRMIs', date: '2023-02-01', image: introSnark },
  { title: 'Randomness in Ethereum - Consensus Layer', url: 'https://nodeguardians.io/adventure/consensus-randao/part-1', date: '2022-10-28', image: consensusLayer },
  { title: 'Randomness in Ethereum - Execution Layer', url: 'https://nodeguardians.io/adventure/vrf/part-1', date: '2022-10-01', image: executionLayer },
  { title: 'Introduction to Randomness', url: 'https://nodeguardians.io/adventure/introduction-randomness/part-1', date: '2022-09-13', image: introRandomness },
];

export const talks = [
  { title: 'Incentive Compatibility of Ethereum’s PoS Consensus Protocol', event: 'IC3 conference', place: 'Princeton, USA', date: '2026-06', slides: '/talks/IC3_presentation.pdf', image: '/talks/IC3_presentation-thumbnail.jpg' },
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

export const cv = {
  pdf: '/Pavloff_CV.pdf',
  updated: 'December 2026',
  experience: [
    { role: 'Postdoctoral Researcher', org: 'University of Bern', detail: 'Cryptology and Data Security Group, led by Christian Cachin.', when: 'Mar 2026 – present' },
    { role: 'Protocol Researcher (consultant)', org: 'Nethermind', detail: 'Ethereum L2 fee mechanisms, proposer roles, builder and MEV economics.', when: 'Oct 2025 – Feb 2026' },
    { role: 'Game Theory & Strategic Optimisation Lead', org: 'Kolm Shield', detail: 'Incentive-aware fraud detection for cross-chain bridges.', when: '2025 – 2026' },
    { role: 'Blockchain and ZK Content Author', org: 'Node Guardians', detail: 'Technical content on zk-SNARKs and blockchain randomness.', when: '2022 – 2023' },
  ],
  education: [
    { role: 'PhD in Computer Science', org: 'CEA, Université Paris-Saclay', detail: 'Advised by Sara Tucci-Piergiovanni and Yackolley Amoussou-Guenou.', when: '2021 – 2024' },
    { role: 'MSc in Computer Science (Game Theory & AI)', org: 'Sorbonne University', when: '2019 – 2021' },
    { role: 'BSc in Mathematics and BSc in Computer Science', org: 'Sorbonne University', when: '2016 – 2019' },
  ],
  teaching: [
    { role: 'Seminar lead, Algorithmic Game Theory', org: 'University of Bern' },
    { role: 'MSc thesis supervision (2 students)', org: 'University of Bern' },
    { role: 'Guest lecturer, Ethereum consensus', org: 'École Polytechnique' },
    { role: 'Teaching assistant, Ethereum consensus and DeFi', org: 'HEC Paris' },
    { role: 'Teaching assistant, Solidity and smart contracts', org: 'ENSIIE' },
  ],
};
