# Workflow tool

## Tool name

Apply approved support triage

## Description

Use this workflow only after the user explicitly confirms the complete current triage proposal. It updates the selected issue in `<DEMO_REPOSITORY_OWNER>/<DEMO_REPOSITORY_NAME>` with the approved category label, priority label, and exact triage comment; assigns it to the prepared support account; posts a completion message to the prepared Teams support channel; and returns a structured execution result. Do not use it for investigation, drafting, or an unconfirmed or changed proposal.

## Configuration held by the prepared workflow

- Repository: `<DEMO_REPOSITORY_OWNER>/<DEMO_REPOSITORY_NAME>`
- Assignee: `<DEMO_ASSIGNEE>`
- Teams destination: `<SUPPORT_TEAM>` / `<SUPPORT_CHANNEL>`
- Authenticated GitHub and Teams connections

These values are prepared, authenticated, published, and tested before the session. They are not selected by the model and are not configured live.

## Input contract

| Input | Type | Constraint |
| --- | --- | --- |
| `issueNumber` | Integer | Required and greater than zero. |
| `categoryLabel` | String | Required; exactly `category-connectivity`, `category-collaboration`, or `category-endpoint`. |
| `priorityLabel` | String | Required; exactly `priority-high`, `priority-medium`, or `priority-low`. |
| `triageComment` | String | Required and non-blank; pass the exact user-approved comment without rewriting it. |

The workflow must reject invalid input before any external mutation.

## Deterministic execution contract

1. Validate all inputs against the input contract.
2. Retrieve the issue from the configured repository and fail without mutation if it does not exist.
3. Preserve unrelated labels and apply the selected category and priority labels.
4. Add `triageComment` unchanged.
5. Assign the issue to `<DEMO_ASSIGNEE>`.
6. Post one message to `<SUPPORT_CHANNEL>` with the issue number and link, applied labels, assignee, and concise completion summary.
7. Return the structured output. If an action fails, identify its stage and do not claim that later actions succeeded.

## Output contract

| Output | Type | Meaning |
| --- | --- | --- |
| `status` | String | `succeeded` or `failed`. |
| `issueNumber` | Integer | Selected support issue number. |
| `issueUrl` | String | URL returned for the selected issue. |
| `labelsApplied` | Array of strings | Category and priority labels actually applied. |
| `assignedTo` | String | Account actually assigned, or empty when assignment did not complete. |
| `commentAdded` | Boolean | Whether the approved comment was added. |
| `teamsNotificationStatus` | String | `posted`, `not-posted`, or `failed`. |
| `failedStage` | String | Failed action name when `status` is `failed`; otherwise empty. |
| `errorSummary` | String | Sanitized failure summary when `status` is `failed`; otherwise empty. |

The workflow output must contain no credentials, tokens, hidden reasoning, or connection identifiers.