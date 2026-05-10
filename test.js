const test = require('node:test');
const assert = require('node:assert');
const ms = require('ms');

test('ms parses "1s" as 1000', () => {
  assert.strictEqual(ms('1s'), 1000);
});

test('ms parses "1h" as 3600000', () => {
  assert.strictEqual(ms('1h'), 3600 * 1000);
});
