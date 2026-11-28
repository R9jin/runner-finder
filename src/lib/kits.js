// Every .json file in src/data/kits is loaded automatically.
// To add a kit: drop a new JSON file there (see docs/kit-template.json). No code changes needed.
const modules = import.meta.glob('../data/kits/*.json', { eager: true })

export const kits = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.name.localeCompare(b.name))
