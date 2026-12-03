import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");

const RULES = [
  {
    name: "Frontend must not import Backend",
    scope: path.join(SRC_DIR, "frontend"),
    forbidden: [/@\/backend\b/, /["']\.\.?\/.*backend\b/],
  },
  {
    name: "Backend must not import Frontend",
    scope: path.join(SRC_DIR, "backend"),
    forbidden: [/@\/frontend\b/, /["']\.\.?\/.*frontend\b/, /["']react["']/],
  },
  {
    name: "Backend domain must stay pure (no AI, Next, or network)",
    scope: path.join(SRC_DIR, "backend", "domain"),
    forbidden: [/@\/backend\/ai\b/, /["']\.\.?\/.*\/ai\b/, /["']next\//, /\bfetch\s*\(/],
  },
  {
    name: "Shared contracts must not import Frontend or Backend",
    scope: path.join(SRC_DIR, "shared"),
    forbidden: [/@\/frontend\b/, /@\/backend\b/, /["']next\//],
  },
  {
    name: "App API routes must not import Frontend",
    scope: path.join(SRC_DIR, "app", "api"),
    forbidden: [/@\/frontend\b/],
  },
  {
    name: "App UI pages must not import Backend directly",
    scope: path.join(SRC_DIR, "app", "(public)"),
    forbidden: [/@\/backend\b/],
  },
  {
    name: "History UI page must not import Backend directly",
    scope: path.join(SRC_DIR, "app", "history"),
    forbidden: [/@\/backend\b/],
  },
];

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkFiles(full));
    } else if (/\.(ts|tsx|js|jsx|mjs|cjs)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const violations = [];

for (const rule of RULES) {
  for (const file of walkFiles(rule.scope)) {
    const content = fs.readFileSync(file, "utf8");
    for (const pattern of rule.forbidden) {
      if (pattern.test(content)) {
        violations.push({
          rule: rule.name,
          file: path.relative(ROOT, file),
          pattern: pattern.toString(),
        });
      }
    }
  }
}

if (violations.length > 0) {
  console.error("Architecture boundary violations found:");
  for (const v of violations) {
    console.error(`- [${v.rule}] ${v.file} (matched ${v.pattern})`);
  }
  process.exit(1);
}

console.log("All frontend/backend/domain boundaries passed.");
