import { Link } from 'react-router-dom'
import { moonPhase } from '../lib/moon'
import { sunSign } from '../lib/zodiac'
import { useActiveProfile } from '../store/profiles'
import { useProgress } from '../store/progress'
import { Ar } from './Ar'
import { GuideButton } from './GuideButton'
import { Pearl } from './Pearl'
import { ReefScene } from './ReefScene'

/** Ouverture de l'accueil : le salut, posé sur le récif vivant. */
export function ReefHero() {
  const profile = useActiveProfile()
  const pearls = useProgress((s) => s.pearls)
  const guideSeen = useProgress((s) => s.reefGuideSeen)
  const moon = moonPhase()
  const sign = sunSign()
  // Le salut suit l'heure : « bonjour » jusqu'à midi, « bonsoir » ensuite.
  const greeting = new Date().getHours() < 12 ? 'صَبَاحُ الْخَيْرِ' : 'مَسَاءُ الْخَيْرِ'

  return (
    <section className="relative -mx-4 -mt-5">
      <Link to="/recif" aria-label="Ouvrir mon récif" className="relative block">
        <ReefScene className="max-h-[30rem] w-full sm:rounded-b-3xl" />
      </Link>
      <div className="pointer-events-none absolute top-3 left-4">
        <Ar as="p" text={greeting} className="lueur-or w-fit text-3xl text-or-300" />
        <h1 className="text-xl">Bienvenue, {profile.name}</h1>
      </div>
      {/* Sur l’accueil, l’invitation disparaît une fois le guide lu. */}
      {!guideSeen && <GuideButton className="absolute top-24 left-4" />}
      <div className="flex items-center justify-between gap-3 px-4 pt-3">
        <p className="muted text-xs">
          <Ar text={moon.ar} className="text-sm text-or-300" /> {moon.fr}<br />
          Le soleil traverse <Ar text={sign.ar} className="text-sm text-or-300" /> ({sign.fr.replace(/^(le|la|les) /, '')})
        </p>
        <Link to="/recif" className="btn-soft min-h-10 shrink-0 px-3 text-sm">
          Mon récif <span className="inline-flex items-center gap-1 text-or-300 tabular-nums"><Pearl /> {pearls}</span>
        </Link>
      </div>
    </section>
  )
}
