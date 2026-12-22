import type { ReactNode } from 'react'

/** Trésors du récif. Chaque dessin a son origine au milieu de sa base ; x et y le placent dans la scène. */
export interface Treasure {
  id: string
  ar: string
  tr: string
  fr: string
  price: number
  x: number
  y: number
  scale?: number
  art: ReactNode
}

const OR = '#ddbb72'
const OR_CLAIR = '#f0d9a0'
const OR_SOMBRE = '#8a6a34'

export const TREASURES: Treasure[] = [
  {
    id: 'etoile', ar: 'نَجْمُ الْبَحْرِ', tr: 'najmu l-baḥr', fr: 'l’étoile de mer', price: 10, x: 128, y: 300,
    art: (
      <g>
        <path d="M0-26 6-13 20-13 9-4 14 9 0 1-14 9-9-4-20-13-6-13Z" fill="#e88a83" stroke="#f6b5a8" strokeLinejoin="round" strokeWidth="2" />
        <g fill="#fbd9cf"><circle cx="0" cy="-8" r="1.6" /><circle cx="-6" cy="-9" r="1.1" /><circle cx="6" cy="-9" r="1.1" /><circle cx="0" cy="-16" r="1.1" /><circle cx="-6" cy="1" r="1.1" /><circle cx="6" cy="1" r="1.1" /></g>
      </g>
    ),
  },
  {
    id: 'corail', ar: 'مَرْجَانٌ', tr: 'marjān', fr: 'le corail', price: 20, x: 44, y: 292,
    art: (
      <g fill="none" stroke="#d96a78" strokeLinecap="round" strokeWidth="6">
        <path d="M0 0V-24M0-12Q-14-16-15-34M0-20Q12-24 13-44M-15-26Q-23-28-24-38M13-34Q22-36 23-48M0-24Q-2-40 2-52" />
        <path d="M0-4V-24M-14-28V-34M12-36V-43" stroke="#f3a0a0" strokeWidth="2" />
      </g>
    ),
  },
  {
    id: 'perle', ar: 'لُؤْلُؤَةٌ', tr: 'lu’lu’a', fr: 'la perle', price: 30, x: 182, y: 304,
    art: (
      <g>
        <path d="M-24-10Q-20-34 0-34T24-10Z" fill="#7c6aa8" stroke="#b9a7dd" strokeWidth="1.5" />
        <path d="M0-33V-11M-10-31-7-11M10-31 7-11M-18-24-13-11M18-24 13-11" stroke="#b9a7dd" strokeOpacity=".6" />
        <path d="M-25-9Q0 8 25-9L20 0Q0 8-20 0Z" fill="#5d4d88" stroke="#b9a7dd" strokeWidth="1.5" />
        <circle cx="0" cy="-10" r="7" fill="#fdf6e6" /><circle cx="-2" cy="-12.500" r="2" fill="#fff" />
      </g>
    ),
  },
  {
    id: 'ancre', ar: 'مِرْسَاةٌ', tr: 'mirsāt', fr: 'l’ancre', price: 40, x: 92, y: 300,
    art: (
      <g fill="none" stroke="#93a3c4" strokeLinecap="round" strokeWidth="5" transform="rotate(14)">
        <circle cx="0" cy="-58" r="6" strokeWidth="4" />
        <path d="M0-51V-4M-13-42H13M-22-20Q-18-2 0-2T22-20" />
        <path d="M-26-16-22-24-15-18M26-16 22-24 15-18" strokeWidth="3.500" />
      </g>
    ),
  },
  {
    id: 'amphore', ar: 'جَرَّةٌ', tr: 'jarra', fr: 'l’amphore', price: 50, x: 236, y: 304,
    art: (
      <g transform="rotate(-16)">
        <path d="M-7-52H7L6-42Q20-34 17-18 14-2 0 0-14-2-17-18-20-34-6-42Z" fill="#b0683f" stroke={OR} strokeWidth="1.500" />
        <path d="M-7-48Q-22-48-16-31M7-48Q22-48 16-31" fill="none" stroke="#b0683f" strokeWidth="4" />
        <path d="M-18-24H18M-17-18H17" stroke={OR} strokeWidth="1.500" />
        <path d="m-12-21 3-2 3 2-3 2ZM-3-21l3-2 3 2-3 2ZM6-21l3-2 3 2-3 2Z" fill={OR_CLAIR} />
      </g>
    ),
  },
  {
    id: 'lanterne', ar: 'فَانُوسٌ', tr: 'fānūs', fr: 'la lanterne', price: 70, x: 282, y: 300,
    art: (
      <g>
        <circle cx="0" cy="-26" r="34" fill={OR} opacity=".16" className="lueur-vive" />
        <path d="M-9 0H9L12-6H-12ZM-8-44Q0-62 8-44ZM-12-44H12L9-40H-9Z" fill={OR_SOMBRE} stroke={OR} />
        <path d="M-9-40H9L13-23 9-6H-9L-13-23Z" fill="#f0c56a" fillOpacity=".55" stroke={OR} strokeWidth="1.500" />
        <path d="M-9-40 9-6M9-40-9-6M-13-23H13M0-40V-6" stroke={OR_SOMBRE} />
        <circle cx="0" cy="-23" r="4" fill="#fff6d8" /><circle cx="0" cy="-60" r="3" fill="none" stroke={OR} />
      </g>
    ),
  },
  {
    id: 'coffre', ar: 'صُنْدُوقٌ', tr: 'ṣundūq', fr: 'le coffre', price: 90, x: 326, y: 306,
    art: (
      <g>
        <path d="M-24-22Q-24-42 0-42T24-22Z" fill="#6e4a2c" stroke={OR} strokeWidth="1.500" transform="rotate(-12 -24 -22)" />
        <g fill={OR_CLAIR}><circle cx="-14" cy="-23" r="4" /><circle cx="-6" cy="-25" r="4" /><circle cx="3" cy="-24" r="4" /><circle cx="12" cy="-23" r="4" /></g>
        <path d="M-24-21H24V0H-24Z" fill="#7f5633" stroke={OR} strokeWidth="1.500" />
        <path d="M-15-21V0M15-21V0" stroke={OR} strokeWidth="3" /><rect x="-4" y="-16" width="8" height="9" rx="1.500" fill={OR} />
      </g>
    ),
  },
  {
    id: 'arc', ar: 'قَوْسٌ', tr: 'qaws', fr: 'l’arc andalou', price: 120, x: 150, y: 288, scale: 1.05,
    art: (
      <g>
        <path d="M-34 0V-70H34V0H22V-26A23 23 0 1 0-22-26V0Z" fill="#3c4a70" stroke="#8fa0cb" strokeWidth="1.200" />
        <path d="M-22-26A23 23 0 1 1 22-26" fill="none" stroke={OR} strokeDasharray="5 4" strokeWidth="4" />
        <path d="M-34-64H34M-30-67H30" stroke="#8fa0cb" strokeOpacity=".6" />
        <path d="M-34-20-28-10-34 0ZM34-46 27-40 34-30Z" fill="#111a31" />
      </g>
    ),
  },
  {
    id: 'boutre', ar: 'سَفِينَةٌ', tr: 'safīna', fr: 'le boutre', price: 160, x: 118, y: 99, scale: 0.8,
    art: (
      <g className="houle">
        <path d="M-30-8Q-14-2 6-3T36-18Q30 6 8 7H-16Q-28 5-30-8Z" fill="#5b3b25" stroke={OR} strokeWidth="1.200" />
        <path d="M2-4V-58" stroke="#c9a878" strokeWidth="2" /><path d="M-22-14Q8-30 16-66 28-32 22-12 0-6-22-14Z" fill="#efe2c4" stroke={OR} />
      </g>
    ),
  },
  {
    id: 'phare', ar: 'مَنَارَةٌ', tr: 'manāra', fr: 'le phare', price: 220, x: 34, y: 100, scale: 0.8,
    art: (
      <g>
        <path d="M0-66 150-92V-34Z" fill={OR_CLAIR} opacity=".13" className="lueur-vive" />
        <path d="M-34 4Q-18-12 0-10T32 4Z" fill="#1c2745" />
        <path d="M-10-9-7-56H7L10-9Z" fill="#cfd6ea" /><path d="M-9-24-8-34H8L9-24ZM-7.500-44-7-52H7L7.500-44Z" fill="#a9492a" />
        <path d="M-10-56H10V-59H-10Z" fill={OR} /><rect x="-6" y="-70" width="12" height="11" fill="#fff0bd" stroke={OR} /><path d="M-8-70Q0-82 8-70Z" fill={OR_SOMBRE} stroke={OR} />
      </g>
    ),
  },
]
