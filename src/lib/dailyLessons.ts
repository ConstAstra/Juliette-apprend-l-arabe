import { TIERS } from '../data/tiers'
import type { Lesson, Phrase, QuizQuestion, Tier, Word } from '../data/types'

/** Une leçon quotidienne d'une dizaine de minutes, tirée d'un palier. */
export interface DailyLesson {
  id: string
  tier: Tier
  /** Rang dans le palier (1, 2, 3…). */
  index: number
  /** Nombre de leçons du palier. */
  count: number
  /** Rang dans tout le parcours (« jour 1, jour 2… »). */
  day: number
  words: Word[]
  letterId?: string
  grammar: Lesson
  quiz: QuizQuestion
  /** Phrase à comprendre à l'oreille, et autres phrases du palier pour les fausses pistes. */
  listen: Phrase
  decoys: Phrase[]
}

const CHUNK = 5

/** Paquets de cinq mots ; un reste trop court rejoint le paquet précédent. */
function chunk(words: Word[]): Word[][] {
  const groups: Word[][] = []
  for (let i = 0; i < words.length; i += CHUNK) groups.push(words.slice(i, i + CHUNK))
  if (groups.length > 1 && groups[groups.length - 1].length < 3) {
    const last = groups.pop()!
    groups[groups.length - 1].push(...last)
  }
  return groups
}

function lessonsOf(tier: Tier): Omit<DailyLesson, 'day'>[] {
  const groups = chunk(tier.vocabulary)
  // Les répliques du podcast complètent les phrases de l'histoire pour l'exercice d'écoute.
  const sentences: Phrase[] = [...tier.story.lines, ...tier.podcast.lines.map((l) => ({ ar: l.ar, tr: '', fr: l.fr }))]
  return groups.map((words, i) => {
    const listen = sentences[i % sentences.length]
    return {
      id: `${tier.id}-j${i + 1}`,
      tier,
      index: i + 1,
      count: groups.length,
      words,
      letterId: tier.letters?.length ? tier.letters[i % tier.letters.length] : undefined,
      grammar: tier.grammar.lessons[i % tier.grammar.lessons.length],
      quiz: tier.grammar.quiz[i % tier.grammar.quiz.length],
      listen,
      decoys: sentences.filter((s) => s.fr !== listen.fr),
    }
  })
}

export const DAILY_LESSONS: DailyLesson[] = TIERS.flatMap(lessonsOf).map((l, i) => ({ ...l, day: i + 1 }))

export const dailyLessonById = (id: string) => DAILY_LESSONS.find((l) => l.id === id)

/** La prochaine leçon à faire : la première qui n'est pas encore accomplie. */
export const nextDailyLesson = (done: Record<string, unknown>) => DAILY_LESSONS.find((l) => !done[l.id])
