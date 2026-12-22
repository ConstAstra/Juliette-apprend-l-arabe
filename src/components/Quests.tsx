import { Link } from 'react-router-dom'
import { rewarded } from '../lib/feedback'
import { CHEST_PEARLS, QUEST_PEARLS, questProgress, questsFor } from '../lib/quests'
import { todayKey, todayOf, useProgress } from '../store/progress'
import { Pearl } from './Pearl'

/** Les trois quêtes du jour, et le coffre qui s'ouvre quand elles sont toutes récoltées. */
export function Quests() {
  const daily = todayOf(useProgress((s) => s.daily))
  const xpToday = useProgress((s) => s.activity[todayKey()] ?? 0)
  const claim = useProgress((s) => s.claimQuest)
  const quests = questsFor(todayKey())
  const claimed = quests.filter((q) => daily.claimed.includes(q.id)).length
  const chestReady = claimed === quests.length
  const chestOpen = daily.claimed.includes('coffre')

  const harvest = (id: string, pearls: number) => {
    claim(id, pearls)
    rewarded(`+${pearls} perles`)
  }

  return (
    <section className="card space-y-3">
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg text-or-300">Les quêtes du jour</h2>
        <span className="muted text-sm tabular-nums">{claimed} / {quests.length}</span>
      </div>
      <ul className="space-y-2.5">
        {quests.map((q) => {
          const n = questProgress(q, daily, xpToday)
          const done = n >= q.target
          const taken = daily.claimed.includes(q.id)
          return (
            <li key={q.id} className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                {taken || done ? (
                  <span className={taken ? 'text-brume line-through decoration-or-500' : 'font-bold'}>{q.label}</span>
                ) : (
                  <Link to={q.to} className="font-bold hover:text-or-300">{q.label}</Link>
                )}
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-trait">
                  <div className={`h-full rounded-full transition-all duration-700 ${done ? 'bg-or-400' : 'bg-lueur-400'}`} style={{ width: `${(n / q.target) * 100}%` }} />
                </div>
              </div>
              {taken ? (
                <span className="w-24 text-center text-sm text-or-400">récoltée</span>
              ) : done ? (
                <button className="btn-primary bat min-h-10 w-24 px-2 text-sm" onClick={() => harvest(q.id, QUEST_PEARLS)} aria-label={`Récolter ${QUEST_PEARLS} perles : ${q.label}`}>
                  +{QUEST_PEARLS} <Pearl />
                </button>
              ) : (
                <span className="muted w-24 text-center text-sm tabular-nums">{n} / {q.target}</span>
              )}
            </li>
          )
        })}
      </ul>
      <button
        disabled={!chestReady || chestOpen}
        onClick={() => harvest('coffre', CHEST_PEARLS)}
        className={`flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm transition ${
          chestOpen ? 'border-or-500/40 text-or-400' : chestReady ? 'bat border-or-400 bg-or-400/15 font-bold text-or-300' : 'border-dashed border-trait text-brume'
        }`}
      >
        {chestOpen ? 'Coffre ouvert. De nouvelles quêtes demain.' : chestReady ? <>Ouvrir le coffre : +{CHEST_PEARLS} <Pearl /></> : <>Trois quêtes récoltées ouvrent le coffre : +{CHEST_PEARLS} <Pearl /></>}
      </button>
    </section>
  )
}
