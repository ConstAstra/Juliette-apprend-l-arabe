import type { Phrase } from '../data/types'
import { useProgress } from '../store/progress'
import { Ar } from './Ar'
import { SpeakButton } from './SpeakButton'

/** Étoile qui ajoute ou retire un mot des favoris. */
export function FavoriteButton({ phrase }: { phrase: Phrase }) {
  const isFavorite = useProgress((s) => !!s.favorites[phrase.ar])
  const toggle = useProgress((s) => s.toggleFavorite)
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        toggle(phrase)
      }}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? `Retirer « ${phrase.fr} » des favoris` : `Ajouter « ${phrase.fr} » aux favoris`}
      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full transition ${isFavorite ? 'text-or-400 drop-shadow-[0_0_6px_rgb(221_187_114/0.7)]' : 'text-brume/60 hover:text-or-300'}`}
    >
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
        <g fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <rect x="6.5" y="6.5" width="11" height="11" />
          <rect x="6.5" y="6.5" width="11" height="11" transform="rotate(45 12 12)" />
        </g>
      </svg>
    </button>
  )
}

export function PhraseRow({ phrase, keepTashkeel }: { phrase: Phrase; keepTashkeel?: boolean }) {
  const translit = useProgress((s) => s.settings.translit)
  return (
    <div className="flex items-center gap-3 py-2">
      <SpeakButton text={phrase.ar} />
      <div className="min-w-0 flex-1">
        <div className="font-semibold">{phrase.fr}</div>
        {translit && <div className="muted text-sm italic">{phrase.tr}</div>}
      </div>
      <Ar text={phrase.ar} keepTashkeel={keepTashkeel} className="text-right text-2xl" />
      <FavoriteButton phrase={phrase} />
    </div>
  )
}
