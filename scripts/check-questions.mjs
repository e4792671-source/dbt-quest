#!/usr/bin/env node
// Guards against multiple-choice questions that can be answered without
// knowing any DBT.
//
// Two tells this catches:
//   1. The correct answer is always the longest option.
//   2. The correct answer is always in the same position (e.g. always "B").
//
// Both were real: the first draft of this quiz was 100% longest-is-correct
// and 26/29 answers were "B". Run: npm run check:questions

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const FILE = join(here, "..", "src", "lib", "curriculum.ts");

// Chance level for 4 options is 25%. Allow headroom for small samples,
// but well below the point where length becomes a usable strategy.
const MAX_LONGEST_RATE = 0.45;
// No single position should hold more than this share of answers.
const MAX_POSITION_SHARE = 0.45;
// Within one question, the correct answer shouldn't tower over the others.
const MAX_LENGTH_LEAD = 12; // characters

const src = readFileSync(FILE, "utf8");
const parts = src.split(/\n\s*\{\s*\n\s*id: "/).slice(1);

const questions = [];
for (const p of parts) {
  const id = p.slice(0, p.indexOf('"'));
  const optStart = p.indexOf("options: [");
  const optEnd = p.indexOf("],", optStart);
  if (optStart === -1 || optEnd === -1) continue;
  const optsRaw = p.slice(optStart + 10, optEnd);
  const options = [...optsRaw.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
  const ansMatch = p.slice(optEnd).match(/answer: (\d+)/);
  if (!ansMatch || options.length < 2) continue;
  questions.push({ id, options, answer: parseInt(ansMatch[1], 10) });
}

if (questions.length === 0) {
  console.error("✗ parsed 0 questions — the parser is out of sync with the file");
  process.exit(1);
}

const errors = [];
const warnings = [];

// 1. longest-is-correct rate
const longestHits = questions.filter((q) => {
  const lens = q.options.map((o) => o.length);
  return lens[q.answer] === Math.max(...lens);
});
const longestRate = longestHits.length / questions.length;

// 2. position distribution
const posCount = [0, 0, 0, 0];
for (const q of questions) posCount[q.answer]++;
const worstPos = Math.max(...posCount);
const posShare = worstPos / questions.length;

// 3. per-question length lead
for (const q of questions) {
  const lens = q.options.map((o) => o.length);
  const ansLen = lens[q.answer];
  const runnerUp = Math.max(...lens.filter((_, i) => i !== q.answer));
  if (ansLen - runnerUp > MAX_LENGTH_LEAD) {
    warnings.push(
      `${q.id}: correct answer is ${ansLen - runnerUp} chars longer than any distractor`,
    );
  }
}

if (longestRate > MAX_LONGEST_RATE) {
  errors.push(
    `correct answer is the longest option in ${longestHits.length}/${questions.length} ` +
      `(${Math.round(longestRate * 100)}%) — limit is ${Math.round(MAX_LONGEST_RATE * 100)}%`,
  );
}
if (posShare > MAX_POSITION_SHARE) {
  errors.push(
    `answers cluster on "${"ABCD"[posCount.indexOf(worstPos)]}" ` +
      `(${worstPos}/${questions.length}, ${Math.round(posShare * 100)}%) — ` +
      `limit is ${Math.round(MAX_POSITION_SHARE * 100)}%`,
  );
}

console.log(`Questions: ${questions.length}`);
console.log(
  `Longest-is-correct: ${longestHits.length}/${questions.length} (${Math.round(longestRate * 100)}%, chance ≈ 25%)`,
);
console.log(`Positions A/B/C/D: ${posCount.join(" / ")}`);

for (const w of warnings) console.log(`  ! ${w}`);

if (errors.length) {
  console.error("");
  for (const e of errors) console.error(`✗ ${e}`);
  console.error("\nRewrite distractors to comparable length, and move some");
  console.error("correct answers to other positions.");
  process.exit(1);
}

console.log("✓ no answer-position or answer-length tells");
