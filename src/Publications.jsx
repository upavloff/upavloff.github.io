import React from 'react';
import { ME, papers, thesis, venues } from './content';

// "Yackolley Amoussou-Guenou" -> "Y. Amoussou-Guenou"; my own name is set in bold.
function Authors({ names }) {
  return names.map((name, i) => {
    const [first, ...rest] = name.split(' ');
    const short = `${first[0]}. ${rest.join(' ')}`;
    return (
      <React.Fragment key={name}>
        {i > 0 && ', '}
        {name === ME ? <strong>{short}</strong> : <span title={name}>{short}</span>}
      </React.Fragment>
    );
  });
}

function Paper({ paper }) {
  return (
    <li className="entry">
      <div>
        <h3 lang={paper.lang}><a href={paper.url}>{paper.title}</a></h3>
        <p className="meta"><Authors names={paper.authors} /></p>
        <p className="venue">
          <span className="badge"><abbr title={venues[paper.venue]}>{paper.venue}</abbr> {paper.year}</span>
          {paper.note && <span className="note">{paper.note}</span>}
        </p>
      </div>
      {paper.file && (
        <a className="action" href={paper.file.href} aria-label={`${paper.file.label}: ${paper.title}`}>{paper.file.label}</a>
      )}
    </li>
  );
}

const groups = [
  ['peer-reviewed-heading', 'Peer-reviewed', papers.filter((paper) => paper.venue !== 'arXiv')],
  ['preprints-heading', 'Preprints', papers.filter((paper) => paper.venue === 'arXiv')],
];

export default function Publications() {
  return (
    <>
      <section aria-label="Publications">
        {groups.map(([id, label, items]) => (
          <div className="group" key={id}>
            <h2 id={id} className="label">{label}</h2>
            <ul className="entries" aria-labelledby={id}>{items.map((paper) => <Paper key={paper.title} paper={paper} />)}</ul>
          </div>
        ))}
      </section>
      <section aria-labelledby="thesis-heading" className="group">
        <h2 id="thesis-heading" className="label">PhD thesis</h2>
        <ul className="entries">
          <li className="entry">
            <div>
              <h3><a href={thesis.url}>{thesis.title}</a></h3>
              <p className="meta">{thesis.meta}</p>
            </div>
            <a className="action" href={thesis.file} aria-label="PhD thesis PDF">PDF</a>
          </li>
        </ul>
      </section>
    </>
  );
}
