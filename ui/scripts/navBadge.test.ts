import { expect, test } from 'bun:test'
import { profileBadge } from '../src/lib/navBadge'

test('profile badge counts all profiles, running or not', () => {
  const ps = [{ state: 'idle' }, { state: 'idle' }, { state: 'running' }, { state: 'idle' }, { state: 'idle' }]
  expect(profileBadge(ps)).toBe(5)
  expect(profileBadge([])).toBe(0)
})
