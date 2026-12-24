---
name: github-issue-maintenance
description: Scope and maintain GitHub issue-driven repository work through concise requirements, acceptance criteria, coherent commits, verified checklist updates, and progress comments. Use when a material request should move from clarification into implementation and tracked delivery; do not use for trivial edits, unrelated local commits, or broad project management.
metadata:
  version: 0.2.0
---

# GitHub Issue Maintenance

Keep repository work understandable from the initial request through Git and GitHub without turning every action into ceremony.

When the starting point is a set of assessment findings rather than a defined delivery outcome, use [Codebase Improvement Planning](../codebase-improvement-planning/SKILL.md) first.

## Inputs

- target repository and user request or task outcome;
- existing issue, or authority to create one;
- repository issue, branch, commit, and pull-request conventions;
- acceptance evidence and permitted GitHub actions.

## Outputs

- a scoped issue or an explicit decision that no issue is warranted;
- small coherent commits referencing the issue;
- verified acceptance-criteria updates and progress comments;
- an explicit remaining-work or completion state.

## Workflow

### 1. Classify and scope the request

Before implementation, classify the work:

- **Trivial:** a typo, formatting correction, or similarly low-risk change may follow repository conventions without an issue.
- **Defined and material:** reuse or create one issue before editing.
- **Broad or ambiguous:** inspect enough evidence to clarify the outcome, boundaries, non-goals, acceptance criteria, and validation; resolve material user decisions before implementation.
- **Assessment findings:** use [Codebase Improvement Planning](../codebase-improvement-planning/SKILL.md) to validate and group them before issue publication.

Do not start a material implementation while its outcome or acceptance criteria remain unresolved. Repository policy or the current user request may authorise issue creation; otherwise prepare the concise issue and obtain authority before publishing it.

### 2. Resolve conventions and authority

Inspect repository guidance, recent issues, commit history, branch state, and relevant pull requests. Confirm the exact GitHub repository. Distinguish permission to edit locally, commit, push, open a pull request, edit issues, comment, and close issues; one does not imply all others.

### 3. Establish the issue

Search open and recently closed issues before creating one. Reuse an existing issue when it represents the same outcome. When creation is requested, read [references/issue-lifecycle.md](references/issue-lifecycle.md) and create the smallest actionable record with an outcome-focused title, concise problem, checkable acceptance criteria, and only material constraints or evidence.

Do not create an issue merely to mirror each commit or checklist observation.

Express requirements as observable outcomes. Include material boundaries, non-goals, and validation expectations when they prevent misunderstanding. Split work only when outcomes can be delivered and accepted independently.

### 4. Plan coherent work units

Map acceptance criteria and dependencies to the smallest sensible commits. A commit may satisfy part of one criterion or several tightly related criteria; it should not mix unrelated outcomes for the sake of referencing one ticket.

Use the repository's established issue-reference style. Reference the issue number without a closing keyword while work remains. Keep subjects short and explain non-obvious rationale in the body only when needed.

### 5. Implement and validate

Preserve unrelated work. Before each commit, inspect the staged diff and run checks proportionate to that work unit. Record which criteria the evidence actually supports. A commit existing is not proof that a criterion is complete.

If the request materially changes during implementation, update or split the issue before continuing rather than letting GitHub describe an obsolete scope.

### 6. Update GitHub from evidence

When issue maintenance was requested:

1. fetch the current issue before editing it;
2. change only criteria proven complete;
3. preserve wording, unchecked criteria, discussion, and unrelated fields;
4. add one concise progress comment linking the visible commit or pull request, completed criteria, validation, and remaining work;
5. if the commit is local-only, report it locally and wait to link it until GitHub can resolve it.

Use `Part of #N` or the repository convention for partial work. Do not use `Fixes`, `Closes`, or `Resolves` until the full issue is complete and closure is intended.

### 7. Complete or hand off

Close the issue only when all acceptance criteria are verified, required checks pass, known regressions are recorded, and issue-closing authority is in scope. Otherwise leave it open with an accurate remaining-work summary.

Return the issue, commits or pull request, criteria completed, criteria remaining, checks run, and any GitHub action not performed.

## Completion criteria

- issue scope and acceptance criteria describe an observable outcome;
- material requirements, boundaries, and validation are settled before implementation;
- each referenced commit is coherent and validated;
- checked criteria are supported by evidence;
- comments are concise and do not repeat the full issue or commit log;
- local-only and remotely visible work are distinguished;
- issue state reflects reality rather than intention.

## Safety and limits

- Never rewrite shared history, force-push, assign people, change milestones, or alter project fields without explicit authority.
- Do not expose secrets, private client information, production data, or inaccessible evidence in GitHub.
- Do not mark a criterion complete because code was written when its required validation did not run.
- On ambiguous GitHub failures, inspect current remote state before retrying to avoid duplicate issues or comments.
