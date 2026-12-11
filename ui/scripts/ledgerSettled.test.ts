import { expect, test } from 'bun:test'
import { ledgerSettled } from '../src/lib/ledgerSettled'

test('rows still pending or running are not settled', () => {
  expect(ledgerSettled({ done: 8, running: 1, pending: 1 })).toBe(false)
  expect(ledgerSettled({ done: 9, pending: 1 })).toBe(false)
})
test('every row done, failed, skipped or uncertain is settled', () => {
  expect(ledgerSettled({ done: 9, failed: 1 })).toBe(true)
  expect(ledgerSettled({})).toBe(true)
})
