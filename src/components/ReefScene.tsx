import { AVATARS } from '../data/avatars'
import { TREASURES } from '../data/treasures'
import { litPath, moonPhase } from '../lib/moon'
import { levelInfo, useProgress } from '../store/progress'

// Ceux-là vivent au fond ; les autres nagent en pleine eau.
const SUR_LE_FOND = ['crabe', 'coquillage', 'homard', 'crevette']
const GRANDS = ['baleine', 'baleine-bleue', 'requin']

const STARS = Array.from({ length: 26 }, (_, i) => ({ x: (i * 71 + 13) % 390, y: ((i * 37 + 9) % 132) - 44, r: 0.5 + (i % 3) * 0.35 }))
// Emplacements des algues, dans l'ordre où elles poussent.
const ALGAE = [16, 372, 352, 70, 262, 206, 306, 112, 28, 386, 224, 166]

/** Le récif : mer de nuit vivante, qui grandit avec les leçons, les niveaux et les trésors. */
export function ReefScene({ className = '' }: { className?: string }) {
  const level = useProgress((s) => levelInfo(s.xp).level)
  const reef = useProgress((s) => s.reef)
  const lessons = useProgress((s) => Object.keys(s.dailyDone).length)
  const moon = moonPhase()
  const animals = AVATARS.filter((a) => a.level <= level)
  const swimmers = animals.filter((a) => !SUR_LE_FOND.includes(a.id))
  const walkers = animals.filter((a) => SUR_LE_FOND.includes(a.id))
  const algae = ALGAE.slice(0, Math.min(ALGAE.length, 3 + lessons))
  const placed = TREASURES.filter((t) => reef.includes(t.id))

  return (
    <div className={`relative overflow-hidden [container-type:inline-size] ${className}`}>
      <svg viewBox="0 -50 390 370" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="recif-ciel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0a0f1f" /><stop offset="1" stopColor="#23335f" />
          </linearGradient>
          <linearGradient id="recif-eau" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1f6f86" /><stop offset=".45" stopColor="#12405f" /><stop offset="1" stopColor="#0b1a35" />
          </linearGradient>
          <linearGradient id="recif-rayon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0d9a0" stopOpacity=".28" /><stop offset="1" stopColor="#9af3e4" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="recif-halo"><stop offset="0" stopColor="#f0d9a0" stopOpacity=".45" /><stop offset="1" stopColor="#f0d9a0" stopOpacity="0" /></radialGradient>
        </defs>

        <rect y="-50" width="390" height="160" fill="url(#recif-ciel)" />
        <g fill="#f0d9a0">{STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} className="scintille" style={{ animationDelay: `${(i % 7) * 0.6}s` }} />)}</g>
        <g role="img" aria-label={`Lune de ce soir : ${moon.fr}`}>
          <circle cx="322" cy="6" r="46" fill="url(#recif-halo)" />
          <circle cx="322" cy="6" r="17" fill="#19243f" />
          <path d={litPath(moon.phase, 322, 6, 17)} fill="#f6e6b8" />
        </g>
        <g>{placed.filter((t) => t.y < 110).map((t) => <g key={t.id} transform={`translate(${t.x} ${t.y}) scale(${t.scale ?? 1})`}>{t.art}</g>)}</g>

        <rect y="100" width="390" height="220" fill="url(#recif-eau)" />
        <path d="M-60 101q15-6 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0v9H-60Z" fill="#2f8fa3" fillOpacity=".55" className="vague" />
        <g fill="#f6e6b8" fillOpacity=".5"><rect x="306" y="106" width="32" height="1.600" rx="1" /><rect x="312" y="112" width="20" height="1.400" rx="1" /><rect x="315" y="118" width="12" height="1.200" rx="1" /></g>
        <g fill="url(#recif-rayon)" className="lueur-vive"><path d="M300 104 214 292H268L318 104Z" /><path d="M326 104 320 300H362L340 104Z" /><path d="M280 104 120 280H164L292 104Z" opacity=".6" /></g>

        <path d="M0 262Q50 244 106 258T214 254 316 262 390 250V320H0Z" fill="#0f2547" />
        <g strokeLinecap="round" fill="none">
          {algae.map((x, i) => (
            <g key={x} transform={`translate(${x} ${286 + (i % 3) * 5})`}>
              <g className="ondule" style={{ animationDelay: `${-i * 0.8}s` }}>
                <path d={`M0 0Q-9-16 0-32T0-${58 + (i % 4) * 10}`} stroke={i % 2 ? '#2b9c8c' : '#1d7a72'} strokeWidth="4.500" />
                <path d={`M7 0Q14-12 6-24T9-${40 + (i % 3) * 8}`} stroke="#33b3a3" strokeWidth="3" />
              </g>
            </g>
          ))}
        </g>
        <path d="M0 286Q60 272 130 284T260 280 390 288V320H0Z" fill="#17315a" />
        <path d="M0 304Q90 294 190 303T390 300V320H0Z" fill="#22406e" />
        <g>{placed.filter((t) => t.y > 110).sort((a, b) => a.y - b.y).map((t) => <g key={t.id} transform={`translate(${t.x} ${t.y}) scale(${t.scale ?? 1})`}>{t.art}</g>)}</g>
        <g fill="none" stroke="#9af3e4" strokeOpacity=".6">{[62, 190, 336].map((x, i) => <circle key={x} cx={x} cy="290" r={2 + i} className="bulle" style={{ animationDelay: `${i * 2.3}s` }} />)}</g>
      </svg>

      {swimmers.map((a, i) => (
        <span
          key={a.id}
          aria-hidden
          className="nage absolute left-0"
          style={{ top: `${45 + ((i * 13) % 31)}%`, fontSize: GRANDS.includes(a.id) ? '3rem' : '1.75rem', animationDuration: `${22 + ((i * 7) % 17)}s`, animationDelay: `${-((i * 11 + 4) % 37)}s` }}
        >
          <span className="flotte inline-block" style={{ animationDelay: `${-i * 0.7}s` }}>{a.emoji}</span>
        </span>
      ))}
      {walkers.map((a, i) => (
        <span key={a.id} aria-hidden className="flotte absolute text-xl" style={{ bottom: `${3 + (i % 2) * 5}%`, left: `${[52, 66, 90, 12][i]}%`, animationDelay: `${-i}s` }}>{a.emoji}</span>
      ))}
    </div>
  )
}
