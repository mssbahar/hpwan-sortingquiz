export const en = {
  title: 'The Sorting Ceremony',
  headline: 'Four Houses. One True You.',
  description:
    'Discover the house that reflects who you truly are through 15 everyday situations. No magic, no trivia, no Harry Potter knowledge required.',
  begin: 'Begin the Sorting',
  continue: 'Continue',
  viewResult: 'Your Result',
  ready: "I'm Ready",
  instructions:
    'There are no right or wrong answers. Choose the response that reflects what you would normally do, not what you think sounds best. If several answers fit you, select the one that feels most natural.',
  facts: {
    questions: '15 questions',
    minutes: 'About 4–5 minutes',
    houses: 'Four possible houses',
    registration: 'No registration',
  },
  quiz: {
    question: 'Question',
    of: 'of',
    completed: 'Completed',
    previous: 'Previous',
    next: 'Next',
    select: 'Select one answer',
    reveal: 'Reveal My House',
    label: (index: number) => `Question ${String(index).padStart(2, '0')} of 15`,
  },
  ceremony: {
    skip: 'Skip Animation',
    messages: ['Considering your choices...', 'Discovering your character...', 'Your house awaits...'],
  },
  result: {
    yourResult: 'Your Result',
    strengths: 'Four strengths',
    blindSpots: 'Worth noticing',
    secondary: 'Secondary house',
    secondaryMany: 'Secondary houses',
    close: 'Your answers suggest a close match. The next house is only a few points behind.',
    jointLabel: 'A shared match',
    allTied: 'Your answers suggest all four houses sit together. No single house pulled ahead.',
    share: 'Share My Result',
    save: 'Save Result Card',
    challenge: 'Challenge Friends',
    retake: 'Retake Quiz',
    visual: {
      dna: 'Your Personality DNA',
      powers: 'Your Personality Superpowers',
      sides: 'The Two Sides of You',
      light: 'Your Light Side',
      shadow: 'Your Shadow Side',
      sound: 'Does This Sound Like You?',
      letter: 'A Letter from the Sorting Hat',
      open: 'Open Your Letter',
      situations: {
        decision: 'Making decisions',
        group: 'Working in a group',
        unexpected: 'When plans change',
        support: 'Supporting others',
        goals: 'Pursuing a goal',
      },
    },
    confirmTitle: 'Begin again?',
    confirmBody: 'This clears the current attempt, including every answer on this device.',
    cancel: 'Cancel',
    confirm: 'Yes, retake',
    copied: 'Copied',
    shared: 'Shared',
    saved: 'Result card saved',
    challengeText: 'Find the house that reflects you. The Sorting Ceremony:',
    shareText: (house: string, archetype: string) =>
      `My answers suggest ${house} — ${archetype}. The Sorting Ceremony:`,
  },
  sound: { on: 'Sound on', off: 'Sound off' },
  language: { en: 'EN', ms: 'BM' },
  disclaimer: 'Made by Safwan',
  houses: {
    G: {
      archetype: 'The Bold Initiator',
      description:
        'Your answers suggest you tend to move when something matters. You may naturally trust your own convictions, speak up when a group is stuck, and stay with a challenge before the path is fully clear.',
      card: 'You may naturally start, speak plainly, and stay with a challenge before the way ahead is clear.',
      strengths: [
        'Takes the first step when others are still deciding',
        'Stays with a difficult choice',
        'Speaks from personal conviction',
        'Acts even when the outcome is uncertain',
      ],
      blindSpots: [
        'May start before the people around you are ready',
        'A strong conviction can leave less room for a late idea',
        'Momentum sometimes runs ahead of the plan',
      ],
    },
    R: {
      archetype: 'The Independent Thinker',
      description:
        'Your answers suggest you want to understand a situation before you commit. You may naturally notice what others miss, form your own view, and feel most settled once you know how something works.',
      card: 'You may naturally observe first, form your own view, and look for how something really works.',
      strengths: [
        'Notices details other people skip',
        'Forms an independent judgement',
        'Wants to understand the reason behind a choice',
        'Brings an original angle to a familiar problem',
      ],
      blindSpots: [
        'May keep examining a choice after it is time to move',
        'Can seem distant while you are still thinking',
        'A new question can pull you away from a promise already made',
      ],
    },
    H: {
      archetype: 'The Steady Supporter',
      description:
        'Your answers suggest you show up for people and for promises. You may naturally listen, look for what feels fair, and keep going because you said you would, not because someone is watching.',
      card: 'You may naturally listen, look for what is fair, and keep a promise once you have made it.',
      strengths: [
        'Can be relied on when other people depend on you',
        'Looks for an outcome that includes everyone involved',
        'Patient with slow, steady progress',
        'Makes space for other people’s concerns',
      ],
      blindSpots: [
        'May put other people’s needs ahead of your own for too long',
        'Keeping the peace can delay a necessary decision',
        'Loyalty sometimes makes a change of course feel harder',
      ],
    },
    S: {
      archetype: 'The Strategic Achiever',
      description:
        'Your answers suggest you think a few steps ahead. You may naturally look for the most useful path, work with what you already have, and keep a longer goal in view while you decide.',
      card: 'You may naturally plan ahead, use what you have, and choose the path that serves a longer goal.',
      strengths: [
        'Keeps a clear goal in sight',
        'Finds a practical way through limited options',
        'Thinks about what a choice will mean later',
        'Can steer a conversation toward a useful outcome',
      ],
      blindSpots: [
        'A tight focus on the goal can make other people’s pace easy to miss',
        'A compromise may be treated as a step in the plan rather than a shared decision',
        'A long-term aim can leave little room for an unplanned chance',
      ],
    },
  },
  secondaryNotes: {
    GR: 'A Ravenclaw thread shows up as well: you often want to understand the situation, not only act on it.',
    GH: 'A Hufflepuff thread shows up as well: once you commit, you tend to stay with the people counting on you.',
    GS: 'A Slytherin thread shows up as well: your initiative is often aimed at a goal, not spent at random.',
    RG: 'A Gryffindor thread shows up as well: once you understand enough, you are willing to move.',
    RH: 'A Hufflepuff thread shows up as well: what you learn is often tied to people and to promises.',
    RS: 'A Slytherin thread shows up as well: you may use what you understand to reach something further ahead.',
    HG: 'A Gryffindor thread shows up as well: your loyalty is paired with the nerve to begin.',
    HR: 'A Ravenclaw thread shows up as well: you want to understand what is fair, not only follow a feeling.',
    HS: 'A Slytherin thread shows up as well: the support you offer usually has a direction.',
    SG: 'A Gryffindor thread shows up as well: the plan is followed by action.',
    SR: 'A Ravenclaw thread shows up as well: the strategy often starts with careful observation.',
    SH: 'A Hufflepuff thread shows up as well: the goal still takes the people involved into account.',
  },
  joints: {
    GR: 'Your answers suggest Gryffindor and Ravenclaw sit side by side. You may start with conviction and still want to understand what you are walking into. Neither house pulled ahead.',
    GH: 'Your answers suggest Gryffindor and Hufflepuff sit side by side. You may be willing to begin, and just as willing to stay for the people who are counting on you.',
    GS: 'Your answers suggest Gryffindor and Slytherin sit side by side. You may act with nerve, while still choosing the path that serves a longer aim.',
    RH: 'Your answers suggest Ravenclaw and Hufflepuff sit side by side. You may want to understand a situation and still judge it by how it treats the people involved.',
    RS: 'Your answers suggest Ravenclaw and Slytherin sit side by side. You may study the situation carefully, then aim that understanding at a goal.',
    HS: 'Your answers suggest Hufflepuff and Slytherin sit side by side. You may keep your commitments and still think carefully about where those commitments lead.',
    GRH: 'Your answers suggest Gryffindor, Ravenclaw, and Hufflepuff share the lead. Action, understanding, and loyalty are all present, and none of them clearly outranks the others.',
    GRS: 'Your answers suggest Gryffindor, Ravenclaw, and Slytherin share the lead. You may mix initiative, independent judgement, and a longer plan without one style taking over.',
    GHS: 'Your answers suggest Gryffindor, Hufflepuff, and Slytherin share the lead. Courage, commitment, and strategy are woven together in your answers.',
    RHS: 'Your answers suggest Ravenclaw, Hufflepuff, and Slytherin share the lead. Curiosity, fairness, and foresight arrived with almost equal weight.',
    GRHS: 'Your answers suggest the four houses are level. Initiative, curiosity, loyalty, and strategy all appear in the way you make everyday choices.',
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
