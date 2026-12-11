// Starting values for the run dialog, taken from Settings (delay and concurrency).
export function runDefaults(s: { defaultDelayMs: number; concurrency: number }): { delayMs: number; concurrency: number } {
  return { delayMs: Math.max(0, Math.round(s.defaultDelayMs) || 0), concurrency: Math.max(1, Math.round(s.concurrency) || 1) }
}
