# Engineer resolution plan workflow tool

## Tool name

Generate engineer resolution plan

## Description

Generate an engineer resolution plan and a Teams-compatible Adaptive Card by invoking the workflow's inline **Engineer Resolution Planner** agent. Validate the returned JSON, post the parsed card to the prepared Microsoft Teams engineering channel, and return the readable plan to the calling agent. Triage Support Request invokes this workflow only after the user confirms the complete proposal and GitHub MCP verifies the approved issue update. The inline agent and its engineering knowledge sources exist only inside this workflow; the workflow does not read or change GitHub.

## Configuration held by the prepared workflow

- Teams destination: `<SUPPORT_TEAM>` / `<SUPPORT_CHANNEL>`
- Authenticated Teams connection
- Inline agent: **Engineer Resolution Planner**
- Inline-agent knowledge sources:
	- **Endpoint Support Procedures**
	- **Known Error Catalog**
	- **VPN Client Release Notes**
	- **Engineering Escalation Matrix**
	- **Resolution Plan Standard**

These components are prepared, grounded, authenticated, published, and tested before the session. The five engineering sources are attached only to the inline agent and are never added to the main Workplace Support Triage Agent.

## Input contract

| Input | Type | Constraint |
| --- | --- | --- |
| `issueNumber` | Integer | Required and greater than zero. |
| `issueUrl` | String | Required and non-blank; URL of the issue verified through GitHub MCP. |
| `confirmedTriagePackage` | String | Required and non-blank; exact confirmed triage package containing observed facts, diagnosis, confidence, labels, action, and approved comment. |

The workflow must reject invalid input before any external mutation.

## Deterministic execution contract

1. Validate all inputs before invoking the inline agent.
2. Fail before invoking the inline agent when `issueNumber` is missing or zero, `issueUrl` is blank, or `confirmedTriagePackage` is blank. Do not substitute `Unknown` for a missing workflow input.
3. Invoke **Engineer Resolution Planner** once by mapping the workflow inputs into its message exactly as shown below. Agent instructions do not bind workflow variables automatically.

```text
Generate the engineer resolution plan for this confirmed case.

issueNumber:
<map the workflow issueNumber input here>

issueUrl:
<map the workflow issueUrl input here>

confirmedTriagePackage:
---BEGIN CONFIRMED TRIAGE PACKAGE---
<map the workflow confirmedTriagePackage input here>
---END CONFIRMED TRIAGE PACKAGE---
```

After dynamic content is mapped, inspect one test run's inline-agent action inputs. The resolved message must contain the numeric issue number, complete GitHub URL, and non-empty triage package rather than the placeholder labels above.
4. Require the inline agent to use only the supplied case context and the single SharePoint source **Endpoint Engineering Resolution Knowledge**, which contains the five engineering documents. It must not retrieve GitHub data, change the confirmed triage decision, or invent case facts.
5. If the inline agent returns `INPUT_ERROR`, `KNOWLEDGE_ERROR`, or `KNOWLEDGE_NOT_FOUND`, fail at that stage without parsing or posting.
6. Parse the inline agent output as JSON. Fail without posting when parsing fails, output contains a Markdown code fence or surrounding prose, or the root does not contain exactly `adaptiveCard` and `plan`.
7. Validate that `adaptiveCard` has `$schema: http://adaptivecards.io/schemas/adaptive-card.json`, `type: AdaptiveCard`, `version: 1.4`, `msteams.width: Full`, a non-empty `body`, and one `Action.OpenUrl` whose URL exactly equals `issueUrl`.
8. Validate that `adaptiveCard` contains Case reference, Technical assessment, Diagnostic checklist, Remediation steps, Rollback and safety, Validation criteria, Escalation route, and Sources used in that order; contains no unsupported case facts; uses only `TextBlock`, `FactSet`, `Container`, and `Action.OpenUrl`; and is under 24,000 serialized characters.
9. Validate that `plan` is a non-empty string, begins with the correct issue-number title, contains the same eight sections in the same order, and uses the same case facts, engineering guidance, escalation route, and source IDs as `adaptiveCard`. Fail without posting or returning a partial plan when the two representations conflict.
10. Use Microsoft Teams action **Post adaptive card in a chat or channel** to post only the parsed `adaptiveCard` object once to `<SUPPORT_CHANNEL>`. Do not post the result envelope or JSON as plain text.
11. Return `plan` and execution metadata to the main agent. Do not return `adaptiveCard`, source excerpts, credentials, tokens, hidden reasoning, connection identifiers, or the Teams destination.

## Output contract

| Output | Type | Meaning |
| --- | --- | --- |
| `status` | String | `succeeded` or `failed`. |
| `issueNumber` | Integer | Support issue for which the plan was generated. |
| `adaptiveCardGenerated` | Boolean | Whether the inline agent returned a valid Adaptive Card JSON object. |
| `plan` | String | Complete readable engineer resolution plan returned by the inline agent. Empty when `status` is `failed`. |
| `sourcesUsed` | Array of strings | Engineering source IDs cited by the inline agent. |
| `teamsCardStatus` | String | `posted`, `not-posted`, or `failed`. |
| `failedStage` | String | Failed action name when `status` is `failed`; otherwise empty. |
| `errorSummary` | String | Sanitized failure summary when `status` is `failed`; otherwise empty. |

The workflow output returned to the main agent must include the validated `plan` but must not include the generated Adaptive Card, source excerpts, credentials, tokens, hidden reasoning, connection identifiers, or the Teams destination.