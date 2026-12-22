/** La perle, monnaie du récif. */
export const Pearl = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 20 20" className={`inline-block shrink-0 ${className}`} aria-hidden>
    <circle cx="10" cy="10" r="8" fill="#efe6d6" />
    <path d="M10 18a8 8 0 0 0 7.500-10.800A8.500 8.500 0 0 1 4 15.300 8 8 0 0 0 10 18Z" fill="#b9a7dd" fillOpacity=".55" />
    <circle cx="7" cy="7" r="2.300" fill="#fff" />
  </svg>
)
