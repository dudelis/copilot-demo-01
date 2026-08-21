const path = require("path");
const pptxgen = require(path.join(
  __dirname,
  "..",
  "theoretical-slides",
  "node_modules",
  "pptxgenjs",
));

const pptx = new pptxgen();
pptx.author = "Konstantin Fukszon";
pptx.company = "Microsoft";
pptx.subject = "Fresenius Symposium - Target Architecture";
pptx.title = "Target Architecture";
pptx.lang = "en-US";
pptx.defineLayout({ name: "WIDE", width: 13.333, height: 7.5 });
pptx.layout = "WIDE";
pptx.theme = {
  headFontFace: "Aptos Display",
  bodyFontFace: "Aptos",
  lang: "en-US",
};

const outputPath = path.join(__dirname, "slide-8-target-architecture.pptx");

const colors = {
  bg: "F6F4EF",          // Warm off-white
  cardBg: "FFFFFF",      // Pure white card surface
  cardBorder: "E2DFD7",  // Subtle border
  ink: "141416",         // Dark typography
  graphite: "202124",    // Dark card background
  midGray: "6E727A",     // Muted subtitle
  chipBg: "F0EDE6",      // Light chip background
  yellow: "FFB900",      // Reasoning accent
  yellowDark: "B27D00",  // Dark yellow for text on white
  blue: "00A4EF",        // Grounding accent
  blueDark: "0078D4",    // Dark blue for text on white
  red: "F25022",         // Human Approval gate
  green: "7FBA00",       // Controlled Execution accent
  greenDark: "107C41",   // Dark green for text on white
  white: "FFFFFF",
};

const fonts = {
  heading: "Aptos Display",
  body: "Aptos",
};

const slide = pptx.addSlide();
slide.background = { color: colors.bg };

// -------------------------------------------------------------
// Title & Category Header
// -------------------------------------------------------------
slide.addText("Target Architecture", {
  x: 0.8,
  y: 0.45,
  w: 6.5,
  h: 0.55,
  margin: 0,
  fontFace: fonts.heading,
  fontSize: 32,
  bold: true,
  color: colors.ink,
  fit: "shrink",
});

slide.addText("A repeatable blueprint for reliable enterprise agents", {
  x: 0.8,
  y: 1.02,
  w: 7.5,
  h: 0.35,
  margin: 0,
  fontFace: fonts.body,
  fontSize: 16,
  color: colors.midGray,
  fit: "shrink",
});

// -------------------------------------------------------------
// 3 Architecture Pillars (Pillar 1: Grounding, Pillar 2: Reasoning, Pillar 3: Execution)
// -------------------------------------------------------------

const pillarY = 1.48;
const pillarH = 4.75;
const colW = 3.55;
const gap = 0.52; // space between pillars for connection badges

const col1X = 0.8;
const col2X = col1X + colW + gap; // 4.87
const col3X = col2X + colW + gap; // 8.94

// =============================================================
// PILLAR 1: Grounding and tools (Inputs & Evidence)
// =============================================================
// Outer Card
slide.addShape(pptx.ShapeType.rect, {
  x: col1X,
  y: pillarY,
  w: colW,
  h: pillarH,
  fill: { color: colors.cardBg },
  line: { color: colors.cardBorder, width: 1.5 },
});
// Top Color Accent Bar
slide.addShape(pptx.ShapeType.rect, {
  x: col1X,
  y: pillarY,
  w: colW,
  h: 0.1,
  fill: { color: colors.blue },
  line: { color: colors.blue, transparency: 100 },
});
// Pillar Category / Role Label
slide.addText("GROUNDING & TOOLS", {
  x: col1X + 0.25,
  y: pillarY + 0.22,
  w: colW - 0.5,
  h: 0.28,
  margin: 0,
  fontFace: fonts.body,
  fontSize: 12,
  bold: true,
  color: colors.blueDark,
  charSpacing: 2,
});
// Pillar Main Title
slide.addText("Evidence & Capabilities", {
  x: col1X + 0.25,
  y: pillarY + 0.48,
  w: colW - 0.5,
  h: 0.38,
  margin: 0,
  fontFace: fonts.heading,
  fontSize: 21,
  bold: true,
  color: colors.ink,
});
// Subtitle / Purpose
slide.addText("Supplies verified context and signals without making decisions", {
  x: col1X + 0.25,
  y: pillarY + 0.88,
  w: colW - 0.5,
  h: 0.45,
  margin: 0,
  fontFace: fonts.body,
  fontSize: 13,
  color: colors.midGray,
});

// 4 Feature Chips in Pillar 1
const p1Chips = [
  { title: "Service health", desc: "Outages, tenant events & telemetry" },
  { title: "Support tickets", desc: "Live issue context (ITSM / GitHub)" },
  { title: "Device & client data", desc: "Rollout state & versions" },
  { title: "Operational guidance", desc: "Approved knowledge (e.g. VPN guide)" },
];

p1Chips.forEach((chip, i) => {
  const chipY = pillarY + 1.45 + i * 0.76;
  slide.addShape(pptx.ShapeType.rect, {
    x: col1X + 0.2,
    y: chipY,
    w: colW - 0.4,
    h: 0.66,
    fill: { color: colors.chipBg },
    line: { color: colors.cardBorder, width: 1 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: col1X + 0.2,
    y: chipY,
    w: 0.06,
    h: 0.66,
    fill: { color: colors.blue },
    line: { color: colors.blue, transparency: 100 },
  });
  slide.addText(chip.title, {
    x: col1X + 0.36,
    y: chipY + 0.08,
    w: colW - 0.6,
    h: 0.26,
    margin: 0,
    fontFace: fonts.heading,
    fontSize: 14,
    bold: true,
    color: colors.ink,
  });
  slide.addText(chip.desc, {
    x: col1X + 0.36,
    y: chipY + 0.34,
    w: colW - 0.6,
    h: 0.24,
    margin: 0,
    fontFace: fonts.body,
    fontSize: 11,
    color: colors.midGray,
  });
});

// -------------------------------------------------------------
// Connector Bridge 1: Evidence flows from Grounding (Pillar 1) -> Reasoning (Pillar 2)
// -------------------------------------------------------------
const bridge1CenterY = pillarY + 2.5;
slide.addShape(pptx.ShapeType.line, {
  x: col1X + colW + 0.05,
  y: bridge1CenterY,
  w: gap - 0.1,
  h: 0,
  line: { color: colors.blueDark, width: 2.5, endArrowType: "triangle" },
});
slide.addText("FEEDS\nCONTEXT", {
  x: col1X + colW,
  y: bridge1CenterY - 0.78,
  w: gap,
  h: 0.7,
  margin: 0,
  fontFace: fonts.body,
  fontSize: 10.5,
  bold: true,
  align: "center",
  valign: "mid",
  color: colors.blueDark,
});

// =============================================================
// PILLAR 2: Reasoning (The Cognitive Agent Core)
// =============================================================
// Outer Card (Graphite dark background for contrast and prominence)
slide.addShape(pptx.ShapeType.rect, {
  x: col2X,
  y: pillarY,
  w: colW,
  h: pillarH,
  fill: { color: colors.graphite },
  line: { color: colors.graphite, transparency: 100 },
});
// Top Color Accent Bar
slide.addShape(pptx.ShapeType.rect, {
  x: col2X,
  y: pillarY,
  w: colW,
  h: 0.1,
  fill: { color: colors.yellow },
  line: { color: colors.yellow, transparency: 100 },
});
// Category Label
slide.addText("REASONING LAYER", {
  x: col2X + 0.25,
  y: pillarY + 0.22,
  w: colW - 0.5,
  h: 0.28,
  margin: 0,
  fontFace: fonts.body,
  fontSize: 12,
  bold: true,
  color: colors.yellow,
  charSpacing: 2,
});
// Pillar Main Title
slide.addText("Copilot Studio Agent", {
  x: col2X + 0.25,
  y: pillarY + 0.48,
  w: colW - 0.5,
  h: 0.38,
  margin: 0,
  fontFace: fonts.heading,
  fontSize: 21,
  bold: true,
  color: colors.white,
});
// Subtitle / Purpose
slide.addText("Interprets ambiguous context, selects tools, and proposes action", {
  x: col2X + 0.25,
  y: pillarY + 0.88,
  w: colW - 0.5,
  h: 0.45,
  margin: 0,
  fontFace: fonts.body,
  fontSize: 13,
  color: "C5C7CC",
});

// 4 Feature Chips in Pillar 2
const p2Chips = [
  { title: "Instructions", desc: "Role, scope, constraints & boundaries" },
  { title: "Skills & Procedures", desc: "Step-by-step diagnostic logic" },
  { title: "Decision policy", desc: "Impact, confidence & priority judgment" },
  { title: "Proposed package", desc: "Synthesizes structured recommendations" },
];

p2Chips.forEach((chip, i) => {
  const chipY = pillarY + 1.45 + i * 0.76;
  slide.addShape(pptx.ShapeType.rect, {
    x: col2X + 0.2,
    y: chipY,
    w: colW - 0.4,
    h: 0.66,
    fill: { color: "2B2E35" },
    line: { color: "3A3E48", width: 1 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: col2X + 0.2,
    y: chipY,
    w: 0.06,
    h: 0.66,
    fill: { color: colors.yellow },
    line: { color: colors.yellow, transparency: 100 },
  });
  slide.addText(chip.title, {
    x: col2X + 0.36,
    y: chipY + 0.08,
    w: colW - 0.6,
    h: 0.26,
    margin: 0,
    fontFace: fonts.heading,
    fontSize: 14,
    bold: true,
    color: colors.white,
  });
  slide.addText(chip.desc, {
    x: col2X + 0.36,
    y: chipY + 0.34,
    w: colW - 0.6,
    h: 0.24,
    margin: 0,
    fontFace: fonts.body,
    fontSize: 11,
    color: "A0A4AD",
  });
});

// -------------------------------------------------------------
// Connector Bridge 2: Reasoning -> Human Control Gate -> Controlled Execution
// -------------------------------------------------------------
const bridge2CenterY = pillarY + 2.5;

// Line from Pillar 2 to Gate
slide.addShape(pptx.ShapeType.line, {
  x: col2X + colW + 0.04,
  y: bridge2CenterY,
  w: (gap - 0.46) / 2,
  h: 0,
  line: { color: colors.red, width: 2.5 },
});

// Human Control Gate Diamond
const gateSize = 0.46;
const gateX = col2X + colW + (gap - gateSize) / 2;
const gateY = bridge2CenterY - gateSize / 2;

slide.addShape(pptx.ShapeType.diamond, {
  x: gateX,
  y: gateY,
  w: gateSize,
  h: gateSize,
  fill: { color: colors.red },
  line: { color: colors.red, transparency: 100 },
});

// Line from Gate to Pillar 3 with Arrow
slide.addShape(pptx.ShapeType.line, {
  x: gateX + gateSize,
  y: bridge2CenterY,
  w: (gap - 0.46) / 2,
  h: 0,
  line: { color: colors.greenDark, width: 2.5, endArrowType: "triangle" },
});

slide.addText("HUMAN\nGATE", {
  x: col2X + colW,
  y: bridge2CenterY - 0.78,
  w: gap,
  h: 0.7,
  margin: 0,
  fontFace: fonts.body,
  fontSize: 10.5,
  bold: true,
  align: "center",
  valign: "mid",
  color: colors.red,
});

slide.addText("Confirm", {
  x: col2X + colW,
  y: bridge2CenterY + 0.32,
  w: gap,
  h: 0.32,
  margin: 0,
  fontFace: fonts.body,
  fontSize: 11,
  bold: true,
  align: "center",
  valign: "mid",
  color: colors.red,
});

// =============================================================
// PILLAR 3: Controlled execution (Outputs & Workflows)
// =============================================================
// Outer Card
slide.addShape(pptx.ShapeType.rect, {
  x: col3X,
  y: pillarY,
  w: colW,
  h: pillarH,
  fill: { color: colors.cardBg },
  line: { color: colors.cardBorder, width: 1.5 },
});
// Top Color Accent Bar
slide.addShape(pptx.ShapeType.rect, {
  x: col3X,
  y: pillarY,
  w: colW,
  h: 0.1,
  fill: { color: colors.green },
  line: { color: colors.green, transparency: 100 },
});
// Category Label
slide.addText("CONTROLLED EXECUTION", {
  x: col3X + 0.25,
  y: pillarY + 0.22,
  w: colW - 0.5,
  h: 0.28,
  margin: 0,
  fontFace: fonts.body,
  fontSize: 12,
  bold: true,
  color: colors.greenDark,
  charSpacing: 2,
});
// Pillar Main Title
slide.addText("Deterministic Action", {
  x: col3X + 0.25,
  y: pillarY + 0.48,
  w: colW - 0.5,
  h: 0.38,
  margin: 0,
  fontFace: fonts.heading,
  fontSize: 21,
  bold: true,
  color: colors.ink,
});
// Subtitle / Purpose
slide.addText("Executes approved changes repeatably with full auditability", {
  x: col3X + 0.25,
  y: pillarY + 0.88,
  w: colW - 0.5,
  h: 0.45,
  margin: 0,
  fontFace: fonts.body,
  fontSize: 13,
  color: colors.midGray,
});

// 4 Feature Chips in Pillar 3
const p3Chips = [
  { title: "Human authorization", desc: "Explicit conversational confirmation" },
  { title: "Ticket record update", desc: "Applies labels, comment & assignment" },
  { title: "Resolution workflow", desc: "Runs isolated inline specialist flow" },
  { title: "Teams communication", desc: "Posts Adaptive Card to engineers" },
];

p3Chips.forEach((chip, i) => {
  const chipY = pillarY + 1.45 + i * 0.76;
  slide.addShape(pptx.ShapeType.rect, {
    x: col3X + 0.2,
    y: chipY,
    w: colW - 0.4,
    h: 0.66,
    fill: { color: colors.chipBg },
    line: { color: colors.cardBorder, width: 1 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: col3X + 0.2,
    y: chipY,
    w: 0.06,
    h: 0.66,
    fill: { color: colors.green },
    line: { color: colors.green, transparency: 100 },
  });
  slide.addText(chip.title, {
    x: col3X + 0.36,
    y: chipY + 0.08,
    w: colW - 0.6,
    h: 0.26,
    margin: 0,
    fontFace: fonts.heading,
    fontSize: 14,
    bold: true,
    color: colors.ink,
  });
  slide.addText(chip.desc, {
    x: col3X + 0.36,
    y: chipY + 0.34,
    w: colW - 0.6,
    h: 0.24,
    margin: 0,
    fontFace: fonts.body,
    fontSize: 11,
    color: colors.midGray,
  });
});

// -------------------------------------------------------------
// Bottom Takeaway Banner (Full width anchor)
// -------------------------------------------------------------
slide.addShape(pptx.ShapeType.rect, {
  x: 0.8,
  y: 6.42,
  w: 11.69,
  h: 0.72,
  fill: { color: colors.ink },
  line: { color: colors.ink, transparency: 100 },
});

slide.addText("Reason broadly. Execute narrowly.", {
  x: 0.95,
  y: 6.42,
  w: 11.39,
  h: 0.72,
  margin: 0,
  fontFace: fonts.heading,
  fontSize: 22,
  bold: true,
  color: colors.white,
  align: "center",
  valign: "mid",
  fit: "shrink",
});

// -------------------------------------------------------------
// Speaker Notes
// -------------------------------------------------------------
slide.addNotes(`
At the grounding and tools layer, the agent receives evidence and capabilities: service health, support tickets, device data, and operational guidance. These sources do not decide what to do; they provide the facts and approved knowledge needed for a decision.

The reasoning layer interprets the request, selects tools and skills, compares the evidence, and prepares a recommendation. This is where adaptability belongs.

After the human approval gate, controlled execution contains the deterministic and auditable actions: update the operational record, run the resolution workflow, and communicate through Teams. The architecture keeps broad reasoning away from an unbounded ability to change systems.

The design principle is simple: reason broadly, execute narrowly.

Timing: 2 minutes.

Transition: "Now we can define exactly what success looks like for the live build."

Sources:
- https://learn.microsoft.com/microsoft-copilot-studio/harnesses-overview
- https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/tools-available
- https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/tools-add-workflow
`);

pptx.writeFile({ fileName: outputPath }).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
