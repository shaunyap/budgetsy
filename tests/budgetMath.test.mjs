import test from 'node:test';
import assert from 'node:assert/strict';
import { spentByEnvelope, isInMonth } from '../src/lib/budgetMath.ts';

test('envelope spending includes shared impacts and reverses transfers', () => {
  const totals = spentByEnvelope([
    { categoryId: 'daily', personalImpact: 31 },
    { categoryId: 'daily', personalImpact: 6.5 },
    { categoryId: 'daily', personalImpact: -10 },
    { categoryId: 'pets', personalImpact: 156.5 },
  ]);
  assert.equal(totals.get('daily'), 27.5);
  assert.equal(totals.get('pets'), 156.5);
});

test('statement date controls month even when UTC midnight is prior local day', () => {
  const transaction = { date: '2026-12-01', timestamp: Date.parse('2026-12-01T00:00:00Z') };
  assert.equal(isInMonth(transaction, 2026, 11), true);
  assert.equal(isInMonth(transaction, 2026, 10), false);
});
