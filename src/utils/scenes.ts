export type JourneyScene = 'entrance' | 'corridor' | 'library' | 'courtyard' | 'observatory' | 'moonlight' | 'greathall'

export function sceneForQuestion(index: number): JourneyScene {
  if (index < 4) return 'entrance'
  if (index < 8) return 'corridor'
  if (index < 12) return 'library'
  if (index < 16) return 'courtyard'
  if (index < 20) return 'observatory'
  return 'greathall'
}
