// node --test palette.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { ramp } from './palette.mjs';

test('the given colour stays exact, at a single step', () => {
  const r = ramp('#2f6f4f');
  const exact = r.filter((x) => x.exact);
  assert.equal(exact.length, 1);
  assert.equal(exact[0].hex, '#2f6f4f');
});

test('11 steps, lightest to darkest, no pure white or black', () => {
  const r = ramp('#e07a1f');
  assert.equal(r.length, 11);
  for (let i = 1; i < r.length; i++) assert.ok(r[i].onWhite >= r[i - 1].onWhite);
  assert.notEqual(r[0].hex, '#ffffff');
  assert.notEqual(r.at(-1).hex, '#000000');
});

test('unreadable or transparent colour rejected', () => {
  assert.throws(() => ramp('not-a-colour'), /Unreadable/);
  assert.throws(() => ramp('#fff0'), /Transparency/);
});

test('grey and white: neutral ramp, no pure white or black', () => {
  for (const c of ['#808080', '#fff', '#000']) {
    const r = ramp(c);
    assert.ok(r.every((x) => x.hex !== '#ffffff' && x.hex !== '#000000'), c);
    assert.ok(r.every((x) => x.oklch.includes(' 0.000 0.0)')), c);
  }
});

test('out of gamut: given step consistent (hex and OKLCH of the same colour)', () => {
  const given = ramp('oklch(0.5 0.3 140)').find((x) => x.exact);
  assert.ok(given);
  assert.ok(!given.oklch.includes('0.300'));
});
