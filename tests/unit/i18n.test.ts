import assert from 'node:assert/strict';
import { test } from 'node:test';
import { langPaths, useT } from '../../src/i18n.ts';

test('each language gets its own text', () => {
  assert.equal(useT('en')('Guide', 'Guía'), 'Guide');
  assert.equal(useT('es')('Guide', 'Guía'), 'Guía');
});

test('there is one route per language', () => {
  assert.deepEqual(langPaths(), [{ params: { lang: 'en' } }, { params: { lang: 'es' } }]);
});
