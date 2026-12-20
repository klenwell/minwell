import { ExternalLink, SiteLayout } from './SiteLayout';
import { linkedIn, resume, email } from './links';

export function App() {
  return (
    <SiteLayout page="home">
      <section className="introduction">
        <div className="introduction-copy">
          <h1>Tom Atwell</h1>
          <p className="subtitle">Hands-on engineering leader</p>
          <p className="lead">
            I’m a software manager and product engineer with nearly two decades of industry
            experience. I enjoy building and leading teams, developing clean software, and improving
            how development gets done. My current projects focus on agentic development and product
            management.
          </p>
          <p className="availability">
            Available for full-time engineering leadership, consulting, and part-time work. Based in
            Orange County, California, and open to remote or local roles.
          </p>
          <div className="actions">
            <a className="primary-link" href="#contact">
              Get in touch
            </a>
            <a href="/about/">
              More about me <span aria-hidden="true">→</span>
            </a>
            <ExternalLink href={resume}>View résumé</ExternalLink>
          </div>
        </div>
        <figure className="illustration">
          <img
            src="/assets/white-rabbit.gif"
            alt="The White Rabbit in a waistcoat, checking a pocket watch, illustrated by John Tenniel"
            width="320"
            height="480"
          />
          <figcaption>The White Rabbit, illustrated by John Tenniel.</figcaption>
        </figure>
      </section>

      <section id="contact" tabIndex={-1} className="section-block split-section contact-section">
        <h2>Work with me</h2>
        <div>
          <p>
            I’m looking for my next full-time engineering leadership role. I’m also open to
            consulting, contract, and part-time work, particularly web development, engineering
            practices, and practical AI-assisted workflows.
          </p>
          <p>I’m always happy to talk about what I’m doing and what I’ve learned.</p>
          <div className="actions">
            <ExternalLink className="primary-link" href={linkedIn}>
              Connect on LinkedIn
            </ExternalLink>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
