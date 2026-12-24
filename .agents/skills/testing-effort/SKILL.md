---
name: testing-effort
description: "Set the testing effort for all agents and skills in this project. Use when planning, performing or reviewing verification for a project change. Do not use when no verification is needed and no project check is required."
metadata:
  version: 0.1.0
---

# Testing Effort

## Purpose

Set the testing effort for all agents and skills in this project.

## Use when

planning, performing or reviewing verification for a project change

## Do not use when

no verification is needed and no project check is required

## Inputs

Read the project AGENTS.md, the requested outcome, affected paths and mandatory checks.

## Workflow

1. Read the current Testing effort section in AGENTS.md. If unset, follow existing project guidance. Never infer a saved setting from a slider default.
2. Apply the selected scope across all steps and skills. Pass it to any delegated agents and reuse valid evidence for unchanged inputs.
3. Run the relevant checks and compare results with the requested outcome. Investigate failures and rerun affected checks after fixes.

## Outputs

Report the level, checks performed, outcomes, skipped or blocked checks and remaining risk.

## Validation

Match evidence to the change and the selected scope. Preserve every required validation step.

## Completion criteria

The requested behaviour has been checked or the exact coverage gap is stated.

## Safety and constraints

Never bypass required checks or approvals. A higher level grants no additional permissions. Use isolated data for destructive tests.
