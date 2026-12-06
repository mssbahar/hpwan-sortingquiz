export const en = {
  title: 'The Sorting Ceremony',
  headline: 'Four Houses. Your own way of living them.',
  description: 'Discover the House that fits what you value, and the choices that set you apart inside it.',
  begin: 'Begin Your Journey',
  continue: 'Continue',
  viewResult: 'Your Result',
  ready: "I'm Ready",
  instructions:
    'There are no right or wrong answers. Choose what feels most like you, not what sounds best. Think about how you usually act and what matters to you. Some questions may have more than one answer that feels right. Choose the closest one.',
  facts: {
    questions: '25 questions',
    minutes: 'About 5–8 minutes',
    follow: 'Follow-up questions based on your answers',
    discoveries: 'A portrait of how you act',
    registration: 'No registration required',
  },
  quiz: {
    question: 'Question',
    of: 'of',
    completed: 'Completed',
    previous: 'Previous',
    next: 'Next',
    select: 'Select one answer',
    reveal: 'Reveal My House',
    adaptive: 'There is still a little more to discover.',
    label: (index: number) => `Question ${String(index).padStart(2, '0')} of 25`,
  },
  ceremony: {
    skip: 'Skip Animation',
    messages: [
      'Considering your choices...',
      'Looking beyond the surface...',
      'Discovering what matters to you...',
      'Your house awaits...',
    ],
  },
  house: {
    eyebrow: 'Your Hogwarts House',
    joint: 'These Houses finished level. Nothing in the ceremony breaks that tie.',
    close: 'Another House finished close. The lead is the higher raw score, and the bars keep the rest visible.',
    mixed: 'Several Houses stayed close. This is a mixed pattern, not one decisive runner-up.',
    clear: 'One House finished ahead on the raw points.',
  },
  story: {
    eyebrow: 'What your answers show',
    values: 'What matters to you',
    approach: 'How you approach things',
    pressure: 'When things get difficult',
    tension: 'Where your values meet',
    reflection: 'Something to reflect on',
    affinity: 'House affinity',
    affinityNote: 'These percentages are the share of House points in your answers. They are not the probability that you belong to a House.',
    hat: 'A message from the Sorting Hat',
  },
  result: {
    share: 'Share My Result',
    save: 'Save Result Card',
    copy: 'Copy Quiz Link',
    retake: 'Retake Quiz',
    confirmTitle: 'Begin again?',
    confirmBody: 'This clears the current attempt, including every answer on this device.',
    cancel: 'Cancel',
    confirm: 'Yes, retake',
    copied: 'Copied',
    shared: 'Shared',
    saved: 'Result card saved',
    shareText: (house: string, title: string) => `My answers suggest ${house}${title ? ` — ${title}` : ''}. The Sorting Ceremony:`,
  },
  sound: { on: 'Sound on', off: 'Sound off' },
  language: { en: 'EN', ms: 'BM' },
  credit: 'Made by Safwan',
  letter: {
    open: 'Open the letter',
    greeting: 'Dear friend,',
    signed: 'The Sorting Hat',
  },
} as const

type Widen<T> = T extends (...args: infer A) => infer R
  ? (...args: A) => Widen<R>
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : T extends Record<string, unknown>
      ? { [K in keyof T]: Widen<T[K]> }
      : T extends string
        ? string
        : T

export type Dictionary = Widen<typeof en>
