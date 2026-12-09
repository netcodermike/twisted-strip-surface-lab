import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { boundaryPoint, stripPoint, topology } from './app.mjs';

const almostEqual = (a, b) => a.forEach((value, index) => assert.ok(Math.abs(value - b[index]) < 1e-12));

test('even twist counts keep edges separate, odd counts join them', () => {
  for (let twists = 0; twists <= 5; twists++) {
    const sameSide = twists % 2 ? -1 : 1;
    almostEqual(stripPoint(twists, 2 * Math.PI, 1), stripPoint(twists, 0, sameSide));
    assert.equal(topology(twists).edges, twists % 2 ? 1 : 2);
  }
});
test('a complete trace returns to its starting point for all twist counts', () => {
  for (let twists = 0; twists <= 5; twists++) {
    almostEqual(boundaryPoint(twists, 1.6, 0), boundaryPoint(twists, 1.6, 1));
  }
  almostEqual(boundaryPoint(1, 1.6, .5), stripPoint(1, 0, -.8));
  assert.throws(() => topology(.5), RangeError);
});
test('width stays constant across the ribbon', () => {
  const left = stripPoint(3, .73, -.8);
  const right = stripPoint(3, .73, .8);
  assert.ok(Math.abs(Math.hypot(...left.map((value, index) => value - right[index])) - 1.6) < 1e-12);
});

test('either boundary can close exactly and invalid tracer inputs are rejected', () => {
  assert.deepEqual(boundaryPoint(2, 1.6, 1, -1), boundaryPoint(2, 1.6, 0, -1));
  assert.notDeepEqual(boundaryPoint(2, 1.6, .25, -1), boundaryPoint(2, 1.6, .25, 1));
  assert.throws(() => boundaryPoint(2, 1.6, 1.01), RangeError);
  assert.throws(() => boundaryPoint(2, Infinity, .5), RangeError);
  assert.throws(() => topology(Number.MAX_SAFE_INTEGER + 1), RangeError);
});
