import { HOUSES, houseList } from '../data/houses.ts'
import type { AnswerId, HouseId, Localized } from '../types.ts'
import type { MbtiAxis, TraitTag } from '../types/assessment.ts'
import { comparisonsAgree, scoreComparisons } from './comparisonScoring.ts'
import { scoreHouse } from './houseScoring.ts'
import type { MbtiProfile } from './mbtiScoring.ts'
import { isAxisClear } from './mbtiScoring.ts'
import { composeHat } from './hatLetter.ts'
import type { Pattern } from './personalityAnalysis.ts'

export interface Discovery {
  id: string
  headline: Localized
  body: Localized
}

export interface IdentityStory {
  headline: Localized
  statement: Localized
  traits: Localized[]
  discoveries: Discovery[]
  twoSides: { left: Localized; right: Localized } | null
  familiar: Localized[]
  nature: Localized
  hat: Localized[]
}

interface StoryInput {
  selections: Readonly<Record<string, AnswerId>>
  patterns: Pattern[]
  mbti: MbtiProfile
  primary: readonly HouseId[]
  secondary: readonly HouseId[]
  close: boolean
  refined: boolean
  percentages: Record<HouseId, number>
}

interface Module {
  id: string
  theme: string
  score: (input: StoryInput) => number
  trait: Localized
  identity: Localized
  headline: Localized
  body: Localized
  familiar: Localized
  hat: Localized[]
}

function both(en: string, ms: string): Localized {
  return { en, ms }
}

function count(input: StoryInput, tag: TraitTag): number {
  return input.patterns.find((pattern) => pattern.tag === tag)?.count ?? 0
}

function clearLetter(input: StoryInput, axis: MbtiAxis, letter: string): boolean {
  const axisScore = input.mbti.axes[axis]
  return axisScore.letter === letter && isAxisClear(axisScore)
}

function house(input: StoryInput, id: HouseId): boolean {
  return input.primary.includes(id)
}

const MODULES: Module[] = [
  {
    id: 'quiet-firm',
    theme: 'voice',
    score: (input) => (clearLetter(input, 'EI', 'I') ? 3 + count(input, 'personal-conviction') + count(input, 'moral-courage') : 0),
    trait: both('Speaks when it matters', 'Bercakap bila perlu'),
    identity: both(
      'You\'re comfortable thinking things through on your own, and you\'ll speak up when something you believe is on the line.',
      'Anda selesa fikir sendiri, dan anda akan bersuara bila sesuatu yang anda percaya dipersoalkan.',
    ),
    headline: both('Quiet, but firm when it matters.', 'Pendiam, tapi tegas bila perlu.'),
    body: both(
      'You\'d rather work out what you think before you say it. Once a belief you hold is the thing being questioned, you stop waiting.',
      'Anda lebih suka tentukan pendirian dulu sebelum cakap. Bila kepercayaan anda yang dipersoalkan, anda tak tunggu lagi.',
    ),
    familiar: both(
      'A quiet moment is not always agreement. Sometimes you\'re still finishing the thought.',
      'Diam sekejap bukan semestinya setuju. Kadang-kadang anda masih habiskan fikiran itu.',
    ),
    hat: [
      both(
        'I kept listening for a louder person, and you didn\'t arrive that way. You like the thought to be yours before anyone else hears it.',
        'Saya tunggu orang yang lebih bising, dan anda tak datang begitu. Anda suka fikiran itu milik anda dulu sebelum orang lain dengar.',
      ),
      both(
        'Don\'t mistake that for having nothing to defend. When the thing you believe is actually questioned, the quiet ends. Gryffindor can look like that. It doesn\'t need a crowd.',
        'Jangan salah anggap itu sebagai tiada apa untuk dipertahankan. Bila benda yang anda percaya benar-benar dipersoalkan, diam itu berhenti. Gryffindor boleh nampak begini. Ia tak perlukan orang ramai.',
      ),
    ],
  },
  {
    id: 'one-thought',
    theme: 'ideas',
    score: (input) => (clearLetter(input, 'SN', 'N') && count(input, 'curiosity') >= 2 ? 3 + count(input, 'curiosity') + count(input, 'originality') : 0),
    trait: both('Follows the next idea', 'Ikut idea seterusnya'),
    identity: both(
      'One interesting idea can lead you to several more before you\'ve finished with the first.',
      'Satu idea yang menarik boleh bawa anda ke beberapa idea lain sebelum yang pertama habis.',
    ),
    headline: both('One thought is never just one thought.', 'Satu fikiran jarang kekal satu.'),
    body: both(
      'You\'ll follow a possibility past the first answer, especially when you\'re not sure yet what it\'s for.',
      'Anda akan ikut satu kemungkinan melepasi jawapan pertama, terutama bila anda belum tahu ia untuk apa.',
    ),
    familiar: both(
      'You can enjoy figuring something out even when you have no plan to use it today.',
      'Anda boleh seronok faham sesuatu walaupun hari ini anda tak ada rancangan untuk guna.',
    ),
    hat: [
      both(
        'You don\'t close a question just because a tidy answer has shown up. Another angle appears, and you want that one too.',
        'Anda tak tutup soalan hanya sebab jawapan yang kemas dah sampai. Sudut lain muncul, dan anda nak yang itu juga.',
      ),
      both(
        'The pleasure is in the next angle, not in closing the first one. Just notice when the afternoon has gone and that first idea is still open.',
        'Seronoknya pada sudut seterusnya, bukan pada menutup yang pertama. Cuma perasan bila petang dah habis dan idea pertama masih terbuka.',
      ),
    ],
  },
  {
    id: 'care-doing',
    theme: 'care',
    score: (input) => count(input, 'commitment') * 2 + count(input, 'dependability') * 2 + (house(input, 'H') ? 2 : 0),
    trait: both('Shows up', 'Datang bila dijanjikan'),
    identity: both(
      'When someone is counting on you, you care by doing the thing you said you would do.',
      'Bila ada orang harapkan anda, anda tunjukkan peduli dengan buat benda yang anda dah cakap.',
    ),
    headline: both('You care through what you do.', 'Anda tunjuk peduli dengan perbuatan.'),
    body: both(
      'A promise feels real when you keep the particular thing, not when you only mean well.',
      'Janji rasa nyata bila anda buat benda yang tertentu itu, bukan bila anda cuma berniat baik.',
    ),
    familiar: both(
      'If a plan has to change, you\'d rather name the new time than leave people guessing.',
      'Kalau rancangan kena berubah, anda lebih suka sebut masa baru daripada biar orang tertanya-tanya.',
    ),
    hat: [
      both(
        'You remember the particular thing you said you would do. Hufflepuff suits that kind of care.',
        'Anda ingat benda tertentu yang anda kata anda akan buat. Hufflepuff sesuai dengan cara peduli itu.',
      ),
      both(
        'People can call that ordinary. I wouldn\'t. Ordinary is how someone finds out they weren\'t left on their own.',
        'Orang boleh kata itu biasa. Saya tak kata begitu. Biasa itulah cara seseorang tahu dia tak ditinggalkan.',
      ),
    ],
  },
  {
    id: 'where-going',
    theme: 'plans',
    score: (input) => (clearLetter(input, 'JP', 'J') && count(input, 'foresight') >= 2 ? 4 + count(input, 'foresight') : 0),
    trait: both('Likes a shape to the day', 'Suka hari ada bentuk'),
    identity: both(
      'You like knowing where things are going before the day runs ahead of you.',
      'Anda lebih selesa bila tahu apa yang akan dibuat, sebelum hari itu lari dahulu.',
    ),
    headline: both('You like knowing where things are going.', 'Anda lebih selesa bila tahu apa yang akan dibuat.'),
    body: both(
      'An empty stretch of time feels better once the main piece has a place.',
      'Masa yang kosong rasa lebih baik bila benda utama dah ada tempat.',
    ),
    familiar: both(
      'You can change the steps. You just don\'t love discovering the whole plan at the last minute.',
      'Anda boleh ubah langkah. Anda cuma tak suka baru tahu keseluruhan rancangan di saat akhir.',
    ),
    hat: [
      both(
        'You like a day that has already decided its main piece. That isn\'t fear of a surprise. It\'s how you keep room for the thing you actually meant to do.',
        'Anda suka hari yang benda utamanya dah ditetapkan. Itu bukan takut kejutan. Itu cara anda simpan ruang untuk benda yang anda memang nak buat.',
      ),
    ],
  },
  {
    id: 'say-it-live',
    theme: 'voice',
    score: (input) => (clearLetter(input, 'EI', 'E') ? 4 + count(input, 'initiative') : 0),
    trait: both('Thinks while talking', 'Fikir sambil bercakap'),
    identity: both(
      'You often find what you think while you\'re saying it, not before.',
      'Anda selalu jumpa apa yang anda fikir semasa anda tengah cakap, bukan sebelum itu.',
    ),
    headline: both('You find the thought while you\'re talking.', 'Anda jumpa fikiran itu semasa bercakap.'),
    body: both(
      'If someone asks what you think, you\'d rather talk it through than disappear and come back with a finished answer.',
      'Kalau seseorang tanya pendapat anda, anda lebih suka bincang terus daripada hilang dulu dan balik dengan jawapan siap.',
    ),
    familiar: both(
      'A good conversation can make you want another one, because the useful sentence arrives late.',
      'Perbualan yang baik boleh buat anda nak sambung lagi, sebab ayat yang berguna datang lewat.',
    ),
    hat: [
      both(
        'Your better version of an idea often shows up while the first version is still coming out of your mouth. I enjoy that. It means the room is part of how you think, not an audience you perform for afterwards.',
        'Versi idea yang lebih baik sering muncul semasa versi pertama masih tengah anda cakap. Saya suka yang itu. Bilik itu sebahagian daripada cara anda fikir, bukan penonton yang anda hibur selepas siap.',
      ),
    ],
  },
  {
    id: 'loose-then-solid',
    theme: 'plans',
    score: (input) => (clearLetter(input, 'JP', 'P') ? 3 + count(input, 'commitment') + count(input, 'dependability') : 0),
    trait: both('Loose plans, firm promises', 'Rancangan longgar, janji teguh'),
    identity: both(
      'You like keeping your own plans loose, and you tighten them when someone is counting on you.',
      'Anda suka rancangan sendiri longgar, dan anda ketatkan bila ada orang harapkan anda.',
    ),
    headline: both('Loose for yourself. Solid for other people.', 'Longgar untuk diri. Teguh untuk orang lain.'),
    body: both(
      'A free day can stay open. A promise someone else is waiting on does not.',
      'Hari yang bebas boleh dibiarkan terbuka. Janji yang orang lain tunggu, tidak.',
    ),
    familiar: both(
      'You can change your mind about your own evening more easily than about something you told another person.',
      'Anda lebih mudah ubah fikiran pasal malam anda sendiri daripada pasal benda yang anda dah beritahu orang lain.',
    ),
    hat: [
      both(
        'Left to yourself, you\'d rather see where the day goes. Put another person on that day, someone who heard you say you would be there, and the day gets a spine.',
        'Kalau seorang, anda lebih suka tengok hari itu jadi macam mana. Letak orang lain pada hari itu, orang yang dengar anda kata anda akan ada, dan hari itu ada tulang belakang.',
      ),
      both(
        'That isn\'t two personalities. It\'s one person who treats their own curiosity and somebody else\'s reliance as different kinds of plans.',
        'Itu bukan dua personaliti. Itu seorang yang layan rasa ingin tahu sendiri dan pergantungan orang lain sebagai dua jenis rancangan yang berbeza.',
      ),
    ],
  },
  {
    id: 'aim-and-word',
    theme: 'aim',
    score: (input) =>
      (house(input, 'S') ? 2 : 0) +
      (input.secondary.includes('H') || house(input, 'H') ? 2 : 0) +
      count(input, 'foresight') +
      count(input, 'determination') +
      count(input, 'commitment'),
    trait: both('Wants the result and the word kept', 'Nak hasil dan janji ditepati'),
    identity: both(
      'You want to move a goal forward, and a promise you\'ve already made can still stop the shorter route.',
      'Anda nak gerakkan matlamat, dan janji yang anda dah buat masih boleh hentikan jalan yang lebih singkat.',
    ),
    headline: both('The goal matters. So does the word you gave.', 'Matlamat penting. Kata yang anda beri pun penting.'),
    body: both(
      'A good opportunity can sit in front of you, and you still feel the person who was counting on the earlier yes.',
      'Peluang yang baik boleh ada di depan, dan anda tetap rasa orang yang harapkan ya yang terdahulu.',
    ),
    familiar: both(
      'You ask which way actually works, not only which way sounds ambitious.',
      'Anda tanya cara mana yang betul-betul jalan, bukan cara mana yang kedengaran hebat saja.',
    ),
    hat: [
      both(
        'Slytherin suits the part of you that asks whether the goal actually moved. I won\'t pretend that\'s the whole picture.',
        'Slytherin sesuai dengan bahagian anda yang tanya sama ada matlamat itu benar-benar bergerak. Saya tak berlakon itu keseluruhan gambar.',
      ),
      both(
        'You also notice the person who already arranged their week around your yes. When those two pull apart, you feel both. In these answers the goal has more weight. The promise is not a decoration beside it.',
        'Anda juga perasan orang yang dah susun minggu mereka mengikut ya anda. Bila dua-dua tarik, anda rasa kedua-duanya. Dalam jawapan ini matlamat ada berat lebih. Janji itu bukan hiasan di tepi.',
      ),
    ],
  },
  {
    id: 'own-conclusion',
    theme: 'ideas',
    score: (input) =>
      clearLetter(input, 'EI', 'I')
        ? 1 + count(input, 'independent-thinking') * 2 + count(input, 'critical-judgement')
        : 0,
    trait: both('Wants their own conclusion', 'Nak kesimpulan sendiri'),
    identity: both(
      'You want to understand something yourself before you hand anyone the tidy version.',
      'Anda nak faham sendiri dulu sebelum bagi orang lain versi yang dah kemas.',
    ),
    headline: both('You need time before you have an answer.', 'Anda perlukan masa sebelum ada jawapan.'),
    body: both(
      'Talking can wait. You\'d rather know what you think, then say that, instead of finding out in public.',
      'Bercakap boleh tunggu. Anda lebih suka tahu apa yang anda fikir, baru cakap, daripada baru tahu di hadapan orang.',
    ),
    familiar: both(
      'You stop digging once you understand it well enough to choose, not only once every angle is exhausted.',
      'Anda berhenti selongkar bila anda dah cukup faham untuk pilih, bukan hanya bila setiap sudut dah habis.',
    ),
    hat: [
      both(
        'Ravenclaw, in the quiet way. You want the pattern, and you want it before you perform an opinion you don\'t hold yet.',
        'Ravenclaw, dengan cara yang senyap. Anda nak corak itu, dan anda nak ia sebelum anda tunjuk pendapat yang anda sendiri belum pegang.',
      ),
    ],
  },
]

function ranked(input: StoryInput): Module[] {
  return MODULES
    .map((module) => ({ module, score: module.score(input) }))
    .filter((item) => item.score >= 3)
    .sort((a, b) => b.score - a.score || a.module.id.localeCompare(b.module.id))
    .map((item) => item.module)
}

function uniqueThemes(modules: Module[], limit: number): Module[] {
  const chosen: Module[] = []
  const themes = new Set<string>()
  for (const module of modules) {
    if (themes.has(module.theme)) continue
    themes.add(module.theme)
    chosen.push(module)
    if (chosen.length === limit) break
  }
  return chosen
}

function nature(input: StoryInput): Localized {
  const lead = input.primary
  if (lead.length > 1) {
    return both(
      `${houseList(lead)} finished level. Neither house was placed ahead. The bars show how strongly each house's values showed up. They are not the chance that you belong to a house.`,
      `${houseList(lead)} seri. Tiada rumah diletakkan di depan. Palang ini tunjuk nilai setiap rumah muncul sekuat mana. Ia bukan peluang anda milik sesebuah rumah.`,
    )
  }
  const name = HOUSES[lead[0]].name
  const second = input.secondary[0]
  const secondName = second ? HOUSES[second].name : ''
  const percent = second ? input.percentages[second] : 0
  if (comparisonsAgree(scoreHouse(input.selections), scoreComparisons(input.selections))) {
    return both(
      `${name} leads. The follow-up questions agreed with each other on that close pair. The bars themselves are not odds.`,
      `${name} di depan. Soalan susulan sependapat antara satu sama lain tentang pasangan yang rapat itu. Palang ini sendiri bukan peluang.`,
    )
  }
  if (input.close && second) {
    return both(
      `${name} and ${secondName} are close. ${secondName} is not a footnote. The bars show how strongly each set of values showed up, not the probability of a house.`,
      `${name} dan ${secondName} rapat. ${secondName} bukan nota tepi. Palang ini tunjuk nilai itu muncul sekuat mana, bukan kebarangkalian sebuah rumah.`,
    )
  }
  if (second && percent >= 20) {
    return both(
      `${name} leads. ${secondName} is a real second pull, at ${percent}%, and the gap is wide enough that this is not a tie.`,
      `${name} di depan. ${secondName} tarikan kedua yang nyata, pada ${percent}%, dan jurangnya cukup besar. Ini bukan seri.`,
    )
  }
  return both(
    `${name} is the clear lead in these answers. The bars show how strongly each house's values showed up.`,
    `${name} jelas di depan dalam jawapan ini. Palang ini tunjuk nilai setiap rumah muncul sekuat mana.`,
  )
}

function fallback(input: StoryInput): Module {
  const lead = input.primary[0]
  const name = lead ? HOUSES[lead].name : 'A shared match'
  return {
    id: 'fallback',
    theme: 'general',
    score: () => 0,
    trait: both('Still being read', 'Masih dibaca'),
    identity: both(
      `The clearest pull in these answers is ${name}. The finer habits did not repeat enough to say more than that.`,
      `Tarikan yang paling jelas dalam jawapan ini ialah ${name}. Tabiat yang lebih halus tak berulang cukup untuk dikatakan lebih daripada itu.`,
    ),
    headline: both('What showed up most clearly', 'Apa yang paling jelas'),
    body: both(
      'A few answers point somewhere. They don\'t yet repeat across different parts of your life, so this stays with the strongest pull.',
      'Ada beberapa jawapan yang menunjuk ke suatu arah. Ia belum berulang di bahagian hidup yang berbeza, jadi ini kekal dengan tarikan yang paling kuat.',
    ),
    familiar: both(
      'If you take the ceremony again with different situations in mind, a second pattern may show up. This one doesn\'t invent it.',
      'Kalau anda buat upacara ini lagi dengan situasi lain dalam fikiran, corak kedua mungkin muncul. Yang ini tak mereka corak itu.',
    ),
    hat: [
      both(
        `I'll stay with what I can actually see. ${name} is the pull. I won't fill the rest with a flattering guess.`,
        `Saya kekal dengan apa yang saya benar-benar nampak. ${name} ialah tarikan itu. Saya tak akan isi yang lain dengan tekaan yang sedap didengar.`,
      ),
    ],
  }
}

function clearCode(input: StoryInput): string {
  return (['EI', 'SN', 'JP'] as const).map((axis) => (isAxisClear(input.mbti.axes[axis]) ? input.mbti.axes[axis].letter : 'x')).join('')
}

function expression(input: StoryInput): { headline: Localized; line: Localized } | null {
  const code = clearCode(input)
  const promise = count(input, 'commitment') >= 2 && count(input, 'commitment') >= count(input, 'personal-conviction')
  const care = house(input, 'H') || count(input, 'commitment') + count(input, 'dependability') >= 2
  const aim = house(input, 'S') || count(input, 'determination') + count(input, 'foresight') >= 2
  const belief = house(input, 'G') || count(input, 'personal-conviction') + count(input, 'moral-courage') >= 2
  const ideas = house(input, 'R') || count(input, 'curiosity') + count(input, 'independent-thinking') >= 2
  const table = (rows: Record<string, [string, string, string, string]>) => {
    const row = rows[code]
    if (!row) return null
    return { headline: both(row[0], row[1]), line: both(row[2], row[3]) }
  }
  if (input.primary.includes('H') && care) {
    return table({
      INJ: ['You prepare the help before they have to ask.', 'Anda sediakan bantuan sebelum mereka perlu minta.', 'You notice what someone will need, and you sort it before the moment gets loud.', 'Anda perasan apa yang seseorang perlukan, dan anda uruskan sebelum suasana menjadi kecoh.'],
      INP: ['You stay with what they need, and you don\'t rush it.', 'Anda kekal dengan apa yang mereka perlukan, dan anda tak tergesa.', 'You give the moment room, then you do the particular thing.', 'Anda beri ruang pada saat itu, kemudian anda buat benda yang tertentu.'],
      ISJ: ['You help with the task, without making a fuss.', 'Anda tolong buat kerja itu, tanpa riuh.', 'The care shows up as the job done, not as a speech about caring.', 'Peduli itu nampak bila kerja itu siap, bukan bila ada ucapan pasal peduli.'],
      ISP: ['You deal with the practical thing when it comes up.', 'Anda uruskan benda praktikal bila ia muncul.', 'You don\'t need a plan for kindness. You handle what is actually in front of you.', 'Anda tak perlukan rancangan untuk baik. Anda uruskan apa yang ada di depan.'],
      ENJ: ['You talk it through, then you make it reliable.', 'Anda bincang dulu, kemudian anda buat ia boleh diharap.', 'People hear the care because you stay in the conversation and then follow through.', 'Orang dengar peduli itu sebab anda kekal dalam perbualan, kemudian anda benar-benar buat.'],
      ENP: ['You stay until you understand what they need.', 'Anda kekal sampai anda faham apa yang mereka perlukan.', 'The idea of helping is not enough. You want to know what this person actually needs.', 'Idea untuk tolong tak cukup. Anda nak tahu apa yang orang ini benar-benar perlukan.'],
      ESJ: ['You show up with the task already sorted.', 'Anda datang dengan kerja itu dah diurus.', 'You care by being there, and by the thing already being handled.', 'Anda peduli dengan ada di situ, dan dengan benda itu dah diurus.'],
      ESP: ['You turn up and deal with whatever needs doing.', 'Anda datang dan uruskan apa yang perlu dibuat.', 'You don\'t wait for the perfect plan. You get on with the help that is needed now.', 'Anda tak tunggu rancangan yang sempurna. Anda terus buat bantuan yang diperlukan sekarang.'],
    })
  }
  if (input.primary.includes('S') && aim) {
    return table({
      INJ: ['You want a result you have already thought through.', 'Anda nak hasil yang anda dah fikirkan.', 'A goal appeals to you when you can see the steps and still decide for yourself.', 'Matlamat menarik bila anda nampak langkahnya, dan anda masih putuskan sendiri.'],
      INP: ['You keep the goal and let the route stay open.', 'Anda kekalkan matlamat, dan biarkan jalan itu terbuka.', 'You don\'t need every step today. You need to know the result is still yours to reach.', 'Anda tak perlukan setiap langkah hari ini. Anda nak tahu hasil itu masih milik anda untuk dicapai.'],
      ISJ: ['You like a goal you can actually reach.', 'Anda suka matlamat yang anda benar-benar boleh capai.', 'You trust a result when the next practical step is clear.', 'Anda percaya hasil bila langkah praktikal seterusnya jelas.'],
      ISP: ['You take the useful chance when it appears.', 'Anda ambil peluang yang berguna bila ia muncul.', 'You watch for what will work, and you move when it does.', 'Anda perhatikan apa yang akan jalan, dan anda bergerak bila ia jalan.'],
      ENJ: ['You build support, then you move the goal.', 'Anda kumpul sokongan, kemudian anda gerakkan matlamat.', 'The result matters, and so do the people you need in order to reach it.', 'Hasil itu penting, dan orang yang anda perlukan untuk capai ia pun penting.'],
      ENP: ['Your curiosity has a purpose.', 'Rasa ingin tahu anda ada tujuan.', 'You enjoy the possibility because of what it could let you reach.', 'Anda suka kemungkinan itu sebab apa yang ia boleh bagi anda capai.'],
      ESJ: ['You organise the week around a result.', 'Anda susun minggu mengikut satu hasil.', 'A goal feels real when the time for it is already set.', 'Matlamat rasa nyata bila masanya dah ditetapkan.'],
      ESP: ['You chase the chance that is actually open.', 'Anda kejar peluang yang memang terbuka.', 'You would rather take a real opening than wait for a perfect plan.', 'Anda lebih suka ambil peluang yang nyata daripada tunggu rancangan yang sempurna.'],
    })
  }
  if (input.primary.includes('G') && belief) {
    if (code === 'INJ' && promise) {
      return {
        headline: both('You decide alone. You still keep your word.', 'Anda putuskan sendiri. Anda tetap tepati kata.'),
        line: both('Your own mind comes first, until someone is already counting on a yes you gave.', 'Fikiran sendiri di depan, sampai ada orang yang dah harapkan ya yang anda beri.'),
      }
    }
    return table({
      INJ: ['Quiet, but firm when it matters.', 'Pendiam, tapi tegas bila perlu.', 'You think it through alone, and you will stand by it when it matters.', 'Anda fikir sendiri, dan anda akan pertahankan bila ia penting.'],
      INP: ['You take your time, then you move.', 'Anda ambil masa, kemudian anda bergerak.', 'You don\'t rush the decision. Once you believe it, you act.', 'Anda tak tergesa buat keputusan. Bila anda percaya, anda bertindak.'],
      ISJ: ['You stand by the hard practical choice.', 'Anda pertahankan pilihan praktikal yang sukar.', 'You want the choice to be one you can carry out, and one you can defend.', 'Anda nak pilihan yang boleh anda laksanakan, dan boleh anda pertahankan.'],
      ISP: ['You act when the moment is real.', 'Anda bertindak bila saat itu nyata.', 'You don\'t need a long plan. You need to believe the step in front of you.', 'Anda tak perlukan rancangan yang panjang. Anda perlu percaya langkah di depan.'],
      ENJ: ['You say it, then you organise it.', 'Anda cakap, kemudian anda susun.', 'A belief becomes real for you when other people have heard it and the next step exists.', 'Kepercayaan jadi nyata bila orang lain dah dengar, dan langkah seterusnya ada.'],
      ENP: ['You find the brave idea while you\'re talking.', 'Anda jumpa idea yang berani semasa bercakap.', 'You often discover what you\'re willing to stand for in the middle of saying it.', 'Anda selalu jumpa apa yang anda sanggup pertahankan semasa tengah cakap.'],
      ESJ: ['You want the right thing done, in order.', 'Anda nak benda yang betul dibuat, mengikut urutan.', 'Courage, for you, looks like a clear task you are willing to finish.', 'Berani, bagi anda, nampak macam tugas yang jelas yang anda sanggup habiskan.'],
      ESP: ['You deal with it while everyone is still there.', 'Anda uruskan semasa orang masih ada.', 'You would rather act in the room than save the brave choice for later.', 'Anda lebih suka bertindak dalam bilik itu daripada simpan pilihan yang berani untuk kemudian.'],
    })
  }
  if (input.primary.includes('R') && ideas) {
    return table({
      INJ: ['You need the pattern before you answer.', 'Anda perlukan corak itu sebelum jawab.', 'You like understanding a thing alone, and you like the understanding to hold together.', 'Anda suka faham sesuatu seorang, dan anda suka pemahaman itu tersusun.'],
      INP: ['One thought is never just one thought.', 'Satu fikiran jarang kekal satu.', 'You follow the idea while it is still opening, and you don\'t force the ending.', 'Anda ikut idea itu semasa ia masih terbuka, dan anda tak paksa penghujung.'],
      ISJ: ['You trust what you can check.', 'Anda percaya apa yang anda boleh semak.', 'An idea earns your time when the details line up.', 'Idea layak dapat masa anda bila butirannya selari.'],
      ISP: ['You learn it by trying the next piece.', 'Anda belajar dengan cuba bahagian seterusnya.', 'You understand something by handling it, not by waiting for the full theory.', 'Anda faham sesuatu dengan memegangnya, bukan dengan tunggu teori yang lengkap.'],
      ENJ: ['You think best when the idea has a shape.', 'Anda fikir paling baik bila idea itu ada bentuk.', 'Talking helps, and so does knowing what the idea is for.', 'Bercakap membantu, dan tahu idea itu untuk apa pun membantu.'],
      ENP: ['You discover the idea by saying it.', 'Kadang-kadang, anda lebih mudah faham sesuatu bila berbincang dengan orang lain.', 'One possibility leads to another, often while you are still talking.', 'Satu kemungkinan bawa ke satu lagi, selalunya semasa anda masih bercakap.'],
      ESJ: ['You want the explanation to be usable.', 'Anda nak penerangan itu boleh digunakan.', 'You like understanding a thing when someone can actually use it.', 'Anda suka faham sesuatu bila seseorang boleh guna.'],
      ESP: ['You learn it with other people, as you go.', 'Anda belajar bersama orang lain, sambil jalan.', 'The useful detail shows up in the doing, and you like company while you find it.', 'Butiran yang berguna muncul semasa buat, dan anda suka ada teman semasa mencarinya.'],
    })
  }
  return null
}

function decisionLine(input: StoryInput): Localized | null {
  if (clearLetter(input, 'TF', 'T')) {
    return both(
      'When you choose, you want a reason you could use again.',
      'Bila anda pilih, anda nak alasan yang boleh dipakai lagi.',
    )
  }
  if (clearLetter(input, 'TF', 'F')) {
    return both(
      'When you choose, you look at who has to live with it.',
      'Bila anda pilih, anda tengok siapa yang kena hidup dengan pilihan itu.',
    )
  }
  return null
}

function twoSides(input: StoryInput): IdentityStory['twoSides'] {
  if (clearLetter(input, 'JP', 'P') && count(input, 'commitment') + count(input, 'dependability') >= 2) {
    return {
      left: both('You enjoy keeping your own plans flexible.', 'Anda suka rancangan sendiri kekal longgar.'),
      right: both('When someone is counting on you, you make sure things are taken care of.', 'Bila ada orang harapkan anda, anda pastikan benda itu diurus.'),
    }
  }
  if (clearLetter(input, 'JP', 'J') && count(input, 'adaptability') >= 1) {
    return {
      left: both('You like knowing where things are going.', 'Anda lebih selesa bila tahu apa yang akan dibuat.'),
      right: both('You\'ll change the plan when you find a good reason.', 'Anda ubah rancangan bila ada sebab yang baik.'),
    }
  }
  if (clearLetter(input, 'SN', 'N') && (count(input, 'determination') >= 1 || input.primary.includes('S'))) {
    return {
      left: both('You like following a possibility past the first answer.', 'Anda suka ikut satu kemungkinan melepasi jawapan pertama.'),
      right: both('You still ask what that possibility is for.', 'Anda tetap tanya kemungkinan itu untuk apa.'),
    }
  }
  if (clearLetter(input, 'EI', 'I') && count(input, 'personal-conviction') + count(input, 'moral-courage') >= 1 && count(input, 'commitment') >= 2) {
    return {
      left: both('You work out what you think before you say it.', 'Anda tentukan pendirian dulu sebelum cakap.'),
      right: both('You still keep the particular thing you said you would do.', 'Anda tetap buat benda tertentu yang anda kata anda akan buat.'),
    }
  }
  return null
}

export function composeIdentity(input: StoryInput): IdentityStory {
  const matches = uniqueThemes(ranked(input), 5)
  const chosen = matches.length > 0 ? matches : [fallback(input)]
  const lead = chosen[0]
  const voiced = expression(input)
  const decision = decisionLine(input)
  const hat = composeHat({
    ...input,
    followUp: comparisonsAgree(scoreHouse(input.selections), scoreComparisons(input.selections))
      ? 'agreed'
      : input.close
        ? 'split'
        : 'none',
  })
  const familiar = chosen
    .slice(0, 4)
    .map((module) => module.familiar)
    .filter((line, index, all) => all.findIndex((item) => item.en === line.en) === index)
    .slice(0, 4)
  return {
    headline: voiced?.headline ?? lead.headline,
    statement: decision
      ? both(
          `${(voiced?.line ?? lead.identity).en} ${decision.en}`,
          `${(voiced?.line ?? lead.identity).ms} ${decision.ms}`,
        )
      : (voiced?.line ?? (chosen[1]
        ? both(`${lead.identity.en} ${chosen[1].identity.en}`, `${lead.identity.ms} ${chosen[1].identity.ms}`)
        : lead.identity)),
    traits: chosen.slice(0, 3).map((module) => module.trait),
    discoveries: [
      ...(decision
        ? [{
            id: 'how-you-choose',
            headline: decision,
            body: clearLetter(input, 'TF', 'T')
              ? both(
                  'A choice sits better with you when the same reason would still make sense for someone else.',
                  'Pilihan lebih senang untuk anda bila alasan yang sama masih masuk akal untuk orang lain.',
                )
              : both(
                  'A choice sits better with you when you have pictured the particular people it lands on.',
                  'Pilihan lebih senang untuk anda bila anda dah bayangkan orang tertentu yang kena tanggung ia.',
                ),
          }]
        : []),
      ...chosen.filter((module) => module.id !== lead.id).slice(0, decision ? 3 : 4).map((module) => ({
        id: module.id,
        headline: module.headline,
        body: module.body,
      })),
    ],
    twoSides: twoSides(input),
    familiar,
    nature: nature(input),
    hat,
  }
}
