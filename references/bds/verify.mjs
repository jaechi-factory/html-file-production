import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
for (const file of ['colors.md', 'typography.md', 'DS-REFERENCE.md']) {
  assert.ok(existsSync(join(here, file)), `${file} fallback missing`);
}
assert.match(readFileSync(join(here, 'colors.md'), 'utf8'), /--blue-500:#3182F6/);
assert.match(readFileSync(join(here, 'typography.md'), 'utf8'), /--t5:17px/);
assert.match(readFileSync(join(here, '..', '..', 'SKILL.md'), 'utf8'), /references\/bds\/colors\.md/);
console.log('BDS fallback verified');
