# GitHub issue planning and publication

Read this reference when an engagement will draft or create GitHub issues.

## Resolve the destination

Confirm the repository owner and name from the checked-out remote or an explicit user instruction. A repository issue and a GitHub Project item are different: create the issue first, and add it to a Project only when that action was requested and access is available.

Inspect the repository's issue templates, contribution guidance, labels, and several recent issues before choosing a format. Prefer the established convention when it remains actionable.

## Concise issue shape

Use an outcome-focused title. Keep the body no longer than the work needs:

```markdown
## Problem

One or two sentences describing the verified condition and consequence.

## Done when

- Observable acceptance condition.
- Required negative or regression evidence.

## Evidence

- Source paths, failing commands, assessment finding, or reproduction details.
```

Omit headings that add no value. Include constraints, dependencies, or exclusions only when they change implementation or acceptance. Do not paste the full assessment into the issue.

## Quality rules

- Describe the problem and required outcome before suggesting implementation.
- Keep one coherent acceptance boundary per issue.
- Use source paths and stable links rather than long excerpts.
- State when evidence is structural, behavioral, reported, or not reproduced.
- Do not use labels as a substitute for a clear title and outcome.
- Do not create a generic “improve quality” issue or one issue per checklist item.

## Deduplication

Search open issues first, then recently closed issues when recurrence or prior decisions matter. For each candidate choose one result:

- **Create:** no existing issue represents the outcome.
- **Reuse:** an existing issue already covers it; return that URL.
- **Extend:** propose a concise addition when the existing issue is incomplete and editing it is authorised.
- **Defer:** evidence, priority, ownership, or dependency is insufficient.

## Publication safeguards

A user request to create the issues is sufficient publication authority for the issue-ready set; do not ask for redundant confirmation. Ask for direction only when the destination or proposed scope materially differs from the request.

Create issues using the available GitHub integration or CLI. Record each returned number and URL immediately. If creation fails or the result is ambiguous, inspect the issue list before retrying. Never assume failure means nothing was created.

Return a compact mapping from finding to created or reused issue, plus any candidates not published and why.
