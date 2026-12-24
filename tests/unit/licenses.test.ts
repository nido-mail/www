import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

// MPL-2.0 (lightningcss) and LGPL-3.0 (libvips) were accepted: build tools that never reach the site
const accepted = new Set([
  '0BSD', 'Apache-2.0', 'BlueOak-1.0.0', 'BSD-2-Clause', 'BSD-3-Clause', 'CC0-1.0', 'CC-BY-4.0', 'ISC', 'MIT',
  'OFL-1.1', 'Python-2.0', 'LGPL-3.0-or-later', 'MPL-2.0',
]);

test('every dependency has an accepted licence', () => {
  const { packages } = JSON.parse(readFileSync('package-lock.json', 'utf8')) as {
    packages: Record<string, { license?: string }>;
  };
  const refused = Object.entries(packages)
    .filter(([, { license = 'none' }]) => {
      const ids = license.replace(/[()]/g, '').split(/ AND /);
      return !ids.every((id) => id.split(' OR ').some((option) => accepted.has(option)));
    })
    .map(([path, { license }]) => `${path}: ${license}`);
  assert.deepEqual(refused, []);
});
