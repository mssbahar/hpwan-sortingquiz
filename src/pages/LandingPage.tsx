import { Link } from 'react-router-dom'
import { Shell } from '../components/Shell.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { useQuiz } from '../hooks/useQuiz.tsx'

export function LandingPage() {
  const { t } = useI18n()
  const { attempt } = useQuiz()
  const resume = attempt?.phase === 'result' ? '/result' : attempt ? '/quiz' : null

  return (
    <Shell scene="invitation">
      <section className="landing">
        <p className="eyebrow">{t.title}</p>
        <h1>{t.headline}</h1>
        <p className="lede">{t.description}</p>
        <ul className="facts">
          <li>{t.facts.questions}</li>
          <li>{t.facts.minutes}</li>
          <li>{t.facts.houses}</li>
          <li>{t.facts.registration}</li>
        </ul>
        <div className="actions">
          <Link className="button primary" to="/instructions">
            {t.begin}
          </Link>
          {resume ? (
            <Link className="button" to={resume}>
              {attempt?.phase === 'result' ? t.viewResult : t.continue}
            </Link>
          ) : null}
        </div>
      </section>
    </Shell>
  )
}
