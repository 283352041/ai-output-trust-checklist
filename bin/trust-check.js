#!/usr/bin/env node
import fs from "node:fs";
if (process.argv.includes("--help")) { console.log("Usage: trust-check file.js [--json]"); process.exit(0); }
const file = process.argv.slice(2).find(a => !a.startsWith("-"));
const text = file && fs.existsSync(file) ? fs.readFileSync(file, "utf8") : fs.readFileSync(0, "utf8");
const rules = [
  ["eval", /\beval\s*\(/, "Avoid eval unless heavily sandboxed."],
  ["shell execution", /execSync|spawn\(|child_process/, "Review command construction and inputs."],
  ["todo", /TODO|FIXME|HACK/, "Resolve temporary notes before publishing."],
  ["hardcoded secret", /(api[_-]?key|token|password)\s*[:=]\s*['\"][^'\"]{8,}/i, "Move secrets to environment variables."],
  ["missing tests hint", /function|class|export|module\.exports/, "Make sure behavior has tests."]
];
const findings = rules.filter(([, re]) => re.test(text)).map(([code,, message]) => ({ code, message }));
const output = { score: Math.max(0, 100 - findings.length * 20), findings };
if (process.argv.includes("--json")) console.log(JSON.stringify(output, null, 2)); else { console.log(`Trust score: ${output.score}`); findings.forEach(f => console.log(`- ${f.code}: ${f.message}`)); }
process.exitCode = findings.some(f => f.code === "hardcoded secret") ? 1 : 0;
