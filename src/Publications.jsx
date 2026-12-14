import React from 'react';
import { ME, papers, thesis, venues } from './content';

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

function Venue({ paper }) {
  if (paper === thesis) return <><i>PhD thesis, Université Paris-Saclay</i>, {paper.year}</>;
  if (paper.venue === 'arXiv') return <i>{venues.arXiv}, {paper.year}</i>;
  return <i>{venues[paper.venue]} ({paper.venue} {paper.year})</i>;
}

function Citation({ paper, number }) {
  return (
    <li>
      <span className="citation-number" aria-hidden="true">[{number}]</span>
      <span>
        <Authors names={paper.authors} />. <a className="paper-title" href={paper.url} lang={paper.lang}>{paper.title}</a>.{' '}
        <Venue paper={paper} />.
        {paper.note && <> {paper.note}.</>}
        {paper.file && <> [<a href={paper.file.href} aria-label={`${paper.file.label}: ${paper.title}`}>{paper.file.label}</a>]</>}
        {paper.post && <> [<a href={paper.post} aria-label={`post: ${paper.title}`}>post</a>]</>}
      </span>
    </li>
  );
}

const peerReviewed = papers.filter((paper) => paper.venue !== 'arXiv');
const groups = [
  { id: 'preprints', label: 'Preprints', items: papers.filter((paper) => paper.venue === 'arXiv'), start: papers.length + 1 },
  { id: 'peer-reviewed', label: 'Peer-reviewed', items: peerReviewed, start: peerReviewed.length + 1 },
  { id: 'thesis', label: 'Thesis', items: [thesis], start: 1 },
];

export default function Publications() {
  return (
    <section aria-label="Papers">
      {groups.map(({ id, label, items, start }) => (
        <div className="paper-group" key={id}>
          <h2 id={id}>{label}</h2>
          <ol className="papers" aria-labelledby={id} role="list" reversed start={start}>
            {items.map((paper, index) => <Citation key={paper.title} paper={paper} number={start - index} />)}
          </ol>
        </div>
      ))}
    </section>
  );
}
