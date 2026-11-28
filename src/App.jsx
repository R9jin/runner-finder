import { useMemo, useState } from 'react'
import { kits } from './lib/kits.js'
import { searchParts } from './lib/search.js'
import RunnerTag from './components/RunnerTag.jsx'
import RunnerView from './components/RunnerView.jsx'
import { loadLocal, saveLocal, tagsFor } from './lib/tags.js'

export default function App() {
  const [kitId, setKitId] = useState(kits[0]?.id ?? '')
  const [query, setQuery] = useState('')
  const [selectedKey, setSelectedKey] = useState(null)
  const [tagMode, setTagMode] = useState(false)
  const [local, setLocal] = useState(loadLocal)
  const [copied, setCopied] = useState(false)

  const kit = kits.find((k) => k.id === kitId)
  const results = useMemo(() => (kit ? searchParts(kit, query) : []), [kit, query])

  const keyOf = (p) => `${p.runnerId}-${p.number}`
  const selected = results.find((p) => keyOf(p) === selectedKey) ?? results[0] ?? null

  const tags = kit ? tagsFor(kit.id, local) : {}
  const tagKey = (p) => p.number
  const setTag = (p, xy) => {
    const next = { ...local, [kit.id]: { ...(local[kit.id] ?? {}), [tagKey(p)]: xy } }
    setLocal(next)
    saveLocal(next)
  }
  const copyTags = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(tagsFor(kit.id, local), null, 1))
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* clipboard blocked */
    }
  }
  const taggedCount = Object.keys(tags).length

  if (!kit) {
    return (
      <main className="mx-auto max-w-3xl p-8">
        <h1 className="font-display text-5xl font-bold">Runner Finder</h1>
        <p className="mt-4">
          No kits found. Add a JSON file to <code>src/data/kits/</code> (see{' '}
          <code>docs/kit-template.json</code>).
        </p>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      <header className="border-b-4 border-rx-blue pb-4">
        <h1 className="font-display text-6xl font-bold leading-none">Runner Finder</h1>
        <p className="mt-2 max-w-prose text-lg">
          Type a part number from your manual and see which runner it is on.
        </p>
      </header>

      {kit.dataNotes ? <p className="mt-4 max-w-prose text-sm text-plastic-dark">{kit.dataNotes}</p> : null}

      {kit.placeholder ? (
        <p className="mt-6 rounded border-l-4 border-rx-yellow bg-white p-3 text-sm">
          This is sample data. Add your own kits in <code>src/data/kits/</code>.
        </p>
      ) : null}

      <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <section aria-label="Search">
          <label htmlFor="kit" className="block font-semibold">
            Kit
          </label>
          <select
            id="kit"
            value={kitId}
            onChange={(e) => {
              setKitId(e.target.value)
              setQuery('')
              setSelectedKey(null)
            }}
            className="mt-1 w-full rounded border border-plastic-dark bg-white px-3 py-2"
          >
            {kits.map((k) => (
              <option key={k.id} value={k.id}>
                {k.name}
              </option>
            ))}
          </select>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={tagMode} onChange={(e) => setTagMode(e.target.checked)} />
              Tag mode
            </label>
            <span className="text-plastic-dark">{taggedCount} parts tagged</span>
            {taggedCount ? (
              <button type="button" className="underline" onClick={copyTags}>
                {copied ? 'Copied' : 'Copy tags JSON'}
              </button>
            ) : null}
          </div>

          <label htmlFor="part" className="mt-5 block font-semibold">
            Part number
          </label>
          <input
            id="part"
            type="search"
            inputMode="text"
            autoComplete="off"
            placeholder="B1 12"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelectedKey(null)
            }}
            className="mt-1 w-full rounded border border-plastic-dark bg-white px-3 py-3 font-display text-3xl font-semibold"
          />

          <ul className="mt-5 space-y-2" aria-live="polite">
            {query.trim() && results.length === 0 ? (
              <li className="rounded border border-plastic-dark bg-white p-3">
                No part matches &ldquo;{query}&rdquo; in this kit. Check the number, or add it to the kit
                JSON.
              </li>
            ) : null}
            {results.map((p) => {
              const active = selected && keyOf(p) === keyOf(selected)
              return (
                <li key={keyOf(p)}>
                  <button
                    type="button"
                    onClick={() => setSelectedKey(keyOf(p))}
                    className={`flex w-full items-center gap-3 rounded border p-2 text-left ${
                      active
                        ? 'border-rx-blue bg-white ring-2 ring-rx-blue'
                        : 'border-plastic-dark bg-white hover:border-ink'
                    }`}
                  >
                    <RunnerTag letter={p.runnerId} size="sm" />
                    <span>
                      <span className="font-display text-xl font-semibold">{p.number}</span>{' '}
                      <span>{p.name}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>

        <section aria-label="Result">
          <RunnerView
            part={selected}
            pos={selected ? tags[tagKey(selected)] : undefined}
            tagMode={tagMode}
            onTag={(xy) => selected && setTag(selected, xy)}
          />
        </section>
      </div>
    </main>
  )
}
