import { Link } from 'react-router-dom'
import { PhraseRow } from '../components/PhraseRow'
import { useProgress } from '../store/progress'

/** Le carnet personnel : les mots marqués d'une étoile, où qu'ils aient été rencontrés. */
export function FavoritesPage() {
  const favorites = Object.values(useProgress((s) => s.favorites))

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl">Mes mots favoris</h1>
        <p className="muted">
          Touchez l’étoile à côté de n’importe quel mot, dans une leçon, une fiche ou un texte, pour le garder ici. Vos favoris rejoignent aussi le paquet de révision « Vocabulaire ».
        </p>
      </div>
      {favorites.length ? (
        <>
          <div className="card divide-y divide-trait/60">
            {favorites.map((f) => <PhraseRow key={f.ar} phrase={f} />)}
          </div>
          <Link to="/revisions/vocabulaire" className="btn-primary w-full">Réviser mon vocabulaire</Link>
        </>
      ) : (
        <div className="card text-center">
          <p className="font-display text-xl text-or-300">Aucun favori pour l’instant</p>
          <p className="muted mt-1 text-sm">Commencez par une fiche du vocabulaire, et touchez l’étoile des mots que vous aimez.</p>
          <Link to="/vocabulaire" className="btn-soft mt-3">Ouvrir le vocabulaire</Link>
        </div>
      )}
    </div>
  )
}
