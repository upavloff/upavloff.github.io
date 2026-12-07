import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import App from './App';
import { papers, posts, talks } from './content';

afterEach(() => {
  cleanup();
  window.history.replaceState(null, '', '/');
});

test('shows identity, profile links and every publication', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /ulysse pavloff/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Google Scholar' })).toHaveAttribute('href', 'https://scholar.google.com/citations?user=f1mEJ54AAAAJ');
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/ulysse-pavloff');
  const list = within(screen.getByRole('region', { name: 'Publications' }));
  expect(list.getAllByRole('listitem')).toHaveLength(papers.length);
  expect(list.getByText(/Sequential Elimination Voting Games/)).toBeVisible();
  expect(list.queryByText(/Earlier papers/)).not.toBeInTheDocument();
});

test('keeps four separate routes with all posts and talks', () => {
  render(<App />);
  const nav = within(screen.getByRole('navigation'));
  fireEvent.click(nav.getByRole('link', { name: 'Posts' }));
  expect(window.location.pathname).toBe('/posts');
  expect(within(screen.getByRole('region', { name: 'Posts' })).getAllByRole('listitem')).toHaveLength(posts.length);
  expect(screen.queryByRole('region', { name: 'Publications' })).not.toBeInTheDocument();
  fireEvent.click(nav.getByRole('link', { name: 'CV' }));
  expect(screen.getByRole('link', { name: 'Curriculum vitae PDF' })).toHaveAttribute('href', '/Pavloff_CV.pdf');
  expect(screen.getByRole('img', { name: 'Portrait of Ulysse Pavloff' })).toBeInTheDocument();
  expect(screen.getByRole('region', { name: 'Experience' })).toBeInTheDocument();
  fireEvent.click(nav.getByRole('link', { name: 'Talks' }));
  expect(window.location.pathname).toBe('/talk');
  expect(screen.getByRole('link', { name: /PoS Consensus Protocol slides/ })).toHaveAttribute('href', '/talks/IC3_presentation.pdf');
  expect(within(screen.getByRole('region', { name: 'Talks' })).getAllByRole('listitem')).toHaveLength(talks.length);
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
