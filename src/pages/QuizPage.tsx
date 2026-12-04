import { motion, useReducedMotion } from 'framer-motion'
import { Navigate, useNavigate } from 'react-router-dom'
import { Shell } from '../components/Shell.tsx'
import { JOURNEY_ART } from '../data/art.ts'
import { questionById } from '../data/questionBank.ts'
import { useAmbience } from '../hooks/useAmbience.tsx'
import { useQuiz } from '../hooks/useQuiz.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { sceneForQuestion } from '../utils/scenes.ts'
import { isComplete, visibleSlots } from '../utils/storage.ts'
import type { AnswerId } from '../types.ts'

export function QuizPage() {
  const { t, lang } = useI18n()
  const { attempt, select, goTo, finish } = useQuiz()
  const { chime } = useAmbience()
  const navigate = useNavigate()
  const reduce = useReducedMotion()

  if (!attempt || attempt.revealStage !== 'quiz') {
    if (attempt?.revealStage === 'house-reveal') return <Navigate to="/sorting" replace />
    if (attempt?.revealStage === 'house') return <Navigate to="/house" replace />
    if (attempt?.revealStage === 'mbti-reveal') return <Navigate to="/mirror" replace />
    if (attempt?.revealStage === 'combined') return <Navigate to="/result" replace />
    return <Navigate to="/" replace />
  }

  const current = attempt
  const questionId = current.coreOrder[current.index] ?? current.adaptive[current.index - 23]?.id
  if (!questionId) return <Navigate to="/" replace />
  const question = questionById(questionId)
  const selected = current.selections[questionId]
  const answered = visibleSlots(current).filter((id) => current.selections[id]).length
  const percent = Math.round((answered / 25) * 100)
  const last = current.index === 24
  const order = current.answerOrder[questionId] ?? question.answers.map((answer) => answer.id)

  function choose(answerId: AnswerId) {
    if (selected !== answerId) chime('select')
    select(questionId, answerId)
  }

  function forward() {
    if (!selected) return
    if (last) {
      if (!isComplete({ ...current, selections: { ...current.selections, [questionId]: selected } })) return
      finish()
      navigate('/sorting')
      return
    }
    goTo(current.index + 1)
  }

  return (
    <Shell scene={sceneForQuestion(current.index)}>
      <section className="quiz-panel">
        <div className="quiz-meta">
          <p>{t.quiz.label(current.index + 1)}</p>
          <p>
            {percent}% {t.quiz.completed}
          </p>
        </div>
        <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label={t.quiz.completed}>
          <span style={{ width: `${percent}%` }} />
        </div>
        <img className="scene-card" src={JOURNEY_ART[sceneForQuestion(current.index)]} alt="" />
        {current.index >= 23 ? <p className="hint">{t.quiz.adaptive}</p> : null}
          <motion.div
            key={questionId}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
          >
            <h1 className="question">{question.text[lang]}</h1>
            <div className="answers" role="radiogroup" aria-label={question.text[lang]}>
              {order.map((answerId) => {
                const answer = question.answers.find((item) => item.id === answerId)
                if (!answer) return null
                const isSelected = selected === answer.id
                return (
                  <button
                    key={answer.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`answer ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => choose(answer.id)}
                  >
                    {answer.text[lang]}
                  </button>
                )
              })}
            </div>
          </motion.div>
        <div className="quiz-nav">
          <button className="button" type="button" onClick={() => goTo(current.index - 1)} disabled={current.index === 0}>
            {t.quiz.previous}
          </button>
          <p className="hint">{selected ? '' : t.quiz.select}</p>
          <button className="button primary" type="button" onClick={forward} disabled={!selected}>
            {last ? t.quiz.reveal : t.quiz.next}
          </button>
        </div>
      </section>
    </Shell>
  )
}
