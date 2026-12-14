import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import App from './App';
import { papers, posts, talks, thesis } from './content';

afterEach(() => {
  cleanup();
  window.history.replaceState(null, '', '/');
  window.localStorage.clear();
  delete document.documentElement.dataset.theme;
});

test('Classic opens on Papers with Peer-reviewed first, then Preprints and Thesis, with no Latest list', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Ulysse Pavloff' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Google Scholar' })).toHaveAttribute('href', 'https://scholar.google.com/citations?user=f1mEJ54AAAAJ');
  expect(screen.getByRole('link', { name: 'DBLP' })).toHaveAttribute('href', 'https://dblp.org/pid/331/3775.html');
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/ulysse-pavloff');
  expect(screen.queryByRole('heading', { name: 'Latest' })).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Papers' })).toHaveAttribute('aria-current', 'page');
  const list = within(screen.getByRole('region', { name: 'Papers' }));
  expect(list.getAllByRole('heading').map((heading) => heading.textContent)).toEqual(['Peer-reviewed', 'Preprints', 'Thesis']);
  for (const paper of papers) {
    const group = list.getByRole('list', { name: paper.venue === 'arXiv' ? 'Preprints' : 'Peer-reviewed' });
    expect(within(group).getByRole('link', { name: paper.title, exact: true })).toHaveAttribute('href', paper.url);
  }
  expect(within(list.getByRole('list', { name: 'Thesis' })).getByRole('link', { name: thesis.title })).toHaveAttribute('href', thesis.url);
  expect(list.getAllByRole('listitem')).toHaveLength(papers.length + 1);
  expect(list.getAllByText('U. Pavloff', { selector: 'strong' })).toHaveLength(papers.length + 1);
  expect(screen.queryByRole('button', { name: 'Selected' })).not.toBeInTheDocument();
});

test('Classic shows Writing and Talks on their own routes and only links to the CV PDF', () => {
  render(<App />);
  const nav = within(screen.getByRole('navigation', { name: 'Sections' }));
  const main = within(screen.getByRole('main'));
  expect(nav.getAllByRole('link').map((link) => link.textContent)).toEqual(['Papers', 'Writing', 'Talks']);
  expect(screen.getByRole('link', { name: 'CV' })).toHaveAttribute('href', '/Pavloff_CV.pdf');

  fireEvent.click(nav.getByRole('link', { name: 'Writing' }));
  expect(window.location.pathname).toBe('/writing');
  const writing = within(main.getByRole('region', { name: 'Writing' }));
  expect(writing.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual(posts.map((post) => post.url));
  expect(writing.getByRole('link', { name: 'Optimal Dynamic Fees for L2s: A Vault Approach' })).toBeVisible();
  expect(main.getAllByRole('region')).toHaveLength(1);

  fireEvent.click(nav.getByRole('link', { name: 'Talks' }));
  expect(window.location.pathname).toBe('/talk');
  const talkList = within(main.getByRole('region', { name: 'Talks' }));
  expect(talkList.getAllByRole('listitem').map((item) => item.firstElementChild.textContent)).toEqual(talks.map((talk) => talk.title));
  expect(talkList.getByRole('link', { name: /PoS Consensus Protocol slides/ })).toHaveAttribute('href', '/talks/IC3_presentation.pdf');
  expect(main.getAllByRole('region')).toHaveLength(1);
});

test('switches theme and forgets the choice once it matches the system', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
  expect(document.documentElement.dataset.theme).toBe('dark');
  expect(window.localStorage.getItem('theme')).toBe('dark');
  fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
  expect(document.documentElement.dataset.theme).toBeUndefined();
  expect(window.localStorage.getItem('theme')).toBeNull();
});

test.each([
  ['/posts', '/writing', 'Writing'],
  ['/talks', '/talk', 'Talks'],
])('redirects old %s bookmarks to %s', (oldPath, canonical, name) => {
  window.history.replaceState(null, '', oldPath);
  render(<App />);
  expect(window.location.pathname).toBe(canonical);
  expect(screen.getByRole('region', { name })).toBeVisible();
  expect(screen.getByRole('link', { name })).toHaveAttribute('aria-current', 'page');
});

test('opens the CV PDF from the old /cv address', () => {
  window.history.replaceState(null, '', '/cv');
  render(<App />);
  expect(window.location.pathname).toBe('/Pavloff_CV.pdf');
  expect(screen.queryByRole('list', { name: 'Path' })).not.toBeInTheDocument();
});

test('shows the orphaned-fork 404 inside the site layout', () => {
  window.history.replaceState(null, '', '/no-such-page');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'This page lost the fork choice.' })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: /\/no-such-page loses the fork choice/ })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Reorg to canonical chain/ })).toHaveAttribute('href', '/');
  expect(screen.getByRole('navigation')).toBeInTheDocument();
  expect(document.title).toBe('Page not found | Ulysse Pavloff');
  fireEvent.click(screen.getByRole('button', { name: 'Replay' }));
  expect(screen.getByRole('heading', { name: 'This page lost the fork choice.' })).toBeInTheDocument();
});
