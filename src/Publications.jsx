import React from 'react';

const papers = [
  [
    "Optimal Dynamic Fees for L2s: A Vault Approach",
    [
      "Ulysse Pavloff",
      "Lin Oshitani"
    ],
    "2026 · Preprint",
    "https://arxiv.org/abs/2611.20838",
    "https://arxiv.org/pdf/2611.20838",
    "PDF"
  ],
  [
    "Ethereum Proof-of-Stake and the Probabilistic Bouncing Attack",
    [
      "Ulysse Pavloff",
      "Yackolley Amoussou-Guenou",
      "Sara Tucci-Piergiovanni"
    ],
    "2025 · ACM Distributed Ledger Technologies: Research and Practice",
    "https://doi.org/10.1145/3705615"
  ],
  [
    "Incentive Compatibility of Ethereum’s PoS Consensus Protocol",
    [
      "Ulysse Pavloff",
      "Yackolley Amoussou-Guenou",
      "Sara Tucci-Piergiovanni"
    ],
    "OPODIS 2024",
    "https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.OPODIS.2024.7",
    "/Incentive_Compatibility_of_Ethereum_s_consensus_protocol.pdf",
    "PDF"
  ],
  [
    "Byzantine Attacks Exploiting Penalties in Ethereum PoS",
    [
      "Ulysse Pavloff",
      "Yackolley Amoussou-Guenou",
      "Sara Tucci-Piergiovanni"
    ],
    "DSN 2024",
    "https://doi.org/10.1109/DSN58291.2024.00020",
    "https://arxiv.org/abs/2404.16363",
    "arXiv"
  ],
  [
    "The Synchronization Power of Auditable Registers",
    [
      "Hagit Attiya",
      "Antonella Del Pozzo",
      "Alessia Milani",
      "Ulysse Pavloff",
      "Alexandre Rapetti"
    ],
    "OPODIS 2023",
    "https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.OPODIS.2023.4",
    "https://arxiv.org/abs/2308.16600",
    "arXiv"
  ],
  [
    "Ethereum Proof-of-Stake under Scrutiny",
    [
      "Ulysse Pavloff",
      "Yackolley Amoussou-Guenou",
      "Sara Tucci-Piergiovanni"
    ],
    "ACM SAC 2023",
    "https://doi.org/10.1145/3555776.3577655",
    "https://arxiv.org/abs/2210.16070",
    "arXiv"
  ],
  [
    "Sequential Elimination Voting Games",
    [
      "Ulysse Pavloff",
      "Tristan Cazenave",
      "Jérôme Lang"
    ],
    "2022 · Preprint",
    "https://arxiv.org/abs/2210.08844",
    "https://arxiv.org/pdf/2210.08844",
    "PDF"
  ]
];

export default function Publications() {
  return (
    <>
      <section aria-labelledby="publications-heading">
        <h2 id="publications-heading">Publications</h2>
        <ul className="entries">
          {papers.map(([title, authors, venue, url, openUrl, format]) => (
            <li className="entry" key={title}>
              <div>
                <h3><a href={url}>{title}</a></h3>
                <p className="meta">{authors.join(', ')}</p>
                <p className="venue">{venue}</p>
              </div>
              {openUrl && <a className="action" href={openUrl} aria-label={format + ': ' + title}>{format} <span aria-hidden="true">↗</span></a>}
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="thesis-heading">
        <h2 id="thesis-heading">Thesis</h2>
        <ul className="entries">
          <li className="entry">
            <div><h3><a href="https://arxiv.org/abs/2411.19175">A Game-Theoretic Approach to the Study of Blockchain’s Robustness</a></h3>
              <p className="meta">PhD thesis · Université Paris-Saclay · 2024</p></div>
            <a className="action" href="/manuscript-UlyssePavloff-EN.pdf" aria-label="PhD thesis PDF">PDF <span aria-hidden="true">↗</span></a>
          </li>
        </ul>
        <p className="index-link"><a href="https://dblp.org/pid/331/3775.html">DBLP ↗</a></p>
      </section>
    </>
  );
}
