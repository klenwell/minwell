# Issue and pull request workflow

Minwell uses the same epic-driven development process as the owner's earlier projects. [AGENTS.md](../AGENTS.md) explains the lifecycle and when approval is required. This guide supplies reusable formats and the review procedure.

Use a short, descriptive title. GitHub labels identify the issue type and sub-issue order identifies the sequence. Put technical implementation details for stories in Dev Notes. Assign every epic and step to its milestone and Project.

## Epic

Label `epic`. Create the parent issue for the owner's review before creating its steps.

```markdown
## Why?

<The goal and why it matters now.>

## Done When

- <Checkable outcomes.>

## Scope

- <Planned steps, deferred work and time estimate with its assumptions.>

## Notes

- **Decisions (YYYY-MM-DD):** <Decisions and reasons.>
- **Process:** <Approval, verification and release considerations.>
- **Hygiene:** <Public record considerations.>

## References

- <Milestone, pitch, related issues and documentation.>
```

Add an Outcome to Notes when closing. GitHub sub-issues record progress.

## Story

Label `story`. Write criteria in terms of what the user experiences.

```markdown
## User Perspective

As a <type of user>, I want <goal> so that I can <benefit>.

## Business Context

<Why this is valuable.>

## Acceptance Criteria

- <The user experience> must / should <outcome>.

## Dev Notes

<Technical details, constraints or relevant references.>

## Testing Instructions

<Added before the story moves to QA.>
```

## Task

Label `task` for non-functional steps.

```markdown
## Context

<Why this is needed and how it fits the epic.>

## Acceptance Criteria

- <Condition> must / should <outcome>.

## Dev Notes

<Technical approach, commands, constraints or relevant references.>

## Testing Instructions

<Added before the task moves to QA.>
```

**Must** criteria are required for completion. A **should** is done unless there is a reasonable exception, explained in the PR. Criteria should be concrete enough to verify. Test automatically where practical and describe manual checks in Testing Instructions.

## Bug

Label `bug` and set its Project Severity to Critical, High, Medium or Low according to impact. Include evidence and insert newly found defects after the current epic step.

```markdown
## Problem Statement

<A clear description of the defect and who it affects.>

## Expected Behavior

<What should happen.>

## Actual Behavior

<What happens today.>

## Steps to Reproduce

1. <Exact steps and relevant URLs.>

## Evidence

<Screenshots, logs or other results.>

## Technical Notes

<Suspected cause and investigations, including failed hypotheses.>

## Environment

<Where the problem occurs, including browser when relevant.>
```

Record further findings as the bug is investigated. Before fixing a bug in code, write a reproducing test that fails for the observed reason. The PR shows that the fix addresses the cause and that the reproducing test passes. Add a QA checklist when manual verification is useful.

## PR runbook

Use the applicable sections. The runbook records what actually happened, with verification results, skipped should criteria and reasons, and how to undo the change.

```markdown
Closes #<step>.

Epic: #<epic>

## Result

<What is now true.>

## Changes

<Files or settings changed, with reasons where helpful.>

## Commands

<Relevant exact commands with sensitive details omitted.>

## Results

<Checks performed, actual results, failures and how they were resolved.>

## Rollback

<How to undo the step and restore any associated settings.>

## Follow-ups

<Deferred issues if applicable.>

## Testing Instructions

In #<step>.
```

Place only the step number after a GitHub closing keyword. Verify `gh pr view <number> --json closingIssuesReferences` identifies precisely the intended issue after opening or editing the PR. Include the milestone on the PR.

The step issue's Testing Instructions are the owner-facing QA checklist. Link to the applicable site, Project views, settings or documentation, and describe one check per item with the expected outcome. Pin file links to the PR head commit when possible. Put CI and PR diff review near the end and **Approve by merging [PR #N](...)** last. Preserve any checkboxes the owner has already marked when editing instructions.

## PR review

1. Read the issue, its comments, the PR diff, runbook, latest head commit and CI status. Review [AGENTS.md](../AGENTS.md) and the [testing guide](testing.md). Use a separate checkout when probing a PR that is separate from the current working branch.
2. Walk through every must and should criterion. Identify the code, configuration, test or manual QA evidence. A missing must or an unexplained skipped should blocks approval. Mark criteria requiring manual QA explicitly.
3. Check correctness through normal user and caller paths, relevant edge cases, failure behavior, security, dependency choices and possible regressions. Describe concrete problems and their consequences. Distinguish blocking issues from minor suggestions.
4. Map automatically testable criteria to meaningful tests and manual criteria to QA checklist items. Inspect changed tests against the testing guide. For a bug, verify the added test fails without the fix for the expected reason and passes with it. For logic-heavy changes, temporarily break implemented business rules and verify the relevant tests catch the changes, restoring the original code afterward.
5. Check the actual CI result on the reviewed head. CI failures block approval. Record missing or pending CI checks and any local checks run. Avoid redundant full-suite runs when CI already covers the same commit; run focused probes for checks CI cannot establish.
6. Verify the PR's closing issue, milestone, testing instructions and reported results. Recheck the head commit immediately before posting a review, reviewing any intervening changes.
7. The owner runs the `pr-review` skill with a separate agent after the developer's QA handoff. The reviewer summarizes the verdict, acceptance criteria, tests and concrete findings and posts the review on the PR with line-level comments where useful. Use a comment review when GitHub prevents approval from the account that opened the PR. The owner reviews the evidence and decides when to merge.

The review body follows this format.

```markdown
**Verdict: Approve / Request changes** — <summary>.

Reviewed against #<issue> at <commit>.

## Acceptance criteria

| Criterion | Status |
| --- | --- |
| <must/should criterion> | <Met / Not met / Skipped with reason / Manual QA> |

## Tests

- <Coverage, testing guide adherence, bug reproduction and manual QA.>
- <CI and any local checks.>

## Findings

**Blocking**

<Concrete findings and evidence.>

**Non-blocking**

<Suggestions and evidence.>
```

Attribute tool-authored reviews, including inline comments, separately from the developer's posts.

```markdown
---
🔍 *PR review by <agent> (<model>), posted from this account.*
```

Use the author footer in [AGENTS.md](../AGENTS.md#review-and-public-record) for other agent-authored issues, comments and PR descriptions.
