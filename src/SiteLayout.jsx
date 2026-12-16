import React from 'react';

function Wordmark() {
  return (
    <>
      <span className="trail-mark" aria-hidden="true" />
      <span className="brand-name">HappyTrails</span>
      <span className="brand-tagline">Digital trail magic</span>
    </>
  );
}

export default function SiteLayout({ isDemo = false, children }) {
  const homePrefix = isDemo ? '../' : '';

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header" id="top">
        <div className="header-inner">
          <a className="wordmark" href={isDemo ? '../' : '#top'} aria-label="HappyTrails home">
            <Wordmark />
          </a>
          <nav aria-label="Main navigation">
            <a className="nav-link" href={`${homePrefix}#about`}>About us</a>
            <a className="nav-link" href={`${homePrefix}#our-story`}>Our story</a>
            <a className="nav-link" href={isDemo ? './' : './demo/'} aria-current={isDemo ? 'page' : undefined}>Demo</a>
          </nav>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p className="wordmark"><Wordmark /></p>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  );
}
