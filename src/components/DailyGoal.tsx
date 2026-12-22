import { levelInfo, streak, todayKey, useProgress } from '../store/progress'
import { ProgressBar } from './ProgressBar'

/** « Mon élan » : l'anneau de l'objectif du jour, le niveau et la série de jours, réunis. */
export function DailyGoal() {
  const goal = useProgress((s) => s.settings.dailyGoal)
  const today = useProgress((s) => s.activity[todayKey()] ?? 0)
  const xp = useProgress((s) => s.xp)
  const days = useProgress((s) => streak(s.activity))
  const lvl = levelInfo(xp)
  const ratio = Math.min(1, today / goal)
  const reached = today >= goal
  const r = 30
  const c = 2 * Math.PI * r

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        <svg viewBox="0 0 72 72" className={`size-20 shrink-0 -rotate-90 ${reached ? 'drop-shadow-[0_0_10px_rgb(221_187_114/0.7)]' : ''}`} role="img" aria-label={`Objectif du jour : ${today} sur ${goal} XP`}>
          <defs>
            <linearGradient id="anneau" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#5fdcc9" />
              <stop offset="1" stopColor="#ddbb72" />
            </linearGradient>
          </defs>
          <circle cx="36" cy="36" r={r} fill="none" stroke="#2a3557" strokeWidth="6" />
          <circle
            cx="36" cy="36" r={r} fill="none"
            stroke={reached ? '#ddbb72' : 'url(#anneau)'} strokeWidth="6" strokeLinecap="round"
            strokeDasharray={c} strokeDashoffset={c * (1 - ratio)}
            className="transition-[stroke-dashoffset] duration-700"
          />
        </svg>
        <div className="min-w-0 flex-1">
          <div className="text-xs tracking-[0.15em] text-lueur-300 uppercase">Objectif du jour</div>
          <div className="font-display text-2xl text-or-300 tabular-nums">{today} / {goal} XP</div>
          <div className="muted text-sm">{reached ? 'Atteint ✦ la nuit vous appartient.' : `Encore ${goal - today} XP pour l’atteindre.`}</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 border-t border-trait/60 pt-3 text-sm">
        <div>
          <div className="flex justify-between"><span className="text-or-300">Niveau {lvl.level}</span><span className="muted tabular-nums">{xp} XP</span></div>
          <ProgressBar value={lvl.ratio} className="mt-1.5" />
        </div>
        <div className="text-right">
          <div className="text-or-300">Série</div>
          <div className="muted tabular-nums">{days} jour{days > 1 ? 's' : ''} d’affilée</div>
        </div>
      </div>
    </div>
  )
}
