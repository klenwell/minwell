import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { About } from './About';

describe('About page', () => {
  it('introduces Tom as an engineering manager and full-stack developer', () => {
    const markup = renderToStaticMarkup(<About />);

    expect(markup).toContain('<h1>About Tom</h1>');
    expect(markup).toContain('Engineering manager &amp; full-stack developer');
  });

  it('describes his literature and creative-writing background', () => {
    const markup = renderToStaticMarkup(<About />);

    expect(markup).toContain(
      'English literature at UC San Diego and creative writing at UC Irvine',
    );
  });

  it('presents the approved portrait with alternative text and caption', () => {
    const markup = renderToStaticMarkup(<About />);

    expect(markup).toContain(
      '<img src="/assets/tom-atwell.jpg" alt="Tom Atwell smiling with Archie the cat behind him"',
    );
    expect(markup).toContain('<figcaption>Tom getting mogged by Archie</figcaption>');
  });

  it('presents the Doxo and FormulaFolios career highlights', () => {
    const markup = renderToStaticMarkup(<About />);

    expect(markup).toContain('<h2>Career highlights</h2>');
    expect(markup).toContain('<h3>Doxo</h3>');
    expect(markup).toContain('AI-first development with Claude Code');
    expect(markup).toContain('<h3>FormulaFolios Investments</h3>');
    expect(markup).toContain('four integrated products, including online investor onboarding.');
  });

  it('presents LinkedIn as the primary profile action before the résumé', () => {
    const markup = renderToStaticMarkup(<About />);

    expect(markup).toContain(
      '<a class="primary-link" href="https://www.linkedin.com/in/klenwell/" target="_blank" rel="noopener noreferrer">LinkedIn profile</a><a href="https://docs.google.com/document/',
    );
  });

  it('links the introductory contact action to the homepage contact section', () => {
    const markup = renderToStaticMarkup(<About />);

    expect(markup).toContain('<a href="/#contact">Get in touch ');
  });

  it('invites visitors to explore recent projects from the contact section', () => {
    const markup = renderToStaticMarkup(<About />);

    expect(markup).toContain('Explore my <a href="/#projects">recent projects</a>,');
  });

  it('provides a direct email contact action', () => {
    const markup = renderToStaticMarkup(<About />);

    expect(markup).toContain(
      '<a class="primary-link" href="mailto:klenwell@gmail.com">klenwell@gmail.com</a>',
    );
  });
});
