// Mimics the molded runner letter on real sprues.
export default function RunnerTag({ letter, size = 'md' }) {
  const sizes = {
    sm: 'h-9 w-9 text-xl',
    md: 'h-14 w-14 text-4xl',
    lg: 'h-24 w-24 text-7xl',
  }
  return (
    <span
      aria-label={`Runner ${letter}`}
      className={`inline-flex shrink-0 items-center justify-center rounded-md border border-plastic-dark bg-plastic font-display font-bold text-ink shadow-[inset_0_2px_0_rgba(255,255,255,0.6),inset_0_-3px_0_rgba(0,0,0,0.12)] ${sizes[size]}`}
    >
      {letter}
    </span>
  )
}
