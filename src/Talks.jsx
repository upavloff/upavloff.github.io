import React from 'react';

export default function Talks() {
  return (
    <section aria-labelledby="talks-heading">
      <h2 id="talks-heading">Talks</h2>
      <ul className="entries">
        <li className="entry">
          <div><h3>Incentive Compatibility of Ethereum’s PoS</h3>
          <p className="meta">IC3 Blockchain Camp · <time dateTime="2026-06-06">June 6, 2026</time></p></div>
          <a className="action" href="/talks/IC3_presentation.pdf" aria-label="Incentive Compatibility of Ethereum’s PoS slides">Slides <span aria-hidden="true">↗</span></a>
        </li>
      </ul>
    </section>
  );
}
