const fs = require("node:fs");

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inputDir).find((file) => file.endsWith(".in"));
const text = fs.readFileSync(inputDir + "/" + name, "utf8");
const lines = text.split("\n");
if (!text || text.endsWith("\n")) {
  lines.pop();
}
const answer = lines.map((line) => [...line].reverse().join("") + "\n").join("");
const outputPath = outputDir + "/" + name.slice(0, -3) + ".out";
fs.writeFileSync(outputPath, answer, { mode: 0o644 });
fs.chmodSync(outputPath, 0o644);
