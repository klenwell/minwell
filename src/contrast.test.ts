import { describe, expect, it } from 'vitest';
import { contrastRatio } from './contrast';

describe('contrastRatio', () => {
  it('returns 21 for black on white', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBe(21);
  });

  it('returns 1 for identical colors', () => {
    expect(contrastRatio('#345346', '#345346')).toBe(1);
  });

  it.each([
    { foreground: '#272a24', background: '#fdfbf7', expected: 14.08 },
    { foreground: '#5a5d53', background: '#fdfbf7', expected: 6.5 },
    { foreground: '#345346', background: '#fdfbf7', expected: 8.22 },
    { foreground: '#5a5d53', background: '#eee9dd', expected: 5.55 },
  ])(
    'calculates the approved contrast of $foreground on $background',
    ({ foreground, background, expected }) => {
      expect(contrastRatio(foreground, background)).toBeCloseTo(expected, 2);
    },
  );

  it('returns the same contrast when foreground and background are reversed', () => {
    expect(contrastRatio('#fdfbf7', '#345346')).toBe(contrastRatio('#345346', '#fdfbf7'));
  });

  it('supports shorthand hex colors', () => {
    expect(contrastRatio('#000', '#fff')).toBe(21);
  });

  it('reports unavailable contrast when a color is missing or unsupported', () => {
    expect(contrastRatio('', '#fdfbf7')).toBeUndefined();
    expect(contrastRatio('#fdfbf7', 'invalid')).toBeUndefined();
  });
});
