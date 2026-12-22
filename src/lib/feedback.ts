import { create } from 'zustand'
import { useProgress } from '../store/progress'

/** Retour immédiat après une réponse : note, vibration, éclat de perles et enchaînement. */
export interface Burst {
  key: number
  x: number
  y: number
  combo: number
  /** Texte affiché au centre de l'éclat, le cas échéant. */
  label?: string
}

export const useFeedback = create<{ combo: number; burst: Burst | null }>(() => ({ combo: 0, burst: null }))

let pointer = { x: 0, y: 0 }
if (typeof window !== 'undefined') {
  window.addEventListener('pointerdown', (e) => { pointer = { x: e.clientX, y: e.clientY } }, { capture: true, passive: true })
}

// Maqâm Hijaz sur ré : la gamme monte d'un degré à chaque bonne réponse enchaînée.
const HIJAZ = [293.66, 311.13, 369.99, 392, 440, 466.16, 523.25, 587.33]

let audio: AudioContext | null = null
function note(frequency: number, at = 0, length = 0.35, volume = 0.12) {
  if (!useProgress.getState().settings.sounds || typeof AudioContext === 'undefined') return
  try {
    audio ??= new AudioContext()
    if (audio.state === 'suspended') void audio.resume()
    const t = audio.currentTime + at
    const osc = audio.createOscillator()
    const gain = audio.createGain()
    osc.type = 'triangle'
    osc.frequency.value = frequency
    gain.gain.setValueAtTime(volume, t)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
    osc.connect(gain).connect(audio.destination)
    osc.start(t)
    osc.stop(t + length)
  } catch {
    // Le son est un agrément : son absence ne doit rien bloquer.
  }
}

function vibrate(pattern: number | number[]) {
  // Les navigateurs refusent de vibrer avant le premier toucher.
  if (useProgress.getState().settings.sounds && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(pattern)
}

/** À appeler dès qu'une réponse est choisie. */
export function answered(correct: boolean) {
  const combo = correct ? useFeedback.getState().combo + 1 : 0
  if (correct) {
    const degree = Math.min(combo - 1, HIJAZ.length - 1)
    note(HIJAZ[degree])
    note(HIJAZ[degree] * 1.5, 0.07, 0.3, 0.06)
    vibrate(12)
    const { bump } = useProgress.getState()
    bump('reussite')
    bump('combo', combo)
    useFeedback.setState({ combo, burst: { key: Date.now(), ...pointer, combo } })
  } else {
    note(174.61, 0, 0.3, 0.08)
    vibrate([20, 40, 20])
    useFeedback.setState({ combo })
  }
}

/** Récompense : un arpège et un éclat plus ample. */
export function rewarded(label: string) {
  ;[0, 2, 4, 7].forEach((d, i) => note(HIJAZ[d], i * 0.09, 0.5))
  vibrate([15, 30, 25])
  useFeedback.setState({ burst: { key: Date.now(), ...pointer, combo: 0, label } })
}
