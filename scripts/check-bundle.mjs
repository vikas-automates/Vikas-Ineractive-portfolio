// Fails the build if anything that looks like a secret lands in the public bundle.
// A static site has no server: whatever is in dist/ is readable by everyone.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = process.argv[2] ?? 'dist';
const PATTERNS = [
  { name: 'Google API key', re: /AIza[0-9A-Za-z_-]{35}/ },
  { name: 'Anthropic API key', re: /sk-ant-[0-9A-Za-z_-]{20,}/ },
  { name: 'OpenAI-style key', re: /\bsk-(?:proj-)?[0-9A-Za-z]{32,}/ },
  { name: 'GitHub token', re: /\bgh[pousr]_[0-9A-Za-z]{36,}/ },
  { name: 'AWS access key', re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'Private key', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { name: 'Env var name left in bundle', re: /GEMINI_API_KEY|process\.env\.API_KEY/ },
];

const files = [];
const walk = (dir) => {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(js|html|css|json|txt|svg|map)$/.test(p)) files.push(p);
  }
};
walk(DIST);

const hits = [];
for (const f of files) {
  const text = readFileSync(f, 'utf8');
  for (const { name, re } of PATTERNS) if (re.test(text)) hits.push(`${f}: ${name}`);
}

if (hits.length) {
  console.error(`Possible secrets in the public bundle:\n${hits.join('\n')}`);
  process.exit(1);
}
console.log(`Bundle check passed: ${files.length} files scanned, no secrets found.`);
