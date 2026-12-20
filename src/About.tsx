import { ExternalLink, SiteLayout } from './SiteLayout';
import { linkedIn, resume, email } from './links';

export function About() {
  return (
    <SiteLayout page="about">
      <section className="introduction about-introduction">
        <div className="introduction-copy">
          <h1>About Tom</h1>
          <p className="subtitle">Engineering manager &amp; full-stack developer</p>
          <p className="lead">
            I’ve spent nearly two decades developing web applications and leading engineering teams,
            much of it in financial services. I look for thoughtful, results-oriented organizations
            where I can help build teams, automate workflows, improve productivity, and make
            development a little less stressful.
          </p>
          <p>
            I studied English literature at UC San Diego and creative writing at UC Irvine. The
            habits of reading carefully, writing clearly, and revising thoughtfully continue to
            shape the work I do.
          </p>
          <div className="actions">
            <ExternalLink className="primary-link" href={linkedIn}>
              LinkedIn profile
            </ExternalLink>
            <ExternalLink href={resume}>View résumé</ExternalLink>
            <a href="/#contact">
              Get in touch <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <figure className="portrait">
          <img
            src="/assets/tom-atwell.jpg"
            alt="Tom Atwell smiling with Archie the cat behind him"
            width="489"
            height="693"
          />
          <figcaption>Tom getting mogged by Archie</figcaption>
        </figure>
      </section>

      <section className="section-block career-section">
        <h2>Career highlights</h2>
        <div className="career-entry">
          <div>
            <p className="date">2022–2026</p>
            <h3>Doxo</h3>
            <p className="role-title">Senior Engineering Manager</p>
          </div>
          <p>
            As Engineering Manager for the Platform API team, I managed a fully remote team of 4 to
            8 engineers responsible for several core API services used within Doxo's consumer
            bill-pay platform and by business clients. During my time there, I led the team’s
            transition to AI-first development with Claude Code.
          </p>
        </div>
        <div className="career-entry">
          <div>
            <p className="date">2018–2020</p>
            <h3>FormulaFolios Investments</h3>
            <p className="role-title">Director of Engineering</p>
          </div>
          <p>
            I grew the engineering team from two to sixteen engineers in less than a year and
            organized it into four scrum teams. Together we shipped four integrated products,
            including online investor onboarding.
          </p>
        </div>
        <div className="career-entry earlier-work">
          <div>
            <h3>Earlier experience</h3>
          </div>
          <p>
            I’ve also worked on enterprise financial systems, led development of university web
            applications, and built products in insurance and real estate.{' '}
            <ExternalLink href={linkedIn}>See my full experience on LinkedIn.</ExternalLink>
          </p>
        </div>
      </section>

      <section className="section-block split-section contact-section">
        <h2>Let’s talk</h2>
        <div>
          <p>
            I’m looking for my next full-time role and welcome conversations about consulting or
            part-time work. Explore my <a href="/#projects">recent projects</a>, including the
            public repository behind this website.
          </p>
          <div className="actions">
            <a className="primary-link" href={`mailto:${email}`}>
              {email}
            </a>
            <ExternalLink href={linkedIn}>Connect on LinkedIn</ExternalLink>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
