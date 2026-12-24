---
name: efficient-figma-use
description: "Match an interface to its Figma reference while limiting repeated design reads. Use when a task depends on Figma measurements, assets or visual comparisons. Do not use when the request is unrelated to design or the user has asked to skip Figma."
metadata:
  version: 0.1.0
---

# Efficient Figma use

## Purpose

Match an interface to its Figma reference while limiting repeated design reads

## Use when

a task depends on Figma measurements, assets or visual comparisons

## Do not use when

the request is unrelated to design or the user has asked to skip Figma

## Inputs

The requested change, target node and breakpoint, existing captures, local assets and component mappings.

## Workflow

1. Reuse confirmed node IDs, existing screenshots and matching assets. Identify the unresolved design question.
2. If the node is unknown, use a lightweight layer outline to locate it. Fetch exact properties for just the affected node and breakpoint.
3. Use the authorised Figma tools for variables, original assets and component mappings. Request a full frame only when the layout depends on it.
4. Implement with existing components. Compare one focused view and recheck only what changed.

## Outputs

The requested interface change and a focused verification result tied to the design reference.

## Validation

Check spacing, typography, assets and interaction at the relevant breakpoint. Report any properties that could not be verified.

## Completion criteria

The intended design is matched or remaining differences are explicit.

## Safety and constraints

Keep design access read-only unless editing the design was requested. Respect the connected tool permissions and protect private design content.
