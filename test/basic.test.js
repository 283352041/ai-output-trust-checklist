import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
test("flags eval from stdin", () => {
  const r = spawnSync(process.execPath, ["bin/trust-check.js", "--json"], { input: "eval(userInput)", encoding: "utf8" });
  assert.match(r.stdout, /eval/);
});