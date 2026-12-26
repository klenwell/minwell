import { afterEach, describe, expect, it, vi } from 'vitest';
import { mountPage } from './mountPage';

vi.mock('react-dom/client', () => ({ createRoot: () => ({ render: () => undefined }) }));

describe('mountPage', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe('when the page is on the production site', () => {
    it('loads the visit counter once', () => {
      const added: unknown[] = [];
      vi.stubGlobal('window', {
        location: { origin: 'https://minwell.org' },
        navigator: { doNotTrack: null },
      });
      vi.stubGlobal('document', {
        getElementById: () => ({}),
        createElement: () => ({ dataset: {} }),
        head: { append: (element: unknown) => added.push(element) },
      });

      mountPage(null);

      expect(added).toEqual([expect.objectContaining({ src: 'https://gc.zgo.at/count.js' })]);
    });
  });
});
