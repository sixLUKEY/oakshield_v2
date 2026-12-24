---
name: codebase-improvement-planning
description: Analyse a software repository or verified assessment findings, turn evidence-backed improvement opportunities into a prioritised backlog, and optionally create concise GitHub issues. Use for onboarding follow-through, code-health reviews, technical-debt triage, or issue creation; do not use to implement fixes or publish speculative findings.
metadata:
  version: 0.1.1
---

# Codebase Improvement Planning

Convert verified codebase problems into a small, actionable improvement backlog. Optimise for delivery value and risk reduction, not issue count.

## Service modes

- **Focused analysis:** inspect a defined codebase area or concern and report material findings.
- **Assessment follow-through:** validate findings from Codebase Onboarding or another review against the current repository.
- **Backlog planning:** group, prioritise, and sequence issue-ready improvements.
- **Issue publishing:** create the requested issues in GitHub and return their URLs.

Analysis and backlog planning are read-only. Issue publishing changes an external system and requires the user's request or other explicit authority in the current task.

## Inputs

Required:

- target repository and the scope or outcome to improve;
- access to enough implementation and validation evidence to support findings.

Useful when available:

- an onboarding assessment, findings ledger, incident, review, or maintainer concern;
- the target revision and current branch state;
- existing GitHub issues, labels, milestones, or project conventions;
- delivery constraints and ownership information.

Treat imported findings as leads, not current truth. Revalidate them when the repository or target revision has changed.

## Outputs

Produce only what the selected mode requires:

- a concise findings ledger;
- a prioritised Now / Next / Later / Not recommended backlog;
- issue previews with proposed title, body, dependencies, and existing labels;
- when authorised, created issue numbers and URLs mapped back to the findings.

Do not create a large report merely to justify a short backlog.

## Workflow

### 1. Establish scope and authority

Identify the repository, revision, improvement goal, areas in scope, exclusions, available checks, and whether issue publication is authorised. Preserve unrelated work and follow repository instructions.

If the request follows Codebase Onboarding, use its material findings, criterion IDs, evidence, and validation limits as the starting handoff. Do not repeat the whole readiness assessment.

### 2. Gather current evidence

Inspect the smallest useful set of source, tests, configuration, automation, history, documentation, and existing issues. Trace representative behavior where a finding depends on runtime or side effects. Run safe checks when they materially change confidence.

Keep facts, inferences, and open questions distinct. A missing preferred pattern is not a defect without a demonstrated consequence.

### 3. Form findings

For each material finding record:

- stable source ID when one exists;
- observed condition and evidence;
- user, delivery, safety, or maintenance consequence;
- affected scope;
- confidence and unresolved questions;
- smallest useful outcome;
- validation that would show the outcome is achieved.

Prefer root causes over symptoms. Combine findings only when one coherent change and acceptance boundary resolves them.

### 4. Apply the issue-readiness gate

A finding is issue-ready only when:

- current evidence supports the problem;
- the consequence is material enough to schedule;
- the desired outcome is clear without prescribing unnecessary implementation;
- completion can be verified;
- the scope fits one deliverable or a clearly identified parent issue;
- duplicates, dependencies, and conflicts have been checked.

Keep uncertain findings as questions or investigation candidates. Do not publish them as confirmed defects.

### 5. Prioritise and sequence

Use observed value, risk, urgency, effort, dependencies, and reversibility. Prefer Now / Next / Later / Not recommended over false-precision scoring. Separate enabling work from dependent outcomes and identify work that should be combined or deferred.

### 6. Reconcile the existing backlog

Before recommending or creating issues, inspect open and recently closed issues when access exists. Reuse an existing issue when it already represents the outcome. Note overlap, supersession, or dependency rather than creating near-duplicates.

### 7. Preview or publish

Read [references/github-issues.md](references/github-issues.md) before drafting or creating GitHub issues.

- If publishing was not requested, return issue previews only.
- If publishing was requested, resolve the exact repository and create only the issue-ready set.
- Reuse existing labels only when their meaning is clear.
- Do not create labels, milestones, project fields, or project-board items unless requested.
- After a partial failure, inspect what was created before retrying so duplicates are not produced.

### 8. Report the handoff

Return created and reused issue URLs, deferred findings with reasons, validation limitations, and the next dependency or decision. Preserve links to the source assessment without copying its full content into every issue.

When an issue moves into implementation, hand its acceptance criteria and dependencies to [GitHub Issue Maintenance](../github-issue-maintenance/SKILL.md) rather than duplicating the issue lifecycle here.

## Completion criteria

- every recommended issue traces to current evidence and a material consequence;
- acceptance evidence is observable and proportionate;
- existing issues were reconciled where access allowed;
- priorities and dependencies are clear without a bloated roadmap;
- external changes match the authorised scope and partial failures are explicit;
- no speculative finding is presented as a confirmed defect.

## Safety and limits

- Never copy secrets, private client information, production data, or inaccessible evidence into issues.
- Do not run destructive, deployment, migration, billing, or external-communication paths merely to prove a finding.
- Do not imply a security, accessibility, or compliance audit unless that work was explicitly scoped and performed.
- Creating issues does not authorise assigning people, changing project status, or committing implementation work.
