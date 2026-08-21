# Conversational confirmation policy

Use this policy whenever **Triage Support Request** may change GitHub and invoke **Generate engineer resolution plan**.

## Required preview

Before invoking the workflow, display all of the following in one proposal:

- GitHub issue number;
- exactly one category label;
- exactly one priority label;
- exact GitHub comment to be added;
- assignee `dudelis`; and
- generation of an engineer resolution plan by the workflow's isolated inline agent, returned to the main agent as readable text and posted privately to Teams as an Adaptive Card.

The workflow owns the Teams destination. Do not include the team or channel in the proposal and do not ask the user to select either value.

Then ask: **Apply these GitHub changes and generate the private engineer resolution plan now?**

## Decision rules

- Begin the skill's confirmed execution procedure only when the user's response is an unambiguous affirmative response to the current complete proposal.
- Treat rejection, requested edits, conditional language, ambiguity, silence, or a new question as no confirmation. Do not mutate GitHub or invoke the workflow.
- If the user requests a correction, revise the triage package, display the complete proposal again, and ask for a new confirmation.
- Confirmation expires when the issue number, either label, comment, assignee, destination, or other proposed action changes.
- Use GitHub MCP first. Invoke the workflow only after the approved labels, exact comment, and `dudelis` assignment have been verified.
- Invoke the workflow at most once for one confirmation. Any retry after a GitHub or Teams failure requires an accurate failure summary and a new explicit confirmation.

## Result reporting

Report GitHub changes only from GitHub MCP results or a fresh issue read. Present the engineer resolution plan only from the workflow's validated `plan` output. Report Adaptive Card generation, cited source IDs, and delivery status only from workflow metadata. Never reproduce the private card, Teams destination, or engineering source excerpts in main-agent chat. Distinguish successful, failed, and not-attempted actions; never infer success from confirmation alone.

This conversational confirmation is an audience-visible teaching control for the demonstration. It is not a production-grade authorization or approval boundary.