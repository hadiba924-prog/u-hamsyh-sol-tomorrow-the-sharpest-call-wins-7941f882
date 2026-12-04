import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// SOL price call for tomorrow (5 December 2026).
// Grounded in live market data pulled 4 Dec 2026, 10:32 UTC:
//   SOL $67.85 (+3.89% / 24h, $7.93B volume), BTC $51,477 (-3.59% / 24h),
//   SOL 24h range $63.20 (low) -> $69.76 (high).
// Thesis: SOL is outperforming a falling Bitcoin and bouncing off its
// intraday low, so it pushes through the round-number $70 level.
// Invalidation: a close back below the reclaimed $65 level.
const ENTRY =
  "SOL closes tomorrow at $70, extending its bounce off the $63.20 low on $7.9B volume while Bitcoin fell 3.6% in 24 hours. Wrong if SOL closes below $65.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 300) {
  throw new Error(`entry must be 1-300 characters, got ${charCount}`);
}

// Exactly two sentences: split on ". " / trailing "." while ignoring the
// decimal points inside prices such as $63.20.
const sentenceCount = ENTRY.split(/(?<!\d)\.(?:\s|$)/).filter((s) => s.trim().length > 0).length;
if (sentenceCount !== 2) {
  throw new Error(`entry must be 1-2 sentences, got ${sentenceCount}`);
}
if (ENTRY !== ENTRY.trim() || ENTRY.endsWith("\n")) {
  throw new Error("entry must not have leading/trailing whitespace or newline");
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip check: what was written must be byte-identical to ENTRY.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
