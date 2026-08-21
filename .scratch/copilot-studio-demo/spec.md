# Workplace Support Triage Agent Demo

## Problem Statement

The technical demonstration must continue directly from the presentation's theory section and show an agent being built incrementally in Microsoft Copilot Studio. The audience should see each added component solve a limitation exposed by the previous test, rather than watch a product tour or infrastructure setup.

The demonstration has 35 minutes. Preparation should take only a few hours. Configuring several enterprise systems, developing custom MCP servers, or debugging authentication on stage would make the original incident-coordination scenario too complex and unreliable.

The presenter needs a complete manual preparation inventory and a chronological guide containing everything to say, paste, click, ask, and expect. The presenter, not automation, will create the Copilot Studio agent and configure all cloud components. Local artifacts must make that manual work fast, deterministic, and repeatable.

## Solution

Replace the multi-system incident-coordination demo with a Workplace Support Triage Agent. The agent triages synthetic workplace-support requests stored as GitHub Issues, with GitHub standing in for an enterprise ITSM platform.

The presenter creates the agent live in Copilot Studio and adds capabilities in stages:

1. Basic agent identity and instructions establish its role but provide no ticket access.
2. A prepared GitHub MCP connection gives the agent live access to open and closed support issues.
3. A VPN Troubleshooting Guide gives the agent approved organizational knowledge.
4. One Triage Support Request skill defines a repeatable investigation and response procedure and, after confirmation, updates the issue through GitHub MCP.
5. A prepared Generate engineer resolution plan workflow invokes an isolated inline agent grounded on private synthetic engineering knowledge, generates a Teams-compatible Adaptive Card, and posts the rendered card to Microsoft Teams after the GitHub update succeeds.

Each stage is tested before moving on. After explicit confirmation, the skill applies the approved category and priority labels, adds the triage comment, assigns the issue to `dudelis` through GitHub MCP, and then invokes the workflow. The workflow's Engineer Resolution Planner uses Endpoint Support Procedures, a Known Error Catalog, VPN Client Release Notes, an Engineering Escalation Matrix, and a Resolution Plan Standard that are intentionally unavailable to the main agent. It returns raw Adaptive Card `1.4` JSON; the workflow parses and validates that JSON, then posts the rendered card to a prepared Microsoft Teams engineering channel.

The local demo package will contain a preparation checklist, exact copy-paste assets, a 60-issue synthetic dataset definition, the inline-agent instructions, five synthetic engineering knowledge sources, a workflow build recipe, exact test prompts, expected behavioral results, a timed Presenter Guide, fallback instructions, and revised content for the presentation's concrete demo slide. Opening or running these local assets from VS Code will not create or configure cloud resources.

## User Stories

1. As the presenter, I want the technical demonstration to continue the theory narrative, so that the session feels like one coherent story.
2. As the presenter, I want to replace the incident-coordination scenario with support-request triage, so that preparation fits within a few hours.
3. As the presenter, I want to create the Copilot Studio agent manually, so that the audience sees how an agent is assembled.
4. As the presenter, I want all cloud integrations prepared before the session, so that I do not configure credentials on stage.
5. As the presenter, I want a complete prerequisites checklist, so that I know what accounts, permissions, connections, and destinations must exist.
6. As the presenter, I want a list of every external system and mock component, so that preparation effort is explicit.
7. As the presenter, I want exact agent identity text, so that creating the agent is quick and consistent.
8. As the presenter, I want exact agent instructions, so that I can paste tested behavior into Copilot Studio.
9. As the presenter, I want to test the basic agent before adding tools, so that instructions are visibly distinct from data access.
10. As the presenter, I want GitHub Issues to represent the ITSM platform, so that the scenario is credible without requiring ServiceNow or Jira.
11. As the presenter, I want a prepared GitHub MCP connection, so that the live agent can read current and historical tickets.
12. As the presenter, I want to ask for all open support issues, so that the audience sees live operational data retrieval.
13. As the presenter, I want prompts to reference issue numbers, so that tests are concise and repeatable.
14. As the presenter, I want multiple untouched VPN issues available, so that rehearsals do not require resetting modified tickets.
15. As the presenter, I want unrelated support issues mixed into the queue, so that finding related cases demonstrates useful discrimination.
16. As the presenter, I want historical closed issues with resolution comments, so that the agent can use prior outcomes during triage.
17. As the presenter, I want a focused VPN Troubleshooting Guide, so that the role of organizational knowledge is easy to explain.
18. As the presenter, I want to test the troubleshooting guide independently, so that knowledge grounding is visibly different from tool access.
19. As the presenter, I want one Triage Support Request skill, so that a repeatable operating procedure can be added without consuming the demo.
20. As the presenter, I want the skill to inspect the selected issue, related open issues, and related closed issues, so that triage uses current context and prior resolutions.
21. As the presenter, I want the skill to separate observed facts from diagnosis, so that its assessment remains defensible.
22. As the presenter, I want the skill to return a fixed review package, so that every triage result is easy to compare and execute.
23. As the presenter, I want the review package to include issue summary and user impact, so that support staff can quickly understand the request.
24. As the presenter, I want the review package to cite relevant troubleshooting guidance, so that recommendations are grounded.
25. As the presenter, I want the review package to list related open and closed issues, so that patterns and precedent are visible.
26. As the presenter, I want the review package to state a likely diagnosis and confidence, so that uncertainty is explicit.
27. As the presenter, I want the review package to recommend category and priority, so that deterministic execution has structured inputs.
28. As the presenter, I want the review package to draft a GitHub comment, so that the proposed ticket update is reviewable before execution.
29. As the presenter, I want three broad support categories, so that classification remains understandable during the demo.
30. As the presenter, I want three priority levels with clear criteria, so that prioritization appears principled rather than arbitrary.
31. As the presenter, I want the agent to ask for conversational confirmation before external changes, so that a human-control point remains visible.
32. As the presenter, I want the triage skill to perform the confirmed GitHub changes through MCP, so that issue execution stays with the GitHub tool.
33. As the presenter, I want the skill to apply category and priority labels, so that the triage decision changes the ticket visibly.
34. As the presenter, I want the skill to add the approved triage comment, so that the support engineer receives useful context.
35. As the presenter, I want the skill to assign the issue to `dudelis`, so that the process has a clear operational handoff.
36. As the presenter, I want the workflow to run an inline Engineer Resolution Planner grounded on specialist knowledge excluded from the main agent, so that the demo shows meaningful agent isolation and generation inside a flow.
37. As the presenter, I want the workflow to post the engineer resolution plan as a private rendered Adaptive Card and return the same plan as readable text with concise execution metadata, so that the main agent can present the work package without exposing raw card JSON or source excerpts.
38. As the presenter, I want a new untouched target issue for each rehearsal, so that the demo can be repeated without cleanup scripts.
39. As the presenter, I want 60 synthetic issues across open and closed states, so that the queue resembles a working support environment.
40. As the presenter, I want labels and issue bodies defined before seeding GitHub, so that data creation is deterministic.
41. As the presenter, I want no secrets in local assets, so that preparation materials are safe to store and present.
42. As the presenter, I want a chronological Presenter Guide, so that I can follow the demo without reconstructing the narrative.
43. As the presenter, I want each guide step to include Say, Do, Paste, Ask, and Expect sections, so that speaking and operating instructions are unambiguous.
44. As the presenter, I want exact test prompts for every stage, so that each capability transition is rehearsable.
45. As the presenter, I want expected results described behaviorally rather than as guaranteed prose, so that normal model variation does not look like failure.
46. As the presenter, I want the live sequence budgeted to 35 minutes with buffer, so that the demonstration finishes on time.
47. As the presenter, I want a completed backup agent, so that I can recover from indexing, connection, or authoring delays.
48. As the presenter, I want fallback steps tied to each major stage, so that a single failure does not end the demonstration.
49. As the presenter, I want Slide 8 to remain the reusable architecture, so that the theory retains its general lesson.
50. As the presenter, I want Slide 9 to describe the concrete support-triage implementation, so that the audience understands what will be built before authoring begins.
51. As an audience member, I want to see instructions, tools, knowledge, skills, and workflows solve different problems, so that agent composition is tangible.
52. As an audience member, I want to see the same support case improve after each addition, so that the value of each component is visible.
53. As an audience member, I want GitHub explicitly described as an ITSM substitute, so that I do not mistake it for the recommended enterprise production platform.
54. As an audience member, I want the final ticket update and private Teams engineer plan shown, so that the demo ends with an actionable work package rather than an unexplained model response.
55. As an audience member, I want production limitations stated honestly, so that the simplified pilot is not presented as a production-ready service desk.
56. As a support operator, I want the agent to gather and structure evidence, so that I can spend less time manually correlating tickets and guidance.
57. As a support operator, I want to retain control before the workflow acts, so that proposed changes can be rejected or corrected.
58. As a support engineer, I want an assigned issue with labels and a useful triage comment, so that I can begin remediation with context.
59. As a demo maintainer, I want all manual prerequisites documented, so that the environment can be recreated later.
60. As a demo maintainer, I want one end-to-end rehearsal checklist, so that readiness can be verified from the audience-visible surface.

## Implementation Decisions

- The deliverable is a local manual preparation and presenter package. Nothing run from VS Code creates or changes Copilot Studio agents, cloud connections, GitHub repositories, GitHub issues, Teams channels, or workflows. External changes occur only from the manually configured Copilot Studio agent after user confirmation.
- The presenter manually creates the agent in the Copilot Studio web experience during the live demonstration.
- The demonstration is a continuation of the theory section and has no separate introductory teaching objective.
- The live build uses one evolving support-triage scenario and exposes one missing capability before adding the component that addresses it.
- GitHub Issues substitutes for an enterprise ITSM platform. This substitution must be stated on the concrete demo slide and in the Presenter Guide.
- The GitHub MCP server is attached to the agent live through a connection that the presenter has authenticated and tested beforehand.
- GitHub MCP provides operational ticket access. It is not described or configured as a Copilot Studio knowledge source.
- A standalone VPN Troubleshooting Guide is uploaded as the agent's organizational knowledge source.
- The term VPN Troubleshooting Guide is used consistently. The ambiguous term runbook is avoided in presenter-facing artifacts.
- One Triage Support Request skill defines investigation, assessment, confirmation, and GitHub execution, then delegates specialist plan generation to the workflow's isolated inline agent.
- The triage skill returns a fixed package: issue summary, user impact, relevant guide content, related open and closed issues, likely diagnosis, confidence, recommended category, recommended priority, recommended action, and proposed GitHub comment.
- Categories are `category-connectivity`, `category-collaboration`, and `category-endpoint`.
- Priorities are `priority-high`, `priority-medium`, and `priority-low`, with impact and workaround criteria defined in both the skill and preparation materials.
- The final action for the principal VPN case should recommend `category-connectivity` and `priority-medium`, supported by relevant guide content and historical closed cases.
- The agent asks for explicit conversational confirmation before the skill changes GitHub or invokes the workflow. This is a visible teaching control, not a production-grade authorization boundary.
- After confirmation, the triage skill uses GitHub MCP to preserve unrelated labels, apply the selected category and priority labels, add the approved triage comment unchanged, and assign the issue to `dudelis`.
- The prepared workflow is named Generate engineer resolution plan. It receives the verified issue number, issue URL, and exact confirmed triage package; invokes Engineer Resolution Planner; parses and validates the returned `adaptiveCard` and `plan`; posts only the card through Teams action Post adaptive card in a chat or channel; and returns the readable plan with execution metadata. It has no GitHub connection or GitHub mutation actions.
- Engineer Resolution Planner exists only inside the workflow and has no direct chat entry point. Its single SharePoint source, Endpoint Engineering Resolution Knowledge, contains Endpoint Support Procedures, Known Error Catalog, VPN Client Release Notes, Engineering Escalation Matrix, and Resolution Plan Standard.
- The five engineering sources are synthetic, flow-private knowledge. They are never attached to the main Workplace Support Triage Agent, whose only uploaded knowledge source remains the VPN Troubleshooting Guide.
- Outlook human-review and long-running approval are excluded. The demo uses conversational confirmation to avoid asynchronous callback risk in the Copilot Studio web test experience.
- Teams is connected inside the prepared workflow, not directly to the agent.
- The workflow, inline agent, SharePoint knowledge source with its five documents, and Teams connection are configured, authenticated, published, and tested manually before the session. Only the completed workflow is attached to the live agent during the demo.
- The synthetic GitHub dataset contains 60 issues, with 45 open and 15 closed after preparation.
- The dataset spans the three categories and all three priority levels, with enough unrelated tickets to prevent trivial matching.
- Issue numbers `#25` through `#30` are designed as comparable open VPN-after-Windows-update cases. The repository must be seeded in a deterministic order so those numbers are preserved.
- Closed VPN cases contain resolution comments that support the guide's known workaround and give the agent useful precedent.
- Rehearsals consume successive untouched VPN issues rather than resetting previously modified tickets.
- Slide 8 remains the reusable three-layer target architecture.
- Slide 9 is rewritten as the concrete Workplace Support Triage Agent implementation and states the agent, knowledge, GitHub MCP, conversational confirmation, workflow, GitHub Issues, and Teams roles.
- The Presenter Guide uses the repeated headings Say, Do, Paste, Ask, and Expect for each stage.
- Expected results define required behavior and evidence, not exact model-generated wording.
- The target timing is: 2 minutes architecture handoff, 4 minutes agent creation and instructions, 6 minutes GitHub MCP and issue inspection, 5 minutes knowledge and retest, 6 minutes skill and retest, 7 minutes workflow attachment and execution, 3 minutes external verification, and 2 minutes buffer.
- A completed backup agent is prepared manually with the same instructions, main-agent knowledge, skill, MCP connection, and workflow; the workflow retains its separately configured inline agent and engineering sources.
- Local assets use placeholders for repository owner, repository name, Teams destination, and connection-specific identifiers. The demo assignee is fixed as `dudelis`. Credentials and tokens are never stored.

## Testing Decisions

- The highest test seam is one manual, timed, end-to-end rehearsal from the Copilot Studio web experience. It starts with creating a new agent and ends by verifying the externally visible GitHub and Teams outcomes.
- Tests validate audience-visible behavior rather than internal orchestration details or exact generated prose.
- The basic-agent check proves that instructions establish role and boundaries but do not provide GitHub data access.
- The GitHub MCP check proves that the agent can list open issues, read a numbered issue, and search relevant open and closed issues.
- The knowledge check proves that the agent can retrieve the affected VPN version, diagnostic guidance, workaround, and escalation criteria from the VPN Troubleshooting Guide.
- The skill check proves that triage of an untouched VPN issue returns every field in the fixed review package and bases its recommendation on ticket data, guide content, and related cases.
- The confirmation check proves that the agent describes the proposed GitHub changes and private engineer-plan generation and waits for an affirmative response before making either.
- The skill execution check proves that GitHub MCP gives the selected issue the expected category and priority labels, exact triage comment, and `dudelis` assignment.
- The workflow check proves that, after the GitHub update succeeds, Engineer Resolution Planner generates matching `adaptiveCard` and `plan` outputs with all required sections from the isolated sources, Teams renders the private card, the main agent receives and presents the readable plan with metadata, and the workflow performs no GitHub action.
- The negative confirmation check proves that rejecting or withholding confirmation causes no GitHub mutation and no workflow execution.
- The dataset check validates exactly 60 issue definitions, exactly 45 intended open states, exactly 15 intended closed states, all three categories, all three priorities, VPN targets at `#25` through `#30`, and historical VPN resolution evidence.
- The package check validates that every Presenter Guide paste block has a matching standalone asset, all five inline-agent knowledge sources exist and are linked, every placeholder is documented, no credential-like values are present, all local links resolve, and the planned timings total 35 minutes.
- The fallback check rehearses switching to the completed backup agent at the GitHub MCP, knowledge, skill, and workflow stages.
- Prior art is the presentation's existing progression from reasoning through grounding and tools to controlled execution. The manual rehearsal should preserve that same observable sequence.

## Out of Scope

- Creating, editing, publishing, or deploying a Copilot Studio agent from VS Code or local automation.
- Configuring GitHub MCP, OAuth, personal access tokens, connector connections, or tenant policies from VS Code or local automation.
- Creating or changing the GitHub repository, issues, labels, assignee, or comments from VS Code or local automation.
- Creating or configuring a Teams team or channel from VS Code or local automation.
- Creating, importing, or publishing the workflow from VS Code or local automation.
- Building a custom MCP server or hosting Azure resources.
- Integrating ServiceNow, Jira, Intune, Microsoft 365 service health, or endpoint-management remediation.
- Automatically triggering triage when a new issue is created.
- Outlook-based human review, multistage approval, or durable asynchronous approval.
- Claiming that conversational confirmation is a production authorization boundary.
- Performing device remediation or closing the support issue automatically.
- Production security design, DLP policy design, RBAC implementation, auditing, SLAs, analytics, and operational support.
- Demonstrating connection setup, credential entry, deployment, or troubleshooting on stage.
- Rewriting Slide 8 or rebuilding unrelated presentation slides.

## Further Notes

- The GitHub remote MCP server supports issue operations, but its exact Copilot Studio authentication and available tool behavior must be proven in the chosen tenant before the demo.
- Knowledge ingestion and indexing can introduce delay. The backup agent should have the guide indexed in advance.
- The GitHub MCP update capabilities must be tested against the exact demo repository and the `dudelis` assignee. Generate engineer resolution plan must be tested with the prepared VPN case, all five inline-agent sources, dual-output JSON parsing and validation, matching readable plan, rendered Teams output, and the exact Teams channel.
- GitHub issue numbering depends on creation order. The manual seeding instructions must prevent pull requests or other issue-number-consuming objects from being created before the dataset is complete.
- The final package should distinguish clearly between material pasted into the agent and the private Presenter Guide used to deliver the session.
- Official Microsoft examples support the credibility of the scenario: Copilot Studio documents issue-triage agents, IT Helpdesk agents, knowledge-grounded support, external ticket integration, and deterministic workflows. The demo intentionally compresses production controls to fit the session.
