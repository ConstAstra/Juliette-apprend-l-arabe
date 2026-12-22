import { useCallback, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Ar } from '../components/Ar'
import { Pearl } from '../components/Pearl'
import { ReefGuide } from '../components/ReefGuide'
import { ReefScene } from '../components/ReefScene'
import { SpeakButton } from '../components/SpeakButton'
import { NextAnimal } from '../components/NextAnimal'
import { AVATARS, type SeaAvatar } from '../data/avatars'
import { TREASURES } from '../data/treasures'
import { rewarded } from '../lib/feedback'
import { speak } from '../lib/speech'
import { LESSON_PEARLS, levelInfo, useProgress } from '../store/progress'

/** Mon récif : la scène en grand, et les trésors à y poser. */
export function ReefPage() {
  const pearls = useProgress((s) => s.pearls)
  const reef = useProgress((s) => s.reef)
  const buy = useProgress((s) => s.buyTreasure)
  const level = useProgress((s) => levelInfo(s.xp).level)
  const rate = useProgress((s) => s.settings.speechRate)
  // Le guide s'ouvre à la première visite, puis sur demande (/recif?guide=1).
  const seen = useProgress((s) => s.reefGuideSeen)
  const markSeen = useProgress((s) => s.markReefGuideSeen)
  const [params, setParams] = useSearchParams()
  const guide = !seen || params.has('guide')
  const closeGuide = useCallback(() => {
    markSeen()
    setParams({}, { replace: true })
  }, [markSeen, setParams])
  const [met, setMet] = useState<SeaAvatar | null>(null)
  const present = AVATARS.filter((a) => a.level <= level).length

  const greet = (a: SeaAvatar) => {
    setMet(a)
    void speak(a.ar, rate)
  }

  return (
    <div className="space-y-5">
      {guide && <ReefGuide onClose={closeGuide} />}
      <div className="relative -mx-4 -mt-5">
        <ReefScene deep onAnimal={greet} className="max-h-[40rem] w-full sm:rounded-b-3xl" />
        <div role="status" className="pointer-events-none absolute inset-x-4 top-4">
          {met ? (
            <div key={met.id} className="combo-reste w-fit max-w-[72%] rounded-2xl border border-or-400/60 bg-nuit/80 px-5 py-2 backdrop-blur">
              <Ar text={met.ar} className="text-3xl text-or-300" />
              <div className="text-sm"><i>{met.tr}</i> · {met.fr}</div>
            </div>
          ) : (
            <span className="block w-fit max-w-[62%] rounded-2xl bg-nuit/60 px-3 py-1.5 text-sm backdrop-blur">Touchez un animal : il vous dira son nom</span>
          )}
        </div>
      </div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl">Mon récif</h1>
<p className="muted text-sm">{present} animaux sur {AVATARS.length}. Chaque niveau en attire un, chaque leçon fait pousser une algue ou un corail.</p>
          <button type="button" onClick={() => setParams({ guide: '1' }, { replace: true })} className="min-h-11 text-sm text-lueur-300 underline underline-offset-4">Comment ça marche ?</button>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-or-400/50 px-3 py-1.5 font-display text-lg text-or-300 tabular-nums"><Pearl className="size-5" /> {pearls}</span>
      </div>

      <section className="card"><NextAnimal /></section>

      <section className="space-y-3">
        <h2 className="titre-orne text-lg">Les trésors</h2>
        <p className="muted text-sm">Les perles se gagnent en apprenant : {LESSON_PEARLS} par nouvelle leçon, et avec les <Link to="/" className="text-lueur-300 underline underline-offset-4">quêtes du jour</Link>.</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {TREASURES.map((t) => {
            const owned = reef.includes(t.id)
            const affordable = pearls >= t.price
            return (
              <article key={t.id} className={`card flex flex-col items-center gap-1 p-3 text-center ${owned ? 'border-or-400/60' : ''}`}>
                <svg viewBox="-50 -84 100 92" className={`h-24 w-full ${owned || affordable ? '' : 'opacity-45'}`} aria-hidden>{t.art}</svg>
                <div className="flex items-center gap-1">
                  <Ar text={t.ar} className="text-xl text-or-300" />
                  <SpeakButton text={t.ar} label={`Écouter : ${t.fr}`} className="scale-75" />
                </div>
                <div className="text-sm leading-tight">{t.fr}</div>
                <div className="muted text-xs italic">{t.tr}</div>
                {owned ? (
                  <span className="mt-1 flex min-h-10 items-center text-sm text-or-400">dans le récif</span>
                ) : (
                  <button
                    disabled={!affordable}
                    onClick={() => { buy(t.id, t.price); rewarded(t.fr) }}
                    aria-label={`Poser ${t.fr} pour ${t.price} perles`}
                    className={`${affordable ? 'btn-primary' : 'btn-soft'} mt-1 min-h-10 w-full text-sm`}
                  >
                    {affordable ? 'Poser' : `Encore ${t.price - pearls}`} · {t.price} <Pearl />
                  </button>
                )}
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
