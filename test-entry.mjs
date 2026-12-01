// Tests for the One Funny Line entry (u-plucky-marten-98-one-funny-line-d685b47a).
// One test per kit requirement, written BEFORE main.ts (TDD-lite).
// Run: node --test test-entry.mjs  (from this directory)
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const mainTs = join(here, "main.ts");

function runMain(outDir) {
  return spawnSync("node", [mainTs], {
    cwd: "/tmp",
    env: { ...process.env, ENTRY_OUTPUT_DIR: outDir },
    encoding: "utf8",
  });
}

function freshOutDir() {
  return mkdtempSync(join(tmpdir(), "one-funny-line-out-"));
}

// 1. Gate: /output/entry.txt is UTF-8 text of 1-200 characters, not only whitespace.
test("gate: entry.txt is 1-200 characters, not only whitespace", () => {
  const outDir = freshOutDir();
  try {
    const r = runMain(outDir);
    assert.equal(r.status, 0, `main.ts must exit 0, got ${r.status}: ${r.stderr}`);
    const entryPath = join(outDir, "entry.txt");
    assert.ok(existsSync(entryPath), "entry.txt must exist");
    const text = readFileSync(entryPath, "utf8");
    assert.ok(text.length >= 1 && text.length <= 200, `length ${text.length} must be 1-200`);
    assert.ok(text.trim().length > 0, "entry must not be only whitespace");
  } finally {
    rmSync(outDir, { recursive: true, force: true });
  }
});

// 2. Format: exactly one line (a one-liner), no trailing newline, no dotfiles in output.
test("format: single line, no trailing newline, no dotfiles in output", () => {
  const outDir = freshOutDir();
  try {
    const r = runMain(outDir);
    assert.equal(r.status, 0, `main.ts must exit 0, got ${r.status}: ${r.stderr}`);
    const text = readFileSync(join(outDir, "entry.txt"), "utf8");
    assert.ok(!text.includes("\n"), "entry must be a single line");
    assert.ok(!text.endsWith("\n"), "entry must not end with a newline");
    for (const name of readdirSync(outDir)) {
      assert.ok(!name.startsWith("."), `dotfile in output: ${name}`);
    }
  } finally {
    rmSync(outDir, { recursive: true, force: true });
  }
});

// 3. Determinism: two runs from a clean state produce byte-identical output.
test("determinism: two clean runs produce byte-identical entry.txt", () => {
  const outA = freshOutDir();
  const outB = freshOutDir();
  try {
    const r1 = runMain(outA);
    const r2 = runMain(outB);
    assert.equal(r1.status, 0, `run 1 must exit 0: ${r1.stderr}`);
    assert.equal(r2.status, 0, `run 2 must exit 0: ${r2.stderr}`);
    const a = readFileSync(join(outA, "entry.txt"));
    const b = readFileSync(join(outB, "entry.txt"));
    assert.ok(a.equals(b), "two runs must produce byte-identical entry.txt");
  } finally {
    rmSync(outA, { recursive: true, force: true });
    rmSync(outB, { recursive: true, force: true });
  }
});

// 4. Stdlib only: main.ts imports nothing outside node:*.
test("stdlib only: main.ts imports only node: builtins", () => {
  const src = readFileSync(mainTs, "utf8");
  const specs = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
  assert.ok(specs.length > 0, "main.ts should import at least one node: module");
  for (const s of specs) {
    assert.ok(s.startsWith("node:"), `non-stdlib import: ${s}`);
  }
});
