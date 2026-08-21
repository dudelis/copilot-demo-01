# Define the manual preparation checklist

Status: ready-for-agent

## Parent

[Workplace Support Triage Agent Demo](../spec.md)

## What to build

Create a concise preparation guide listing every prerequisite and manual setup task required before the session. Cover the Copilot Studio environment, licensing/capacity, GitHub repository and account access, GitHub MCP authentication and issue-update capabilities, Generate engineer resolution plan, its inline agent and five isolated engineering knowledge sources, the Teams connection, demo labels, the `dudelis` assignee, Teams engineering channel, completed backup agent, browser/session preparation, and fallback evidence.

For each item, state why it is needed, who prepares it, whether it is added live or only used behind a prepared component, how to verify it, and the expected preparation effort. Include a final go/no-go checklist that can be completed shortly before presenting.

## Acceptance criteria

- [ ] Every external system, account, permission, connection, and destination is listed.
- [ ] The guide distinguishes manual prework from components attached or authored live.
- [ ] GitHub MCP setup is treated as a rehearsed prerequisite rather than assumed catalog availability.
- [ ] The skill and GitHub MCP preparation define labels, comment, and `dudelis` assignment; the workflow recipe defines inline-agent inputs, isolated knowledge, matching `adaptiveCard` and readable `plan` generation and validation, rendered Teams posting, and plan-plus-metadata output.
- [ ] No credentials, tokens, tenant identifiers, or other secrets are embedded.
- [ ] Every prerequisite has a concrete verification step and estimated effort.
- [ ] A completed backup-agent checklist and stage-specific fallback checklist are included.

## Blocked by

Nothing.

## Comments

The guide documents manual work for the presenter. It must not automate or perform any cloud setup.
