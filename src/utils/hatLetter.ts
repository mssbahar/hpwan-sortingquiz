import { HOUSES, houseList } from '../data/houses.ts'
import type { HouseId, Localized } from '../types.ts'
import type { MbtiAxis, TraitTag } from '../types/assessment.ts'
import type { MbtiProfile } from './mbtiScoring.ts'
import { isAxisClear } from './mbtiScoring.ts'
import type { Pattern } from './personalityAnalysis.ts'

export interface HatInput {
  patterns: Pattern[]
  mbti: MbtiProfile
  primary: readonly HouseId[]
  secondary: readonly HouseId[]
  percentages: Record<HouseId, number>
  followUp: 'agreed' | 'split' | 'none'
  close?: boolean
}

interface Beat {
  id: string
  role: 'open' | 'hook' | 'develop' | 'mix' | 'consider' | 'side' | 'challenge' | 'close'
  keys: string[]
  when: (input: HatInput) => number
  text: Localized | ((input: HatInput, used: ReadonlySet<string>) => Localized)
}

function both(en: string, ms: string): Localized {
  return { en, ms }
}

function count(input: HatInput, tag: TraitTag): number {
  return input.patterns.find((pattern) => pattern.tag === tag)?.count ?? 0
}

function anyOf(input: HatInput, tags: TraitTag[], minimum = 1): boolean {
  return tags.some((tag) => count(input, tag) >= minimum)
}

function clear(input: HatInput, axis: MbtiAxis, letter: string): boolean {
  const score = input.mbti.axes[axis]
  return score.letter === letter && isAxisClear(score)
}

function lead(input: HatInput): HouseId | null {
  return input.primary.length === 1 ? input.primary[0] : null
}

function second(input: HatInput): HouseId | null {
  return input.secondary[0] ?? null
}

function secondPull(input: HatInput, house: HouseId): boolean {
  return second(input) === house || (input.percentages[house] ?? 0) >= 18
}

function promiseLed(input: HatInput): boolean {
  const kept = count(input, 'commitment')
  return kept >= 4 && kept > count(input, 'personal-conviction')
}

const BEATS: Beat[] = [
  {
    id: 'open-word',
    role: 'open',
    keys: [],
    when: (input) => (lead(input) === 'G' && promiseLed(input) ? 8 : 0),
    text: both('I heard a promise before I heard a speech.', 'Saya dengar janji dulu, baru ucapan.'),
  },
  {
    id: 'open-g',
    role: 'open',
    keys: [],
    when: (input) => (lead(input) === 'G' ? 4 : 0),
    text: both('Ah. An interesting one, aren\'t you?', 'Ah. Yang ini menarik.'),
  },
  {
    id: 'open-r',
    role: 'open',
    keys: [],
    when: (input) => (lead(input) === 'R' ? 4 : 0),
    text: both('Come a little closer. I want to see how you think.', 'Datang sikit. Saya nak tengok macam mana anda fikir.'),
  },
  {
    id: 'open-h',
    role: 'open',
    keys: [],
    when: (input) => (lead(input) === 'H' ? 4 : 0),
    text: both('You didn\'t try to impress me. I noticed that.', 'Anda tak cuba kagumkan saya. Saya perasan.'),
  },
  {
    id: 'open-s',
    role: 'open',
    keys: [],
    when: (input) => (lead(input) === 'S' ? 4 : 0),
    text: both('You\'ve been watching where things lead, haven\'t you?', 'Dari tadi anda tengok benda ini bawa ke mana, kan?'),
  },
  {
    id: 'open-joint',
    role: 'open',
    keys: [],
    when: (input) => (input.primary.length > 1 ? 4 : 0),
    text: both('Two houses are still in the conversation. Let me tell you what I heard.', 'Dua rumah masih dalam perbualan. Saya beritahu apa yang saya dengar.'),
  },
  {
    id: 'hook-mind',
    role: 'hook',
    keys: ['private', 'judgement'],
    when: (input) => (clear(input, 'EI', 'I') ? 8 : 0) + count(input, 'independent-thinking') + count(input, 'critical-judgement') + count(input, 'personal-conviction'),
    text: both(
      'You prefer to make up your own mind. You like understanding why something makes sense before you accept it, and you\'re not particularly interested in agreeing just because it\'s easier.',
      'Anda lebih suka buat keputusan sendiri. Anda nak faham kenapa sesuatu masuk akal sebelum anda terima, dan anda tak minat setuju hanya sebab itu lebih mudah.',
    ),
  },
  {
    id: 'hook-word',
    role: 'hook',
    keys: ['private', 'judgement'],
    when: (input) => (promiseLed(input) && clear(input, 'EI', 'I') ? 20 : 0),
    text: both(
      'You do decide things for yourself. I keep noticing the person who already heard you say yes. Once you have given that yes, a better idea does not simply cancel it.',
      'Anda memang buat keputusan sendiri. Saya perasan orang yang dah dengar anda kata ya. Bila dah beri janji, anda tak mudah ubah fikiran.',
    ),
  },
  {
    id: 'hook-ideas',
    role: 'hook',
    keys: ['ideas'],
    when: (input) => (clear(input, 'SN', 'N') ? 3 : 0) + count(input, 'curiosity') + count(input, 'originality'),
    text: both(
      'One idea rarely stays one idea with you. You follow it a little further, just to see what else it might become.',
      'Satu idea jarang kekal satu dengan anda. Anda ikut sikit lagi, nak tengok ia boleh jadi apa lagi.',
    ),
  },
  {
    id: 'hook-talk',
    role: 'hook',
    keys: ['talk'],
    when: (input) => (clear(input, 'EI', 'E') ? 5 : 0) + count(input, 'initiative'),
    text: both(
      'You often find out what you think while you\'re saying it. I enjoy that. The people in the room are part of how you think, not an audience you save the answer for.',
      'Kadang-kadang anda lebih mudah faham sesuatu bila berbincang dengan orang lain. Saya suka yang itu. Orang dalam bilik itu sebahagian daripada cara anda fikir, bukan penonton yang anda simpan jawapan untuk mereka.',
    ),
  },
  {
    id: 'hook-care',
    role: 'hook',
    keys: ['care'],
    when: (input) => count(input, 'commitment') * 2 + count(input, 'dependability') * 2 + (lead(input) === 'H' ? 2 : 0),
    text: both(
      'You notice who is counting on you. Something you said you would do stays with you until you\'ve actually done it.',
      'Anda perasan siapa yang harapkan anda. Benda yang anda kata anda akan buat susah nak dilupakan sampai anda buat.',
    ),
  },
  {
    id: 'hook-aim',
    role: 'hook',
    keys: ['aim'],
    when: (input) => (lead(input) === 'S' ? 3 : 0) + count(input, 'determination') + count(input, 'foresight'),
    text: both(
      'You keep an eye on where a choice actually leads. A pleasant idea is not enough for you if it doesn\'t change anything.',
      'Anda tengok ke mana satu pilihan benar-benar bawa. Idea yang sedap tak cukup kalau ia tak ubah apa-apa.',
    ),
  },
  {
    id: 'develop-act',
    role: 'develop',
    keys: ['action'],
    when: (input) => (anyOf(input, ['personal-conviction', 'moral-courage', 'initiative', 'willingness-to-face-challenges']) ? 4 : 0) + (lead(input) === 'G' ? 2 : 0),
    text: (_input, used) => used.has('private') || used.has('judgement') || used.has('ideas')
      ? both(
          'Thinking things through doesn\'t mean you\'re unwilling to act. When something matters enough to you, you\'re prepared to make a difficult choice, even when it would be easier to do nothing.',
          'Fikir dulu bukan bermakna anda tak nak bertindak. Bila sesuatu cukup penting, anda sanggup buat pilihan yang susah, walaupun diam lebih senang.',
        )
      : both(
          'When something matters enough to you, you\'re prepared to make a difficult choice, even when it would be easier to do nothing.',
          'Bila sesuatu cukup penting, anda sanggup buat pilihan yang susah, walaupun diam lebih senang.',
        ),
  },
  {
    id: 'develop-word',
    role: 'develop',
    keys: ['action'],
    when: (input) => (promiseLed(input) ? 12 : 0),
    text: both(
      'Left alone, you would keep thinking. Put someone who is counting on that yes in the picture, and you stop treating the choice as only yours. You would rather keep the word than take the shorter route.',
      'Kalau seorang, anda akan terus fikir. Bila ada orang yang harapkan ya itu, anda berhenti layan pilihan itu sebagai milik anda saja. Anda lebih suka tepati kata daripada ambil jalan yang lebih singkat.',
    ),
  },
  {
    id: 'develop-purpose',
    role: 'develop',
    keys: ['purpose'],
    when: (input) => (clear(input, 'SN', 'N') ? 2 : 0) + count(input, 'determination') + count(input, 'foresight') + (lead(input) === 'S' ? 2 : 0),
    text: both(
      'You can enjoy a possibility. You also ask what it changes. Understanding it is not the end of the matter for you.',
      'Anda boleh seronok dengan satu kemungkinan. Anda juga tanya ia ubah apa. Faham saja bukan penghujung bagi anda.',
    ),
  },
  {
    id: 'develop-solid',
    role: 'develop',
    keys: ['context'],
    when: (input) => (clear(input, 'JP', 'P') && count(input, 'commitment') + count(input, 'dependability') >= 1 ? 3 + count(input, 'commitment') + count(input, 'dependability') : 0),
    text: both(
      'Left to yourself, the day can stay open. Once someone heard you say you would be there, you start arranging that day. You treat your own time and someone else\'s reliance differently.',
      'Kalau seorang, hari itu boleh kekal terbuka. Bila seseorang dah dengar anda kata anda akan ada, anda mula susun rancangan untuk hari itu. Anda layan masa sendiri dan keperluan orang lain dengan cara berbeza.',
    ),
  },
  {
    id: 'develop-talk',
    role: 'develop',
    keys: ['talk'],
    when: (input) => (clear(input, 'EI', 'E') ? 5 : 0),
    text: both(
      'You often find the useful sentence while you are still talking. Other people help you think. It isn\'t a performance you prepare alone and deliver later.',
      'Anda selalu jumpa ayat yang berguna semasa masih bercakap. Orang lain tolong anda fikir. Ia bukan persembahan yang anda siapkan seorang dan sampaikan kemudian.',
    ),
  },
  {
    id: 'develop-fair',
    role: 'develop',
    keys: ['fair'],
    when: (input) => count(input, 'fairness') * 2 + (lead(input) === 'H' ? 1 : 0),
    text: both(
      'You notice who carries the cost. A result that looks fine can still bother you if someone else is left holding it.',
      'Anda perasan siapa yang tanggung harga. Hasil yang nampak elok tetap boleh ganggu anda kalau orang lain yang kena pikul.',
    ),
  },
  {
    id: 'consider-g-r',
    role: 'consider',
    keys: ['house'],
    when: (input) => (lead(input) === 'G' && (secondPull(input, 'R') || clear(input, 'SN', 'N')) && anyOf(input, ['personal-conviction', 'moral-courage', 'initiative', 'determination']) ? 6 + (second(input) === 'R' ? 3 : 0) : 0),
    text: both(
      'I considered Ravenclaw for a moment. You certainly have a mind that enjoys understanding things. But understanding alone doesn\'t seem to satisfy you. What you do with that understanding matters too. That\'s where I see your Gryffindor nature.',
      'Saya sempat fikir pasal Ravenclaw. Anda memang ada minda yang suka faham sesuatu. Tapi faham saja macam tak cukup untuk anda. Apa yang anda buat dengan pemahaman itu pun penting. Di situ saya nampak sifat Gryffindor anda.',
    ),
  },
  {
    id: 'consider-r-g',
    role: 'consider',
    keys: ['house'],
    when: (input) => (lead(input) === 'R' && (secondPull(input, 'G') || anyOf(input, ['personal-conviction', 'moral-courage'])) && anyOf(input, ['curiosity', 'independent-thinking', 'critical-judgement']) ? 6 + (second(input) === 'G' ? 3 : 0) : 0),
    text: both(
      'I considered Gryffindor. You will stand by an idea once you trust it. What you protect first, though, is getting it right. You\'d rather understand the thing than win the room. That\'s Ravenclaw.',
      'Saya sempat fikir pasal Gryffindor. Anda akan pertahankan idea bila anda dah percaya. Yang anda jaga dulu ialah betul atau tidak. Anda lebih nak faham benda itu daripada menang dalam bilik. Itu Ravenclaw.',
    ),
  },
  {
    id: 'consider-word',
    role: 'consider',
    keys: ['house'],
    when: (input) => (promiseLed(input) && lead(input) === 'G' && secondPull(input, 'H') ? 16 : 0),
    text: (input) => input.close
      ? both(
          'Hufflepuff was close, because the people who heard you are still in the picture. Gryffindor is the part that will say the hard thing about that promise, instead of staying quiet to keep the peace.',
          'Hufflepuff memang hampir, sebab orang yang dah dengar anda masih dalam fikiran anda. Gryffindor ialah bahagian yang akan cakap benda susah pasal janji itu, bukan diam untuk jaga suasana.',
        )
      : both(
          'The people who heard you are still in the picture. That is the Hufflepuff part. Gryffindor is the part that will say the hard thing about that promise, instead of staying quiet to keep the peace.',
          'Orang yang dah dengar anda masih dalam fikiran anda. Itu bahagian Hufflepuff. Gryffindor ialah bahagian yang akan cakap benda susah pasal janji itu, bukan diam untuk jaga suasana.',
        ),
  },
  {
    id: 'consider-g-h',
    role: 'consider',
    keys: ['house'],
    when: (input) => (lead(input) === 'G' && secondPull(input, 'H') && anyOf(input, ['commitment', 'dependability']) && anyOf(input, ['personal-conviction', 'moral-courage']) ? 6 + (second(input) === 'H' ? 4 : 0) : 0),
    text: both(
      'I looked at Hufflepuff. You remember what you told people, and that is real. When a belief of yours is the thing being questioned, though, you don\'t stay quiet just to keep the peace. That difference is Gryffindor.',
      'Saya tengok Hufflepuff. Anda ingat apa yang anda cakap pada orang, dan itu nyata. Bila kepercayaan anda yang dipersoalkan, anda tak diam hanya untuk jaga suasana. Beza itu Gryffindor.',
    ),
  },
  {
    id: 'consider-h-g',
    role: 'consider',
    keys: ['house'],
    when: (input) => (lead(input) === 'H' && secondPull(input, 'G') && anyOf(input, ['commitment', 'dependability']) ? 6 + (second(input) === 'G' ? 3 : 0) : 0),
    text: both(
      'Gryffindor made a noise. You can speak up when something feels wrong. What I keep coming back to is the person who is waiting on the thing you said you would do. That\'s Hufflepuff.',
      'Gryffindor ada bunyi. Anda boleh bersuara bila sesuatu rasa tak betul. Yang saya kembali kepadanya ialah orang yang tunggu benda yang anda kata anda akan buat. Itu Hufflepuff.',
    ),
  },
  {
    id: 'consider-s-h',
    role: 'consider',
    keys: ['house'],
    when: (input) => (lead(input) === 'S' && (secondPull(input, 'H') || anyOf(input, ['commitment', 'dependability'])) && anyOf(input, ['determination', 'foresight', 'resourcefulness']) ? 6 + (second(input) === 'H' ? 3 : 0) : 0),
    text: both(
      'I looked at Hufflepuff, because you still feel the person who was counting on your yes. The stronger pull is what you could actually achieve if you take the chance. That\'s Slytherin. The promise didn\'t vanish. It just didn\'t win.',
      'Saya tengok Hufflepuff, sebab anda masih rasa orang yang harapkan ya anda. Tarikan yang lebih kuat ialah apa yang anda boleh capai kalau ambil peluang itu. Itu Slytherin. Janji itu tak hilang. Ia cuma tak menang.',
    ),
  },
  {
    id: 'consider-h-s',
    role: 'consider',
    keys: ['house'],
    when: (input) => (lead(input) === 'H' && secondPull(input, 'S') && anyOf(input, ['commitment', 'dependability']) && anyOf(input, ['determination', 'foresight']) ? 7 : 0),
    text: both(
      'Slytherin made a case. You can see a result that would change things. What you return to is the person already arranging their week around your word. That\'s Hufflepuff.',
      'Slytherin ada hujah. Anda nampak hasil yang boleh ubah keadaan. Yang anda kembali kepadanya ialah orang yang dah susun minggu mereka mengikut kata anda. Itu Hufflepuff.',
    ),
  },
  {
    id: 'consider-r-s',
    role: 'consider',
    keys: ['house'],
    when: (input) => (lead(input) === 'R' && secondPull(input, 'S') && anyOf(input, ['curiosity', 'independent-thinking']) ? 6 : 0),
    text: both(
      'Slytherin asked what the idea was for. A fair question, and you do ask it. You still follow the thought past the useful answer. That pleasure in understanding is Ravenclaw.',
      'Slytherin tanya idea itu untuk apa. Soalan yang adil, dan anda memang tanya. Anda tetap ikut fikiran itu melepasi jawapan yang berguna. Seronok faham itu Ravenclaw.',
    ),
  },
  {
    id: 'consider-s-r',
    role: 'consider',
    keys: ['house'],
    when: (input) => (lead(input) === 'S' && (secondPull(input, 'R') || clear(input, 'SN', 'N')) && anyOf(input, ['determination', 'foresight']) ? 6 + (second(input) === 'R' ? 3 : 0) : 0),
    text: both(
      'Ravenclaw noticed how much you like to understand a thing. You do. What decides it for you is whether that understanding moves the result. That\'s Slytherin.',
      'Ravenclaw perasan anda suka faham sesuatu. Memang. Yang tentukan bagi anda ialah sama ada pemahaman itu gerakkan hasil. Itu Slytherin.',
    ),
  },
  {
    id: 'mix-standard',
    role: 'mix',
    keys: ['decision'],
    when: (input) => (clear(input, 'TF', 'T') ? 5 : 0),
    text: both(
      'When both choices have a point, you look for a reason you could use again. A reason that only works today is not enough for you.',
      'Bila dua-dua pilihan ada sebab, anda cari alasan yang boleh dipakai lagi. Alasan yang hanya sedap hari ini tak cukup untuk anda.',
    ),
  },
  {
    id: 'mix-person',
    role: 'mix',
    keys: ['decision'],
    when: (input) => (clear(input, 'TF', 'F') ? 5 : 0),
    text: both(
      'When both choices have a point, you ask who has to live with the result. A tidy reason is not enough if that person gets left out.',
      'Bila dua-dua pilihan ada sebab, anda tanya siapa yang kena hidup dengan keputusan itu. Alasan yang kemas tak cukup kalau orang itu tertinggal.',
    ),
  },
  {
    id: 'mix-soft',
    role: 'mix',
    keys: ['mixed'],
    when: (input) => (['EI', 'SN', 'TF', 'JP'] as const).some((axis) => {
      const band = input.mbti.axes[axis].band
      return band === 'slight' || band === 'undetermined'
    }) ? 4 : 0,
    text: (input) => {
      const axis = (['TF', 'EI', 'SN', 'JP'] as const).find((item) => {
        const band = input.mbti.axes[item].band
        return band === 'slight' || band === 'undetermined'
      })
      const even = axis ? input.mbti.axes[axis].band === 'undetermined' : false
      if (axis === 'TF') {
        return even
          ? both(
              'On this, the two ways of deciding came out even. A principle pulls you, and so do the people in the situation. I won\'t pretend you\'ve settled it.',
              'Pada yang ini, dua cara membuat keputusan seri. Prinsip tarik anda, orang dalam situasi itu pun tarik. Saya tak berlakon anda dah putuskan.',
            )
          : both(
              'A principle has the lead, but not by much. The people in the situation still change the answer sometimes. I won\'t pretend that\'s a settled habit.',
              'Prinsip ada di depan, tapi tak jauh. Orang dalam situasi itu masih ubah jawapan kadang-kadang. Saya tak berlakon itu tabiat yang dah tetap.',
            )
      }
      if (axis === 'EI') {
        return both(
          'You aren\'t simply the quiet one, or the one who talks. It depends on the room, and you haven\'t locked that into a single habit.',
          'Anda bukan semata-mata orang yang senyap, atau orang yang banyak cakap. Ia bergantung pada bilik, dan anda belum kunci itu sebagai satu tabiat.',
        )
      }
      if (axis === 'SN') {
        return both(
          'Sometimes you want the concrete detail. Sometimes you want the possibility underneath it. I won\'t pretend you\'ve chosen one for every situation.',
          'Kadang-kadang anda nak butiran yang nyata. Kadang-kadang anda nak kemungkinan di bawahnya. Saya tak berlakon anda dah pilih satu untuk setiap situasi.',
        )
      }
      return both(
        'Some days you want the plan settled. Some days you\'d rather see what the day becomes. Both showed up, and neither took the whole of you.',
        'Ada hari anda nak rancangan dah tetap. Ada hari anda lebih suka tengok hari itu jadi apa. Kedua-duanya muncul, dan tiada satu yang ambil keseluruhan diri anda.',
      )
    },
  },
  {
    id: 'mix-agreed',
    role: 'mix',
    keys: ['follow'],
    when: (input) => (input.followUp === 'agreed' ? 5 : 0),
    text: both(
      'When those two pulls were put side by side, you didn\'t change your mind. You kept leaning the same way.',
      'Bila dua tarikan itu diletakkan sebelah-menyebelah, anda tak ubah fikiran. Anda terus condong ke hala yang sama.',
    ),
  },
  {
    id: 'mix-split',
    role: 'mix',
    keys: ['follow'],
    when: (input) => (input.followUp === 'split' ? 5 : 0),
    text: both(
      'Put those two pulls side by side and you don\'t hand me one neat answer. One of them still leads. The other did not become a footnote.',
      'Letak dua tarikan itu sebelah-menyebelah, dan anda tak bagi saya satu jawapan yang kemas. Satu masih di depan. Yang satu lagi bukan nota tepi.',
    ),
  },
  {
    id: 'consider-joint',
    role: 'consider',
    keys: ['house'],
    when: (input) => (input.primary.length > 1 ? 5 : 0),
    text: both(
      'I won\'t pretend one of them stepped aside. You keep choosing in a way that feeds both, and neither house was willing to leave.',
      'Saya tak berlakon salah satu undur. Anda terus pilih dengan cara yang beri makan kepada kedua-duanya, dan tiada rumah yang nak pergi.',
    ),
  },
  {
    id: 'side-yes',
    role: 'side',
    keys: ['plans'],
    when: (input) => (promiseLed(input) ? 12 : 0),
    text: both(
      'A new chance can be genuinely good. You still remember that someone else planned around what you said. You notice both, and you protect the word you gave.',
      'Peluang baru boleh memang baik. Anda masih ingat ada orang yang dah susun jadual dia ikut apa yang anda cakap. Anda nampak kedua-duanya, dan anda jaga kata yang anda dah beri.',
    ),
  },
  {
    id: 'side-direction',
    role: 'side',
    keys: ['plans'],
    when: (input) => (clear(input, 'JP', 'J') ? 4 : 0) + (anyOf(input, ['adaptability', 'foresight']) ? 2 : 0),
    text: both(
      'You like having a clear direction. A day with no shape to it leaves too much unfinished in your head. What matters is a choice you can stand by, not a plan you refuse to touch.',
      'Anda suka ada hala yang jelas. Hari yang tak ada bentuk tinggalkan terlalu banyak yang tergantung dalam kepala. Yang penting pilihan yang anda boleh pertahankan, bukan rancangan yang anda enggan sentuh.',
    ),
  },
  {
    id: 'side-change',
    role: 'side',
    keys: ['plans'],
    when: (input) => (clear(input, 'JP', 'J') && count(input, 'adaptability') >= 1 ? 6 : 0),
    text: both(
      'You like having a clear direction, and you\'re willing to change the plan when you find a good reason. Perhaps what matters isn\'t being right every time, but making a choice you can stand by.',
      'Anda suka ada hala yang jelas, dan anda sanggup ubah rancangan bila ada sebab yang baik. Mungkin yang penting bukan sentiasa betul, tapi pilihan yang anda boleh pertahankan.',
    ),
  },
  {
    id: 'side-curiosity',
    role: 'side',
    keys: ['wonder'],
    when: (input) => (count(input, 'curiosity') >= 2 ? count(input, 'curiosity') + count(input, 'originality') : 0),
    text: both(
      'You can enjoy figuring something out even when you have no plan to use it today. For you, looking for the answer is already worthwhile.',
      'Anda boleh seronok faham sesuatu walaupun hari ini anda tak ada rancangan untuk guna. Bagi anda, mencari jawapan pun dah cukup menyeronokkan.',
    ),
  },
  {
    id: 'side-word',
    role: 'side',
    keys: ['care'],
    when: (input) => (lead(input) === 'G' && secondPull(input, 'H') ? 0 : count(input, 'commitment') * 2 + count(input, 'dependability')),
    text: both(
      'A promise feels real to you when you keep the particular thing, not when you only meant well. People find out they weren\'t left with it alone.',
      'Janji rasa nyata bila anda buat benda yang tertentu itu, bukan bila anda cuma berniat baik. Orang akan tahu mereka tak ditinggalkan dengan benda itu seorang.',
    ),
  },
  {
    id: 'challenge-word',
    role: 'challenge',
    keys: ['growth'],
    when: (input) => (promiseLed(input) ? 8 : 0),
    text: both(
      'There is a cost to this. You can hold a promise so carefully that you don\'t say when the promise itself needs to change. Keeping your word includes telling the truth about it.',
      'Ada harga pada yang ini. Anda boleh pegang janji terlalu ketat sampai anda tak cakap bila janji itu sendiri perlu berubah. Menepati kata termasuk cakap yang benar pasal janji itu.',
    ),
  },
  {
    id: 'challenge-alone',
    role: 'challenge',
    keys: ['growth'],
    when: (input) => (clear(input, 'EI', 'I') && count(input, 'independent-thinking') >= 2 ? 5 : 0),
    text: both(
      'There may be times when you\'re so determined to work something out yourself that you miss what someone else could offer. Being independent doesn\'t mean every decision has to be made alone.',
      'Ada masa anda terlalu nak selesaikan sesuatu sendiri sampai terlepas apa yang orang lain boleh beri. Berdikari bukan bermakna setiap keputusan kena dibuat seorang.',
    ),
  },
  {
    id: 'challenge-open',
    role: 'challenge',
    keys: ['growth'],
    when: (input) => (clear(input, 'SN', 'N') && clear(input, 'JP', 'P') && count(input, 'curiosity') >= 2 ? 5 : 0),
    text: both(
      'The risk is a whole afternoon disappearing while the first idea is still open. Curiosity is a pleasure. It still needs a moment when you decide.',
      'Risikonya satu petang habis sementara idea pertama masih terbuka. Rasa ingin tahu itu seronok. Ia tetap perlukan satu saat bila anda buat keputusan.',
    ),
  },
  {
    id: 'challenge-both',
    role: 'challenge',
    keys: ['growth'],
    when: (input) => (count(input, 'commitment') >= 2 && count(input, 'determination') >= 2 ? 5 : 0),
    text: both(
      'A goal and a promise will not always point the same way. You\'ll feel both. Worth noticing which one you protect when you can\'t keep them equal.',
      'Matlamat dan janji tak selalu tunjuk hala yang sama. Anda akan rasa kedua-duanya. Berbaloi perasan yang mana satu anda jaga bila anda tak boleh kekalkan kedua-duanya sama.',
    ),
  },
  {
    id: 'close-word',
    role: 'close',
    keys: ['ending'],
    when: (input) => (lead(input) === 'G' && promiseLed(input) ? 8 : 0),
    text: both(
      'A private mind, and a word you still keep. Yes. I know which house suits you.',
      'Minda yang sendiri, dan kata yang anda tetap tepati. Ya. Saya dah tahu rumah mana yang sesuai dengan anda.',
    ),
  },
  {
    id: 'close-g',
    role: 'close',
    keys: ['ending'],
    when: (input) => (lead(input) === 'G' ? 4 : 0),
    text: both(
      'A careful mind, and you will act when it matters. Yes. I know which house suits you.',
      'Minda yang teliti, dan anda akan bertindak bila ia penting. Ya. Saya dah tahu rumah mana yang sesuai dengan anda.',
    ),
  },
  {
    id: 'close-r',
    role: 'close',
    keys: ['ending'],
    when: (input) => (lead(input) === 'R' ? 4 : 0),
    text: both(
      'You want to understand a thing properly, and you will not pretend you do too early. Yes. I know which house suits you.',
      'Anda nak faham betul-betul, dan anda tak berlagak dah faham terlalu awal. Ya. Saya dah tahu rumah mana yang sesuai dengan anda.',
    ),
  },
  {
    id: 'close-h',
    role: 'close',
    keys: ['ending'],
    when: (input) => (lead(input) === 'H' ? 4 : 0),
    text: both(
      'You show what matters by doing the particular thing. That was enough for me to decide.',
      'Anda tunjuk apa yang penting dengan buat benda yang tertentu itu. Itu cukup untuk saya putuskan.',
    ),
  },
  {
    id: 'close-s',
    role: 'close',
    keys: ['ending'],
    when: (input) => (lead(input) === 'S' ? 4 : 0),
    text: both(
      'You want the result, and you will look for a way that actually works. Yes. I know which house suits you.',
      'Anda nak hasil itu, dan anda akan cari cara yang benar-benar jalan. Ya. Saya dah tahu rumah mana yang sesuai dengan anda.',
    ),
  },
  {
    id: 'close-joint',
    role: 'close',
    keys: ['ending'],
    when: (input) => (input.primary.length > 1 ? 4 : 0),
    text: both(
      'I will not force one name on you. Both houses kept showing up, and that is the result.',
      'Saya tak akan paksa satu nama. Dua-dua rumah itu terus muncul, dan itu keputusannya.',
    ),
  },
]

function words(text: string): number {
  return text.split(/\s+/).filter(Boolean).length
}

function pick(role: Beat['role'], input: HatInput, used: Set<string>): Beat | null {
  const matches = BEATS
    .filter((beat) => beat.role === role && beat.when(input) > 0 && beat.keys.every((key) => !used.has(key)))
    .sort((left, right) => right.when(input) - left.when(input) || left.id.localeCompare(right.id))
  return matches[0] ?? null
}

function render(beat: Beat, input: HatInput, used: ReadonlySet<string>): Localized {
  return typeof beat.text === 'function' ? beat.text(input, used) : beat.text
}

function take(beat: Beat | null, input: HatInput, used: Set<string>, paragraphs: Localized[]) {
  if (!beat) return
  paragraphs.push(render(beat, input, used))
  for (const key of beat.keys) used.add(key)
}

function houseLine(input: HatInput): Localized {
  if (input.primary.length > 1) {
    const names = houseList(input.primary)
    return both(`${names}.`, `${names}.`)
  }
  const name = input.primary[0] ? HOUSES[input.primary[0]].name : ''
  return both(`${name}!`, `${name}!`)
}

export function composeHat(input: HatInput): Localized[] {
  const used = new Set<string>()
  const paragraphs: Localized[] = []
  take(pick('open', input, used), input, used, paragraphs)
  take(pick('hook', input, used), input, used, paragraphs)
  take(pick('develop', input, used), input, used, paragraphs)
  for (let extra = 0; extra < 2; extra += 1) take(pick('mix', input, used), input, used, paragraphs)
  take(pick('consider', input, used), input, used, paragraphs)
  take(pick('side', input, used), input, used, paragraphs)
  const running = () => paragraphs.reduce((sum, part) => sum + words(part.en), 0)
  if (running() < 120) take(pick('side', input, used), input, used, paragraphs)
  if (running() < 230) take(pick('challenge', input, used), input, used, paragraphs)
  take(pick('close', input, used), input, used, paragraphs)
  paragraphs.push(houseLine(input))
  return paragraphs
}

export function hatWordCount(paragraphs: readonly Localized[], lang: 'en' | 'ms' = 'en'): number {
  return paragraphs.reduce((sum, part) => sum + words(part[lang]), 0)
}
