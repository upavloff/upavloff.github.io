import React from 'react';
import { talks } from './content';
import { formatDate } from './format';

export default function Talks() {
  return (
    <section aria-labelledby="talks-heading">
      <h2 id="talks-heading">Talks</h2>
      <ul className="entries">
        {talks.map((talk) => (
          <li className="entry has-preview" key={talk.date + talk.event}>
            <div>
              <h3 lang={talk.lang}>{talk.title}</h3>
              <p className="meta">{talk.event} · {talk.place} · <time dateTime={talk.date}>{formatDate(talk.date)}</time></p>
            </div>
            {talk.slides && (
              <a className="action" href={talk.slides} aria-label={`${talk.title} slides`}>Slides <span aria-hidden="true">↗</span></a>
            )}
            {talk.image && <img className="preview" src={talk.image} alt="" loading="lazy" decoding="async" />}
          </li>
        ))}
      </ul>
    </section>
  );
}
