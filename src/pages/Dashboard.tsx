import { Link } from 'react-router-dom'
import { DailyExpression } from '../components/DailyExpression'
import { DailyGoal } from '../components/DailyGoal'
import { Medallion } from '../components/Medallion'
import { NightWord } from '../components/NightWord'
import { Quests } from '../components/Quests'
import { ReefHero } from '../components/ReefHero'
import { TodayLesson } from '../components/TodayLesson'
import { LETTERS } from '../data/letters'
import { deckStats } from '../lib/srs'
import { useProgress } from '../store/progress'

export function Dashboard() {
  const progress = useProgress()
  const seen = Object.keys(progress.seenLetters).length
  const dueToday = deckStats('vocabulaire', progress).today + deckStats('grammaire', progress).today
  const favorites = Object.keys(progress.favorites).length

  const tiles = [
    { to: '/alphabet', ar: 'أَبْجَد', title: 'Alphabet', sub: `${seen} / ${LETTERS.length} lettres` },
    { to: '/revisions', ar: 'كَلِمَات', title: 'Révisions', sub: dueToday ? `${dueToday} cartes` : 'À jour' },
    { to: '/jeux', ar: 'أَلْعَاب', title: 'Jeux', sub: 'Racines, dictée…' },
    { to: '/vocabulaire', ar: 'بَحْر', title: 'Le monde de Juliette', sub: 'Plongée, crêpes…' },
    { to: '/vocabulaire/plaintes-patients', ar: 'طَبِيب', title: 'Les patients', sub: 'Corps, maux' },
    { to: '/favoris', ar: 'نُجُوم', title: 'Favoris', sub: `${favorites} mot${favorites > 1 ? 's' : ''}` },
    { to: '/bibliotheque', ar: 'كُتُب', title: 'Bibliothèque', sub: 'Juḥā, Sindbad' },
    { to: '/histoire', ar: 'تَارِيخ', title: 'Histoire', sub: 'Bagdad, Avicenne' },
    { to: '/paliers', ar: 'طَرِيق', title: 'Les paliers', sub: 'De A1 à C1' },
  ]

  return (
    <div className="space-y-6">
      <ReefHero />

      <TodayLesson />

      <Quests />

      <section className="card">
        <DailyGoal />
      </section>

      <DailyExpression />

      <NightWord />

      <section className="space-y-3">
        <h2 className="titre-orne text-lg">Explorer</h2>
        <div className="grid grid-cols-3 gap-2">
          {tiles.map((t) => (
            <Link key={t.to} to={t.to} className="card flex flex-col items-center gap-1.5 p-2.5 text-center transition hover:border-or-400/60">
              <Medallion text={t.ar} />
              <span className="text-sm leading-tight font-bold">{t.title}</span>
              <span className="muted text-[0.7rem] leading-tight">{t.sub}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
