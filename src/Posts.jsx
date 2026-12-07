import React from 'react';
import { posts } from './content';
import { formatDate } from './format';

const sources = { 'ethresear.ch': 'Ethereum Research', 'hackmd.io': 'HackMD', 'nodeguardians.io': 'Node Guardians' };
const sourceOf = (url) => {
  const host = new URL(url).hostname.replace(/^www\./, '');
  return sources[host] ?? host;
};

export default function Posts() {
  return (
    <section aria-labelledby="posts-heading">
      <h2 id="posts-heading">Posts</h2>
      <ul className="entries">
        {posts.map((post) => (
          <li className="entry has-preview" key={post.url}>
            <div>
              <h3><a href={post.url}>{post.title} <span aria-hidden="true">↗</span></a></h3>
              <p className="meta">{sourceOf(post.url)} · <time dateTime={post.date}>{formatDate(post.date)}</time></p>
            </div>
            {post.image && <img className="preview" src={post.image} alt="" loading="lazy" decoding="async" />}
          </li>
        ))}
      </ul>
    </section>
  );
}
