import React from 'react';

export default function CV() {
  return (
    <section aria-labelledby="cv-heading">
      <h2 id="cv-heading">CV</h2>
      <ul className="entries">
        <li className="entry"><div><h3>Curriculum vitae</h3><p className="meta">Ulysse Pavloff</p></div>
          <a className="action" href="/Pavloff_CV.pdf" aria-label="Curriculum vitae PDF">PDF <span aria-hidden="true">↗</span></a>
        </li>
      </ul>
      <p className="cv-bio">Before joining the University of Bern, I completed a PhD at Université Paris-Saclay on the robustness of Ethereum’s proof-of-stake consensus, using game theory and distributed systems.</p>
    </section>
  );
}
