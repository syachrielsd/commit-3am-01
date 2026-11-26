import { mkdirSync, writeFileSync } from "node:fs";

// The 3AM Commit Message — one line, written byte-identically on every run.
const line =
  "fix: replaced my 200-line solution with the one-line fix 2am me deleted";

// Fail loudly rather than ever shipping an entry the gate would refuse:
// 1 to 139 characters, not only whitespace.
if (line.length < 1 || line.length > 139 || line.trim().length === 0) {
  throw new Error(`entry line fails the gate at ${line.length} characters`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, line, "utf8");
