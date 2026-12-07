import React from 'react';
import { cv } from './content';

export default function CV() {
  return (
    <section aria-labelledby="cv-heading">
      <h2 id="cv-heading" className="sr-only">CV</h2>
      <p className="cv-bio">
        I combine distributed algorithms and fault tolerance with game theory and mechanism design. My current
        topics are incentive mechanisms, timing and communication in consensus, and strategic information and
        privacy. My PhD showed how Ethereum’s inactivity leak and penalties can both strengthen and compromise
        its robustness.
      </p>
      <ul className="path" aria-label="Path">
        {cv.path.map((step) => (
          <li key={step.role}>
            <span className="path-role">{step.role}</span>
            <span className="path-org">{step.org}</span>
            <span className="path-when">{step.when}</span>
          </li>
        ))}
      </ul>
      <p className="cv-pdf">
        <a className="chevron" href={cv.pdf} aria-label="Curriculum vitae PDF">Full CV (PDF)</a>
        <span className="meta"> · Updated {cv.updated}</span>
      </p>
    </section>
  );
}
