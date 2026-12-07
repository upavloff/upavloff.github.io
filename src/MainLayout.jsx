import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';

const pages = [
  ['/', 'Publications'],
  ['/posts', 'Posts'],
  ['/cv', 'CV'],
  ['/talk', 'Talks'],
];
const themeKey = 'theme';

function savedTheme() {
  try {
    const value = window.localStorage.getItem(themeKey);
    return value === 'dark' || value === 'light' ? value : 'system';
  } catch {
    return 'system';
  }
}

export default function MainLayout() {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState(savedTheme);
  const page = pages.find(([path]) => path === pathname);

  useEffect(() => {
    document.title = (page?.[1] ?? 'Page not found') + ' | Ulysse Pavloff';
  }, [page]);

  // index.html applies the saved theme before first paint; this keeps it in sync after a change.
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') delete root.dataset.theme;
    else root.dataset.theme = theme;
    try {
      if (theme === 'system') window.localStorage.removeItem(themeKey);
      else window.localStorage.setItem(themeKey, theme);
    } catch {
      // The visible theme still works when browser storage is blocked.
    }
  }, [theme]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <div className="wrap site-header">
          <nav aria-label="Main navigation">
            <ul>{pages.map(([path, label]) => <li key={path}><NavLink to={path} end>{label}</NavLink></li>)}</ul>
          </nav>
        </div>
      </header>
      <div className={page ? 'wrap layout' : 'wrap layout not-found'}>
        <aside className="profile" aria-labelledby="profile-name">
          <h1 id="profile-name">Ulysse Pavloff</h1>
          <p className="role">Postdoctoral researcher<br /><a href="https://crypto.unibe.ch/up/">University of Bern</a></p>
          <p className="summary">I study the robustness of distributed systems when participants may be Byzantine, rational, or both, with blockchains as my main application.</p>
          <ul className="profile-links">
            <li><a href="mailto:ulysse.pavloff@unibe.ch">Email</a></li>
            <li><a href="https://scholar.google.com/citations?user=f1mEJ54AAAAJ">Google Scholar</a></li>
            <li><a href="https://github.com/upavloff">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/ulysse-pavloff">LinkedIn</a></li>
          </ul>
        </aside>
        <main id="main" tabIndex={-1}><Outlet /></main>
      </div>
      <footer className="wrap site-footer">
        <span>Ulysse Pavloff · Bern, Switzerland</span>
        <label>Appearance <select value={theme} onChange={(event) => setTheme(event.target.value)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></label>
      </footer>
    </>
  );
}
