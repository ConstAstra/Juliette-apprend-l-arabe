import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { PROFILES_KEY, useProfiles } from './profiles'
import type { Phrase } from '../data/types'

export const progressKey = (profileId: string) => `jaa-progression-${profileId}`

const dateKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export const todayKey = () => dateKey(new Date())

export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number)
  return dateKey(new Date(y, m - 1, d + n))
}

/** Intervalle (en jours) avant la prochaine révision, selon la boîte atteinte. */
export const LEITNER_DAYS = [0, 1, 2, 4, 8, 16]

export interface Settings {
  /** Afficher les voyelles brèves et autres diacritiques. */
  tashkeel: boolean
  translit: boolean
  speechRate: number
  /** XP visée chaque jour. */
  dailyGoal: number
  /** Petites notes et vibrations après chaque réponse. */
  sounds: boolean
}

/** Ce que comptent les quêtes du jour. */
export type DailyEvent = 'lecon' | 'reussite' | 'jeu' | 'combo' | 'ecoute'

export interface DailyState {
  date: string
  counts: Partial<Record<DailyEvent, number>>
  /** Quêtes dont la récompense a été récoltée. */
  claimed: string[]
}

export interface LeitnerEntry {
  /** Boîte de 1 à 5. */
  box: number
  /** Prochaine révision (AAAA-MM-JJ). */
  due: string
}

export type DeckId = 'vocabulaire' | 'grammaire'

export interface Placement {
  level: string
  date: string
}

export interface ProgressData {
  xp: number
  /** Jours d'activité (AAAA-MM-JJ) → XP gagnée ce jour-là. */
  activity: Record<string, number>
  seenLetters: Record<string, true>
  /** Onglets terminés, par palier. */
  completed: Record<string, string[]>
  seenThemes: Record<string, true>
  bestRecognition: number
  seenRefs: Record<string, true>
  readTexts: Record<string, true>
  /** Leçons quotidiennes accomplies → date et score. */
  dailyDone: Record<string, { date: string; score: number }>
  /** Mots mis en favori, indexés par leur graphie arabe. */
  favorites: Record<string, Phrase>
  /** Expressions du jour découvertes → date de découverte. */
  seenExpressions: Record<string, string>
  /** Meilleur score par jeu. */
  games: Record<string, number>
  seenHistory: Record<string, true>
  /** Deux paquets Leitner séparés : vocabulaire et grammaire. */
  srs: Record<DeckId, Record<string, LeitnerEntry>>
  placement: Placement | null
  /** Monnaie du récif : elle se gagne en apprenant, jamais autrement. */
  pearls: number
  /** Trésors posés dans le récif. */
  reef: string[]
  daily: DailyState
  /** Le guide du récif a été lu ou passé. */
  reefGuideSeen: boolean
  settings: Settings
}

interface ProgressActions {
  addXp: (amount: number) => void
  markLetterSeen: (id: string) => void
  completeTab: (tierId: string, tabId: string, xp?: number) => void
  markThemeSeen: (id: string) => void
  recordRecognition: (score: number) => void
  markRefSeen: (id: string) => void
  markTextRead: (id: string) => void
  completeDailyLesson: (id: string, score: number) => void
  toggleFavorite: (phrase: Phrase) => void
  markExpressionSeen: (id: string) => void
  recordGame: (id: string, score: number) => void
  markHistorySeen: (id: string) => void
  reviewCard: (deck: DeckId, cardId: string, known: boolean) => void
  setPlacement: (level: string) => void
  /** Compte un événement du jour ; « combo » retient le maximum. */
  bump: (event: DailyEvent, value?: number) => void
  claimQuest: (id: string, pearls: number) => void
  buyTreasure: (id: string, price: number) => void
  markReefGuideSeen: () => void
  updateSettings: (patch: Partial<Settings>) => void
  reset: () => void
}

export const INITIAL_PROGRESS: ProgressData = {
  xp: 0,
  activity: {},
  seenLetters: {},
  completed: {},
  seenThemes: {},
  bestRecognition: 0,
  seenRefs: {},
  readTexts: {},
  dailyDone: {},
  favorites: {},
  seenExpressions: {},
  games: {},
  seenHistory: {},
  srs: { vocabulaire: {}, grammaire: {} },
  placement: null,
  pearls: 15,
  reef: [],
  daily: { date: '', counts: {}, claimed: [] },
  reefGuideSeen: false,
  settings: { tashkeel: true, translit: true, speechRate: 0.85, dailyGoal: 30, sounds: true },
}

/** Perles offertes pour une leçon du jour, la première fois. */
export const LESSON_PEARLS = 10

/** L'état du jour, remis à zéro quand la date a changé. */
export const todayOf = (daily: DailyState): DailyState =>
  daily.date === todayKey() ? daily : { date: todayKey(), counts: {}, claimed: [] }

export const useProgress = create<ProgressData & ProgressActions>()(
  persist(
    (set, get) => ({
      ...INITIAL_PROGRESS,
      addXp: (amount) => {
        const day = todayKey()
        const { xp, activity } = get()
        set({ xp: xp + amount, activity: { ...activity, [day]: (activity[day] ?? 0) + amount } })
      },
      markLetterSeen: (id) => {
        if (get().seenLetters[id]) return
        set({ seenLetters: { ...get().seenLetters, [id]: true } })
        get().addXp(2)
      },
      completeTab: (tierId, tabId, xp = 10) => {
        const done = get().completed[tierId] ?? []
        if (done.includes(tabId)) return
        set({ completed: { ...get().completed, [tierId]: [...done, tabId] } })
        get().addXp(xp)
      },
      markThemeSeen: (id) => {
        if (get().seenThemes[id]) return
        set({ seenThemes: { ...get().seenThemes, [id]: true } })
        get().addXp(5)
      },
      recordRecognition: (score) => {
        set({ bestRecognition: Math.max(get().bestRecognition, score) })
        get().addXp(score)
        get().bump('jeu')
      },
      markRefSeen: (id) => {
        if (get().seenRefs[id]) return
        set({ seenRefs: { ...get().seenRefs, [id]: true } })
        get().addXp(5)
      },
      markTextRead: (id) => {
        if (get().readTexts[id]) return
        set({ readTexts: { ...get().readTexts, [id]: true } })
        get().addXp(15)
      },
      recordGame: (id, score) => {
        set({ games: { ...get().games, [id]: Math.max(get().games[id] ?? 0, score) } })
        get().addXp(score)
        get().bump('jeu')
      },
      markExpressionSeen: (id) => {
        if (get().seenExpressions[id]) return
        set({ seenExpressions: { ...get().seenExpressions, [id]: todayKey() } })
        get().addXp(2)
      },
      toggleFavorite: (phrase) => {
        const favorites = { ...get().favorites }
        if (favorites[phrase.ar]) delete favorites[phrase.ar]
        else favorites[phrase.ar] = { ar: phrase.ar, tr: phrase.tr, fr: phrase.fr }
        set({ favorites })
      },
      completeDailyLesson: (id, score) => {
        const first = !get().dailyDone[id]
        set({ dailyDone: { ...get().dailyDone, [id]: { date: get().dailyDone[id]?.date ?? todayKey(), score: Math.max(score, get().dailyDone[id]?.score ?? 0) } } })
        // La première fois : 20 XP plus le score ; une reprise rapporte seulement le score.
        get().addXp(first ? 20 + score : score)
        if (first) set({ pearls: get().pearls + LESSON_PEARLS })
        get().bump('lecon')
      },
      markHistorySeen: (id) => {
        if (get().seenHistory[id]) return
        set({ seenHistory: { ...get().seenHistory, [id]: true } })
        get().addXp(5)
      },
      reviewCard: (deck, cardId, known) => {
        const previous = get().srs[deck][cardId]?.box ?? 0
        const box = known ? Math.min(previous + 1, 5) : 1
        const entry = { box, due: addDays(todayKey(), known ? LEITNER_DAYS[box] : 0) }
        set({ srs: { ...get().srs, [deck]: { ...get().srs[deck], [cardId]: entry } } })
        get().addXp(known ? 2 : 1)
      },
      bump: (event, value = 1) => {
        const day = todayOf(get().daily)
        const before = day.counts[event] ?? 0
        const after = event === 'combo' ? Math.max(before, value) : before + value
        set({ daily: { ...day, counts: { ...day.counts, [event]: after } } })
      },
      claimQuest: (id, pearls) => {
        const day = todayOf(get().daily)
        if (day.claimed.includes(id)) return
        set({ daily: { ...day, claimed: [...day.claimed, id] }, pearls: get().pearls + pearls })
      },
      buyTreasure: (id, price) => {
        const { pearls, reef } = get()
        if (reef.includes(id) || pearls < price) return
        set({ pearls: pearls - price, reef: [...reef, id] })
      },
      setPlacement: (level) => {
        set({ placement: { level, date: todayKey() } })
        get().addXp(10)
      },
      markReefGuideSeen: () => set({ reefGuideSeen: true }),
      updateSettings: (patch) => set({ settings: { ...get().settings, ...patch } }),
      reset: () => set({ ...INITIAL_PROGRESS }),
    }),
    {
      name: progressKey(readActiveId()),
      storage: createJSONStorage(() => localStorage),
      version: 1,
      partialize: (s) => {
        const data: Partial<ProgressData> = {}
        for (const k of Object.keys(INITIAL_PROGRESS) as (keyof ProgressData)[]) {
          ;(data as Record<string, unknown>)[k] = s[k]
        }
        return data as ProgressData
      },
      // Un profil neuf n'a rien en stockage : on repart des valeurs initiales plutôt
      // que de conserver l'état du profil précédent.
      merge: (persisted, current) => ({
        ...current,
        ...INITIAL_PROGRESS,
        ...((persisted as Partial<ProgressData>) ?? {}),
        settings: { ...INITIAL_PROGRESS.settings, ...((persisted as Partial<ProgressData>)?.settings ?? {}) },
        srs: { ...INITIAL_PROGRESS.srs, ...((persisted as Partial<ProgressData>)?.srs ?? {}) },
      }),
    },
  ),
)

/** Lit le profil actif directement dans le stockage, avant même l'hydratation des profils. */
function readActiveId(): string {
  try {
    const raw = localStorage.getItem(PROFILES_KEY)
    return (raw && JSON.parse(raw)?.state?.activeId) || 'juliette'
  } catch {
    return 'juliette'
  }
}

/** Bascule la progression vers un autre profil, sans recharger la page. */
export async function switchProfile(profileId: string) {
  useProfiles.getState().setActive(profileId)
  useProgress.persist.setOptions({ name: progressKey(profileId) })
  await useProgress.persist.rehydrate()
}

/* ---------- Dérivés : niveau, série, badges ---------- */

/** XP cumulée nécessaire pour atteindre un niveau : 0, 100, 300, 600, 1000… */
export const xpForLevel = (level: number) => 50 * (level - 1) * level

export function levelInfo(xp: number) {
  let level = 1
  while (xp >= xpForLevel(level + 1)) level++
  const floor = xpForLevel(level)
  const next = xpForLevel(level + 1)
  return { level, current: xp - floor, needed: next - floor, ratio: (xp - floor) / (next - floor) }
}

/**
 * Série de jours. Une nuit de repos par semaine est pardonnée : elle n'allonge pas la série,
 * mais ne la rompt pas non plus.
 */
export function streak(activity: Record<string, number>): number {
  let day = todayKey()
  // La journée en cours n'est pas encore manquée.
  if (!activity[day]) day = addDays(day, -1)
  let count = 0
  let sinceRest = 7
  for (;;) {
    if (activity[day]) {
      count++
      sinceRest++
    } else if (sinceRest >= 7 && activity[addDays(day, -1)]) {
      sinceRest = 0
    } else {
      return count
    }
    day = addDays(day, -1)
  }
}

const NO_TABS: string[] = []
/** Onglets terminés d'un palier (référence stable pour les sélecteurs). */
export const useCompletedTabs = (tierId: string) => useProgress((s) => s.completed[tierId] ?? NO_TABS)
