import { chmodSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDirectory).find((file) => file.endsWith(".in"));
const inputText = readFileSync(inputDirectory + "/" + inputName, "utf8");

const inputLines = inputText.split("\n");
if (inputText === "" || inputText.endsWith("\n")) {
  inputLines.pop();
}
const reversedLines = inputLines.map((line) => [...line].reverse().join(""));
const answerText =
  reversedLines.length === 0 ? "" : reversedLines.join("\n") + "\n";

const outputName = inputName.slice(0, -3) + ".out";
const outputPath = outputDirectory + "/" + outputName;
writeFileSync(outputPath, answerText, { mode: 0o644 });
chmodSync(outputPath, 0o644);
