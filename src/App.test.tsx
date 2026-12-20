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
      '<figcaption>The White Rabbit, illustrated by John Tenniel</figcaption>',
    );
  });

  it('links directly to the About page from the introduction', () => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain('<a href="/about/">More about me ');
  });

  it('provides a focusable destination for the Projects navigation link', () => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain('<section id="projects" tabindex="-1"');
    expect(markup).toContain('<h2>Recent projects</h2>');
  });

  it.each([
    {
      name: 'Scrumbop',
      href: 'https://scrumbop.com/',
      icon: '/assets/scrumbop-favicon.svg',
      description: 'Scrumbop is a casual sports simulation for people too busy for real sports.',
    },
    {
      name: 'Primetime',
      href: 'https://primetimemine.com/',
      icon: '/assets/primetime-favicon.svg',
      description:
        'A quixotic effort to revive primetime television. Build and share your own weekly TV schedule.',
    },
    {
      name: 'Minwell',
      href: 'https://github.com/klenwell/minwell',
      icon: '/assets/white-rabbit.gif',
      description:
        'This site is an open exploration of how to build software quickly and maintainably with AI agents.',
    },
  ])(
    'introduces $name with its approved description, icon, and public link',
    ({ name, href, icon, description }) => {
      const markup = renderToStaticMarkup(<App />);
      const project = markup
        .match(/<article>.*?<\/article>/g)
        ?.find((card) => card.includes(`>${name}</a>`));

      expect(project).toContain(`<a href="${href}" target="_blank" rel="noopener noreferrer">`);
      expect(project).toContain(`src="${icon}" alt="" width="44" height="44"`);
      expect(project).toContain(`<p>${description}</p>`);
    },
  );

  it('describes the product management and AI-assisted development process', () => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain('<h2>How I work</h2>');
    expect(markup).toContain(
      'I establish the product goals, define small deliverables with clear acceptance criteria, and then use agents to implement and test each step.',
    );
    expect(markup).toContain(
      'Continuous integration, independent PR review, and my own review help maintain quality as we move quickly.',
    );
  });

  it.each([
    {
      label: 'Read the pitch',
      href: 'https://github.com/klenwell/minwell/blob/main/docs/pitches/20261219-first-pitch.md',
    },
    { label: 'Explore the Project', href: 'https://github.com/users/klenwell/projects/6' },
    { label: 'See a step issue', href: 'https://github.com/klenwell/minwell/issues/3' },
    { label: 'See a step PR', href: 'https://github.com/klenwell/minwell/pull/6' },
    {
      label: 'View v0.1.0 release',
      href: 'https://github.com/klenwell/minwell/releases/tag/v0.1.0',
    },
  ])('provides the development-process link $label', ({ label, href }) => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain(
      `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`,
    );
  });

  it('describes consulting interests alongside full-time leadership availability', () => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain('<h2>Work with me</h2>');
    expect(markup).toContain(
      'I’m looking for my next full-time engineering leadership role. I’m also open to consulting, contract, and part-time work, particularly web development, engineering practices, and practical AI-assisted workflows.',
    );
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
