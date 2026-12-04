import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Shell } from '../components/Shell.tsx'
import { SortingHat } from '../components/SortingHat.tsx'
import { useAmbience } from '../hooks/useAmbience.tsx'
import { useQuiz } from '../hooks/useQuiz.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { isComplete } from '../utils/storage.ts'

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function HouseRevealPage() {
  const { t } = useI18n()
  const { attempt, markCeremonySeen } = useQuiz()
  const { chime } = useAmbience()
  const navigate = useNavigate()
  const [message, setMessage] = useState(0)

  useEffect(() => {
    if (!attempt || !isComplete(attempt)) return
    if (attempt.ceremonySeen && attempt.revealStage === 'combined') {
      navigate('/result', { replace: true })
      return
    }
    if (prefersReducedMotion()) {
      markCeremonySeen()
      navigate('/result', { replace: true })
      return
    }
    const timers = [
      window.setTimeout(() => setMessage(1), 900),
      window.setTimeout(() => setMessage(2), 1800),
      window.setTimeout(() => setMessage(3), 2700),
      window.setTimeout(() => {
        chime('reveal')
        markCeremonySeen()
        navigate('/result', { replace: true })
      }, 3600),
    ]
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [attempt, chime, markCeremonySeen, navigate])

  if (!attempt) return <Navigate to="/" replace />
  if (!isComplete(attempt)) return <Navigate to="/quiz" replace />
  if (attempt.revealStage === 'house' || attempt.revealStage === 'mbti-reveal' || attempt.revealStage === 'combined') {
    return <Navigate to="/result" replace />
  }

  function skip() {
    chime('reveal')
    markCeremonySeen()
    navigate('/result', { replace: true })
  }

  return (
    <Shell scene="ceremony">
      <div className="ceremony">
        <p className="ceremony-line">{t.ceremony.messages[message]}</p>
        <SortingHat glowing />
        <button className="button" type="button" onClick={skip}>
          {t.ceremony.skip}
        </button>
      </div>
    </Shell>
  )
}
