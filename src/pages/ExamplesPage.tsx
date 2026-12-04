import { Link, useNavigate } from 'react-router-dom'
import { PILOT_EXAMPLES } from '../data/pilotExamples.ts'
import { Shell } from '../components/Shell.tsx'
import { useQuiz } from '../hooks/useQuiz.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'

export function ExamplesPage() {
  const { t } = useI18n()
  const { replace } = useQuiz()
  const navigate = useNavigate()

  return (
    <Shell scene="invitation">
      <section className="landing">
        <p className="eyebrow">{t.title}</p>
        <h1>{t.story.examples}</h1>
        <p className="lede">{t.story.examplesLede}</p>
        <div className="example-list">
          {PILOT_EXAMPLES.map((example) => (
            <button
              className="example-card"
              key={example.id}
              type="button"
              onClick={() => {
                replace(example.attempt)
                navigate('/result')
              }}
            >
              <strong>{example.title}</strong>
            </button>
          ))}
        </div>
        <div className="actions">
          <Link className="button" to="/">Back</Link>
        </div>
      </section>
    </Shell>
  )
}
