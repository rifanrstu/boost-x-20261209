// Entry program for the 9 December 2026 edition of the make.fun
// boost-posts bounty. The real entry lives on X: four quote posts from
// @_perunggu, each answering a different @makefunai post. This program
// only has to place an exact copy of POSTS.json into the output folder,
// and it must produce the very same bytes on every run.

import { existsSync } from "node:fs";
import { cp, mkdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const homeDir = import.meta.dirname;
let sourcePath = resolve(homeDir, "POSTS.json");
const botDir = process.env.MAKEFUN_BOT_DIR;
if (botDir && existsSync(resolve(botDir, "POSTS.json"))) {
  sourcePath = resolve(botDir, "POSTS.json");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = resolve(outDir, "POSTS.json");
await mkdir(outDir, { recursive: true });
await cp(sourcePath, targetPath);

// Read both files back and compare them byte for byte, so a silent
// short copy can never slip through as a successful run.
const [wanted, written] = await Promise.all([readFile(sourcePath), readFile(targetPath)]);
if (!wanted.equals(written)) {
  console.error("copied POSTS.json does not match the repository file");
  process.exit(1);
}
