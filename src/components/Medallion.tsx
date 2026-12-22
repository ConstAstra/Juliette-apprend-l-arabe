/** Médaillon d'or : une étoile à huit branches qui porte un mot arabe, à la place d'un emoji. */
export function Medallion({ text, size = 'md', className = '' }: { text: string; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const box = { sm: 'size-11', md: 'size-14', lg: 'size-20' }[size]
  // Plus le mot est long, plus la calligraphie se resserre pour tenir dans l'étoile.
  const letters = [...text.replace(/[\u064B-\u0652\u0670]/g, '')].length
  const font = { sm: letters > 4 ? 'text-[0.7rem]' : 'text-sm', md: letters > 5 ? 'text-sm' : 'text-base', lg: letters > 5 ? 'text-lg' : 'text-2xl' }[size]
  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center text-or-400 ${box} ${className}`} aria-hidden>
      <svg viewBox="0 0 48 48" className="absolute inset-0 size-full drop-shadow-[0_0_6px_rgb(221_187_114/0.35)]">
        <g fill="#111a31" stroke="currentColor" strokeWidth="1.2">
          <rect x="9" y="9" width="30" height="30" />
          <rect x="9" y="9" width="30" height="30" transform="rotate(45 24 24)" />
        </g>
        <circle cx="24" cy="24" r="14.5" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.8" />
      </svg>
      <span lang="ar" dir="rtl" className={`relative font-arabic leading-none text-or-300 ${font}`}>{text}</span>
    </span>
  )
}
