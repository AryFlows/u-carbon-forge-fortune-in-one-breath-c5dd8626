// Fortune in One Breath — make.fun entry
// Writes a single-sentence fortune for a person living in 2026
// to <MAKEFUN_OUTPUT_DIR || '/output'>/entry.txt.
// Deterministic, no dependencies, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One fortune, kept in a wallet: a concrete image for a life of
// screens and speed — the tab you close, the window you open,
// the world that is still there when you look up from the feed.
// Worded as general counsel, not a command: a fortune you keep,
// not a scolding you endure.
const FORTUNE =
  "Close a tab, open a window: the world you scroll past is still there.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORTUNE + "\n", "utf8");
