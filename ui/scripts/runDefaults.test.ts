import { expect, test } from 'bun:test'
import { runDefaults } from '../src/lib/runDefaults'

test('run dialog starts with the delay and concurrency saved in Settings', () => {
  expect(runDefaults({ defaultDelayMs: 2500, concurrency: 3 })).toEqual({ delayMs: 2500, concurrency: 3 })
})
test('bad values fall back to 0 ms and 1 browser', () => {
  expect(runDefaults({ defaultDelayMs: -5, concurrency: 0 })).toEqual({ delayMs: 0, concurrency: 1 })
})
