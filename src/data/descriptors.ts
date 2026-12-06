import type { HouseId, Localized } from '../types.ts'

export interface DescriptorNeed {
  anyOf: readonly string[]
  min: 'tentative'
}

export interface Descriptor {
  id: string
  houses: readonly HouseId[] | 'any' | 'joint'
  title: Localized
  headline: Localized
  needs: readonly DescriptorNeed[]
  blockedBy: readonly string[]
}

const direct = ['expression.direct']
const reserved = ['expression.reflective', 'expression.listens']
const independent = ['expression.independent']
const coordinates = ['expression.coordinates']

export const DESCRIPTORS: readonly Descriptor[] = [
  {
    id: 'strategic-leader',
    houses: ['S'],
    title: { en: 'The Strategic Leader', ms: 'Pemimpin yang Strategik' },
    headline: {
      en: 'You keep choosing to organise people around a result you want to reach.',
      ms: 'Anda berkali-kali memilih untuk mengatur orang lain di sekitar hasil yang anda nak capai.',
    },
    needs: [{ anyOf: coordinates, min: 'tentative' }],
    blockedBy: independent,
  },
  {
    id: 'independent-strategist',
    houses: ['S'],
    title: { en: 'The Independent Strategist', ms: 'Ahli Strategi yang Berdikari' },
    headline: {
      en: 'You keep choosing to move a goal forward by taking charge of your own part of the work.',
      ms: 'Anda berkali-kali memilih untuk gerakkan matlamat dengan mengurus bahagian kerja anda sendiri.',
    },
    needs: [
      { anyOf: independent, min: 'tentative' },
      { anyOf: ['expression.adapts', 'expression.prepares'], min: 'tentative' },
    ],
    blockedBy: coordinates,
  },
  {
    id: 'collaborative-strategist',
    houses: ['S'],
    title: { en: 'The Collaborative Strategist', ms: 'Ahli Strategi yang Bekerjasama' },
    headline: {
      en: 'You keep choosing to move a goal forward by deciding with other people or by helping them along.',
      ms: 'Anda berkali-kali memilih untuk gerakkan matlamat dengan berbincang bersama orang lain atau dengan membantu mereka.',
    },
    needs: [{ anyOf: ['expression.shared', 'expression.supports'], min: 'tentative' }],
    blockedBy: [...coordinates, ...independent],
  },
  {
    id: 'resourceful-achiever',
    houses: ['S'],
    title: { en: 'The Resourceful Achiever', ms: 'Pencapai yang Bijak Mencari Jalan' },
    headline: {
      en: 'You keep choosing to change the approach when that brings a goal closer.',
      ms: 'Anda berkali-kali memilih untuk tukar cara apabila itu mendekatkan matlamat.',
    },
    needs: [{ anyOf: ['expression.adapts'], min: 'tentative' }],
    blockedBy: coordinates,
  },
  {
    id: 'quiet-protector',
    houses: ['G'],
    title: { en: 'The Quiet Protector', ms: 'Pelindung yang Tenang' },
    headline: {
      en: 'You keep choosing to stay with what matters, and to think before you speak.',
      ms: 'Anda berkali-kali memilih untuk kekal dengan perkara yang penting, dan untuk fikir dahulu sebelum bercakap.',
    },
    needs: [
      { anyOf: reserved, min: 'tentative' },
      { anyOf: ['expression.supports', 'expression.honours'], min: 'tentative' },
    ],
    blockedBy: [...direct, ...coordinates],
  },
  {
    id: 'bold-pioneer',
    houses: ['G'],
    title: { en: 'The Bold Pioneer', ms: 'Perintis yang Berani' },
    headline: {
      en: 'You keep choosing to say what you think and to try the next step before it feels comfortable.',
      ms: 'Anda berkali-kali memilih untuk cakap apa yang anda fikir dan cuba langkah seterusnya sebelum ia terasa selesa.',
    },
    needs: [
      { anyOf: direct, min: 'tentative' },
      { anyOf: ['expression.tries'], min: 'tentative' },
    ],
    blockedBy: reserved,
  },
  {
    id: 'principled-advocate',
    houses: ['G'],
    title: { en: 'The Principled Advocate', ms: 'Pembela yang Berprinsip' },
    headline: {
      en: 'You keep choosing to say what you believe when something matters.',
      ms: 'Anda berkali-kali memilih untuk cakap apa yang anda percaya apabila sesuatu itu penting.',
    },
    needs: [{ anyOf: direct, min: 'tentative' }],
    blockedBy: reserved,
  },
  {
    id: 'quiet-gryffindor',
    houses: ['G'],
    title: { en: 'The Quiet Gryffindor', ms: 'Gryffindor yang Pendiam' },
    headline: {
      en: 'You keep choosing courage and conviction without needing to speak first.',
      ms: 'Anda berkali-kali memilih keberanian dan pendirian tanpa perlu bercakap dahulu.',
    },
    needs: [{ anyOf: reserved, min: 'tentative' }],
    blockedBy: direct,
  },
  {
    id: 'creative-problem-solver',
    houses: ['R'],
    title: { en: 'The Creative Problem Solver', ms: 'Penyelesai Masalah yang Kreatif' },
    headline: {
      en: 'You keep choosing to try an idea and then adjust it.',
      ms: 'Anda berkali-kali memilih untuk cuba satu idea, kemudian ubah cara.',
    },
    needs: [
      { anyOf: ['expression.options'], min: 'tentative' },
      { anyOf: ['expression.tries'], min: 'tentative' },
    ],
    blockedBy: [],
  },
  {
    id: 'independent-thinker',
    houses: ['R'],
    title: { en: 'The Independent Thinker', ms: 'Pemikir yang Berdikari' },
    headline: {
      en: 'You keep choosing to work through your own part, and to check it before you commit.',
      ms: 'Anda berkali-kali memilih untuk urus bahagian anda sendiri, dan semak dahulu sebelum membuat keputusan.',
    },
    needs: [
      { anyOf: independent, min: 'tentative' },
      { anyOf: ['expression.reflective', 'expression.evidence'], min: 'tentative' },
    ],
    blockedBy: coordinates,
  },
  {
    id: 'outspoken-thinker',
    houses: ['R'],
    title: { en: 'The Outspoken Thinker', ms: 'Pemikir yang Terus Terang' },
    headline: {
      en: 'You keep choosing to say what you have noticed, in plain words.',
      ms: 'Anda berkali-kali memilih untuk cakap dengan jelas apa yang anda perasan.',
    },
    needs: [{ anyOf: direct, min: 'tentative' }],
    blockedBy: reserved,
  },
  {
    id: 'curious-explorer',
    houses: ['R'],
    title: { en: 'The Curious Explorer', ms: 'Peneroka yang Ingin Tahu' },
    headline: {
      en: 'You keep choosing to look at more than one possible way before you settle.',
      ms: 'Anda berkali-kali memilih untuk tengok lebih daripada satu cara sebelum membuat keputusan.',
    },
    needs: [{ anyOf: ['expression.options'], min: 'tentative' }],
    blockedBy: [],
  },
  {
    id: 'fair-mediator',
    houses: ['H'],
    title: { en: 'The Fair Mediator', ms: 'Pengantara yang Adil' },
    headline: {
      en: 'You keep choosing to decide together and to adjust the load so people can share it.',
      ms: 'Anda berkali-kali memilih untuk buat keputusan bersama dan sesuaikan beban supaya orang boleh berkongsi.',
    },
    needs: [
      { anyOf: ['expression.shared', 'expression.discussion'], min: 'tentative' },
      { anyOf: ['expression.negotiates', 'expression.balances'], min: 'tentative' },
    ],
    blockedBy: [],
  },
  {
    id: 'steady-builder',
    houses: ['H'],
    title: { en: 'The Steady Builder', ms: 'Pembina yang Teguh' },
    headline: {
      en: 'You keep choosing to stay with a plan and with the commitments already made.',
      ms: 'Anda berkali-kali memilih untuk kekal dengan rancangan dan dengan janji yang dah dibuat.',
    },
    needs: [
      { anyOf: ['expression.persists', 'expression.prepares'], min: 'tentative' },
      { anyOf: ['expression.honours'], min: 'tentative' },
    ],
    blockedBy: [],
  },
  {
    id: 'dependable-teammate',
    houses: ['H'],
    title: { en: 'The Dependable Teammate', ms: 'Rakan yang Boleh Diharap' },
    headline: {
      en: 'You keep choosing to help where someone is stuck and to keep a promise already made.',
      ms: 'Anda berkali-kali memilih untuk bantu di tempat orang tersekat dan tepati janji yang dah dibuat.',
    },
    needs: [
      { anyOf: ['expression.supports'], min: 'tentative' },
      { anyOf: ['expression.honours'], min: 'tentative' },
    ],
    blockedBy: [],
  },
  {
    id: 'plain-spoken',
    houses: 'any',
    title: { en: 'The Plain-Spoken Voice', ms: 'Suara yang Terus Terang' },
    headline: {
      en: 'You keep choosing to say what you think plainly.',
      ms: 'Anda berkali-kali memilih untuk cakap apa yang anda fikir dengan jelas.',
    },
    needs: [{ anyOf: direct, min: 'tentative' }],
    blockedBy: reserved,
  },
  {
    id: 'independent-contributor',
    houses: 'any',
    title: { en: 'The Independent Contributor', ms: 'Penyumbang yang Berdikari' },
    headline: {
      en: 'You keep choosing to take one part of the work and finish it yourself.',
      ms: 'Anda berkali-kali memilih untuk ambil satu bahagian kerja dan siapkan sendiri.',
    },
    needs: [{ anyOf: independent, min: 'tentative' }],
    blockedBy: coordinates,
  },
  {
    id: 'quiet-presence',
    houses: 'any',
    title: { en: 'The Quiet Presence', ms: 'Kehadiran yang Tenang' },
    headline: {
      en: 'You keep choosing to think, or to listen, before you answer.',
      ms: 'Anda berkali-kali memilih untuk fikir, atau mendengar, sebelum menjawab.',
    },
    needs: [{ anyOf: reserved, min: 'tentative' }],
    blockedBy: direct,
  },
  {
    id: 'joint-coordinator',
    houses: 'joint',
    title: { en: 'The Person Who Organises', ms: 'Orang yang Mengatur' },
    headline: {
      en: 'Two Houses finished level. Where the answers agree is that you step in to organise the work.',
      ms: 'Dua Rumah selesai setara. Yang sama dalam jawapan ialah anda masuk untuk mengatur kerja.',
    },
    needs: [{ anyOf: coordinates, min: 'tentative' }],
    blockedBy: independent,
  },
  {
    id: 'joint-independent',
    houses: 'joint',
    title: { en: 'The Person Who Works Independently', ms: 'Orang yang Bekerja Sendiri' },
    headline: {
      en: 'Two Houses finished level. Where the answers agree is that you take a part of the work and do it yourself.',
      ms: 'Dua Rumah selesai setara. Yang sama dalam jawapan ialah anda ambil satu bahagian kerja dan buat sendiri.',
    },
    needs: [{ anyOf: independent, min: 'tentative' }],
    blockedBy: coordinates,
  },
]

export const MOTIVE_PHRASE: Record<HouseId, Localized> = {
  G: { en: 'courage and conviction', ms: 'keberanian dan pendirian' },
  R: { en: 'understanding and discovery', ms: 'pemahaman dan penerokaan' },
  H: { en: 'fairness and commitment', ms: 'keadilan dan komitmen' },
  S: { en: 'aspiration and resourcefulness', ms: 'cita-cita dan cara mencari jalan' },
}

export const CONTEXT_PHRASE: Record<string, Localized> = {
  group: { en: 'a group task', ms: 'tugas berkumpulan' },
  friends: { en: 'time with friends', ms: 'hal bersama kawan' },
  family: { en: 'a family situation', ms: 'hal keluarga' },
  personal: { en: 'a personal decision', ms: 'keputusan peribadi' },
  learning: { en: 'learning something', ms: 'masa belajar' },
  community: { en: 'a community setting', ms: 'aktiviti komuniti' },
}

export const EXPRESSION_PHRASE: Record<string, Localized> = {
  'expression.coordinates': { en: 'coordinate other people', ms: 'mengatur orang lain' },
  'expression.independent': { en: 'take one part and finish it yourself', ms: 'ambil satu bahagian dan siapkan sendiri' },
  'expression.supports': { en: 'help where someone needs a hand', ms: 'bantu di tempat orang perlukan bantuan' },
  'expression.shared': { en: 'decide together', ms: 'buat keputusan bersama' },
  'expression.direct': { en: 'say what you think directly', ms: 'cakap terus apa yang anda fikir' },
  'expression.reflective': { en: 'think before you answer', ms: 'fikir dahulu sebelum menjawab' },
  'expression.listens': { en: 'hear the other person first', ms: 'dengar orang lain dahulu' },
  'expression.discussion': { en: 'talk the idea through together', ms: 'bincang idea itu bersama' },
  'expression.options': { en: 'look at several possible ways', ms: 'tengok beberapa cara yang mungkin' },
  'expression.prepares': { en: 'plan before starting', ms: 'rancang sebelum mula' },
  'expression.tries': { en: 'try something and adjust as you go', ms: 'cuba dahulu dan ubah cara sepanjang jalan' },
  'expression.evidence': { en: 'check the information before acting', ms: 'semak maklumat sebelum bertindak' },
  'expression.persists': { en: 'stay with the same approach', ms: 'teruskan cara yang sama' },
  'expression.adapts': { en: 'change the approach', ms: 'tukar cara' },
  'expression.seeksHelp': { en: 'ask for advice or practical help', ms: 'minta nasihat atau bantuan praktikal' },
  'expression.reassesses': { en: 'ask whether the goal still fits', ms: 'semak sama ada matlamat itu masih sesuai' },
  'expression.protects': { en: 'protect time you already need', ms: 'jaga masa yang anda dah perlukan' },
  'expression.honours': { en: 'keep a commitment you already made', ms: 'tepati janji yang dah dibuat' },
  'expression.negotiates': { en: 'agree a different time or a smaller share', ms: 'bincang masa lain atau bahagian yang lebih kecil' },
  'expression.balances': { en: 'adjust two plans so both can fit', ms: 'sesuaikan dua rancangan supaya kedua-duanya muat' },
}

export function contextPhrase(context: string): Localized {
  return CONTEXT_PHRASE[context] ?? { en: context, ms: context }
}
