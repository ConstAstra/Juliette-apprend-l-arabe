import type { CSSProperties } from 'react'
import { AVATARS, type SeaAvatar } from '../data/avatars'
import { TREASURES } from '../data/treasures'
import { litPath, moonPhase } from '../lib/moon'
import { levelInfo, useProgress } from '../store/progress'
import { SeaAnimal } from './SeaAnimal'

// Ceux-là marchent au fond ; méduse et hippocampe flottent debout ; les autres nagent.
const WALKERS = ['crabe', 'coquillage', 'homard', 'crevette']
const DRIFTERS = ['meduse', 'hippocampe', 'pieuvre']
/** Largeur de chaque animal, en pourcentage de la scène. */
const WIDTH: Record<string, number> = {
  'baleine-bleue': 38, baleine: 34, cachalot: 33, orque: 29, requin: 27, narval: 25, dugong: 24, raie: 23, espadon: 23, dauphin: 21, phoque: 18,
  tortue: 17, calamar: 16, pieuvre: 14, manchot: 14, meduse: 14, globe: 12, poisson: 11, clown: 10, hippocampe: 11,
}

const STARS = Array.from({ length: 34 }, (_, i) => ({ x: (i * 71 + 13) % 390, y: ((i * 37 + 9) % 132) - 44, r: 0.5 + (i % 3) * 0.35 }))
// Emplacements des pousses, dans l'ordre où les leçons les font sortir du sable.
const ALGAE = [16, 372, 352, 70, 262, 206, 306, 112, 28, 386, 224, 166]
const CORALS: { x: number; y: number; kind: 0 | 1 | 2; color: string }[] = [
  { x: 338, y: 284, kind: 0, color: '#e0709a' }, { x: 214, y: 284, kind: 1, color: '#a88be8' }, { x: 12, y: 300, kind: 2, color: '#f08a3c' },
  { x: 268, y: 286, kind: 2, color: '#e8685a' }, { x: 382, y: 304, kind: 1, color: '#5fdcc9' }, { x: 168, y: 288, kind: 0, color: '#f7c24b' },
]
const SPROUTS = 18

/** Ciel selon l'heure : aube rosée, jour bleu, crépuscule ambré, nuit. */
function skyFor(hour: number) {
  if (hour >= 6 && hour < 9) return ['#1b2350', '#7a5680', '#e8a08a']
  if (hour >= 9 && hour < 17) return ['#173a6b', '#2f74a3', '#8fd0d8']
  if (hour >= 17 && hour < 21) return ['#141a40', '#5b3a6e', '#e08a55']
  return ['#080c1c', '#131d40', '#2a3f73']
}

export const Coral = ({ kind, color }: { kind: 0 | 1 | 2; color: string }) =>
  kind === 0 ? (
    <g fill="none" stroke={color} strokeLinecap="round" strokeWidth="5"><path d="M0 0V-20M0-8Q-11-11-12-25M0-14Q10-17 11-31M-12-20-18-27M11-25 18-33M0-18-3-37" /><path d="M0-3V-16" stroke="#fff" strokeOpacity=".35" strokeWidth="1.500" /></g>
  ) : kind === 1 ? (
    <g fill={color}><path d="M-15 0V-17Q-15-21-11-21T-7-17V0ZM-5 0V-29Q-5-33 0-33T5-29V0ZM7 0V-14Q7-18 11-18T15-14V0Z" /><g fill="#111a31" fillOpacity=".45"><ellipse cx="-11" cy="-18" rx="2.600" ry="1.500" /><ellipse cx="0" cy="-29.500" rx="3.200" ry="1.700" /><ellipse cx="11" cy="-15" rx="2.600" ry="1.500" /></g></g>
  ) : (
    <g><path d="M-19 0Q-22-20 0-21T19 0Z" fill={color} /><path d="M-13-2Q-14-13-5-12T0-3M0-19Q4-11 12-14M5-2Q5-9 15-7" fill="none" stroke="#111a31" strokeLinecap="round" strokeOpacity=".3" strokeWidth="2" /></g>
  )

/** Un banc de petits poissons, au loin. */
const School = ({ y, delay, color }: { y: number; delay: number; color: string }) => (
  <g className="banc" style={{ animationDelay: `${delay}s` }} fill={color}>
    {[[0, 0], [15, -7], [17, 6], [31, -1], [34, -12], [36, 11], [49, 4]].map(([dx, dy], i) => (
      <path key={i} transform={`translate(${dx} ${y + dy})`} d="M0 0Q5-4 10 0L14-3V3L10 0Q5 4 0 0Z" />
    ))}
  </g>
)

interface Props {
  className?: string
  /** Scène haute, plus d'eau sous la surface (page du récif). */
  deep?: boolean
  /** Rend les animaux touchables. */
  onAnimal?: (animal: SeaAvatar) => void
}

/** Le récif : une mer vivante, qui grandit avec les leçons, les niveaux et les trésors. */
export function ReefScene({ className = '', deep = false, onAnimal }: Props) {
  const level = useProgress((s) => levelInfo(s.xp).level)
  const reef = useProgress((s) => s.reef)
  const lessons = useProgress((s) => Object.keys(s.dailyDone).length)
  const moon = moonPhase()
  const now = new Date()
  const sky = skyFor(now.getHours())
  const extra = deep ? 120 : 0
  const height = 370 + extra

  const unlocked = AVATARS.filter((a) => a.level <= level)
  const all = unlocked.filter((a) => !WALKERS.includes(a.id))
  // Sur l'accueil, sept nageurs au plus : le dernier venu, et les autres à tour de rôle selon le jour.
  const older = all.slice(0, -1)
  const swimmers = deep || all.length <= 7 ? all : [all[all.length - 1], ...Array.from({ length: 6 }, (_, i) => older[(now.getDate() * 5 + i) % older.length])]
  const walkers = unlocked.filter((a) => WALKERS.includes(a.id))

  // Une pousse par leçon : deux algues, puis un corail.
  const sprouts = Math.min(SPROUTS, lessons)
  const corals = CORALS.slice(0, Math.floor(sprouts / 3))
  const algae = ALGAE.slice(0, Math.min(ALGAE.length, 4 + sprouts - corals.length))
  const placed = TREASURES.filter((t) => reef.includes(t.id))
  const treasure = (t: (typeof placed)[number]) => <g key={t.id} transform={`translate(${t.x} ${t.y}) scale(${t.scale ?? 1})`}>{t.art}</g>

  const animal = (a: SeaAvatar) =>
    onAnimal ? (
      <button type="button" onClick={() => onAnimal(a)} aria-label={`Saluer ${a.fr}`} className="block w-full cursor-pointer p-1.5 transition active:scale-125">
        <SeaAnimal id={a.id} className="w-full drop-shadow-[0_4px_6px_rgb(5_12_30/0.45)]" />
      </button>
    ) : (
      <SeaAnimal id={a.id} className="w-full drop-shadow-[0_4px_6px_rgb(5_12_30/0.45)]" />
    )

  return (
    <div className={`relative overflow-hidden [container-type:inline-size] ${className}`} style={{ aspectRatio: `390 / ${height}` }}>
      <svg viewBox={`0 -50 390 ${height}`} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="recif-ciel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={sky[0]} /><stop offset=".6" stopColor={sky[1]} /><stop offset="1" stopColor={sky[2]} />
          </linearGradient>
          <linearGradient id="recif-eau" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b93a3" /><stop offset=".3" stopColor="#1a6384" /><stop offset=".7" stopColor="#143b69" /><stop offset="1" stopColor="#15224c" />
          </linearGradient>
          <linearGradient id="recif-rayon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fbeec2" stopOpacity=".34" /><stop offset="1" stopColor="#9af3e4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="recif-sable" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c9a877" /><stop offset="1" stopColor="#6d5a5c" />
          </linearGradient>
          <radialGradient id="recif-halo"><stop offset="0" stopColor="#f0d9a0" stopOpacity=".5" /><stop offset="1" stopColor="#f0d9a0" stopOpacity="0" /></radialGradient>
        </defs>

        <rect y="-50" width="390" height="160" fill="url(#recif-ciel)" />
        <g fill="#f0d9a0">{STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} className="scintille" style={{ animationDelay: `${(i % 7) * 0.6}s` }} />)}</g>
        <g role="img" aria-label={`Lune de ce soir : ${moon.fr}`}>
          <circle cx="322" cy="6" r="48" fill="url(#recif-halo)" />
          <circle cx="322" cy="6" r="17" fill="#19243f" />
          <path d={litPath(moon.phase, 322, 6, 17)} fill="#f6e6b8" />
        </g>
        <g fill="#fff" fillOpacity=".13"><path className="nuage" d="M-90 52q4-13 18-10 6-14 22-8 16-3 18 9 13 0 13 9Z" /><path className="nuage" style={{ animationDelay: '-38s' }} d="M-90 76q5-10 16-8 8-10 20-4 15-2 17 12Z" /></g>
        <path d="M0 101V90Q34 72 66 88 92 78 124 95L134 101ZM258 101Q292 78 322 90 356 74 390 86V101Z" fill="#101a3a" fillOpacity=".5" />
        <g>{placed.filter((t) => t.y < 110).map(treasure)}</g>

        <rect y="100" width="390" height={height - 150} fill="url(#recif-eau)" />
        <path d="M-60 101q15-6 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0v10H-60Z" fill="#6fd3d3" fillOpacity=".5" className="vague" />
        <path d="M-60 105q15-5 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0v9H-60Z" fill="#2b93a3" className="vague vague-lente" />
        <g fill="#fbeec2" fillOpacity=".55" className="lueur-vive"><rect x="304" y="108" width="36" height="1.800" rx="1" /><rect x="311" y="114" width="22" height="1.500" rx="1" /><rect x="315" y="120" width="13" height="1.200" rx="1" /></g>
        <g fill="url(#recif-rayon)">
          <path className="rayon" d="M300 104 200 330H262L318 104Z" /><path className="rayon" style={{ animationDelay: '-3s' }} d="M328 104 318 330H366L343 104Z" /><path className="rayon" style={{ animationDelay: '-5s' }} d="M276 104 96 300H146L290 104Z" />
        </g>

        <School y={150} delay={-6} color="#8fd6dd" />
        {deep && <School y={262} delay={-19} color="#f0c98a" />}

        <g transform={`translate(0 ${extra})`}>
          <path d="M0 236Q18 206 44 222 60 198 86 226T140 246 196 240Q214 214 240 226 262 200 290 224T342 218Q366 196 390 214V320H0Z" fill="#1a4878" fillOpacity=".75" />
          <path d="M0 264Q36 238 82 256T170 258 246 254 318 258 390 244V320H0Z" fill="#17386a" />
          <g fill="none" strokeLinecap="round">
            {algae.map((x, i) => (
              <g key={x} transform={`translate(${x} ${290 + (i % 3) * 5})`}>
                <g className="ondule" style={{ animationDelay: `${-i * 0.8}s` }}>
                  <path d={`M0 0Q-9-16 0-32T0-${58 + (i % 4) * 12}`} stroke={i % 2 ? '#35b59b' : '#239182'} strokeWidth="5" />
                  <path d={`M7 0Q14-12 6-24T9-${40 + (i % 3) * 8}`} stroke="#56d6a6" strokeWidth="3.500" />
                </g>
              </g>
            ))}
          </g>
          <path d="M-6 296Q2 266 24 272 38 258 52 276 66 282 68 298ZM318 300Q326 276 346 280 366 262 394 276V304Z" fill="#33406f" /><path d="M8 282Q14 273 24 276M334 286Q344 280 352 284" fill="none" stroke="#6b7bb0" strokeLinecap="round" strokeWidth="2.500" />
          <path d="M0 292Q60 278 130 289T260 286 390 293V320H0Z" fill="url(#recif-sable)" />
          <g fill="none" stroke="#e9cfa0" strokeLinecap="round" strokeOpacity=".45" strokeWidth="1.500"><path d="M20 304q12-4 24 0t24 0M150 299q12-4 24 0t24 0M292 306q12-4 24 0t24 0M88 313q12-4 24 0M226 312q12-4 24 0" /></g>
          <g fill="#f3dfb6" fillOpacity=".7"><circle cx="76" cy="302" r="1.500" /><circle cx="212" cy="306" r="1.800" /><circle cx="262" cy="299" r="1.200" /><circle cx="354" cy="311" r="1.600" /></g>
          <g>{corals.map((c) => <g key={c.x} transform={`translate(${c.x} ${c.y + 6})`}><Coral kind={c.kind} color={c.color} /></g>)}</g>
          <g>{placed.filter((t) => t.y > 110).sort((a, b) => a.y - b.y).map(treasure)}</g>
          <g fill="#c9f3f5" fillOpacity=".15" stroke="#c9f3f5" strokeOpacity=".7">{[62, 124, 190, 250, 336].map((x, i) => <circle key={x} cx={x} cy="290" r={2 + (i % 3) * 1.300} className="bulle" style={{ animationDelay: `${i * 1.7}s` }} />)}</g>
        </g>
      </svg>

      {swimmers.map((a, i) => {
        const drift = DRIFTERS.includes(a.id)
        // Profondeurs réparties sur toute la hauteur d'eau, sans que deux voisins se suivent.
        const lane = ((i * 5 + 1) % swimmers.length) / Math.max(1, swimmers.length - 1)
        const style = {
          width: `${(WIDTH[a.id] ?? 14) * (deep ? 1 : 0.88)}%`,
          // Sous la surface, même au plus haut de la nage ; les flotteurs montent davantage.
          top: `${(deep ? 37 : 46) + (drift ? 6 : 0) + lane * (deep ? 36 : 22)}%`,
          '--sortie': `${-(WIDTH[a.id] ?? 14) - 3}cqw`,
          '--repos': `${(i * 31 + 8) % 74}cqw`,
          animationDuration: `${(drift ? 48 : 19) + ((i * 7) % 15)}s`,
          animationDelay: `${-((i * 11 + 5) % 31)}s`,
        } as CSSProperties
        return (
          <div key={a.id} className="nage absolute left-0" style={style}>
            <div className={drift ? 'derive' : 'plonge'} style={{ animationDelay: `${-i * 1.3}s` }}>{animal(a)}</div>
          </div>
        )
      })}
      {walkers.map((a, i) => (
        <div key={a.id} className="marche absolute" style={{ width: `${a.id === 'homard' ? 14 : 11}%`, bottom: `${1 + (i % 2) * 3}%`, left: `${[50, 14, 76, 32][i]}%`, animationDelay: `${-i * 4}s` }}>{animal(a)}</div>
      ))}
    </div>
  )
}
