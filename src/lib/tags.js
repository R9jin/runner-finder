// Part positions on the runner image, as fractions [x, y] (0-1). Tagged by clicking in Tag mode.
// Saved ones live in src/data/tags/<kit-id>.json as { "A1 12": [0.42, 0.31] }.
const files = import.meta.glob('../data/tags/*.json', { eager: true })
const fileTags = {}
for (const [path, m] of Object.entries(files)) {
  const id = path.split('/').pop().replace('.json', '')
  fileTags[id] = m.default ?? {}
}
const LS = 'runner-finder-tags'
export function loadLocal() {
  try {
    return JSON.parse(localStorage.getItem(LS) || '{}')
  } catch {
    return {}
  }
}
export function saveLocal(all) {
  try {
    localStorage.setItem(LS, JSON.stringify(all))
  } catch {
    /* storage unavailable */
  }
}
export function tagsFor(kitId, local) {
  return { ...(fileTags[kitId] ?? {}), ...(local[kitId] ?? {}) }
}
