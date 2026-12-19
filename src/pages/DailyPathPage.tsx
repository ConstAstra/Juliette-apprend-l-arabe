import { Link } from 'react-router-dom'
import { Ar } from '../components/Ar'
import { ProgressBar } from '../components/ProgressBar'
import { Seal } from '../components/Seal'
import { TIERS } from '../data/tiers'
import { DAILY_LESSONS, nextDailyLesson } from '../lib/dailyLessons'
import { useProgress } from '../store/progress'

/** Le parcours quotidien : une leçon de dix minutes par jour, palier après palier. */
export function DailyPathPage() {
  const done = useProgress((s) => s.dailyDone)
  const next = nextDailyLesson(done)
  const count = Object.keys(done).length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Le parcours quotidien</h1>
        <p className="muted">
          Dix minutes par jour : un échauffement, cinq mots nouveaux, un point de grammaire, une écoute et un défi. Chaque palier se parcourt en trois jours.
        </p>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-sm">
          <span className="text-or-300">{count} / {DAILY_LESSONS.length} leçons</span>
          <span className="muted">{next ? `Prochaine : jour ${next.day}` : 'Parcours achevé'}</span>
        </div>
        <ProgressBar value={count / DAILY_LESSONS.length} />
      </div>
      {next && (
        <Link to={`/lecons/${next.id}`} className="btn-primary w-full">
          Commencer le jour {next.day} · ≈ 10 min
        </Link>
      )}
      {TIERS.map((tier) => {
        const lessons = DAILY_LESSONS.filter((l) => l.tier.id === tier.id)
        return (
          <section key={tier.id} className="space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-lg text-or-300">{tier.level}.{tier.order} · {tier.title}</h2>
              <Ar text={tier.arTitle} className="shrink-0 text-base text-brume" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {lessons.map((l) => {
                const isDone = !!done[l.id]
                const isNext = l.id === next?.id
                const open = isDone || isNext
                const body = (
                  <>
                    <Seal n={l.day} state={isDone ? 'done' : isNext ? 'current' : 'sealed'} />
                    <span className="text-xs">Jour {l.day}</span>
                    <span className="muted text-[0.7rem] leading-tight">
                      {isDone ? `${done[l.id].score} / ${2 + l.words.length}` : `${l.words.length} mots`}
                    </span>
                  </>
                )
                return open ? (
                  <Link key={l.id} to={`/lecons/${l.id}`} className={`card flex flex-col items-center gap-1 p-2 text-center ${isNext ? 'border-lueur-400/60' : ''}`}>
                    {body}
                  </Link>
                ) : (
                  <div key={l.id} aria-label={`Jour ${l.day}, encore scellé`} className="card flex flex-col items-center gap-1 p-2 text-center opacity-50">
                    {body}
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
