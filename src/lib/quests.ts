import type { DailyEvent, DailyState } from '../store/progress'

/** Trois quêtes par jour : la leçon, toujours, et deux autres qui changent. */
export interface Quest {
  id: string
  label: string
  event: DailyEvent | 'xp'
  target: number
  /** Où aller pour l'accomplir. */
  to: string
}

export const QUEST_PEARLS = 5
export const CHEST_PEARLS = 10

const LESSON: Quest = { id: 'lecon', label: 'Accomplir une leçon', event: 'lecon', target: 1, to: '/lecons' }
const POOL: Quest[] = [
  { id: 'reussite', label: 'Réussir 15 questions ou cartes', event: 'reussite', target: 15, to: '/revisions' },
  { id: 'jeu', label: 'Jouer une partie', event: 'jeu', target: 1, to: '/jeux' },
  { id: 'combo', label: 'Enchaîner 5 bonnes réponses', event: 'combo', target: 5, to: '/jeux/oreille' },
  { id: 'ecoute', label: 'Écouter 8 mots', event: 'ecoute', target: 8, to: '/vocabulaire' },
  { id: 'xp', label: 'Gagner 40 XP', event: 'xp', target: 40, to: '/jeux' },
]

/** Les quêtes d'une date : les mêmes toute la journée. */
export function questsFor(day: string): Quest[] {
  const [y, m, d] = day.split('-').map(Number)
  const n = Math.floor(Date.UTC(y, m - 1, d) / 86400000)
  const i = n % POOL.length
  const j = (i + 1 + (Math.floor(n / POOL.length) % (POOL.length - 1))) % POOL.length
  return [LESSON, POOL[i], POOL[j]]
}

export const questProgress = (q: Quest, daily: DailyState, xpToday: number) =>
  Math.min(q.target, q.event === 'xp' ? xpToday : (daily.counts[q.event] ?? 0))
