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
        </header>
        <SealedLetter
          eyebrow={t.story.hat}
          paragraphs={profile.hat.map((part) => line(lang, part))}
          signature={t.letter.signed}
          openLabel={t.letter.open}
          house={lead}
        />
        {profile.answered >= 15 ? <HouseScoreChart percentages={profile.percentages} primary={profile.primary} /> : null}
        <section className="panel">
          <h2>{t.story.combined}</h2>
          {profile.portrait.map((item) => (
            <p key={item.en}>{line(lang, item)}</p>
          ))}
          <p>{line(lang, profile.combined)}</p>
          {profile.contrasts.map((item) => (
            <p key={item.en}>{line(lang, item)}</p>
          ))}
        </section>
        <MbtiPreferenceChart profile={profile.mbti} t={t} />
        <section className="panel">
          <h2>{t.story.strengths}</h2>
          {profile.strengths.length > 0 ? (
            <ul className="magic-list">
              {profile.strengths.map((item) => (
                <li key={item.en}>{line(lang, item)}</li>
              ))}
            </ul>
          ) : (
            <p>{t.story.emptyStrength}</p>
          )}
        </section>
        <section className="panel">
          <h2>{t.story.blind}</h2>
          <ul className="magic-list">
            {profile.blindSpots.map((item) => (
              <li key={item.en}>{line(lang, item)}</li>
            ))}
          </ul>
        </section>
        <section className="panel">
          <h2>{t.story.challenges}</h2>
          <p>{line(lang, profile.challenges)}</p>
        </section>
        <section className="panel">
          <h2>{t.story.matters}</h2>
          <p>{line(lang, profile.matters)}</p>
        </section>
        <section className="panel">
          <h2>{t.story.growth}</h2>
          <p>{line(lang, profile.growth)}</p>
        </section>
        <ResultActions profile={profile} />
      </article>
    </Shell>
  )
}
