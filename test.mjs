import test from 'node:test';
import assert from 'node:assert/strict';
import { repTurns } from './index.mjs';

test("Bounce and deepest point", () => {
  const data = {"angles":[170,120,80,78,84,160,80,170],"low":90,"high":160};
  const original = structuredClone(data);
  assert.deepEqual(repTurns(data), [{"start":0,"bottom":3,"end":5},{"start":5,"bottom":6,"end":7}]);
  assert.deepEqual(data, original);
});

test("Gap mid-cycle", () => {
  const data = {"angles":[45,170,45,null,170,120],"low":45,"high":170};
  const original = structuredClone(data);
  assert.deepEqual(repTurns(data), []);
  assert.deepEqual(data, original);
});

test("No input samples", () => {
  const data = {"angles":[],"low":0,"high":180};
  const original = structuredClone(data);
  assert.deepEqual(repTurns(data), []);
  assert.deepEqual(data, original);
});

test('Invalid input 1', () => {
  assert.throws(() => repTurns({}), RangeError);
});

test('Invalid input 2', () => {
  assert.throws(() => repTurns({"low":0,"high":181}), RangeError);
});

test('Invalid input 3', () => {
  assert.throws(() => repTurns({"low":90,"high":40}), RangeError);
});

test('Invalid input 4', () => {
  assert.throws(() => repTurns({"low":0,"high":180}), RangeError);
});

test('Invalid input 5', () => {
  assert.throws(() => repTurns({"low":1,"high":2,"angles":[-1]}), RangeError);
});
