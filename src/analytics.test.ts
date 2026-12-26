import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadVisitCounter, shouldCountVisit } from './analytics';

describe('shouldCountVisit', () => {
  it('counts visits to the production site', () => {
    expect(shouldCountVisit({ origin: 'https://minwell.org', doNotTrack: null })).toBe(true);
  });

  it.each([
    ['development', 'http://localhost:5175'],
    ['preview', 'http://localhost:4175'],
    ['a local network address', 'http://192.168.1.20:4175'],
    ['a lookalike host', 'https://minwell.org.example.com'],
    ['unencrypted HTTP', 'http://minwell.org'],
  ])('ignores visits to %s', (_name, origin) => {
    expect(shouldCountVisit({ origin, doNotTrack: null })).toBe(false);
  });

  it('respects Do Not Track', () => {
    expect(shouldCountVisit({ origin: 'https://minwell.org', doNotTrack: '1' })).toBe(false);
  });
});

describe('loadVisitCounter', () => {
  function visit(origin: string, doNotTrack: string | null = null) {
    const added: unknown[] = [];
    vi.stubGlobal('window', { location: { origin }, navigator: { doNotTrack } });
    vi.stubGlobal('document', {
      createElement: (tag: string) => ({ tag, dataset: {} }),
      head: { append: (element: unknown) => added.push(element) },
    });

    loadVisitCounter();

    return added;
  }

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe('when the page is on the production site', () => {
    it("adds one GoatCounter script pointing to Minwell's dashboard", () => {
      expect(visit('https://minwell.org')).toEqual([
        {
          tag: 'script',
          async: true,
          src: 'https://gc.zgo.at/count.js',
          dataset: { goatcounter: 'https://minwell.goatcounter.com/count' },
        },
      ]);
    });
  });

  describe('when the page is running locally', () => {
    it('adds no script', () => {
      expect(visit('http://localhost:5175')).toEqual([]);
    });
  });

  describe('when the browser has Do Not Track enabled', () => {
    it('adds no script', () => {
      expect(visit('https://minwell.org', '1')).toEqual([]);
    });
  });
});
