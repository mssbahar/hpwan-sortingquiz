import { Link } from 'react-router-dom'
import { JOURNEY_ART } from '../data/art.ts'
import { Shell } from '../components/Shell.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { useQuiz } from '../hooks/useQuiz.tsx'

export function LandingPage() {
  const { t } = useI18n()
  const { attempt } = useQuiz()
  const resume =
    attempt?.revealStage === 'combined' || attempt?.revealStage === 'mbti-reveal' || attempt?.revealStage === 'house'
      ? '/result'
      : attempt?.revealStage === 'house-reveal'
            ? '/sorting'
            : attempt
              ? '/quiz'
              : null

  return (
    <Shell scene="invitation">
      <section className="landing">
        <p className="eyebrow">{t.title}</p>
        <h1>{t.headline}</h1>
        <p className="lede">{t.description}</p>
        <div className="windows" aria-hidden="true">
          {[JOURNEY_ART.hall, JOURNEY_ART.corridor, JOURNEY_ART.library, JOURNEY_ART.moonlight].map((src) => (
            <figure className="window" key={src}>
              <img src={src} alt="" />
            </figure>
          ))}
        </div>
        <ul className="facts">
          <li>{t.facts.questions}</li>
          <li>{t.facts.minutes}</li>
          <li>{t.facts.follow}</li>
          <li>{t.facts.discoveries}</li>
          <li>{t.facts.registration}</li>
        </ul>
        <div className="actions">
          <Link className="button primary" to="/instructions">
            {t.begin}
          </Link>
          {resume ? (
            <Link className="button" to={resume}>
              {attempt?.revealStage === 'quiz' ? t.continue : t.viewResult}
            </Link>
          ) : null}
          <Link className="button" to="/examples">{t.story.examples}</Link>
        </div>
      </section>
    </Shell>
  )
}
