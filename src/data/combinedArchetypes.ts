import type { HouseId, Localized } from '../types.ts'
import type { TraitTag } from '../types/assessment.ts'

const TYPES = ['ENFJ', 'ENFP', 'ENTJ', 'ENTP', 'ESFJ', 'ESFP', 'ESTJ', 'ESTP', 'INFJ', 'INFP', 'INTJ', 'INTP', 'ISFJ', 'ISFP', 'ISTJ', 'ISTP'] as const

const TITLES: Record<HouseId, readonly [string, string][]> = {
  G: [
    ['The Steady Voice', 'Suara yang Tetap'],
    ['The Bright Instigator', 'Penggerak yang Cerah'],
    ['The Resolute Planner', 'Perancang yang Tegas'],
    ['The Daring Questioner', 'Penyoal yang Berani'],
    ['The Open Guardian', 'Penjaga yang Terbuka'],
    ['The Lively Challenger', 'Pencabar yang Hidup'],
    ['The Firm Organiser', 'Penyusun yang Teguh'],
    ['The Direct Mover', 'Penggerak yang Terus'],
    ['The Quiet Conviction', 'Keyakinan yang Senyap'],
    ['The Private Flame', 'Api yang Peribadi'],
    ['The Lone Standard', 'Standard Sendiri'],
    ['The Independent Challenger', 'Pencabar yang Berdikari'],
    ['The Faithful Defender', 'Pembela yang Setia'],
    ['The Gentle Rebel', 'Pemberontak yang Lembut'],
    ['The Dutiful Courage', 'Keberanian yang Beramanah'],
    ['The Calm Troubleshooter', 'Penyelesai yang Tenang'],
  ],
  R: [
    ['The Curious Connector', 'Penghubung yang Ingin Tahu'],
    ['The Creative Explorer', 'Peneroka yang Kreatif'],
    ['The Strategic Scholar', 'Pemikir Strategik'],
    ['The Idea Spark', 'Percikan Idea'],
    ['The Practical Observer', 'Pemerhati Praktikal'],
    ['The Playful Discoverer', 'Penemu yang Riang'],
    ['The Precise Organiser', 'Penyusun yang Tepat'],
    ['The Hands-on Tester', 'Penguji yang Praktikal'],
    ['The Deep Reader', 'Pembaca yang Dalam'],
    ['The Wandering Mind', 'Minda yang Mengembara'],
    ['The Pattern Architect', 'Arkitek Corak'],
    ['The Independent Thinker', 'Pemikir Berdikari'],
    ['The Careful Student', 'Pelajar yang Teliti'],
    ['The Quiet Original', 'Keaslian yang Senyap'],
    ['The Methodical Judge', 'Penilai yang Teratur'],
    ['The Practical Analyst', 'Penganalisis Praktikal'],
  ],
  H: [
    ['The Warm Anchor', 'Sauh yang Hangat'],
    ['The Loyal Spark', 'Percikan yang Setia'],
    ['The Fair Organiser', 'Penyusun yang Adil'],
    ['The Open-hearted Fixer', 'Pembantu yang Terbuka'],
    ['The Dependable Host', 'Tuan Rumah yang Boleh Diharap'],
    ['The Joyful Companion', 'Teman yang Riang'],
    ['The Steady Steward', 'Penjaga yang Tetap'],
    ['The Active Helper', 'Penolong yang Aktif'],
    ['The Patient Guide', 'Pemandu yang Sabar'],
    ['The Gentle Keeper', 'Penjaga yang Lembut'],
    ['The Quiet Duty', 'Tanggungjawab yang Senyap'],
    ['The Fair Analyst', 'Penganalisis yang Adil'],
    ['The Trusted Constant', 'Yang Tetap Dipercayai'],
    ['The Soft Commitment', 'Komitmen yang Lembut'],
    ['The Reliable Keeper', 'Penjaga yang Boleh Diharap'],
    ['The Practical Caretaker', 'Penjaga Praktikal'],
  ],
  S: [
    ['The Purposeful Ally', 'Sekutu yang Berarah'],
    ['The Ambitious Dreamer', 'Pemimpi yang Berazam'],
    ['The Long Game', 'Permainan Jangka Panjang'],
    ['The Resourceful Strategist', 'Ahli Strategi yang Pandai Menyiasat'],
    ['The Protective Planner', 'Perancang yang Melindungi'],
    ['The Bold Opportunist', 'Pencari Peluang yang Berani'],
    ['The Outcome Builder', 'Pembina Hasil'],
    ['The Adaptive Mover', 'Penggerak yang Mudah Suai'],
    ['The Quiet Protector', 'Pelindung yang Senyap'],
    ['The Devoted Strategist', 'Ahli Strategi yang Setia'],
    ['The Calculated Visionary', 'Visioner yang Teliti'],
    ['The Careful Architect', 'Arkitek yang Berhati-hati'],
    ['The Loyal Strategist', 'Ahli Strategi yang Setia'],
    ['The Subtle Guardian', 'Penjaga yang Halus'],
    ['The Prepared Achiever', 'Pencapai yang Bersedia'],
    ['The Resourceful Maker', 'Pembuat yang Pandai Menyiasat'],
  ],
}

export const BASE_ARCHETYPES: Record<string, Localized> = {}
for (const house of ['G', 'R', 'H', 'S'] as const) {
  TYPES.forEach((type, index) => {
    const [en, ms] = TITLES[house][index]
    BASE_ARCHETYPES[`${house}-${type}`] = { en, ms }
  })
}

export const TAG_ARCHETYPE: Record<TraitTag, Localized> = {
  initiative: { en: 'The One Who Steps Forward', ms: 'Yang Melangkah Dahulu' },
  'personal-conviction': { en: 'The Private Standard', ms: 'Standard Peribadi' },
  'moral-courage': { en: 'The Line Holder', ms: 'Pemegang Garis' },
  'willingness-to-face-challenges': { en: 'The Challenge Walker', ms: 'Yang Mengharungi Cabaran' },
  curiosity: { en: 'The Curious Visionary', ms: 'Visioner yang Ingin Tahu' },
  'independent-thinking': { en: 'The Independent Explorer', ms: 'Peneroka Berdikari' },
  originality: { en: 'The Creative Connector', ms: 'Penghubung Kreatif' },
  'critical-judgement': { en: 'The Careful Judge', ms: 'Penilai yang Teliti' },
  commitment: { en: 'The Quiet Protector', ms: 'Pelindung yang Senyap' },
  fairness: { en: 'The Fair Measure', ms: 'Ukuran yang Adil' },
  patience: { en: 'The Patient Builder', ms: 'Pembina yang Sabar' },
  dependability: { en: 'The Steady Hand', ms: 'Tangan yang Tetap' },
  resourcefulness: { en: 'The Resourceful Architect', ms: 'Arkitek yang Pandai Menyiasat' },
  foresight: { en: 'The Long View', ms: 'Pandangan Jauh' },
  determination: { en: 'The One Who Stays the Course', ms: 'Yang Kekal di Laluan' },
  adaptability: { en: 'The Path Finder', ms: 'Pencari Laluan' },
}

export const JOINT_TITLES: Record<string, Localized> = {
  GR: { en: 'The Bold Mind', ms: 'Minda yang Berani' },
  GH: { en: 'The Faithful Nerve', ms: 'Keberanian yang Setia' },
  GS: { en: 'The Purposeful Stand', ms: 'Pendirian yang Berarah' },
  RH: { en: 'The Thoughtful Keeper', ms: 'Penjaga yang Bertimbang' },
  RS: { en: 'The Searching Strategist', ms: 'Ahli Strategi yang Mencari' },
  HS: { en: 'The Loyal Planner', ms: 'Perancang yang Setia' },
  GRH: { en: 'A Wide Balance', ms: 'Imbangan yang Luas' },
  GRS: { en: 'A Searching Stand', ms: 'Pendirian yang Mencari' },
  GHS: { en: 'A Steady Ambition', ms: 'Azam yang Tetap' },
  RHS: { en: 'A Careful Loyalty', ms: 'Kesetiaan yang Teliti' },
  GRHS: { en: 'An Even Balance', ms: 'Imbangan yang Rata' },
}

export function baseTitle(house: HouseId, code: string): Localized {
  return BASE_ARCHETYPES[`${house}-${code}`] ?? { en: `${house} · ${code}`, ms: `${house} · ${code}` }
}
