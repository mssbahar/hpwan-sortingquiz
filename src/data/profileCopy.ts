import type { AnswerId, HouseId, Localized } from '../types.ts'

type Block = {
  core: Localized
  drive: Localized
  mind: Localized
  strengths: Localized
  blind: Localized
  social: Localized
  pressure: Localized
  best: Localized
  closing: Localized
}

export const HOUSE_PROFILE: Record<HouseId, Block> = {
  G: {
    core: {
      en: 'Your answers suggest you trust a clear conviction and would rather begin than wait for a perfect plan. You may value courage as a habit: speaking up, taking the open chance, and staying with a challenge once it matters to you.',
      ms: 'Jawapan anda menunjukkan anda percaya pada pendirian yang jelas dan lebih selesa mula daripada menunggu rancangan yang sempurna. Keberanian bagi anda mungkin satu kebiasaan: bersuara, ambil peluang yang ada, dan kekal dengan cabaran yang penting.',
    },
    drive: {
      en: 'You may feel most satisfied when you prove to yourself that a hard thing can be faced. Progress, a fresh challenge, and the sense that your effort changed the situation can keep you going longer than comfort does.',
      ms: 'Anda mungkin paling puas bila berjaya buktikan pada diri sendiri yang perkara sukar boleh dihadapi. Kemajuan, cabaran baharu, dan rasa usaha anda mengubah keadaan boleh buat anda teruskan lebih lama daripada keselesaan.',
    },
    mind: {
      en: 'Your answers suggest you decide by testing the path, not by collecting every fact first. Uncertainty may feel like a reason to move. A new piece of information can change your course, but you might still want to act while you learn.',
      ms: 'Jawapan anda menunjukkan anda buat keputusan dengan mencuba jalan itu, bukan tunggu semua maklumat lengkap. Ketidakpastian mungkin jadi sebab untuk bertindak. Maklumat baharu boleh ubah hala tuju, tetapi anda tetap mahu bergerak sambil belajar.',
    },
    strengths: {
      en: 'You may be useful when a group is stuck, because someone has to take the first step. In daily life this can look like starting the hard conversation, volunteering, or keeping momentum after a setback.',
      ms: 'Anda mungkin berguna bila kumpulan terhenti, sebab seseorang perlu ambil langkah pertama. Dalam hidup seharian, ini nampak bila anda mulakan perbualan sukar, tampil sendiri, atau kekalkan momentum selepas sesuatu tidak menjadi.',
    },
    blind: {
      en: 'The same willingness to move can become less helpful if you start before other people are ready. A strong conviction may also leave less room for a late idea, and momentum can run ahead of the plan.',
      ms: 'Kesediaan untuk bertindak boleh jadi kurang membantu jika anda mula sebelum orang lain bersedia. Pendirian yang kuat juga boleh kurangkan ruang untuk idea yang datang kemudian, dan momentum boleh mendahului perancangan.',
    },
    social: {
      en: 'You may speak directly and encourage other people to move with you. Disagreement might not scare you, though you can still miss how fast your certainty lands on someone else.',
      ms: 'Anda mungkin berkata terus dan ajak orang lain bergerak bersama. Perselisihan mungkin tidak menakutkan anda, tetapi anda boleh terlepas betapa laju kepastian anda sampai pada orang lain.',
    },
    pressure: {
      en: 'When a plan breaks, your first instinct may be to find another way forward quickly. That can steady a crisis. It can also skip the moment when people still need to understand what went wrong.',
      ms: 'Bila rancangan tidak menjadi, naluri pertama anda mungkin cari jalan lain dengan cepat. Itu boleh tenangkan situasi. Ia juga boleh langkau masa orang lain masih perlu faham apa yang tidak kena.',
    },
    best: {
      en: 'You might feel most engaged where there is a real challenge, room to take initiative, and people who will move once a direction is clear.',
      ms: 'Anda mungkin paling bersemangat di tempat yang ada cabaran sebenar, ruang untuk ambil inisiatif, dan orang yang sedia bergerak bila hala tuju sudah jelas.',
    },
    closing: {
      en: 'Your answers suggest courage is already one of your tools. You may not need to use it on every door. Choosing where to spend it can make the bold step count for more.',
      ms: 'Jawapan anda menunjukkan keberanian sudah jadi salah satu alat anda. Anda tidak perlu gunakannya pada setiap pintu. Memilih bila ia digunakan boleh buat langkah itu lebih bermakna.',
    },
  },
  R: {
    core: {
      en: 'Your answers suggest you want to understand a situation before you commit to it. You may trust your own reading of the facts, notice what other people skip, and feel settled once you know how something works.',
      ms: 'Jawapan anda menunjukkan anda mahu faham sesuatu dahulu sebelum komited. Anda mungkin percaya pada bacaan sendiri, perasan perkara yang orang lain terlepas, dan rasa lebih tenang bila sudah tahu bagaimana ia berfungsi.',
    },
    drive: {
      en: 'A hard problem, a new idea, or the pleasure of figuring something out may keep you interested. You might persevere less for applause and more because the question itself has not let you go.',
      ms: 'Masalah yang sukar, idea baharu, atau rasa puas bila berjaya faham sesuatu mungkin buat anda terus berminat. Anda mungkin bertahan bukan kerana pujian, tetapi kerana soalan itu masih belum selesai.',
    },
    mind: {
      en: 'You may solve problems by looking for the pattern underneath. Decisions can wait until the reasoning feels sound. Uncertainty may push you to ask another question, and a different view is often welcome if it is well argued.',
      ms: 'Anda mungkin selesaikan masalah dengan cari corak di sebaliknya. Keputusan boleh menunggu sampai alasan itu rasa kukuh. Ketidakpastian mungkin buat anda tanya lagi, dan pandangan lain dialu-alukan jika ada asas.',
    },
    strengths: {
      en: 'In everyday situations you may help a group see an option it had missed. Your independent judgement can stop a rushed decision, and your curiosity can turn a vague problem into something people can actually discuss.',
      ms: 'Dalam situasi harian, anda mungkin bantu kumpulan nampak pilihan yang terlepas. Pertimbangan sendiri boleh hentikan keputusan yang terburu-buru, dan rasa ingin tahu boleh jadikan masalah yang kabur lebih jelas untuk dibincang.',
    },
    blind: {
      en: 'The wish to understand can become less helpful when a decision is already due. You might also seem distant while you are still thinking, and a new question can pull you away from a promise you have already made.',
      ms: 'Keinginan untuk faham boleh jadi kurang membantu bila keputusan sudah perlu dibuat. Anda juga mungkin nampak senyap semasa masih berfikir, dan soalan baharu boleh alihkan perhatian daripada janji yang sudah dibuat.',
    },
    social: {
      en: 'You may contribute by offering a different angle rather than by taking charge. Disagreement can interest you if there is a reason behind it. Support, for you, might sound like helping someone see the problem more clearly.',
      ms: 'Anda mungkin menyumbang dengan beri sudut lain, bukan dengan ambil alih. Perselisihan boleh menarik minat anda jika ada sebab di belakangnya. Sokongan bagi anda mungkin bermaksud bantu orang nampak masalah dengan lebih jelas.',
    },
    pressure: {
      en: 'When something fails, you may want to know why before you choose the next step. That can prevent a repeat. Under real time pressure, the search for a full explanation might delay the move that is needed now.',
      ms: 'Bila sesuatu gagal, anda mungkin mahu tahu sebabnya dahulu. Itu boleh elak ia berulang. Bila masa sempit, mencari penjelasan yang lengkap boleh lambatkan langkah yang sebenarnya diperlukan sekarang.',
    },
    best: {
      en: 'You might do your best work where ideas can be explored, questions are allowed, and nobody expects you to pretend you understand before you do.',
      ms: 'Anda mungkin paling menyerlah di tempat idea boleh diteroka, soalan dibenarkan, dan tiada siapa mengharapkan anda berpura-pura faham sebelum benar-benar faham.',
    },
    closing: {
      en: 'Your answers suggest understanding matters deeply to you. You may also need a moment when “enough is known” becomes a decision, not another question.',
      ms: 'Jawapan anda menunjukkan kefahaman sangat penting bagi anda. Anda juga mungkin perlukan saat di mana “sudah cukup tahu” menjadi satu keputusan, bukan satu lagi soalan.',
    },
  },
  H: {
    core: {
      en: 'Your answers suggest you show up for people and for promises. You may look for what feels fair, listen before you push, and keep going because you said you would, not because someone is watching.',
      ms: 'Jawapan anda menunjukkan anda hadir untuk orang lain dan untuk janji. Anda mungkin cari yang adil, dengar dahulu sebelum mendesak, dan teruskan kerana anda sudah kata akan buat, bukan kerana orang sedang memerhati.',
    },
    drive: {
      en: 'Trust, a finished commitment, and the feeling that other people were not left behind may matter more to you than a dramatic win. Steady progress can be enough reason to continue.',
      ms: 'Kepercayaan, janji yang ditunaikan, dan rasa orang lain tidak ditinggalkan mungkin lebih penting daripada kemenangan yang dramatik. Kemajuan yang konsisten boleh jadi sebab yang cukup untuk teruskan.',
    },
    mind: {
      en: 'You may decide by asking who is affected and whether the choice fits the responsibilities you already hold. New information is useful when it changes what is fair. Uncertainty might make you slower, not absent.',
      ms: 'Anda mungkin buat keputusan dengan fikir siapa yang terjejas dan sama ada pilihan itu sesuai dengan tanggungjawab yang sudah ada. Maklumat baharu berguna bila ia mengubah apa yang adil. Ketidakpastian mungkin buat anda lebih perlahan, bukan hilang.',
    },
    strengths: {
      en: 'People may rely on you when a task has to be finished properly. In a group, your patience can keep everyone included, and your sense of fairness can stop a quick decision from leaving someone out.',
      ms: 'Orang mungkin bergantung pada anda bila kerja perlu disiapkan dengan betul. Dalam kumpulan, kesabaran anda boleh pastikan semua orang terlibat, dan rasa adil anda boleh elak keputusan pantas yang meninggalkan seseorang.',
    },
    blind: {
      en: 'Putting other people first can become less helpful if your own limit disappears. Keeping the peace may also delay a necessary decision, and loyalty can make a change of course feel harder than it needs to be.',
      ms: 'Meletakkan orang lain dahulu boleh jadi kurang membantu jika had diri anda hilang. Menjaga hubungan baik juga boleh lambatkan keputusan yang perlu, dan kesetiaan boleh buat pertukaran hala tuju rasa lebih sukar daripada sepatutnya.',
    },
    social: {
      en: 'You may listen first and look for ground that more than one person can accept. In a disagreement you might rather repair the relationship than win the point. Your support often looks like time, not advice.',
      ms: 'Anda mungkin dengar dahulu dan cari titik yang boleh diterima lebih daripada seorang. Dalam perselisihan, anda mungkin lebih mahu jaga hubungan daripada menang hujah. Sokongan anda sering nampak sebagai masa, bukan nasihat.',
    },
    pressure: {
      en: 'When plans change, you may check that the people involved are coping before you rebuild the plan. That care is real. Under pressure it can also leave you carrying more of the worry than you say aloud.',
      ms: 'Bila rancangan berubah, anda mungkin pastikan orang yang terlibat masih boleh hadapi keadaan sebelum susun semula rancangan. Keprihatinan itu nyata. Ketika tertekan, anda juga boleh tanggung risau lebih banyak daripada yang dizahirkan.',
    },
    best: {
      en: 'You might feel most like yourself where people trust one another, work is shared fairly, and effort over time is noticed.',
      ms: 'Anda mungkin rasa paling seperti diri sendiri di tempat orang saling percaya, kerja dikongsi dengan adil, dan usaha yang konsisten dihargai.',
    },
    closing: {
      en: 'Your answers suggest reliability is a real strength. You may also need to treat your own limit as part of the promise, not as a failure of it.',
      ms: 'Jawapan anda menunjukkan kebolehpercayaan adalah kekuatan yang nyata. Anda juga mungkin perlu anggap had diri sebagai sebahagian daripada janji, bukan kegagalan terhadapnya.',
    },
  },
  S: {
    core: {
      en: 'Your answers suggest you think a few steps ahead and choose the path that serves a longer aim. You may be practical with what you already have, and you may judge a choice by where it leads, not only by how it feels today.',
      ms: 'Jawapan anda menunjukkan anda fikir beberapa langkah ke hadapan dan pilih jalan yang menyokong matlamat lebih jauh. Anda mungkin praktikal dengan apa yang ada, dan nilai sesuatu pilihan dari kesannya, bukan hanya dari rasa hari ini.',
    },
    drive: {
      en: 'A clear goal, visible progress, and the sense that your effort is building something may motivate you. You might keep going through dull stretches because the later result still matters.',
      ms: 'Matlamat yang jelas, kemajuan yang nampak, dan rasa usaha anda membina sesuatu mungkin mendorong anda. Anda boleh teruskan walaupun bahagian yang membosankan, kerana hasil kemudian masih penting.',
    },
    mind: {
      en: 'You may compare options for their later effect and prefer a useful plan to an interesting one. Uncertainty can make you look for leverage. A different view is useful when it improves the outcome, not only the debate.',
      ms: 'Anda mungkin bandingkan pilihan dari kesan kemudiannya dan lebih suka rancangan yang berguna daripada yang menarik semata-mata. Ketidakpastian boleh buat anda cari kelebihan. Pandangan lain berguna bila ia memperbaiki hasil, bukan hanya perbincangan.',
    },
    strengths: {
      en: 'In daily decisions you may spot the option that saves time or moves a goal forward. You can also steer a messy conversation toward a next step, and you may use limited resources without waiting for ideal conditions.',
      ms: 'Dalam keputusan harian, anda mungkin nampak pilihan yang jimat masa atau mendekatkan matlamat. Anda juga boleh bawa perbualan yang berselerak kepada langkah seterusnya, dan guna sumber yang terhad tanpa tunggu keadaan yang sempurna.',
    },
    blind: {
      en: 'A tight focus on the goal can make other people’s pace easy to miss. A compromise may be treated as a step in the plan rather than a shared decision, and a long aim can leave little room for an unplanned chance.',
      ms: 'Fokus yang ketat pada matlamat boleh buat anda terlepas rentak orang lain. Kompromi mungkin dilihat sebagai langkah dalam rancangan, bukan keputusan bersama, dan matlamat jangka panjang boleh tinggalkan sedikit ruang untuk peluang yang tidak dirancang.',
    },
    social: {
      en: 'You may enter a group by asking where you can have the most effect. In disagreement you might adjust your approach so the talk stays useful. Support, for you, can look like practical options rather than comfort alone.',
      ms: 'Anda mungkin masuk ke kumpulan dengan tanya di mana anda boleh beri kesan paling besar. Dalam perselisihan, anda mungkin ubah cara supaya perbincangan kekal berguna. Sokongan bagi anda boleh nampak sebagai pilihan praktikal, bukan semata-mata kata tenang.',
    },
    pressure: {
      en: 'When a plan fails, you may reorganise what is left and build another route. That can protect the goal. It can also feel cold to people who needed a moment before the next strategy.',
      ms: 'Bila rancangan gagal, anda mungkin susun semula apa yang tinggal dan bina laluan lain. Itu boleh jaga matlamat. Ia juga boleh rasa dingin bagi orang yang perlukan seketika sebelum strategi seterusnya.',
    },
    best: {
      en: 'You might thrive where growth is possible, goals are clear, and your ability to plan is treated as a contribution rather than a threat.',
      ms: 'Anda mungkin menyerlah di tempat ada ruang untuk berkembang, matlamat jelas, dan kebolehan merancang anda diterima sebagai sumbangan, bukan ancaman.',
    },
    closing: {
      en: 'Your answers suggest you already know how to aim. You may also need to notice when a person, not the plan, is the point of the decision.',
      ms: 'Jawapan anda menunjukkan anda sudah tahu cara menghalakan usaha. Anda juga mungkin perlu perasan bila orang, bukan rancangan, yang menjadi inti keputusan itu.',
    },
  },
}

export const PAIR_PROFILE: Record<string, { archetype: Localized; secondary: Localized; contrast: Localized }> = {
  GR: {
    archetype: { en: 'The Courageous Explorer', ms: 'Si Peneroka Yang Berani' },
    secondary: {
      en: 'Ravenclaw may not cancel your urge to begin. It can give that urge a question. You might still step forward, then want to understand what you have entered. Curiosity can make the brave choice more precise.',
      ms: 'Ravenclaw mungkin tidak hilangkan keinginan anda untuk mula. Ia beri keinginan itu satu soalan. Anda mungkin tetap melangkah, kemudian mahu faham apa yang sedang dihadapi. Rasa ingin tahu boleh buat pilihan yang berani lebih tepat.',
    },
    contrast: {
      en: 'You may enjoy starting before the map is finished, and still feel restless until you understand the terrain. Action and inquiry can live in the same person. One does not have to win.',
      ms: 'Anda mungkin suka mula sebelum peta siap, dan tetap tidak senang sampai anda faham keadaan itu. Tindakan dan rasa ingin tahu boleh duduk dalam orang yang sama. Tidak semestinya satu yang menang.',
    },
  },
  GH: {
    archetype: { en: 'The Compassionate Protector', ms: 'Si Pelindung Yang Prihatin' },
    secondary: {
      en: 'Hufflepuff may turn your courage toward people, not only toward the challenge. You might be willing to begin, and just as willing to stay for whoever is counting on you. Boldness here can look like loyalty.',
      ms: 'Hufflepuff mungkin halakan keberanian anda kepada orang, bukan hanya kepada cabaran. Anda mungkin sanggup mula, dan sama sanggup kekal untuk orang yang bergantung pada anda. Keberanian di sini boleh nampak seperti kesetiaan.',
    },
    contrast: {
      en: 'You may want to move quickly and also refuse to leave people behind. Speed and care can pull in different directions. Your answers suggest you feel both, rather than choosing one as a costume.',
      ms: 'Anda mungkin mahu bergerak laju dan pada masa yang sama tidak mahu tinggalkan orang. Kelajuan dan keprihatinan boleh tarik ke arah berbeza. Jawapan anda menunjukkan anda rasa kedua-duanya, bukan pilih satu sebagai penampilan.',
    },
  },
  GS: {
    archetype: { en: 'The Determined Leader', ms: 'Si Pemimpin Yang Bertekad' },
    secondary: {
      en: 'Slytherin may aim the courage you already have. You might still act under uncertainty, but the action is often pointed at a longer goal. Nerve, in your answers, is rarely spent at random.',
      ms: 'Slytherin mungkin beri hala tuju pada keberanian yang sudah ada. Anda mungkin tetap bertindak dalam ketidakpastian, tetapi tindakan itu sering menuju matlamat yang lebih jauh. Keberanian dalam jawapan anda jarang digunakan secara rawak.',
    },
    contrast: {
      en: 'You may want the freedom to leap and the discipline to land somewhere useful. Impulse and strategy can share a decision. The leap is real, and so is the aim behind it.',
      ms: 'Anda mungkin mahu kebebasan untuk melompat dan disiplin untuk mendarat di tempat yang berguna. Naluri dan strategi boleh berkongsi keputusan yang sama. Lompatan itu nyata, dan begitu juga tujuan di belakangnya.',
    },
  },
  RG: {
    archetype: { en: 'The Adventurous Innovator', ms: 'Si Pencipta Yang Berani Mencuba' },
    secondary: {
      en: 'Gryffindor may keep your thinking from staying on the page. Once you understand enough, you may be willing to try the idea. The result suggests curiosity with a door, not curiosity as a waiting room.',
      ms: 'Gryffindor mungkin halang pemikiran anda daripada kekal di atas kertas. Bila anda sudah cukup faham, anda mungkin sanggup cuba idea itu. Keputusan ini menunjukkan rasa ingin tahu yang ada pintu, bukan sekadar menunggu.',
    },
    contrast: {
      en: 'You may want one more fact and also feel the pull to try the thing anyway. Careful thought and a sudden experiment can belong to the same afternoon.',
      ms: 'Anda mungkin mahu satu lagi fakta, dan pada masa yang sama tertarik untuk cuba juga. Fikiran yang teliti dan percubaan yang tiba-tiba boleh berlaku dalam hari yang sama.',
    },
  },
  RH: {
    archetype: { en: 'The Thoughtful Companion', ms: 'Si Teman Yang Prihatin' },
    secondary: {
      en: 'Hufflepuff may tie what you learn to the people who have to live with the decision. You might still want the reasoning to be sound, and you may also ask whether it is fair to everyone involved.',
      ms: 'Hufflepuff mungkin kaitkan apa yang anda pelajari dengan orang yang perlu hidup dengan keputusan itu. Anda mungkin tetap mahu alasan yang kukuh, dan anda juga tanya sama ada ia adil untuk semua yang terlibat.',
    },
    contrast: {
      en: 'You may love an idea for its own sake and still judge it by how it treats people. Distance and loyalty can both be honest parts of how you think.',
      ms: 'Anda mungkin suka satu idea kerana idea itu sendiri, dan tetap menilainya dari cara ia layan orang. Jarak dan kesetiaan boleh sama-sama jujur dalam cara anda berfikir.',
    },
  },
  RS: {
    archetype: { en: 'The Visionary Planner', ms: 'Si Perancang Yang Berwawasan' },
    secondary: {
      en: 'Slytherin may turn understanding into a route. You might study a situation carefully, then ask what that knowledge can build. Insight, in your answers, often wants a destination.',
      ms: 'Slytherin mungkin jadikan kefahaman sebagai laluan. Anda mungkin kaji keadaan dengan teliti, kemudian tanya apa yang boleh dibina dari pengetahuan itu. Dalam jawapan anda, kefahaman sering mahukan destinasi.',
    },
    contrast: {
      en: 'You may follow a question because it is interesting and also because it might later be useful. Wonder and ambition do not have to cancel each other.',
      ms: 'Anda mungkin ikut satu soalan kerana ia menarik, dan juga kerana ia mungkin berguna kemudian. Rasa kagum dan cita-cita tidak semestinya batalkan satu sama lain.',
    },
  },
  HG: {
    archetype: { en: 'The Courageous Supporter', ms: 'Si Penyokong Yang Berani' },
    secondary: {
      en: 'Gryffindor may give your loyalty a voice. You might still care about fairness and promises, and you may also be willing to speak or begin when staying quiet would be easier.',
      ms: 'Gryffindor mungkin beri suara pada kesetiaan anda. Anda mungkin tetap peduli tentang keadilan dan janji, dan anda juga sanggup bersuara atau mula bila berdiam diri lebih mudah.',
    },
    contrast: {
      en: 'You may want harmony and still feel responsible for the brave step nobody else is taking. Gentleness and nerve can be the same decision seen from two sides.',
      ms: 'Anda mungkin mahu keharmonian dan tetap rasa bertanggungjawab untuk langkah berani yang orang lain tidak ambil. Kelembutan dan keberanian boleh jadi keputusan yang sama dari dua sisi.',
    },
  },
  HR: {
    archetype: { en: 'The Understanding Observer', ms: 'Si Pemerhati Yang Faham' },
    secondary: {
      en: 'Ravenclaw may ask you to understand fairness, not only feel it. You might listen first, then want the reason behind what you heard. Care, in your answers, often comes with attention.',
      ms: 'Ravenclaw mungkin minta anda faham keadilan, bukan hanya rasainya. Anda mungkin dengar dahulu, kemudian mahu tahu sebab di sebalik apa yang didengar. Dalam jawapan anda, keprihatinan sering datang bersama perhatian.',
    },
    contrast: {
      en: 'You may decide from loyalty and still want the decision to survive a careful look. Feeling and analysis can share the same choice without one being fake.',
      ms: 'Anda mungkin buat keputusan dari kesetiaan dan tetap mahu keputusan itu tahan jika dilihat dengan teliti. Perasaan dan analisis boleh berkongsi pilihan yang sama tanpa satu daripadanya palsu.',
    },
  },
  HS: {
    archetype: { en: 'The Dedicated Achiever', ms: 'Si Pencapai Yang Tekun' },
    secondary: {
      en: 'Slytherin may give your commitments a direction. You might keep promises and also think about where those promises lead. Steadiness here is not aimless. It is often pointed.',
      ms: 'Slytherin mungkin beri hala tuju pada komitmen anda. Anda mungkin jaga janji dan pada masa yang sama fikir ke mana janji itu membawa. Ketekunan di sini bukan tanpa tujuan. Ia sering terarah.',
    },
    contrast: {
      en: 'You may stay because you promised, and also measure whether the promise still serves a larger aim. Duty and ambition can argue, then walk together.',
      ms: 'Anda mungkin kekal kerana sudah berjanji, dan juga nilai sama ada janji itu masih menyokong matlamat yang lebih besar. Tanggungjawab dan cita-cita boleh berbeza, kemudian berjalan bersama.',
    },
  },
  SG: {
    archetype: { en: 'The Bold Strategist', ms: 'Si Strategi Yang Berani' },
    secondary: {
      en: 'Gryffindor may stop the plan from staying theoretical. You might still think ahead, then be willing to act before every risk is gone. Strategy, in your answers, wants a first step.',
      ms: 'Gryffindor mungkin halang rancangan daripada kekal sebagai teori. Anda mungkin tetap fikir ke hadapan, kemudian sanggup bertindak sebelum semua risiko hilang. Dalam jawapan anda, strategi mahukan langkah pertama.',
    },
    contrast: {
      en: 'You may love a clean plan and still respect the moment when the plan has to be risked. Calculation and courage can take turns inside one decision.',
      ms: 'Anda mungkin suka rancangan yang kemas dan tetap hormati saat rancangan itu perlu dipertaruhkan. Kiraan dan keberanian boleh bergilir dalam satu keputusan.',
    },
  },
  SR: {
    archetype: { en: 'The Strategic Thinker', ms: 'Si Pemikir Strategik' },
    secondary: {
      en: 'Ravenclaw may be where the strategy starts. You might observe carefully, form your own view, and only then aim that view at a goal. Ambition here is often studied, not loud.',
      ms: 'Ravenclaw mungkin tempat strategi anda bermula. Anda mungkin perhatikan dengan teliti, buat pandangan sendiri, dan barulah halakan pandangan itu kepada matlamat. Cita-cita di sini sering dikaji, bukan dilaungkan.',
    },
    contrast: {
      en: 'You may want a result and also refuse to skip the thinking that makes the result honest. The goal and the question can pull together instead of apart.',
      ms: 'Anda mungkin mahu hasil dan tetap enggan langkau pemikiran yang buat hasil itu jujur. Matlamat dan soalan boleh tarik ke arah yang sama, bukan berlawanan.',
    },
  },
  SH: {
    archetype: { en: 'The Purposeful Ally', ms: 'Si Sekutu Yang Ada Tujuan' },
    secondary: {
      en: 'Hufflepuff may remind the goal that people are inside it. You might still plan for a later outcome, and you may also count the commitments and relationships that outcome will touch.',
      ms: 'Hufflepuff mungkin ingatkan matlamat bahawa ada orang di dalamnya. Anda mungkin tetap merancang untuk hasil kemudian, dan anda juga kira komitmen serta hubungan yang akan terjejas.',
    },
    contrast: {
      en: 'You may chase a long aim and still dislike winning it by leaving people out. Ambition and loyalty can limit each other in a useful way.',
      ms: 'Anda mungkin kejar matlamat yang jauh dan tetap tidak suka mencapainya dengan meninggalkan orang. Cita-cita dan kesetiaan boleh bataskan satu sama lain dengan cara yang berguna.',
    },
  },
}

export const ANSWER_INSIGHT: Record<string, Record<AnswerId, Localized>> = {
  Q01: {
    A: { en: 'Facing the unknown by trying it suggests you learn through movement.', ms: 'Menghadapi yang tidak diketahui dengan mencuba menunjukkan anda belajar melalui tindakan.' },
    B: { en: 'Pausing to understand first suggests you trust observation before effort.', ms: 'Berhenti untuk faham dahulu menunjukkan anda percaya pada pemerhatian sebelum usaha.' },
    C: { en: 'Taking it one step at a time suggests patience is part of how you cope.', ms: 'Mengambilnya satu langkah demi satu langkah menunjukkan kesabaran adalah sebahagian cara anda menghadapi keadaan.' },
    D: { en: 'Looking for the most effective route suggests you dislike wasted effort.', ms: 'Mencari jalan yang paling berkesan menunjukkan anda tidak suka usaha yang terbuang.' },
  },
  Q02: {
    A: { en: 'Offering a direction suggests you are willing to unstick a group.', ms: 'Menawarkan hala tuju menunjukkan anda sanggup gerakkan kumpulan yang terhenti.' },
    B: { en: 'Bringing a missed perspective suggests you listen for what is absent.', ms: 'Membawa sudut yang terlepas menunjukkan anda dengar apa yang belum disebut.' },
    C: { en: 'Searching for common ground suggests fairness matters more than winning the room.', ms: 'Mencari titik persamaan menunjukkan keadilan lebih penting daripada menang dalam bilik itu.' },
    D: { en: 'Comparing outcomes suggests you want the decision to be useful, not only agreed.', ms: 'Membandingkan hasil menunjukkan anda mahu keputusan yang berguna, bukan sekadar dipersetujui.' },
  },
  Q03: {
    A: { en: 'Pride in overcoming a limit suggests growth, for you, is personal proof.', ms: 'Kepuasan mengatasi had diri menunjukkan perkembangan bagi anda adalah bukti peribadi.' },
    B: { en: 'Satisfaction in understanding something hard suggests discovery itself is a reward.', ms: 'Kepuasan memahami perkara sukar menunjukkan penemuan itu sendiri sudah jadi ganjaran.' },
    C: { en: 'Valuing a kept commitment suggests other people’s trust weighs on your choices.', ms: 'Menghargai janji yang ditunaikan menunjukkan kepercayaan orang lain mempengaruhi pilihan anda.' },
    D: { en: 'Valuing a long pursuit suggests a distant goal can carry you through ordinary days.', ms: 'Menghargai usaha yang panjang menunjukkan matlamat yang jauh boleh bawa anda melalui hari biasa.' },
  },
  Q04: {
    A: { en: 'Explaining your view with confidence suggests disagreement does not automatically shrink you.', ms: 'Menerangkan pandangan dengan yakin menunjukkan perselisihan tidak secara automatik kecilkan anda.' },
    B: { en: 'Exploring both reasons suggests you treat disagreement as information.', ms: 'Meneliti kedua-dua alasan menunjukkan anda anggap perselisihan sebagai maklumat.' },
    C: { en: 'Looking for a shared solution suggests the relationship stays in the decision.', ms: 'Mencari penyelesaian bersama menunjukkan hubungan kekal dalam keputusan itu.' },
    D: { en: 'Adjusting how you speak suggests you care whether the talk actually moves.', ms: 'Mengubah cara bercakap menunjukkan anda peduli sama ada perbincangan itu benar-benar bergerak.' },
  },
  Q05: {
    A: { en: 'Spending a free day on something unfamiliar suggests novelty restores you.', ms: 'Mengisi hari bebas dengan perkara yang tidak biasa menunjukkan kebaharuan memulihkan anda.' },
    B: { en: 'Following a recent curiosity suggests unused questions stay with you.', ms: 'Mengikut rasa ingin tahu yang baru menunjukkan soalan yang belum selesai kekal bersama anda.' },
    C: { en: 'Choosing people close to you suggests rest, for you, is often shared.', ms: 'Memilih orang yang rapat menunjukkan rehat bagi anda sering dikongsi.' },
    D: { en: 'Using free time on a personal aim suggests even leisure can serve a direction.', ms: 'Menggunakan masa bebas untuk tujuan peribadi menunjukkan masa lapang pun boleh ada hala tuju.' },
  },
  Q06: {
    A: { en: 'Acting at once when a plan fails suggests recovery, for you, is movement.', ms: 'Bertindak segera bila rancangan gagal menunjukkan pemulihan bagi anda adalah pergerakan.' },
    B: { en: 'Wanting to know what broke suggests you repair causes, not only symptoms.', ms: 'Mahu tahu apa yang rosak menunjukkan anda baiki punca, bukan hanya gejala.' },
    C: { en: 'Checking the people involved suggests the human cost arrives before the new plan.', ms: 'Memeriksa orang yang terlibat menunjukkan kos kepada manusia tiba sebelum rancangan baharu.' },
    D: { en: 'Rebuilding from what remains suggests you think in resources, not only in disappointment.', ms: 'Membina semula dari apa yang tinggal menunjukkan anda fikir dari segi sumber, bukan hanya kekecewaan.' },
  },
  Q07: {
    A: { en: 'Wanting room to contribute suggests you settle into a team by doing.', ms: 'Mahu ruang untuk menyumbang menunjukkan anda masuk ke dalam pasukan dengan membuat.' },
    B: { en: 'Wanting to see how a team thinks suggests belonging starts with understanding.', ms: 'Mahu nampak cara pasukan berfikir menunjukkan rasa kepunyaan bermula dengan kefahaman.' },
    C: { en: 'Wanting trust first suggests relationships are part of the work, not a side effect.', ms: 'Mahu kepercayaan dahulu menunjukkan hubungan adalah sebahagian kerja, bukan kesan sampingan.' },
    D: { en: 'Asking where you can matter most suggests you join a team with an aim already in mind.', ms: 'Bertanya di mana anda paling boleh beri kesan menunjukkan anda sertai pasukan dengan tujuan yang sudah ada.' },
  },
  Q08: {
    A: { en: 'Weighing whether a risk is worth living suggests experience can justify uncertainty.', ms: 'Menimbang sama ada risiko itu berbaloi menunjukkan pengalaman boleh benarkan ketidakpastian.' },
    B: { en: 'Asking if you know enough suggests you protect decisions from guesswork.', ms: 'Bertanya sama ada anda cukup tahu menunjukkan anda lindung keputusan daripada tekaan.' },
    C: { en: 'Checking existing promises suggests a new chance must fit the life you already have.', ms: 'Menyemak janji yang sedia ada menunjukkan peluang baharu perlu sesuai dengan hidup yang sudah ada.' },
    D: { en: 'Asking if it serves a long aim suggests opportunity is a tool, not a distraction.', ms: 'Bertanya sama ada ia menyokong matlamat jauh menunjukkan peluang adalah alat, bukan gangguan.' },
  },
  Q09: {
    A: { en: 'Learning by doing suggests understanding arrives through your hands.', ms: 'Belajar dengan membuat menunjukkan kefahaman tiba melalui tangan anda.' },
    B: { en: 'Learning the principle first suggests you want the reason, not only the steps.', ms: 'Belajar prinsip dahulu menunjukkan anda mahu sebabnya, bukan hanya langkahnya.' },
    C: { en: 'Learning by steady practice suggests comfort grows from repetition, not from a shortcut.', ms: 'Belajar melalui latihan yang konsisten menunjukkan keselesaan tumbuh dari ulang, bukan jalan pintas.' },
    D: { en: 'Focusing on what will be useful suggests you filter knowledge through a purpose.', ms: 'Fokus pada yang berguna menunjukkan anda tapis pengetahuan melalui tujuan.' },
  },
  Q10: {
    A: { en: 'Encouraging a friend to face something suggests you offer courage as care.', ms: 'Memberi semangat kepada rakan menunjukkan anda tawarkan keberanian sebagai keprihatinan.' },
    B: { en: 'Offering another angle suggests you help by changing how the problem is seen.', ms: 'Menawarkan sudut lain menunjukkan anda membantu dengan mengubah cara masalah itu dilihat.' },
    C: { en: 'Listening and staying suggests your support is presence before it is a solution.', ms: 'Mendengar dan kekal di situ menunjukkan sokongan anda adalah kehadiran sebelum ia jadi penyelesaian.' },
    D: { en: 'Naming practical next steps suggests you care by making the problem movable.', ms: 'Menamakan langkah praktikal menunjukkan anda peduli dengan membuat masalah itu boleh digerakkan.' },
  },
  Q11: {
    A: { en: 'Starting and keeping momentum suggests you fear a project dying in discussion.', ms: 'Memulakan dan menjaga momentum menunjukkan anda takut projek mati dalam perbincangan.' },
    B: { en: 'Wanting an original approach suggests you would rather think the work through than copy a habit.', ms: 'Mahu pendekatan yang asli menunjukkan anda lebih suka fikir kerja itu daripada salin kebiasaan.' },
    C: { en: 'Making room for every contribution suggests the project, for you, is also a group.', ms: 'Memberi ruang pada setiap sumbangan menunjukkan projek bagi anda juga sebuah kumpulan.' },
    D: { en: 'Setting clear aims suggests you want effort pointed before it is spent.', ms: 'Menetapkan tujuan yang jelas menunjukkan anda mahu usaha terarah sebelum ia digunakan.' },
  },
  Q12: {
    A: { en: 'Continuing to prove you can suggests setbacks become personal tests.', ms: 'Teruskan untuk buktikan anda mampu menunjukkan halangan menjadi ujian peribadi.' },
    B: { en: 'Continuing out of curiosity suggests a failure can still be interesting.', ms: 'Teruskan kerana ingin tahu menunjukkan kegagalan masih boleh jadi menarik.' },
    C: { en: 'Continuing because of a promise suggests obligation can outlast mood.', ms: 'Teruskan kerana janji menunjukkan tanggungjawab boleh lebih lama daripada mood.' },
    D: { en: 'Continuing for a larger goal suggests the setback is judged against a further point.', ms: 'Teruskan demi matlamat lebih besar menunjukkan halangan dinilai berbanding titik yang lebih jauh.' },
  },
  Q13: {
    A: { en: 'Trusting instinct suggests a private conviction can outweigh outside advice.', ms: 'Mempercayai naluri menunjukkan pendirian peribadi boleh mengatasi nasihat luar.' },
    B: { en: 'Trusting your own research suggests you want a decision you can defend to yourself.', ms: 'Mempercayai kajian sendiri menunjukkan anda mahu keputusan yang boleh anda pertahankan pada diri sendiri.' },
    C: { en: 'Trusting values and the people involved suggests a private choice is rarely only private.', ms: 'Mempercayai nilai dan orang yang terlibat menunjukkan pilihan peribadi jarang hanya tentang diri sendiri.' },
    D: { en: 'Trusting long-term effects suggests you decide by looking past the present feeling.', ms: 'Mempercayai kesan jangka panjang menunjukkan anda buat keputusan dengan melihat melepasi rasa sekarang.' },
  },
  Q14: {
    A: { en: 'Wanting new challenges suggests comfort without a test may not bring out much of you.', ms: 'Mahu cabaran baharu menunjukkan keselesaan tanpa ujian mungkin tidak menyerlahkan anda.' },
    B: { en: 'Wanting freedom to explore suggests control over your questions matters as much as the task.', ms: 'Mahu kebebasan meneroka menunjukkan kawalan atas soalan anda sama penting dengan tugas itu.' },
    C: { en: 'Wanting mutual trust suggests you work better when you do not have to guard yourself.', ms: 'Mahu kepercayaan bersama menunjukkan anda bekerja lebih baik bila tidak perlu berjaga-jaga.' },
    D: { en: 'Wanting growth and meaningful achievement suggests you look for places that let effort accumulate.', ms: 'Mahu perkembangan dan pencapaian yang bermakna menunjukkan anda cari tempat yang benarkan usaha terkumpul.' },
  },
  Q15: {
    A: { en: 'Hoping to remember your courage suggests a life well used, for you, includes risks you chose.', ms: 'Berharap mengingati keberanian anda menunjukkan hidup yang digunakan dengan baik, bagi anda, termasuk risiko yang anda pilih.' },
    B: { en: 'Hoping you never stopped learning suggests understanding is part of how you want to look back.', ms: 'Berharap anda tidak berhenti belajar menunjukkan kefahaman adalah sebahagian cara anda mahu mengenang kembali.' },
    C: { en: 'Hoping for relationships and kept promises suggests a good life, for you, is one people could rely on.', ms: 'Berharap pada hubungan dan janji yang dijaga menunjukkan hidup yang baik, bagi anda, adalah hidup yang orang boleh harapkan.' },
    D: { en: 'Hoping your aims became something real suggests intention, by itself, would not be enough.', ms: 'Berharap cita-cita menjadi sesuatu yang nyata menunjukkan niat semata-mata tidak akan cukup.' },
  },
}

export const CHOICE_QUESTIONS = ['Q03', 'Q06', 'Q10', 'Q13', 'Q14'] as const
