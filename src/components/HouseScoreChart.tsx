import { CRESTS } from '../data/art.ts'
import { HOUSES } from '../data/houses.ts'
import { HOUSE_IDS, type HouseId } from '../types.ts'

export function HouseScoreChart({
  percentages,
  primary,
}: {
  percentages: Record<HouseId, number>
  primary: readonly HouseId[]
}) {
  return (
    <div className="bars">
      {HOUSE_IDS.map((house) => (
        <div key={house} className={primary.includes(house) ? 'is-lead' : undefined}>
          <div className="bar-label">
            <span className="bar-name">
              <img src={CRESTS[house]} alt="" />
              {HOUSES[house].name}
            </span>
            <span>{percentages[house]}%</span>
          </div>
          <div className="bar-track" aria-hidden="true">
            <span style={{ width: `${percentages[house]}%` }} />
          </div>
        </div>
      ))}
    </div>
  )
}
