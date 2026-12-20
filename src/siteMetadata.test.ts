import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe.each([
  {
    page: 'Home',
    file: '../index.html',
    url: 'https://minwell.org/',
    title: 'Minwell Consulting | Tom Atwell',
    description:
      'Tom Atwell, hands-on engineering manager and software developer. Minwell Consulting.',
  },
  {
    page: 'About',
    file: '../about/index.html',
    url: 'https://minwell.org/about/',
    title: 'About Tom Atwell | Minwell Consulting',
    description:
      "Tom Atwell's experience in engineering leadership, software development, and agentic AI.",
  },
  {
    page: 'Style Guide',
    file: '../style/index.html',
    url: 'https://minwell.org/style/',
    title: 'Style Guide | Minwell Consulting',
    description:
      'The live Minwell Consulting style guide, including typography, colors, and interface patterns.',
  },
])('$page metadata', ({ file, url, title, description }) => {
  it('provides a distinct title and description in the static HTML document', () => {
    const html = readFileSync(new URL(file, import.meta.url), 'utf8').replace(/\s+/g, ' ');

    expect(html).toContain(`<title>${title}</title>`);
    expect(html).toContain(`<meta name="description" content="${description}"`);
    expect(html).toContain('<html lang="en">');
  });

  it('identifies its canonical public URL', () => {
    const html = readFileSync(new URL(file, import.meta.url), 'utf8').replace(/\s+/g, ' ');

    expect(html).toContain(`<link rel="canonical" href="${url}"`);
    expect(html).toContain(`<meta property="og:url" content="${url}"`);
  });

  it('provides professional link-preview metadata and the local preview image', () => {
    const html = readFileSync(new URL(file, import.meta.url), 'utf8').replace(/\s+/g, ' ');

    expect(html).toContain(`<meta property="og:title" content="${title}"`);
    expect(html).toContain(`<meta property="og:description" content="${description}"`);
    expect(html).toContain(
      '<meta property="og:image" content="https://minwell.org/assets/share-preview.png"',
    );
    expect(html).toContain('<meta property="og:image:alt" content="Minwell Consulting. Tom Atwell');
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image"');
  });
});

describe('link-preview image', () => {
  it('has the advertised 1200 by 630 PNG dimensions', () => {
    const image = readFileSync(new URL('../public/assets/share-preview.png', import.meta.url));

    expect(image.subarray(0, 8)).toEqual(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    expect(image.readUInt32BE(16)).toBe(1200);
    expect(image.readUInt32BE(20)).toBe(630);
  });
});
