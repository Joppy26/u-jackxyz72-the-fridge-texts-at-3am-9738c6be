// The Fridge Texts at 3AM: the fridge has seen this 3am kitchen visit before
// and is texting about it. One hardcoded line, deterministic, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;
// It works because the fridge names the real avoidance, not the snack, so the guilt lands as recognition instead of a lecture.
const entry =
  "hey. it's 3am, you're staring again, and the leftover noodles know this isn't hunger. it's you avoiding your inbox. close me gently?";

// Brief guardrails: a single non-empty line, no stray padding, within budget.
if (
  entry.trim() !== entry ||
  entry.length === 0 ||
  entry.includes("\n") ||
  entry.length > MAX_CHARS
) {
  throw new Error(
    `entry must be one trimmed line of at most ${MAX_CHARS} chars, got ${entry.length}`,
  );
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
