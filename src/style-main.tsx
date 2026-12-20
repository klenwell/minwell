import { mountPage } from './mountPage';
import { StyleGuide } from './StyleGuide';

const styles = getComputedStyle(document.documentElement);

mountPage(
  <StyleGuide
    palette={{
      paper: styles.getPropertyValue('--paper').trim(),
      ink: styles.getPropertyValue('--ink').trim(),
      muted: styles.getPropertyValue('--muted').trim(),
      accent: styles.getPropertyValue('--accent').trim(),
      rule: styles.getPropertyValue('--rule').trim(),
      inset: styles.getPropertyValue('--inset').trim(),
    }}
  />,
);
