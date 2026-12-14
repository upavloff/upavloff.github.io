import React from 'react';
import { talks } from './content';
import { formatMonth } from './format';

export default function Talks() {
  return (
    <section aria-label="Talks">
      <ul className="plain" role="list">
        {talks.map((talk) => (
          <li key={talk.date + talk.event}>
            <span lang={talk.lang}>{talk.title}</span>.{' '}
            <span className="entry-detail">{talk.event}, {talk.place}, <time dateTime={talk.date}>{formatMonth(talk.date)}</time>.</span>
            {talk.slides && <> [<a href={talk.slides} aria-label={`${talk.title} slides`}>slides</a>]</>}
          </li>
        ))}
      </ul>
    </section>
  );
}
