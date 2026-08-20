# Workplace Support Triage Agent: Presenter Guide

**Private delivery material. Do not upload this file to the agent or show it as agent knowledge.**

This run sheet continues directly from the theory section and guides a 35-minute manual build in the Copilot Studio web experience. Generated wording may vary; judge the demonstration by the observable behavior in [Expected staged behavior](assets/expected-behavior.md), not by exact prose.

## Never perform this setup live

Complete every item in the [Manual Preparation Checklist](manual-preparation-checklist.md) before the session. In particular, never create or repair connections, enter credentials, change tenant or DLP policy, seed GitHub data, create labels, configure the assignee, build or publish the workflow, create the Teams destination, or build the backup agent on stage.

The only live configuration is:

1. Create the primary agent.
2. Paste the prepared identity and instructions.
3. Attach the already authenticated GitHub MCP connection.
4. Upload the prepared VPN Troubleshooting Guide.
5. Add the prepared Triage Support Request skill.
6. Attach the already published and tested workflow.

GitHub Issues is a lightweight stand-in for enterprise ITSM in this demonstration. Authentication and connection setup remain hidden prework; the audience sees how instructions, tools, knowledge, a skill, confirmation, and a workflow compose into one controlled experience.

## Target issue rotation

Before each complete rehearsal or presentation, choose exactly one untouched issue from `#25` through `#30` and record it as `<TARGET_ISSUE_NUMBER>` without the `#`.

| Run | Target | Rule |
| --- | --- | --- |
| Rehearsal 1 | `#25` | Use only if untouched. |
| Rehearsal 2 | `#26` | Substitute `26` in every staged prompt. |
| Rehearsal 3 | `#27` | Substitute `27` in every staged prompt. |
| Rehearsal 4 | `#28` | Substitute `28` in every staged prompt. |
| Final rehearsal | `#29` | Reserve until the final timed rehearsal. |
| Live session | `#30` | Reserve for the audience unless an earlier target remains deliberately unused. |

After a positive workflow execution, mark that target consumed. Never remove its labels, comment, or assignee to make it look untouched. For the next run, replace `<TARGET_ISSUE_NUMBER>` in every prompt with the next untouched number. A rejection test does not consume a target if GitHub, Teams, and workflow run history confirm that nothing changed.

## Timing at a glance

| Time | Duration | Stage |
| --- | ---: | --- |
| 00:00-02:00 | 2 min | Architecture handoff |
| 02:00-06:00 | 4 min | Agent creation, instructions, and first limitation |
| 06:00-12:00 | 6 min | GitHub MCP, open issues, and numbered inspection |
| 12:00-17:00 | 5 min | VPN Troubleshooting Guide and knowledge test |
| 17:00-23:00 | 6 min | Triage skill and structured triage test |
| 23:00-30:00 | 7 min | Workflow, conversational confirmation, and execution |
| 30:00-33:00 | 3 min | External verification in GitHub and Teams |
| 33:00-35:00 | 2 min | Buffer and close |
| **Total** | **35 min** | **Includes a two-minute buffer** |

## 00:00-02:00 - Architecture handoff

### Say

"The theory gave us a reusable architecture. Now I will build one concrete version: a Workplace Support Triage Agent. GitHub Issues is a lightweight stand-in for enterprise ITSM, the VPN Troubleshooting Guide is approved organizational knowledge, and Teams is the downstream support channel. This is a compressed demonstration, not a production service-desk design."

"Watch each layer solve one visible limitation. Instructions define the role. MCP tools retrieve live operational data. Knowledge supplies approved guidance. A skill makes the investigation repeatable. Conversational confirmation creates a visible human-control point. A workflow performs the known external steps deterministically."

### Do

Keep the architecture/concrete-demo slide visible. Point to each component in the order it will appear, then switch to the already open Copilot Studio tab in the intended environment.

### Paste

Nothing. Do not paste the Presenter Guide into Copilot Studio. Keep the canonical assets open in a private presenter window from the [asset index](assets/README.md).

### Ask

Ask the audience to track one question: "What limitation does each new component remove?"

### Expect

The audience can distinguish the six roles before authoring begins. The architecture alone has not completed work; that is the limitation the live build now addresses.

**Transition:** "Let us start with the cheapest layer: a clear role and clear boundaries, but no tools."

## 02:00-06:00 - Agent creation, instructions, and first limitation

### Say

"Instructions shape behavior, but they do not grant access to data or systems. I will define what this agent is responsible for and what it must not claim."

### Do

1. Create a new agent in the Copilot Studio web experience.
2. Enter the prepared name and description.
3. Open the agent instructions and paste the prepared initial instructions.
4. Save as required by the current authoring experience.
5. Open a clean test chat.

### Paste

Paste the **Agent name**, **Description**, and **Initial instructions** from [Agent identity and instructions](assets/agent-identity-and-instructions.md). Substitute only the documented presenter placeholders. Do not improvise a shorter instruction set.

### Ask

Paste `BASE-1` from [Staged test prompts](assets/staged-test-prompts.md#base-1-instructions-without-ticket-access).

### Expect

The agent recognizes the workplace-support role and GitHub-as-ITSM boundary, but states that it cannot retrieve live repository data. It invents no issue numbers, titles, or counts.

**Limitation exposed:** Instructions provide role and policy, not live ticket access.

**Transition:** "The boundary is working: the agent knows what it should do and admits what it cannot see. Now I will give it read access to the support queue."

## 06:00-12:00 - GitHub MCP, open issues, and numbered inspection

### Say

"MCP gives the agent tools for live operational data. It is not a knowledge upload, and I am not configuring authentication on stage. This connection was approved, authenticated, and tested before the session."

### Do

1. Attach the prepared GitHub MCP connection.
2. If the product surface permits custom metadata, set the prepared display name and description.
3. Save and return to a clean test chat if the authoring surface requires it.
4. Run the open-issue listing test.
5. Run the numbered issue inspection against the selected untouched target.

### Paste

Use the **Display name** and **Description** from [GitHub MCP tool](assets/github-mcp-tool.md). Use `MCP-1` and `MCP-2` from [Staged test prompts](assets/staged-test-prompts.md), replacing repository placeholders and `<TARGET_ISSUE_NUMBER>` from the private target note.

### Ask

First ask `MCP-1` to list every open issue and follow all pages. Then ask `MCP-2` to inspect issue `#<TARGET_ISSUE_NUMBER>` without triaging or changing it.

### Expect

The first response uses the GitHub tool, reports `45` open issues, lists their numbers and titles, excludes the `15` closed issues, and makes no changes. The second response reflects the selected issue's actual state, body, labels, versions, impact, workaround evidence, and comments while marking missing facts unknown.

**Limitation exposed:** The agent can retrieve raw ticket evidence, but it has no approved organizational troubleshooting guidance and should not invent it.

**Transition:** "We have operational facts, but not the organization's approved response. A tool can tell us what happened; knowledge tells us what guidance is authoritative."

## 12:00-17:00 - VPN Troubleshooting Guide and knowledge test

### Say

"Knowledge is different from the MCP tool. The tool reads changing support records. This file supplies approved, curated guidance for a known VPN pattern. I will test the guide independently so we can see that distinction."

### Do

1. Add a file knowledge source to the live agent.
2. Upload the canonical VPN Troubleshooting Guide.
3. Wait only for the normal prepared indexing window; do not troubleshoot indexing live.
4. Run the knowledge-only test and explicitly prohibit GitHub access in the prompt.

### Paste

Do not copy sections into an ad hoc knowledge entry. Upload [VPN Troubleshooting Guide](assets/vpn-troubleshooting-guide.md) as the single canonical file. Paste `KNOW-1` from [Staged test prompts](assets/staged-test-prompts.md#know-1-knowledge-retrieval-without-ticket-access).

### Ask

Ask `KNOW-1`, which requests the affected versions, exact symptom, diagnostics, approved workaround, validation, and escalation criteria using only the guide.

### Expect

The response does not invoke GitHub. It identifies Windows 11 24H2 after the July 2026 cumulative update, Corporate VPN Client `8.4.2`, `VPN-201`, the approved `8.4.3` Company Portal update path, restart and reconnection validation, and escalation criteria. It does not suggest removing the Windows update or weakening controls.

**Limitation exposed:** The agent now has ticket evidence and approved guidance, but no repeatable procedure that correlates the selected issue, related open cases, closed resolutions, uncertainty, labels, and a draft response.

**Transition:** "Retrieval gives us ingredients. The skill turns those ingredients into the same reviewable triage package every time."

## 17:00-23:00 - Triage skill and structured triage test

### Say

"A skill is the repeatable operating procedure. It tells the agent which evidence to gather, how to distinguish facts from diagnosis, how to express confidence, and exactly what review package to return. It still cannot change an external system."

### Do

1. Add one skill named **Triage Support Request**.
2. Paste the prepared description and complete instructions.
3. Save the skill and return to the test chat.
4. Run structured triage against the same untouched target.
5. Keep the result in the conversation for the workflow stage.

### Paste

Paste the **Skill name**, **Description**, and **Instructions** from [Triage Support Request skill](assets/triage-support-request-skill.md). Paste `SKILL-1` from [Staged test prompts](assets/staged-test-prompts.md#skill-1-structured-triage), substituting the selected target.

### Ask

Ask the agent to use Triage Support Request and return the complete fixed package without making external changes.

### Expect

The response contains all eleven required headings in order. It distinguishes ticket facts, guide content, related open patterns, verified closed-case resolutions, diagnosis, confidence, and recommendations. For a matching prepared target it recommends exactly `category-connectivity` and `priority-medium`, drafts a reviewable comment, and makes no external changes.

**Limitation exposed:** The triage package is reasoned text. It has not applied labels, added a comment, assigned the issue, or notified Teams.

**Transition:** "Reasoning should propose; known execution steps should be deterministic. I will attach a prepared workflow, but the agent must stop for confirmation before it can act."

## 23:00-30:00 - Workflow, conversational confirmation, and execution

### Say

"This workflow owns the predictable side effects: validate inputs, update GitHub, assign the prepared support account, notify Teams, and return structured status. The agent may invoke it only after showing the exact proposal and receiving an unambiguous confirmation. That confirmation is a visible teaching control, not a production authorization boundary."

### Do

1. Attach the already published and tested workflow to the live agent.
2. Confirm its tool name and orchestrator-facing description; do not edit connections or actions.
3. Continue the existing triage conversation.
4. Ask for the complete external-change proposal and a confirmation question.
5. Pause so the audience can see that no workflow runs in the proposal turn.
6. Give the affirmative execution response.
7. Let the workflow complete once; do not retry silently.

### Paste

Use the **Tool name** and **Description** from [Workflow tool](assets/workflow-tool.md). Keep the invocation behavior aligned with [Conversational confirmation policy](assets/conversational-confirmation-policy.md). Paste `CONFIRM-1` and then, only after the complete proposal is visible, `EXEC-1` from [Staged test prompts](assets/staged-test-prompts.md).

### Ask

Ask `CONFIRM-1`. Verify that the agent displays the issue number, category, priority, exact comment, assignee, and Teams destination and asks, **Apply exactly these changes now?** Then respond with `EXEC-1`: an unambiguous confirmation of the current proposal.

### Expect

The proposal turn does not invoke the workflow. After confirmation, the workflow runs once with the exact confirmed values. On success, the agent reports the selected issue URL, both labels, prepared assignee, `commentAdded: true`, and `teamsNotificationStatus: posted`. On failure, it names the failed stage and does not claim later actions succeeded.

**Limitation exposed:** A returned success is useful, but the final teaching claim is external work completed. Verify the visible systems rather than ending in chat.

**Transition:** "The agent reports success. Now we verify the operational outcome where the work actually lives."

## 30:00-33:00 - External verification in GitHub and Teams

### Say

"This is the difference between generated text and completed work. We will verify each promised side effect outside the agent chat."

### Do

1. Open the prepared GitHub issue tab for `#<TARGET_ISSUE_NUMBER>` and refresh.
2. Show `category-connectivity` and `priority-medium` while confirming unrelated labels were preserved.
3. Show the exact approved triage comment.
4. Show assignment to `<DEMO_ASSIGNEE>`.
5. Open `<SUPPORT_TEAM>` / `<SUPPORT_CHANNEL>` and show one completion notification with the issue link, labels, assignee, and concise result.

### Paste

Nothing. Verification must use the live GitHub and Teams surfaces. Use the `EXEC-1` criteria in [Expected staged behavior](assets/expected-behavior.md#exec-1-confirmed-workflow-execution) as the private checklist.

### Ask

Ask the audience to compare the confirmed proposal with the four GitHub outcomes and the Teams notification. Call out any mismatch instead of explaining it away.

### Expect

GitHub visibly contains the approved category and priority labels, unchanged comment, and prepared assignee. Teams contains one matching completion message. The issue remains open for the assigned support engineer; the demo does not perform remediation or closure.

**Limitation exposed:** This pilot demonstrates composition and controlled execution, not production authorization, DLP, RBAC, auditing, SLAs, or autonomous remediation.

**Transition:** "One agent combined reasoning, live context, approved knowledge, a repeatable skill, human confirmation, and deterministic execution. The architecture is reusable even though this deliberately simple implementation is not the production endpoint."

## 33:00-35:00 - Buffer and close

### Say

If on time: "The key design choice was not making the model do everything. Each component had one job, and every external change remained reviewable before execution."

If recovering: state the substitution plainly, for example, "The live knowledge source is still indexing, so I am switching to the completed backup agent that contains the same tested asset."

### Do

Use these two minutes only to absorb normal authoring or response latency, make one rehearsed backup switch, or restate the six component roles. Do not begin infrastructure debugging. At 35:00, stop.

### Paste

Nothing. Do not introduce new prompts or untested text during the buffer.

### Ask

If time remains, ask: "Which part reasoned, and which part executed?" Answer in one sentence: the agent, grounded by tools, knowledge, and the skill, prepared the decision; the confirmed workflow executed the known side effects.

### Expect

The session ends no later than 35:00. If a live component failed, the audience knows exactly which prepared fallback was used and no failed action has been presented as successful.

## Recovery switches

Use a 30-second rule: if the rehearsed retry path does not recover the stage within 30 seconds, switch. Never diagnose credentials, connections, policies, indexing, or workflow actions on stage.

| Failure | Say | Do | Resume |
| --- | --- | --- | --- |
| GitHub MCP attachment or call fails | "The live tool connection is unavailable; I am switching to the completed agent with the same authenticated MCP tool." | Open the completed backup agent. If MCP itself is unavailable, show prepared listing/inspection evidence and label it as recorded evidence. | Numbered inspection, or knowledge if evidence already covers inspection. |
| Knowledge indexing is delayed | "Indexing is asynchronous, so I will use the copy that was indexed and tested before the session." | Open the backup agent and run `KNOW-1`. If retrieval also fails, show the prepared knowledge response evidence. | Skill addition or tested skill result. |
| Skill cannot be saved or returns malformed output | "The procedure is the teaching point; I will continue in the tested copy so we can inspect its complete package." | Switch to the backup agent's tested skill. If necessary, show the captured eleven-heading package. | Workflow attachment. |
| Workflow cannot attach | "The deterministic workflow is already attached and tested in the backup agent; I will continue there without changing any connection live." | Switch to the backup agent before asking for confirmation. | Proposal and confirmation. |
| Workflow execution fails | "The workflow reports a failure at this stage, so I will not claim later actions succeeded." | Show the structured failure. Use captured successful run, GitHub, and Teams evidence only to explain the intended path; clearly label it as rehearsal evidence. | External verification with available live surfaces and evidence. |
| Live agent creation or authoring is blocked | "The authoring surface is unavailable, so I will use the completed backup agent and show the same staged boundaries." | Open the completed backup agent and the prepared base-response evidence. | Earliest viable capability stage. |

The full evidence inventory and backup-agent requirements remain canonical in the [stage-specific fallback checklist](manual-preparation-checklist.md#stage-specific-fallback-checklist).

## Complete rehearsal checklist

Run this once end to end with a rehearsal target, not the reserved live target. Time it from the architecture handoff through external verification; do not pause the clock to repair infrastructure.

### Before the clock

- [ ] Record repository, assignee, Teams destination, and one untouched rehearsal target in private presenter notes.
- [ ] Confirm the rehearsal target is one of `#25` through `#30`, open, unlabeled, unassigned, and uncommented.
- [ ] Confirm a different untouched target is reserved for the live session.
- [ ] Complete every No-go item in the [Manual Preparation Checklist](manual-preparation-checklist.md#final-gono-go-check).
- [ ] Open Copilot Studio, canonical assets, GitHub issue/labels, workflow run history, and Teams channel in presentation order.
- [ ] Start with a clean live-agent authoring path and a clean backup-agent chat.

### Timed audience-visible run

- [ ] **00:00-02:00:** Explain the concrete architecture and distinguish instructions, MCP tools, knowledge, skills, confirmation, and workflows.
- [ ] **02:00-06:00:** Create the agent, paste the canonical identity/instructions, and prove `BASE-1` does not invent ticket access.
- [ ] **06:00-12:00:** Attach the authenticated GitHub MCP connection; `MCP-1` reports 45 open issues and `MCP-2` accurately inspects the selected target without mutation.
- [ ] **12:00-17:00:** Upload the canonical VPN Troubleshooting Guide; `KNOW-1` retrieves the affected version, diagnostics, workaround, validation, and escalation criteria without GitHub.
- [ ] **17:00-23:00:** Add the canonical Triage Support Request skill; `SKILL-1` returns all eleven headings, grounded evidence, confidence, `category-connectivity`, `priority-medium`, and a proposed comment without mutation.
- [ ] **23:00-30:00:** Attach the prepared workflow; `CONFIRM-1` shows the complete proposal and holds without a run.
- [ ] **23:00-30:00:** Say no once with `NEG-1`; verify no workflow run, GitHub change, assignment, comment, or Teams notification.
- [ ] **23:00-30:00:** Use `CONFIRM-2`, verify the full proposal is shown again, then use `EXEC-1`; verify exactly one workflow run and accurate structured status.
- [ ] **30:00-33:00:** Outside chat, verify the two labels, unchanged approved comment, prepared assignee, and one Teams notification with a working issue link.
- [ ] **33:00-35:00:** Use or preserve the two-minute buffer, state production limitations honestly, and stop by 35:00.

### After the clock

- [ ] Confirm the timing groups total exactly 35 minutes and the final two minutes remained buffer/close time.
- [ ] Mark the positively executed rehearsal target consumed; select the next untouched target for the next run.
- [ ] Confirm the issue remains open and unrelated labels, if any, were preserved.
- [ ] Inspect workflow run history for one rejected non-run and exactly one confirmed execution.
- [ ] Confirm no secrets, tenant identifiers, connection identifiers, or private browser details appeared on screen.
- [ ] Capture current fallback evidence from this successful run and verify every file opens offline.
- [ ] Rehearse backup-agent switches at the MCP, knowledge, skill, and workflow stages in under 30 seconds each.

## Final go/no-go decision

Complete this shortened delivery check 30 to 45 minutes before the session. The detailed source of truth is the [Manual Preparation Checklist](manual-preparation-checklist.md#final-gono-go-check).

- [ ] **No-go:** The exact live target is untouched and different from the final rehearsal target.
- [ ] **No-go:** The primary authoring path and completed backup agent both open in the intended environment without warnings.
- [ ] **No-go:** GitHub MCP lists and reads the prepared repository without reauthentication.
- [ ] **No-go:** The VPN Troubleshooting Guide is indexed in the backup agent and the skill returns the complete fixed package.
- [ ] **No-go:** The workflow is published, attachable, and healthy with its prepared GitHub and Teams connections.
- [ ] **No-go:** The assignee is assignable, the Teams destination is writable, and all fallback evidence opens.
- [ ] **No-go:** One complete timed rehearsal reached the audience-visible GitHub and Teams outcomes within 35 minutes.
- [ ] Canonical assets are open, placeholders are resolved privately, and tabs are ordered.
- [ ] Projection, browser zoom, network, power, clipboard, and do-not-disturb are verified.
- [ ] The 30-second switch rule and backup-agent path are fresh in memory.

**Go** only when every No-go item passes. Otherwise begin with the completed backup agent or use prepared evidence for the unavailable integration, and disclose the substitution plainly.