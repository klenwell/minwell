# Minwell Consulting

The professional website of Tom Atwell and a public example of how he develops and maintains software with AI agents. See the [original pitch](docs/pitches/20261219-first-pitch.md), [launch milestone](docs/milestones/20261219-minwell-launch.md) and [GitHub Project](https://github.com/users/klenwell/projects/6) for the project's goals and progress.

The initial application is built with React, TypeScript and Vite. The website's design and content will be developed in the Website epic.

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

## Contributing

Read [AGENTS.md](AGENTS.md) for the development workflow and complete command list, [docs/workflow.md](docs/workflow.md) for issue and PR conventions, and [docs/testing.md](docs/testing.md) for testing standards.
