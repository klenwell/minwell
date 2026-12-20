import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { linkedIn } from './links';

interface ExternalLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export function ExternalLink({ href, className, children }: ExternalLinkProps) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

interface SiteLayoutProps {
  page: 'home' | 'about' | 'style';
  children: ReactNode;
}

export function SiteLayout({ page, children }: SiteLayoutProps) {
  useEffect(() => {
    // The browser may try to scroll to the initial fragment before React mounts.
    const target = document.getElementById(window.location.hash.slice(1));
    target?.focus({ preventScroll: true });
    target?.scrollIntoView();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="page">
        <header className="masthead">
          <a className="wordmark" href="/">
            Minwell Consulting
          </a>
          <nav aria-label="Main navigation">
            <a href="/" aria-current={page === 'home' ? 'page' : undefined}>
              Home
            </a>
            <a href="/about/" aria-current={page === 'about' ? 'page' : undefined}>
              About
            </a>
            <a href="/#projects">Projects</a>
            <a href="/#contact">Contact</a>
          </nav>
        </header>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer className="footer">
          <span>Minwell Consulting · Tom Atwell</span>
          <div className="inline-links">
            <ExternalLink href="https://github.com/klenwell">GitHub</ExternalLink>
            <ExternalLink href={linkedIn}>LinkedIn</ExternalLink>
            <a href="/style/" aria-current={page === 'style' ? 'page' : undefined}>
              Style Guide
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
