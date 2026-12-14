import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import picProfile from './assets/picProfile.jpeg';
import { cvPdf } from './content';

const pages = [
  ['/', 'Papers'],
  ['/writing', 'Writing'],
  ['/talk', 'Talks', 'tab-hidden'],
];
const themeKey = 'theme';
const darkQuery = '(prefers-color-scheme: dark)';
const systemTheme = () => (window.matchMedia?.(darkQuery).matches ? 'dark' : 'light');

function savedTheme() {
  try {
    const value = window.localStorage.getItem(themeKey);
    if (value === 'dark' || value === 'light') return value;
  } catch {
    // Storage blocked: fall back to the system setting.
  }
  return null;
}

export default function MainLayout() {
  const { pathname } = useLocation();
  const page = pages.find(([path]) => path === (pathname.replace(/\/+$/, '') || '/'));
  const [system, setSystem] = useState(systemTheme);
  const [preference, setPreference] = useState(savedTheme);
  const theme = preference ?? system;
  const next = theme === 'dark' ? 'light' : 'dark';

  useEffect(() => {
    document.title = (page?.[1] ?? 'Page not found') + ' | Ulysse Pavloff';
  }, [page]);

  useEffect(() => {
    const media = window.matchMedia?.(darkQuery);
    const onChange = (event) => setSystem(event.matches ? 'dark' : 'light');
    media?.addEventListener('change', onChange);
    return () => media?.removeEventListener('change', onChange);
  }, []);

  // index.html applies the saved override before first paint.
  useEffect(() => {
    const root = document.documentElement;
    if (preference) root.dataset.theme = preference;
    else delete root.dataset.theme;
    try {
      if (preference) window.localStorage.setItem(themeKey, preference);
      else window.localStorage.removeItem(themeKey);
    } catch {
      // The visible theme still works when browser storage is blocked.
    }
  }, [preference]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <button type="button" className="theme-toggle" aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`} onClick={() => setPreference(next === system ? null : next)}>
        {theme === 'dark' ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6z" /></svg>
        )}
      </button>
      <div className={page ? 'wrap' : 'wrap not-found'}>
        <header className="profile">
          <div>
            <h1>Ulysse Pavloff</h1>
            <p className="role">Postdoctoral researcher, Cryptology and Data Security Group, <a href="https://crypto.unibe.ch/up/">University of Bern</a></p>
            <p className="bio">I study the robustness of distributed systems when participants may be Byzantine, rational, or both, with blockchains as my main application. I combine distributed algorithms and fault tolerance with game theory and mechanism design.</p>
            <p className="contact">
              <a href="mailto:ulysse.pavloff@unibe.ch">Email</a>
              <a href="https://scholar.google.com/citations?user=f1mEJ54AAAAJ">Google Scholar</a>
              <a href="https://dblp.org/pid/331/3775.html">DBLP</a>
              <a href="https://github.com/upavloff">GitHub</a>
              <a href="https://www.linkedin.com/in/ulysse-pavloff">LinkedIn</a>
              <a href={cvPdf}>CV</a>
            </p>
          </div>
          <img className="profile-photo" src={picProfile} alt="" width="124" height="156" />
        </header>
        <nav className="tabs" aria-label="Sections">
          <ul>
            {pages.map(([path, label, extra]) => (
              <li key={path} className={extra}><NavLink to={path} end>{label}</NavLink></li>
            ))}
          </ul>
        </nav>
        <main id="main" tabIndex={-1}><Outlet /></main>
        <footer className="site-footer">Last updated December 2026.</footer>
      </div>
    </>
  );
}
