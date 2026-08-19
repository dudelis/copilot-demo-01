// Exploratory redesign sample — solid imagery + bold type, no dot/line diagrams.
// Run: node sample-v2.js  ->  sample-v2.pptx (slides: 1 = Title, 2 = "AI has learned to answer")
const path = require("path");
const pptxgen = require("pptxgenjs");

const pptx = new pptxgen();
pptx.author = "Konstantin Fukszon";
pptx.company = "Microsoft";
pptx.title = "Sample V2 - Solid Imagery Direction";
pptx.defineLayout({ name: "WIDE", width: 13.333, height: 7.5 });
pptx.layout = "WIDE";

const OUTPUT = path.join(__dirname, "sample-v2.pptx");

const C = {
  graphite: "141416",
  ink: "1F2228",
  offWhite: "F6F4EF",
  paper: "FFFFFF",
  mid: "8A8D92",
  imgPlaceholder: "3A3E45",
  yellow: "FFB900",
  blue: "00A4EF",
};

const F = {
  head: "Aptos Display",
  body: "Aptos",
};

const S = pptx.ShapeType;

// Stand-in for a not-yet-generated hero image: solid panel + centered caption
// naming the prompt, so layout/typography can be judged before real art exists.
function addImagePlaceholder(slide, x, y, w, h, promptLabel) {
  slide.addShape(S.rect, {
    x, y, w, h,
    fill: { color: C.imgPlaceholder },
    line: { color: C.imgPlaceholder, transparency: 100 },
  });
  slide.addText(`GENERATED IMAGE\n${promptLabel}`, {
    x: x + 0.3, y: y + h / 2 - 0.5, w: w - 0.6, h: 1,
    margin: 0,
    fontFace: F.body,
    fontSize: 12,
    italic: true,
    color: C.mid,
    align: "center",
    valign: "mid",
    fit: "shrink",
  });
}

function addMicrosoftLogo(slide, x, y, dark = false) {
  const size = 0.15;
  const gap = 0.03;
  [C.blue, "7FBA00", "F25022", C.yellow].forEach((color, index) => {
    // order irrelevant for a small mark; real deck keeps brand order
  });
  ["F25022", "7FBA00", "00A4EF", "FFB900"].forEach((color, index) => {
    slide.addShape(S.rect, {
      x: x + (index % 2) * (size + gap),
      y: y + Math.floor(index / 2) * (size + gap),
      w: size, h: size,
      fill: { color },
      line: { color, transparency: 100 },
    });
  });
  slide.addText("Microsoft", {
    x: x + 0.38, y: y - 0.01, w: 1.0, h: 0.34,
    margin: 0,
    fontFace: F.body,
    fontSize: 12,
    color: dark ? C.offWhite : C.ink,
  });
}

function addSlideTitle() {
  const slide = pptx.addSlide();
  slide.background = { color: C.graphite };

  // Full-bleed hero image
  addImagePlaceholder(
    slide, 0, 0, 13.333, 7.5,
    "Prompt A - Title hero (see chat for full prompt)"
  );

  // Solid dark scrim block (not a gradient hack, just a legible ground for type)
  slide.addShape(S.rect, {
    x: 0, y: 4.55, w: 13.333, h: 2.95,
    fill: { color: C.graphite, transparency: 18 },
    line: { color: C.graphite, transparency: 100 },
  });

  addMicrosoftLogo(slide, 11.9, 0.5, true);

  slide.addShape(S.rect, {
    x: 0.78, y: 4.95, w: 0.09, h: 1.55,
    fill: { color: C.yellow },
    line: { color: C.yellow, transparency: 100 },
  });

  slide.addText("AI Agents in Practice", {
    x: 1.05, y: 4.85, w: 10.8, h: 0.9,
    margin: 0,
    fontFace: F.head,
    fontSize: 44,
    bold: true,
    color: C.paper,
    fit: "shrink",
  });
  slide.addText("From Enterprise Challenge to Working Agent", {
    x: 1.05, y: 5.62, w: 10.8, h: 0.6,
    margin: 0,
    fontFace: F.head,
    fontSize: 26,
    bold: false,
    color: C.yellow,
    fit: "shrink",
  });
  slide.addText("Konstantin Fukszon  |  Cloud Solution Architect, Microsoft", {
    x: 1.05, y: 6.42, w: 10.8, h: 0.5,
    margin: 0,
    fontFace: F.body,
    fontSize: 17,
    color: C.mid,
    fit: "shrink",
  });

  slide.addNotes("SAMPLE SLIDE for design review — not final content pacing.");
}

function addSlideThree() {
  const slide = pptx.addSlide();
  slide.background = { color: C.graphite };

  // Left: bold type panel. Right: full-bleed hero image.
  slide.addShape(S.rect, {
    x: 0, y: 0, w: 5.6, h: 7.5,
    fill: { color: C.graphite },
    line: { color: C.graphite, transparency: 100 },
  });
  addImagePlaceholder(
    slide, 5.6, 0, 7.733, 7.5,
    "Prompt B - Approval-gate hero (see chat for full prompt)"
  );

  slide.addShape(S.rect, {
    x: 0.78, y: 2.55, w: 0.09, h: 2.15,
    fill: { color: C.blue },
    line: { color: C.blue, transparency: 100 },
  });
  slide.addText("AI has learned to answer.", {
    x: 1.05, y: 2.35, w: 4.35, h: 1.05,
    margin: 0,
    fontFace: F.head,
    fontSize: 27,
    bold: true,
    color: C.paper,
    fit: "shrink",
    valign: "mid",
  });
  slide.addText("The next challenge is helping it act reliably.", {
    x: 1.05, y: 3.45, w: 4.35, h: 1.3,
    margin: 0,
    fontFace: F.head,
    fontSize: 27,
    bold: true,
    color: C.yellow,
    fit: "shrink",
    valign: "mid",
  });

  slide.addNotes("SAMPLE SLIDE for design review — not final content pacing.");
}

addSlideTitle();
addSlideThree();
pptx.writeFile({ fileName: OUTPUT }).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
