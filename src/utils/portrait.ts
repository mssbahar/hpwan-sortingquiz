import { DESCRIPTORS, EXPRESSION_PHRASE, MOTIVE_PHRASE, contextPhrase, type Descriptor } from '../data/descriptors.ts'
import { HOUSES, houseList } from '../data/houses.ts'
import { questionById } from '../data/questionBank.ts'
import { HOUSE_IDS, type HouseId, type Localized } from '../types.ts'
import type { HouseScores, StrengthName, V5Option, V5Question } from '../types/assessment.ts'
import {
  buildLedger,
  cleanStrength,
  evidenceKey,
  expressionRecords,
  familyContested,
  motiveRecords,
  traitFamily,
  type Ledger,
  type MotiveRecord,
  type Observation,
  type TraitRecord,
} from './evidence.ts'
import { closeHouses, largestRemainder, primaryHouses, scoreHouse, secondaryHouse } from './houseScoring.ts'
import { hashString } from './random.ts'

export interface ResultSection {
  id: 'values' | 'approach' | 'pressure' | 'tension' | 'reflection'
  body: Localized
  evidenceIds: string[]
}

export interface PersonalityProfile {
  scores: HouseScores
  allocated: number
  percentages: Record<HouseId, number>
  primary: HouseId[]
  close: HouseId[]
  secondary: HouseId | null
  status: 'joint' | 'mixed' | 'close' | 'clear'
  title: Localized | null
  titleId: string | null
  titleEvidence: string[]
  headline: Localized
  statement: Localized
  sections: ResultSection[]
  letter: Localized[]
  letterEvidence: string[][]
}

export function line(lang: 'en' | 'ms', copy: Localized): string {
  return copy[lang]
}

function spoken(text: string): string {
  return text.trim().replace(/[.?!]+$/u, '')
}

function keys(items: readonly Observation[]): string[] {
  return [...new Set(items.map((item) => evidenceKey(item)))]
}

function pick<T extends { questionId: string }>(items: readonly T[], seed: number, salt: string): T {
  const ranked = [...items].sort((left, right) => hashString(`${salt}:${seed}:${left.questionId}`) - hashString(`${salt}:${seed}:${right.questionId}`))
  return ranked[0]
}

function joinContexts(contexts: readonly string[], lang: 'en' | 'ms'): string {
  const phrases = [...new Set(contexts)].map((context) => contextPhrase(context)[lang])
  if (phrases.length <= 1) return phrases[0] ?? ''
  if (lang === 'ms') return `${phrases.slice(0, -1).join(', ')} dan ${phrases[phrases.length - 1]}`
  return `${phrases.slice(0, -1).join(', ')} and ${phrases[phrases.length - 1]}`
}

function traitMeets(ledger: Ledger, traitId: string): boolean {
  const record = ledger.get(traitId)
  return Boolean(record && cleanStrength(record) && !familyContested(traitId, ledger))
}

function blocked(ledger: Ledger, traitId: string): boolean {
  const record = ledger.get(traitId)
  return Boolean(record && (cleanStrength(record) || record.strength === 'contrast'))
}

function matchDescriptor(ledger: Ledger, primary: readonly HouseId[]): Descriptor | null {
  const single = primary.length === 1 ? primary[0] : null
  for (const descriptor of DESCRIPTORS) {
    const houseOk =
      descriptor.houses === 'joint'
        ? primary.length > 1
        : descriptor.houses === 'any'
          ? single !== null
          : single !== null && descriptor.houses.includes(single)
    if (!houseOk) continue
    const needsOk = descriptor.needs.every((need) => need.anyOf.some((traitId) => traitMeets(ledger, traitId)))
    if (!needsOk) continue
    if (descriptor.blockedBy.some((traitId) => blocked(ledger, traitId))) continue
    return descriptor
  }
  return null
}

function descriptorEvidence(ledger: Ledger, descriptor: Descriptor): string[] {
  const ids: string[] = []
  for (const need of descriptor.needs) {
    for (const traitId of need.anyOf) {
      const record = ledger.get(traitId)
      if (record && traitMeets(ledger, traitId)) ids.push(...keys(record.supports))
    }
  }
  return [...new Set(ids)]
}

function plainHeadline(primary: readonly HouseId[], motives: MotiveRecord[]): Localized {
  const lead = motives.find((record) => primary.includes(record.house) && (record.strength === 'pattern' || record.strength === 'tentative'))
  if (primary.length > 1) {
    const names = houseList(primary)
    return {
      en: `${names} finished level. Nothing in these answers breaks that tie.`,
      ms: `${names} selesai setara. Tiada apa dalam jawapan ini yang memecahkan seri itu.`,
    }
  }
  if (lead) {
    const phrase = MOTIVE_PHRASE[lead.house]
    return {
      en: `Your answers keep returning to ${phrase.en}.`,
      ms: `Jawapan anda berkali-kali kembali kepada ${phrase.ms}.`,
    }
  }
  const name = HOUSES[primary[0] ?? 'G'].name
  return {
    en: `The House with the most points is ${name}. The answers do not yet support a separate personality title.`,
    ms: `Rumah dengan mata paling banyak ialah ${name}. Jawapan belum cukup untuk tajuk personaliti yang berasingan.`,
  }
}

function statementFor(primary: readonly HouseId[], motives: MotiveRecord[], descriptor: Descriptor | null, expression: TraitRecord | null, ledger: Ledger): Localized {
  if (primary.length > 1) {
    const names = houseList(primary)
    return {
      en: `${names} finished with the same House points. Both pulls stay visible.`,
      ms: `${names} selesai dengan mata Rumah yang sama. Kedua-dua tarikan itu kekal kelihatan.`,
    }
  }
  const house = primary[0]
  const motive = motives.find((record) => record.house === house && record.strength !== 'observation' && record.strength !== 'omit')
  const motiveText = motive ? MOTIVE_PHRASE[house] : null
  const expressionText = expression && traitMeets(ledger, expression.traitId) ? EXPRESSION_PHRASE[expression.traitId] : null
  if (motiveText && expressionText) {
    return {
      en: `You kept choosing ${motiveText.en}. When the question was how to act, you kept choosing to ${expressionText.en}.`,
      ms: `Anda berkali-kali memilih ${motiveText.ms}. Bila soalan tentang cara bertindak, anda berkali-kali memilih untuk ${expressionText.ms}.`,
    }
  }
  if (motiveText) {
    return {
      en: `You kept choosing ${motiveText.en}. That is the value behind ${HOUSES[house].name}, not a full description of how you behave.`,
      ms: `Anda berkali-kali memilih ${motiveText.ms}. Itulah nilai di sebalik ${HOUSES[house].name}, bukan gambaran penuh tentang cara anda bertindak.`,
    }
  }
  if (descriptor) {
    return {
      en: `${HOUSES[house].name} is the House lead. ${descriptor.headline.en}`,
      ms: `${HOUSES[house].name} ialah Rumah di hadapan. ${descriptor.headline.ms}`,
    }
  }
  return {
    en: `${HOUSES[house].name} has the most House points. A personality title would need the same preference in more than one situation.`,
    ms: `${HOUSES[house].name} ada mata Rumah paling banyak. Tajuk personaliti perlukan kecenderungan yang sama dalam lebih daripada satu situasi.`,
  }
}

function valuesSection(motives: MotiveRecord[]): ResultSection | null {
  const strong = motives
    .filter((record) => record.strength === 'tentative' || record.strength === 'pattern')
    .sort((left, right) => right.supports.length - left.supports.length)
    .slice(0, 3)
  if (strong.length === 0) {
    const observed = motives.filter((record) => record.supports.length > 0).sort((left, right) => right.supports.length - left.supports.length).slice(0, 2)
    if (observed.length === 0) return null
    const facts = observed.map((record) => record.supports[0]).filter((item): item is Observation => Boolean(item))
    return {
      id: 'values',
      evidenceIds: keys(facts),
      body: {
        en: facts.map((fact) => `In one answer you chose: “${spoken(fact.fact.en)}”.`).join(' '),
        ms: facts.map((fact) => `Dalam satu jawapan anda pilih: “${spoken(fact.fact.ms)}”.`).join(' '),
      },
    }
  }
  const sentences = strong.map((record) => {
    const phrase = MOTIVE_PHRASE[record.house]
    const where = joinContexts(record.supports.map((item) => item.context), 'en')
    const whereMs = joinContexts(record.supports.map((item) => item.context), 'ms')
    if (record.strength === 'pattern') {
      return {
        en: `You repeatedly chose ${phrase.en}, including ${where}.`,
        ms: `Anda berulang kali memilih ${phrase.ms}, termasuk ${whereMs}.`,
      }
    }
    return {
      en: `Your answers suggest you often prefer ${phrase.en}, including ${where}.`,
      ms: `Jawapan anda mencadangkan anda sering lebih suka ${phrase.ms}, termasuk ${whereMs}.`,
    }
  })
  return {
    id: 'values',
    evidenceIds: keys(strong.flatMap((record) => record.supports)),
    body: {
      en: sentences.map((item) => item.en).join(' '),
      ms: sentences.map((item) => item.ms).join(' '),
    },
  }
}

function contestedFamilies(records: TraitRecord[]): Map<string, TraitRecord[]> {
  const groups = new Map<string, TraitRecord[]>()
  for (const record of records) {
    if (!cleanStrength(record)) continue
    const family = traitFamily(record.traitId)
    if (!family) continue
    const bucket = groups.get(family) ?? []
    bucket.push(record)
    groups.set(family, bucket)
  }
  const tensions = new Map<string, TraitRecord[]>()
  for (const [family, bucket] of groups) {
    if (bucket.length >= 2) tensions.set(family, bucket)
  }
  return tensions
}

function approachSection(ledger: Ledger): ResultSection | null {
  const records = expressionRecords(ledger)
  if (records.length === 0) return null
  const tensions = contestedFamilies(records)
  const sentences: Localized[] = []
  const used: Observation[] = []
  for (const bucket of tensions.values()) {
    const [left, right] = bucket
    const leftFact = left.supports[0]
    const rightFact = right.supports[0]
    if (!leftFact || !rightFact) continue
    used.push(...left.supports, ...right.supports)
    sentences.push({
      en: `In ${contextPhrase(leftFact.context).en}, you chose: “${spoken(leftFact.fact.en)}”. In ${contextPhrase(rightFact.context).en}, you chose: “${spoken(rightFact.fact.en)}”. Those answers belong to their situations. They do not collapse into one role.`,
      ms: `Dalam ${contextPhrase(leftFact.context).ms}, anda pilih: “${spoken(leftFact.fact.ms)}”. Dalam ${contextPhrase(rightFact.context).ms}, anda pilih: “${spoken(rightFact.fact.ms)}”. Jawapan itu kekal pada situasinya. Ia tidak digabungkan menjadi satu peranan.`,
    })
  }
  const clean = records
    .filter((record) => !familyContested(record.traitId, ledger))
    .sort((left, right) => strengthRank(right.strength) - strengthRank(left.strength) || right.supports.length - left.supports.length)
    .slice(0, 3)
  for (const record of clean) {
    const phrase = EXPRESSION_PHRASE[record.traitId]
    const fact = record.supports[0]
    if (!phrase || !fact) continue
    used.push(...record.supports)
    if (record.strength === 'pattern') {
      sentences.push({
        en: `You repeatedly chose to ${phrase.en}, including ${joinContexts(record.supports.map((item) => item.context), 'en')}.`,
        ms: `Anda berulang kali memilih untuk ${phrase.ms}, termasuk ${joinContexts(record.supports.map((item) => item.context), 'ms')}.`,
      })
    } else if (record.strength === 'tentative') {
      sentences.push({
        en: `Your answers suggest you often prefer to ${phrase.en}, including ${joinContexts(record.supports.map((item) => item.context), 'en')}.`,
        ms: `Jawapan anda mencadangkan anda sering lebih suka ${phrase.ms}, termasuk ${joinContexts(record.supports.map((item) => item.context), 'ms')}.`,
      })
    } else {
      sentences.push({
        en: `In ${contextPhrase(fact.context).en}, you chose: “${spoken(fact.fact.en)}”.`,
        ms: `Dalam ${contextPhrase(fact.context).ms}, anda pilih: “${spoken(fact.fact.ms)}”.`,
      })
    }
  }
  if (sentences.length === 0) return null
  return {
    id: 'approach',
    evidenceIds: keys(used),
    body: { en: sentences.map((item) => item.en).join(' '), ms: sentences.map((item) => item.ms).join(' ') },
  }
}

function strengthRank(strength: StrengthName): number {
  if (strength === 'pattern') return 4
  if (strength === 'tentative') return 3
  if (strength === 'contrast') return 2
  if (strength === 'observation') return 1
  return 0
}

function pressureSection(selections: Readonly<Record<string, string>>): ResultSection | null {
  const picked: Array<{ question: V5Question; option: V5Option }> = []
  for (const [questionId, optionId] of Object.entries(selections)) {
    const question = questionById(questionId)
    if (question.dimension !== 'pressure-failure' && question.dimension !== 'response-to-obstacles') continue
    const option = question.options.find((item) => item.id === optionId)
    if (option) picked.push({ question, option })
  }
  if (picked.length === 0) return null
  const observations: Observation[] = picked.map((item) => ({
    questionId: item.question.id,
    optionId: item.option.id,
    context: item.question.context,
    dimension: item.question.dimension,
    fact: item.option.text,
    polarity: 'supports',
  }))
  const shown = observations.slice(0, 3)
  return {
    id: 'pressure',
    evidenceIds: keys(shown),
    body: {
      en: shown.map((item) => `When the situation was ${contextPhrase(item.context).en}, you chose: “${spoken(item.fact.en)}”.`).join(' '),
      ms: shown.map((item) => `Apabila situasinya ialah ${contextPhrase(item.context).ms}, anda pilih: “${spoken(item.fact.ms)}”.`).join(' '),
    },
  }
}

function comparisonSelection(selections: Readonly<Record<string, string>>): { question: V5Question; option: V5Option } | null {
  for (const [questionId, optionId] of Object.entries(selections)) {
    const question = questionById(questionId)
    if (question.kind !== 'comparison' || !question.pair) continue
    const option = question.options.find((item) => item.id === optionId)
    if (option) return { question, option }
  }
  return null
}

function tensionSection(selections: Readonly<Record<string, string>>, secondary: HouseId | null, motives: MotiveRecord[], primary: readonly HouseId[]): ResultSection | null {
  if (secondary && primary.length === 1) {
    const primaryMotive = motives.find((record) => record.house === primary[0])
    const second = motives.find((record) => record.house === secondary)
    const facts = [...(primaryMotive?.supports.slice(0, 1) ?? []), ...(second?.supports.slice(0, 2) ?? [])]
    if (facts.length === 0 || !second) return null
    const where = joinContexts(second.supports.map((item) => item.context), 'en')
    const whereMs = joinContexts(second.supports.map((item) => item.context), 'ms')
    return {
      id: 'tension',
      evidenceIds: keys(second.supports),
      body: {
        en: `${HOUSES[secondary].name} is a secondary influence, not a tie. Your answers also supported ${MOTIVE_PHRASE[secondary].en} in ${where}. That does not move the House lead.`,
        ms: `${HOUSES[secondary].name} ialah pengaruh kedua, bukan seri. Jawapan anda juga menyokong ${MOTIVE_PHRASE[secondary].ms} dalam ${whereMs}. Itu tidak mengalihkan Rumah di hadapan.`,
      },
    }
  }
  const comparison = comparisonSelection(selections)
  if (!comparison?.question.pair) return null
  const [left, right] = comparison.question.pair
  return {
    id: 'tension',
    evidenceIds: [`${comparison.question.id}:${comparison.option.id}`],
    body: {
      en: `One question asked you to weigh ${HOUSES[left].name} against ${HOUSES[right].name}. You chose: “${spoken(comparison.option.text.en)}”. That explains a trade-off. It does not change the House points.`,
      ms: `Satu soalan minta anda timbang ${HOUSES[left].name} dengan ${HOUSES[right].name}. Anda pilih: “${spoken(comparison.option.text.ms)}”. Itu menerangkan satu tolak ansur. Ia tidak mengubah mata Rumah.`,
    },
  }
}

function reflectionSection(ledger: Ledger, motives: MotiveRecord[], selections: Readonly<Record<string, string>>): ResultSection | null {
  const tensions = contestedFamilies(expressionRecords(ledger))
  const firstTension = tensions.values().next().value as TraitRecord[] | undefined
  if (firstTension && firstTension.length >= 2) {
    const [left, right] = firstTension
    const leftPhrase = EXPRESSION_PHRASE[left.traitId]
    const rightPhrase = EXPRESSION_PHRASE[right.traitId]
    const facts = [...left.supports, ...right.supports]
    if (leftPhrase && rightPhrase) {
      return {
        id: 'reflection',
        evidenceIds: keys(facts),
        body: {
          en: `You chose to ${leftPhrase.en} in one kind of situation and to ${rightPhrase.en} in another. The question worth keeping is which situation is which, before treating either choice as the whole of you.`,
          ms: `Anda pilih untuk ${leftPhrase.ms} dalam satu jenis situasi, dan untuk ${rightPhrase.ms} dalam situasi lain. Soalan yang berbaloi disimpan: situasi mana untuk pilihan yang mana, sebelum anggap salah satu sebagai keseluruhan diri anda.`,
        },
      }
    }
  }
  const comparison = comparisonSelection(selections)
  if (comparison) {
    return {
      id: 'reflection',
      evidenceIds: [`${comparison.question.id}:${comparison.option.id}`],
      body: {
        en: `You settled that trade-off by choosing: “${spoken(comparison.option.text.en)}”. It is worth noticing whether you would choose the same way if the people, or the goal, changed.`,
        ms: `Anda selesaikan tolak ansur itu dengan memilih: “${spoken(comparison.option.text.ms)}”. Berbaloi untuk perasan sama ada anda akan pilih cara yang sama jika orangnya, atau matlamatnya, berubah.`,
      },
    }
  }
  const expression = expressionRecords(ledger).find((record) => cleanStrength(record) && !familyContested(record.traitId, ledger))
  if (expression && EXPRESSION_PHRASE[expression.traitId]) {
    const phrase = EXPRESSION_PHRASE[expression.traitId]
    return {
      id: 'reflection',
      evidenceIds: keys(expression.supports),
      body: {
        en: `You kept choosing to ${phrase.en}. A useful question is which of those moments you would still choose if the situation asked something else of you.`,
        ms: `Anda berkali-kali memilih untuk ${phrase.ms}. Soalan yang berguna: yang mana antara saat itu masih anda pilih jika situasi minta sesuatu yang lain.`,
      },
    }
  }
  const motive = motives.find((record) => record.strength === 'pattern' || record.strength === 'tentative')
  if (!motive) return null
  const phrase = MOTIVE_PHRASE[motive.house]
  return {
    id: 'reflection',
    evidenceIds: keys(motive.supports),
    body: {
      en: `You kept choosing ${phrase.en}. The question that stays with those answers is where that still feels like your own choice.`,
      ms: `Anda berkali-kali memilih ${phrase.ms}. Soalan yang kekal dengan jawapan itu: di mana pilihan itu masih terasa seperti pilihan anda sendiri.`,
    },
  }
}

function words(text: string): number {
  return text.split(/\s+/).filter(Boolean).length
}

function composeLetter(input: {
  selections: Readonly<Record<string, string>>
  primary: readonly HouseId[]
  secondary: HouseId | null
  motives: MotiveRecord[]
  ledger: Ledger
  seed: number
}): { paragraphs: Localized[]; evidence: string[][] } {
  const expression = expressionRecords(input.ledger)
    .filter((record) => cleanStrength(record))
    .sort((left, right) => right.supports.length - left.supports.length)[0]
  const motive = input.motives
    .filter((record) => input.primary.includes(record.house) && (record.strength === 'pattern' || record.strength === 'tentative'))
    .sort((left, right) => right.supports.length - left.supports.length)[0]
  const openingSource = expression && !familyContested(expression.traitId, input.ledger) ? expression.supports : motive?.supports ?? []
  const opening = openingSource.length > 0 ? pick(openingSource, input.seed, 'open') : null
  const paragraphs: Localized[] = []
  const evidence: string[][] = []
  if (opening) {
    paragraphs.push({
      en: `I kept one of your choices in front of me: “${spoken(opening.fact.en)}”. You made it in ${contextPhrase(opening.context).en}, and I am starting there because it is a choice you actually made.`,
      ms: `Saya pegang satu pilihan anda: “${spoken(opening.fact.ms)}”. Anda buat pilihan itu dalam ${contextPhrase(opening.context).ms}, dan saya mula di situ kerana itulah pilihan yang anda benar-benar buat.`,
    })
    evidence.push([evidenceKey(opening)])
  }
  if (motive && input.primary.length === 1) {
    const phrase = MOTIVE_PHRASE[motive.house]
    const certainty = motive.strength === 'pattern' ? 'repeatedly' : 'often'
    const certaintyMs = motive.strength === 'pattern' ? 'berulang kali' : 'sering'
    paragraphs.push({
      en: `Across more than one situation, you ${certainty} favoured ${phrase.en}. That recurring pull is what I used for your House. It is not a score for intelligence, manners, confidence, or whether you take charge.`,
      ms: `Dalam lebih daripada satu situasi, anda ${certaintyMs} cenderung kepada ${phrase.ms}. Tarikan yang berulang itulah yang saya guna untuk Rumah anda. Ia bukan markah untuk kepintaran, adab, keyakinan, atau sama ada anda mengambil alih.`,
    })
    evidence.push(keys(motive.supports))
  }
  if (expression && EXPRESSION_PHRASE[expression.traitId] && !familyContested(expression.traitId, input.ledger) && input.primary.length === 1) {
    const phrase = EXPRESSION_PHRASE[expression.traitId]
    paragraphs.push({
      en: `Someone else in ${HOUSES[input.primary[0]].name} could value the same things and still act differently. What your answers show is that you chose to ${phrase.en}, including ${joinContexts(expression.supports.map((item) => item.context), 'en')}. I am naming that preference, not an ability you did not display.`,
      ms: `Orang lain dalam ${HOUSES[input.primary[0]].name} boleh hargai perkara yang sama dan tetap bertindak secara lain. Yang jawapan anda tunjukkan ialah anda pilih untuk ${phrase.ms}, termasuk ${joinContexts(expression.supports.map((item) => item.context), 'ms')}. Saya namakan kecenderungan itu, bukan kebolehan yang anda tidak tunjukkan.`,
    })
    evidence.push(keys(expression.supports))
  } else if (familyContested(expression?.traitId ?? '', input.ledger) && expression) {
    const rival = expressionRecords(input.ledger).find((record) => record.traitId !== expression.traitId && traitFamily(record.traitId) === traitFamily(expression.traitId) && cleanStrength(record))
    if (rival && EXPRESSION_PHRASE[expression.traitId] && EXPRESSION_PHRASE[rival.traitId]) {
      paragraphs.push({
        en: `Your answers do not support one way of acting in every situation. You chose to ${EXPRESSION_PHRASE[expression.traitId].en} in ${joinContexts(expression.supports.map((item) => item.context), 'en')}, and to ${EXPRESSION_PHRASE[rival.traitId].en} in ${joinContexts(rival.supports.map((item) => item.context), 'en')}.`,
        ms: `Jawapan anda tidak menyokong satu cara bertindak dalam setiap situasi. Anda pilih untuk ${EXPRESSION_PHRASE[expression.traitId].ms} dalam ${joinContexts(expression.supports.map((item) => item.context), 'ms')}, dan untuk ${EXPRESSION_PHRASE[rival.traitId].ms} dalam ${joinContexts(rival.supports.map((item) => item.context), 'ms')}.`,
      })
      evidence.push(keys([...expression.supports, ...rival.supports]))
    }
  }
  if (input.secondary && input.primary.length === 1) {
    const second = input.motives.find((record) => record.house === input.secondary)
    if (second) {
      paragraphs.push({
        en: `${HOUSES[input.secondary].name} also has a real pull: ${MOTIVE_PHRASE[input.secondary].en}, in ${joinContexts(second.supports.map((item) => item.context), 'en')}. I am not using that to take the lead away from ${HOUSES[input.primary[0]].name}.`,
        ms: `${HOUSES[input.secondary].name} juga ada tarikan yang nyata: ${MOTIVE_PHRASE[input.secondary].ms}, dalam ${joinContexts(second.supports.map((item) => item.context), 'ms')}. Saya tidak guna itu untuk ambil kedudukan di hadapan daripada ${HOUSES[input.primary[0]].name}.`,
      })
      evidence.push(keys(second.supports))
    }
  }
  if (input.primary.length > 1) {
    const names = houseList(input.primary)
    paragraphs.push({
      en: `${names} finished level. I will not break that tie with a title, a seed, or a guess about how you lead. The House result is the tie itself.`,
      ms: `${names} selesai setara. Saya tidak akan pecahkan seri itu dengan tajuk, benih rawak, atau tekaan tentang cara anda memimpin. Keputusan Rumah ialah seri itu sendiri.`,
    })
    evidence.push(keys(input.motives.filter((record) => input.primary.includes(record.house)).flatMap((record) => record.supports)))
  } else if (input.primary[0]) {
    paragraphs.push({
      en: `For those reasons, I place you in ${HOUSES[input.primary[0]].name}. The House says what you kept choosing to value. The choices above say how you live it. They are not the same thing.`,
      ms: `Atas sebab itu, saya letakkan anda dalam ${HOUSES[input.primary[0]].name}. Rumah menyatakan apa yang anda berkali-kali pilih untuk hargai. Pilihan di atas menyatakan macam mana anda hidupkan nilai itu. Kedua-duanya bukan perkara yang sama.`,
    })
    evidence.push(pointIds(input.selections, input.primary[0]))
  }
  const english = paragraphs.map((item) => item.en).join(' ')
  if (words(english) > 230) {
    const keep = Math.min(paragraphs.length, 4)
    return { paragraphs: paragraphs.slice(0, keep), evidence: evidence.slice(0, keep) }
  }
  return { paragraphs, evidence }
}

function pointIds(selections: Readonly<Record<string, string>>, house: HouseId): string[] {
  const ids: string[] = []
  for (const [questionId, optionId] of Object.entries(selections)) {
    const question = questionById(questionId)
    if (question.kind !== 'house') continue
    const option = question.options.find((item) => item.id === optionId)
    if (option && option.house[house] > 0) ids.push(`${questionId}:${optionId}`)
  }
  return ids
}

export function buildProfile(selections: Readonly<Record<string, string>>, seed: number): PersonalityProfile {
  const breakdown = scoreHouse(selections)
  const primary = primaryHouses(breakdown.scores)
  const close = closeHouses(breakdown)
  const ledger = buildLedger(selections)
  const motives = motiveRecords(ledger).sort((left, right) => HOUSE_IDS.indexOf(left.house) - HOUSE_IDS.indexOf(right.house))
  const secondary = secondaryHouse(selections, breakdown.scores, primary)
  const descriptor = primary.length === 0 ? null : matchDescriptor(ledger, primary)
  const leadExpression = expressionRecords(ledger)
    .filter((record) => traitMeets(ledger, record.traitId))
    .sort((left, right) => right.supports.length - left.supports.length)[0] ?? null
  const status = primary.length > 1 ? 'joint' : close.length >= 3 ? 'mixed' : close.length === 2 ? 'close' : 'clear'
  const sections = [
    valuesSection(motives),
    approachSection(ledger),
    pressureSection(selections),
    tensionSection(selections, secondary, motives, primary),
    reflectionSection(ledger, motives, selections),
  ].filter((section): section is ResultSection => Boolean(section))
  const letter = composeLetter({ selections, primary, secondary, motives, ledger, seed })
  const headline = descriptor?.headline ?? plainHeadline(primary, motives)
  return {
    scores: breakdown.scores,
    allocated: breakdown.allocated,
    percentages: largestRemainder(breakdown.scores, breakdown.allocated, seed),
    primary,
    close,
    secondary,
    status,
    title: descriptor?.title ?? null,
    titleId: descriptor?.id ?? null,
    titleEvidence: descriptor ? descriptorEvidence(ledger, descriptor) : [],
    headline,
    statement: primary.length === 0
      ? { en: 'There are not enough House answers to name a result.', ms: 'Jawapan Rumah belum cukup untuk namakan keputusan.' }
      : statementFor(primary, motives, descriptor, leadExpression, ledger),
    sections,
    letter: letter.paragraphs,
    letterEvidence: letter.evidence,
  }
}
