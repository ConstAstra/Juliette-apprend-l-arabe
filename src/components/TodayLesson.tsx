import { Link } from 'react-router-dom'
import { DAILY_LESSONS, nextDailyLesson } from '../lib/dailyLessons'
import { todayKey, useProgress } from '../store/progress'
import { Ornate } from './Ornate'
import { Seal } from './Seal'

/** Carte d'accueil : la leçon de dix minutes du jour, ou son sceau une fois accomplie. */
export function TodayLesson() {
  const done = useProgress((s) => s.dailyDone)
  const next = nextDailyLesson(done)
  const today = todayKey()
  const doneToday = Object.entries(done).filter(([, v]) => v.date === today).length

  if (!next) {
    return (
      <Ornate>
        <p className="font-display text-xl text-or-300">Parcours quotidien achevé</p>
        <p className="muted text-sm">Les {DAILY_LESSONS.length} leçons sont scellées. Les révisions et les jeux vous attendent.</p>
      </Ornate>
    )
  }

  return (
    <Ornate>
      <div className="flex items-center gap-4">
        <Seal n={next.day} state={doneToday ? 'done' : 'current'} />
        <div className="min-w-0 flex-1">
          <p className="text-xs tracking-[0.18em] text-lueur-300 uppercase">{doneToday ? 'Leçon du jour accomplie' : 'Leçon du jour · ≈ 10 min'}</p>
          <p className="font-display text-xl text-or-300">
            {doneToday ? 'À demain !' : `Jour ${next.day} · ${next.tier.title}`}
          </p>
          <p className="muted text-sm">
            {doneToday
              ? `Prochaine leçon : jour ${next.day}, palier ${next.tier.level}.${next.tier.order}.`
              : `Palier ${next.tier.level}.${next.tier.order}, leçon ${next.index} / ${next.count} : ${next.words.length} mots, grammaire, écoute, défi.`}
          </p>
        </div>
      </div>
      <Link to={`/lecons/${next.id}`} className={`${doneToday ? 'btn-soft' : 'btn-primary'} mt-3 w-full`}>
        {doneToday ? 'Faire la suivante en avance' : 'Commencer la leçon'}
      </Link>
    </Ornate>
  )
}
