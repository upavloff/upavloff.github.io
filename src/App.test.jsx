import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import App from './App';
import { news, papers, posts, talks } from './content';

afterEach(() => {
  cleanup();
  window.history.replaceState(null, '', '/');
});

test('shows identity, Latest, and every publication by default', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /ulysse pavloff/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Google Scholar' })).toHaveAttribute('href', 'https://scholar.google.com/citations?user=f1mEJ54AAAAJ');
  expect(screen.getByRole('link', { name: 'DBLP' })).toHaveAttribute('href', 'https://dblp.org/pid/331/3775.html');
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/ulysse-pavloff');
  expect(within(screen.getByRole('region', { name: 'Latest' })).getAllByRole('listitem')).toHaveLength(news.length);
  const list = within(screen.getByRole('region', { name: 'Publications' }));
  expect(list.getAllByRole('listitem')).toHaveLength(papers.length);
  expect(within(screen.getByRole('list', { name: 'Preprints' })).getAllByRole('listitem')).toHaveLength(papers.filter((paper) => paper.venue === 'arXiv').length);
  expect(screen.queryByRole('button', { name: 'Selected' })).not.toBeInTheDocument();
  expect(list.getAllByText('U. Pavloff')[0].tagName).toBe('STRONG');
});

test('opens each tab below the tab row, with a short CV page', () => {
  render(<App />);
  const nav = within(screen.getByRole('navigation'));
  fireEvent.click(nav.getByRole('link', { name: 'Posts' }));
  expect(window.location.pathname).toBe('/posts');
  expect(within(screen.getByRole('region', { name: 'Posts' })).getAllByRole('listitem')).toHaveLength(posts.length);
  expect(screen.queryByRole('region', { name: 'Publications' })).not.toBeInTheDocument();
  fireEvent.click(nav.getByRole('link', { name: 'CV' }));
  expect(screen.getByRole('link', { name: 'Curriculum vitae PDF' })).toHaveAttribute('href', '/Pavloff_CV.pdf');
  expect(screen.getByRole('list', { name: 'Path' })).toBeInTheDocument();
  fireEvent.click(nav.getByRole('link', { name: 'Talks' }));
  expect(window.location.pathname).toBe('/talk');
  expect(screen.getByRole('link', { name: /PoS Consensus Protocol slides/ })).toHaveAttribute('href', '/talks/IC3_presentation.pdf');
  expect(within(screen.getByRole('region', { name: 'Talks' })).getAllByRole('listitem')).toHaveLength(talks.length);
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

test('supports a direct link to Posts', () => {
  window.history.replaceState(null, '', '/posts');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Posts' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Posts' })).toHaveAttribute('aria-current', 'page');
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
