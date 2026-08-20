# Conversational confirmation policy

Use this policy whenever the agent may invoke **Apply approved support triage**.

## Required preview

Before invoking the workflow, display all of the following in one proposal:

- GitHub issue number;
- exactly one category label;
- exactly one priority label;
- exact GitHub comment to be added;
- prepared assignee `<DEMO_ASSIGNEE>`; and
- Teams notification destination `<SUPPORT_TEAM>` / `<SUPPORT_CHANNEL>`.

Then ask: **Apply exactly these changes now?**

## Decision rules

- Invoke the workflow only when the user's response is an unambiguous affirmative response to the current complete proposal.
- Treat rejection, requested edits, conditional language, ambiguity, silence, or a new question as no confirmation. Do not invoke the workflow.
- If the user requests a correction, revise the triage package, display the complete proposal again, and ask for a new confirmation.
- Confirmation expires when the issue number, either label, comment, assignee, destination, or other proposed action changes.
- Invoke the workflow at most once for one confirmation. A retry after failure requires an accurate failure summary and a new explicit confirmation.

## Result reporting

Report only the structured result returned by the workflow. Distinguish successful, failed, and not-attempted actions. Never infer that a GitHub or Teams action succeeded from the user's confirmation alone.

This conversational confirmation is an audience-visible teaching control for the demonstration. It is not a production-grade authorization or approval boundary.