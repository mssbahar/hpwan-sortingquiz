import type { CSSProperties } from 'react'
import { Navigate } from 'react-router-dom'
import { HouseEmblem } from '../components/HouseEmblem.tsx'
import { SealedLetter } from '../components/SealedLetter.tsx'
import { HouseScoreChart } from '../components/HouseScoreChart.tsx'
import { ResultActions } from '../components/ResultActions.tsx'
import { Shell } from '../components/Shell.tsx'
import { HOUSE_SCENES } from '../data/art.ts'
import { HOUSES, houseList } from '../data/houses.ts'
import { useQuiz } from '../hooks/useQuiz.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { buildProfile, line } from '../utils/portrait.ts'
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
  const houseNames = profile.primary.length > 1 ? houseList(profile.primary) : HOUSES[lead].name
  const title = profile.title ? line(lang, profile.title) : ''
  const themeStyle = {
    '--house-a': HOUSES[lead].primary,
    '--house-b': HOUSES[profile.primary[1] ?? lead].primary,
    '--accent': HOUSES[lead].accent,
    '--ink': HOUSES[lead].ink,
    '--scene-image': `url(${HOUSE_SCENES[lead]})`,
  } as CSSProperties
  const status =
    profile.status === 'joint' ? t.house.joint : profile.status === 'mixed' ? t.house.mixed : profile.status === 'close' ? t.house.close : t.house.clear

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
          </div>
          <p className="eyebrow">{t.house.eyebrow}</p>
          <h1>{title || houseNames}</h1>
          <p className="you-line">{title ? `${houseNames} · ${title}` : houseNames}</p>
          <p className="you-headline">{line(lang, profile.headline)}</p>
          <p className="identity">{line(lang, profile.statement)}</p>
        </header>
        {profile.sections.map((section) => (
          <section className="panel" key={section.id}>
            <h2>{t.story[section.id]}</h2>
            <p>{line(lang, section.body)}</p>
          </section>
        ))}
        <section className="panel">
          <h2>{t.story.affinity}</h2>
          <HouseScoreChart percentages={profile.percentages} primary={profile.primary} />
          <p>{status}</p>
          <p>{t.story.affinityNote}</p>
        </section>
        <SealedLetter
          eyebrow={t.story.hat}
          paragraphs={profile.letter.map((part) => line(lang, part))}
          signature={t.letter.signed}
          openLabel={t.letter.open}
          house={lead}
        />
        <ResultActions profile={profile} />
      </article>
    </Shell>
  )
}
