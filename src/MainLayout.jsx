import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import picProfile from './assets/picProfile.jpeg';
import { news } from './content';
import { formatDate } from './format';

// Talks stays in the tab row but is only revealed on hover, keyboard focus, when open, or on touch screens.
const pages = [
  ['/', 'Publications'],
  ['/posts', 'Posts'],
  ['/cv', 'CV'],
  ['/talk', 'Talks', 'tab-hidden'],
];
const themeKey = 'theme';
const darkQuery = '(prefers-color-scheme: dark)';
const systemTheme = () => (window.matchMedia?.(darkQuery).matches ? 'dark' : 'light');

function initialTheme() {
  try {
    const value = window.localStorage.getItem(themeKey);
    if (value === 'dark' || value === 'light') return value;
  } catch {
    // Storage blocked: fall back to the system setting.
  }
  return systemTheme();
}

export default function MainLayout() {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState(initialTheme);
  const page = pages.find(([path]) => path === pathname);

  useEffect(() => {
    document.title = (page?.[1] ?? 'Page not found') + ' | Ulysse Pavloff';
  }, [page]);

  // index.html applies a saved theme before first paint; this keeps it in sync after a change.
  // The choice is only stored when it differs from the system setting, so the site follows
  // the system again as soon as the visitor switches back.
  useEffect(() => {
    const root = document.documentElement;
    const matchesSystem = theme === systemTheme();
    if (matchesSystem) delete root.dataset.theme;
    else root.dataset.theme = theme;
    try {
      if (matchesSystem) window.localStorage.removeItem(themeKey);
      else window.localStorage.setItem(themeKey, theme);
    } catch {
      // The visible theme still works when browser storage is blocked.
    }
  }, [theme]);

  const next = theme === 'dark' ? 'light' : 'dark';

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className={`theme-zone${theme === 'dark' ? ' is-dark' : ''}`}>
        <button type="button" className="theme-toggle" aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`} onClick={() => setTheme(next)}>
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6z" /></svg>
          )}
        </button>
      </div>
      <div className={page ? 'wrap layout' : 'wrap layout not-found'}>
        <aside className="profile" aria-labelledby="profile-name">
          <img className="profile-photo" src={picProfile} alt="" width="96" height="96" />
          <h1 id="profile-name">Ulysse Pavloff</h1>
          <p className="role">Postdoctoral researcher<br /><a href="https://crypto.unibe.ch/up/">University of Bern</a></p>
          <p className="summary">I study the robustness of distributed systems when participants may be Byzantine, rational, or both, with blockchains as my main application.</p>
          <ul className="profile-links">
            <li><a href="mailto:ulysse.pavloff@unibe.ch">Email</a></li>
            <li><a href="https://scholar.google.com/citations?user=f1mEJ54AAAAJ">Google Scholar</a></li>
            <li><a href="https://dblp.org/pid/331/3775.html">DBLP</a></li>
            <li><a href="https://github.com/upavloff">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/ulysse-pavloff">LinkedIn</a></li>
          </ul>
        </aside>
        <section className="latest" aria-labelledby="latest-heading">
          <h2 id="latest-heading">Latest</h2>
          <ul>
            {news.map((item) => (
              <li key={item.date + item.text}>
                <time dateTime={item.date}>{formatDate(item.date)}</time>
                <span>{item.href ? <a href={item.href}>{item.text}</a> : item.text}</span>
              </li>
            ))}
          </ul>
        </section>
        <div className="content">
          <nav className="tabs" aria-label="Main navigation">
            <ul>
              {pages.map(([path, label, extra]) => (
                <li key={path} className={extra}><NavLink to={path} end>{label}</NavLink></li>
              ))}
            </ul>
          </nav>
          <main id="main" tabIndex={-1}><Outlet /></main>
        </div>
      </div>
      <footer className="wrap site-footer">
        <span>Ulysse Pavloff · Bern, Switzerland</span>
      </footer>
    </>
  );
}
