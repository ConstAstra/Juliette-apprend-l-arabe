import { useEffect } from 'react'
import { useFeedback } from '../lib/feedback'

const RAYS = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * Math.PI * 2 + (i % 2) * 0.2
  return { angle, reach: 46 + ((i * 29) % 44) }
})

/** Éclat de perles et d'or à l'endroit touché, avec le compte des bonnes réponses enchaînées. */
export function BurstLayer() {
  const shown = useFeedback((s) => s.burst)

  useEffect(() => {
    if (!shown) return
    const t = setTimeout(() => useFeedback.setState({ burst: null }), 1100)
    return () => clearTimeout(t)
  }, [shown])

  if (!shown) return null
  const label = shown.label ?? (shown.combo >= 3 ? `${shown.combo} d’affilée !` : null)
  const wide = shown.label ? 1.7 : 1 + Math.min(shown.combo, 8) * 0.06
  return (
    <div key={shown.key} aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden">
      {RAYS.map((r, i) => (
        <span
          key={i}
          className={`eclat absolute size-2 rounded-full ${['bg-or-300', 'bg-lueur-300', 'bg-parchemin'][i % 3]}`}
          style={{ left: shown.x, top: shown.y, ['--dx' as string]: `${Math.cos(r.angle) * r.reach * wide}px`, ['--dy' as string]: `${Math.sin(r.angle) * r.reach * wide}px` }}
        />
      ))}
      {label && (
        <span
          className="combo absolute font-display text-2xl whitespace-nowrap text-or-300 lueur-or"
          style={{ left: Math.min(Math.max(shown.x, 110), window.innerWidth - 110), top: Math.max(shown.y - 56, 70) }}
        >
          {label}
        </span>
      )}
    </div>
  )
}
