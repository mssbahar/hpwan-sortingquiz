import { useNavigate } from 'react-router-dom'
import { Shell } from '../components/Shell.tsx'
import { SortingHat } from '../components/SortingHat.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { useQuiz } from '../hooks/useQuiz.tsx'

export function InstructionsPage() {
  const { t } = useI18n()
  const { start } = useQuiz()
  const navigate = useNavigate()

  return (
    <Shell scene="hall">
      <section className="parchment-wrap">
        <SortingHat />
        <article className="parchment">
          <h1>{t.title}</h1>
          <p>{t.instructions}</p>
          <button
            className="button primary dark"
            type="button"
            onClick={() => {
              start()
              navigate('/quiz')
            }}
          >
            {t.ready}
          </button>
        </article>
      </section>
    </Shell>
  )
}
