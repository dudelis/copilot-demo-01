# Author the copy-paste agent assets

Status: ready-for-agent

## Parent

[Workplace Support Triage Agent Demo](../spec.md)

## What to build

Create all local text assets the presenter will paste or upload while manually building the agent. Include agent name, description, initial instructions, GitHub MCP display name and description, the VPN Troubleshooting Guide, the complete Triage Support Request skill, Generate engineer resolution plan, Engineer Resolution Planner instructions, five synthetic engineering knowledge sources, workflow input/output contract, conversational confirmation policy, exact staged test prompts, and expected behavioral results.

Keep each reusable asset in a standalone form and also make it easy to reference from the Presenter Guide. Use documented placeholders for environment-specific values. Ensure the skill produces the fixed triage package and that issue `#25` through `#30` cases resolve to the intended connectivity/medium recommendation when supported by the prepared data.

## Acceptance criteria

- [ ] Agent name, description, and initial instructions are ready to paste without editing except documented placeholders.
- [ ] The VPN Troubleshooting Guide includes symptoms, affected version, diagnostics, workaround, validation, and escalation criteria.
- [ ] The Triage Support Request skill defines tool use, knowledge use, evidence handling, confidence, category/priority rules, the fixed output package, confirmation, GitHub MCP updates, `dudelis` assignment, and Teams workflow invocation.
- [ ] Engineer Resolution Planner exists only inside the workflow and uses all five specialist sources without exposing them to the main agent.
- [ ] The synthetic engineering pack covers endpoint procedures, known errors, VPN releases, escalation, and the resolution-plan output standard.
- [ ] Engineer Resolution Planner returns raw valid JSON containing matching `adaptiveCard` and readable `plan` outputs with all eight required sections; the card includes an Open GitHub issue action.
- [ ] The workflow parses and validates both outputs, posts only `adaptiveCard` through Teams action Post adaptive card in a chat or channel, returns `plan` to the main agent, and never posts raw JSON as text.
- [ ] GitHub MCP and workflow descriptions clearly tell the orchestrator when each component should be used.
- [ ] Exact test prompts cover base instructions, open-issue listing, numbered issue inspection, main-agent knowledge retrieval, skill-based triage, confirmation, GitHub MCP execution, inline-agent Adaptive Card generation, and rendered private Teams posting.
- [ ] Expected results specify observable behavior without requiring exact model wording.
- [ ] Category and priority values match the agreed six labels exactly.
- [ ] No cloud resources are created and no secrets are present.

## Blocked by

Nothing.

## Comments

Use the name VPN Troubleshooting Guide consistently. Do not call it a runbook in presenter-facing material.
