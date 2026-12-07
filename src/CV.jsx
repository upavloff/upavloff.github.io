import React from 'react';
import { cv } from './content';
import picProfile from './assets/picProfile.jpeg';

function Timeline({ id, title, items }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul className="entries">
        {items.map((item) => (
          <li className="entry" key={item.role + item.org}>
            <div>
              <h3>{item.role}</h3>
              <p className="meta">{item.org}</p>
              {item.detail && <p className="venue">{item.detail}</p>}
            </div>
            {item.when && <span className="when">{item.when}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function CV() {
  return (
    <>
      <section aria-labelledby="cv-heading">
        <h2 id="cv-heading">CV</h2>
        <div className="cv-intro">
          <img className="portrait" src={picProfile} alt="Portrait of Ulysse Pavloff" width="132" height="132" />
          <div>
            <p className="cv-bio">
              I combine distributed algorithms and fault tolerance with game theory and mechanism design. My current
              topics are incentive mechanisms, timing and communication in consensus, and strategic information and
              privacy. My PhD showed how Ethereum’s inactivity leak and penalties can both strengthen and compromise
              its robustness.
            </p>
            <p className="cv-pdf">
              <a href={cv.pdf} aria-label="Curriculum vitae PDF">Full CV (PDF) <span aria-hidden="true">↗</span></a>
              <span className="meta"> · Updated {cv.updated}</span>
            </p>
          </div>
        </div>
      </section>
      <Timeline id="experience-heading" title="Experience" items={cv.experience} />
      <Timeline id="education-heading" title="Education" items={cv.education} />
      <Timeline id="teaching-heading" title="Teaching & supervision" items={cv.teaching} />
    </>
  );
}
