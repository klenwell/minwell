import { contrastRatio } from './contrast';
import { TomPortrait, WhiteRabbitIllustration } from './ImageFigures';
import { RecentProjects } from './RecentProjects';
import { ExternalLink, SiteLayout } from './SiteLayout';
import './style-guide.css';

const colorTokens = [
  { token: 'paper', name: 'Paper', use: 'Page background' },
  { token: 'ink', name: 'Ink', use: 'Main text and headings' },
  { token: 'muted', name: 'Muted', use: 'Secondary text and captions' },
  { token: 'accent', name: 'Accent', use: 'Links, actions, and focus' },
  { token: 'rule', name: 'Rule', use: 'Decorative rules and frames' },
  { token: 'inset', name: 'Inset', use: 'Supplementary surfaces' },
] as const;

type ColorToken = (typeof colorTokens)[number]['token'];

interface StyleGuideProps {
  palette: Record<ColorToken, string>;
}

const contrastPairs = [
  { foreground: 'ink', background: 'paper', label: 'Ink on paper' },
  { foreground: 'muted', background: 'paper', label: 'Muted on paper' },
  { foreground: 'accent', background: 'paper', label: 'Accent on paper' },
  { foreground: 'muted', background: 'inset', label: 'Muted on inset' },
  { foreground: 'paper', background: 'accent', label: 'Paper on accent' },
] as const;

export function StyleGuide({ palette }: StyleGuideProps) {
  return (
    <SiteLayout page="style">
      <section className="guide-intro">
        <h1>Style Guide</h1>
        <p className="lead">
          A live reference for Minwell’s typography, color palette, and shared interface patterns.
        </p>
        <div className="actions">
          <a className="primary-link" href="/">
            Back to Home
          </a>
          <ExternalLink href="https://github.com/klenwell/minwell/blob/main/docs/design.md">
            Read the design specification
          </ExternalLink>
        </div>
      </section>

      <section className="section-block">
        <h2>Color palette</h2>
        <dl className="guide-palette">
          {colorTokens.map(({ token, name, use }) => (
            <div className="guide-color" key={token}>
              <div
                className="guide-swatch"
                style={{ backgroundColor: `var(--${token})` }}
                aria-hidden="true"
              />
              <dt>{name}</dt>
              <dd className="guide-label">
                <code>--{token}</code> <code>{palette[token]}</code>
              </dd>
              <dd>{use}</dd>
            </div>
          ))}
        </dl>

        <h3>Text contrast</h3>
        <ul className="guide-contrast">
          {contrastPairs.map(({ foreground, background, label }) => {
            const ratio = contrastRatio(palette[foreground], palette[background]);

            return (
              <li
                key={label}
                style={{
                  color: `var(--${foreground})`,
                  backgroundColor: `var(--${background})`,
                }}
              >
                <span>{label}</span>
                <strong>
                  {ratio === undefined ? 'Contrast unavailable' : `${ratio.toFixed(2)}:1`}
                </strong>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section-block">
        <h2>Typography</h2>
        <div className="guide-type">
          <div className="guide-type-row">
            <p className="guide-label">H1 · Barlow 600 · 2.25–4.5 rem (5vw)</p>
            <p className="heading-1">Tom Atwell</p>
          </div>
          <div className="guide-type-row">
            <p className="guide-label">H2 · Lora 500 · 2.15–2.65 rem (3.5vw)</p>
            <p className="heading-2">Career highlights</p>
          </div>
          <div className="guide-type-row">
            <p className="guide-label">H3 · Lora 500 · 1.6 rem</p>
            <p className="heading-3">FormulaFolios Investments</p>
          </div>
          <div className="guide-type-row">
            <p className="guide-label">Subtitle · Lora 400 · 1.2–1.85 rem (2.5vw)</p>
            <p className="subtitle">Hands-on engineering leader</p>
          </div>
          <div className="guide-type-row">
            <p className="guide-label">Lead · Lora 400 · 1.125–1.25 rem</p>
            <p className="lead">
              I enjoy building and leading teams, developing clean software, and improving how
              development gets done.
            </p>
          </div>
          <div className="guide-type-row">
            <p className="guide-label">Body · Lora 400 · 1.125 rem</p>
            <p>
              Regular body text, <strong>bold text (700)</strong>, and <em>italic text</em>.
            </p>
          </div>
          <div className="guide-type-row">
            <p className="guide-label">Secondary text · Lora · 1.05 rem</p>
            <p className="availability">
              Based in Orange County, California, and open to remote or local roles.
            </p>
          </div>
          <div className="guide-type-row">
            <p className="guide-label">Utility text · System sans-serif · 0.8–0.9 rem</p>
            <div>
              <p className="date">2022–2026</p>
              <div className="inline-links">
                <a href="/about/">About</a>
                <a href="/#projects">Projects</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block split-section">
        <h2>Links and layout</h2>
        <div>
          <p>
            The masthead, footer, and content share a 73 rem container with responsive side margins.
            Thin rules separate sections, with headings and longer prose in columns on wide screens.
            The columns stack at 760 px and below.
          </p>
          <p>Tab through these live links to inspect the green keyboard focus outline.</p>
          <div className="actions">
            <a className="primary-link" href="/#contact">
              Get in touch
            </a>
            <a href="/about/">
              More about me <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section-block">
        <h2>Images and captions</h2>
        <p className="guide-label guide-image-label">
          Printed-plate frame · Caption in Lora italic, 0.9 rem
        </p>
        <div className="guide-images">
          <WhiteRabbitIllustration />
          <TomPortrait />
        </div>
      </section>

      <RecentProjects />
    </SiteLayout>
  );
}
