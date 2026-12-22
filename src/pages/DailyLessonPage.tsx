import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Ar } from '../components/Ar'
import { LessonView } from '../components/LessonView'
import { ProgressBar } from '../components/ProgressBar'
import { Seal } from '../components/Seal'
import { SpeakButton } from '../components/SpeakButton'
import { letterById } from '../data/letters'
import { FORM_LABELS, letterForm, shuffle, type FormName } from '../lib/arabic'
import { DAILY_LESSONS, dailyLessonById, type DailyLesson } from '../lib/dailyLessons'
import { answered, rewarded } from '../lib/feedback'
import { speak } from '../lib/speech'
import { deckCards, type ReviewCard } from '../lib/srs'
import { LESSON_PEARLS, todayKey, useProgress } from '../store/progress'

type StepId = 'echauffement' | 'lettre' | 'mots' | 'grammaire' | 'ecoute' | 'defi' | 'fin'

const STEP_LABELS: Record<StepId, string> = {
  echauffement: 'Échauffement',
  lettre: 'La lettre du jour',
  mots: 'Mots nouveaux',
  grammaire: 'Grammaire express',
  ecoute: 'Écoute',
  defi: 'Défi final',
  fin: 'Bilan',
}

/** Bouton « Continuer », toujours au même endroit, en bas de l'étape. */
const Next = ({ onClick, children = 'Continuer' }: { onClick: () => void; children?: ReactNode }) => (
  <button className="btn-primary w-full" onClick={onClick}>{children}</button>
)

/** Question à choix : réponse colorée, puis « Continuer » qui transmet le résultat. */
function Choice({ options, answer, onDone }: { options: { id: string; label: ReactNode }[]; answer: string; onDone: (correct: boolean) => void }) {
  const [picked, setPicked] = useState<string | null>(null)
  return (
    <div className="space-y-3">
      <div className="grid gap-2">
        {options.map((o) => {
          const state = !picked ? 'hover:border-or-400/60' : o.id === answer ? 'border-lueur-400 bg-lueur-600/20' : o.id === picked ? 'border-grenat bg-grenat/10' : 'opacity-40'
          return (
            <button key={o.id} disabled={!!picked} onClick={() => { setPicked(o.id); answered(o.id === answer) }} className={`card min-h-12 text-left transition ${state}`}>
              {o.label}
            </button>
          )
        })}
      </div>
      {picked && (
        <>
          <p className="text-sm">{picked === answer ? '✓ Bravo !' : '✗ Pas tout à fait : la bonne réponse est en surbrillance.'}</p>
          <Next onClick={() => onDone(picked === answer)} />
        </>
      )}
    </div>
  )
}

function Warmup({ cards, onDone }: { cards: ReviewCard[]; onDone: () => void }) {
  const review = useProgress((s) => s.reviewCard)
  const [i, setI] = useState(0)
  const [open, setOpen] = useState(false)
  const card = cards[i]
  const answer = (ok: boolean) => {
    review('vocabulaire', card.id, ok)
    answered(ok)
    setOpen(false)
    if (i + 1 === cards.length) onDone()
    else setI(i + 1)
  }
  return (
    <div className="space-y-3">
      <p className="muted text-sm">Trois mots déjà rencontrés, pour réveiller la mémoire ({i + 1} / {cards.length}).</p>
      <div className="card space-y-2 text-center">
        <Ar as="p" text={card.frontAr ?? ''} className="lueur-or py-2 text-4xl text-or-300" />
        {card.speak && <SpeakButton text={card.speak} />}
        {open && <p className="text-lg font-bold">{card.backFr}</p>}
      </div>
      {open ? (
        <div className="grid grid-cols-2 gap-2">
          <button className="btn bg-grenat/15 text-grenat" onClick={() => answer(false)}>À revoir</button>
          <button className="btn bg-lueur-400/15 text-lueur-300" onClick={() => answer(true)}>Je savais ✓</button>
        </div>
      ) : (
        <Next onClick={() => setOpen(true)}>Voir la réponse</Next>
      )}
    </div>
  )
}

const FORMS: FormName[] = ['isolee', 'initiale', 'mediane', 'finale']

function LetterStep({ letterId, onDone }: { letterId: string; onDone: () => void }) {
  const letter = letterById(letterId)!
  return (
    <div className="space-y-3">
      <div className="card flex items-center gap-4">
        <Ar text={letter.char} keepTashkeel className="lueur-or w-20 text-center text-7xl text-or-300" />
        <div className="flex-1">
          <p className="font-display text-xl">{letter.name}</p>
          <p className="muted text-sm">Son : <b className="text-parchemin">{letter.translit}</b> · {letter.sound}</p>
        </div>
        <SpeakButton text={letter.arName} />
      </div>
      <div dir="rtl" className="grid grid-cols-4 gap-2">
        {FORMS.map((f) => (
          <div key={f} dir="ltr" className="card flex flex-col items-center p-2">
            <Ar text={letterForm(letter.char, letter.joins, f)} keepTashkeel className="text-4xl" />
            <span className="muted text-xs">{FORM_LABELS[f]}</span>
          </div>
        ))}
      </div>
      <Next onClick={onDone} />
    </div>
  )
}

function WordsStep({ lesson, onDone }: { lesson: DailyLesson; onDone: () => void }) {
  const rate = useProgress((s) => s.settings.speechRate)
  const [i, setI] = useState(0)
  const [open, setOpen] = useState(false)
  const word = lesson.words[i]
  useEffect(() => {
    speak(word.ar, rate)
  }, [word, rate])
  return (
    <div className="space-y-3">
      <p className="muted text-sm">Écoutez, répétez à voix haute, puis découvrez le sens ({i + 1} / {lesson.words.length}).</p>
      <div className="card space-y-2 text-center">
        <Ar as="p" text={word.ar} className="lueur-or py-3 text-4xl leading-[1.8] text-or-300" />
        <SpeakButton text={word.ar} />
        {open ? (
          <>
            <p className="text-lg font-bold">{word.fr}</p>
            <p className="muted italic">{word.tr}</p>
          </>
        ) : (
          <button className="text-sm text-lueur-300 underline-offset-4 hover:underline" onClick={() => setOpen(true)}>Révéler le sens</button>
        )}
      </div>
      <Next
        onClick={() => {
          setOpen(false)
          if (i + 1 === lesson.words.length) onDone()
          else setI(i + 1)
        }}
      >
        {i + 1 === lesson.words.length ? 'Continuer' : 'Mot suivant'}
      </Next>
    </div>
  )
}

function GrammarStep({ lesson, onDone }: { lesson: DailyLesson; onDone: (ok: boolean) => void }) {
  const [asking, setAsking] = useState(false)
  const q = lesson.quiz
  return asking ? (
    <div className="space-y-3">
      <p className="font-semibold">{q.question}</p>
      {q.ar && <Ar as="p" text={q.ar} keepTashkeel className="text-center text-3xl" />}
      <Choice
        options={q.options.map((o, i) => ({ id: String(i), label: /[\u0600-\u06FF]/.test(o) ? <Ar text={o} keepTashkeel className="text-2xl" /> : o }))}
        answer={String(q.answer)}
        onDone={onDone}
      />
    </div>
  ) : (
    <div className="space-y-3">
      <LessonView lesson={lesson.grammar} />
      <Next onClick={() => setAsking(true)}>Une question pour vérifier</Next>
    </div>
  )
}

function ListenStep({ lesson, onDone }: { lesson: DailyLesson; onDone: (ok: boolean) => void }) {
  const rate = useProgress((s) => s.settings.speechRate)
  const options = useMemo(
    () => shuffle([lesson.listen, ...shuffle(lesson.decoys).slice(0, 2)]).map((p) => ({ id: p.fr, label: p.fr })),
    [lesson],
  )
  const [answered, setAnswered] = useState(false)
  useEffect(() => {
    speak(lesson.listen.ar, rate)
  }, [lesson, rate])
  return (
    <div className="space-y-3">
      <div className="card flex items-center gap-3">
        <SpeakButton text={lesson.listen.ar} label="Réécouter la phrase" />
        <p className="flex-1 text-sm">Écoutez la phrase (sans la lire !), puis choisissez sa traduction.</p>
      </div>
      {answered && <Ar as="p" text={lesson.listen.ar} className="card text-center text-2xl" />}
      <Choice options={options} answer={lesson.listen.fr} onDone={(ok) => { setAnswered(true); onDone(ok) }} />
    </div>
  )
}

function ChallengeStep({ lesson, onDone }: { lesson: DailyLesson; onDone: (correct: number) => void }) {
  const questions = useMemo(() => {
    const pool = lesson.tier.vocabulary
    return shuffle(lesson.words).map((w) => ({
      word: w,
      options: shuffle([w, ...shuffle(pool.filter((p) => p.id !== w.id)).slice(0, 3)]).map((o) => ({ id: o.id, label: o.fr })),
    }))
  }, [lesson])
  const [i, setI] = useState(0)
  const [correct, setCorrect] = useState(0)
  const q = questions[i]
  return (
    <div className="space-y-3">
      <p className="muted text-sm">Que veut dire ce mot ? ({i + 1} / {questions.length})</p>
      <Ar as="p" text={q.word.ar} className="lueur-or card text-center text-4xl leading-[1.8] text-or-300" />
      <Choice
        key={q.word.id}
        options={q.options}
        answer={q.word.id}
        onDone={(ok) => {
          const total = correct + (ok ? 1 : 0)
          setCorrect(total)
          if (i + 1 === questions.length) onDone(total)
          else setI(i + 1)
        }}
      />
    </div>
  )
}

export function DailyLessonPage() {
  const { lessonId = '' } = useParams()
  const lesson = dailyLessonById(lessonId)
  const complete = useProgress((s) => s.completeDailyLesson)
  // L'échauffement est tiré une seule fois, à l'ouverture de la leçon.
  const [warmup] = useState<ReviewCard[]>(() => {
    const p = useProgress.getState()
    const today = todayKey()
    const due = deckCards('vocabulaire', p).filter((c) => p.srs.vocabulaire[c.id] && p.srs.vocabulaire[c.id].due <= today)
    return shuffle(due).slice(0, 3)
  })
  const steps = useMemo<StepId[]>(() => {
    if (!lesson) return []
    return [
      ...(warmup.length ? ['echauffement' as const] : []),
      ...(lesson.letterId ? ['lettre' as const] : []),
      'mots', 'grammaire', 'ecoute', 'defi', 'fin',
    ]
  }, [lesson, warmup])
  const [stepIndex, setStepIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [])

  if (!lesson) return <Navigate to="/lecons" replace />
  const step = steps[stepIndex]
  const next = () => setStepIndex((i) => i + 1)
  const maxScore = 2 + lesson.words.length
  const following = DAILY_LESSONS[lesson.day]

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between">
        <Link to="/lecons" className="muted text-sm">← Le parcours</Link>
        <span className="muted text-sm tabular-nums" aria-label="Temps écoulé">
          {String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')} · ≈ 10 min
        </span>
      </div>
      <header>
        <p className="text-xs tracking-[0.18em] text-lueur-300 uppercase">
          Jour {lesson.day} · Palier {lesson.tier.level}.{lesson.tier.order} · leçon {lesson.index}/{lesson.count}
        </p>
        <h1 className="text-2xl">{STEP_LABELS[step]}</h1>
      </header>
      <ProgressBar value={stepIndex / (steps.length - 1)} />

      {step === 'echauffement' && <Warmup cards={warmup} onDone={next} />}
      {step === 'lettre' && lesson.letterId && <LetterStep letterId={lesson.letterId} onDone={next} />}
      {step === 'mots' && <WordsStep lesson={lesson} onDone={next} />}
      {step === 'grammaire' && <GrammarStep lesson={lesson} onDone={(ok) => { if (ok) setScore((s) => s + 1); next() }} />}
      {step === 'ecoute' && <ListenStep lesson={lesson} onDone={(ok) => { if (ok) setScore((s) => s + 1); next() }} />}
      {step === 'defi' && (
        <ChallengeStep
          lesson={lesson}
          onDone={(correct) => {
            const total = score + correct
            setScore(total)
            const first = !useProgress.getState().dailyDone[lesson.id]
            complete(lesson.id, total)
            if (first) rewarded(`+${LESSON_PEARLS} perles`)
            next()
          }}
        />
      )}
      {step === 'fin' && (
        <div className="space-y-4 text-center">
          <div className="sceau-entree mx-auto w-fit">
            <Seal n={lesson.day} state="done" className="size-24 [&_span]:text-4xl" />
          </div>
          <p className="lueur-or font-display text-3xl text-or-300">Leçon accomplie</p>
          <p>
            {score} / {maxScore} bonnes réponses, en {Math.max(1, Math.round(seconds / 60))} min. Les mots du jour rejoignent vos révisions.
          </p>
          {following ? (
            <div className="card space-y-2">
              <p className="muted text-sm">Demain : jour {following.day}, palier {following.tier.level}.{following.tier.order} — {following.tier.title}</p>
              <Link to="/" className="btn-primary w-full">Revenir à l’accueil</Link>
              <Link to={`/lecons/${following.id}`} className="btn-soft w-full">Faire la suivante dès maintenant</Link>
            </div>
          ) : (
            <p className="font-display text-xl text-lueur-300">Vous avez achevé tout le parcours quotidien. مَبْرُوكٌ !</p>
          )}
        </div>
      )}
    </div>
  )
}
