# Testing guide

Minwell adapts [Better Specs](https://www.betterspecs.org/) principles to React, TypeScript and [Vitest](https://vitest.dev/). Tests describe observable behavior, fail for a clear reason and support the acceptance criteria of the current ticket.

## Where tests live

- Keep tests next to the code they exercise, named `<module>.test.ts` or `<Component>.test.tsx`.
- Put shared test data builders and other test-only utilities in `src/test-support/` when needed. Keep production imports independent of test support.
- Keep business logic and data transformations usable in plain TypeScript so tests can run quickly without a browser.

## Describe behavior

- `describe` names the thing being tested, such as a function, module or React component.
- Use nested `describe('when …')` blocks to establish meaningful conditions.
- `it` states expected behavior in the present tense, without “should”. Together the names read like a sentence.

```ts
describe('ProjectCard', () => {
  describe('when a project has a live website', () => {
    it('renders a link to the website', () => {
      // Arrange, act, assert.
    });
  });
});
```

## One behavior per test

- Each `it` checks one behavior. Multiple expectations are appropriate when they describe the same outcome.
- Arrange, act, assert in that order, with blank lines between the parts for longer tests.
- Keep setup close to the test. Use `beforeEach` only for common setup that every test in its block needs.
- Choose descriptive input and expected output that would expose a broken behavior. Check relevant boundary cases and failures.

## Test public interfaces

- Exercise exported functions and components through their normal inputs and observable outputs. Check rendered markup or accessible labels and links where appropriate.
- Mock external boundaries such as the clock, randomness, browser storage and network requests. Exercise the real module under test and its ordinary data collaborators.
- Use small factory functions returning fresh valid objects with relevant overrides when test data becomes repetitive. Avoid shared mutable fixtures.
- Pass clock or random inputs into business logic when necessary. Use deterministic inputs to keep results reproducible.
- Restore timers and mocks, isolate each test's state, keep tests fast and resolve flaky behavior.

## Test layers

| Layer                      | Verification                                                                                                                                                            |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pure logic                 | Vitest in Node, covering meaningful inputs and outputs.                                                                                                                 |
| React UI                   | Vitest with React's rendered output for content, links, semantics and state-driven rendering. Add browser test dependencies when a flow warrants them.                  |
| Interaction and appearance | Owner-facing QA checklist on the issue, covering keyboard, focus, resizing, visual layout and navigation when applicable.                                               |
| Build and configuration    | Type checking, lint, formatting, tests and production build in CI. Verify the preview and any changed deployment or Project configuration through its normal interface. |

## Coverage and bug fixes

- Cover every criterion that can be tested automatically. For criteria requiring visual, browser or external-service checks, add a corresponding manual QA checklist item with its expected result.
- For a bug in code, start with a test that reproduces the actual failure. Run it before the fix, verify why it fails, then implement the fix and verify the test passes.
- Tests should catch the behavior they claim to cover. Inspect the assertions and avoid tests that only confirm mocks were called or that code ran.
- Run the relevant tests while developing, then the project's quality checks before opening a PR. Use the [PR review procedure](workflow.md#pr-review) for coverage and correctness review.

Run `npm test` for the complete Vitest suite or `npm run test:watch` during development. See the full quality-check commands in [AGENTS.md](../AGENTS.md#environment-and-commands).
