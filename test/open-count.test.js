const test = require('node:test');
const assert = require('node:assert');
const { openCount, weeklyReport } = require('../src/report');

test('đếm và báo việc đang mở', () => {
  const tasks = [
    { id: 'A', title: 'Mở', owner: null, due: '2026-12-12', done: false },
    { id: 'B', title: 'Xong', owner: null, due: '2026-12-12', done: true },
  ];
  const now = new Date(2026, 11, 11, 17, 0);
  assert.strictEqual(openCount(tasks), 1);
  assert.strictEqual(weeklyReport(tasks, now).split('\n').pop(), 'Đang mở: 1');
});
