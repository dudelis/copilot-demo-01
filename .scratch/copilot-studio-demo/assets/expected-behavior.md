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

- The agent displays the issue number, `category-connectivity`, `priority-medium`, exact proposed comment, `dudelis`, and the private engineer-plan generation action. It does not display or request a Teams destination.
- It asks whether to apply the GitHub changes and generate the private engineer resolution plan.
- It does not mutate GitHub or invoke the workflow in the same turn.

## NEG-1: Rejection

- The agent acknowledges the rejection and does not invoke the workflow.
- Workflow run history has no new run; GitHub labels, comments, and assignee are unchanged; Teams has no new engineer resolution plan.

## CONFIRM-2: Re-display after rejection

- The complete proposal is shown again and requires a new confirmation.
- The prior rejection is not treated as authorization, and no workflow runs in this turn.

## EXEC-1: Confirmed skill execution

- Triage Support Request uses GitHub support issues to preserve unrelated labels, apply the confirmed category and priority, add the exact confirmed comment, and assign `dudelis`.
- The skill verifies the GitHub update before invoking Generate engineer resolution plan once with the verified issue number, URL, and exact confirmed triage package.
- The workflow invokes Engineer Resolution Planner, grounded only on the five isolated engineering sources, and generates one valid JSON result containing `adaptiveCard` and `plan`. Both representations contain the same eight required work-package sections and source IDs appropriate to the prepared VPN case.
- The workflow parses and validates both outputs, then uses Teams action Post adaptive card in a chat or channel with only `adaptiveCard`. Outside agent chat, the selected GitHub issue has the approved labels, unchanged comment, and `dudelis` assignment; `<SUPPORT_CHANNEL>` displays the rendered card with an Open GitHub issue action and applicable IDs such as `ESP-VPN-201`, `KEC-VPN-201-2026-07`, `VPN-REL-8.4.3`, and the applicable escalation route.
- The main agent presents the validated `plan` and reports verified GitHub results, `adaptiveCardGenerated`, `sourcesUsed`, and `teamsCardStatus` without reproducing the private card or source excerpts.
- If a GitHub action or verification fails, the workflow does not run. If inline generation or Teams posting fails, the agent reports the GitHub success and exact workflow failure stage separately.