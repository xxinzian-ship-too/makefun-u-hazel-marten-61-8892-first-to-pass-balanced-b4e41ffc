// Balanced-brackets checker.
//
// Reads the first ".in" file from MAKEFUN_INPUT_DIR (default /input),
// judges each line independently, and writes one "true"/"false"
// verdict per line to the matching ".out" file in MAKEFUN_OUTPUT_DIR
// (default /output). Only () [] {} count; every other character is
// ignored. A line is balanced when brackets nest properly and none
// are left open at the end of the line.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENERS: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
const CLOSERS = new Set(Object.values(OPENERS));

function isBalanced(line: string): boolean {
  const expected: string[] = [];
  for (const ch of line) {
    if (ch in OPENERS) {
      expected.push(OPENERS[ch]);
    } else if (CLOSERS.has(ch)) {
      if (expected.pop() !== ch) return false;
    }
    // Anything that is not a bracket plays no part in the verdict.
  }
  return expected.length === 0;
}

function splitLines(text: string): string[] {
  if (text === "") return [];
  const lines = text.split("\n");
  if (text.endsWith("\n")) lines.pop();
  return lines.map((line) => line.replace(/\r$/, ""));
}

function main(): void {
  const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const inputName = readdirSync(inDir).find((name) => name.endsWith(".in"));
  if (!inputName) throw new Error(`no .in file found in ${inDir}`);
  const text = readFileSync(join(inDir, inputName), "utf8");
  const verdicts = splitLines(text).map((line) => String(isBalanced(line)));
  mkdirSync(outDir, { recursive: true });
  writeFileSync(
    join(outDir, inputName.replace(/\.in$/, ".out")),
    verdicts.length ? verdicts.join("\n") + "\n" : "",
  );
}

main();
