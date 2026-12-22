import { Link } from 'react-router-dom'
import { Avatar } from '../components/Avatar'
import { Medallion } from '../components/Medallion'
import { useActiveProfile } from '../store/profiles'

interface Entry { to: string; ar: string; title: string; text: string }

const SECTIONS: { title: string; entries: Entry[] }[] = [
  {
    title: 'Apprendre',
    entries: [
      { to: '/alphabet', ar: 'أَبْجَد', title: 'L’alphabet', text: 'Les 28 lettres, leurs quatre formes, le tracé et la reconnaissance' },
      { to: '/vocabulaire', ar: 'كَلِمَات', title: 'Vocabulaire', text: 'Le monde de Juliette, le vocabulaire médical et les thèmes généraux' },
      { to: '/favoris', ar: 'نُجُوم', title: 'Mes mots favoris', text: 'Les mots marqués d’une étoile, partout dans l’application' },
      { to: '/expressions', ar: 'تَعَابِير', title: 'Le carnet d’expressions', text: 'Les expressions du jour déjà découvertes' },
      { to: '/fiches', ar: 'قَوَاعِد', title: 'Fiches de référence', text: 'Racines et formes verbales, cas, conjugaison, nombres, expressions' },
    ],
  },
  {
    title: 'Lire et jouer',
    entries: [
      { to: '/bibliotheque', ar: 'كُتُب', title: 'La bibliothèque', text: 'Contes, fables, poésie et textes modernes, du A2 au B2' },
      { to: '/histoire', ar: 'تَارِيخ', title: 'Histoire du monde arabophone', text: 'Des caravanes à la Nahda : sciences, médecine et navigateurs' },
      { to: '/jeux', ar: 'أَلْعَاب', title: 'Les jeux', text: 'Racines, formes verbales, dictée à l’oreille, mémo des abysses' },
    ],
  },
  {
    title: 'Mon parcours',
    entries: [
      { to: '/recif', ar: 'مَرْجَان', title: 'Mon récif', text: 'Le récif vivant, ses animaux et ses trésors' },
      { to: '/progres', ar: 'تَقَدُّم', title: 'Progrès', text: 'Niveau, badges et calendrier de régularité' },
      { to: '/test-niveau', ar: 'مُسْتَوَى', title: 'Test de niveau', text: 'Autoévaluation selon le CECR' },
      { to: '/profils', ar: 'أَنَا', title: 'Profils et réglages', text: 'Diacritiques, voix, objectif du jour, sauvegarde' },
    ],
  },
]

export function MorePage() {
  const profile = useActiveProfile()
  return (
    <div className="space-y-6">
      <h1 className="text-2xl">Plus</h1>
      <Link to="/avatar" className="card flex items-center gap-3">
        <Avatar profile={profile} />
        <div className="flex-1">
          <div className="font-bold">Mon avatar</div>
          <div className="muted text-sm">L’aquarium des animaux marins à débloquer</div>
        </div>
      </Link>
      {SECTIONS.map((section) => (
        <section key={section.title} className="space-y-2">
          <h2 className="titre-orne text-lg">{section.title}</h2>
          <div className="card divide-y divide-trait/60 p-0">
            {section.entries.map((e) => (
              <Link key={e.to} to={e.to} className="flex items-center gap-3 px-4 py-3 transition hover:bg-abysse-2/60">
                <Medallion text={e.ar} />
                <div className="min-w-0 flex-1">
                  <div className="font-bold">{e.title}</div>
                  <div className="muted text-sm">{e.text}</div>
                </div>
                <span className="text-or-400" aria-hidden>›</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
