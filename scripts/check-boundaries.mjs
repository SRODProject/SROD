import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('src');
const failures = [];
function scan(folder) {
  for (const ent of fs.readdirSync(folder, { withFileTypes: true })) {
    const file = path.join(folder, ent.name);
    if (ent.isDirectory()) scan(file);
    else if (/\.(tsx?|jsx?)$/.test(ent.name)) {
      const text = fs.readFileSync(file, 'utf8');
      const rel = path.relative(root, file).replaceAll(path.sep, '/');
      const imports = [
        ...text.matchAll(/(?:import|export)\s+(?:[^'";]*?\s+from\s+)?['"]([^'"]+)['"]/g),
      ].map((m) => m[1]);
      const client = /^['"]use client['"]/.test(text.trimStart());
      for (const item of imports) {
        if (
          client &&
          (item.includes('/server/') || item.includes('/infrastructure/') || item === 'server-only')
        )
          failures.push(`${rel}: importação de servidor em client ${item}`);
        if (
          /^modules\/[^/]+\/domain\//.test(rel) &&
          (/^@\/(server|design-system|motion|components|app)\//.test(item) ||
            /infrastructure|presentation|next\//.test(item))
        )
          failures.push(`${rel}: domínio depende de camada proibida ${item}`);
        if (/^modules\/[^/]+\//.test(rel) && item.startsWith('@/modules/')) {
          const owner = rel.split('/')[1],
            target = item.split('/')[2];
          if (owner !== target && !item.endsWith('/public.server'))
            failures.push(`${rel}: acesso indevido a outro módulo ${item}`);
        }
      }
    }
  }
}
scan(root);
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log('Fronteiras de importação explícitas: OK');
