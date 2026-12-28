import { chmodSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((file) => file.endsWith(".in"));
const text = readFileSync(inputDir + "/" + name, "utf8");

const lines = text.split("\n");
if (text === "" || text.endsWith("\n")) {
  lines.pop();
}
const answer = lines.map((line) => [...line].reverse().join("") + "\n").join("");

const outputPath = outputDir + "/" + name.slice(0, -3) + ".out";
writeFileSync(outputPath, answer, { mode: 0o644 });
chmodSync(outputPath, 0o644);
