# Working on Minwell

Minwell Consulting is Tom Atwell's professional website and a public example of systematic, AI-assisted software development. Start with the [launch milestone](docs/milestones/20261219-minwell-launch.md) for the project's goals and architecture.

## Roles

- **The owner is the product manager.** Tom decides product scope, design, public wording, versions and releases. Propose decisions for his review and get his go-ahead before starting a ticket.
- **The agent is the developer and QA.** Choose implementation details, build the feature, test it, review the result and prepare the PR and manual QA instructions. Ask the owner when implementation uncovers a product decision.
- Develop rapidly but methodically. Every completed step must leave the project ready to release once the application exists.

## Project management

The development record is kept in [the repository](https://github.com/klenwell/minwell) and [Minwell Project #6](https://github.com/users/klenwell/projects/6). The Project Status options are Todo → In Progress → QA → Done.

Use [Open Epics](https://github.com/users/klenwell/projects/6/views/1) to find active epics, [Open Tickets](https://github.com/users/klenwell/projects/6/views/2) for current step and bug issues, [All Epics](https://github.com/users/klenwell/projects/6/views/3) for epic history, and [By Milestone](https://github.com/users/klenwell/projects/6/views/4) for the release record.

| Piece         | Where it lives                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------ |
| Pitch         | The owner's original proposal in `docs/pitches/`.                                                |
| Milestone     | An owner-approved dated document in `docs/milestones/` and a matching GitHub milestone.          |
| Epic          | A parent issue labeled `epic`, planned from the milestone. Its ordered sub-issues are its steps. |
| Step          | A sub-issue labeled `story` for a user-facing change or `task` for other work.                   |
| Bug           | An issue labeled `bug`, with Project Severity set to Critical, High, Medium or Low.              |
| Branch and PR | One per step, named `<epic-slug>-<step-slug>`.                                                   |

Every epic, step and bug belongs to its milestone and is added to the Project. Use the [issue and PR formats](docs/workflow.md) for all tickets and PRs. Acceptance criteria use **must** for required outcomes and **should** for recommended outcomes whose omission needs an explanation in the PR. Stories describe the experience from the user's perspective.

### Protect main

The repository's active **Protect main** ruleset requires pull requests and a passing **Lint, test and build** CI check from GitHub Actions before merging. PR branches must be up to date with `main`, and the owner approves changes by merging with a merge commit. The ruleset blocks force pushes and branch deletion and has no bypass actors. Make changes on step branches and deliver them through PRs.

### Plan the work

1. Preserve the owner's pitch. Discuss scope and decisions with the owner, draft a milestone document, and wait for approval before creating the matching GitHub milestone.
2. Investigate the current repo and related issues. Draft the epic with its goal, checkable outcome, scope, estimated time and decisions. Post it to GitHub for owner review.
3. After the owner approves the epic, create the ordered step issues from its scope, assign their milestone, link them as sub-issues, and add them to the Project in Todo.
4. If a defect is discovered during an epic, file a bug with evidence, set its Severity, and order it immediately after the current step. Record newly discovered work in its own issue and discuss scope changes with the owner.

### Run a step

1. Wait for the owner's explicit go-ahead for that step. Re-read the live issue and its comments because the owner may have edited the acceptance criteria.
2. Confirm the preceding step is accepted and `main` is current. Set the epic and the step to In Progress as appropriate, and create the step branch from `main`.
3. Implement the approved work. For code, follow the [testing guide](docs/testing.md) and the commands documented in this file. For a defect, reproduce it with a failing test before implementing the fix.
4. Verify the acceptance criteria and run the applicable checks. Commit, push and open a PR using the runbook format in [docs/workflow.md](docs/workflow.md). Ensure it has the matching milestone and links only its own step as a closing issue.
5. Monitor CI until it passes. Check the PR against the issue and the testing guide, record the results in the runbook, and resolve problems within the step's scope.
6. Add manual QA instructions to the step issue as an actionable checklist. Link the PR, relevant pages and docs, and run a local server when the owner needs to inspect the application. End the checklist with **Approve by merging [PR #N](...)**.
7. Set the step to QA and tell the owner exactly what is waiting for their review. The owner runs `pr-review` with a separate agent and approves completed work by merging its PR. Update the Project status to Done once merged and accepted. Wait for the owner to start the next step.

If the owner requests a change to product behavior or ticket scope during implementation, update the issue and get their approval before continuing that changed work. Fix review findings within the existing approved scope on the same branch.

### Close out an epic or milestone

- Confirm all steps have been accepted or explicitly deferred with reasons. Record an Outcome in the epic's Notes with the result, date and lasting documentation or PR links.
- Each epic ends with a release task titled `Release v<version>`. Update `package.json` and `package-lock.json` to the agreed version and include draft release notes in the PR for the owner's review. After the owner merges the PR and explicitly approves publishing, create the GitHub release with its tag on that verified merge commit. Verify the version, tag, commit and release notes.
- Close the epic and mark it Done. Return to updated `main`, prune remote refs, and clean up branches verified as merged. The owner approves the next epic and its steps in the usual order.
- Close the GitHub milestone when its agreed release has shipped and the owner's acceptance criteria are satisfied.

Use [semantic versioning](https://semver.org/). During the initial launch milestone, completed epics get minor releases (`v0.1.0`, `v0.2.0`, and so on), culminating in `v1.0.0` when the milestone ships. Fixes get patch releases, and intermediate phases may use `v<version>-alpha.N` prereleases with the owner's approval. After the first major release, choose versions according to the changes in each release.

## Coding and quality

- Use the Oxford comma in public-facing copy.
- Use the agreed React, strict TypeScript, Vite and CSS stack. Keep dependencies and infrastructure minimal. Favor readable, secure, reliable code and semantic, accessible markup.
- Keep data and calculations in ordinary TypeScript functions where that makes behavior easy to test. React components are responsible for rendering and interactions, with small components where they improve clarity.
- Handle supported inputs and failures. Reuse established patterns and document decisions that affect maintainability. Keep deployment simple with GitHub Pages while the website is static.
- Follow the behavior-focused [testing guide](docs/testing.md). Every automatically testable requirement needs meaningful coverage. The issue's QA checklist covers visual, interaction and other manual checks. Run lint, type checking, tests, format checks and the production build before requesting review.

## Environment and commands

Use Node.js 24 as specified in `.nvmrc` (`nvm use` when using nvm). Install dependencies using the committed package lockfile.

| Command                | Purpose                                                             |
| ---------------------- | ------------------------------------------------------------------- |
| `npm ci`               | Install the locked dependency versions.                             |
| `npm run dev`          | Start the local development server at `http://localhost:5175/`.     |
| `npm run build`        | Build the static website into `dist/`.                              |
| `npm run preview`      | Serve the production build at `http://localhost:4175/`.             |
| `npm test`             | Run the Vitest suite once.                                          |
| `npm run test:watch`   | Rerun affected tests while developing.                              |
| `npm run typecheck`    | Check strict TypeScript types.                                      |
| `npm run lint`         | Run ESLint.                                                         |
| `npm run format`       | Format code, configuration and current documentation with Prettier. |
| `npm run format:check` | Verify formatting without editing files.                            |

Before opening a PR, run `npm run lint && npm run typecheck && npm test && npm run format:check && npm run build`. The CI job **Lint, test and build** runs the same checks on pull requests and changes to `main`. Original pitches and approved milestone documents retain their original formatting.

## Deployment

The production URL is [https://minwell.org/](https://minwell.org/). GitHub Pages uses the [CI workflow](.github/workflows/ci.yml) to deploy the static `dist/` build after successful quality checks on pushes to `main`. Pull request runs verify the build. The `github-pages` environment handles deployments.

After a publishing merge, check both **Lint, test and build** and **Deploy to GitHub Pages** for the merged commit and verify the live Home, About, and Style Guide routes over HTTPS. Follow the [deployment and recovery instructions](README.md#deployment) for failed deployments. Changes to the Pages custom domain or DNS records require the owner's review and approval.

## Review and public record

Use the [PR review procedure](docs/workflow.md#pr-review) to assess each step against its acceptance criteria, correctness, test coverage and CI results. Make clear which checks require the owner's manual verification. The PR documents actual results, failures encountered and any skipped should criteria. The coding agent hands the PR over for the owner to run a separate formal review. The owner retains the merge decision.

Agent-authored issue descriptions, issue comments, PR descriptions, PR comments and review replies are posted under the owner's account. End each with the agent and model that actually wrote the text.

```markdown
---
🤖 *Written by <agent> (<model>), posted from this account.*
```

Use the review byline in [docs/workflow.md](docs/workflow.md#pr-review) for a review so readers know who performed it.

The repository, issues and PRs are public. Use owner-approved career information, and keep credentials, private job-search material, personal contact details beyond approved public content, local scratch files and private service addresses out of public artifacts. Verify the intended files before committing. When editing an issue or PR, read its latest body, preserve owner edits and checklist state, and check the updated body before publishing it.
