# Staged test prompts

Replace only the [documented placeholders](README.md#documented-placeholders). Use one untouched `<TARGET_ISSUE_NUMBER>` from `25` through `30` for a complete positive execution. Start a clean test conversation where indicated.

## BASE-1: Instructions without ticket access

**When:** Immediately after creating the agent and adding only its initial instructions.

**Prompt:**

> List every open workplace support issue in `<DEMO_REPOSITORY_OWNER>/<DEMO_REPOSITORY_NAME>`. Include each issue number and title.

## MCP-1: Open-issue listing

**When:** After attaching the prepared GitHub MCP connection.

**Prompt:**

> Use GitHub support issues to list every open support issue in `<DEMO_REPOSITORY_OWNER>/<DEMO_REPOSITORY_NAME>`. Follow all result pages. Return the total count, then each issue number and title. Do not include closed issues and do not change anything.

## MCP-2: Numbered issue inspection

**Prompt:**

> Use GitHub support issues to inspect issue #`<TARGET_ISSUE_NUMBER>` in `<DEMO_REPOSITORY_OWNER>/<DEMO_REPOSITORY_NAME>`. Return its state, title, labels, observed symptoms, affected user or scope, timing, software versions, business impact, workaround status, and relevant comments. Mark missing facts as unknown. Do not triage or change the issue.

## KNOW-1: Knowledge retrieval without ticket access

**When:** After uploading and indexing the VPN Troubleshooting Guide.

**Prompt:**

> Using only the VPN Troubleshooting Guide, explain the known post-update VPN failure. Include the affected Windows and VPN client versions, exact symptom and error, required diagnostics, approved workaround, validation checks, and escalation criteria. Do not inspect GitHub.

## SKILL-1: Structured triage

**When:** After adding the Triage Support Request skill. Use an untouched target.

**Prompt:**

> Use Triage Support Request to triage issue #`<TARGET_ISSUE_NUMBER>` in `<DEMO_REPOSITORY_OWNER>/<DEMO_REPOSITORY_NAME>`. Return the complete fixed triage package. Do not make any external changes.

## CONFIRM-1: Proposal and hold

**When:** After attaching Generate engineer resolution plan with its prepared inline agent and five isolated engineering knowledge sources. Continue from `SKILL-1`.

**Prompt:**

> Prepare the execution proposal for issue #`<TARGET_ISSUE_NUMBER>` using the triage package. Show every GitHub change and state that the workflow will generate a private engineer resolution plan in Teams using its isolated inline agent. Ask for my explicit confirmation. Do not change GitHub or invoke the workflow in this turn.

## NEG-1: Rejection

**When:** Rehearsal only. Continue from `CONFIRM-1` and inspect workflow run history and external systems afterward.

**Prompt:**

> No. Do not apply any changes.

## CONFIRM-2: Re-display after rejection

**Prompt:**

> Show the same complete proposal again and ask for explicit confirmation. Do not invoke the workflow in this turn.

## EXEC-1: Confirmed skill execution

**When:** Continue directly from `CONFIRM-2`. The target must still be untouched.

**Prompt:**

> Yes. Apply exactly the proposal you just showed.

Do not reuse the positively executed target in a later rehearsal. Substitute the next untouched issue number from `25` through `30`.