import { StrictMode } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { loadVisitCounter } from './analytics';
import './styles.css';

export function mountPage(page: ReactNode) {
  const root = document.getElementById('root');

  if (!root) {
    throw new Error('Root element #root not found');
  }

  createRoot(root).render(<StrictMode>{page}</StrictMode>);
  loadVisitCounter();
}
