export function sceneForQuestion(index: number): 'entrance' | 'corridor' | 'library' | 'moonlight' | 'greathall' {
  if (index < 3) return 'entrance'
  if (index < 6) return 'corridor'
  if (index < 9) return 'library'
  if (index < 12) return 'moonlight'
  return 'greathall'
}
