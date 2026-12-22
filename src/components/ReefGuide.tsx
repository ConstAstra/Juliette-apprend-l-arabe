import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { TREASURES } from '../data/treasures'
import { CHEST_PEARLS, QUEST_PEARLS } from '../lib/quests'
import { LESSON_PEARLS } from '../store/progress'
import { Ar } from './Ar'
import { Pearl } from './Pearl'
import { Coral } from './ReefScene'
import { SeaAnimal } from './SeaAnimal'

const Treasure = ({ id }: { id: string }) => (
  <svg viewBox="-50 -84 100 92" className="h-24" aria-hidden>{TREASURES.find((t) => t.id === id)?.art}</svg>
)

const Gain = ({ label, pearls }: { label: string; pearls: number }) => (
  <li className="flex items-center justify-between rounded-xl bg-nuit/50 px-3 py-2">
    {label}
    <span className="inline-flex items-center gap-1 font-bold text-or-300">+{pearls} <Pearl /></span>
  </li>
)

const STEPS: { ar: string; title: string; art: ReactNode; text: ReactNode }[] = [
  {
    ar: 'أَهْلًا!',
    title: 'Voici votre récif',
    art: <><SeaAnimal id="tortue" className="plonge w-24" /><SeaAnimal id="poisson" className="flotte w-16" /></>,
    text: <p>Ce coin de mer est à vous. Plus vous apprenez, plus il se peuple. Levez les yeux&nbsp;: le ciel suit l’heure, et la lune est celle de ce soir.</p>,
  },
  {
    ar: 'حَيَوَانَاتٌ',
    title: 'Un animal par niveau',
    art: <><SeaAnimal id="pieuvre" className="flotte w-20" /><span className="text-2xl text-or-400" aria-hidden>→</span><SeaAnimal id="requin" silhouette className="flotte w-24" /></>,
    text: <p>Chaque réponse juste, chaque leçon rapporte de l’XP. Un niveau de plus, et un nouvel animal arrive, jusqu’au niveau 20. Touchez-en un&nbsp;: il vous dira son nom en arabe.</p>,
  },
  {
    ar: 'مَرْجَانٌ',
    title: 'Les leçons font pousser le fond',
    art: (
      <svg viewBox="0 0 160 80" className="h-28" aria-hidden>
        <g fill="none" strokeLinecap="round">
          {[28, 62].map((x, i) => (
            <g key={x} transform={`translate(${x} 74)`}><path className="ondule" style={{ animationDelay: `${-i}s` }} d="M0 0Q-9-16 0-32T0-62" stroke={i ? '#35b59b' : '#56d6a6'} strokeWidth="6" /></g>
          ))}
        </g>
        <g transform="translate(116 74) scale(1.5)"><Coral kind={0} color="#e0709a" /></g>
        <path d="M4 76H156" stroke="#c9a877" strokeLinecap="round" strokeWidth="6" />
      </svg>
    ),
    text: <p>Chaque nouvelle leçon du jour fait sortir une pousse du sable&nbsp;: deux algues, puis un corail, jusqu’à tapisser le fond.</p>,
  },
  {
    ar: 'لُؤْلُؤٌ',
    title: 'Récoltez des perles',
    art: <Treasure id="perle" />,
    text: (
      <ul className="space-y-1.5 text-left">
        <Gain label="Une nouvelle leçon" pearls={LESSON_PEARLS} />
        <Gain label="Une quête du jour" pearls={QUEST_PEARLS} />
        <Gain label="Le coffre des trois quêtes" pearls={CHEST_PEARLS} />
      </ul>
    ),
  },
  {
    ar: 'كَنْزٌ',
    title: 'Offrez-vous des trésors',
    art: <><Treasure id="lanterne" /><Treasure id="coffre" /></>,
    text: <p>Sous le récif, choisissez un trésor et touchez «&nbsp;Poser&nbsp;». Il rejoint la scène, et il y reste. Du plus modeste, l’étoile de mer, au plus fier, le phare.</p>,
  },
]

/** Petit guide illustré du récif, en cinq pages. */
export function ReefGuide({ onClose }: { onClose: () => void }) {
  const [i, setI] = useState(0)
  const button = useRef<HTMLButtonElement>(null)
  const step = STEPS[i]
  const last = i === STEPS.length - 1

  useEffect(() => {
    button.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // Hors de la page animée, sinon la position fixe serait calculée par rapport à elle.
  return createPortal(
    <div role="dialog" aria-modal="true" aria-labelledby="guide-titre" className="fixed inset-0 z-40 flex items-center justify-center overflow-y-auto bg-nuit/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-3xl border border-or-400/50 bg-abysse p-5 text-center shadow-[0_0_60px_-10px_rgb(95_220_201/0.5)]">
        <div className="flex items-center justify-between">
          <span className="muted text-sm tabular-nums">{i + 1} / {STEPS.length}</span>
          <button type="button" onClick={onClose} className={`min-h-11 px-2 text-sm text-brume ${last ? 'invisible' : ''}`}>Passer</button>
        </div>
        <div key={i} className="apparition">
          <div className="flex h-40 items-center justify-center gap-5 overflow-hidden rounded-2xl bg-gradient-to-b from-[#2b93a3] to-[#143b69]">{step.art}</div>
          <Ar as="p" text={step.ar} className="lueur-or mt-4 text-center text-3xl text-or-300" />
          <h2 id="guide-titre" className="text-xl">{step.title}</h2>
          <div className="mt-2 min-h-36 text-balance">{step.text}</div>
        </div>
        <div className="mb-4 flex justify-center gap-2" aria-hidden>
          {STEPS.map((_, n) => <span key={n} className={`h-2 rounded-full transition-all ${n === i ? 'w-6 bg-or-400' : 'w-2 bg-trait'}`} />)}
        </div>
        <div className="flex gap-2">
          {i > 0 && <button type="button" className="btn-soft" onClick={() => setI(i - 1)}>Retour</button>}
          <button ref={button} type="button" className="btn-primary flex-1" onClick={() => (last ? onClose() : setI(i + 1))}>{last ? 'Plonger\u00a0!' : 'Suivant'}</button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
