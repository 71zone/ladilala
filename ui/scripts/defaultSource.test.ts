import { expect, test } from 'bun:test'
import { defaultSourceId } from '../src/lib/defaultSource'

const srcs = [{ id: 'old' }, { id: 'customers' }]
test('macro linked source wins over the first source and the previous pick', () => {
  expect(defaultSourceId('customers', '', srcs)).toBe('customers')
  expect(defaultSourceId('customers', 'old', srcs)).toBe('customers')
})
test('falls back to current pick, then first source', () => {
  expect(defaultSourceId('', 'customers', srcs)).toBe('customers')
  expect(defaultSourceId('gone', 'zzz', srcs)).toBe('old')
  expect(defaultSourceId('', '', [])).toBe('')
})
