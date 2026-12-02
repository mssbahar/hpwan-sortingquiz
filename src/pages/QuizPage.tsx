import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Navigate, useNavigate } from 'react-router-dom'
import { Shell } from '../components/Shell.tsx'
import { useAmbience } from '../hooks/useAmbience.tsx'
import { useQuiz } from '../hooks/useQuiz.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { questionById } from '../data/questions.ts'
import { sceneForQuestion } from '../utils/scenes.ts'
import type { AnswerId } from '../types.ts'

export function QuizPage() {
  const { t, lang } = useI18n()
  const { attempt, select, goTo, finish } = useQuiz()
  const { chime } = useAmbience()
  const navigate = useNavigate()
  const reduce = useReducedMotion()

  if (!attempt || attempt.phase === 'result') {
    return <Navigate to={attempt?.phase === 'result' ? '/result' : '/'} replace />
  }

  const current = attempt
  const questionId = current.questionOrder[current.index] ?? current.questionOrder[0]
  const question = questionById(questionId)
  const selected = current.selections[questionId]
  const answered = current.questionOrder.filter((id) => current.selections[id]).length
  const percent = Math.round((answered / current.questionOrder.length) * 100)
  const last = current.index === current.questionOrder.length - 1
  const order = current.answerOrder[questionId] ?? question.answers.map((answer) => answer.id)

  function choose(answerId: AnswerId) {
    if (selected !== answerId) chime('select')
    select(questionId, answerId)
  }

  function forward() {
    if (!selected) return
    if (last) {
      finish()
      navigate('/result')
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
        <div
          className="progress"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-label={t.quiz.completed}
        >
          <span style={{ width: `${percent}%` }} />
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={questionId}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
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
        </AnimatePresence>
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
