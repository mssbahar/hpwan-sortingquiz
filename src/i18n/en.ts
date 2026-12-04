export const en = {
  title: 'The Sorting Ceremony',
  headline: 'Four Houses. Sixteen Personalities. One You.',
  description: 'Discover where you belong, how you think, and what makes you who you are.',
  begin: 'Begin Your Journey',
  continue: 'Continue',
  viewResult: 'Your Result',
  ready: "I'm Ready",
  instructions:
    'There are no right or wrong answers. Choose what feels most like you, not what sounds best. Think about how you usually act and what matters to you. Some questions may have more than one answer that feels right. Choose the closest one.',
  facts: {
    questions: '25 questions',
    minutes: 'About 5–8 minutes',
    follow: 'Personalised follow-up questions',
    discoveries: 'Two personality discoveries',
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
  mirror: {
    skip: 'Skip Animation',
    messages: ['Beyond your choices...', 'Beyond your house...', 'Discover how your mind works.'],
    continue: 'The Story of You',
  },
  house: {
    eyebrow: 'Your Hogwarts House',
    why: 'Why you belong here',
    secondary: 'Secondary house',
    secondaryMany: 'Secondary houses',
    close: 'Your general scores were close. The next house is not far behind.',
    joint: 'These houses finished level. Neither one was placed ahead by a tie-break.',
    refined: 'Your general house scores were close. The additional questions suggested a slight lean, without changing the percentages above.',
    unchanged: 'The additional questions added context. They were not strong enough to change the house ranking.',
    provisional: 'There were not enough answered house questions for a stronger match. This profile is provisional.',
    next: 'But your house is only one part of who you are.',
    discover: 'Discover Your Inner Self',
    allTied: 'Your answers kept all four houses together.',
  },
  mbti: {
    eyebrow: 'Your MBTI-style personality',
    partial: 'Part of this preference stayed undetermined. The letter X means the answers were balanced or too few to lean either way.',
    slight: 'A slight preference means the other letter is also a possible match.',
    alternative: 'Also possible',
    hybridOnly: 'This preference has not been checked with a dedicated question.',
    indicator: 'These percentages show how your answers leaned. They are not the probability that you are a type.',
    bands: {
      undetermined: 'Balanced',
      slight: 'Slight',
      moderate: 'Moderate',
      consistent: 'More consistent in this assessment',
    },
  },
  story: {
    eyebrow: 'The Story of You',
    sides: 'Different sides of you',
    twoSides: 'Two sides of you',
    familiar: 'Things that might sound familiar',
    nature: 'Your Hogwarts nature',
    mind: 'How your mind works',
    examples: 'Example results',
    examplesLede: 'Saved 25-question attempts, including mixed and close results. Language can be switched on the result.',
    combined: 'Your combined personality',
    strengths: 'Your strengths',
    blind: 'Your potential blind spots',
    challenges: 'How you may respond to challenges',
    matters: 'What matters most to you',
    growth: 'Your personal growth insight',
    hat: 'A message from the Sorting Hat',
    emptyStrength: 'The answers did not repeat one strength often enough to name it strongly.',
  },
  result: {
    share: 'Share My Result',
    save: 'Save Result Card',
    challenge: 'Challenge Your Friends',
    copy: 'Copy Quiz Link',
    retake: 'Retake Quiz',
    confirmTitle: 'Begin again?',
    confirmBody: 'This clears the current attempt, including every answer on this device.',
    cancel: 'Cancel',
    confirm: 'Yes, retake',
    copied: 'Copied',
    shared: 'Shared',
    saved: 'Result card saved',
    challengeText: 'Find the house and the mind that reflect you. The Sorting Ceremony:',
    shareText: (house: string, archetype: string) => `My answers suggest ${house} — ${archetype}. The Sorting Ceremony:`,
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
