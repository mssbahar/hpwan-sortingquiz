import { HOUSES, houseList } from '../data/houses.ts'
import { baseTitle, JOINT_TITLES, TAG_ARCHETYPE } from '../data/combinedArchetypes.ts'
import { GROWTH_STEP, HOUSE_DAY, HOUSE_WHY, LETTER_HOW, TAG_LIMIT, TAG_PHRASE, TAG_SCENE, TAG_STRENGTH } from '../data/personalityInsights.ts'
import { questionById } from '../data/questionBank.ts'
import { jointKey, type AnswerId, type HouseId, type Lang, type Localized } from '../types.ts'
import { TRAIT_TAGS, type MbtiAxis, type TraitTag } from '../types/assessment.ts'
import { refineHouse, scoreComparisons } from './comparisonScoring.ts'
import { closeHouses, largestRemainder, scoreHouse, secondaryHouses } from './houseScoring.ts'
import { scoreMbti, type AxisScore, type MbtiProfile } from './mbtiScoring.ts'

export interface Pattern {
  tag: TraitTag
  count: number
  contexts: string[]
  strong: boolean
  evidenceIds: string[]
}

export interface PersonalityProfile {
  scores: ReturnType<typeof scoreHouse>['scores']
  total: number
  answered: number
  percentages: Record<HouseId, number>
  primary: HouseId[]
  secondary: HouseId[]
  close: boolean
  provisional: boolean
  refined: boolean
  refinementNote: 'none' | 'supported' | 'unchanged'
  mbti: MbtiProfile
  patterns: Pattern[]
  archetype: Localized
  why: Localized[]
  combined: Localized
  strengths: Localized[]
  blindSpots: Localized[]
  challenges: Localized
  matters: Localized
  growth: Localized
  portrait: Localized[]
  hat: Localized[]
  contrasts: Localized[]
}

function text(lang: Lang, value: Localized): string {
  return value[lang]
}

function both(en: string, ms: string): Localized {
  return { en, ms }
}

export function collectPatterns(selections: Readonly<Record<string, AnswerId>>): Pattern[] {
  const buckets = new Map<TraitTag, Pattern>()
  for (const [id, answerId] of Object.entries(selections)) {
    if (!answerId) continue
    const question = questionById(id)
    if (question.type === 'mbti') continue
    const answer = question.answers.find((item) => item.id === answerId)
    if (!answer) continue
    for (const tag of answer.traitTags) {
      const current = buckets.get(tag) ?? { tag, count: 0, contexts: [], strong: false, evidenceIds: [] }
      current.count += 1
      if (!current.contexts.includes(question.context)) current.contexts.push(question.context)
      current.evidenceIds.push(answer.evidenceId)
      buckets.set(tag, current)
    }
  }
  return [...buckets.values()]
    .map((pattern) => ({ ...pattern, strong: pattern.count >= 2 && pattern.contexts.length >= 2 }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
}

function topStrong(patterns: Pattern[]): Pattern[] {
  return patterns.filter((pattern) => pattern.strong)
}

export function buildProfile(selections: Readonly<Record<string, AnswerId>>, seed: number): PersonalityProfile {
  const house = scoreHouse(selections)
  const comparisons = scoreComparisons(selections)
  const refined = refineHouse(house, comparisons)
  const percentages = largestRemainder(house.scores, house.total, seed)
  const patterns = collectPatterns(selections)
  const strong = topStrong(patterns)
  const mbti = scoreMbti(selections, seed)
  const lead = refined.primary[0]
  const archetype = chooseArchetype(refined.primary, mbti.code, strong[0]?.tag)
  const why = whyLines(refined.primary, strong, patterns)
  const contrasts = contrastLines(refined.primary, mbti, strong)
  const focus = (strong.length > 0 ? strong : patterns).slice(0, 4)
  const strengths = focus.map((pattern) => both(
    `${TAG_STRENGTH[pattern.tag].en} ${TAG_SCENE[pattern.tag].en}`,
    `${TAG_STRENGTH[pattern.tag].ms} ${TAG_SCENE[pattern.tag].ms}`,
  ))
  const blindSpots = strong.slice(0, 3).map((pattern) => TAG_LIMIT[pattern.tag])
  const matters = mattersLine(strong, refined.primary, mbti.code)
  const growth = growthLine(strong[0], lead)
  const challenges = challengeLine(lead, mbti.axes.JP, strong[0])
  const combined = combinedLine(refined.primary, mbti, strong, contrasts[0])
  const portrait = portraitLines(refined.primary, mbti, strong, archetype)
  const hat = hatLetter(refined.primary, mbti, archetype, why[0], strong, strengths, blindSpots)

  return {
    scores: house.scores,
    total: house.total,
    answered: house.answered,
    percentages,
    primary: refined.primary,
    secondary: refined.secondary.length > 0 ? refined.secondary : secondaryHouses(house.scores, refined.primary),
    close: refined.primary.length === 1 && closeHouses(house).length > 1,
    provisional: house.answered < 15,
    refined: refined.refined,
    refinementNote: refined.note,
    mbti,
    patterns,
    archetype,
    why,
    combined,
    strengths,
    blindSpots,
    challenges,
    matters,
    growth,
    portrait,
    hat,
    contrasts,
  }
}

export function chooseArchetype(primary: readonly HouseId[], code: string, topTag?: TraitTag): Localized {
  if (primary.length !== 1) return JOINT_TITLES[jointKey(primary)] ?? both('A shared match', 'Padanan bersama')
  if (code.includes('X')) return both(`${HOUSES[primary[0]].name} · ${code}`, `${HOUSES[primary[0]].name} · ${code}`)
  if (topTag) {
    const tagged = TAG_ARCHETYPE[topTag]
    const base = baseTitle(primary[0], code)
    if (tagged.en !== base.en) return tagged
  }
  return baseTitle(primary[0], code)
}

function whyLines(primary: readonly HouseId[], strong: Pattern[], patterns: Pattern[]): Localized[] {
  if (primary.length > 1) {
    return [
      both(
        `Your general house scores were level across ${houseList(primary)}. No single motivation pulled ahead.`,
        `Markah rumah umum anda setara bagi ${houseList(primary)}. Tiada satu motivasi yang mendahului.`,
      ),
    ]
  }
  const lines: Localized[] = [HOUSE_WHY[primary[0]]]
  const source = strong.length > 0 ? strong.slice(0, 2) : patterns.slice(0, 1)
  for (const pattern of source) {
    if (pattern.strong) {
      lines.push(both(
        `Across more than one situation, your answers kept returning to ${TAG_PHRASE[pattern.tag].en}.`,
        `Dalam lebih daripada satu situasi, jawapan anda kembali kepada ${TAG_PHRASE[pattern.tag].ms}.`,
      ))
    } else {
      lines.push(both(
        `One answer pointed toward ${TAG_PHRASE[pattern.tag].en}. That is a limited observation, not a repeated pattern.`,
        `Satu jawapan menunjuk kepada ${TAG_PHRASE[pattern.tag].ms}. Itu pemerhatian terhad, bukan corak yang berulang.`,
      ))
    }
  }
  return lines.slice(0, 3)
}

function contrastLines(primary: readonly HouseId[], mbti: MbtiProfile, strong: Pattern[]): Localized[] {
  const lines: Localized[] = []
  const house = primary.length === 1 ? primary[0] : null
  const letters = new Set(mbti.code.split(''))
  if (house === 'G' && letters.has('I')) {
    lines.push(both(
      'Although you prefer to think privately, your choices suggest you are willing to speak or act when something important is at stake. That may sit beside Gryffindor and an Introversion preference.',
      'Walaupun anda lebih suka berfikir secara sendiri, pilihan anda mencadangkan anda sanggup bercakap atau bertindak apabila sesuatu yang penting dipertaruhkan. Ini boleh duduk bersama Gryffindor dan kecenderungan Introversion.',
    ))
  }
  if (house === 'R' && letters.has('E')) {
    lines.push(both(
      'Your answers suggest you enjoy making sense of ideas, and you often do that with other people. Curiosity can explain a Ravenclaw match without requiring a quiet style.',
      'Jawapan anda mencadangkan anda suka memahami idea, dan anda sering buat begitu dengan orang lain. Rasa ingin tahu boleh menjelaskan padanan Ravenclaw tanpa gaya yang senyap.',
    ))
  }
  if (house === 'H' && letters.has('T')) {
    lines.push(both(
      'You can value promises and fairness while still comparing choices by a clear standard. Care and consistent reasoning are both present in these answers.',
      'Anda boleh menghargai janji dan keadilan sambil tetap membandingkan pilihan dengan standard yang jelas. Kepedulian dan penaakulan yang konsisten kedua-duanya ada dalam jawapan ini.',
    ))
  }
  if (house === 'S' && letters.has('F')) {
    lines.push(both(
      'You can aim at a meaningful result and still weigh how that result lands on particular people. Ambition here does not cancel care.',
      'Anda boleh tuju hasil yang bermakna dan tetap menimbang bagaimana hasil itu jatuh pada orang tertentu. Azam di sini tidak membatalkan kepedulian.',
    ))
  }
  if (strong.some((pattern) => pattern.tag === 'commitment') && letters.has('P')) {
    lines.push(both(
      'You may prefer flexibility, and your answers also return to promises. Being open to change does not mean the commitment disappears.',
      'Anda mungkin lebih suka kelonggaran, dan jawapan anda juga kembali kepada janji. Terbuka kepada perubahan tidak bermaksud komitmen itu hilang.',
    ))
  }
  if (strong.some((pattern) => pattern.tag === 'originality') && letters.has('J')) {
    lines.push(both(
      'You may like a settled plan, and your answers also look for a fresh angle. Structure and originality can live in the same choices.',
      'Anda mungkin suka rancangan yang tetap, dan jawapan anda juga mencari sudut baharu. Struktur dan keaslian boleh hidup dalam pilihan yang sama.',
    ))
  }
  return lines.slice(0, 2)
}

function combinedLine(primary: readonly HouseId[], mbti: MbtiProfile, strong: Pattern[], contrast?: Localized): Localized {
  const houseLine = primary.length === 1 ? HOUSE_WHY[primary[0]] : both(
    `The houses ${houseList(primary)} stayed together in your answers.`,
    `Rumah ${houseList(primary)} kekal bersama dalam jawapan anda.`,
  )
  const how = (['EI', 'SN', 'TF', 'JP'] as MbtiAxis[])
    .map((axis) => LETTER_HOW[mbti.axes[axis].letter])
    .filter((line) => !line.en.startsWith('One preference'))
  const pattern = strong[0]
    ? both(
        `The strongest repeated theme was ${TAG_PHRASE[strong[0].tag].en}.`,
        `Tema berulang yang paling kuat ialah ${TAG_PHRASE[strong[0].tag].ms}.`,
      )
    : both(
        'No single motivation was repeated across different situations strongly enough to name a personal theme.',
        'Tiada satu motivasi diulang merentas situasi yang berbeza dengan cukup kuat untuk dinamakan sebagai tema peribadi.',
      )
  const extra = contrast ? ` ${contrast.en}` : ''
  const extraMs = contrast ? ` ${contrast.ms}` : ''
  const howEn = how.map((line) => line.en).join(' ')
  const howMs = how.map((line) => line.ms).join(' ')
  return both(`${houseLine.en} ${howEn} ${pattern.en}${extra}`, `${houseLine.ms} ${howMs} ${pattern.ms}${extraMs}`)
}

function mattersLine(strong: Pattern[], primary: readonly HouseId[], code: string): Localized {
  const houseName = primary.length === 1 ? HOUSES[primary[0]].name : houseList(primary)
  const tail = both(
    `For a ${houseName} reading with an ${code} mind, that theme is not a mood. It is the reason one option feels like you and another only looks impressive.`,
    `Bagi bacaan ${houseName} dengan minda ${code}, tema itu bukan mood. Ia sebab satu pilihan terasa seperti anda, dan satu lagi hanya kelihatan hebat.`,
  )
  if (strong.length >= 2) {
    return both(
      `What shows up most often is ${TAG_PHRASE[strong[0].tag].en}, alongside ${TAG_PHRASE[strong[1].tag].en}. ${tail.en}`,
      `Yang paling kerap muncul ialah ${TAG_PHRASE[strong[0].tag].ms}, bersama ${TAG_PHRASE[strong[1].tag].ms}. ${tail.ms}`,
    )
  }
  if (strong.length === 1) {
    return both(
      `What shows up most often is ${TAG_PHRASE[strong[0].tag].en}. ${tail.en}`,
      `Yang paling kerap muncul ialah ${TAG_PHRASE[strong[0].tag].ms}. ${tail.ms}`,
    )
  }
  if (primary.length === 1) return both(`${HOUSE_WHY[primary[0]].en} ${tail.en}`, `${HOUSE_WHY[primary[0]].ms} ${tail.ms}`)
  return both(
    `Your answers spread across several motivations, without one theme repeating strongly. ${tail.en}`,
    `Jawapan anda tersebar merentas beberapa motivasi, tanpa satu tema yang berulang dengan kuat. ${tail.ms}`,
  )
}

function growthLine(pattern: Pattern | undefined, house: HouseId | undefined): Localized {
  if (!pattern) {
    return both(
      'One possible next step is to notice which value you protect when two good things conflict, and to name it out loud before you choose.',
      'Satu langkah yang mungkin ialah perasan nilai mana yang anda lindungi apabila dua perkara baik bertembung, dan namakannya sebelum anda memilih.',
    )
  }
  const houseName = house ? HOUSES[house].name : 'your'
  return both(
    `${GROWTH_STEP[pattern.tag].en} That is the growth that belongs to a ${houseName} pattern built around ${TAG_PHRASE[pattern.tag].en}. The strength can stay. It only needs a wider eye.`,
    `${GROWTH_STEP[pattern.tag].ms} Itulah perkembangan yang sesuai dengan corak ${houseName} yang terbina di sekitar ${TAG_PHRASE[pattern.tag].ms}. Kekuatan itu boleh kekal. Ia hanya perlukan mata yang lebih luas.`,
  )
}

function portraitLines(primary: readonly HouseId[], mbti: MbtiProfile, strong: Pattern[], archetype: Localized): Localized[] {
  const houseName = primary.length === 1 ? HOUSES[primary[0]].name : houseList(primary)
  const day = primary.length === 1
    ? HOUSE_DAY[primary[0]]
    : both(
        `Your answers held ${houseName} together. No single house took the whole story, so the truer picture is the mix.`,
        `Jawapan anda memegang ${houseName} bersama. Tiada satu rumah mengambil seluruh cerita, jadi gambaran yang lebih benar ialah campuran itu.`,
      )
  const how = (['EI', 'SN', 'TF', 'JP'] as MbtiAxis[])
    .map((axis) => LETTER_HOW[mbti.axes[axis].letter])
    .filter((item) => item && !item.en.startsWith('One preference'))
  const theme = strong[0]
    ? both(
        `The choice you return to is ${TAG_PHRASE[strong[0].tag].en}${strong[1] ? `, with ${TAG_PHRASE[strong[1].tag].en} beside it` : ''}. ${TAG_SCENE[strong[0].tag].en}`,
        `Pilihan yang anda kembali kepadanya ialah ${TAG_PHRASE[strong[0].tag].ms}${strong[1] ? `, dengan ${TAG_PHRASE[strong[1].tag].ms} di sisinya` : ''}. ${TAG_SCENE[strong[0].tag].ms}`,
      )
    : both(
        'No single motive repeated strongly enough to name a private theme. What remains is the house and the way you think.',
        'Tiada satu motif berulang dengan cukup kuat untuk dinamakan sebagai tema peribadi. Yang tinggal ialah rumah dan cara anda berfikir.',
      )
  return [
    both(
      `${day.en} The name that holds the house and the mind together is ${archetype.en}.`,
      `${day.ms} Nama yang memegang rumah dan minda bersama ialah ${archetype.ms}.`,
    ),
    both(
      `${how.map((item) => item.en).join(' ')} Read as one person, that is a ${houseName} way of living with a ${mbti.code} mind. The letters are not a second character. They are how this house thinks.`,
      `${how.map((item) => item.ms).join(' ')} Dibaca sebagai seorang, itu cara hidup ${houseName} dengan minda ${mbti.code}. Huruf-huruf itu bukan watak kedua. Ia cara rumah ini berfikir.`,
    ),
    theme,
  ]
}

function challengeLine(house: HouseId | undefined, judging: AxisScore, pattern?: Pattern): Localized {
  const lean = pattern ? TAG_PHRASE[pattern.tag] : house ? { en: HOUSES[house].name, ms: HOUSES[house].name } : { en: 'your own priorities', ms: 'keutamaan anda sendiri' }
  const houseNote = house === 'G'
    ? both('Pressure does not talk you out of a conviction. It asks whether you will act on it.', 'Tekanan tidak memujuk anda keluar daripada keyakinan. Ia bertanya sama ada anda akan bertindak atasnya.')
    : house === 'R'
      ? both('Pressure makes you want the facts in order before you spend yourself on the wrong problem.', 'Tekanan membuat anda mahu fakta tersusun sebelum anda habiskan diri pada masalah yang salah.')
      : house === 'H'
        ? both('Pressure reminds you who is counting on the promise, and you measure yourself against that.', 'Tekanan mengingatkan anda siapa yang bergantung pada janji itu, dan anda mengukur diri dengan itu.')
        : house === 'S'
          ? both('Pressure turns you toward the result that is still available, and away from a reaction that leads nowhere.', 'Tekanan memalingkan anda kepada hasil yang masih ada, dan menjauhkan anda daripada reaksi yang tidak membawa ke mana-mana.')
          : both('What you protect becomes clearer when the easy option is gone.', 'Apa yang anda lindungi menjadi lebih jelas apabila pilihan yang mudah sudah tiada.')
  if (judging.letter === 'J') {
    return both(
      `Under pressure, you may try to settle the situation around ${lean.en}. ${houseNote.en}`,
      `Dalam tekanan, anda mungkin cuba tetapkan situasi di sekitar ${lean.ms}. ${houseNote.ms}`,
    )
  }
  if (judging.letter === 'P') {
    return both(
      `Under pressure, you may keep your options open while still protecting ${lean.en}. ${houseNote.en}`,
      `Dalam tekanan, anda mungkin kekalkan pilihan terbuka sambil tetap melindungi ${lean.ms}. ${houseNote.ms}`,
    )
  }
  return both(
    `Under pressure, your answers do not show a settled preference for structure or flexibility. What they do show is attention to ${lean.en}.`,
    `Dalam tekanan, jawapan anda tidak menunjukkan kecenderungan tetap untuk struktur atau kelonggaran. Yang ditunjukkan ialah perhatian kepada ${lean.ms}.`,
  )
}

function hatLetter(
  primary: readonly HouseId[],
  mbti: MbtiProfile,
  archetype: Localized,
  why: Localized | undefined,
  strong: Pattern[],
  strengths: Localized[],
  blindSpots: Localized[],
): Localized[] {
  const houseName = primary.length === 1 ? HOUSES[primary[0]].name : houseList(primary)
  const mind = (['EI', 'SN', 'TF', 'JP'] as MbtiAxis[])
    .map((axis) => LETTER_HOW[mbti.axes[axis].letter])
    .filter((item) => item && !item.en.startsWith('One preference'))
  const theme = strong[0]
    ? both(TAG_PHRASE[strong[0].tag].en, TAG_PHRASE[strong[0].tag].ms)
    : both('more than one good reason', 'lebih daripada satu alasan yang baik')
  const other = strong[1]
    ? both(TAG_PHRASE[strong[1].tag].en, TAG_PHRASE[strong[1].tag].ms)
    : null
  const belong = why ?? both(
    'Your answers kept returning to the same kind of choice.',
    'Jawapan anda terus kembali kepada jenis pilihan yang sama.',
  )
  const gift = strengths[0] ?? both(
    'There is a steadiness in the way you choose.',
    'Ada ketetapan dalam cara anda memilih.',
  )
  const caution = blindSpots[0] ?? both(
    'Every strength has a shadow, and yours is no exception.',
    'Setiap kekuatan ada bayangannya, dan kekuatan anda tidak terkecuali.',
  )
  return [
    both(
      `I have seen the choices you make. Do not ask me to split you into a house and then a personality, as though they were two people wearing one coat. They are both you.`,
      `Saya telah melihat pilihan yang anda buat. Jangan minta saya memisahkan anda kepada sebuah rumah dan kemudian satu personaliti, seolah-olah dua orang memakai satu kot. Kedua-duanya ialah anda.`,
    ),
    both(
      `You sit with ${houseName}. ${belong.en} That is not a costume. It is the direction your answers kept walking.`,
      `Anda duduk bersama ${houseName}. ${belong.ms} Itu bukan pakaian. Ia arah yang jawapan anda terus lalui.`,
    ),
    both(
      `And the mind that walks there is ${mbti.code}. ${mind.map((item) => item.en).join(' ')} The name I would give this whole person is ${archetype.en}.`,
      `Dan minda yang berjalan di situ ialah ${mbti.code}. ${mind.map((item) => item.ms).join(' ')} Nama yang saya berikan kepada keseluruhan diri ini ialah ${archetype.ms}.`,
    ),
    both(
      other
        ? `What you return to is ${theme.en}, and beside it, ${other.en}. ${gift.en}`
        : `What you return to is ${theme.en}. ${gift.en}`,
      other
        ? `Apa yang anda kembali kepadanya ialah ${theme.ms}, dan di sisinya, ${other.ms}. ${gift.ms}`
        : `Apa yang anda kembali kepadanya ialah ${theme.ms}. ${gift.ms}`,
    ),
    both(
      `A hat that only flatters is not worth wearing. ${caution.en} The next time two good things pull against each other, notice which one you protect, and choose with both eyes open.`,
      `Topi yang hanya memuji tidak layak dipakai. ${caution.ms} Apabila dua perkara baik menarik ke arah berbeza, perasan yang mana satu anda lindungi, dan pilih dengan kedua-dua mata terbuka.`,
    ),
    both(
      `So I will say it once. This is you: ${houseName}, with the mind of ${mbti.code}. Keep them together. They were never two stories.`,
      `Jadi saya akan katakan sekali. Inilah anda: ${houseName}, dengan minda ${mbti.code}. Kekalkan keduanya bersama. Mereka tidak pernah dua cerita.`,
    ),
  ]
}

export function usedTags(): TraitTag[] {
  return [...TRAIT_TAGS]
}

export function line(lang: Lang, value: Localized): string {
  return text(lang, value)
}
