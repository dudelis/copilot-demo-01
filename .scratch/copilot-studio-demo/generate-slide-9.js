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
pptx.subject = "Fresenius Symposium - Workplace Support Triage Agent";
pptx.title = "What We Will Build";
pptx.lang = "en-US";
pptx.defineLayout({ name: "WIDE", width: 13.333, height: 7.5 });
pptx.layout = "WIDE";
pptx.theme = {
  headFontFace: "Aptos Display",
  bodyFontFace: "Aptos",
  lang: "en-US",
};

const outputPath = path.join(__dirname, "slide-9-what-we-will-build.pptx");
const photoPath = path.join(
  __dirname,
  "..",
  "theoretical-slides",
  "images",
  "09-package.png",
);

const colors = {
  graphite: "202124",
  white: "FFFFFF",
  muted: "D7D7D7",
  yellow: "FFB900",
  blue: "00A4EF",
  red: "F25022",
  green: "7FBA00",
  greenTint: "315C16",
};

const fonts = {
  heading: "Aptos Display",
  body: "Aptos",
};

const buildSteps = [
  { number: "1", label: "Set role and boundaries with instructions", color: colors.yellow },
  { number: "2", label: "Read live tickets through GitHub MCP", color: colors.blue },
  { number: "3", label: "Ground triage in the VPN guide + skill", color: colors.blue },
  { number: "4", label: "Confirm the proposed ticket update", color: colors.red },
  {
    number: "5",
    label: "Generate an engineer plan in an inline-agent workflow",
    color: colors.green,
  },
];

const slide = pptx.addSlide();
slide.background = { color: colors.graphite };

slide.addImage({
  path: photoPath,
  x: 0,
  y: 0,
  w: 5.6,
  h: 7.5,
  altText: "A maintenance droid presenting a glowing support-triage package.",
});

slide.addShape(pptx.ShapeType.rect, {
  x: 5.6,
  y: 0,
  w: 7.733,
  h: 7.5,
  fill: { color: colors.graphite },
  line: { color: colors.graphite, transparency: 100 },
});

slide.addText("What We Will Build", {
  x: 6.05,
  y: 0.48,
  w: 6.75,
  h: 0.55,
  margin: 0,
  fontFace: fonts.heading,
  fontSize: 32,
  bold: true,
  color: colors.white,
  fit: "shrink",
});

slide.addText("Workplace Support Triage Agent", {
  x: 6.05,
  y: 1.32,
  w: 6.75,
  h: 0.44,
  margin: 0,
  fontFace: fonts.heading,
  fontSize: 23,
  bold: true,
  color: colors.yellow,
  fit: "shrink",
});

slide.addText("GitHub Issues stands in for enterprise ITSM. We will:", {
  x: 6.05,
  y: 1.91,
  w: 6.75,
  h: 0.34,
  margin: 0,
  fontFace: fonts.body,
  fontSize: 17,
  bold: true,
  color: colors.white,
  fit: "shrink",
});

buildSteps.forEach((step, index) => {
  const y = 2.43 + index * 0.64;
  const rowHeight = index === buildSteps.length - 1 ? 0.72 : 0.5;

  slide.addShape(pptx.ShapeType.rect, {
    x: 6.05,
    y,
    w: 0.48,
    h: 0.48,
    fill: { color: step.color },
    line: { color: step.color, transparency: 100 },
  });
  slide.addText(step.number, {
    x: 6.05,
    y,
    w: 0.48,
    h: 0.48,
    margin: 0,
    fontFace: fonts.body,
    fontSize: 16,
    bold: true,
    align: "center",
    valign: "mid",
    color: colors.graphite,
  });
  slide.addText(step.label, {
    x: 6.72,
    y: y - 0.01,
    w: 6.05,
    h: rowHeight,
    margin: 0,
    fontFace: fonts.body,
    fontSize: 17,
    color: colors.white,
    breakLine: false,
    fit: "shrink",
    valign: "mid",
  });
});

slide.addShape(pptx.ShapeType.rect, {
  x: 5.6,
  y: 6.34,
  w: 7.733,
  h: 1.16,
  fill: { color: colors.greenTint },
  line: { color: colors.greenTint, transparency: 100 },
});
slide.addShape(pptx.ShapeType.rect, {
  x: 5.6,
  y: 6.34,
  w: 0.12,
  h: 1.16,
  fill: { color: colors.green },
  line: { color: colors.green, transparency: 100 },
});
slide.addText("Outcome: a raw support request becomes an assigned, actionable ticket.", {
  x: 6.02,
  y: 6.52,
  w: 6.92,
  h: 0.78,
  margin: 0,
  fontFace: fonts.heading,
  fontSize: 21,
  bold: true,
  align: "center",
  valign: "mid",
  color: colors.white,
  fit: "shrink",
});

slide.addNotes(`
Slide 8 showed the reusable architecture; this is its concrete implementation.

We will build the agent manually, one capability at a time: instructions -> GitHub MCP -> VPN Troubleshooting Guide -> triage skill -> conversational confirmation -> Generate engineer resolution plan.

GitHub Issues is a lightweight stand-in for an enterprise ITSM platform. The data, authenticated connections, workflow, assignee, and Teams destination are prepared beforehand so live time stays focused on agent composition.

After confirmation, the triage skill updates GitHub through MCP and assigns dudelis. Generate engineer resolution plan then runs an isolated inline agent grounded on specialist sources intentionally excluded from the main agent, generates Adaptive Card JSON, and posts the rendered card to Teams.

Timing: 60 seconds.

Transition: "Let's build it, one capability at a time."
`);

pptx.writeFile({ fileName: outputPath }).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});