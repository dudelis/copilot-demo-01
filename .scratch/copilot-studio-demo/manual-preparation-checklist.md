# Workplace Support Triage Agent: Manual Preparation Checklist

Use this guide to prepare the demonstration environment manually before the session. It is an inventory and verification guide, not an automation script. Do not create connections, enter credentials, seed data, or troubleshoot tenant policy while presenting.

## Preparation boundary

| Component | Complete before the session | Live action |
| --- | --- | --- |
| Copilot Studio environment | Confirm access, policy, licensing/capacity, and a clean authoring path. | Create the primary live agent. |
| Agent instructions | Keep the approved text locally and test it in the backup agent. | Paste into the live agent. |
| GitHub MCP | Prove that the selected server is available in the tenant, authenticate its connection, and test the required issue operations. | Attach the already authenticated MCP connection to the live agent. |
| VPN Troubleshooting Guide | Finalize the approved file and index it in the backup agent. | Upload it to the live agent as knowledge. |
| Triage Support Request skill | Finalize and test the skill in the backup agent. | Add the skill to the live agent. |
| Deterministic workflow | Build, authenticate, publish, and test the complete workflow. | Attach the prepared workflow to the live agent. |
| GitHub repository | Create and seed the repository, labels, historical comments, untouched targets, and assignee access. | Read issues through MCP; update one issue through the workflow. |
| Teams destination | Create the support channel and test presenter visibility and posting. | Show the workflow's completion notification. |
| Backup and evidence | Complete the backup agent and capture evidence from one successful rehearsal. | Use only if a stage cannot be recovered quickly. |

The live sequence demonstrates composition. Authentication, connection creation, workflow authoring, data seeding, policy changes, and backup-agent construction are manual prework.

## Safe placeholders

Record environment-specific values in a private presenter note or password manager, not in this repository.

| Placeholder | Meaning |
| --- | --- |
| `<DEMO_REPOSITORY_OWNER>` | GitHub user or organization that owns the demo repository. |
| `<DEMO_REPOSITORY_NAME>` | Seeded GitHub repository used as the ITSM substitute. |
| `<DEMO_ASSIGNEE>` | Prepared GitHub account that receives the triaged issue. |
| `<SUPPORT_TEAM>` | Microsoft Teams team containing the demo destination. |
| `<SUPPORT_CHANNEL>` | Channel that receives workflow notifications. |

Never store passwords, tokens, connection strings, tenant IDs, environment IDs, repository secrets, or connector identifiers in local demo assets. Connection-specific values stay in the authenticated cloud connections.

## Manual preparation inventory

Effort estimates assume the presenter has access to an existing Microsoft 365 and Power Platform tenant. Tenant approval, license purchase, or policy remediation is additional lead time.

| Prerequisite or task | Why it is needed | Owner | Prepared/live boundary | Verification | Effort |
| --- | --- | --- | --- | --- | --- |
| Copilot Studio environment | Hosts the live and backup agents. | Presenter; Power Platform admin if access is missing | Prepare and select before; use live. | Open the intended environment, create and delete a disposable agent, and confirm the correct environment is still selected after sign-in. | 10 min |
| Copilot Studio licensing and capacity | Prevents authoring, generative orchestration, or test-chat limits from interrupting the demo. | Power Platform admin | Confirm before; never resolve live. | In the intended tenant, run a full backup-agent test without trial, capacity, or billing warnings. Confirm capacity remains available for the session date. | 10 min plus admin lead time |
| Maker permissions and tenant policy | Allows the presenter to create agents and use the required MCP and connector capabilities. | Power Platform admin/security owner | Grant and validate before. | The presenter account can create an agent, add knowledge, add the tested skill, attach the MCP connection, attach the workflow, and publish/test as required. | 15 min plus approval lead time |
| Data loss prevention and connector policy | A policy block could prevent GitHub or Teams from being used together. | Power Platform admin/security owner | Review before; do not change on stage. | The completed backup agent invokes the prepared workflow successfully with the exact GitHub and Teams connections. | 10 min plus remediation |
| Presenter Microsoft account | Owns or can edit both agents, connections, workflow, and Teams destination. | Presenter | Sign in before; keep the session active. | Open Copilot Studio, the workflow editor/run history, and Teams with the same intended account and no access prompts. | 5 min |
| GitHub demo account and repository access | Provides issue data and permits the deterministic updates. | Presenter; GitHub organization owner if applicable | Grant before; use through prepared connections. | The account can read issues, apply labels, comment, and assign `<DEMO_ASSIGNEE>` in `<DEMO_REPOSITORY_OWNER>/<DEMO_REPOSITORY_NAME>`. | 10 min |
| Dedicated seeded GitHub repository | Acts as the lightweight ITSM substitute and keeps demo changes isolated. | Presenter | Create and seed before; inspect/update live. | Confirm exactly 60 prepared issues, 45 open and 15 closed, with untouched VPN targets at `#25` through `#30`; create no pull requests or unrelated issues before seeding. | 30-45 min after the dataset is available |
| Six GitHub labels | Makes category and priority changes visible and gives the workflow allowed values. | Presenter | Create before; apply through the workflow live. | The repository contains the exact labels in the label reference below, with no spelling or case drift. | 5 min |
| Demo assignee | Gives the workflow a valid operational handoff target. | Presenter; GitHub organization owner if applicable | Add before; assignment occurs through the workflow live. | `<DEMO_ASSIGNEE>` is selectable on a disposable issue or prior rehearsal target and can view the repository. | 5 min |
| Historical GitHub evidence | Lets the MCP and skill find relevant closed cases and resolutions. | Presenter | Seed before; retrieve live. | Read at least one closed VPN case through MCP and confirm its resolution comment agrees with the VPN Troubleshooting Guide. | 5 min |
| Untouched rehearsal and presentation targets | Avoids reset scripts and makes every run deterministic. | Presenter | Reserve before; consume one per run. | Record which of `#25` through `#30` are unused; reserve one untouched issue for the session and one for the final rehearsal. | 5 min |
| GitHub MCP catalog/policy availability | Copilot Studio must be able to attach the selected GitHub MCP server; catalog presence must not be assumed. | Presenter; Power Platform admin if approval is required | Discover and approve before; attach live. | Starting from a disposable agent, locate the exact server, attach it, and complete authentication without improvisation. Record the exact tested click path privately. | 15-30 min plus approval lead time |
| Authenticated GitHub MCP connection | Gives the agent live read/search access to issues without entering credentials on stage. | Presenter | Authenticate and rehearse before; reuse when attaching live. | In a disposable or backup agent, list open issues, read a numbered issue, and find related open and closed issues in the exact demo repository. Repeat after a fresh browser sign-in. | 15 min |
| VPN Troubleshooting Guide file | Supplies approved organizational knowledge independently of operational ticket data. | Presenter/content owner | Finalize and test before; upload live. | In the backup agent, retrieve the affected version, diagnostics, workaround, validation, and escalation criteria from the indexed guide. | 10 min after content is final |
| Triage Support Request skill text | Defines the repeatable evidence-gathering and recommendation procedure. | Presenter/content owner | Finalize and test before; author live. | On an untouched VPN target, the backup agent returns the complete review package and recommends `category-connectivity` and `priority-medium` when the prepared evidence supports it. | 15 min after content is final |
| Teams team, support channel, and membership | Provides the visible downstream notification destination. | Presenter; Teams owner | Create and join before; inspect live. | `<SUPPORT_CHANNEL>` is visible to the presenter and workflow connection owner; send and remove one clearly marked rehearsal message. | 10 min |
| GitHub workflow connection | Allows deterministic issue updates. | Presenter | Create/authenticate before; used only behind the prepared workflow. | Test all four required operations in the workflow: labels, comment, assignment, and issue retrieval/result link. | 10 min |
| Teams workflow connection | Allows deterministic notification after the GitHub update. | Presenter | Create/authenticate before; used only behind the prepared workflow. | A workflow test posts to `<SUPPORT_TEAM>` / `<SUPPORT_CHANNEL>` and the presenter can see the message. | 10 min |
| Prepared deterministic workflow | Performs approved changes consistently after conversational confirmation. | Presenter | Build, publish, and test before; attach live. | Run the workflow contract below against a rehearsal target and verify its returned status, GitHub changes, assignee, and Teams notification. | 30-45 min |
| Completed backup agent | Provides a recovery point for any live authoring, indexing, MCP, or workflow delay. | Presenter | Build and test before; switch to only when needed live. | Complete every item in the backup-agent checklist below and run the same target-independent tests planned for the live agent. | 20-30 min after components exist |
| Local copy-paste assets | Keeps names, instructions, guide, skill, prompts, and expected behavior consistent. | Presenter/content owner | Finalize before; paste/upload live. | Open every asset locally, resolve every placeholder, and confirm presenter-facing text uses "VPN Troubleshooting Guide," never "runbook." | 10 min |
| Browser profile and sessions | Removes sign-in, wrong-tenant, notification, and navigation delays. | Presenter | Prepare before; use live. | In one dedicated profile, open Copilot Studio, GitHub issues/labels, workflow run history, and Teams channel tabs; confirm each is signed in to the intended account and tenant. | 10 min |
| Presentation workstation and display | Ensures the audience can read the browser and no private notifications appear. | Presenter/AV support | Prepare before. | Test projection, zoom, resolution, network, power, do-not-disturb, clipboard access, and switching among the prepared tabs. | 10 min |
| Stage-specific fallback evidence | Preserves the teaching point if an external service or authoring step fails. | Presenter | Capture after a successful rehearsal; show only if needed. | Open each evidence item listed in the fallback checklist and confirm it is legible, current, and contains no private values. | 15 min |

Expected hands-on preparation after all written assets exist: approximately 3 to 4 hours, excluding tenant approvals and manual dataset seeding time that exceeds the estimate.

## Label reference

Create these labels exactly. The workflow accepts only these six values.

| Label | Use when |
| --- | --- |
| `category-connectivity` | VPN, network, DNS, Wi-Fi, or remote-access connectivity is the primary issue. |
| `category-collaboration` | Teams, meetings, messaging, shared content, or collaboration access is the primary issue. |
| `category-endpoint` | A managed device, operating system, peripheral, application installation, or endpoint configuration is the primary issue. |
| `priority-high` | Impact is widespread or business-critical, no viable workaround exists, or urgent escalation criteria are met. |
| `priority-medium` | A user or limited group cannot complete an important task, the issue is recurring, or only a partial/temporary workaround exists. |
| `priority-low` | Impact is limited, the task is non-critical, and a practical workaround exists. |

## Prepared workflow recipe

Build this workflow manually in the same environment as the agents. Keep GitHub and Teams destination details in the workflow configuration; do not ask the model to invent or select them.

### Tool identity

- **Name:** Apply approved support triage
- **Description:** After the user explicitly confirms a proposed triage package, update the selected GitHub support issue with the approved category, priority, comment, and prepared assignee; notify the prepared Teams support channel; then return a concise execution result.
- **Live boundary:** The presenter attaches this already published and tested workflow. The presenter does not create connections or edit actions live.

### Configuration held by the workflow

- Repository: `<DEMO_REPOSITORY_OWNER>/<DEMO_REPOSITORY_NAME>`.
- Assignee: `<DEMO_ASSIGNEE>`.
- Teams destination: `<SUPPORT_TEAM>` / `<SUPPORT_CHANNEL>`.
- One authenticated GitHub connection with read, label, comment, and assignment access.
- One authenticated Teams connection that can post to the destination channel.

### Inputs from the agent

| Input | Type | Rule |
| --- | --- | --- |
| `issueNumber` | Integer | Required; the issue the user reviewed and confirmed. |
| `categoryLabel` | String | Required; exactly one allowed category label. |
| `priorityLabel` | String | Required; exactly one allowed priority label. |
| `triageComment` | String | Required; the exact user-approved comment, with no credentials or hidden reasoning. |

Conversational confirmation happens in the agent before invocation. The agent must summarize the issue number, two labels, assignee, comment, and Teams notification, then wait for an affirmative response. Rejection, correction, or no response means the workflow is not called. This visible confirmation is a teaching control, not a production authorization boundary.

### Deterministic action order

1. Validate that `issueNumber` is positive, `categoryLabel` is one of the three category labels, `priorityLabel` is one of the three priority labels, and `triageComment` is not blank.
2. Retrieve the issue from the configured repository and fail without mutation if it does not exist.
3. Apply the selected category and priority labels while preserving unrelated labels.
4. Add `triageComment` to the issue unchanged.
5. Assign the issue to `<DEMO_ASSIGNEE>`.
6. Post one message to `<SUPPORT_CHANNEL>` containing the issue number and link, applied labels, assignee, and a concise completion summary. Do not include credentials, tokens, or hidden model reasoning.
7. Return the execution result to the agent. If an action fails, return the failed stage and do not claim later actions succeeded.

### Output to the agent

Return a compact structured result with:

- `status`: `succeeded` or `failed`.
- `issueNumber` and `issueUrl`.
- `labelsApplied`.
- `assignedTo`.
- `commentAdded`: boolean.
- `teamsNotificationStatus`: `posted`, `not-posted`, or `failed`.
- `failedStage` and a sanitized error summary when `status` is `failed`.

### Workflow verification

- [ ] The workflow is saved, enabled/published, and visible as an attachable agent tool.
- [ ] Invalid category or priority values fail before any GitHub mutation.
- [ ] A successful test preserves unrelated labels and applies exactly one category and one priority label.
- [ ] The approved comment appears unchanged on the selected issue.
- [ ] `<DEMO_ASSIGNEE>` is assigned.
- [ ] One Teams message appears in `<SUPPORT_CHANNEL>` with a working issue link.
- [ ] The returned result accurately reports each visible outcome.
- [ ] A rejected confirmation in agent chat causes no workflow run and no external change.

## Completed backup-agent checklist

Use a clearly named backup agent that cannot be confused with the new live agent.

- [ ] The backup agent uses the approved name, description, and instructions.
- [ ] Its GitHub MCP connection is authenticated and can list, read, and search the exact demo repository.
- [ ] The VPN Troubleshooting Guide is uploaded, fully indexed, and answers the planned knowledge test.
- [ ] The Triage Support Request skill returns every field in the fixed review package.
- [ ] The prepared workflow is attached and uses the tested GitHub and Teams connections.
- [ ] The agent states the proposed issue changes and waits for explicit confirmation before workflow invocation.
- [ ] A negative-confirmation test produces no workflow run and no GitHub or Teams change.
- [ ] A positive-confirmation rehearsal applies labels, adds the comment, assigns the issue, posts to Teams, and returns an accurate result.
- [ ] The backup agent is saved/published as required by the chosen test experience and opens without warnings.
- [ ] The backup agent is left on a clean chat with no rehearsal issue selected.

## Stage-specific fallback checklist

Capture fallback material during one successful end-to-end rehearsal. Use synthetic issue content only, crop private browser chrome, and inspect every image or recording for secrets and tenant-specific identifiers.

| Failed stage | Evidence to prepare | Live fallback | Resume point |
| --- | --- | --- | --- |
| Live agent creation or instructions | Screenshot of the completed backup agent's identity/instructions and base-agent boundary response. | Open the backup agent and explain that the same prepared instructions establish role but not ticket access. | GitHub MCP demonstration. |
| GitHub MCP attachment/authentication | Screenshot or short recording showing open-issue listing, numbered issue retrieval, and related open/closed search; keep the backup agent authenticated. | Switch to the backup agent. If MCP itself is unavailable, show the captured evidence and state the expected observable behavior without pretending it is live. | VPN Troubleshooting Guide upload or backup-agent knowledge test. |
| Knowledge upload/indexing | Screenshot of the indexed source and a response containing affected version, diagnostics, workaround, validation, and escalation criteria. | Use the already indexed backup agent; if retrieval is unavailable, show the evidence and continue to the prepared skill result. | Triage skill demonstration. |
| Skill authoring or structured output | Screenshot or short recording of the complete review package for a rehearsal VPN target. | Use the backup agent's tested skill or show the captured package. Preserve the distinction between evidence, diagnosis, confidence, and recommendation. | Confirmation and workflow. |
| Workflow attachment | Screenshot of the backup agent's attached workflow and a successful prior run summary. | Continue in the backup agent with the attached workflow. | Conversational confirmation. |
| Workflow execution or connector outage | Successful workflow run details plus matching GitHub labels/comment/assignee and Teams notification screenshots. | Do not manually claim success. Show the failed result, then use the captured successful evidence to explain deterministic execution and verify each intended external outcome. | External verification and close. |
| GitHub or Teams browser display | Current screenshots of the successfully updated rehearsal issue and Teams completion message. | Show the available live system first, then the prepared screenshot for the unavailable destination. | Close with the assigned, actionable-ticket outcome. |

- [ ] Every fallback file opens locally without network access.
- [ ] Evidence uses a rehearsal issue, not the untouched presentation target.
- [ ] Evidence matches the current labels, assignee, workflow, channel, and UI closely enough to avoid narrative drift.
- [ ] Switching to the backup agent has been rehearsed at the MCP, knowledge, skill, and workflow stages.
- [ ] The presenter can complete each fallback transition in under 30 seconds.

## Final go/no-go check

Complete this check 30 to 45 minutes before presenting. Any failed **No-go** item means use the backup agent or evidence path; do not repair infrastructure on stage.

- [ ] **No-go:** Copilot Studio opens in the intended environment with no license, capacity, or policy warning.
- [ ] **No-go:** Presenter sessions are active in Copilot Studio, GitHub, workflow run history, and Teams under the intended accounts.
- [ ] **No-go:** The demo repository still contains the complete prepared dataset: 60 issues, 45 open, 15 closed, all six exact labels, and the required historical VPN resolution evidence.
- [ ] **No-go:** One untouched issue from `#25` through `#30` is recorded as the presentation target and is not the final rehearsal target.
- [ ] **No-go:** The prepared GitHub MCP connection lists open issues and reads the selected target without reauthentication.
- [ ] **No-go:** The workflow is enabled/published, its GitHub and Teams connections are healthy, and it is attachable to an agent.
- [ ] **No-go:** `<DEMO_ASSIGNEE>` remains assignable and `<SUPPORT_CHANNEL>` remains visible and writable.
- [ ] **No-go:** One complete timed rehearsal has succeeded against the exact demo repository and Teams channel, from live agent creation through visible labels, comment, assignment, notification, and returned status, using a rehearsal issue rather than the presentation target.
- [ ] **No-go:** The completed backup agent passes MCP, knowledge, skill, confirmation, workflow, GitHub, and Teams checks.
- [ ] **No-go:** All stage-specific fallback evidence opens and contains no secrets or private identifiers.
- [ ] Approved instructions, VPN Troubleshooting Guide, skill, prompts, and expected results are open locally.
- [ ] GitHub issue, label, workflow run-history, and Teams channel tabs are ordered for the live sequence.
- [ ] Browser zoom, projection, network, power, clipboard, and do-not-disturb settings are verified.
- [ ] A negative confirmation test has produced no external changes.
- [ ] The presenter can state: "GitHub Issues is a lightweight stand-in for enterprise ITSM in this demonstration."
- [ ] The fallback decision is clear: switch paths after 30 seconds rather than debug live.

**Go** only when every No-go item passes. Otherwise begin with the completed backup agent, use the prepared evidence for any unavailable integration, and disclose the substitution to the audience.