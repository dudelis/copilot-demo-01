# AI Agents in Practice - Nine-Slide Generation Handoff

Create exactly nine introductory and theory-to-demo slides for a 16:9 presentation.

Do not add an agenda, subtitle, closing slide, appendix, or any other slide. Preserve all text marked as exact. Include speaker notes, timing, transition, and source citations for every slide where sources are listed.

## Session Context

- Event: Fresenius Symposium
- Working title: **AI Agents in Practice: From Enterprise Challenge to Working Agent**
- Presenter: Konstantin Fukszon
- Role: Cloud Solution Architect at Microsoft
- Audience: IT professionals in end-user computing and infrastructure, with mixed AI maturity
- Purpose: Establish only the concepts needed to understand and evaluate the live build
- Core message: AI agents are valuable when the objective is clear but the path can change. They should reason over ambiguous evidence, use deterministic workflows for repeatable execution, and involve people before consequential action.
- Total time for these nine slides: approximately 11 minutes 30 seconds

## Visual System

- Tone: Enterprise, technical, practical, and restrained.
- Format: 16:9 widescreen.
- Primary palette: Graphite and off-white.
- Accents: Microsoft red, green, blue, and yellow, used selectively for system roles and state changes.
- Recurring motif: An original, non-franchise sci-fi maintenance droid as the visual stand-in for the agent.
- Imagery: Use generated photorealistic droid and enterprise scenes on slides 1, 3, 4, 5, 6, and 9. Do not imitate or reference any trademarked character, franchise, or brand.
- Presenter image: Use the supplied `my-profile.jpg` on slide 2. Do not generate a substitute portrait.
- Diagrams: Slides 7 and 8 must use clean, bold vector diagrams for legibility.
- Typography: Use a distinctive but professional display face for titles and a highly legible body face. Favor bold, large type against solid photo or color panels.
- Composition: Vary layouts while maintaining one visual system. Use solid accent bars to mark sections and system roles.
- Branding: The Microsoft logo may appear on slides 1 and 2 at restrained scale. Do not let it dominate.
- Avoid: Decorative gradients, small circle-icon badges, floating card grids, dotted connectors, thin schematic lines, and title-underlining accent lines.
- Every slide must contain a meaningful visual element.

## Slide 1 - Title

### Purpose

Establish the session as a practical progression from enterprise problem to working agent.

### Exact on-slide text

**AI Agents in Practice: From Enterprise Challenge to Working Agent**

Konstantin Fukszon  
Cloud Solution Architect, Microsoft

Do not add a subtitle.

### Visual and layout brief

Use a full-bleed photorealistic enterprise workplace image. Show multiple operational signals converging into coordinated action, with the maintenance droid subtly representing the agent. Place the title directly over the image, never inside a card. Ensure strong contrast and keep the Microsoft logo small and secondary.

### Speaker notes

Open by telling the audience that this session will build a working agent around a familiar workplace technology problem. The theory section provides only the mental model needed to judge the live build.

**Timing:** 20 seconds  
**Transition:** "Before we build anything, a quick introduction and one sentence on why agents matter now."

**Sources:** None.

## Slide 2 - About Me

### Purpose

Establish presenter credibility without spending session time on a long biography.

### Exact on-slide text

**Konstantin Fukszon**

Cloud Solution Architect at Microsoft  
Power Platform and AI Agents  
Copilot Studio | Microsoft Foundry | GitHub Copilot

### Visual and layout brief

Use `my-profile.jpg` as the dominant visual in an asymmetric editorial composition. Include the Microsoft logo at restrained scale. Do not include contact details.

### Speaker notes

Keep the introduction brief. Emphasize hands-on work across low-code and pro-code agent development and transition directly to the practical problem.

**Timing:** 40 seconds  
**Transition:** "The important change is not that AI can say more. It is that we increasingly expect it to help complete work."

**Sources:** None.

## Slide 3 - Why We Are Here

### Purpose

Define the shift from conversational assistance to reliable action.

### Exact on-slide text

**AI has learned to answer.**  
**The next challenge is helping it act reliably.**

### Visual and layout brief

Create a photorealistic scene showing a conversational answer becoming coordinated enterprise actions. Include an unmistakable human authorization gate before execution. The droid may gather context and prepare actions, but a person must visibly authorize consequential execution. Use minimal text at large scale.

### Speaker notes

Explain that language generation alone does not complete business work. Reliable action requires context, tools, deterministic execution for known steps, and controls around consequential changes.

**Timing:** 60 seconds  
**Transition:** "That does not mean every automation should become an agent. We still need to choose the right execution model."

**Sources:**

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

Use three parallel lanes, not three cards. The chatbot lane should show direct conversational exchange. The workflow lane should be visually precise and repeatable. The agent lane should show an adaptive route toward a clear objective, with the droid integrated into the scene. Let all three lanes converge into one enterprise solution without implying that one model is universally better.

### Speaker notes

Use a chatbot when the primary problem is accessing known answers. Use a workflow when the path is known and repeatability matters. Use an agent when the goal is clear but the path depends on context. Most valuable enterprise solutions combine these modes.

**Timing:** 90 seconds  
**Transition:** "So what tells us that a problem actually deserves an agent?"

**Sources:**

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

Build one coherent photorealistic operational scene around the central maintenance droid. Arrange the four signals around it and connect them to recognizable enterprise systems and people. Avoid four floating cards. The composition should read as one operating environment with fragmented inputs converging on the agent.

### Speaker notes

The four signals are more useful than a generic catalog of agent ideas. A good use case is not merely conversational. It requires the agent to gather context, choose a path, make a bounded judgment, and produce a measurable result.

**Timing:** 90 seconds  
**Transition:** "Our demonstration starts with a problem that has all four characteristics."

**Sources:** None. This is the session's practical selection framework.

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

Use a photorealistic enterprise incident scene with a timeline of escalating reports feeding four disconnected evidence sources. The audience should immediately see that no single source provides the answer. The droid should be attempting to correlate the evidence rather than performing an action.

### Speaker notes

Frame the problem as enterprise incident coordination, not merely technical diagnosis. The agent must determine scope, correlate timing and recent changes, distinguish an isolated fault from a systemic issue, and prepare the next action.

The systems shown are conceptual enterprise sources. The demo implementation may use controlled synthetic equivalents when the corresponding external products are unavailable in the demo tenant.

**Timing:** 90 seconds  
**Transition:** "To handle this safely, the agent needs an operating model that makes control explicit."

**Sources:** None. The incident is a synthetic demonstration scenario.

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

Use a clean circular operating loop built from bold solid vector shapes. Make **Approve** a deliberate, visually dominant control point. Clearly distinguish probabilistic reasoning from deterministic execution with contrasting fills and role labels. Avoid decorative imagery, dotted connectors, and fine-line diagrams.

### Speaker notes

The agent can investigate broadly and recommend quickly, but a workflow should execute known operational steps. Human approval is appropriate where incorrect execution has material impact. Over time, evaluation evidence may justify changing that boundary.

**Timing:** 2 minutes  
**Transition:** "That operating model maps directly to a three-layer architecture."

**Sources:**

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

Use a three-layer architecture, not three cards. Place a visible human approval gate between reasoning and execution. Show evidence moving upward from grounding into reasoning and approved actions moving downward into controlled execution. Use bold solid shapes, strong labels, and restrained Microsoft role colors.

### Speaker notes

The reasoning layer interprets the request and selects tools. The grounding layer provides evidence and reusable capabilities. The execution layer contains deterministic, auditable actions. In the demo tenant, unavailable external systems can be represented by controlled synthetic data exposed through a small custom integration.

**Timing:** 2 minutes  
**Transition:** "Now we can define exactly what success looks like for the live build."

**Sources:**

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

Use a split-photo composition. Integrate the maintenance droid into a real enterprise support setting and present the five numbered stages as a concrete build sequence. Use Microsoft accent colors to distinguish reasoning, grounding, confirmation, and execution. End with the assigned, actionable ticket as the dominant visual outcome.

### Speaker notes

Slide 8 showed the reusable architecture; this is its concrete implementation. We will create the Copilot Studio agent manually and add one capability at a time: instructions, the prepared GitHub MCP connection, the VPN Troubleshooting Guide, one triage skill, conversational confirmation, and Generate engineer resolution plan.

GitHub Issues is a lightweight stand-in for an enterprise ITSM platform. The GitHub data, authenticated connections, workflow, assignee, and Teams destination are prepared beforehand so the live build stays focused on agent composition. After confirmation, the triage skill updates the issue through GitHub MCP and assigns `dudelis`. Generate engineer resolution plan then runs an isolated inline agent grounded on specialist engineering sources that are intentionally excluded from the main agent and posts its private work package to Teams.

**Timing:** 60 seconds  
**Transition:** Switch directly to the live authoring environment: "Let's build it, one capability at a time."

**Sources:** None.

## Official Source URLs

Verify the URLs and current product terminology immediately before generation. Put citations in speaker notes, not in the primary slide content.

- Copilot Studio overview: https://learn.microsoft.com/microsoft-copilot-studio/fundamentals-what-is-copilot-studio
- Agent harnesses overview: https://learn.microsoft.com/microsoft-copilot-studio/harnesses-overview
- GitHub Copilot harness agents: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/overview
- Workflows overview: https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/flows-overview
- Visual Studio Code extension: https://learn.microsoft.com/microsoft-copilot-studio/visual-studio-code-extension-overview

For the slide 8 references "Available tools for agents" and "Add a workflow as a tool to an agent," locate and cite the current corresponding Microsoft Learn pages before generation.

## Delivery and QA Requirements

- Preserve the exact accepted wording; line breaks may change only to fit the composition.
- Do not convert the deck into a product feature catalog.
- Do not claim customer results or implementation lessons the presenter does not own.
- Keep these nine slides within the stated timings and under 15 minutes in total.
- Include speaker notes and transitions for every slide.
- Do not place visible source URLs in the main slide body.
- Check for missing text, altered wording, overflow, clipping, low contrast, image distortion, inconsistent alignment, and placeholder content.
- Render all slides and perform at least one visual fix-and-verification cycle before delivery.