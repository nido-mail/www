import assert from 'node:assert/strict';
import { test } from 'node:test';
import { split } from '../../src/scripts/match.ts';

test('finds text whatever its case or accents, and returns it as written', () => {
  assert.deepEqual(split('Salida desde la vía 4', 'VIA'), ['Salida desde la ', 'vía', ' 4']);
  assert.deepEqual(split('Factura de diciembre', ' factura '), ['', 'Factura', ' de diciembre']);
  // Some keyboards send the accent as a separate character
  assert.deepEqual(split('vía 4', 'vi\u0301a'), ['', 'vía', ' 4']);
});

test('returns null when the text is not there', () => {
  assert.equal(split('Your tickets', 'invoice'), null);
});

test('an empty search matches everything and marks nothing', () => {
  assert.deepEqual(split('Your tickets', '  '), ['', '', 'Your tickets']);
});
