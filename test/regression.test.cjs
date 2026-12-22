const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
test('renders on load and positions minute and hour hands fractionally', () => {
  const hands = {};
  const document = { querySelector: name => hands[name] = { style: {} } };
  let now = new Date(2026, 1, 1, 3, 30, 30);
  let tick;
  vm.runInNewContext(read('script.js'), {
    document, Date: function () { return now; }, setInterval: fn => { tick = fn; }
  });
  assert.equal(hands['.second-hand'].style.transform, 'rotate(270deg)');
  assert.equal(hands['.min-hand'].style.transform, 'rotate(273deg)');
  assert.equal(hands['.hour-hand'].style.transform, 'rotate(195.25deg)');
  now = new Date(2026, 1, 1, 11, 59, 59);
  tick();
  const degrees = hand => Number(hands[hand].style.transform.match(/rotate\(([-.\d]+)deg\)/)[1]);
  const before = ['.hour-hand', '.min-hand', '.second-hand'].map(degrees);
  now = new Date(2026, 1, 1, 12, 0, 0);
  tick();
  ['.hour-hand', '.min-hand', '.second-hand'].forEach((hand, i) => {
    const movement = degrees(hand) - before[i];
    assert.ok(movement > 0 && movement <= 6.01, hand + ': ' + movement);
  });
});
