import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import App from './App';

afterEach(() => {
  cleanup();
  window.history.replaceState(null, '', '/');
});

test('shows identity, Scholar and all seven publications without a disclosure', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /ulysse pavloff/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Google Scholar' })).toHaveAttribute('href', 'https://scholar.google.com/citations?user=f1mEJ54AAAAJ');
  const list = within(screen.getByRole('region', { name: 'Publications' }));
  expect(list.getAllByRole('listitem')).toHaveLength(7);
  expect(list.getByText(/Sequential Elimination Voting Games/)).toBeVisible();
  expect(list.queryByText(/Earlier papers/)).not.toBeInTheDocument();
});

test('keeps four separate routes and all ten posts', () => {
  render(<App />);
  const nav = within(screen.getByRole('navigation'));
  fireEvent.click(nav.getByRole('link', { name: 'Posts' }));
  expect(window.location.pathname).toBe('/posts');
  expect(within(screen.getByRole('region', { name: 'Posts' })).getAllByRole('listitem')).toHaveLength(10);
  expect(screen.queryByRole('region', { name: 'Publications' })).not.toBeInTheDocument();
  fireEvent.click(nav.getByRole('link', { name: 'CV' }));
  expect(screen.getByRole('link', { name: 'Curriculum vitae PDF' })).toHaveAttribute('href', '/Pavloff_CV.pdf');
  fireEvent.click(nav.getByRole('link', { name: 'Talks' }));
  expect(window.location.pathname).toBe('/talk');
  expect(screen.getByRole('link', { name: /PoS slides/ })).toHaveAttribute('href', '/talks/IC3_presentation.pdf');
});

test('supports a direct link to Posts', () => {
  window.history.replaceState(null, '', '/posts');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Posts' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Posts' })).toHaveAttribute('aria-current', 'page');
});
