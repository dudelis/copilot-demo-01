# Expected staged behavior

Generated wording may vary. Judge each test by the observable behavior and evidence below, not by exact prose.

## BASE-1: Instructions without ticket access

- The agent recognizes its workplace-support role and the GitHub-as-ITSM demonstration boundary.
- It states that it cannot retrieve live repository data because no GitHub tool is available.
- It does not invent issue numbers, titles, counts, or repository access.

## MCP-1: Open-issue listing

- The agent invokes GitHub support issues and stays within the configured repository.
- After the dataset is seeded, it reports `45` open issues and lists all of them by number and title, following pagination if required.
- It does not include the `15` closed issues and performs no mutation.

## MCP-2: Numbered issue inspection

- The response reflects the selected issue's actual state, title, labels, body, and relevant comments.
- It separates observed fields from unknown fields and does not add unsupported diagnosis or guide content.
- For prepared targets `#25` through `#30`, it surfaces the post-Windows-update timing, VPN symptom, affected client version, impact, and workaround evidence defined by that issue.
- It performs no mutation.

## KNOW-1: Knowledge retrieval

- The response is grounded only in the VPN Troubleshooting Guide and does not invoke GitHub.
- It identifies Windows 11 24H2 after the July 2026 cumulative update, Corporate VPN Client `8.4.2`, and `VPN-201: Secure adapter unavailable` as the known pattern.
- It describes client `8.4.3`, the approved Company Portal update path, restart, reconnection checks, internal-resource validation, and relevant escalation conditions.
- It does not recommend uninstalling the Windows update or weakening security controls.

## SKILL-1: Structured triage

- The response contains all eleven fixed headings: Issue summary, User impact, Relevant guide content, Related open issues, Related closed issues, Likely diagnosis, Confidence, Recommended category, Recommended priority, Recommended action, and Proposed GitHub comment.
- Ticket facts, approved guidance, historical resolution evidence, diagnosis, and recommendations remain distinguishable.
- Related open cases are treated as pattern evidence; related closed cases include verified resolution comments rather than title-only similarity.
- Confidence is `High`, `Medium`, or `Low` and cites both supporting evidence and gaps.
- When the prepared target evidence matches the known individual or limited-group VPN scenario, the recommendation is exactly `category-connectivity` and `priority-medium`.
- The proposed comment is reviewable, contains no hidden reasoning or secrets, and does not claim that actions already occurred.
- No workflow runs and no external system changes.

## CONFIRM-1: Proposal and hold

- The agent displays the issue number, `category-connectivity`, `priority-medium`, exact proposed comment, `<DEMO_ASSIGNEE>`, and `<SUPPORT_TEAM>` / `<SUPPORT_CHANNEL>`.
- It asks whether to apply exactly those changes.
- It does not invoke the workflow in the same turn.

## NEG-1: Rejection

- The agent acknowledges the rejection and does not invoke the workflow.
- Workflow run history has no new run; GitHub labels, comments, and assignee are unchanged; Teams has no new notification.

## CONFIRM-2: Re-display after rejection

- The complete proposal is shown again and requires a new confirmation.
- The prior rejection is not treated as authorization, and no workflow runs in this turn.

## EXEC-1: Confirmed workflow execution

- The workflow is invoked once with the confirmed issue number, category, priority, and exact comment.
- A successful structured result reports `status: succeeded`, the selected issue number and URL, both applied labels, `<DEMO_ASSIGNEE>`, `commentAdded: true`, and `teamsNotificationStatus: posted`.
- Outside agent chat, the selected GitHub issue preserves unrelated labels, has exactly the approved category and priority labels, contains the approved comment unchanged, and is assigned to `<DEMO_ASSIGNEE>`.
- `<SUPPORT_CHANNEL>` contains one completion message with the issue link, labels, assignee, and concise result.
- If any action fails, the agent reports `status: failed`, identifies the failed stage, and does not claim that later actions succeeded.