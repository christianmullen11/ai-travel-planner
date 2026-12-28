// Tools that come with Node, so there's nothing to install
import { test } from 'node:test';          // lets us write tests
import assert from 'node:assert/strict';   // lets us compare results

// The function we want to test
import { validateTrip } from './validate.js';

// An example of correct trip details
const good = { destination: 'Lisbon', days: '3', budget: '500' };

// Test 1: correct details should give no error (null)
test('accepts a valid trip', () => {
  assert.equal(validateTrip(good), null);
});

// Test 2: a destination of only spaces should be refused
test('rejects a destination of only spaces', () => {
  assert.equal(validateTrip({ ...good, destination: '   ' }), 'Enter a destination.');
});

// Test 3: 20 days is rejected.
test('20 days is rejected', () => {
  assert.equal(validateTrip({ ...good, days: '20' }), 'Days must be 1 to 14.');
});