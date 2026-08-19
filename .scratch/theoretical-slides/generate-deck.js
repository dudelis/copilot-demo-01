const path = require("path");
const pptxgen = require("pptxgenjs");

const pptx = new pptxgen();

pptx.author = "Konstantin Fukszon";
pptx.company = "Microsoft";
pptx.subject = "Fresenius Symposium theory section";
pptx.title = "AI Agents in Practice: From Enterprise Challenge to Working Agent";
pptx.lang = "en-US";
pptx.theme = {
  headFontFace: "Aptos Display",
  bodyFontFace: "Aptos",
  lang: "en-US",
};
pptx.defineLayout({ name: "WIDE", width: 13.333, height: 7.5 });
pptx.layout = "WIDE";

const OUT_DIR = __dirname;
const OUTPUT = process.env.OUTPUT_FILE
  ? path.resolve(OUT_DIR, process.env.OUTPUT_FILE)
  : path.join(OUT_DIR, "ai-agents-in-practice-theory.pptx");
const HEADSHOT = path.join(OUT_DIR, "my-profile.jpg");
const IMG_DIR = path.join(OUT_DIR, "images");
const IMG = {
  title: path.join(IMG_DIR, "01-title.png"),
  gate: path.join(IMG_DIR, "03-gate.png"),
  chatbot: path.join(IMG_DIR, "04a-chatbot.png"),
  workflow: path.join(IMG_DIR, "04b-workflow.png"),
  agent: path.join(IMG_DIR, "04c-agent.png"),
  crossroads: path.join(IMG_DIR, "05-crossroads.png"),
  controlRoom: path.join(IMG_DIR, "06-control-room.png"),
  anchor: path.join(IMG_DIR, "07-anchor.png"),
  accent: path.join(IMG_DIR, "08-accent.png"),
  package: path.join(IMG_DIR, "09-package.png"),
};

const C = {
  graphite: "202124",
  graphite2: "303236",
  ink: "1F2228",
  offWhite: "F6F4EF",
  paper: "FFFFFF",
  mist: "E7E5DF",
  mid: "9A9C9F",
  red: "F25022",
  green: "7FBA00",
  blue: "00A4EF",
  yellow: "FFB900",
};

const F = {
  head: "Aptos Display",
  body: "Aptos",
};

const S = pptx.ShapeType;

function addMicrosoftLogo(slide, x, y, scale = 1, dark = false) {
  const size = 0.15 * scale;
  const gap = 0.025 * scale;
  [C.red, C.green, C.blue, C.yellow].forEach((color, index) => {
    slide.addShape(S.rect, {
      x: x + (index % 2) * (size + gap),
      y: y + Math.floor(index / 2) * (size + gap),
      w: size,
      h: size,
      fill: { color },
      line: { color, transparency: 100 },
    });
  });
  slide.addText("Microsoft", {
    x: x + 0.39 * scale,
    y: y - 0.005,
    w: 0.95 * scale,
    h: 0.34 * scale,
    margin: 0,
    fontFace: F.body,
    fontSize: 12 * scale,
    color: dark ? C.offWhite : C.graphite,
    valign: "mid",
  });
}

function addNotes(slide, explanation, timing, transition, sources = []) {
  const sourceText = sources.length
    ? `\n\nSources:\n${sources.map((source) => `- ${source}`).join("\n")}`
    : "\n\nSources: None.";
  slide.addNotes(`${explanation}\n\nTiming: ${timing}\n\nTransition: ${transition}${sourceText}`);
}

// Fills the box, cropping as needed - use for every photo so aspect mismatches never distort.
function addPhoto(slide, imagePath, x, y, w, h, altText) {
  slide.addImage({
    path: imagePath,
    x,
    y,
    w,
    h,
    sizing: { type: "cover", w, h },
    altText,
  });
}

function addTitleText(slide, title, color = C.ink) {
  slide.addText(title, {
    x: 0.72,
    y: 0.42,
    w: 11.9,
    h: 0.62,
    margin: 0,
    fontFace: F.head,
    fontSize: 30,
    bold: true,
    color,
    fit: "shrink",
    valign: "mid",
  });
}

// Solid color tab used as a callout label - replaces the old circle-badge + dotted-line pattern.
function addChip(slide, x, y, w, h, color, label, body) {
  slide.addShape(S.rect, {
    x,
    y,
    w,
    h,
    fill: { color: C.graphite, transparency: 22 },
    line: { color: C.graphite, transparency: 100 },
  });
  slide.addShape(S.rect, {
    x,
    y,
    w: 0.09,
    h,
    fill: { color },
    line: { color, transparency: 100 },
  });
  slide.addText(label, {
    x: x + 0.26,
    y: y + 0.1,
    w: w - 0.42,
    h: h - 0.2,
    margin: 0,
    fontFace: F.body,
    fontSize: 15,
    bold: true,
    color: C.paper,
    fit: "shrink",
    valign: "mid",
    breakLine: false,
  });
}

function addSlide1() {
  const slide = pptx.addSlide();
  slide.background = { color: C.graphite };
  addPhoto(slide, IMG.title, 0, 0, 13.333, 7.5, "Droid standing in an enterprise control hangar as signals converge");
  slide.addShape(S.rect, {
    x: 0,
    y: 4.55,
    w: 13.333,
    h: 2.95,
    fill: { color: C.graphite, transparency: 14 },
    line: { color: C.graphite, transparency: 100 },
  });
  addMicrosoftLogo(slide, 11.9, 0.5, 1, true);
  slide.addShape(S.rect, {
    x: 0.78,
    y: 4.98,
    w: 0.09,
    h: 1.62,
    fill: { color: C.yellow },
    line: { color: C.yellow, transparency: 100 },
  });
  slide.addText("AI Agents in Practice: From Enterprise Challenge to Working Agent", {
    x: 1.05,
    y: 4.85,
    w: 10.9,
    h: 1.9,
    margin: 0,
    fontFace: F.head,
    fontSize: 34,
    bold: true,
    color: C.paper,
    fit: "shrink",
    valign: "mid",
  });
  slide.addText("Konstantin Fukszon\nCloud Solution Architect, Microsoft", {
    x: 1.05,
    y: 6.42,
    w: 8,
    h: 0.85,
    margin: 0,
    fontFace: F.body,
    fontSize: 17,
    color: C.mid,
    breakLine: false,
    fit: "shrink",
  });
  addNotes(
    slide,
    "Open by telling the audience that this session will build a working agent around a familiar workplace technology problem. The theory section provides only the mental model needed to judge the live build.",
    "20 seconds.",
    '"Before we build anything, a quick introduction and one sentence on why agents matter now."'
  );
}

function addSlide2() {
  const slide = pptx.addSlide();
  slide.background = { color: C.offWhite };
  addMicrosoftLogo(slide, 0.75, 0.48, 1.02, false);
  slide.addShape(S.rect, {
    x: 7.72,
    y: 0,
    w: 5.613,
    h: 7.5,
    fill: { color: C.graphite },
    line: { color: C.graphite, transparency: 100 },
  });
  slide.addShape(S.ellipse, {
    x: 8.45,
    y: 1.58,
    w: 4.35,
    h: 4.35,
    fill: { color: C.paper },
    line: { color: C.paper, transparency: 100 },
  });
  slide.addImage({
    path: HEADSHOT,
    x: 8.45,
    y: 1.58,
    w: 4.35,
    h: 4.35,
    rounding: true,
    altText: "Portrait of Konstantin Fukszon",
  });
  slide.addText("Konstantin Fukszon", {
    x: 0.78,
    y: 1.9,
    w: 6.4,
    h: 0.72,
    margin: 0,
    fontFace: F.head,
    fontSize: 36,
    bold: true,
    color: C.ink,
    fit: "shrink",
  });
  slide.addShape(S.rect, {
    x: 0.82,
    y: 2.78,
    w: 0.65,
    h: 0.08,
    fill: { color: C.blue },
    line: { color: C.blue, transparency: 100 },
  });
  slide.addText(
    "Cloud Solution Architect at Microsoft\nPower Platform and AI Agents\nCopilot Studio | Microsoft Foundry | GitHub Copilot",
    {
      x: 0.82,
      y: 3.08,
      w: 6.25,
      h: 1.55,
      margin: 0,
      fontFace: F.body,
      fontSize: 19,
      color: C.graphite2,
      breakLine: false,
      fit: "shrink",
      paraSpaceAfterPt: 9,
    }
  );
  addNotes(
    slide,
    "Keep the introduction brief. Emphasize hands-on work across low-code and pro-code agent development and transition directly to the practical problem.",
    "40 seconds.",
    '"The important change is not that AI can say more. It is that we increasingly expect it to help complete work."'
  );
}

function addSlide3() {
  const slide = pptx.addSlide();
  slide.background = { color: C.graphite };
  slide.addShape(S.rect, {
    x: 0,
    y: 0,
    w: 5.6,
    h: 7.5,
    fill: { color: C.graphite },
    line: { color: C.graphite, transparency: 100 },
  });
  addPhoto(slide, IMG.gate, 5.6, 0, 7.733, 7.5, "Droid pausing before a glowing approval threshold");
  slide.addShape(S.rect, {
    x: 0.78,
    y: 2.55,
    w: 0.09,
    h: 2.15,
    fill: { color: C.blue },
    line: { color: C.blue, transparency: 100 },
  });
  slide.addText("AI has learned to answer.", {
    x: 1.05,
    y: 2.35,
    w: 4.35,
    h: 1.05,
    margin: 0,
    fontFace: F.head,
    fontSize: 27,
    bold: true,
    color: C.paper,
    fit: "shrink",
    valign: "mid",
  });
  slide.addText("The next challenge is helping it act reliably.", {
    x: 1.05,
    y: 3.45,
    w: 4.35,
    h: 1.3,
    margin: 0,
    fontFace: F.head,
    fontSize: 27,
    bold: true,
    color: C.yellow,
    fit: "shrink",
    valign: "mid",
  });
  addNotes(
    slide,
    "Explain that language generation alone does not complete business work. Reliable action requires context, tools, deterministic execution for known steps, and controls around consequential changes.",
    "60 seconds.",
    '"That does not mean every automation should become an agent. We still need to choose the right execution model."',
    [
      "https://learn.microsoft.com/microsoft-copilot-studio/fundamentals-what-is-copilot-studio#what-you-can-build",
      "https://learn.microsoft.com/microsoft-copilot-studio/harnesses-overview",
    ]
  );
}

function addSlide4() {
  const slide = pptx.addSlide();
  slide.background = { color: C.offWhite };
  addTitleText(slide, "Choose the Right Execution Model");

  const panelW = 3.73;
  const gap = 0.25;
  const lanes = [
    {
      x: 0.82,
      image: IMG.chatbot,
      color: C.blue,
      title: "Chatbot",
      desc: "Answers known questions",
    },
    {
      x: 0.82 + panelW + gap,
      image: IMG.workflow,
      color: C.green,
      title: "Workflow",
      desc: "Executes a known path",
    },
    {
      x: 0.82 + (panelW + gap) * 2,
      image: IMG.agent,
      color: "C77E00",
      title: "Agent",
      desc: "Pursues a goal when the path may change",
    },
  ];

  lanes.forEach((lane) => {
    addPhoto(slide, lane.image, lane.x, 1.32, panelW, 3.55, `${lane.title} illustration`);
    slide.addShape(S.rect, {
      x: lane.x,
      y: 5.0,
      w: 0.55,
      h: 0.07,
      fill: { color: lane.color },
      line: { color: lane.color, transparency: 100 },
    });
    slide.addText(lane.title, {
      x: lane.x,
      y: 5.14,
      w: panelW,
      h: 0.44,
      margin: 0,
      fontFace: F.head,
      fontSize: 21,
      bold: true,
      color: lane.color,
      fit: "shrink",
    });
    slide.addText(lane.desc, {
      x: lane.x,
      y: 5.58,
      w: panelW,
      h: 0.7,
      margin: 0,
      fontFace: F.body,
      fontSize: 15,
      color: C.graphite2,
      fit: "shrink",
      valign: "top",
    });
  });

  slide.addShape(S.rect, {
    x: 0.82,
    y: 6.55,
    w: 11.7,
    h: 0.72,
    fill: { color: C.ink },
    line: { color: C.ink, transparency: 100 },
  });
  slide.addText("Agents complement workflows; they do not replace them.", {
    x: 0.98,
    y: 6.55,
    w: 11.38,
    h: 0.72,
    margin: 0,
    fontFace: F.head,
    fontSize: 20,
    bold: true,
    color: C.paper,
    align: "center",
    valign: "mid",
    fit: "shrink",
  });
  addNotes(
    slide,
    "Use a chatbot when the primary problem is accessing known answers. Use a workflow when the path is known and repeatability matters. Use an agent when the goal is clear but the path depends on context. Most valuable enterprise solutions combine these modes.",
    "90 seconds.",
    '"So what tells us that a problem actually deserves an agent?"',
    [
      "https://learn.microsoft.com/microsoft-copilot-studio/fundamentals-what-is-copilot-studio#what-you-can-build",
      "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/flows-overview",
      "https://learn.microsoft.com/microsoft-copilot-studio/harnesses-overview",
    ]
  );
}

function addSlide5() {
  const slide = pptx.addSlide();
  slide.background = { color: C.graphite };
  addPhoto(slide, IMG.crossroads, 0, 0, 13.333, 7.5, "Droid at a four-way junction with four signal beacons");

  slide.addShape(S.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.98,
    fill: { color: C.graphite, transparency: 35 },
    line: { color: C.graphite, transparency: 100 },
  });
  addTitleText(slide, "Where Agents Earn Their Place", C.paper);

  const chipW = 3.75;
  const chipH = 1.02;
  addChip(slide, 0.75, 1.35, chipW, chipH, C.blue, "Context is fragmented across systems");
  addChip(slide, 13.333 - 0.75 - chipW, 1.35, chipW, chipH, C.yellow, "The path changes from case to case");
  addChip(slide, 0.75, 4.55, chipW, chipH, C.red, "Progress requires judgment");
  addChip(slide, 13.333 - 0.75 - chipW, 4.55, chipW, chipH, C.green, "Success can be measured by completed work");

  slide.addShape(S.rect, {
    x: 0,
    y: 6.35,
    w: 13.333,
    h: 1.15,
    fill: { color: C.graphite, transparency: 12 },
    line: { color: C.graphite, transparency: 100 },
  });
  slide.addText("Use an agent when the objective is clear, but the path is not.", {
    x: 0.9,
    y: 6.35,
    w: 11.53,
    h: 1.15,
    margin: 0,
    fontFace: F.head,
    fontSize: 24,
    bold: true,
    color: C.yellow,
    align: "center",
    valign: "mid",
    fit: "shrink",
  });
  addNotes(
    slide,
    "The four signals are more useful than a generic catalog of agent ideas. A good use case is not merely conversational. It requires the agent to gather context, choose a path, make a bounded judgment, and produce a measurable result.",
    "90 seconds.",
    '"Our demonstration starts with a problem that has all four characteristics."'
  );
}

function addSlide6() {
  const slide = pptx.addSlide();
  slide.background = { color: C.graphite };
  addPhoto(slide, IMG.controlRoom, 0, 0, 13.333, 7.5, "Droid monitoring escalating alerts in a control room");

  slide.addShape(S.rect, {
    x: 0.55,
    y: 0.5,
    w: 6.1,
    h: 4.55,
    fill: { color: C.graphite, transparency: 20 },
    line: { color: C.graphite, transparency: 100 },
  });
  slide.addText("Today's Enterprise Challenge", {
    x: 0.85,
    y: 0.68,
    w: 5.55,
    h: 0.48,
    margin: 0,
    fontFace: F.body,
    fontSize: 15,
    bold: true,
    color: C.mid,
    fit: "shrink",
  });
  slide.addText("Teams meetings are failing after a client update.", {
    x: 0.85,
    y: 1.14,
    w: 5.55,
    h: 0.85,
    margin: 0,
    fontFace: F.head,
    fontSize: 24,
    bold: true,
    color: C.red,
    fit: "shrink",
  });
  slide.addText("The evidence is fragmented across:", {
    x: 0.85,
    y: 2.02,
    w: 5.55,
    h: 0.4,
    margin: 0,
    fontFace: F.body,
    fontSize: 15,
    color: C.offWhite,
  });

  const sources = [
    { text: "Support tickets", color: C.red },
    { text: "Microsoft 365 service health", color: C.green },
    { text: "Client rollout and device data", color: C.blue },
    { text: "Known-issue guidance", color: C.yellow },
  ];
  sources.forEach((source, index) => {
    const y = 2.55 + index * 0.53;
    slide.addShape(S.rect, {
      x: 0.85,
      y: y + 0.09,
      w: 0.3,
      h: 0.1,
      fill: { color: source.color },
      line: { color: source.color, transparency: 100 },
    });
    slide.addText(source.text, {
      x: 1.32,
      y,
      w: 4.9,
      h: 0.4,
      margin: 0,
      fontFace: F.body,
      fontSize: 16,
      bold: true,
      color: C.paper,
      fit: "shrink",
      valign: "mid",
    });
  });

  slide.addShape(S.rect, {
    x: 0,
    y: 6.35,
    w: 13.333,
    h: 1.15,
    fill: { color: C.graphite, transparency: 12 },
    line: { color: C.graphite, transparency: 100 },
  });
  slide.addText("Is this isolated disruption or an emerging enterprise incident?", {
    x: 0.9,
    y: 6.35,
    w: 11.53,
    h: 1.15,
    margin: 0,
    fontFace: F.head,
    fontSize: 22,
    bold: true,
    color: C.paper,
    align: "center",
    valign: "mid",
    fit: "shrink",
  });
  addNotes(
    slide,
    "Frame the problem as enterprise incident coordination, not merely technical diagnosis. The agent must determine scope, correlate timing and versions, distinguish service-side from client-side failure, and prepare the next action.\n\nThe systems shown are conceptual enterprise sources. The demo implementation may use controlled synthetic equivalents when the corresponding external products are unavailable in the demo tenant.",
    "90 seconds.",
    '"To handle this safely, the agent needs an operating model that makes control explicit."'
  );
}

function addLine(slide, x, y, w, h, line) {
  slide.addShape(S.line, {
    x: w < 0 ? x + w : x,
    y: h < 0 ? y + h : y,
    w: Math.abs(w),
    h: Math.abs(h),
    flipH: w < 0,
    flipV: h < 0,
    line,
  });
}

function addArrow(slide, x, y, w, h, color, width = 3) {
  addLine(slide, x, y, w, h, { color, width, endArrowType: "triangle" });
}

function addRoleBullet(slide, x, y, label, text, color) {
  slide.addShape(S.rect, {
    x,
    y: y + 0.08,
    w: 0.22,
    h: 0.22,
    fill: { color },
    line: { color, transparency: 100 },
  });
  slide.addText([{ text: `${label}: `, options: { bold: true } }, { text }], {
    x: x + 0.35,
    y,
    w: 4.25,
    h: 0.5,
    margin: 0,
    fontFace: F.body,
    fontSize: 16,
    color: C.ink,
    breakLine: false,
    fit: "shrink",
  });
}

function addSlide7() {
  const slide = pptx.addSlide();
  slide.background = { color: C.offWhite };
  addTitleText(slide, "From Signals to Controlled Action");

  const centerX = 3.53;
  const centerY = 3.7;
  const radiusX = 2.3;
  const radiusY = 1.85;
  const steps = ["Observe", "Reason", "Propose", "Approve", "Act", "Learn"];
  const colors = [C.blue, "C77E00", "C77E00", C.red, C.green, C.blue];
  const nodePositions = [];

  steps.forEach((step, index) => {
    const angle = ((-90 + index * 60) * Math.PI) / 180;
    const x = centerX + Math.cos(angle) * radiusX;
    const y = centerY + Math.sin(angle) * radiusY;
    nodePositions.push({ x, y });
    slide.addShape(S.roundRect, {
      x: x - 0.58,
      y: y - 0.32,
      w: 1.16,
      h: 0.64,
      rectRadius: 0.32,
      fill: { color: colors[index] },
      line: { color: colors[index], transparency: 100 },
    });
    slide.addText(step, {
      x: x - 0.58,
      y: y - 0.32,
      w: 1.16,
      h: 0.64,
      margin: 0,
      fontFace: F.body,
      fontSize: 14,
      bold: true,
      color: step === "Reason" || step === "Propose" ? C.ink : C.paper,
      align: "center",
      valign: "mid",
      fit: "shrink",
    });
  });

  nodePositions.forEach((position, index) => {
    const next = nodePositions[(index + 1) % nodePositions.length];
    const dx = next.x - position.x;
    const dy = next.y - position.y;
    const len = Math.hypot(dx, dy);
    const shrink = 0.4 / len;
    addArrow(
      slide,
      position.x + dx * shrink,
      position.y + dy * shrink,
      dx * (1 - 2 * shrink),
      dy * (1 - 2 * shrink),
      colors[index],
      2.6
    );
  });

  slide.addShape(S.ellipse, {
    x: centerX - 0.85,
    y: centerY - 0.85,
    w: 1.7,
    h: 1.7,
    fill: { color: C.paper },
    line: { color: C.graphite, width: 2.4 },
  });
  slide.addImage({
    path: IMG.anchor,
    x: centerX - 0.78,
    y: centerY - 0.78,
    w: 1.56,
    h: 1.56,
    rounding: true,
    sizing: { type: "cover", w: 1.56, h: 1.56 },
    altText: "Close-up portrait of the droid, contemplative",
  });

  addRoleBullet(slide, 7.22, 1.85, "Agent", "gathers evidence, reasons and recommends", "C77E00");
  addRoleBullet(slide, 7.22, 2.63, "Human", "authorizes consequential action", C.red);
  addRoleBullet(slide, 7.22, 3.41, "Workflow", "executes the approved steps reliably", C.green);
  addRoleBullet(slide, 7.22, 4.19, "Feedback", "improves instructions, tools and evaluation", C.blue);

  slide.addShape(S.rect, {
    x: 0.82,
    y: 6.55,
    w: 11.7,
    h: 0.72,
    fill: { color: C.ink },
    line: { color: C.ink, transparency: 100 },
  });
  slide.addText("Autonomy should expand only where evidence and controls justify it.", {
    x: 0.98,
    y: 6.55,
    w: 11.38,
    h: 0.72,
    margin: 0,
    fontFace: F.head,
    fontSize: 19,
    bold: true,
    color: C.paper,
    align: "center",
    valign: "mid",
    fit: "shrink",
  });
  slide.addText("Observe -> Reason -> Propose -> Approve -> Act -> Learn", {
    x: 1.0,
    y: 6.02,
    w: 5.0,
    h: 0.36,
    margin: 0,
    fontFace: F.body,
    fontSize: 13,
    bold: true,
    color: C.graphite2,
    align: "center",
    fit: "shrink",
  });
  addNotes(
    slide,
    "The agent can investigate broadly and recommend quickly, but a workflow should execute known operational steps. Human approval is appropriate where incorrect execution has material impact. Over time, evaluation evidence may justify changing that boundary.",
    "2 minutes.",
    '"That operating model maps directly to a three-layer architecture."',
    [
      "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/overview",
      "https://learn.microsoft.com/microsoft-copilot-studio/workflows-experience/flows-overview",
    ]
  );
}

function addSlide8() {
  const slide = pptx.addSlide();
  slide.background = { color: C.offWhite };
  addTitleText(slide, "Target Architecture");

  addPhoto(slide, IMG.accent, 10.35, 1.32, 2.2, 5.25, "Droid's hand resting at a glowing archway threshold");

  const layers = [
    {
      y: 1.32,
      h: 1.62,
      fill: C.graphite,
      title: "Reasoning",
      body: "Copilot Studio agent\nInstructions | skills | decision policy",
      titleColor: C.yellow,
      bodyColor: C.paper,
    },
    {
      y: 3.08,
      h: 1.5,
      fill: C.paper,
      title: "Grounding and tools",
      body: "Service health | support tickets | device data | operational guidance",
      titleColor: C.blue,
      bodyColor: C.ink,
    },
    {
      y: 4.72,
      h: 1.5,
      fill: C.mist,
      title: "Controlled execution",
      body: "Human approval | incident workflow | Teams communication",
      titleColor: C.green,
      bodyColor: C.ink,
    },
  ];

  layers.forEach((layer) => {
    slide.addShape(S.rect, {
      x: 0.82,
      y: layer.y,
      w: 9.28,
      h: layer.h,
      fill: { color: layer.fill },
      line: { color: layer.fill === C.paper ? C.mist : layer.fill, transparency: layer.fill === C.paper ? 0 : 100, width: layer.fill === C.paper ? 1.5 : 0 },
    });
    slide.addText(layer.title, {
      x: 1.22,
      y: layer.y + 0.28,
      w: 2.15,
      h: 0.4,
      margin: 0,
      fontFace: F.head,
      fontSize: 20,
      bold: true,
      color: layer.titleColor,
      fit: "shrink",
    });
    slide.addText(layer.body, {
      x: 4.0,
      y: layer.y + 0.25,
      w: 5.98,
      h: layer.h - 0.48,
      margin: 0,
      fontFace: F.body,
      fontSize: 16,
      color: layer.bodyColor,
      fit: "shrink",
      valign: "mid",
      breakLine: false,
    });
  });

  // Connector gutter sits in the gap between the title and body columns so it never crosses text.
  addArrow(slide, 3.68, 3.05, 0, -1.5, C.blue, 3);
  addArrow(slide, 3.68, 4.7, 0, 1.55, C.green, 3);
  slide.addShape(S.diamond, {
    x: 3.28,
    y: 4.36,
    w: 0.8,
    h: 0.72,
    fill: { color: C.red },
    line: { color: C.red, transparency: 100 },
  });
  slide.addText("Approve", {
    x: 3.13,
    y: 4.36,
    w: 1.1,
    h: 0.72,
    margin: 0,
    fontFace: F.body,
    fontSize: 11,
    bold: true,
    color: C.paper,
    align: "center",
    valign: "mid",
    fit: "shrink",
  });

  slide.addShape(S.rect, {
    x: 0.82,
    y: 6.55,
    w: 11.73,
    h: 0.72,
    fill: { color: C.ink },
    line: { color: C.ink, transparency: 100 },
  });
  slide.addText("Reason broadly. Execute narrowly.", {
    x: 0.98,
    y: 6.55,
    w: 11.41,
    h: 0.72,
    margin: 0,
    fontFace: F.head,
    fontSize: 21,
    bold: true,
    color: C.paper,
    align: "center",
    valign: "mid",
    fit: "shrink",
  });
  addNotes(
    slide,
    "The reasoning layer interprets the request and selects tools. The grounding layer provides evidence and reusable capabilities. The execution layer contains deterministic, auditable actions. In the demo tenant, unavailable external systems can be represented by controlled synthetic data exposed through a small custom integration.",
    "2 minutes.",
    '"Now we can define exactly what success looks like for the live build."',
    [
      "https://learn.microsoft.com/microsoft-copilot-studio/harnesses-overview",
      "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/tools-available",
      "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/tools-add-workflow",
    ]
  );
}

function addSlide9() {
  const slide = pptx.addSlide();
  slide.background = { color: C.graphite };
  addPhoto(slide, IMG.package, 0, 0, 5.6, 7.5, "Droid presenting a glowing support-triage package");
  slide.addShape(S.rect, {
    x: 5.6,
    y: 0,
    w: 7.733,
    h: 7.5,
    fill: { color: C.graphite },
    line: { color: C.graphite, transparency: 100 },
  });

  slide.addText("What We Will Build", {
    x: 5.95,
    y: 0.55,
    w: 7.0,
    h: 0.62,
    margin: 0,
    fontFace: F.head,
    fontSize: 30,
    bold: true,
    color: C.paper,
    fit: "shrink",
  });
  slide.addText("Workplace Support Triage Agent", {
    x: 5.95,
    y: 1.28,
    w: 7.0,
    h: 0.5,
    margin: 0,
    fontFace: F.head,
    fontSize: 22,
    bold: true,
    color: C.yellow,
    fit: "shrink",
  });
  slide.addText("GitHub Issues stands in for enterprise ITSM. We will:", {
    x: 5.95,
    y: 1.86,
    w: 7.0,
    h: 0.4,
    margin: 0,
    fontFace: F.body,
    fontSize: 15,
    color: C.mist,
  });

  const steps = [
    { text: "Set role and boundaries with instructions", color: C.yellow, numberColor: C.ink },
    { text: "Read live tickets through GitHub MCP", color: C.blue, numberColor: C.paper },
    { text: "Ground triage in the VPN guide + skill", color: C.blue, numberColor: C.paper },
    { text: "Confirm the proposed ticket update", color: C.red, numberColor: C.paper },
    { text: "Run workflow: label, assign, notify Teams", color: C.green, numberColor: C.paper },
  ];
  steps.forEach((step, index) => {
    const y = 2.4 + index * 0.63;
    slide.addShape(S.rect, {
      x: 5.95,
      y: y + 0.04,
      w: 0.4,
      h: 0.4,
      fill: { color: step.color },
      line: { color: step.color, transparency: 100 },
    });
    slide.addText(String(index + 1), {
      x: 5.95,
      y: y + 0.04,
      w: 0.4,
      h: 0.4,
      margin: 0,
      fontFace: F.body,
      fontSize: 15,
      bold: true,
      color: step.numberColor,
      align: "center",
      valign: "mid",
    });
    slide.addText(step.text, {
      x: 6.5,
      y,
      w: 6.4,
      h: 0.48,
      margin: 0,
      fontFace: F.body,
      fontSize: 16,
      color: C.paper,
      fit: "shrink",
      valign: "mid",
    });
  });

  slide.addShape(S.rect, {
    x: 5.6,
    y: 6.35,
    w: 7.733,
    h: 1.15,
    fill: { color: C.green, transparency: 12 },
    line: { color: C.green, transparency: 100 },
  });
  slide.addText("Outcome: a raw support request becomes an assigned, actionable ticket.", {
    x: 5.85,
    y: 6.35,
    w: 7.28,
    h: 1.15,
    margin: 0,
    fontFace: F.head,
    fontSize: 19,
    bold: true,
    color: C.paper,
    align: "center",
    valign: "mid",
    fit: "shrink",
  });
  addNotes(
    slide,
    "Slide 8 showed the reusable architecture; this is its concrete implementation. We will create the Copilot Studio agent manually and add one capability at a time: instructions, the prepared GitHub MCP connection, the VPN Troubleshooting Guide, one triage skill, conversational confirmation, and a prepared workflow. GitHub Issues is a lightweight stand-in for an enterprise ITSM platform. The GitHub data, authenticated connections, workflow, assignee, and Teams destination are prepared beforehand so the live build stays focused on agent composition. The final workflow applies labels, adds the triage comment, assigns the ticket, and notifies Teams.",
    "60 seconds.",
    'Switch directly to the live authoring environment: "Let\'s build it, one capability at a time."'
  );
}

async function buildDeck() {
  const builders = [
    addSlide1,
    addSlide2,
    addSlide3,
    addSlide4,
    addSlide5,
    addSlide6,
    addSlide7,
    addSlide8,
    addSlide9,
  ];
  const requestedSlide = Number.parseInt(process.env.SLIDE_NUMBER ?? "0", 10);
  const requestedCount = Number.parseInt(process.env.SLIDE_COUNT ?? "9", 10);
  const slideCount = Math.min(Math.max(requestedCount, 1), builders.length);

  if (requestedSlide >= 1 && requestedSlide <= builders.length) {
    builders[requestedSlide - 1]();
  } else {
    builders.slice(0, slideCount).forEach((builder) => builder());
  }
  await pptx.writeFile({ fileName: OUTPUT });
}

buildDeck().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
