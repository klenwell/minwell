# Minwell Consulting

The professional website of Tom Atwell and a public example of how he develops and maintains software with AI agents. See the [original pitch](docs/pitches/20261219-first-pitch.md), [launch milestone](docs/milestones/20261219-minwell-launch.md) and [GitHub Project](https://github.com/users/klenwell/projects/6) for the project's goals and progress.

The website is built with React, TypeScript and Vite. Visit [minwell.org](https://minwell.org/) for the public site.

## Getting started

Install [Node.js](https://nodejs.org/) 24 and npm. With nvm, run `nvm use` to select the version specified in `.nvmrc`.

```bash
npm ci
npm run dev
```

Open [http://localhost:5175/](http://localhost:5175/) to view the development application.

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run format:check
npm run build
```

GitHub Actions runs these checks for pull requests and changes to `main`.

To preview the production build locally, run `npm run build` followed by `npm run preview`, then open [http://localhost:4175/](http://localhost:4175/).

## Deployment

The production site is hosted by GitHub Pages at [https://minwell.org/](https://minwell.org/), with the repository's Pages source set to GitHub Actions. The [CI workflow](.github/workflows/ci.yml) runs the same quality checks on every pull request and push to `main`. After the checks pass on `main`, it uploads the generated `dist/` directory and deploys it using the `github-pages` environment.

### Verify a deployment

1. Open [GitHub Actions](https://github.com/klenwell/minwell/actions/workflows/ci.yml) or run `gh run list --branch main --workflow ci.yml`.
2. Verify that the latest merge commit has successful **Lint, test and build** and **Deploy to GitHub Pages** jobs.
3. Open [Home](https://minwell.org/), [About](https://minwell.org/about/), and the [Style Guide](https://minwell.org/style/) over HTTPS. Refresh each path and check navigation, images, fonts, and key links.

### Recover a deployment

If a quality check fails, fix the cause through a pull request. If a deployment fails after the checks pass, inspect the failed job in GitHub Actions and correct its cause. For a transient failure, rerun the failed jobs of the latest `main` workflow with `gh run rerun <run-id> --failed`. If the build artifact has expired, rerun the complete latest workflow with `gh run rerun <run-id>`. Verify the successful deployment and live site afterward.

For a regression in published content, revert the responsible merge through a pull request. Merging the reviewed revert triggers a new checked deployment. Review any domain or DNS changes with the owner before applying them.

## Visit counting

[GoatCounter](https://www.goatcounter.com/) counts page views without cookies. Tom can view them in the [Minwell dashboard](https://minwell.goatcounter.com/). [`src/analytics.ts`](src/analytics.ts) loads GoatCounter's standard script on each page of `https://minwell.org`. Local development, previews, tests, and browsers with Do Not Track enabled don't load it. If the script is blocked or fails to load, the site works as usual.

The script reports the page's canonical path and title, the referrer, and the screen width. It also sends any query string separately from the path, which GoatCounter uses for campaign tracking.

To exclude your own visits, open [https://minwell.org/#toggle-goatcounter](https://minwell.org/#toggle-goatcounter) in each browser you use and reload the page if no message appears. GoatCounter confirms that counting is disabled in that browser. Repeat the step to enable it again. An ad blocker or Do Not Track also prevents counting, and stops this switch from loading.

## Contributing

Read [AGENTS.md](AGENTS.md) for the development workflow and complete command list, [docs/workflow.md](docs/workflow.md) for issue and PR conventions, and [docs/testing.md](docs/testing.md) for testing standards.
