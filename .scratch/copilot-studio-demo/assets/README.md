# Workplace Support Triage Agent assets

These files are the canonical text assets for manually building and testing the demonstration agent. They do not create an agent, connection, workflow, repository, issue, or Teams destination.

## Asset index

| Live stage | Canonical asset | Use |
| --- | --- | --- |
| Create the agent | [Agent identity and instructions](agent-identity-and-instructions.md) | Paste the name, description, and initial instructions. |
| Attach ticket access | [GitHub MCP tool](github-mcp-tool.md) | Paste the display name and orchestrator-facing description when the product surface permits them. |
| Add organizational knowledge | [VPN Troubleshooting Guide](vpn-troubleshooting-guide.md) | Upload as the agent knowledge source. |
| Add the repeatable procedure | [Triage Support Request skill](triage-support-request-skill.md) | Paste the skill name, description, and instructions. |
| Configure the human-control point | [Conversational confirmation policy](conversational-confirmation-policy.md) | Keep the workflow invocation policy consistent with the agent instructions. |
| Attach deterministic execution | [Workflow tool](workflow-tool.md) | Use the name, description, and contract for the prepared workflow. |
| Test each capability transition | [Staged test prompts](staged-test-prompts.md) | Paste the prompts in order, substituting only documented placeholders. |
| Judge the staged tests | [Expected behavior](expected-behavior.md) | Verify observable behavior and external effects without requiring exact generated prose. |

## Documented placeholders

Substitute these values from the presenter's private preparation notes. Keep all credentials and connection-specific identifiers out of these files.

| Placeholder | Substitute with |
| --- | --- |
| `<DEMO_REPOSITORY_OWNER>` | GitHub user or organization that owns the seeded demo repository. |
| `<DEMO_REPOSITORY_NAME>` | Seeded GitHub repository used as the ITSM substitute. |
| `<DEMO_ASSIGNEE>` | Prepared GitHub account that receives the triaged issue. |
| `<SUPPORT_TEAM>` | Microsoft Teams team containing the prepared destination. |
| `<SUPPORT_CHANNEL>` | Prepared Teams support channel. |
| `<TARGET_ISSUE_NUMBER>` | One untouched issue number from `25` through `30`; enter digits without `#`. |

Do not replace placeholders with passwords, tokens, tenant IDs, environment IDs, connection IDs, or connector secrets. Repository, assignee, and Teams destination values belong in the prepared workflow configuration as well as the audience-visible confirmation preview; authentication remains in the cloud connections.

## Vocabulary contract

Only these category labels are valid:

- `category-connectivity`
- `category-collaboration`
- `category-endpoint`

Only these priority labels are valid:

- `priority-high`
- `priority-medium`
- `priority-low`

The uploaded knowledge source is always called **VPN Troubleshooting Guide**.