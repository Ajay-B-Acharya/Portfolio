import { test } from 'node:test';
import assert from 'node:assert/strict';
import { measuredQuality } from '../src/hooks/qualityPolicy.ts';
test('waits for five complete measurement windows', () => assert.equal(measuredQuality('high', [10, 10, 10, 10]), 'high'));
test('temporary fluctuation does not lower quality', () => assert.equal(measuredQuality('high', [60, 60, 20, 60, 60]), 'high'));
test('sustained load reduces one tier at a time', () => {
 assert.equal(measuredQuality('high', [20,20,20,20,20]), 'medium');
 assert.equal(measuredQuality('medium', [20,20,20,20,20]), 'low');
});
test('recovery never causes automatic tier oscillation', () => assert.equal(measuredQuality('low', [60,60,60,60,60]), 'low'));
test('only recent five windows affect the decision', () => assert.equal(measuredQuality('high', [10,60,60,60,60,60]), 'high'));
