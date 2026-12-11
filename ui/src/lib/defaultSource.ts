// Source a run should start with: the one linked to the macro, else the current
// pick if it still exists, else the first source.
export function defaultSourceId(linked: string, current: string, sources: { id: string }[]): string {
  if (linked && sources.some(s => s.id === linked)) return linked
  if (sources.some(s => s.id === current)) return current
  return sources[0]?.id ?? ''
}
