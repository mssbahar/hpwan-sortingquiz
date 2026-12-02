import type { AnswerId, HouseId, Localized } from '../types.ts'

type Card = { name: Localized; line: Localized }
type Pair = { light: Localized; shadow: Localized }
type Note = { title: Localized; line: Localized }

export const REVEAL: Record<HouseId, { keywords: Localized[]; statement: Localized }> = {
  G: {
    keywords: [
      { en: 'Courage', ms: 'Keberanian' },
      { en: 'Initiative', ms: 'Inisiatif' },
      { en: 'Conviction', ms: 'Pendirian' },
    ],
    statement: {
      en: 'You would rather begin than wait for a perfect plan.',
      ms: 'Anda lebih selesa mula daripada menunggu rancangan yang sempurna.',
    },
  },
  R: {
    keywords: [
      { en: 'Curiosity', ms: 'Rasa ingin tahu' },
      { en: 'Insight', ms: 'Pemahaman' },
      { en: 'Independence', ms: 'Berdikari' },
    ],
    statement: {
      en: 'You want to understand something before you commit to it.',
      ms: 'Anda mahu faham sesuatu dahulu sebelum membuat keputusan.',
    },
  },
  H: {
    keywords: [
      { en: 'Loyalty', ms: 'Kesetiaan' },
      { en: 'Fairness', ms: 'Keadilan' },
      { en: 'Patience', ms: 'Kesabaran' },
    ],
    statement: {
      en: 'You keep going because you said you would.',
      ms: 'Anda teruskan kerana anda sudah berjanji.',
    },
  },
  S: {
    keywords: [
      { en: 'Foresight', ms: 'Pandangan jauh' },
      { en: 'Strategy', ms: 'Strategi' },
      { en: 'Ambition', ms: 'Cita-cita' },
    ],
    statement: {
      en: 'You choose the path that serves a longer aim.',
      ms: 'Anda pilih jalan yang menyokong matlamat yang lebih jauh.',
    },
  },
}

export const DNA: Record<string, { archetype: Localized; text: Localized }> = {
  GR: {
    archetype: { en: 'The Courageous Explorer', ms: 'Si Peneroka Yang Berani' },
    text: {
      en: 'Courage starts you moving. Curiosity then asks what you have stepped into. The two can make a brave choice more precise.',
      ms: 'Keberanian menggerakkan anda. Rasa ingin tahu kemudian bertanya apa yang sedang dihadapi. Kedua-duanya boleh buat pilihan yang berani lebih tepat.',
    },
  },
  GH: {
    archetype: { en: 'The Compassionate Protector', ms: 'Si Pelindung Yang Prihatin' },
    text: {
      en: 'You may start the hard thing and still stay for the people counting on you. Boldness, here, often looks like loyalty.',
      ms: 'Anda mungkin mulakan perkara sukar dan tetap kekal untuk orang yang bergantung pada anda. Keberanian di sini sering nampak seperti kesetiaan.',
    },
  },
  GS: {
    archetype: { en: 'The Determined Leader', ms: 'Si Pemimpin Yang Bertekad' },
    text: {
      en: 'You may act before the path is clear, but the action usually has a destination. Nerve is rarely spent at random.',
      ms: 'Anda mungkin bertindak sebelum jalan jelas, tetapi tindakan itu biasanya ada destinasi. Keberanian jarang digunakan secara rawak.',
    },
  },
  RG: {
    archetype: { en: 'The Adventurous Innovator', ms: 'Si Pencipta Yang Berani Mencuba' },
    text: {
      en: 'You want to understand enough, then you are willing to try the idea. Curiosity here has a door, not only a waiting room.',
      ms: 'Anda mahu cukup faham, kemudian sanggup cuba idea itu. Rasa ingin tahu di sini ada pintu, bukan sekadar menunggu.',
    },
  },
  RH: {
    archetype: { en: 'The Thoughtful Companion', ms: 'Si Teman Yang Prihatin' },
    text: {
      en: 'You want the reasoning to be sound, and you also ask whether it is fair to the people involved.',
      ms: 'Anda mahu alasan yang kukuh, dan anda juga tanya sama ada ia adil untuk orang yang terlibat.',
    },
  },
  RS: {
    archetype: { en: 'The Visionary Planner', ms: 'Si Perancang Yang Berwawasan' },
    text: {
      en: 'You study a situation, then ask what that understanding can build. Insight, for you, often wants a destination.',
      ms: 'Anda kaji keadaan, kemudian tanya apa yang boleh dibina dari kefahaman itu. Bagi anda, pemahaman sering mahukan destinasi.',
    },
  },
  HG: {
    archetype: { en: 'The Courageous Supporter', ms: 'Si Penyokong Yang Berani' },
    text: {
      en: 'You care about promises, and you may also speak when staying quiet would be easier. Loyalty here has a voice.',
      ms: 'Anda peduli pada janji, dan anda juga mungkin bersuara bila berdiam diri lebih mudah. Kesetiaan di sini ada suara.',
    },
  },
  HR: {
    archetype: { en: 'The Understanding Observer', ms: 'Si Pemerhati Yang Faham' },
    text: {
      en: 'You listen first, then want the reason behind what you heard. Care, in your answers, comes with attention.',
      ms: 'Anda dengar dahulu, kemudian mahu tahu sebab di sebalik apa yang didengar. Keprihatinan dalam jawapan anda datang bersama perhatian.',
    },
  },
  HS: {
    archetype: { en: 'The Dedicated Achiever', ms: 'Si Pencapai Yang Tekun' },
    text: {
      en: 'You keep commitments and still think about where they lead. Your steadiness is rarely without a direction.',
      ms: 'Anda jaga komitmen dan tetap fikir ke mana ia membawa. Ketekunan anda jarang tanpa hala tuju.',
    },
  },
  SG: {
    archetype: { en: 'The Bold Strategist', ms: 'Si Strategi Yang Berani' },
    text: {
      en: 'You think ahead, then you are willing to move before every risk is gone. The plan wants a first step.',
      ms: 'Anda fikir ke hadapan, kemudian sanggup bergerak sebelum semua risiko hilang. Rancangan itu mahukan langkah pertama.',
    },
  },
  SR: {
    archetype: { en: 'The Strategic Thinker', ms: 'Si Pemikir Strategik' },
    text: {
      en: 'You observe, form your own view, and then aim that view at a goal. Ambition here is studied, not loud.',
      ms: 'Anda perhatikan, buat pandangan sendiri, kemudian halakan pandangan itu kepada matlamat. Cita-cita di sini dikaji, bukan dilaungkan.',
    },
  },
  SH: {
    archetype: { en: 'The Purposeful Ally', ms: 'Si Sekutu Yang Ada Tujuan' },
    text: {
      en: 'You plan for a later result and still count the people that result will touch. The goal has company.',
      ms: 'Anda merancang untuk hasil kemudian dan tetap kira orang yang akan terjejas. Matlamat itu ada teman.',
    },
  },
}

const card = (enName: string, msName: string, en: string, ms: string): Card => ({
  name: { en: enName, ms: msName },
  line: { en, ms },
})

export const POWERS: Record<string, Record<AnswerId, Card>> = {
  Q01: {
    A: card('Trial by Doing', 'Uji Dengan Buat', 'You learn the unknown by stepping into it.', 'Anda belajar yang tidak diketahui dengan melangkah masuk.'),
    B: card('Quiet Read', 'Baca Senyap', 'You look before you spend your effort.', 'Anda perhatikan dahulu sebelum menggunakan tenaga.'),
    C: card('Patient Path', 'Jalan Sabar', 'You move one careful step at a time.', 'Anda bergerak satu langkah yang berhati-hati.'),
    D: card('Clean Route', 'Jalan Kemas', 'You choose the path that wastes the least.', 'Anda pilih jalan yang paling kurang membazir.'),
  },
  Q06: {
    A: card('Quick Rebound', 'Bangkit Semula', 'A broken plan sends you straight into motion.', 'Rancangan yang gagal terus menggerakkan anda.'),
    B: card('Cause Finder', 'Pencari Punca', 'You want the reason before the next move.', 'Anda mahu tahu sebabnya sebelum langkah seterusnya.'),
    C: card('Steady Hands', 'Tangan Tenang', 'You check the people before the new plan.', 'Anda periksa orang dahulu sebelum rancangan baharu.'),
    D: card('Rebuild', 'Susun Semula', 'You make a new route from what remains.', 'Anda bina laluan baharu dari apa yang tinggal.'),
  },
  Q10: {
    A: card('Courage Gift', 'Hadiah Semangat', 'You help by lending someone your nerve.', 'Anda bantu dengan berkongsi keberanian anda.'),
    B: card('New Angle', 'Sudut Baharu', 'You help by changing how the problem looks.', 'Anda bantu dengan mengubah cara masalah dilihat.'),
    C: card('Open Door', 'Pintu Terbuka', 'You stay and listen before you offer a fix.', 'Anda kekal mendengar sebelum memberi penyelesaian.'),
    D: card('Next Step', 'Langkah Seterusnya', 'You help by making the problem movable.', 'Anda bantu dengan membuat masalah itu boleh digerakkan.'),
  },
  Q12: {
    A: card('Inner Proof', 'Bukti Diri', 'You continue to prove the setback wrong.', 'Anda teruskan untuk buktikan halangan itu salah.'),
    B: card('Better Way', 'Cara Lebih Baik', 'You continue because a better way might exist.', 'Anda teruskan kerana mungkin ada cara yang lebih baik.'),
    C: card('Kept Promise', 'Janji Dijaga', 'You continue because you already said you would.', 'Anda teruskan kerana anda sudah berjanji.'),
    D: card('Far Goal', 'Matlamat Jauh', 'You continue because the larger aim still stands.', 'Anda teruskan kerana matlamat yang lebih besar masih ada.'),
  },
}

const side = (enL: string, msL: string, enS: string, msS: string): Pair => ({
  light: { en: enL, ms: msL },
  shadow: { en: enS, ms: msS },
})

export const SIDES: Record<string, Record<AnswerId, Pair>> = {
  Q13: {
    A: side('You trust your own conviction.', 'Anda percaya pada pendirian sendiri.', 'You may decide before other views arrive.', 'Anda mungkin putuskan sebelum pandangan lain tiba.'),
    B: side('You decide from your own research.', 'Anda buat keputusan dari kajian sendiri.', 'You may keep searching after it is time to choose.', 'Anda mungkin terus mencari walaupun sudah masa untuk pilih.'),
    C: side('You weigh the people involved.', 'Anda pertimbangkan orang yang terlibat.', 'You may delay a choice to keep everyone comfortable.', 'Anda mungkin lambatkan pilihan untuk jaga keselesaan semua.'),
    D: side('You look past the present feeling.', 'Anda lihat melepasi rasa sekarang.', 'A long aim may hide an unplanned chance.', 'Matlamat jauh mungkin sorok peluang yang tidak dirancang.'),
  },
  Q02: {
    A: side('You offer a direction when a group stalls.', 'Anda beri hala tuju bila kumpulan terhenti.', 'You may move the room before everyone is ready.', 'Anda mungkin gerakkan bilik sebelum semua orang sedia.'),
    B: side('You notice the view other people missed.', 'Anda perasan pandangan yang orang lain terlepas.', 'A new angle may arrive after a decision was needed.', 'Sudut baharu mungkin tiba selepas keputusan diperlukan.'),
    C: side('You look for ground more than one person can accept.', 'Anda cari titik yang ramai boleh terima.', 'Keeping the peace may soften a needed decision.', 'Menjaga hubungan boleh lembutkan keputusan yang perlu.'),
    D: side('You compare options for a useful result.', 'Anda bandingkan pilihan untuk hasil yang berguna.', 'Usefulness may crowd out a slower, fairer path.', 'Kegunaan mungkin menolak jalan yang lebih perlahan dan adil.'),
  },
  Q06: {
    A: side('You find another way forward quickly.', 'Anda cepat cari jalan lain ke hadapan.', 'Speed may skip the moment people need to understand.', 'Kelajuan mungkin langkau masa orang perlu faham.'),
    B: side('You want to know what went wrong.', 'Anda mahu tahu apa yang tidak kena.', 'Understanding the cause may delay the needed move.', 'Memahami punca mungkin lambatkan langkah yang perlu.'),
    C: side('You look after the people in the mess.', 'Anda jaga orang dalam kekacauan itu.', 'Care for others may leave your own worry unspoken.', 'Prihatin pada orang lain mungkin sorok risau anda sendiri.'),
    D: side('You rebuild from what is still available.', 'Anda bina semula dari apa yang masih ada.', 'The next plan may arrive before people have breathed.', 'Rancangan seterusnya mungkin tiba sebelum orang sempat bernafas.'),
  },
  Q08: {
    A: side('You will try a chance that feels worth living.', 'Anda cuba peluang yang rasa berbaloi.', 'A worthy risk may still be taken too quickly.', 'Risiko yang berbaloi tetap boleh diambil terlalu cepat.'),
    B: side('You ask whether you know enough.', 'Anda tanya sama ada anda cukup tahu.', 'Waiting for certainty may close a real door.', 'Menunggu kepastian mungkin tutup pintu yang nyata.'),
    C: side('You check the promises you already hold.', 'Anda semak janji yang sudah ada.', 'Old duties may hide a fitting new chance.', 'Tanggungjawab lama mungkin sorok peluang baharu yang sesuai.'),
    D: side('You ask if the chance serves a long aim.', 'Anda tanya sama ada peluang itu sokong matlamat jauh.', 'A useful future may ignore a meaningful detour.', 'Masa depan yang berguna mungkin abaikan lencongan yang bermakna.'),
  },
}

export const OBSERVATIONS: Record<string, Record<AnswerId, Note>> = {
  Q13: {
    A: { title: { en: 'Making decisions', ms: 'Membuat keputusan' }, line: { en: 'When it matters, you may trust your own instinct before outside advice.', ms: 'Bila ia penting, anda mungkin percaya naluri sendiri sebelum nasihat orang lain.' } },
    B: { title: { en: 'Making decisions', ms: 'Membuat keputusan' }, line: { en: 'You may want your own research before a personal decision feels settled.', ms: 'Anda mungkin mahu kajian sendiri sebelum keputusan peribadi rasa selesai.' } },
    C: { title: { en: 'Making decisions', ms: 'Membuat keputusan' }, line: { en: 'A personal choice may still include the people who will feel it.', ms: 'Pilihan peribadi mungkin tetap ambil kira orang yang akan merasainya.' } },
    D: { title: { en: 'Making decisions', ms: 'Membuat keputusan' }, line: { en: 'You may judge a decision by where it leads, not only how it feels.', ms: 'Anda mungkin nilai keputusan dari ke mana ia membawa, bukan hanya rasanya.' } },
  },
  Q02: {
    A: { title: { en: 'Working in a group', ms: 'Bekerja dalam kumpulan' }, line: { en: 'In a stuck group, you may be the one who suggests a direction.', ms: 'Dalam kumpulan yang terhenti, anda mungkin orang yang cadangkan hala tuju.' } },
    B: { title: { en: 'Working in a group', ms: 'Bekerja dalam kumpulan' }, line: { en: 'You may help a group by naming the view nobody else mentioned.', ms: 'Anda mungkin bantu kumpulan dengan sebut pandangan yang orang lain tak sebut.' } },
    C: { title: { en: 'Working in a group', ms: 'Bekerja dalam kumpulan' }, line: { en: 'You may listen around the table before you look for common ground.', ms: 'Anda mungkin dengar sekeliling meja dahulu sebelum cari titik persamaan.' } },
    D: { title: { en: 'Working in a group', ms: 'Bekerja dalam kumpulan' }, line: { en: 'You may push a group toward the option with the better outcome.', ms: 'Anda mungkin bawa kumpulan ke pilihan yang hasilnya lebih baik.' } },
  },
  Q06: {
    A: { title: { en: 'When plans change', ms: 'Bila rancangan berubah' }, line: { en: 'If a plan collapses, your first move may be to act, not to freeze.', ms: 'Jika rancangan gagal, langkah pertama anda mungkin bertindak, bukan terpaku.' } },
    B: { title: { en: 'When plans change', ms: 'Bila rancangan berubah' }, line: { en: 'When a plan fails, you may need to understand the break before you rebuild.', ms: 'Bila rancangan gagal, anda mungkin perlu faham puncanya sebelum bina semula.' } },
    C: { title: { en: 'When plans change', ms: 'Bila rancangan berubah' }, line: { en: 'A sudden change may send you first toward the people caught in it.', ms: 'Perubahan mengejut mungkin hantar anda dahulu kepada orang yang terkesan.' } },
    D: { title: { en: 'When plans change', ms: 'Bila rancangan berubah' }, line: { en: 'You may answer a broken plan by rearranging what you still have.', ms: 'Anda mungkin jawab rancangan yang gagal dengan susun semula apa yang masih ada.' } },
  },
  Q10: {
    A: { title: { en: 'Supporting others', ms: 'Menyokong orang lain' }, line: { en: 'A friend in trouble may receive your encouragement to face it.', ms: 'Rakan yang susah mungkin terima semangat anda untuk menghadapinya.' } },
    B: { title: { en: 'Supporting others', ms: 'Menyokong orang lain' }, line: { en: 'You may support someone by helping them see the problem differently.', ms: 'Anda mungkin sokong seseorang dengan bantu dia nampak masalah dari sudut lain.' } },
    C: { title: { en: 'Supporting others', ms: 'Menyokong orang lain' }, line: { en: 'Your support may look like time and listening before any advice.', ms: 'Sokongan anda mungkin nampak sebagai masa dan mendengar sebelum nasihat.' } },
    D: { title: { en: 'Supporting others', ms: 'Menyokong orang lain' }, line: { en: 'You may support a friend by laying out practical next steps.', ms: 'Anda mungkin sokong rakan dengan bentangkan langkah praktikal seterusnya.' } },
  },
  Q03: {
    A: { title: { en: 'Pursuing a goal', ms: 'Mengejar matlamat' }, line: { en: 'A goal may matter most when it proves you can pass an old limit.', ms: 'Matlamat mungkin paling penting bila ia buktikan anda boleh lepasi had lama.' } },
    B: { title: { en: 'Pursuing a goal', ms: 'Mengejar matlamat' }, line: { en: 'You may chase the satisfaction of finally understanding something difficult.', ms: 'Anda mungkin kejar kepuasan bila akhirnya faham sesuatu yang sukar.' } },
    C: { title: { en: 'Pursuing a goal', ms: 'Mengejar matlamat' }, line: { en: 'Finishing what others relied on may feel like the real achievement.', ms: 'Menyiapkan apa yang orang harapkan mungkin rasa seperti pencapaian sebenar.' } },
    D: { title: { en: 'Pursuing a goal', ms: 'Mengejar matlamat' }, line: { en: 'A long personal aim may be what makes the ordinary effort worth it.', ms: 'Matlamat peribadi yang lama mungkin buat usaha biasa itu berbaloi.' } },
  },
}

export const POWER_QUESTIONS = ['Q01', 'Q06', 'Q10', 'Q12'] as const
export const SIDE_QUESTIONS = ['Q13', 'Q02', 'Q06', 'Q08'] as const
export const OBSERVE_QUESTIONS = ['Q13', 'Q02', 'Q06', 'Q10', 'Q03'] as const

export const LETTER_MOMENT: Record<AnswerId, Localized> = {
  A: {
    en: 'When a plan falls apart, you move before you freeze.',
    ms: 'Bila rancangan gagal, anda bergerak dahulu sebelum sempat terpaku.',
  },
  B: {
    en: 'When a plan fails, you want the reason before you rebuild.',
    ms: 'Bila rancangan gagal, anda mahu tahu puncanya sebelum bina semula.',
  },
  C: {
    en: 'When a plan breaks, you turn first toward the people caught in it.',
    ms: 'Bila rancangan pecah, anda berpaling dahulu kepada orang yang terkesan.',
  },
  D: {
    en: 'When a plan fails, you rebuild from what is still in your hands.',
    ms: 'Bila rancangan gagal, anda susun semula apa yang masih ada di tangan.',
  },
}

export function letterFor(
  house: HouseId,
  secondaryName: string | null,
  moment: string,
  lang: 'en' | 'ms',
): string {
  const beside =
    secondaryName == null
      ? ''
      : lang === 'ms'
        ? {
            G: ` ${secondaryName} ada dalam pilihan yang sama, dan ia membentuk ke mana anda melangkah.`,
            R: ` ${secondaryName} ada dalam pilihan yang sama, dan ia beri arah pada soalan anda.`,
            H: ` ${secondaryName} ada dalam pilihan yang sama, dan ia beri arah pada kesetiaan anda.`,
            S: ` ${secondaryName} berjalan di sisi matlamat itu.`,
          }[house]
        : {
            G: ` ${secondaryName} is in those same choices, and it shapes where you decide to step.`,
            R: ` ${secondaryName} is in those same choices, and it gives your questions a direction.`,
            H: ` ${secondaryName} is in those same choices, and it gives your loyalty a direction.`,
            S: ` ${secondaryName} walks beside that aim.`,
          }[house]
  const seen = moment ? ` ${moment}` : ''
  const letters: Record<HouseId, Record<'en' | 'ms', string>> = {
    G: {
      en: `I have sat with the choices you made. You would rather begin than wait for a perfect plan.${beside}${seen} That nerve is useful, though it can leave behind someone who needed a quieter moment before they could follow. You do not have to spend your courage at every door. Keep a little for the door that truly needs it.`,
      ms: `Saya sudah duduk dengan pilihan yang anda buat. Anda lebih selesa mula daripada menunggu rancangan yang sempurna.${beside}${seen} Keberanian itu berguna, tapi ia boleh tinggalkan orang yang perlukan seketika lebih tenang sebelum mereka boleh ikut. Anda tidak perlu guna keberanian pada setiap pintu. Simpan sedikit untuk pintu yang benar-benar memerlukannya. Pintu yang betul biasanya tak banyak, dan anda akan kenal bila ia tiba.`,
    },
    R: {
      en: `I have sat with the choices you made. You want to understand a situation before you give yourself to it.${beside}${seen} A missed detail matters to you more than a quick answer. What you may not notice is the moment you already know enough. Understanding is a gift. It becomes a waiting room only if you never step through the door.`,
      ms: `Saya sudah duduk dengan pilihan yang anda buat. Anda mahu faham sesuatu keadaan sebelum menyerahkan diri kepadanya.${beside}${seen} Butiran yang terlepas lebih penting bagi anda daripada jawapan yang cepat. Perkara yang mungkin anda tak nampak ialah saat anda sudah cukup tahu. Kefahaman adalah hadiah. Ia jadi ruang menunggu hanya jika anda tak pernah keluar dari pintu itu. Pintu itu tak perlu sempurna untuk dilangkah.`,
    },
    H: {
      en: `I have sat with the choices you made. You show up for people, and for the promises you have already made.${beside}${seen} Fairness and a kept word seem to weigh more than a dramatic win. What you may not notice is your own limit. That limit is part of the promise, not a failure of it. Being reliable does not require you to disappear.`,
      ms: `Saya sudah duduk dengan pilihan yang anda buat. Anda hadir untuk orang lain, dan untuk janji yang sudah anda beri.${beside}${seen} Keadilan dan kata yang ditepati nampaknya lebih berat daripada kemenangan yang dramatik. Perkara yang mungkin anda tak nampak ialah had diri anda. Had itu sebahagian daripada janji, bukan kegagalannya. Boleh diharapkan tidak menghendaki anda hilang. Orang lain tetap ada, walaupun anda berehat seketika.`,
    },
    S: {
      en: `I have sat with the choices you made. You look a few steps ahead, and you prefer the path that serves a longer aim.${beside}${seen} You judge a choice by where it leads, and you use what is already in your hands. What you may not notice is the person that plan was meant to matter to. The aim is already yours. Leave room for the moment when a person, not the plan, is the point.`,
      ms: `Saya sudah duduk dengan pilihan yang anda buat. Anda melihat beberapa langkah ke hadapan, dan anda pilih jalan yang menyokong matlamat yang lebih jauh.${beside}${seen} Anda nilai pilihan dari ke mana ia membawa, dan anda guna apa yang sudah ada di tangan. Perkara yang mungkin anda tak nampak ialah orang yang sepatutnya jadi sebab rancangan itu. Hala tuju sudah milik anda. Beri ruang untuk saat di mana orang, bukan rancangan, yang menjadi intinya.`,
    },
  }
  return letters[house][lang]
}

export function jointLetter(names: string, moment: string, lang: 'en' | 'ms'): string {
  const seen = moment ? ` ${moment}` : ''
  return lang === 'ms'
    ? `Saya sudah duduk dengan pilihan yang anda buat. Ia tak mahu saya simpan satu house dan ketepikan yang lain. ${names} berdiri seiring.${seen} Anda mungkin mula, faham, kekal, atau merancang, mengikut saat itu. Perkara yang mungkin anda tak nampak ialah rasa yang satu cara mesti jadi diri sebenar, dan yang lain satu kesilapan. Bukan begitu. Perhatikan bila setiap cara itu membantu, dan bila ia sudah pergi terlalu jauh. Tiada satu pun yang perlu dibuang.`
    : `I have sat with the choices you made. They would not let me keep one house and set the others aside. ${names} stand together.${seen} You may begin, understand, stay, or plan, depending on the moment. What you may not notice is the feeling that one of these ways must be the real you, and the rest a mistake. It is not. Notice when each way helps, and when it has already gone far enough.`
}
