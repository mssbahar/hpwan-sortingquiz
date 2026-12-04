import type { CSSProperties } from 'react'
import { Navigate } from 'react-router-dom'
import { HouseEmblem } from '../components/HouseEmblem.tsx'
import { SealedLetter, TypePortrait } from '../components/SealedLetter.tsx'
import { HouseScoreChart } from '../components/HouseScoreChart.tsx'
import { MbtiPreferenceChart } from '../components/MbtiPreferenceChart.tsx'
import { ResultActions } from '../components/ResultActions.tsx'
import { Shell } from '../components/Shell.tsx'
import { HOUSE_SCENES } from '../data/art.ts'
import { HOUSES, houseList } from '../data/houses.ts'
import { useQuiz } from '../hooks/useQuiz.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { buildProfile, line } from '../utils/personalityAnalysis.ts'
import { isComplete } from '../utils/storage.ts'

export function CombinedResultPage() {
  const { t, lang } = useI18n()
  const { attempt } = useQuiz()
  if (!attempt) return <Navigate to="/" replace />
  if (!isComplete(attempt)) return <Navigate to="/quiz" replace />
  if (!attempt.ceremonySeen) return <Navigate to="/sorting" replace />

  const profile = buildProfile(attempt.selections, attempt.seed)
  const lead = profile.primary[0]
  if (!lead) return <Navigate to="/quiz" replace />
  const themeStyle = {
    '--house-a': HOUSES[lead].primary,
    '--house-b': HOUSES[profile.primary[1] ?? lead].primary,
    '--accent': HOUSES[lead].accent,
    '--ink': HOUSES[lead].ink,
    '--scene-image': `url(${HOUSE_SCENES[lead]})`,
  } as CSSProperties

  return (
    <Shell scene={profile.primary.length > 1 ? 'joint' : 'house'} style={themeStyle}>
      <article className="result">
        <header className="you">
          <div className="you-frame">
            <img className="scene-hero" src={HOUSE_SCENES[lead]} alt="" />
            <div className="you-crest">
              {profile.primary.map((id) => (
                <HouseEmblem key={id} id={id} title={HOUSES[id].name} />
              ))}
            </div>
            <TypePortrait code={profile.mbti.code} />
          </div>
          <p className="eyebrow">{t.story.eyebrow}</p>
          <h1>{line(lang, profile.archetype)}</h1>
          <p className="you-line">
            {profile.primary.length > 1 ? houseList(profile.primary) : HOUSES[lead].name} · {profile.mbti.code}
          </p>
          <p className="you-headline">{line(lang, profile.story.headline)}</p>
          <p className="identity">{line(lang, profile.story.statement)}</p>
          <ul className="traits">
            {profile.story.traits.map((trait) => (
              <li key={trait.en}>{line(lang, trait)}</li>
            ))}
          </ul>
        </header>
        <SealedLetter
          eyebrow={t.story.hat}
          paragraphs={profile.story.hat.map((part) => line(lang, part))}
          signature={t.letter.signed}
          openLabel={t.letter.open}
          house={lead}
        />
        <section className="profile-grid">
          {profile.story.discoveries.map((item) => (
            <article className="profile-card" key={item.id}>
              <h2>{line(lang, item.headline)}</h2>
              <p>{line(lang, item.body)}</p>
            </article>
          ))}
        </section>
        {profile.story.twoSides ? (
          <section className="panel">
            <h2>{t.story.twoSides}</h2>
            <div className="side-pair">
              <p>{line(lang, profile.story.twoSides.left)}</p>
              <p>{line(lang, profile.story.twoSides.right)}</p>
            </div>
          </section>
        ) : null}
        <section className="panel">
          <h2>{t.story.familiar}</h2>
          <ul className="magic-list">
            {profile.story.familiar.map((item) => (
              <li key={item.en}>{line(lang, item)}</li>
            ))}
          </ul>
        </section>
        {profile.answered >= 15 ? (
          <section className="panel">
            <h2>{t.story.nature}</h2>
            <HouseScoreChart percentages={profile.percentages} primary={profile.primary} />
            <p>{line(lang, profile.story.nature)}</p>
          </section>
        ) : null}
        <details className="profile-card wide">
          <summary>{t.story.mind}</summary>
          <MbtiPreferenceChart profile={profile.mbti} t={t} />
          <p>{t.mbti.indicator}</p>
          {profile.mbti.alternatives.length > 0 ? <p>{t.mbti.slight} {t.mbti.alternative}: {profile.mbti.alternatives.join(', ')}</p> : null}
        </details>
        <ResultActions profile={profile} />
      </article>
    </Shell>
  )
}
