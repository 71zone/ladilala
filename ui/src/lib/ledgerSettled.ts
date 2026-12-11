import type { RowState } from '@/bridge/runs'

// True when no row is waiting or running. The ledger then reloads at once, so
// it never shows an open row under a header that already says every row is done.
export function ledgerSettled(counts: Partial<Record<RowState, number>>): boolean {
  return (counts.pending ?? 0) + (counts.running ?? 0) === 0
}
