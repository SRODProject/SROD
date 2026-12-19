import fs from 'node:fs';
import crypto from 'node:crypto';
const baseline=fs.readFileSync('docs/BASELINE.md','utf8');
const rows=[...baseline.matchAll(/\| (SROD-DOC-\d\d) \| ([0-9.]+) \| `([0-9a-f]{64})` \|/g)];
if (rows.length !== 15) throw new Error('A linha normativa precisa conter 15 documentos');
for(const [, name,, expected] of rows) {
 const actual=crypto.createHash('sha256').update(fs.readFileSync(`docs/${name}.md`)).digest('hex');
 if(actual !== expected) throw new Error(`${name}: divergência da fonte importada`);
}
console.log('Integridade SHA-256 dos 15 documentos: OK');
