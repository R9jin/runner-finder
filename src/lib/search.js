// "b12", "B-12" and "B 12" should all find part B12.
export function normalizePartNumber(input) {
  return String(input).toUpperCase().replace(/[^A-Z0-9]/g, '')
}

export function flattenParts(kit) {
  return kit.runners.flatMap((runner) =>
    runner.parts.map((part) => ({
      ...part,
      runnerId: runner.id,
      runnerImage: runner.image,
      runnerNote: runner.note,
    })),
  )
}

// Order: exact part number, then part numbers that start with the query, then name matches.
export function searchParts(kit, query) {
  const raw = query.trim()
  if (!raw) return []

  const q = normalizePartNumber(raw)
  const all = flattenParts(kit)
  const key = (p) => normalizePartNumber(p.number)
  const nameHit = (p) => p.name.toLowerCase().includes(raw.toLowerCase())

  if (!q) return all.filter(nameHit)

  const exact = all.filter((p) => key(p) === q)
  const prefix = all.filter((p) => key(p) !== q && key(p).startsWith(q))
  const byName = all.filter((p) => !key(p).startsWith(q) && nameHit(p))
  return [...exact, ...prefix, ...byName]
}
