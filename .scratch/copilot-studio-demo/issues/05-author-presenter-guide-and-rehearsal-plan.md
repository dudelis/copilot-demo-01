# Author the Presenter Guide and rehearsal plan

Status: ready-for-agent

## Parent

[Workplace Support Triage Agent Demo](../spec.md)

## What to build

Create the chronological 35-minute Presenter Guide for manually building and testing the Workplace Support Triage Agent in the Copilot Studio web experience. Every stage must contain explicit Say, Do, Paste, Ask, and Expect sections. Link or reference each standalone copy-paste asset rather than duplicating divergent versions.

The guide must cover the architecture handoff, live agent creation, initial instructions, first limitation, GitHub MCP attachment, open-issue listing, numbered issue inspection, VPN Troubleshooting Guide upload, knowledge test, triage-skill addition, structured triage test, Generate engineer resolution plan attachment, its prepared inline agent and isolated knowledge boundary, conversational confirmation, confirmed GitHub MCP execution, engineer-plan generation, and external verification in GitHub and Teams. Include exact timing, transition language, issue-number substitution for successive rehearsals, backup-agent switches, and a final go/no-go rehearsal checklist.

## Acceptance criteria

- [ ] Every live stage contains Say, Do, Paste, Ask, and Expect guidance.
- [ ] The guide uses one untouched target from issue `#25` through `#30` and explains how to substitute the next target for later rehearsals.
- [ ] Each stage exposes a limitation before adding the component that addresses it.
- [ ] The audience explanation distinguishes instructions, MCP tools, knowledge, skills, confirmation, and workflows.
- [ ] The final sequence verifies labels, comment, assignment, and the rendered private Teams Adaptive Card outside the agent chat, including all sections and the Open GitHub issue action.
- [ ] Timings total exactly 35 minutes and include a two-minute buffer.
- [ ] Fallback instructions cover MCP failure, knowledge indexing delay, skill problems, workflow failure, and switching to the completed backup agent.
- [ ] The guide clearly marks all setup that must never be performed live.
- [ ] One complete rehearsal checklist tests audience-visible behavior from agent creation through external outcomes.

## Blocked by

- [Copy-paste agent assets](03-author-copy-paste-agent-assets.md)
- [GitHub demo dataset](04-define-github-demo-dataset.md)
- [Manual preparation checklist](02-define-manual-preparation-checklist.md)

## Comments

The Presenter Guide is private delivery material. It is distinct from the VPN Troubleshooting Guide uploaded to the agent.
