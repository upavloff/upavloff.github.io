import React from 'react';
import { papers, thesis, venues } from './content';

export default function Publications() {
  return (
    <>
      <section aria-labelledby="publications-heading">
        <h2 id="publications-heading">Publications</h2>
        <ul className="entries">
          {papers.map((paper) => (
            <li className="entry" key={paper.title}>
              <div>
                <h3 lang={paper.lang}><a href={paper.url}>{paper.title}</a></h3>
                <p className="meta">{paper.authors.join(', ')}</p>
                <p className="venue">
                  <abbr title={venues[paper.venue]}>{paper.venue}</abbr> · {paper.year}
                  {paper.note && <> · {paper.note}</>}
                </p>
              </div>
              {paper.file && (
                <a className="action" href={paper.file.href} aria-label={`${paper.file.label}: ${paper.title}`}>
                  {paper.file.label} <span aria-hidden="true">↗</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="thesis-heading">
        <h2 id="thesis-heading">Thesis</h2>
        <ul className="entries">
          <li className="entry">
            <div>
              <h3><a href={thesis.url}>{thesis.title}</a></h3>
              <p className="meta">{thesis.meta}</p>
            </div>
            <a className="action" href={thesis.file} aria-label="PhD thesis PDF">PDF <span aria-hidden="true">↗</span></a>
          </li>
        </ul>
        <p className="index-link"><a href="https://dblp.org/pid/331/3775.html">Full list on DBLP ↗</a></p>
      </section>
    </>
  );
}
