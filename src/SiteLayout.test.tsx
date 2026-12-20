import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { About } from './About';
import { App } from './App';

describe.each([
  { page: 'homepage', Component: App, currentPath: '/', currentLabel: 'Home' },
  { page: 'About page', Component: About, currentPath: '/about/', currentLabel: 'About' },
])('Shared layout on the $page', ({ Component, currentPath, currentLabel }) => {
  it('links to both pages and identifies the active page', () => {
    const markup = renderToStaticMarkup(<Component />);

    expect(markup).toMatch(
      /<nav aria-label="Main navigation">.*href="\/".*href="\/about\/".*<\/nav>/,
    );
    expect(markup).toContain(`<a href="${currentPath}" aria-current="page">${currentLabel}</a>`);
    expect(markup.match(/aria-current="page"/g)).toHaveLength(1);
  });

  it('provides a skip link to the main content landmark', () => {
    const markup = renderToStaticMarkup(<Component />);

    expect(markup).toContain('<a class="skip-link" href="#main">Skip to content</a>');
    expect(markup).toContain('<main id="main" tabindex="-1">');
  });

  it('links to the recent projects section from the main navigation', () => {
    const markup = renderToStaticMarkup(<Component />);
    const navigation = /<nav aria-label="Main navigation">.*<\/nav>/.exec(markup)?.[0];

    expect(navigation).toContain('<a href="/#projects">Projects</a>');
  });

  it('links to the approved résumé', () => {
    const markup = renderToStaticMarkup(<Component />);

    expect(markup).toContain(
      '<a href="https://docs.google.com/document/d/1k-SOB2kpm5yhFdQIT9x5ROUYxtxNsxrrAM6gbiIWtlw/edit?usp=sharing" target="_blank" rel="noopener noreferrer">View résumé</a>',
    );
  });

  it('links to the public GitHub and LinkedIn profiles in the footer', () => {
    const markup = renderToStaticMarkup(<Component />);
    const footer = /<footer.*<\/footer>/.exec(markup)?.[0];

    expect(footer).toContain('href="https://github.com/klenwell"');
    expect(footer).toContain('href="https://www.linkedin.com/in/klenwell/"');
  });

  it('links to the public Style Guide in the footer', () => {
    const markup = renderToStaticMarkup(<Component />);
    const footer = /<footer.*<\/footer>/.exec(markup)?.[0];

    expect(footer).toContain('<a href="/style/">Style Guide</a>');
  });

  it('opens external web links in a new tab with safe relationship attributes', () => {
    const markup = renderToStaticMarkup(<Component />);
    const externalLinks = markup.match(/<a[^>]*href="https:\/\/[^"]+"[^>]*>/g) ?? [];

    expect(externalLinks.length).toBeGreaterThan(0);
    for (const link of externalLinks) {
      expect(link).toContain('target="_blank"');
      expect(link).toContain('rel="noopener noreferrer"');
    }
  });
});
