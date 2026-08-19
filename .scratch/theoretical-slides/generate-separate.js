const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const outputDir = path.join(__dirname, "slides");
const filenames = [
  "01-title.pptx",
  "02-about-me.pptx",
  "03-why-we-are-here.pptx",
  "04-choose-the-right-execution-model.pptx",
  "05-where-agents-earn-their-place.pptx",
  "06-todays-enterprise-challenge.pptx",
  "07-from-signals-to-controlled-action.pptx",
  "08-target-architecture.pptx",
  "09-what-we-will-build.pptx",
];

fs.rmSync(outputDir, { recursive: true, force: true });
fs.mkdirSync(outputDir, { recursive: true });

filenames.forEach((filename, index) => {
  const result = spawnSync(process.execPath, [path.join(__dirname, "generate-deck.js")], {
    cwd: __dirname,
    env: {
      ...process.env,
      SLIDE_NUMBER: String(index + 1),
      OUTPUT_FILE: path.join("slides", filename),
    },
    stdio: "inherit",
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
});

console.log(`Created ${filenames.length} slide files in ${outputDir}`);