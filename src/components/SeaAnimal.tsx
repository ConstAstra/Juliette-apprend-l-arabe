import type { ReactNode } from 'react'

/**
 * Les animaux du récif, dessinés dans un cadre de 64 × 48 centré sur l'origine, tête à gauche.
 * Les classes a-* animent les parties mobiles (voir index.css).
 */
const Eye = ({ x, y, r = 1.9 }: { x: number; y: number; r?: number }) => (
  <g className="a-oeil"><circle cx={x} cy={y} r={r} fill="#0d1428" /><circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.38} fill="#fff" /></g>
)

const DRAWINGS: Record<string, ReactNode> = {
  dauphin: (
    <>
      <path className="a-queue" d="M19 1Q25-1 30-8 32 0 27 2 32 6 30 12 24 8 19 4Z" fill="#4f86ad" />
      <path d="M-1-12Q4-21 11-21 7-15 11-9Z" fill="#4f86ad" />
      <path d="M-31 4Q-27 0-22-1-17-13-1-13 15-12 23 2 11 8-4 9-18 10-23 6-28 7-31 4Z" fill="#6fa9d0" />
      <path d="M-29 4.500Q-14 5 12 5.500 2 9-5 9-18 10-23 6-27 7-29 4.500Z" fill="#dff0f5" />
      <path className="a-nageoire" d="M-11 6Q-10 15-1 18-1 11-3 6Z" fill="#4f86ad" />
      <Eye x={-18} y={-1.500} />
    </>
  ),
  poisson: (
    <>
      <path className="a-queue" d="M15 0 29-11Q24 0 29 11Z" fill="#f08a3c" />
      <path d="M-10-11Q2-23 15-16L10-8ZM-6 11Q2 21 12 16L9 8Z" fill="#f08a3c" />
      <path d="M-25 1Q-15-15 1-14 14-10 18 0 14 10 1 14-15 15-25 1Z" fill="#f7c24b" />
      <path d="M-12-10.500Q-7 0-12 11.500L-7 13Q-2 0-7-12.800ZM3-14Q8 0 3 13.800L9 11.500Q13 0 9-11Z" fill="#23335f" />
      <path className="a-nageoire" d="M-3 2Q5 1 6 7 0 9-3 2Z" fill="#f08a3c" />
      <Eye x={-17} y={-2} />
    </>
  ),
  tortue: (
    <>
      <path className="a-nageoire-lente" d="M14 3Q24 6 26 13 17 13 11 5Z" fill="#6fae74" />
      <path d="M-11-2Q-15-9-22-8-29-6-28 0-24 5-11 3Z" fill="#7fbd80" />
      <path d="M-14 3Q-11-15 5-15 21-13 24 3 5 11-14 3Z" fill="#2f7a55" />
      <path d="M-6-9 0-13 8-13 12-8 7-2H-2ZM-6-9-10 0M12-8 19-2M-2-2-4 5M7-2 9 5" fill="#3f9468" stroke="#1d5a3e" strokeWidth="1.200" />
      <path d="M-14 3Q5 11 24 3 6 6-14 3Z" fill="#e8d9a0" />
      <path className="a-nageoire" d="M-8 4Q-13 16-3 21 3 13 3 5Z" fill="#7fbd80" />
      <Eye x={-23} y={-3} r={1.600} />
    </>
  ),
  crabe: (
    <>
      <g className="a-pattes" fill="none" stroke="#b93f35" strokeLinecap="round" strokeWidth="2.600"><path d="M-13 6-22 9-24 16M-10 9-17 14-17 19M13 6 22 9 24 16M10 9 17 14 17 19" /></g>
      <path d="M-13 0Q-22-2-23-8M13 0Q22-2 23-8" fill="none" stroke="#d9564a" strokeWidth="3.500" />
      <path className="a-pince" d="M-23-7Q-31-10-27-20L-24-14-20-20Q-15-12-23-7Z" fill="#e8685a" />
      <path className="a-pince" d="M23-7Q31-10 27-20L24-14 20-20Q15-12 23-7Z" fill="#e8685a" />
      <path d="M-5-4V-11M5-4V-11" stroke="#d9564a" strokeWidth="2" />
      <path d="M-17 3Q-15-7 0-7T17 3Q12 13 0 13T-17 3Z" fill="#e8685a" /><path d="M-11-1Q0-6 11-1" fill="none" stroke="#f7a698" strokeLinecap="round" strokeWidth="1.800" />
      <path d="M-4 6Q0 9 4 6" fill="none" stroke="#8a2a24" strokeLinecap="round" strokeWidth="1.400" />
      <Eye x={-5} y={-12} r={2.400} /><Eye x={5} y={-12} r={2.400} />
    </>
  ),
  pieuvre: (
    <>
      <g className="a-tentacules" fill="none" stroke="#c4527e" strokeLinecap="round" strokeWidth="4.500"><path d="M-9 4Q-15 10-22 9-27 7-26 12M-6 6Q-9 15-16 18M0 7Q-2 15 1 21M6 6Q9 15 16 18M9 4Q15 10 22 9 27 7 26 12" /></g>
      <path d="M-14 0Q-16-22 0-22T14 0Q12 9 0 9T-14 0Z" fill="#e0709a" /><path d="M-9-10Q-7-18 0-18" fill="none" stroke="#f5a9c4" strokeLinecap="round" strokeWidth="2.500" />
      <circle cx="8" cy="-13" r="1.500" fill="#c4527e" /><circle cx="4" cy="-17" r="1" fill="#c4527e" />
      <path d="M-3 2Q0 5 3 2" fill="none" stroke="#7d2a4c" strokeLinecap="round" strokeWidth="1.400" />
      <Eye x={-6} y={-3} r={2.600} /><Eye x={6} y={-3} r={2.600} />
    </>
  ),
  coquillage: (
    <>
      <g className="a-pattes" fill="none" stroke="#d9774a" strokeLinecap="round" strokeWidth="2.600"><path d="M-12 8-21 12-22 18M-8 11-14 16-13 19M-4 12-5 19" /></g>
      <path d="M-14 2-20-5M-11 0-14-8" stroke="#d9774a" strokeWidth="1.600" /><Eye x={-20} y={-6} r={2} /><Eye x={-14} y={-9} r={2} />
      <path d="M-14 8Q-16-8 0-13 14-20 27-18 24-4 15 8 5 19-6 16-13 14-14 8Z" fill="#e9c9a4" />
      <path d="M27-18Q17-15 15-3M18-17Q6-11 5 3M7-14Q-5-6-4 10" fill="none" stroke="#b98558" strokeWidth="2" />
      <path d="M-14 8Q-12-2-4-3 2 5-6 16-13 14-14 8Z" fill="#8a4a35" />
    </>
  ),
  phoque: (
    <>
      <path className="a-queue" d="M19 4Q26-2 31-1 28 4 30 11 24 11 18 8Z" fill="#7f8fae" />
      <path d="M-28-4Q-28-15-17-15-7-14 1-8 16-5 23 5 13 14-4 12-24 11-28-4Z" fill="#a3b1cc" /><path d="M-24 5Q-8 10 14 9 6 13-4 12-18 12-24 5Z" fill="#d7deec" />
      <g fill="#7f8fae"><circle cx="3" cy="-3" r="1.600" /><circle cx="9" cy="0" r="1.200" /><circle cx="-2" cy="-6" r="1.100" /></g>
      <path d="M-29-4Q-25-7-21-4-22 1-26 1-29 0-29-4Z" fill="#d7deec" /><path d="M-28.500-4.500H-25L-27-2.500Z" fill="#26304a" />
      <path d="M-22-1-15 1M-22-2.500-15-2.500" stroke="#eef2fa" strokeWidth=".8" />
      <path className="a-nageoire" d="M-10 7Q-13 17-4 20-1 13-2 8Z" fill="#7f8fae" />
      <Eye x={-20} y={-8} r={2.200} />
    </>
  ),
  calamar: (
    <>
      <g className="a-tentacules-h" fill="none" stroke="#c9739f" strokeLinecap="round" strokeWidth="2.800"><path d="M11-5Q19-11 29-8M12-2Q21-5 30-1M12 1Q21 0 28 5M11 4Q19 7 26 12M12 0Q22 2 31 1" /></g>
      <path className="a-nageoire" d="M-20-3Q-19-15-8-15L-10-3ZM-20 3Q-19 15-8 15L-10 3Z" fill="#c9739f" />
      <path d="M-31 0Q-18-10 2-8 14-7 14 0T2 8Q-18 10-31 0Z" fill="#eba3c4" /><path d="M-22-2Q-12-6 0-5" fill="none" stroke="#fbd6e6" strokeLinecap="round" strokeWidth="1.800" />
      <circle cx="-8" cy="3" r="1.200" fill="#c9739f" /><circle cx="-14" cy="1" r="1" fill="#c9739f" />
      <Eye x={7} y={0} r={2.800} />
    </>
  ),
  crevette: (
    <>
      <path d="M-17-9Q-28-16-31-8M-17-8Q-28-9-30 0" fill="none" stroke="#f7a68a" strokeWidth="1" className="a-tentacules-h" />
      <g className="a-pattes" stroke="#e07a5c" strokeLinecap="round" strokeWidth="1.800"><path d="M-9 1-12 10M-4 2-6 11M1 3 0 12M6 5 6 13" /></g>
      <path className="a-queue" d="M14 9Q20 9 24 16 18 18 15 16 14 20 9 20 9 13 14 9Z" fill="#e07a5c" />
      <path d="M-22-6Q-14-15 0-13 18-11 20 4 19 12 13 13 12 4 2 3-14 3-22-6Z" fill="#f59b7c" />
      <path d="M-6-13Q-3-5-6 2M3-12.500Q4-5 2 3M11-9Q9-3 7 4M17-3Q13 1 12 7" fill="none" stroke="#d96b4e" strokeWidth="1.300" />
      <Eye x={-16} y={-7} />
    </>
  ),
  homard: (
    <>
      <path d="M-16-3Q-26-8-31-19M-16-2Q-27-3-31-11" fill="none" stroke="#d9564a" strokeWidth=".9" className="a-tentacules-h" />
      <g className="a-pattes" stroke="#a5322b" strokeLinecap="round" strokeWidth="2"><path d="M-9 5-12 14M-4 6-5 15M1 6 2 15" /></g>
      <path d="M-14 3Q-20 6-20 10" fill="none" stroke="#b93f35" strokeWidth="3" /><path className="a-pince" d="M-19 8Q-14 14-19 20L-22 14-28 18Q-30 8-19 8Z" fill="#d94b3f" />
      <path className="a-queue" d="M20 2Q27-7 31-4 29 1 31 2 29 4 31 9 26 11 20 5Z" fill="#b93f35" />
      <path d="M-19 0Q-14-9-2-8 14-8 22 2 14 8 0 8-14 8-19 0Z" fill="#d94b3f" />
      <path d="M1-8Q4 0 1 8M7-7.500Q10 0 7 7.500M13-5.500Q16 1 13 6.500" fill="none" stroke="#8f2a24" strokeWidth="1.400" /><path d="M-13-3Q-8-6-3-5" fill="none" stroke="#f49a8c" strokeLinecap="round" strokeWidth="1.600" />
      <Eye x={-14} y={-3} />
    </>
  ),
  requin: (
    <>
      <path className="a-queue" d="M20 0Q26-6 29-17 33-6 28 1 31 6 30 11 24 7 20 3Z" fill="#6f8096" />
      <path d="M-4-11Q2-23 9-23 7-14 11-8Z" fill="#6f8096" />
      <path d="M-31-1Q-20-13-2-12 16-10 23 1 10 9-6 9-20 10-26 5L-22 3Q-29 3-31-1Z" fill="#8d9eb4" />
      <path d="M-22 3Q-4 6 17 4 6 9-6 9-20 10-26 5Z" fill="#eef3f8" />
      <path d="M-26 5-22 3-20.500 5-18.500 3.300-17 5.200-15 3.600" fill="none" stroke="#fff" strokeWidth="1.300" />
      <path d="M-10-4Q-8 0-10 3M-7-4Q-5 0-7 3M-4-4Q-2 0-4 3" fill="none" stroke="#62738a" />
      <path className="a-nageoire" d="M-7 6Q-5 16 5 19 4 11 2 6Z" fill="#6f8096" />
      <Eye x={-20} y={-4} />
    </>
  ),
  baleine: (
    <>
      <path className="a-queue" d="M20 0Q24-8 32-13 33-5 28-1 32 1 32 6 24 6 19 5Z" fill="#33507f" />
      <path d="M-31 1Q-30-14-8-15 13-14 23 1 14 13-6 14-29 15-31 1Z" fill="#416399" />
      <path d="M-31 2Q-14 7 7 5 12 6 15 8 6 13-6 14-28 15-31 2Z" fill="#cfdcec" /><path d="M-27 7Q-14 11 4 9M-23 10.500Q-12 13.500 2 12" fill="none" stroke="#94abc9" />
      <g fill="#6f8fbf"><circle cx="-25" cy="-6" r="1" /><circle cx="-21" cy="-9" r="1" /><circle cx="-16" cy="-11" r="1" /></g>
      <path className="a-nageoire" d="M-9 5Q-10 19 4 22 5 12 0 5Z" fill="#33507f" />
      <Eye x={-18} y={-1} />
    </>
  ),
  'baleine-bleue': (
    <>
      <g className="a-jet" fill="none" stroke="#c9f3f5" strokeLinecap="round" strokeWidth="1.800"><path d="M-10-14V-19Q-11-23-16-22M-10-19Q-9-23-4-22" /></g>
      <path className="a-queue" d="M21-2Q24-9 32-13 33-5 29-2 32 1 31 6 24 4 20 3Z" fill="#2f86b5" />
      <path d="M-31 3Q-28-13-8-13 12-12 24-1 16 9-4 11-28 14-31 3Z" fill="#4da9d6" />
      <path d="M-31 3Q-12 6 12 5 4 10-4 11-27 14-31 3Z" fill="#dcf2f8" />
      <g fill="#7cc6e6"><circle cx="0" cy="-6" r="1.500" /><circle cx="6" cy="-3" r="1.200" /><circle cx="-5" cy="-9" r="1" /><circle cx="11" cy="-1" r="1" /></g>
      <path className="a-nageoire" d="M-10 5Q-10 15-1 17 1 10-1 5Z" fill="#2f86b5" />
      <Eye x={-20} y={-1} /><path d="M-29 4Q-25 7-21 4" fill="none" stroke="#2f6f93" strokeLinecap="round" />
    </>
  ),
  cachalot: (
    <>
      <g className="a-jet" fill="none" stroke="#c9f3f5" strokeLinecap="round" strokeWidth="1.800"><path d="M-25-14Q-27-19-32-20M-25-14Q-24-20-20-22" /></g>
      <path className="a-queue" d="M21 0Q25-8 32-12 33-4 29 0 33 3 32 9 25 7 20 4Z" fill="#46506b" />
      <path d="M-31 4Q-33-13-26-14-8-16 5-11L9-13 12-9 16-9 18-5Q22-3 23 1 14 9-4 10-14 10-19 6L-30 6Z" fill="#66728f" />
      <path d="M-30 6-12 6Q-13 10-17 10.500-25 9.500-30 8Z" fill="#aab4ca" /><path d="M-30 6H-12" stroke="#38415a" strokeLinecap="round" />
      <path d="M-28 6V7.500M-25 6V8M-22 6V8.300M-19 6V8.300M-16 6V8" stroke="#fff" strokeWidth="1.100" />
      <path d="M0-6Q5-3 3 2M6-7Q11-4 9 1M12-5Q16-3 14 1" fill="none" stroke="#525d7a" strokeLinecap="round" strokeWidth="1.300" /><path d="M-27-10Q-18-13-8-12" fill="none" stroke="#8d99b5" strokeLinecap="round" strokeWidth="1.800" />
      <path className="a-nageoire" d="M-7 6Q-7 15 1 17 3 11 1 6Z" fill="#46506b" />
      <Eye x={-12} y={1} r={1.700} />
    </>
  ),
  hippocampe: (
    <>
      <path className="a-nageoire" d="M6-5Q14-6 14 2 9 5 6 3Z" fill="#f7d071" />
      <path d="M-4 12Q-4 21 3 21 9 20 7 15 4 13 3 16" fill="none" stroke="#e79a3c" strokeLinecap="round" strokeWidth="3.500" />
      <path d="M-15-10-8-12Q-7-20 1-20 9-18 7-9 5-6 8 0 8 9-1 15-5 13-5 10-1 6-3 0-6-5-5-7L-14-7Z" fill="#f2b14b" />
      <path d="M0-20-1-23 3-22 5-19 9-18 7-14 10-11 7-9" fill="#e79a3c" />
      <path d="M-3 0H6M-2 4H7M-3 8H5M-4-4H5" stroke="#d98a2f" strokeWidth="1.200" />
      <Eye x={-2} y={-13} />
    </>
  ),
  meduse: (
    <>
      <g className="a-tentacules" fill="none" stroke="#b79cf0" strokeLinecap="round"><path d="M-10 0Q-14 8-9 13T-11 22M10 0Q14 8 9 13T11 22" strokeWidth="1.500" /><path d="M-4 1Q-8 8-3 13T-4 22M4 1Q8 8 3 13T4 22" stroke="#e3d5ff" strokeWidth="2.600" strokeOpacity=".8" /></g>
      <path className="a-cloche" d="M-17 1Q-17-21 0-21T17 1Q13-3 9 1 5-3 0 1-5-3-9 1-13-3-17 1Z" fill="#a88be8" fillOpacity=".88" />
      <path d="M-10-7Q-8-15-1-16" fill="none" stroke="#eadfff" strokeLinecap="round" strokeWidth="2.200" />
      <Eye x={-5} y={-6} /><Eye x={5} y={-6} /><path d="M-2-3Q0-1 2-3" fill="none" stroke="#4c3a86" strokeLinecap="round" />
    </>
  ),
  globe: (
    <>
      <path className="a-queue" d="M17-1 28-8Q25 0 28 7Z" fill="#c99a3a" />
      <path d="M-13-13-17-19-8-16-6-22-1-17 4-22 6-16 13-18 12-11 19-11 17-5M-15 11-19 17-10 15-7 21-2 17 4 21 6 15 13 17 12 10 18 10" fill="#e8c766" />
      <circle cx="0" cy="0" r="17.500" fill="#f0cf6e" /><path d="M-17 3Q0 8 17 3 14 17 0 17.500T-17 3Z" fill="#fdf6df" />
      <g fill="#b9852c"><circle cx="2" cy="-11" r="2" /><circle cx="9" cy="-7" r="1.700" /><circle cx="-4" cy="-13" r="1.300" /><circle cx="12" cy="-1" r="1.200" /></g>
      <path className="a-nageoire" d="M4 1Q12-1 13 5 8 9 4 1Z" fill="#c99a3a" />
      <Eye x={-9} y={-4} r={3} /><ellipse cx="-16" cy="3" rx="1.800" ry="2.200" fill="#c9774f" />
    </>
  ),
  raie: (
    <>
      <path className="a-queue" d="M14 1Q23-3 32 4 23 1 14 4Z" fill="#33456f" />
      <path className="a-aile" d="M-14-2Q0-24 14-22 9-10 14 0Z" fill="#4b6196" />
      <path d="M-28 0Q-24-6-14-6 4-7 17 2 4 8-12 7-24 6-28 0Z" fill="#5d76b0" /><path d="M-24 3Q-10 5 12 4 0 8-12 7-20 7-24 3Z" fill="#dbe4f6" />
      <path className="a-aile-bas" d="M-12 3Q-2 20 12 20 9 9 12 3Z" fill="#4b6196" />
      <path d="M-27-2Q-32-4-31-8M-26 3Q-31 5-30 9" fill="none" stroke="#4b6196" strokeLinecap="round" strokeWidth="2.500" />
      <Eye x={-19} y={-2} r={1.700} />
    </>
  ),
  espadon: (
    <>
      <path className="a-queue" d="M20 0Q27-7 30-15 30 0 30 14 26 6 20 3Z" fill="#2c5a8c" />
      <path d="M-8-8Q-4-21 4-20 2-13 12-6Z" fill="#2c5a8c" />
      <path d="M-32-1-15-4-14 2Z" fill="#9fb6cf" />
      <path d="M-18-2Q-10-10 2-9 15-7 22 1 12 7-2 7-14 7-18-2Z" fill="#3d78b3" /><path d="M-17 1Q0 4 17 3 8 7-2 7-13 7-17 1Z" fill="#d6e6f2" />
      <path className="a-nageoire" d="M-6 5Q-4 13 4 15 3 9 1 5Z" fill="#2c5a8c" />
      <Eye x={-11} y={-2} />
    </>
  ),
  clown: (
    <>
      <path className="a-queue" d="M16 0Q22-9 28-9 31 0 28 9 22 9 16 0Z" fill="#f2762e" stroke="#26203a" strokeWidth="1.400" />
      <path d="M-9-11Q2-21 14-13L11-7ZM-4 11Q4 19 11 14L9 7Z" fill="#f2762e" stroke="#26203a" strokeWidth="1.400" />
      <path d="M-25 0Q-18-13-2-13 14-11 19 0 14 11-2 13-18 13-25 0Z" fill="#fb8a3c" />
      <path d="M-13-10.500Q-8-1-13 10.500L-7 12.500Q-1 0-7-12.500ZM4-12.500Q10 0 4 12.500L10 9.500Q14 0 10-9.500Z" fill="#fff" stroke="#26203a" strokeWidth="1.300" />
      <path className="a-nageoire" d="M-3 2Q5 0 6 7-1 10-3 2Z" fill="#f2762e" stroke="#26203a" />
      <Eye x={-18} y={-2} />
    </>
  ),
  manchot: (
    <>
      <path className="a-queue" d="M18 0 30-4 27 1 31 5 18 5Z" fill="#f0a63c" />
      <path d="M-24-3Q-22-12-13-12-6-12 0-10 16-8 22 2 12 11-2 10-20 9-24-3Z" fill="#26345c" /><path d="M-22 0Q-20-6-14-4-8 1 0 2 12 3 18 5 10 11-2 10-18 9-22 0Z" fill="#f4f1e6" />
      <path d="M-23-4-32-1-23 0Z" fill="#f0a63c" /><path d="M-13-6Q-9-5-9-1" fill="none" stroke="#f0c04c" strokeLinecap="round" strokeWidth="2.500" />
      <path className="a-nageoire" d="M-4-1Q2-16 12-17 11-5 4 1Z" fill="#1a2646" />
      <Eye x={-17} y={-5} />
    </>
  ),
  orque: (
    <>
      <path className="a-queue" d="M20 0Q25-5 31-11 33-3 28 1 32 4 31 10 24 7 19 4Z" fill="#151d33" />
      <path d="M-2-12Q1-24 7-24 7-15 12-8Z" fill="#151d33" />
      <path d="M-31 2Q-27-13-7-14 14-12 23 1 12 10-6 11-28 12-31 2Z" fill="#222d4a" stroke="#4a5b86" strokeWidth=".8" />
      <path d="M-30 4Q-14 6 0 5 9 1 14 4 8 9-6 11-27 12-30 4Z" fill="#f4f6fb" /><ellipse cx="-14" cy="-6" rx="5" ry="2.500" fill="#f4f6fb" transform="rotate(-14 -14 -6)" />
      <path d="M10-9Q15-5 17-2 11-3 7-7Z" fill="#8392b8" />
      <path className="a-nageoire" d="M-9 5Q-9 17 1 19 4 11 1 5Z" fill="#151d33" />
      <Eye x={-20} y={-2} r={1.700} />
    </>
  ),
  narval: (
    <>
      <path d="M-22-6-33-20-18-9Z" fill="#f0d9a0" stroke="#b98f45" strokeWidth=".8" /><path d="M-29-15-27-16M-26-11.500-23.500-13" stroke="#b98f45" />
      <path className="a-queue" d="M20 0Q25-6 31-10 32-3 28 1 32 4 30 10 24 6 19 4Z" fill="#8d9dbb" />
      <path d="M-27 2Q-27-12-11-12 12-11 23 1 12 10-6 11-25 12-27 2Z" fill="#b5c3da" /><path d="M-26 5Q-8 9 14 6 6 10-6 11-23 12-26 5Z" fill="#eef2f9" />
      <g fill="#7889aa"><circle cx="-4" cy="-7" r="1.600" /><circle cx="3" cy="-5" r="1.300" /><circle cx="9" cy="-4" r="1.600" /><circle cx="0" cy="-1" r="1.100" /><circle cx="14" cy="0" r="1.100" /></g>
      <path className="a-nageoire" d="M-10 6Q-9 15-1 16 0 10-2 6Z" fill="#8d9dbb" />
      <Eye x={-19} y={-2} /><path d="M-26 4Q-23 6-20 4" fill="none" stroke="#66779a" strokeLinecap="round" />
    </>
  ),
  dugong: (
    <>
      <path className="a-queue" d="M20 1Q25-6 32-11 32-2 29 2 32 6 31 13 24 9 19 5Z" fill="#a08b86" />
      <path d="M-29 3Q-29-9-18-11-4-15 8-10 19-6 23 2 12 13-6 13-25 14-29 3Z" fill="#c2aba3" /><path d="M-22 9Q-6 11 16 7 8 13-6 13-17 14-22 9Z" fill="#e6d6cd" />
      <path d="M-29 1Q-32 8-26 11-19 11-19 4-23-1-29 1Z" fill="#d6c1b8" /><circle cx="-27" cy="4" r=".9" fill="#7d675f" /><circle cx="-24" cy="3.500" r=".9" fill="#7d675f" />
      <path d="M-10-10Q-7-6-9-2" fill="none" stroke="#a08b86" />
      <path className="a-nageoire" d="M-10 6Q-13 17-5 20 0 14-1 7Z" fill="#a08b86" />
      <path d="M-19-13-15-17-13-12-8-14-10-9" fill="#f0d9a0" stroke="#b98f45" strokeWidth=".6" />
      <Eye x={-19} y={-4} />
    </>
  ),
}

export const ANIMAL_IDS = Object.keys(DRAWINGS)

/** Un animal marin animé. `still` fige le mouvement ; `silhouette` ne montre que l'ombre. */
export function SeaAnimal({ id, className = 'size-10', still = false, silhouette = false }: { id: string; className?: string; still?: boolean; silhouette?: boolean }) {
  return (
    <svg viewBox="-34 -25 68 50" className={`overflow-visible ${still || silhouette ? 'fige' : ''} ${silhouette ? 'opacity-45 brightness-0 invert-[.45]' : ''} ${className}`} aria-hidden>
      {DRAWINGS[id]}
    </svg>
  )
}
