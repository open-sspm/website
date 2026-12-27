import path from "node:path";
import { cp, copyFile, mkdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteDir = path.join(repoRoot, "site");

await rm(siteDir, { recursive: true, force: true });
await mkdir(siteDir, { recursive: true });

await copyFile(path.join(repoRoot, "index.html"), path.join(siteDir, "index.html"));
await cp(path.join(repoRoot, "assets"), path.join(siteDir, "assets"), { recursive: true });
