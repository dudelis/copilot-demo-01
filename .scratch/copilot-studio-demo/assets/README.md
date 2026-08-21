# Workplace Support Triage Agent assets

These files are the canonical text assets for manually building and testing the demonstration agent. Opening or editing them in VS Code does not create or change an agent, connection, workflow, repository, issue, or Teams destination.

## Asset index

| Live stage | Canonical asset | Use |
| --- | --- | --- |
| Create the agent | [Agent identity and instructions](agent-identity-and-instructions.md) | Paste the name, description, and initial instructions. |
| Attach ticket access | [GitHub MCP tool](github-mcp-tool.md) | Paste the display name and orchestrator-facing description when the product surface permits them. |
| Add organizational knowledge | [VPN Troubleshooting Guide](vpn-troubleshooting-guide.md) | Upload as the agent knowledge source. |
| Add the repeatable procedure | [Triage Support Request skill](triage-support-request-skill.md) | Paste the skill name, description, and instructions. |
| Configure the human-control point | [Conversational confirmation policy](conversational-confirmation-policy.md) | Keep confirmed GitHub execution and workflow invocation consistent with the skill. |
| Configure the flow-only agent | [Engineer Resolution Planner inline agent](engineer-resolution-planner-inline-agent.md) | Create this agent only inside the prepared workflow. |
| Ground the flow-only agent | [Endpoint Support Procedures](engineering-endpoint-support-procedures.md), [Known Error Catalog](engineering-known-error-catalog.md), [VPN Client Release Notes](engineering-vpn-release-notes.md), [Engineering Escalation Matrix](engineering-escalation-matrix.md), and [Resolution Plan Standard](engineering-resolution-plan-standard.md) | Publish supported copies of all five documents in one SharePoint folder and attach that folder as `Endpoint Engineering Resolution Knowledge` only to the inline agent. |
| Attach resolution-plan generation | [Workflow tool](workflow-tool.md) | Use the name, description, and contract for Generate engineer resolution plan. |
| Test each capability transition | [Staged test prompts](staged-test-prompts.md) | Paste the prompts in order, substituting only documented placeholders. |
| Judge the staged tests | [Expected behavior](expected-behavior.md) | Verify observable behavior and external effects without requiring exact generated prose. |

## Documented placeholders

Substitute these values from the presenter's private preparation notes. Keep all credentials and connection-specific identifiers out of these files.

| Placeholder | Substitute with |
| --- | --- |
| `<DEMO_REPOSITORY_OWNER>` | GitHub user or organization that owns the seeded demo repository. |
| `<DEMO_REPOSITORY_NAME>` | Seeded GitHub repository used as the ITSM substitute. |
| `<SUPPORT_TEAM>` | Microsoft Teams team containing the prepared destination. |
| `<SUPPORT_CHANNEL>` | Prepared private Teams engineering channel. |
| `<TARGET_ISSUE_NUMBER>` | One untouched issue number from `25` through `30`; enter digits without `#`. |

Do not replace placeholders with passwords, tokens, tenant IDs, environment IDs, connection IDs, or connector secrets. The assignee is fixed as `dudelis`. Repository details belong in the GitHub MCP usage context, Teams destination values belong in the prepared workflow configuration, and both appear in the audience-visible confirmation preview; authentication remains in the cloud connections.

## Vocabulary contract

Only these category labels are valid:

- `category-connectivity`
- `category-collaboration`
- `category-endpoint`

Only these priority labels are valid:

- `priority-high`
- `priority-medium`
- `priority-low`

The main agent's uploaded knowledge source is always called **VPN Troubleshooting Guide**. The SharePoint source **Endpoint Engineering Resolution Knowledge**, containing the five engineering documents, belongs only to Engineer Resolution Planner inside Generate engineer resolution plan; never add it to the main agent.