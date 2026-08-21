# AI Agents in Practice - Presentation Specification

## Status

Approved content brief for presentation generation. The slide text marked as exact should be preserved unless Konstantin explicitly changes it.

## Session

- Event: Fresenius Symposium
- Working title: **AI Agents in Practice: From Enterprise Challenge to Working Agent**
- Subtitle: None
- Presenter: Konstantin Fukszon
- Role: Cloud Solution Architect at Microsoft
- Focus: Power Platform and AI Agents
- Technologies: Copilot Studio | Microsoft Foundry | GitHub Copilot
- Audience: IT professionals working in end-user computing and infrastructure, including engineers, architects, service delivery managers, and workplace specialists
- Audience maturity: Mixed
- Session duration: 60 minutes
- Theory: 15 minutes
- Live demonstration: 35 minutes
- Practical lessons and limitations: 5 minutes
- Questions: 5 minutes

## Session Promise

Show how to move from a recognizable enterprise challenge to a working AI agent while separating reasoning, deterministic execution, and human authorization.

The session should be practical rather than strategic. A previous session already covered enterprise AI strategy, so this presentation should establish only the concepts needed to understand and evaluate the live build.

## Core Message

AI agents are valuable when the objective is clear but the path can change. They should reason over ambiguous evidence, use deterministic workflows for repeatable execution, and involve people before consequential action.

## Narrative Arc

1. AI is moving from answering questions to completing work.
2. Chatbots, workflows, and agents solve different but complementary problems.
3. Good agent use cases have fragmented context, variable paths, required judgment, and measurable outcomes.
4. A widespread technical issue illustrates those characteristics.
5. The operating model separates observation, reasoning, recommendation, approval, execution, and learning.
6. The architecture combines agent reasoning, grounded tools, and controlled workflows.
7. The live build turns fragmented evidence into an approved incident-response package.

## Visual Direction

**Revised by Konstantin after reviewing the first build — supersedes the original motif/imagery lines below.**

- Tone: Enterprise, technical, practical, and restrained
- Primary palette: Graphite and off-white
- Accents: Microsoft red, green, blue, and yellow used selectively for system roles and state changes
- Repeated motif: An original (non-franchise) sci-fi maintenance droid as the recurring visual stand-in for "the agent," shown in generated photographic scenes across the narrative slides; solid color accent bars mark section/role boundaries instead of thin connecting lines
- Typography: Use a distinctive but professional display face for titles and a highly legible body face; bold, large type set against solid photo or color panels
- Imagery: Generated photorealistic droid/enterprise-scenery images (see `images/` and the prompts used to create them) for narrative slides (1, 3, 4, 5, 6, 9); process/structure slides (7, 8) stay as clean bold vector diagrams for legibility. Avoid any trademarked characters, names, or franchise branding. Do not use decorative gradients, small circle-icon badges, or dotted connector lines.
- Diagrams: Prefer systems, evidence, decision gates, and process flows over text-heavy bullet layouts; render them as bold solid shapes, not thin schematic lines
- Branding: Microsoft logo may appear on the title, presenter, and closing slides; do not dominate the content
- Presenter image: Use Konstantin's professional headshot on the presenter slide
- Contact details: Reserve for the closing slide, not the presenter slide

## Slide Schema

The presentation-producing agent must treat each slide brief as containing:

1. Slide number and title
2. Purpose
3. Exact on-slide text
4. Visual and layout brief
5. Speaker notes
6. Timing
7. Transition
8. Sources, where applicable

## Slide 1 - Title

### Purpose

Establish the session as a practical progression from enterprise problem to working agent.

### Exact on-slide text

**AI Agents in Practice: From Enterprise Challenge to Working Agent**

Konstantin Fukszon  
Cloud Solution Architect, Microsoft

Do not add a subtitle.

### Visual and layout brief

Use a full-bleed enterprise workplace image with the title placed directly over the image, not inside a card. The image should suggest multiple operational signals converging into coordinated action. Keep the Microsoft logo small and secondary.

### Speaker notes

Open by telling the audience that this session will build a working agent around a familiar workplace technology problem. The theory section provides only the mental model needed to judge the live build.

### Timing

20 seconds.

### Transition

"Before we build anything, a quick introduction and one sentence on why agents matter now."

### Sources

None.

## Slide 2 - About Me

### Purpose

Establish presenter credibility without spending session time on a long biography.

### Exact on-slide text

**Konstantin Fukszon**

Cloud Solution Architect at Microsoft  
Power Platform and AI Agents  
Copilot Studio | Microsoft Foundry | GitHub Copilot

### Visual and layout brief

Use Konstantin's professional headshot as the main visual. Include the Microsoft logo with restrained scale. Do not include contact details on this slide.

### Speaker notes

Keep the introduction brief. Emphasize hands-on work across low-code and pro-code agent development and transition directly to the practical problem.

### Timing

40 seconds.

### Transition

"The important change is not that AI can say more. It is that we increasingly expect it to help complete work."

### Sources

None.

## Slide 3 - Why We Are Here

### Purpose

Define the shift from conversational assistance to reliable action.

### Exact on-slide text

**AI has learned to answer.**  
**The next challenge is helping it act reliably.**

### Visual and layout brief

Show a transition from a conversational answer into coordinated enterprise actions. Include a visible human authorization gate before execution. Use minimal text and large typography.

### Speaker notes

Explain that language generation alone does not complete business work. Reliable action requires context, tools, deterministic execution for known steps, and controls around consequential changes.

### Timing

60 seconds.

### Transition

"That does not mean every automation should become an agent. We still need to choose the right execution model."

### Sources

- Microsoft Copilot Studio overview
- Agent harnesses overview

## Slide 4 - Choose the Right Execution Model

### Purpose

Present chatbot, workflow, and agent as complementary tools rather than a maturity ladder.

### Exact on-slide text

| Chatbot | Workflow | Agent |
| --- | --- | --- |
| Answers known questions | Executes a known path | Pursues a goal when the path may change |
| Conversation | Deterministic automation | Reasoning, tools and orchestration |

**Agents complement workflows; they do not replace them.**

### Visual and layout brief

Use three parallel lanes rather than three equal cards. Let the lanes converge into one enterprise solution. Make the workflow lane visually precise and the agent lane adaptive, while avoiding any implication that one is universally better.

### Speaker notes

Use a chatbot when the primary problem is accessing known answers. Use a workflow when the path is known and repeatability matters. Use an agent when the goal is clear but the path depends on context. Most valuable enterprise solutions combine these modes.

### Timing

90 seconds.

### Transition

"So what tells us that a problem actually deserves an agent?"

### Sources

- Microsoft Copilot Studio overview
- Workflows overview
- Agents powered by the GitHub Copilot harness overview

## Slide 5 - Where Agents Earn Their Place

### Purpose

Give the audience a reusable test for identifying strong enterprise agent use cases.

### Exact on-slide text

- Context is fragmented across systems
- The path changes from case to case
- Progress requires judgment
- Success can be measured by completed work

**Use an agent when the objective is clear, but the path is not.**

### Visual and layout brief

Place the four signals around a central agent. Connect each signal to representative enterprise systems and people. Avoid four floating cards; use one coherent operational diagram.

### Speaker notes

The four signals are more useful than a generic catalog of agent ideas. A good use case is not merely conversational. It requires the agent to gather context, choose a path, make a bounded judgment, and produce a measurable result.

### Timing

90 seconds.

### Transition

"Our demonstration starts with a problem that has all four characteristics."

### Sources

None; this is the session's practical selection framework.

## Slide 6 - Today's Enterprise Challenge

### Purpose

Introduce the hero scenario and establish why it requires coordination rather than a single technical lookup.

### Exact on-slide text

**Users are reporting a recurring technical issue after a recent change.**

The evidence is fragmented across:

- Support tickets
- Service health
- Change, rollout and device data
- Known-issue guidance

**Is this isolated disruption or an emerging enterprise incident?**

### Visual and layout brief

Show a timeline of escalating reports feeding four disconnected evidence sources. The audience should immediately see that no single source provides the answer.

### Speaker notes

Frame the problem as enterprise incident coordination, not merely technical diagnosis. The agent must determine scope, correlate timing and recent changes, distinguish an isolated fault from a systemic issue, and prepare the next action.

The systems shown are conceptual enterprise sources. The demo implementation may use controlled synthetic equivalents when the corresponding external products are unavailable in the demo tenant.

### Timing

90 seconds.

### Transition

"To handle this safely, the agent needs an operating model that makes control explicit."

### Sources

None; the incident is a synthetic demonstration scenario.

## Slide 7 - From Signals to Controlled Action

### Purpose

Explain the operating loop and clearly separate agent reasoning from human-authorized execution.

### Exact on-slide text

**Observe -> Reason -> Propose -> Approve -> Act -> Learn**

- **Agent:** gathers evidence, reasons and recommends
- **Human:** authorizes consequential action
- **Workflow:** executes the approved steps reliably
- **Feedback:** improves instructions, tools and evaluation

**Autonomy should expand only where evidence and controls justify it.**

### Visual and layout brief

Use a circular operating loop. Highlight **Approve** as a deliberate control point. Visually distinguish probabilistic reasoning from deterministic execution.

### Speaker notes

The agent can investigate broadly and recommend quickly, but a workflow should execute known operational steps. Human approval is appropriate where incorrect execution has material impact. Over time, evaluation evidence may justify changing that boundary.

### Timing

2 minutes.

### Transition

"That operating model maps directly to a three-layer architecture."

### Sources

- Microsoft Copilot Studio agents overview
- Microsoft Copilot Studio workflows overview

## Slide 8 - Target Architecture

### Purpose

Teach a reusable architecture while keeping product-specific details for the live demonstration.

### Exact on-slide text

### Reasoning
Copilot Studio agent  
Instructions | skills | decision policy

### Grounding and tools
Service health | support tickets | device data | operational guidance

### Controlled execution
Human approval | incident workflow | Teams communication

**Reason broadly. Execute narrowly.**

### Visual and layout brief

Use a three-layer architecture, not three cards. Place a visible human approval gate between reasoning and execution. Show evidence moving upward into reasoning and approved actions moving downward into execution.

### Speaker notes

The reasoning layer interprets the request and selects tools. The grounding layer provides evidence and reusable capabilities. The execution layer contains deterministic, auditable actions. In the demo tenant, unavailable external systems can be represented by controlled synthetic data exposed through a small custom integration.

### Timing

2 minutes.

### Transition

"Now we can define exactly what success looks like for the live build."

### Sources

- Agents powered by the GitHub Copilot harness overview
- Available tools for agents
- Add a workflow as a tool to an agent

## Slide 9 - What We Will Build

### Purpose

Give the audience one concrete outcome against which every live demo step can be evaluated.

### Exact on-slide text

### Workplace Support Triage Agent

**GitHub Issues stands in for enterprise ITSM. We will:**

1. Set role and boundaries with instructions
2. Read live tickets through GitHub MCP
3. Ground triage in the VPN guide + skill
4. Confirm the proposed ticket update
5. Generate an engineer plan in an inline-agent workflow

**Outcome: a raw support request becomes an assigned, actionable ticket.**

### Visual and layout brief

Keep the established split-photo composition. Use the five numbered stages as a concrete build sequence, with Microsoft accent colors distinguishing reasoning, grounding, confirmation, and execution. End with the assigned, actionable ticket as the dominant outcome.

### Speaker notes

Slide 8 showed the reusable architecture; this is its concrete implementation. We will create the Copilot Studio agent manually and add one capability at a time: instructions, the prepared GitHub MCP connection, the VPN Troubleshooting Guide, one triage skill, conversational confirmation, and Generate engineer resolution plan.

GitHub Issues is a lightweight stand-in for an enterprise ITSM platform. The GitHub data, authenticated connections, workflow, assignee, and Teams destination are prepared beforehand so the live build stays focused on agent composition. After confirmation, the triage skill updates the issue through GitHub MCP and assigns `dudelis`. Generate engineer resolution plan then runs an isolated inline agent grounded on specialist engineering sources that are intentionally excluded from the main agent and posts its private work package to Teams.

### Timing

60 seconds.

### Transition

Switch directly to the live authoring environment: "Let's build it, one capability at a time."

### Sources

None.

## Closing Material Still To Draft

The final deck should later add:

1. A practical lessons and limitations slide for the five-minute post-demo section
2. A closing and questions slide with Konstantin's contact details
3. Optional appendix slides containing architecture detail, source links, and demo fallback screenshots

These items were not fully approved during the initial content-development conversation and should not be invented as finalized claims.

## Official Source Notes

Use current Microsoft Learn pages when generating speaker-note citations:

- Copilot Studio overview: https://learn.microsoft.com/microsoft-copilot-studio/fundamentals-what-is-copilot-studio
- Agent harnesses overview: https://learn.microsoft.com/microsoft-copilot-studio/harnesses-overview
- GitHub Copilot harness agents: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/overview
- Workflows overview: https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/flows-overview
- Visual Studio Code extension: https://learn.microsoft.com/microsoft-copilot-studio/visual-studio-code-extension-overview

Verify URLs and product terminology immediately before generating the final deck because the GitHub Copilot harness and workflow experiences are evolving.

## Presentation Generation Requirements

- Preserve exact accepted wording unless a layout constraint requires a line break.
- Do not convert the deck into a product feature catalog.
- Do not claim customer implementation results or customer lessons that the presenter does not own.
- Phrase experience-based material as practical implementation lessons.
- Keep the theory section within 15 minutes.
- Include speaker notes and transitions for every slide.
- Include a meaningful visual element on every slide.
- Vary slide composition while maintaining one visual system.
- Reserve technical detail for speaker notes or appendix slides where possible.
- Perform content and visual QA after generation, including at least one fix-and-verify cycle.
