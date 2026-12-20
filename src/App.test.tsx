import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('Homepage', () => {
  it('introduces Tom and his professional identity', () => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain('<h1>Tom Atwell</h1>');
    expect(markup).toContain('Hands-on engineering leader');
    expect(markup).toContain('software manager and product engineer');
  });

  it('states his availability for employment and consulting', () => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain(
      'Available for full-time engineering leadership, consulting, and part-time work.',
    );
  });

  it('presents the approved illustration with descriptive alternative text and credit', () => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain(
      '<img src="/assets/white-rabbit.gif" alt="The White Rabbit in a waistcoat, checking a pocket watch, illustrated by John Tenniel"',
    );
    expect(markup).toContain(
      '<figcaption>The White Rabbit, illustrated by John Tenniel.</figcaption>',
    );
  });

  it('links directly to the About page from the introduction', () => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain('<a href="/about/">More about me ');
  });

  it('links the introduction and navigation to the contact section', () => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain('href="#contact">Get in touch</a>');
    expect(markup).toContain('href="/#contact">Contact</a>');
    expect(markup).toContain('<section id="contact" tabindex="-1"');
  });

  it('offers LinkedIn as the primary contact action followed by the public email', () => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain(
      '<a class="primary-link" href="https://www.linkedin.com/in/klenwell/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a><a href="mailto:klenwell@gmail.com">klenwell@gmail.com</a>',
    );
  });
});
