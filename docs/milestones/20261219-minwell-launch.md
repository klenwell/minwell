# Roadmap: Minwell Launch (v1.0.0)

Written: 2026-12-19 · **Status: approved** (2026-12-19)

Based on the [first pitch](../pitches/20261219-first-pitch.md) and the discussion between Tom and Codex on 2026-12-19. Epics will be refined one at a time and tracked in a Minwell GitHub Project.

## Why

After four years as an engineering manager at Doxo, Tom is looking for his next full-time role while developing independent software products and refining his approach to AI-assisted engineering and product management. Minwell Consulting will give recruiters, hiring managers and potential clients a place to learn about his experience, current work and availability.

The website and its public repository will also demonstrate that approach in practice, from an initial pitch through planning, implementation, testing, review and release. We will develop the project with deliberate haste.

## Goals

1. Launch a simple, polished professional website at `minwell.org` using GitHub Pages.
2. Present Tom as a hands-on engineering leader with experience building teams, delivering software and introducing effective AI-assisted development practices.
3. Showcase Scrumbop, Primetime and Minwell itself, including links to the live projects and examples of the development process.
4. Invite conversations about full-time roles and suitable consulting, contract and part-time work.
5. Establish a public repository and GitHub Project that demonstrate a systematic, maintainable development process with automated quality checks.
6. Update Tom's LinkedIn profile and résumé to reflect his independent work through Minwell Consulting since June 2026.

## Decisions (2026-12-19)

The following decisions reflect the pitch and our discussion.

| Decision | Rationale |
| --- | --- |
| Hands-on engineering leadership is the primary professional identity. | Tom's main job-search targets are engineering management roles, with technical leadership and hands-on opportunities also in scope. |
| Market consulting services modestly. | Tom has some consulting experience and is interested in new opportunities. The site's claims will accurately reflect his experience. |
| Use React, TypeScript and Vite. | Tom has professional experience with Vue and wants to build additional demonstrable React experience. Primetime provides a precedent for the stack. |
| Use GitHub Pages initially. | The first website can be served as a static site with minimal infrastructure. Cloudflare or another affordable host can be considered if future functionality requires a backend. |
| Publish pitches and milestone documents in the repository. | Pitches preserve Tom's original ideas. Milestones document the agreed goals, decisions and scope that emerge from the planning discussion. |
| Adopt the Scrumbop and Primetime development workflow. | Public milestones, epics, tickets, PRs and reviews provide a record of how the project is built. |

## Audience and content

- **Recruiters** should quickly understand Tom's experience, strengths and availability.
- **Hiring managers** should find concrete examples of engineering leadership, software delivery and agentic development practices.
- **Potential clients** should understand the areas in which Tom can help and how to get in touch.

The site should reflect Tom's direct, warm and distinctive voice. The following examples from his career and recent work will inform the content, with final wording approved during the website epic.

- At Doxo, led the Platform API team through its transition to AI-first development, including upgrading a key Rails service three major versions in two sprints.
- At FormulaFolios, grew the engineering team from 2 to 16 engineers in less than a year and organized four scrum teams that shipped four integrated products.
- Built Scrumbop and Primetime while continuing to develop his approach to agentic software development.

The site's explanation of the Minwell workflow should link directly to representative issues and PRs as they become available. Consulting services can draw on Tom's strengths in engineering leadership, web application development, development process improvement and AI-assisted workflows.

## Proposed epics

### Foundation

Set up the repository, project management and development environment.

- Initialize the local repository and public GitHub repository, preserving the original pitch and this milestone.
- Establish a GitHub Project, milestone, issue labels, status and severity fields, and the epic, story, task and bug formats.
- Document the owner and agent workflow in `AGENTS.md`, including the ticket templates, PR runbook and review conventions from the established `epic` and `pr-review` skills.
- Scaffold a locally runnable React and TypeScript app with Vite.
- Establish coding and testing conventions, CI, and PR-based development.

**Done when** the public repository and Project are ready for the website epic, the application runs locally, and CI verifies the initial implementation.

The initial repository, milestone and Project need to exist before the usual issue and PR workflow can operate. After the owner approves this milestone, agree on the initial setup and record it in the Foundation epic. Subsequent steps follow the normal workflow.

### Website

Design, build and publish the Minwell Consulting website.

- Agree on the visual direction, page structure and core content.
- Present Tom's professional background, career highlights, projects, development methodology and availability.
- Describe consulting services and provide a clear means of contact for recruiters and potential clients.
- Provide links to LinkedIn, GitHub, Scrumbop and Primetime, and make the résumé available in an owner-approved form.
- Verify responsive layouts, accessibility, site navigation, links and production build behavior.
- Deploy through GitHub Pages, configure `minwell.org`, and verify the public HTTPS site.

**Done when** a visitor can use the published site to understand Tom's qualifications and current work, explore the project's public development history, and contact him about relevant opportunities.

### Professional launch

Carry the Minwell identity into Tom's professional profiles.

- Draft and review a LinkedIn experience entry for Minwell Consulting beginning June 2026. Include the independent projects, AI-assisted development approach, availability and links to the Minwell site and repository.
- Update the résumé to include Minwell Consulting, the website and relevant recent skills and projects, preserving Tom's experience and voice.
- Review the consistency of the website, LinkedIn profile and résumé, and finalize the links.
- Publish the approved profile and résumé updates, and close out the milestone as `v1.0.0`.

**Done when** the updated LinkedIn profile and résumé accurately represent Tom's experience and direct readers to Minwell, and the milestone's deliverables have been reviewed and accepted by the owner.

## Architecture and quality

| Area | Proposed approach |
| --- | --- |
| Frontend | React, strict TypeScript, Vite and CSS |
| Hosting | GitHub Pages, custom domain `minwell.org` |
| Unit tests | Vitest, with behavior-focused conventions adapted from the existing projects |
| Code quality | ESLint, TypeScript type checking and Prettier |
| CI | GitHub Actions running lint, type checking, tests, format checks and production build |

Keep dependencies and infrastructure simple. Favor readability, security and reliability. The first release will use static content and links for contact. Backend services, accounts and a CMS can be considered when a future pitch identifies a need.

## Development process

- Tom is the product manager and approves product decisions, epics, ticket scope and completed work. Codex is responsible for implementation, testing and QA.
- A dated milestone document defines a release and has a matching GitHub milestone. Each epic has ordered sub-issues labeled `story`, `task` or `bug`, assigned to the milestone and added to the Project.
- Draft the epic issue for approval before creating its step issues. The owner reviews the step issues and gives the go-ahead before coding each step.
- Use **must** and **should** acceptance criteria in stories and tasks. Capture defects as bugs with a Severity field and place bugs found during an epic immediately after the current step.
- Use one branch and PR per step, named `<epic-slug>-<step-slug>`. Every completed step must leave an application ready to release once the initial app exists.
- The Project tracks Todo → In Progress → QA → Done. PR descriptions serve as runbooks. Record verification results, explain any skipped should criteria, and add a manual testing checklist to the issue.
- Review each PR against the acceptance criteria, correctness and test coverage, using the established `pr-review` conventions. The owner's review and merge approve completed work. Wait for the owner's go-ahead before starting the next step.
- Preserve original pitches. Record important planning decisions in milestone documents and ticket-level decisions in the corresponding issues and PRs. Attribute agent-authored contributions to make the collaboration understandable to readers.
- Review public content for accuracy and keep sensitive information out of repository files, issues and PRs. Use approved career information for public-facing content.

## Release acceptance

- The website is live at `https://minwell.org`, and its main links and contact route work.
- The public repository contains the pitch, milestone and instructions for building, testing and understanding the project, with CI passing.
- The approved LinkedIn profile and résumé reflect Minwell Consulting and the website.
- All milestone epics and steps have been accepted, with any deferred work recorded in issues.

## Open decisions for epic planning

- Website layout, branding and specific service descriptions.
- Contact channel and the version of the résumé to publish.
- Public repository license and release/version conventions for the early epics.
