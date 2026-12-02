import { useEffect, useState, type CSSProperties } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Download, RotateCcw, Share2, Users } from 'lucide-react'
import { Shell, type SceneName } from '../components/Shell.tsx'
import { SortingHat } from '../components/SortingHat.tsx'
import { VisualResult } from '../components/VisualResult.tsx'
import { HOUSE_SCENES } from '../data/art.ts'
import { HOUSES } from '../data/houses.ts'
import { useAmbience } from '../hooks/useAmbience.tsx'
import { useQuiz } from '../hooks/useQuiz.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { downloadBlob, renderResultCard } from '../utils/resultCard.ts'
import { resultFromSelections } from '../utils/scoring.ts'

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function ResultPage() {
  const { t, lang } = useI18n()
  const { attempt, markCeremonySeen, retake } = useQuiz()
  const { chime } = useAmbience()
  const navigate = useNavigate()
  const [confirming, setConfirming] = useState(false)
  const [notice, setNotice] = useState('')
  const [playing, setPlaying] = useState(
    () =>
      Boolean(
        attempt &&
          attempt.phase === 'result' &&
          !attempt.ceremonySeen &&
          attempt.questionOrder.every((id) => attempt.selections[id]) &&
          !prefersReducedMotion(),
      ),
  )
  const [message, setMessage] = useState(0)

  const complete = attempt?.phase === 'result' && attempt.questionOrder.every((id) => attempt.selections[id])

  useEffect(() => {
    if (!complete || !attempt || attempt.ceremonySeen) return
    if (prefersReducedMotion()) {
      markCeremonySeen()
      return
    }
    const timers = [
      window.setTimeout(() => setMessage(1), 1100),
      window.setTimeout(() => setMessage(2), 2300),
      window.setTimeout(() => {
        chime('reveal')
        markCeremonySeen()
        setPlaying(false)
      }, 3500),
    ]
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [complete, attempt, chime, markCeremonySeen])

  if (!attempt) return <Navigate to="/" replace />
  if (!complete) return <Navigate to="/quiz" replace />

  const match = resultFromSelections(attempt.selections)
  const joint = match.primary.length > 1
  const lead = match.primary[0]
  const scene: SceneName = joint ? 'joint' : 'house'
  const themeStyle = {
    '--house-a': HOUSES[match.primary[0]].primary,
    '--house-b': HOUSES[match.primary[1] ?? match.primary[0]].primary,
    '--house-c': HOUSES[match.primary[2] ?? match.primary[0]].accent,
    '--accent': HOUSES[lead].accent,
    '--ink': HOUSES[lead].ink,
    '--scene-image': `url(${HOUSE_SCENES[lead]})`,
  } as CSSProperties

  const archetype = joint ? t.result.jointLabel : t.houses[lead].archetype
  const title = joint ? match.primary.map((house) => HOUSES[house].name).join(' · ') : HOUSES[lead].name

  function skip() {
    chime('reveal')
    markCeremonySeen()
    setPlaying(false)
  }

  async function cardBlob() {
    return renderResultCard({
      t,
      lang,
      match,
      origin: window.location.origin,
    })
  }

  async function saveCard() {
    const blob = await cardBlob()
    downloadBlob(blob, 'sorting-ceremony.png')
    setNotice(t.result.saved)
  }

  async function shareResult() {
    const blob = await cardBlob()
    const file = new File([blob], 'sorting-ceremony.png', { type: 'image/png' })
    const text = `${t.result.shareText(title, archetype)} ${window.location.origin}`
    const payload = { title: t.title, text, files: [file] }
    if (navigator.canShare?.(payload)) {
      await navigator.share(payload)
      setNotice(t.result.shared)
      return
    }
    downloadBlob(blob, 'sorting-ceremony.png')
    await navigator.clipboard.writeText(text)
    setNotice(t.result.copied)
  }

  async function challenge() {
    const url = window.location.origin
    const text = `${t.result.challengeText} ${url}`
    if (navigator.share) {
      await navigator.share({ title: t.title, text, url })
      setNotice(t.result.shared)
      return
    }
    await navigator.clipboard.writeText(text)
    setNotice(t.result.copied)
  }

  return (
    <Shell
      scene={scene}
      className={match.primary.map((house) => `motif-${HOUSES[house].motif}`).join(' ')}
      style={themeStyle}
    >
      {playing ? (
        <div className="ceremony">
          <SortingHat glowing />
          <p className="ceremony-line">{t.ceremony.messages[message]}</p>
          <button className="button" type="button" onClick={skip}>
            {t.ceremony.skip}
          </button>
        </div>
      ) : (
        <article className="result">
          <p className="eyebrow">{t.result.yourResult}</p>
          <VisualResult match={match} selections={attempt.selections} />
          {notice ? <p className="notice" role="status">{notice}</p> : null}

          <div className="actions result-actions">
            <button className="button primary" type="button" onClick={() => void shareResult()}>
              <Share2 size={18} /> {t.result.share}
            </button>
            <button className="button" type="button" onClick={() => void saveCard()}>
              <Download size={18} /> {t.result.save}
            </button>
            <button className="button" type="button" onClick={() => void challenge()}>
              <Users size={18} /> {t.result.challenge}
            </button>
            <button className="button" type="button" onClick={() => setConfirming(true)}>
              <RotateCcw size={18} /> {t.result.retake}
            </button>
          </div>
        </article>
      )}

      {confirming ? (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="retake-title">
          <div className="modal-card">
            <h2 id="retake-title">{t.result.confirmTitle}</h2>
            <p>{t.result.confirmBody}</p>
            <div className="actions">
              <button className="button" type="button" onClick={() => setConfirming(false)}>
                {t.result.cancel}
              </button>
              <button
                className="button primary"
                type="button"
                onClick={() => {
                  retake()
                  navigate('/')
                }}
              >
                {t.result.confirm}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </Shell>
  )
}
