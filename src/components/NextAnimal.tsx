import { AVATARS } from '../data/avatars'
import { levelInfo, useProgress } from '../store/progress'
import { ProgressBar } from './ProgressBar'
import { SeaAnimal } from './SeaAnimal'

/** L'ombre du prochain animal, et ce qu'il reste d'XP avant sa venue. */
export function NextAnimal() {
  const lvl = useProgress((s) => s.xp)
  const { level, current, needed, ratio } = levelInfo(lvl)
  const next = AVATARS.find((a) => a.level > level)
  const coming = AVATARS.filter((a) => a.level === next?.level)
  if (!next) return <p className="muted text-sm">Tous les animaux ont rejoint ton récif.</p>
  return (
    <div className="flex items-center gap-3">
      <div className="flex shrink-0">
        {coming.map((a) => <SeaAnimal key={a.id} id={a.id} silhouette className={`flotte ${coming.length > 1 ? 'w-14' : 'w-20'}`} />)}
      </div>
      <div className="min-w-0 flex-1">
        <div className="font-bold">Qui arrive au niveau {next.level} ?</div>
        <ProgressBar value={ratio} className="mt-1.5" />
        <div className="muted mt-1 text-sm tabular-nums">Encore {needed - current} XP</div>
      </div>
    </div>
  )
}
