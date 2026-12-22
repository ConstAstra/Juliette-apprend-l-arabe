import { Link } from 'react-router-dom'

/** Bouton bien visible vers le guide du récif, avec un doigt qui tapote. */
export function GuideButton({ className = '' }: { className?: string }) {
  return (
    <Link to="/recif?guide=1" className={`btn-primary w-fit text-sm ${className}`}>
      <svg viewBox="0 0 24 24" className="tapote size-6 shrink-0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" aria-hidden>
        <path d="M9 12.500V5.500a1.700 1.700 0 0 1 3.400 0V11l5 1.200c1.300.3 2.100 1.400 1.900 2.700l-.6 3.600c-.2 1.500-1.300 2.500-2.800 2.500h-3.700c-1 0-1.900-.4-2.500-1.200L5.800 15c-1-1.500.8-3 2-1.800Z" />
        <path d="M6.500 5.500a4.300 4.300 0 0 1 8.400 0" />
      </svg>
      Clique ici&nbsp;: comment ça marche&nbsp;?
    </Link>
  )
}
