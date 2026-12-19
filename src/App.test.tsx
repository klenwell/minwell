import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App', () => {
  it('renders Minwell Consulting as the page heading', () => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain('<h1>Minwell Consulting</h1>');
  });
});
