import React, { useState } from 'react';
import { papers, thesis, venues } from './content';

function Paper({ paper }) {
  return (
    <li className="entry">
      <div>
        <h3 lang={paper.lang}><a href={paper.url}>{paper.title}</a></h3>
        <p className="meta">{paper.authors.join(', ')}</p>
        <p className="venue">
          <abbr title={venues[paper.venue]}>{paper.venue}</abbr> · {paper.year}
          {paper.note && <> · {paper.note}</>}
        </p>
      </div>
      {paper.file && (
        <a className="action" href={paper.file.href} aria-label={`${paper.file.label}: ${paper.title}`}>{paper.file.label}</a>
      )}
    </li>
  );
}

export default function Publications() {
  const [onlySelected, setOnlySelected] = useState(false);
  const shown = onlySelected ? papers.filter((paper) => paper.selected) : papers;

  return (
    <>
      <section aria-labelledby="publications-heading">
        <div className="section-head">
          <h2 id="publications-heading">Publications</h2>
          <div className="segmented" role="group" aria-label="Filter publications">
            <button type="button" aria-pressed={!onlySelected} onClick={() => setOnlySelected(false)}>All</button>
            <button type="button" aria-pressed={onlySelected} onClick={() => setOnlySelected(true)}>Selected</button>
          </div>
        </div>
        <ul className="entries">{shown.map((paper) => <Paper key={paper.title} paper={paper} />)}</ul>
      </section>
      <section aria-labelledby="thesis-heading">
        <h2 id="thesis-heading">Thesis</h2>
        <ul className="entries">
          <li className="entry">
            <div>
              <h3><a href={thesis.url}>{thesis.title}</a></h3>
              <p className="meta">{thesis.meta}</p>
            </div>
            <a className="action" href={thesis.file} aria-label="PhD thesis PDF">PDF</a>
          </li>
        </ul>
        <p className="index-link"><a className="chevron" href="https://dblp.org/pid/331/3775.html">Full list on DBLP</a></p>
      </section>
    </>
  );
}
