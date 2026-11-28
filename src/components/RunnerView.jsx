import { useState } from 'react'
import RunnerTag from './RunnerTag.jsx'

// Shows the runner zoomed on the part (when its position is tagged) plus the manual step where it is used.
export default function RunnerView({ part, pos, tagMode, onTag }) {
  const [failed, setFailed] = useState({})
  const [zoomed, setZoomed] = useState(true)

  if (!part) {
    return (
      <div className="flex h-full min-h-64 items-center justify-center rounded-lg border-2 border-dashed border-plastic-dark p-8 text-center text-plastic-dark">
        Search for a part number to see which runner it is on.
      </div>
    )
  }

  const hasImage = part.runnerImage && !failed[part.runnerImage]
  const hasUsage = part.usage && !failed[part.usage]
  const zoomOn = pos && zoomed && !tagMode
  const scale = 3

  const handleClick = (e) => {
    if (!tagMode) return
    const r = e.currentTarget.getBoundingClientRect()
    onTag([(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height])
  }

  return (
    <div className="rounded-lg border border-plastic-dark bg-white p-6">
      <div className="flex items-center gap-5">
        <RunnerTag letter={part.runnerId} size="lg" />
        <div>
          <p className="font-display text-4xl font-bold leading-none">{part.number}</p>
          <p className="mt-1 text-lg">{part.name}</p>
          <p className="mt-2 text-sm text-plastic-dark">
            Assembled in the {part.name.toLowerCase()} section
            {part.page ? `, manual page ${part.page}` : ''}
            {part.qty ? `, quantity ${part.qty}` : ''}
          </p>
        </div>
      </div>

      <div className="mt-6">
        {hasImage ? (
          <>
            <div
              className={`relative w-full overflow-hidden rounded border border-plastic ${
                tagMode ? 'cursor-crosshair' : ''
              }`}
              style={zoomOn ? { aspectRatio: '4 / 3' } : undefined}
              onClick={handleClick}
            >
              {zoomOn ? (
                <div
                  className="absolute"
                  style={{
                    left: '50%',
                    top: '50%',
                    width: `${scale * 100}%`,
                    transform: `translate(${-pos[0] * 100}%, ${-pos[1] * 100}%)`,
                  }}
                >
                  <img
                    src={part.runnerImage}
                    alt={`Runner ${part.runnerId} diagram`}
                    draggable={false}
                    className="block w-full max-w-none"
                    onError={() => setFailed((f) => ({ ...f, [part.runnerImage]: true }))}
                  />
                </div>
              ) : (
                <img
                  src={part.runnerImage}
                  alt={`Runner ${part.runnerId} diagram`}
                  draggable={false}
                  className="block w-full"
                  onError={() => setFailed((f) => ({ ...f, [part.runnerImage]: true }))}
                />
              )}
              {pos && !tagMode && !zoomOn ? (
                <span
                  className="pointer-events-none absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-rx-red"
                  style={{ left: `${pos[0] * 100}%`, top: `${pos[1] * 100}%` }}
                />
              ) : null}
              {zoomOn ? (
                <span className="pointer-events-none absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-rx-red" />
              ) : null}
              {pos && tagMode ? (
                <span
                  className="pointer-events-none absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-rx-red"
                  style={{ left: `${pos[0] * 100}%`, top: `${pos[1] * 100}%` }}
                />
              ) : null}
            </div>
            {tagMode ? (
              <p className="mt-2 text-sm">Click the circled number {part.number.split(' ')[1]} on the runner to tag it.</p>
            ) : pos ? (
              <button type="button" className="mt-2 text-sm underline" onClick={() => setZoomed((z) => !z)}>
                {zoomed ? 'Show the whole runner' : 'Zoom to the part'}
              </button>
            ) : (
              <p className="mt-2 text-sm text-plastic-dark">
                Position not tagged yet. Turn on Tag mode and click this part to save it.
              </p>
            )}
          </>
        ) : (
          <p className="rounded border border-dashed border-plastic-dark p-4 text-sm text-plastic-dark">
            No diagram for runner {part.runnerId} yet. Crop it from the manual, save it in{' '}
            <code>public/runners/</code>, and set <code>image</code> in the kit JSON.
          </p>
        )}
        {part.runnerNote ? <p className="mt-3 text-sm">{part.runnerNote}</p> : null}
      </div>

      {hasUsage ? (
        <div className="mt-6">
          <p className="font-semibold">Where it is used in the build</p>
          <img
            src={part.usage}
            alt={`Manual step using ${part.number}`}
            className="mt-2 w-full rounded border border-plastic"
            onError={() => setFailed((f) => ({ ...f, [part.usage]: true }))}
          />
          <p className="mt-1 text-sm text-plastic-dark">The red box marks the part number in the manual step.</p>
        </div>
      ) : null}
    </div>
  )
}
