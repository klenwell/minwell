## Pitch

I was laid off in May after 4 years as an Engineering Manager at Doxo. I've kept busy since then looking for a new job and working on my own projects but my resume and LinkedIn profile now has a growing gap in it. I'd like to add a new role for Minwell Consulting that shows that I've kept active and am ready for a new job.

To start, I want to create a site hosted on minwell.org (I own the domain) hosted on Github pages that serves as an online Schelling point where I can refer recruiters and potential clients for a quick of my experience and qualifications.

I want to build the site out in the open on Github in a public repository so that the site and associated repository itself serve as evidence of my systematic, maintainable AI-first approach to software development. It will follow the same process I've used for recent projects scrumbop and primetime.

Here's a first draft of how I plan to describe this new role in my LinkedIn profile:

> June 2026 - present
>
> Mostly looking for my next job and working on my own projects with a focus on agentic development and product management. I’ve been using AI productively if perhaps a bit idiosyncratically.
>
> Projects include a quixotic effort to revive primetime (primetimemine.com). I also invented a new sport (scrumbop.com)! See how I build things quickly but maintainably with AI agents here: [Minwell Github repository]
>
> I’m still looking for full-time employment but am open to contracting and part-time work. I’m always happy to talk about what I’m doing and what I’ve learned.

So my goals summarized:

- Set up minwell git repository locally and on Github
- Set up project management on Github using my lifecycle process described in next secton
- Create simple Minwell Consulting website promoting me and my new projects and publish to minwell.org on Github pages
- Update LinkedIn profile
- Update resume

## Project Management

The development roadmap is organized into milestones that I will initiate. A milestone starts with a pitch document (like this). I work with the agent to create a milestone doc in the docs/milestones folder. The milestone is organized into a group of epics posted to the Github project. An epics is composed of user stories (functional), tasks (non-functional), and bugs.

From the Scrumbop agents file:

| Piece         | What it is                                                                                                                                                                                      |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone     | A release, defined by a dated doc in `docs/milestones/`, and a GitHub milestone with the same name                                                                                              |
| Epic          | An issue labeled `epic`, planned from its milestone's doc. Its steps are its sub-issues, in order                                                                                               |
| Step          | A sub-issue labeled `story` (changes what a player sees) or `task` (doesn't). Its **acceptance criteria** use _must_ (required) and _should_ (done unless there's a reason, which the PR gives) |
| Bug           | An issue labeled `bug`, with the Project's Severity set. A bug found during an epic goes right after the current step, before the other steps                                                   |
| Branch and PR | One per step, named `<epic-slug>-<step-slug>`                                                                                                                                                   |

Epics, stories, tasks, and bugs all have a specific template I like to follow defined in the Claude epic skill. Feel free to look that up and look for examples on other projects. There is also a pr-review skill that is important.

We should follow the Agile practice of making every ticket a deliverable ready to be released when complete.

## Design and Architecture

The project will be developed in Typescript like my other recent projects. It will be hosted on Github pages to start but if backend functionality is needed, I am open to migrating it to an affordable backend host. I've used CloudFlare workers for recent projects.

## Code and Quality Control

Coding should follow an accepted set of best practices for the language and tech stack adopted. There should be a CI process that lints and tests code at each step. Tests should follow an established best practices guides (like Better Specs for rspec with Ruby/Rails). Code style should favor readability, security, and reliability over cleverness or concision. Keep the infrastucture as simple and manageable as possible.

## Development Process

The plan is to develop this rapidly but methodically: deliberate haste is our motto. I will be the product manager. You will be the coder and the QA. I must approve any epics or tickets before coding beings and review and approve completed work before moving forward. Let me know if you need clarification on any points or you find any gaps in this document.
