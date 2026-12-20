import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { StyleGuide } from './StyleGuide';

const palette = {
  paper: '#fdfbf7',
  ink: '#272a24',
  muted: '#5a5d53',
  accent: '#345346',
  rule: '#d6cdbd',
  inset: '#eee9dd',
};

describe('Style Guide', () => {
  it('presents a live visual reference with a route back to the homepage', () => {
    const markup = renderToStaticMarkup(<StyleGuide palette={palette} />);

    expect(markup).toContain('<h1>Style Guide</h1>');
    expect(markup).toContain('<a class="primary-link" href="/">Back to Home</a>');
  });

  it('links to the public design specification', () => {
    const markup = renderToStaticMarkup(<StyleGuide palette={palette} />);

    expect(markup).toContain(
      '<a href="https://github.com/klenwell/minwell/blob/main/docs/design.md" target="_blank" rel="noopener noreferrer">Read the design specification</a>',
    );
  });

  it('marks the Style Guide footer link as the current page', () => {
    const markup = renderToStaticMarkup(<StyleGuide palette={palette} />);

    expect(markup).toContain('<a href="/style/" aria-current="page">Style Guide</a>');
    expect(markup.match(/aria-current="page"/g)).toHaveLength(1);
  });

  it.each([
    { name: 'Paper', token: 'paper', value: '#fdfbf7' },
    { name: 'Ink', token: 'ink', value: '#272a24' },
    { name: 'Muted', token: 'muted', value: '#5a5d53' },
    { name: 'Accent', token: 'accent', value: '#345346' },
    { name: 'Rule', token: 'rule', value: '#d6cdbd' },
    { name: 'Inset', token: 'inset', value: '#eee9dd' },
  ])('shows the $name swatch with its CSS token and actual value', ({ name, token, value }) => {
    const markup = renderToStaticMarkup(<StyleGuide palette={palette} />);

    expect(markup).toContain(
      `style="background-color:var(--${token})" aria-hidden="true"></div><dt>${name}</dt><dd class="guide-label"><code>--${token}</code> <code>${value}</code></dd>`,
    );
  });

  it.each([
    { label: 'Ink on paper', ratio: '14.08:1' },
    { label: 'Muted on paper', ratio: '6.50:1' },
    { label: 'Accent on paper', ratio: '8.22:1' },
    { label: 'Muted on inset', ratio: '5.55:1' },
    { label: 'Paper on accent', ratio: '8.22:1' },
  ])('shows the calculated contrast for $label', ({ label, ratio }) => {
    const markup = renderToStaticMarkup(<StyleGuide palette={palette} />);

    expect(markup).toContain(`<span>${label}</span><strong>${ratio}</strong>`);
  });

  it('updates displayed token values and calculated contrast when the palette changes', () => {
    const markup = renderToStaticMarkup(
      <StyleGuide palette={{ ...palette, ink: '#000000', paper: '#ffffff' }} />,
    );

    expect(markup).toContain('<code>--ink</code> <code>#000000</code>');
    expect(markup).toContain('<code>--paper</code> <code>#ffffff</code>');
    expect(markup).toContain('<span>Ink on paper</span><strong>21.00:1</strong>');
  });

  it('renders heading specimens with the shared production type styles and a single H1', () => {
    const markup = renderToStaticMarkup(<StyleGuide palette={palette} />);

    expect(markup).toContain('<p class="heading-1">Tom Atwell</p>');
    expect(markup).toContain('<p class="heading-2">Career highlights</p>');
    expect(markup).toContain('<p class="heading-3">FormulaFolios Investments</p>');
    expect(markup.match(/<h1>/g)).toHaveLength(1);
  });

  it('labels the type sizes in rem and identifies viewport-based scaling', () => {
    const markup = renderToStaticMarkup(<StyleGuide palette={palette} />);

    expect(markup).toContain('H1 · Barlow 600 · 2.25–4.5 rem (5vw)');
    expect(markup).toContain('H2 · Lora 500 · 2.15–2.65 rem (3.5vw)');
    expect(markup).toContain('Lead · Lora 400 · 1.125–1.25 rem');
    expect(markup).toContain('Body · Lora 400 · 1.125 rem');
  });

  it('shows the existing subtitle, lead, body, secondary, and utility styles', () => {
    const markup = renderToStaticMarkup(<StyleGuide palette={palette} />);

    expect(markup).toContain('<p class="subtitle">Hands-on engineering leader</p>');
    expect(markup).toContain('<p class="lead">I enjoy building and leading teams');
    expect(markup).toContain('<strong>bold text (700)</strong>, and <em>italic text</em>');
    expect(markup).toContain('<p class="availability">Based in Orange County');
    expect(markup).toContain('<p class="date">2022–2026</p>');
  });

  it('presents live primary and ordinary link specimens', () => {
    const markup = renderToStaticMarkup(<StyleGuide palette={palette} />);

    expect(markup).toContain('<a class="primary-link" href="/#contact">Get in touch</a>');
    expect(markup).toContain('<a href="/about/">More about me ');
  });

  it('uses the approved framed images and their production captions', () => {
    const markup = renderToStaticMarkup(<StyleGuide palette={palette} />);

    expect(markup).toContain('<figure class="illustration"><img src="/assets/white-rabbit.gif"');
    expect(markup).toContain(
      '<figcaption>The White Rabbit, illustrated by John Tenniel</figcaption>',
    );
    expect(markup).toContain('<figure class="portrait"><img src="/assets/tom-atwell.jpg"');
    expect(markup).toContain('<figcaption>Tom getting mogged by Archie</figcaption>');
  });

  it('renders the project cards with the revised Primetime Mine description', () => {
    const markup = renderToStaticMarkup(<StyleGuide palette={palette} />);

    expect(markup).toContain('<h2>Recent projects</h2>');
    expect(markup).toContain('>Scrumbop</a>');
    expect(markup).toContain('>Primetime Mine</a>');
    expect(markup).toContain('>Minwell</a>');
    expect(markup).toContain(
      'A quixotic campaign to revive primetime television. Build and share your own weekly TV schedule.',
    );
  });
});
