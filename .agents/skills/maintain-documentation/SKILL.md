---
name: maintain-documentation
description: Keep repository Markdown accurate, concise, and navigable after code, configuration, structure, or decisions change. Use for documentation-impact reviews, stale-documentation audits, and focused Markdown refinement; do not use to create unrelated long-form content.
---

# Maintain Documentation

Reconcile Markdown with the repository as it exists now, while preserving useful intent and reducing unnecessary text.

Follow repository instructions and its documentation standard. Treat implementation and current configuration as evidence, not permission to erase documented intent that the code does not explain.

Treat files under `inbox/` as protected user-authored source material, not ordinary maintained documentation. Exclude them from documentation-impact edits unless the user explicitly requests changes to those files.

## Inputs

- the target repository;
- the change, branch, diff, or documentation area in scope;
- existing instructions and sources of truth.

For a general audit, infer scope from repository structure and prioritise high-traffic documents, agent instructions, setup commands, architecture, and links.

## Outputs

- updated Markdown files where evidence supports a change;
- removal or consolidation of stale and duplicate content;
- a concise report of validated changes, unresolved contradictions, and checks not performed.

If the user asks for analysis only, report the documentation impact without editing files.

## Workflow

1. **Read local guidance.** Identify documentation conventions, generated files, and ownership boundaries.
2. **Build an impact map.** Inspect the relevant diff or change, then search Markdown for changed paths, commands, concepts, interfaces, configuration, behaviour, and catalogue entries.
3. **Classify each finding.** Mark it as accurate, stale, contradictory, duplicated, missing, or unverifiable.
4. **Reconcile sources.** Update the canonical document and link to it from other locations. Preserve meaningful rationale when implementation alone cannot explain intent.
5. **Refine.** Lead with the outcome, remove filler and repetition, and keep conditional detail close to where it is used. Do not expand untouched sections merely for stylistic consistency.
6. **Validate.** Check relative links, referenced paths, documented commands, headings, and claims against the repository. Run safe commands when needed to verify instructions.
7. **Review the diff.** Confirm edits are limited to documentation in scope and do not expose secrets, private data, or machine-specific values.

## Decision rules

- For an explicitly requested inbox cleanup, preserve every idea and scratch entry. Make only light Markdown, spelling, or obvious grammar corrections; put synthesis and expanded interpretation in a separate document outside the inbox.
- Never turn a short inbox note into a specification, plan, or long-form vision inside the capture file.
- Prefer one canonical statement plus links over copied explanations.
- When a registered vision, idea, project, or capability changes, update its catalogue state or next decision without copying its full detail into the index.
- Correct factual drift immediately; escalate unresolved product intent instead of guessing.
- Keep verified facts distinct from plans, recommendations, and historical context.
- Preserve useful project-specific language; clarity does not require flattening every document into one voice.
- Use the minimum text that preserves decisions, constraints, and safe operation.
- Do not create diagrams, indexes, or new files unless they materially improve discovery.

## Completion criteria

- documentation affected by the scoped change has been identified;
- updated claims, paths, links, and commands are verified or explicitly marked unverified;
- no conflicting duplicate remains in the reviewed scope;
- the result is at least as easy to navigate and no more verbose than the subject requires;
- limitations and open questions are reported without being disguised as completed work.

## Safety

- Do not copy secrets, credentials, private client information, or production data into documentation.
- Do not run destructive, deployment, migration, or external communication commands to verify prose.
- Do not change application behaviour as part of a documentation-only request.
