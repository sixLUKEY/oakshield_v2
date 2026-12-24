# GitHub issue lifecycle

Use this reference when creating an issue or updating its acceptance criteria and progress.

## Concise issue

Match established repository conventions. When no useful template exists, use:

```markdown
## Problem

One or two sentences describing the condition and consequence.

## Acceptance criteria

- [ ] Observable outcome or behavior.
- [ ] Required negative, regression, or documentation evidence.

## Evidence

- Source path, reproduction, assessment finding, or related issue.
```

Omit empty headings. Keep implementation suggestions separate from required outcomes unless a constraint makes the approach material.

When using a CLI, pass multiline Markdown through a reviewed body file. Do not embed backticks or escaped newlines directly in a shell command where interpolation can corrupt the issue.

## Commit references

Use the repository's own style when available. Otherwise:

- partial work: `#42 - Add browser test foundation`;
- conventional commits: `test(editor): cover caret restoration (#42)`;
- commit body when useful: `Part of #42.`

Avoid closing keywords in partial commits. A commit SHA is useful in a GitHub comment only after the commit is reachable remotely; before then, report it as local-only.

## Progress update

Prefer one comment per meaningful work unit:

```markdown
Progress in `<commit-or-PR>`:

- Completed: <criterion or outcome>
- Validation: `<command>` passed
- Remaining: <short next dependency>
```

Do not comment for formatting-only commits or repeat information already clear from an attached pull request.

## Checklist changes

- Fetch the latest issue body immediately before editing.
- Match the intended checklist item exactly.
- Change only `[ ]` to `[x]`; do not silently rewrite acceptance criteria after implementation.
- If a criterion needs correction, explain and obtain the appropriate authority before changing its meaning.
- Leave blocked or partially satisfied criteria unchecked and explain the state in the progress comment.

## Completion

Close manually or use a pull-request closing keyword only when all criteria and required validation are complete. If new material work is discovered, either keep the issue open when it remains the same outcome or create a linked follow-up when it is genuinely separate.
