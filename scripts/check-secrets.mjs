import fs from 'node:fs';
import path from 'node:path';
const failures = [];
const skip = new Set(['.git', 'node_modules', '.next', 'docs', 'coverage']);
function scan(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(e.name)) continue;
    const f = path.join(dir, e.name);
    if (e.isDirectory()) scan(f);
    else if (/\.(ts|tsx|js|mjs|json|css|env|example)$/.test(e.name)) {
      const data = fs.readFileSync(f, 'utf8');
      if (
        /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|sb_secret_[A-Za-z0-9]{16,}|(?:password|secret|token)\s*[:=]\s*['"][^'"]{24,}['"]/i.test(
          data,
        )
      )
        failures.push(f);
    }
  }
}
scan('.');
if (failures.length) {
  console.error('Possível segredo:', failures);
  process.exit(1);
}
console.log('Varredura local heurística de segredos: OK (não substitui scanner especializado)');
