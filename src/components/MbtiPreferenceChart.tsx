import type { Dictionary } from '../i18n/en.ts'
import { MBTI_AXES } from '../types/assessment.ts'
import type { MbtiProfile } from '../utils/mbtiScoring.ts'

const NAMES: Record<(typeof MBTI_AXES)[number], [string, string]> = {
  EI: ['E', 'I'],
  SN: ['S', 'N'],
  TF: ['T', 'F'],
  JP: ['J', 'P'],
}

export function MbtiPreferenceChart({ profile, t }: { profile: MbtiProfile; t: Dictionary }) {
  return (
    <div className="bars">
      {MBTI_AXES.map((axis) => {
        const item = profile.axes[axis]
        const [first, second] = NAMES[axis]
        const width = Math.max(0, Math.min(100, Math.round(item.firstPercent)))
        return (
          <div key={axis}>
            <div className="bar-label">
              <span>
                {first} {width}% · {second} {100 - width}%
              </span>
              <span>{t.mbti.bands[item.band]}</span>
            </div>
            <div className="bar-track" aria-hidden="true">
              <span style={{ width: `${width}%` }} />
            </div>
            {item.hybridOnly ? <p className="hint">{t.mbti.hybridOnly}</p> : null}
          </div>
        )
      })}
    </div>
  )
}
