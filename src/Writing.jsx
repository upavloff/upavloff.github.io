import React from 'react';
import { posts } from './content';
import { formatMonth } from './format';

const sources = { 'ethresear.ch': 'Ethereum Research', 'hackmd.io': 'HackMD', 'nodeguardians.io': 'Node Guardians' };
const sourceOf = (url) => {
  const host = new URL(url).hostname.replace(/^www\./, '');
  return sources[host] ?? host;
};

export default function Writing() {
  return (
    <section aria-label="Writing">
      <ul className="plain" role="list">
        {posts.map((post) => (
          <li key={post.url}>
            <a href={post.url}>{post.title}</a>.{' '}
            <span className="entry-detail">{sourceOf(post.url)}, <time dateTime={post.date}>{formatMonth(post.date)}</time>.</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
