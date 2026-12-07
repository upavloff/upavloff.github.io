import React from 'react';

const sources = { 'ethresear.ch': 'Ethereum Research', 'hackmd.io': 'HackMD', 'nodeguardians.io': 'Node Guardians' };
const posts = [
  [
    "Optimal Dynamic Fees for L2s: A Vault Approach",
    "https://ethresear.ch/t/optimal-dynamic-fees-for-l2s-a-vault-approach/26293",
    "2026-11"
  ],
  [
    "The L2 Fee Vault",
    "https://ethresear.ch/t/the-l2-fee-vault-pricing-l1-costs-with-feedback-control/24656",
    "2026-04-15"
  ],
  [
    "zk-SNARK Construction - Part 2",
    "https://hackmd.io/@upavloff/Byqn_Ii8n",
    "2024-11-03"
  ],
  [
    "Inactivity Leak unveiled",
    "https://ethresear.ch/t/inactivity-leak-unveiled/19774",
    "2024-06-10"
  ],
  [
    "zk-SNARK Construction - Part 1",
    "https://hackmd.io/@upavloff/H1BSKz0Ai",
    "2024-06-04"
  ],
  [
    "STARK from the bottom",
    "https://hackmd.io/@upavloff/ry6EWIXdj",
    "2023-02-25"
  ],
  [
    "Introduction to Zero-Knowledge Proofs",
    "https://hackmd.io/@upavloff/ryHfMRMIs",
    "2023-02-01"
  ],
  [
    "Randomness in Ethereum - Consensus Layer",
    "https://nodeguardians.io/adventure/consensus-randao/part-1",
    "2022-10-28"
  ],
  [
    "Randomness in Ethereum - Execution Layer",
    "https://nodeguardians.io/adventure/vrf/part-1",
    "2022-10-01"
  ],
  [
    "Introduction to Randomness",
    "https://nodeguardians.io/adventure/introduction-randomness/part-1",
    "2022-09-13"
  ]
];
const formatDate = (value) => new Intl.DateTimeFormat('en', {
  year: 'numeric', month: 'short', ...(value.length === 10 ? { day: 'numeric' } : {}), timeZone: 'UTC',
}).format(new Date(value));

export default function Posts() {
  return (
    <section aria-labelledby="posts-heading">
      <h2 id="posts-heading">Posts</h2>
      <ul className="entries">
        {posts.map(([title, url, date]) => (
          <li className="entry" key={url}>
            <div>
              <h3><a href={url}>{title} <span aria-hidden="true">↗</span></a></h3>
              <p className="meta">{sources[new URL(url).hostname]} · <time dateTime={date}>{formatDate(date)}</time></p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
