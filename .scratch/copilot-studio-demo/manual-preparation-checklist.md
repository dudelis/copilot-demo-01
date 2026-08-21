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
| Inline agent and engineering knowledge | Configure Engineer Resolution Planner with one SharePoint source named Endpoint Engineering Resolution Knowledge containing all five synthetic documents. | Explain the prepared isolation boundary; do not add this source to the main agent. |
| Generate engineer resolution plan | Build, authenticate, publish, and test inline generation plus private Teams posting. | Attach the prepared workflow to the live agent. |
| GitHub repository | Create and seed the repository, labels, historical comments, untouched targets, and assignee access. | Read and update one issue through GitHub MCP. |
| Teams destination | Create the private engineering channel and test presenter visibility and posting. | Show the generated engineer resolution plan. |
| Backup and evidence | Complete the backup agent and capture evidence from one successful rehearsal. | Use only if a stage cannot be recovered quickly. |

The live sequence demonstrates composition. Authentication, connection creation, workflow authoring, data seeding, policy changes, and backup-agent construction are manual prework.

## Safe placeholders

Record environment-specific values in a private presenter note or password manager, not in this repository.

| Placeholder | Meaning |
| --- | --- |
| `dudelis` | GitHub user or organization that owns the demo repository. |
| `copilot-demo-01` | Seeded GitHub repository used as the ITSM substitute. |
| `dudelis` | Prepared GitHub account that receives the triaged issue. |
| `19%3A8kv9tib3GSbKIJqah4NhnyCseYPyVMsIFdPNc_TaVHE1%40thread.tacv2` | Microsoft Teams team containing the demo destination. |
| `Support` | Private engineering channel that receives generated resolution plans. |

Never store passwords, tokens, connection strings, tenant IDs, environment IDs, repository secrets, or connector identifiers in local demo assets. Connection-specific values stay in the authenticated cloud connections.

## Manual preparation inventory

Effort estimates assume the presenter has access to an existing Microsoft 365 and Power Platform tenant. Tenant approval, license purchase, or policy remediation is additional lead time.

| Prerequisite or task | Why it is needed | Owner | Prepared/live boundary | Verification | Effort |
| --- | --- | --- | --- | --- | --- |
| Copilot Studio environment | Hosts the live and backup agents. | Presenter; Power Platform admin if access is missing | Prepare and select before; use live. | Open the intended environment, create and delete a disposable agent, and confirm the correct environment is still selected after sign-in. | 10 min |
| Copilot Studio licensing and capacity | Prevents authoring, generative orchestration, or test-chat limits from interrupting the demo. | Power Platform admin | Confirm before; never resolve live. | In the intended tenant, run a full backup-agent test without trial, capacity, or billing warnings. Confirm capacity remains available for the session date. | 10 min plus admin lead time |
| Maker permissions and tenant policy | Allows the presenter to create agents and use the required MCP and connector capabilities. | Power Platform admin/security owner | Grant and validate before. | The presenter account can create an agent, add knowledge, add the tested skill, attach the MCP connection, attach the workflow, and publish/test as required. | 15 min plus approval lead time |
| Data loss prevention and connector policy | A policy block could prevent the main agent from using GitHub MCP and Generate engineer resolution plan together. | Power Platform admin/security owner | Review before; do not change on stage. | The completed backup agent updates a rehearsal issue through GitHub MCP, invokes the workflow's inline agent, and produces the private Teams work package. | 10 min plus remediation |
| Presenter Microsoft account | Owns or can edit both agents, connections, workflow, and Teams destination. | Presenter | Sign in before; keep the session active. | Open Copilot Studio, the workflow editor/run history, and Teams with the same intended account and no access prompts. | 5 min |
| GitHub demo account and repository access | Provides issue data and permits the confirmed updates. | Presenter; GitHub organization owner if applicable | Grant before; use through GitHub MCP. | The account can read issues, apply labels, comment, and assign `dudelis` in `<DEMO_REPOSITORY_OWNER>/<DEMO_REPOSITORY_NAME>`. | 10 min |
| Dedicated seeded GitHub repository | Acts as the lightweight ITSM substitute and keeps demo changes isolated. | Presenter | Create and seed before; inspect/update live. | Confirm exactly 60 prepared issues, 45 open and 15 closed, with untouched VPN targets at `#25` through `#30`; create no pull requests or unrelated issues before seeding. | 30-45 min after the dataset is available |
| Six GitHub labels | Makes category and priority changes visible and gives the skill allowed values. | Presenter | Create before; apply through GitHub MCP live. | The repository contains the exact labels in the label reference below, with no spelling or case drift. | 5 min |
| Demo assignee | Gives the skill a valid operational handoff target. | Presenter; GitHub organization owner if applicable | Add before; assignment occurs through GitHub MCP live. | `dudelis` is selectable on a disposable issue or prior rehearsal target and can view the repository. | 5 min |
| Historical GitHub evidence | Lets the MCP and skill find relevant closed cases and resolutions. | Presenter | Seed before; retrieve live. | Read at least one closed VPN case through MCP and confirm its resolution comment agrees with the VPN Troubleshooting Guide. | 5 min |
| Untouched rehearsal and presentation targets | Avoids reset scripts and makes every run deterministic. | Presenter | Reserve before; consume one per run. | Record which of `#25` through `#30` are unused; reserve one untouched issue for the session and one for the final rehearsal. | 5 min |
| GitHub MCP catalog/policy availability | Copilot Studio must be able to attach the selected GitHub MCP server; catalog presence must not be assumed. | Presenter; Power Platform admin if approval is required | Discover and approve before; attach live. | Starting from a disposable agent, locate the exact server, attach it, and complete authentication without improvisation. Record the exact tested click path privately. | 15-30 min plus approval lead time |
| Authenticated GitHub MCP connection | Gives the agent live read, search, label, comment, and assignment access without entering credentials on stage. | Presenter | Authenticate and rehearse before; reuse when attaching live. | In a disposable or backup agent, list and inspect issues, update labels while preserving unrelated labels, add an exact test comment, assign `dudelis`, and verify each result. Repeat read access after a fresh browser sign-in. | 20 min |
| VPN Troubleshooting Guide file | Supplies approved organizational knowledge independently of operational ticket data. | Presenter/content owner | Finalize and test before; upload live. | In the backup agent, retrieve the affected version, diagnostics, workaround, validation, and escalation criteria from the indexed guide. | 10 min after content is final |
| Triage Support Request skill text | Defines evidence gathering, confirmation, GitHub MCP execution, and resolution-plan workflow invocation. | Presenter/content owner | Finalize and test before; author live. | On a rehearsal target, the backup agent returns the complete review package, waits for confirmation, updates GitHub through MCP, assigns `dudelis`, verifies the result, and passes the exact package to Generate engineer resolution plan. | 20 min after content is final |
| Synthetic engineering knowledge pack | Gives the inline agent specialist procedures, known errors, release facts, escalation routes, and output rules without adding noise to the main agent. | Presenter/content owner | Convert the five canonical files to supported SharePoint-searchable formats, publish them in one registered folder, and attach that folder only to the inline agent. | Confirm SharePoint search finds a unique source ID, Endpoint Engineering Resolution Knowledge searches successfully, and the source is absent from the main agent. | 4-6 hours indexing allowance after content is final |
| Engineer Resolution Planner inline agent | Generates the eight-section engineer plan as matching `adaptiveCard` and readable `plan` outputs inside the workflow. | Presenter/content owner | Configure and test inside the workflow before; never expose as a main-agent child or tool. | With the prepared VPN triage package, it returns raw valid dual-output JSON, cites applicable procedure, known-error, release, and escalation IDs consistently in both outputs, introduces no unsupported case facts, and follows Resolution Plan Standard. | 30 min after sources are indexed |
| Teams team, engineering channel, and membership | Provides the private destination for the rendered Adaptive Card. | Presenter; Teams owner | Create and join before; inspect live. | `<SUPPORT_CHANNEL>` is visible to the presenter and workflow connection owner; post and remove one clearly marked rehearsal card. | 10 min |
| Teams workflow connection | Allows the workflow to post the parsed Adaptive Card after validation. | Presenter | Create/authenticate before; used only behind the prepared workflow. | A workflow test uses Post adaptive card in a chat or channel and the presenter sees a rendered card, not raw JSON. | 10 min |
| Generate engineer resolution plan workflow | Runs the isolated inline agent, parses and validates `adaptiveCard` and `plan`, posts the rendered card privately to Teams, and returns the readable plan with metadata. | Presenter | Build, publish, and test before; attach live. | Run the contract below against the prepared VPN package. Verify the returned plan, matching card, cited source IDs, and absence of GitHub actions. | 30-45 min |
| Completed backup agent | Provides a recovery point for any live authoring, indexing, MCP, or workflow delay. | Presenter | Build and test before; switch to only when needed live. | Complete every item in the backup-agent checklist below and run the same target-independent tests planned for the live agent. | 20-30 min after components exist |
| Local copy-paste assets | Keeps names, instructions, guide, skill, prompts, and expected behavior consistent. | Presenter/content owner | Finalize before; paste/upload live. | Open every asset locally, resolve every placeholder, and confirm presenter-facing text uses "VPN Troubleshooting Guide," never "runbook." | 10 min |
| Browser profile and sessions | Removes sign-in, wrong-tenant, notification, and navigation delays. | Presenter | Prepare before; use live. | In one dedicated profile, open Copilot Studio, GitHub issues/labels, workflow run history, and Teams channel tabs; confirm each is signed in to the intended account and tenant. | 10 min |
| Presentation workstation and display | Ensures the audience can read the browser and no private notifications appear. | Presenter/AV support | Prepare before. | Test projection, zoom, resolution, network, power, do-not-disturb, clipboard access, and switching among the prepared tabs. | 10 min |
| Stage-specific fallback evidence | Preserves the teaching point if an external service or authoring step fails. | Presenter | Capture after a successful rehearsal; show only if needed. | Open each evidence item listed in the fallback checklist and confirm it is legible, current, and contains no private values. | 15 min |

Expected hands-on preparation after all written assets exist: approximately 4 to 5 hours, excluding tenant approvals and manual dataset seeding time that exceeds the estimate.

## Label reference

Create these labels exactly. Triage Support Request accepts only these six values.

| Label | Use when |
| --- | --- |
| `category-connectivity` | VPN, network, DNS, Wi-Fi, or remote-access connectivity is the primary issue. |
| `category-collaboration` | Teams, meetings, messaging, shared content, or collaboration access is the primary issue. |
| `category-endpoint` | A managed device, operating system, peripheral, application installation, or endpoint configuration is the primary issue. |
| `priority-high` | Impact is widespread or business-critical, no viable workaround exists, or urgent escalation criteria are met. |
| `priority-medium` | A user or limited group cannot complete an important task, the issue is recurring, or only a partial/temporary workaround exists. |
| `priority-low` | Impact is limited, the task is non-critical, and a practical workaround exists. |

## Prepared workflow recipe

Build this workflow manually in the same environment as the agents. Keep the inline agent, five engineering sources, and Teams destination inside the workflow. GitHub access remains exclusively in the main agent's attached MCP connection.

### Tool identity

- **Name:** Generate engineer resolution plan
- **Description:** Invoke the workflow-only Engineer Resolution Planner with the verified case context, generate matching readable plan and Teams-compatible Adaptive Card outputs from isolated engineering knowledge, validate both, post the rendered card to Teams, and return the plan with execution metadata.
- **Live boundary:** The presenter attaches this already published and tested workflow. The presenter does not create connections or edit actions live.

### Configuration held by the workflow

- Teams destination: `<SUPPORT_TEAM>` / `<SUPPORT_CHANNEL>`.
- One authenticated Teams connection that can post to the destination channel.
- One inline agent named **Engineer Resolution Planner**, configured from [Engineer Resolution Planner inline agent](assets/engineer-resolution-planner-inline-agent.md).
- One SharePoint knowledge source named **Endpoint Engineering Resolution Knowledge**, scoped to a folder containing supported copies of [Endpoint Support Procedures](assets/engineering-endpoint-support-procedures.md), [Known Error Catalog](assets/engineering-known-error-catalog.md), [VPN Client Release Notes](assets/engineering-vpn-release-notes.md), [Engineering Escalation Matrix](assets/engineering-escalation-matrix.md), and [Resolution Plan Standard](assets/engineering-resolution-plan-standard.md).
- No GitHub connection or GitHub action.

Verify in the authoring surface that Endpoint Engineering Resolution Knowledge is attached only to Engineer Resolution Planner and is absent from the main Workplace Support Triage Agent.

### Inputs from the main agent

| Input | Type | Rule |
| --- | --- | --- |
| `issueNumber` | Integer | Required and greater than zero. |
| `issueUrl` | String | Required and non-blank; use the URL verified through GitHub MCP. |
| `confirmedTriagePackage` | String | Required and non-blank; pass the exact confirmed package without rewriting or adding facts. |

Conversational confirmation and all GitHub MCP updates happen in Triage Support Request before workflow invocation. The skill calls the workflow only after it verifies the approved labels, exact comment, and `dudelis` assignment.

### Deterministic action order

1. Validate all three inputs.
2. Invoke Engineer Resolution Planner once with the exact inputs.
3. Require raw JSON with exactly `adaptiveCard` and `plan`, using the supplied package and Endpoint Engineering Resolution Knowledge.
4. Parse the inline-agent output as JSON. Fail if parsing fails, if output contains a code fence or surrounding prose, or if either required output is missing.
5. Validate the card's `$schema`, `type`, `version`, `msteams.width`, body, issue action, allowed element types, 24,000-character limit, and all eight required sections in order.
6. Validate that `plan` is non-empty and matches the card's issue, sections, case facts, engineering guidance, escalation route, and source IDs. Fail without posting if either output is invalid or they conflict.
7. Use Microsoft Teams action **Post adaptive card in a chat or channel** with only the parsed `adaptiveCard` object. Do not post the result envelope or JSON as plain text.
8. Return `status`, `issueNumber`, `adaptiveCardGenerated`, `plan`, `sourcesUsed`, `teamsCardStatus`, `failedStage`, and sanitized `errorSummary`. Do not return the card or source excerpts to the main agent.

### Workflow verification

- [ ] The workflow is saved, enabled/published, and visible as an attachable agent tool.
- [ ] Engineer Resolution Planner exists only inside the workflow and has no direct chat entry point.
- [ ] SharePoint search finds a unique source ID from the folder, Endpoint Engineering Resolution Knowledge is searchable by the inline agent, and the source is absent from the main agent.
- [ ] Missing or invalid input fails before inline generation or Teams posting.
- [ ] The prepared VPN package produces valid matching `adaptiveCard` and `plan` outputs with all eight sections and citations to `ESP-VPN-201`, `KEC-VPN-201-2026-07`, `VPN-REL-8.4.3`, and an applicable escalation route; the serialized card remains under 24,000 characters.
- [ ] JSON parsing and validation complete before the Teams action.
- [ ] One rendered Adaptive Card appears in `<SUPPORT_CHANNEL>` with the correct issue number, Open GitHub issue action, and no visible raw JSON.
- [ ] The returned output includes the validated readable `plan`, `adaptiveCardGenerated`, source IDs, and `teamsCardStatus` without containing the card or source excerpts.
- [ ] The workflow has no GitHub connection, trigger, lookup, update, comment, label, or assignment action.
- [ ] A rejected confirmation or failed GitHub verification causes no workflow run.

## Completed backup-agent checklist

Use a clearly named backup agent that cannot be confused with the new live agent.

- [ ] The backup agent uses the approved name, description, and instructions.
- [ ] Its GitHub MCP connection is authenticated and can list, read, search, label, comment, and assign in the exact demo repository.
- [ ] The VPN Troubleshooting Guide is uploaded, fully indexed, and answers the planned knowledge test.
- [ ] The Triage Support Request skill returns every field in the fixed review package and implements the confirmed execution procedure.
- [ ] Generate engineer resolution plan is attached and uses the tested inline agent, Endpoint Engineering Resolution Knowledge, and Teams connection.
- [ ] The main agent knowledge list contains the VPN Troubleshooting Guide but not Endpoint Engineering Resolution Knowledge.
- [ ] The agent states the proposed issue changes and waits for explicit confirmation before GitHub mutation or workflow invocation.
- [ ] A negative-confirmation test produces no workflow run and no GitHub or Teams change.
- [ ] A positive-confirmation rehearsal updates GitHub through MCP, assigns `dudelis`, verifies the result, generates and validates matching plan and Adaptive Card outputs, renders the card in Teams, and returns the readable plan with metadata.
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
| Inline-agent knowledge or generation | Screenshot of the workflow-only agent, Endpoint Engineering Resolution Knowledge with its five documents, and a valid rendered rehearsal card. | Show the prepared workflow evidence and explain that specialist knowledge remains isolated from the main agent. | Conversational confirmation or external verification. |
| Workflow attachment | Screenshot of the backup agent's attached Generate engineer resolution plan tool and a successful prior run summary. | Continue in the backup agent with the attached workflow. | Conversational confirmation. |
| GitHub MCP execution or resolution-plan workflow outage | Successful MCP update evidence, workflow metadata, and matching GitHub/private Teams screenshots. | Do not manually claim success. Show the failed stage, then use captured evidence only to explain the intended path and distinguish GitHub, plan generation, and Teams outcomes. | External verification and close. |
| GitHub or Teams browser display | Current screenshots of the successfully updated rehearsal issue and private Teams engineer plan. | Show the available live system first, then the prepared screenshot for the unavailable destination. | Close with the assigned ticket and generated work-package outcome. |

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
- [ ] **No-go:** Generate engineer resolution plan is enabled/published, attachable, and healthy with its inline agent, all five indexed sources, and Teams connection.
- [ ] **No-go:** The five engineering sources are absent from the main agent and present only on Engineer Resolution Planner.
- [ ] **No-go:** `dudelis` remains assignable through GitHub MCP and `<SUPPORT_CHANNEL>` remains visible and writable.
- [ ] **No-go:** One complete timed rehearsal has succeeded against the exact demo repository and Teams channel, from live agent creation through visible labels, comment, assignment, returned engineer plan, cited source IDs, and card-delivery status, using a rehearsal issue rather than the presentation target.
- [ ] **No-go:** The completed backup agent passes MCP, knowledge, skill, confirmation, workflow, GitHub, and Teams checks.
- [ ] **No-go:** All stage-specific fallback evidence opens and contains no secrets or private identifiers.
- [ ] Approved instructions, VPN Troubleshooting Guide, skill, inline-agent instructions, five engineering sources, prompts, and expected results are open locally.
- [ ] GitHub issue, label, workflow run-history, and Teams channel tabs are ordered for the live sequence.
- [ ] Browser zoom, projection, network, power, clipboard, and do-not-disturb settings are verified.
- [ ] A negative confirmation test has produced no external changes.
- [ ] The presenter can state: "GitHub Issues is a lightweight stand-in for enterprise ITSM in this demonstration."
- [ ] The fallback decision is clear: switch paths after 30 seconds rather than debug live.

**Go** only when every No-go item passes. Otherwise begin with the completed backup agent, use the prepared evidence for any unavailable integration, and disclose the substitution to the audience.