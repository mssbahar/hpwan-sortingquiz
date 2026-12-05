import type { HouseId } from '../types.ts'
import type { Dimension, MbtiAxis, QuestionContext, QuestionFormat } from '../types/assessment.ts'
import { strengthDraft } from './draft.ts'

type Pole = [string, string, string, string, string]

function m(
  id: string,
  axis: MbtiAxis,
  dimension: Dimension,
  format: QuestionFormat,
  context: QuestionContext,
  intent: string,
  en: string,
  ms: string,
  poles: [Pole, Pole, Pole, Pole],
) {
  return strengthDraft(id, 'mbti', axis, undefined, dimension, format, context, intent, en, ms, poles)
}

const blank = ''

function p(en: string, ms: string, evidenceEn: string, evidenceMs: string): Pole {
  return [en, ms, blank, evidenceEn, evidenceMs]
}

export const MBTI_DRAFTS = [
  m('MBT-EI-01', 'EI', 'thinking-patterns', 'natural-preference', 'personal', 'How you make sense of an important experience: with someone, or in private.', 'Something important just happened to you, and you want to understand it. What do you usually do?', 'Sesuatu yang penting baru berlaku kepada anda, dan anda nak memahaminya. Apa yang biasanya anda buat?', [
    p('Talk about it with someone straight away.', 'Terus bercakap tentangnya dengan seseorang.', 'You make sense of an experience by talking straight away.', 'Anda faham pengalaman dengan berbincang terus.'),
    p('Share some thoughts first, then think about them later.', 'Kongsi sedikit pendapat dahulu, kemudian fikir semula nanti.', 'You share some thoughts first, then reflect.', 'Anda kongsi sedikit dahulu, kemudian renung.'),
    p('Think about it alone before discussing it with someone.', 'Fikir sendiri dahulu sebelum bincang dengan seseorang.', 'You think before you discuss an experience.', 'Anda fikir sebelum berbincang tentang pengalaman.'),
    p('Think through everything privately.', 'Fikirkan semuanya sendiri tanpa berkongsi.', 'You work through an experience in private.', 'Anda uruskan pengalaman secara sendiri.'),
  ]),
  m('MBT-EI-02', 'EI', 'thinking-patterns', 'natural-preference', 'free-time', 'Where your attention goes when you have unstructured time.', 'You have a free hour with no plans. What do you usually feel like doing?', 'Anda ada sejam masa lapang tanpa rancangan. Apa yang biasanya anda rasa nak buat?', [
    p('Find people to talk to.', 'Cari orang untuk berbual.', 'Free attention goes toward people you could talk with.', 'Perhatian bebas pergi kepada orang yang boleh diajak bercakap.'),
    p('Spend a little time with others, then have some quiet time.', 'Luangkan sedikit masa bersama orang lain, kemudian berehat sendiri.', 'You want a little company, then quiet.', 'Anda nak ada orang sekejap, kemudian senyap.'),
    p('Enjoy my own thoughts, then meet people if I feel like it.', 'Fikir sendiri dahulu, kemudian jumpa orang jika rasa nak.', 'Your own thoughts come first, people later if you want.', 'Pemikiran sendiri dahulu, orang kemudian jika mahu.'),
    p('Spend time alone with my thoughts.', 'Luangkan masa bersendirian sambil berfikir.', 'You want time alone with your thoughts.', 'Anda mahu masa seorang dengan pemikiran sendiri.'),
  ]),
  m('MBT-EI-03', 'EI', 'thinking-patterns', 'real-behaviour', 'learning', 'How a new idea becomes clear.', 'A new idea is still unclear to you. What helps you understand it?', 'Anda masih kurang faham satu idea baru. Apa yang membantu anda memahaminya?', [
    p('Explain it to someone while I\'m still trying to understand it.', 'Terangkan kepada seseorang semasa saya masih cuba memahaminya.', 'You understand an idea by explaining it while it is still forming.', 'Anda faham idea dengan menerangkannya semasa masih tengah fikir.'),
    p('Talk about it briefly, then think it over alone.', 'Bincang sekejap, kemudian fikir semula sendiri.', 'A short conversation, then thinking it through alone, helps.', 'Perbualan sekejap, kemudian fikir sendiri, membantu.'),
    p('Think it through alone, then check one part with someone.', 'Fikir sendiri, kemudian semak satu bahagian dengan seseorang.', 'You think it through alone, then check one part.', 'Anda fikir sendiri dulu, kemudian semak satu bahagian.'),
    p('Keep thinking about it alone until it makes sense.', 'Terus fikir sendiri sampai ia masuk akal.', 'You stay with an idea alone until it makes sense.', 'Anda fikir seorang diri sampai faham.'),
  ]),
  m('MBT-EI-04', 'EI', 'thinking-patterns', 'self-awareness', 'social', 'How you notice your energy in a long social day.', 'After a long day with other people, what do you usually want?', 'Selepas seharian bersama orang lain, apa yang biasanya anda nak?', [
    p('More conversation. I still have energy to talk.', 'Terus berbual. Saya masih ada tenaga untuk bercakap.', 'More conversation still fits after a long social day.', 'Lebih banyak perbualan masih sesuai selepas hari sosial yang panjang.'),
    p('A little more time with others before relaxing.', 'Luangkan sedikit lagi masa bersama orang sebelum berehat.', 'A little more company, then winding down, fits.', 'Ada orang sikit lagi, kemudian rehat, sesuai.'),
    p('Quiet time first, then company if I have the energy.', 'Berehat sendiri dahulu, kemudian bersama orang jika dah bertenaga.', 'Quiet comes first, company only after you recover.', 'Senyap dulu, jumpa orang semula hanya selepas anda dah okay.'),
    p('Time alone to relax after the day.', 'Masa bersendirian untuk berehat selepas hari yang panjang.', 'You want to be alone and let the day fade.', 'Anda mahu bersendirian dan biarkan hari itu reda.'),
  ]),
  m('MBT-EI-05', 'EI', 'thinking-patterns', 'decision-making', 'decision', 'How a personal decision gets made.', 'You\'re making a personal decision. What helps you most?', 'Anda sedang buat keputusan peribadi. Apa yang paling membantu anda?', [
    p('Talk it through until the choice becomes clear.', 'Bincang sampai pilihan itu menjadi jelas.', 'Talking until the choice is obvious helps most.', 'Bercakap sampai pilihan jelas paling membantu.'),
    p('Talk about it once, then take time to decide.', 'Bincang sekali, kemudian ambil masa untuk buat keputusan.', 'One conversation, then a pause, helps.', 'Satu perbualan, kemudian berhenti sekejap, membantu.'),
    p('Decide alone, then tell someone what I chose.', 'Buat keputusan sendiri, kemudian beritahu seseorang pilihan saya.', 'You decide privately, then tell someone.', 'Anda putuskan sendiri, kemudian beritahu seseorang.'),
    p('Make the decision entirely on my own.', 'Buat keputusan sepenuhnya sendiri.', 'You decide entirely in your own head.', 'Anda putuskan sepenuhnya dalam kepala sendiri.'),
  ]),
  m('MBT-EI-06', 'EI', 'thinking-patterns', 'natural-preference', 'friends', 'How you enjoy a good piece of news.', 'Something good happens to you. What do you feel like doing?', 'Sesuatu yang baik berlaku kepada anda. Apa yang anda rasa nak buat?', [
    p('Tell someone immediately.', 'Terus beritahu seseorang.', 'You want to tell someone immediately.', 'Anda mahu beritahu seseorang dengan segera.'),
    p('Enjoy the moment briefly, then tell someone soon.', 'Nikmati sekejap, kemudian beritahu seseorang.', 'You enjoy it briefly, then tell someone.', 'Anda nikmati sekejap, kemudian beritahu seseorang.'),
    p('Enjoy it on my own and mention it later.', 'Nikmati sendiri dahulu dan ceritakan kemudian.', 'You keep good news to yourself for a while, then mention it.', 'Anda simpan berita baik dulu, baru cerita kemudian.'),
    p('Keep it to myself and enjoy it quietly.', 'Simpan untuk diri sendiri dan nikmatinya dengan tenang.', 'You keep good news private.', 'Anda simpan berita baik secara sendiri.'),
  ]),
  m('MBT-EI-07', 'EI', 'thinking-patterns', 'real-behaviour', 'change', 'How you process an unexpected change.', 'Something unexpected changes your plans for the week. How do you deal with it?', 'Sesuatu yang tak dijangka mengubah rancangan minggu anda. Macam mana anda hadapinya?', [
    p('Talk about it as soon as possible.', 'Bercakap tentangnya secepat mungkin.', 'You take in a change by talking it out quickly.', 'Anda terima perubahan dengan berbincang dengan cepat.'),
    p('Mention it to someone, then think about it.', 'Beritahu seseorang, kemudian fikir tentangnya.', 'You mention a change, then think it over.', 'Anda sebut perubahan, kemudian fikirkan.'),
    p('Think about it before involving anyone else.', 'Fikir sendiri dahulu sebelum libatkan orang lain.', 'You think a change over before involving anyone.', 'Anda fikirkan perubahan sebelum libatkan sesiapa.'),
    p('Think it through alone until I get used to the change.', 'Fikir sendiri sampai saya boleh biasakan diri dengan perubahan itu.', 'You turn a change over privately until it feels familiar.', 'Anda fikirkan perubahan sendiri sampai ia terasa biasa.'),
  ]),
  m('MBT-EI-08', 'EI', 'thinking-patterns', 'self-awareness', 'conversation', 'What you do after a meaningful conversation.', 'You keep thinking about a conversation. What do you do next?', 'Anda masih terfikir tentang satu perbualan. Apa yang anda buat selepas itu?', [
    p('Have another conversation to continue the discussion.', 'Berbual lagi untuk sambung perbincangan itu.', 'You want another conversation to keep it going.', 'Anda mahu perbualan lain untuk meneruskannya.'),
    p('Send someone a message about one thought, then leave it.', 'Hantar satu pendapat melalui mesej, kemudian biarkan dahulu.', 'You send one thought, then leave it.', 'Anda hantar satu fikiran, kemudian biarkan.'),
    p('Think about the conversation alone before replying to anyone.', 'Fikir semula tentang perbualan itu sendiri sebelum membalas sesiapa.', 'You replay it alone before replying.', 'Anda ulang dalam kepala sebelum membalas.'),
    p('Let my thoughts settle without talking about it again.', 'Biarkan fikiran saya tenang tanpa bercakap tentangnya lagi.', 'You let it settle without more talk.', 'Anda biarkan ia tenang tanpa bercakap lagi.'),
  ]),
  m('MBT-EI-09', 'EI', 'thinking-patterns', 'natural-preference', 'family', 'How ideas move in a family discussion.', 'During a family discussion, when do your best ideas come to you?', 'Semasa perbincangan keluarga, bila idea terbaik biasanya muncul?', [
    p('While I\'m speaking.', 'Semasa saya sedang bercakap.', 'Your best thoughts arrive while you are speaking.', 'Fikiran terbaik datang semasa anda bercakap.'),
    p('Just after I\'ve shared my first thoughts.', 'Sejurus selepas saya berkongsi pendapat awal.', 'Your best thoughts arrive just after a first version.', 'Fikiran terbaik datang sejurus selepas versi pertama.'),
    p('After listening and taking a quiet moment.', 'Selepas mendengar dan ambil masa sekejap untuk berfikir.', 'Your best thoughts arrive after listening and a quiet minute.', 'Fikiran terbaik datang selepas mendengar dan seminit yang senyap.'),
    p('Later, when I\'m alone thinking about the discussion.', 'Kemudian, apabila saya bersendirian memikirkan perbincangan itu.', 'Your best thoughts arrive later, alone.', 'Fikiran terbaik datang kemudian, apabila seorang.'),
  ]),
  m('MBT-EI-10', 'EI', 'thinking-patterns', 'real-behaviour', 'goals', 'How you check a goal before you commit.', 'You\'re almost ready to commit to a goal. How do you make sure it\'s right for you?', 'Anda hampir bersedia untuk beri komitmen kepada satu matlamat. Macam mana anda pastikan ia sesuai untuk anda?', [
    p('Discuss it with more than one person.', 'Bincang dengan lebih daripada seorang.', 'You check a goal by talking with more than one person.', 'Anda semak matlamat dengan berbincang dengan lebih daripada seorang.'),
    p('Discuss it once, then think about their reaction.', 'Bincang sekali, kemudian fikir tentang reaksi mereka.', 'You talk once, then think about their reaction.', 'Anda bincang sekali, kemudian fikir pasal reaksi mereka.'),
    p('Decide what I think first, then ask one person.', 'Tentukan pendapat saya dahulu, kemudian tanya seorang.', 'You decide what you think, then ask one person.', 'Anda putuskan apa yang anda fikir, kemudian tanya seorang.'),
    p('Check it completely against my own thinking.', 'Nilai semuanya berdasarkan pemikiran sendiri.', 'You check it entirely against your own thinking.', 'Anda semak sepenuhnya dengan pemikiran sendiri.'),
  ]),
  m('MBT-SN-01', 'SN', 'thinking-patterns', 'natural-preference', 'learning', 'Concrete examples versus the wider idea.', 'When learning something new, what do you trust first?', 'Bila belajar sesuatu yang baru, apa yang anda percayai dahulu?', [
    p('A real example I can check.', 'Contoh sebenar yang boleh saya semak.', 'You trust a concrete example you can check.', 'Anda percaya contoh konkrit yang boleh disemak.'),
    p('A practical example, then the general idea.', 'Contoh praktikal dahulu, kemudian idea umum.', 'You start with a practical case, then the idea.', 'Anda mula dengan kes praktikal, kemudian idea.'),
    p('The general idea, then an example if needed.', 'Idea umum dahulu, kemudian contoh jika perlu.', 'You start with the general idea.', 'Anda mula dengan idea umum.'),
    p('The overall pattern, even without an example.', 'Corak keseluruhan, walaupun belum ada contoh.', 'You trust the pattern before you have an example.', 'Anda percaya corak sebelum ada contoh.'),
  ]),
  m('MBT-SN-02', 'SN', 'thinking-patterns', 'real-behaviour', 'change', 'How you describe something that went wrong.', 'Something goes wrong. How do you explain what happened?', 'Sesuatu tak menjadi. Macam mana anda terangkan apa yang berlaku?', [
    p('Step by step, in the order it happened.', 'Langkah demi langkah, ikut urutan kejadian.', 'You explain a problem in the order it happened.', 'Anda terangkan masalah mengikut urutan ia berlaku.'),
    p('The main facts first, then what they might mean.', 'Fakta utama dahulu, kemudian apa maksudnya.', 'You give the main facts, then a possible meaning.', 'Anda beri fakta utama, kemudian makna yang mungkin.'),
    p('The likely meaning first, then a fact or two.', 'Maksud yang mungkin dahulu, kemudian satu atau dua fakta.', 'You lead with the likely meaning.', 'Anda mulakan dengan makna yang mungkin.'),
    p('The bigger pattern I think it fits into.', 'Corak yang lebih besar yang saya rasa berkaitan dengan kejadian itu.', 'You explain it as the pattern it belongs to.', 'Anda terangkan sebagai corak yang ia tergolong.'),
  ]),
  m('MBT-SN-03', 'SN', 'thinking-patterns', 'natural-preference', 'free-time', 'What you notice on a walk or a journey.', 'When you\'re walking or travelling, what do you notice first?', 'Bila berjalan atau dalam perjalanan, apa yang anda perasan dahulu?', [
    p('What\'s around me: sounds, objects and people.', 'Apa yang ada di sekeliling saya: bunyi, benda dan orang.', 'You notice what is actually around you.', 'Anda perasan apa yang benar-benar di sekeliling.'),
    p('The details, then how they might fit together.', 'Butiran dahulu, kemudian bagaimana semuanya mungkin berkaitan.', 'You notice details, then where they might fit.', 'Anda perasan butiran, kemudian ke mana ia mungkin sesuai.'),
    p('What the place reminds me of, then a few details.', 'Perkara yang saya teringat apabila melihat tempat itu, kemudian beberapa butiran.', 'A place first reminds you of something else.', 'Tempat itu mula-mula mengingatkan sesuatu yang lain.'),
    p('The possibilities of the place more than its details.', 'Kemungkinan yang ada di tempat itu lebih daripada butiran kecilnya.', 'You notice possibilities more than details.', 'Anda perasan kemungkinan lebih daripada butiran.'),
  ]),
  m('MBT-SN-04', 'SN', 'thinking-patterns', 'decision-making', 'decision', 'What kind of information settles a practical choice.', 'You\'re choosing something for practical use. What information helps you decide?', 'Anda sedang memilih sesuatu untuk kegunaan praktikal. Maklumat apa yang membantu anda buat keputusan?', [
    p('The specific facts in front of me.', 'Fakta khusus yang ada di hadapan saya.', 'Specific facts in front of you settle a practical choice.', 'Fakta tertentu di hadapan anda menyelesaikan pilihan praktikal.'),
    p('The facts and one likely result.', 'Fakta dan satu kesan yang mungkin berlaku.', 'Facts plus one likely consequence settle it.', 'Fakta ditambah satu akibat yang mungkin menyelesaikannya.'),
    p('The direction it could lead to, checked against a fact.', 'Hala tuju yang mungkin, disemak berdasarkan satu fakta.', 'The direction, checked against a fact, settles it.', 'Hala yang ditunjuk, disemak dengan satu fakta, menyelesaikannya.'),
    p('The future possibilities it seems to offer.', 'Peluang masa depan yang mungkin ditawarkannya.', 'The future it seems to open settles it.', 'Masa depan yang nampaknya dibuka menyelesaikannya.'),
  ]),
  m('MBT-SN-05', 'SN', 'thinking-patterns', 'self-awareness', 'personal', 'How you remember a conversation.', 'A week after a conversation, what do you usually remember?', 'Seminggu selepas satu perbualan, apa yang biasanya anda ingat?', [
    p('The exact words and what was actually said.', 'Perkataan tepat dan apa yang benar-benar dikatakan.', 'You remember particular words.', 'Anda ingat perkataan tertentu.'),
    p('The main points, close to the original wording.', 'Isi utama, hampir sama dengan cara ia dikatakan.', 'You remember the main points close to how they were said.', 'Anda ingat perkara utama dekat dengan cara ia dikatakan.'),
    p('The overall impression, with a few exact words.', 'Gambaran umum, dengan beberapa perkataan yang tepat.', 'You remember the impression and a few lines.', 'Anda ingat kesan dan beberapa ayat.'),
    p('What the conversation meant more than the exact words.', 'Maksud perbualan itu lebih daripada perkataan yang tepat.', 'You remember the meaning more than the lines.', 'Anda ingat makna lebih daripada ayat.'),
  ]),
  m('MBT-SN-06', 'SN', 'thinking-patterns', 'natural-preference', 'learning', 'Instructions you prefer.', 'Someone is teaching you a task. What kind of instructions help you?', 'Seseorang sedang ajar anda buat satu tugas. Arahan macam mana yang membantu anda?', [
    p('Clear steps in the correct order.', 'Langkah yang jelas mengikut urutan.', 'Exact steps in order help you learn a task.', 'Langkah tepat mengikut urutan membantu anda belajar tugas.'),
    p('The steps first, then why they work.', 'Langkah dahulu, kemudian kenapa cara itu berkesan.', 'Steps first, then why they work, help you.', 'Langkah dahulu, kemudian kenapa ia berfungsi, membantu.'),
    p('The main idea first, then the steps if I get stuck.', 'Idea utama dahulu, kemudian langkah jika saya tak tahu nak teruskan.', 'The idea first helps, steps if you get stuck.', 'Idea dahulu membantu, langkah jika anda tersekat.'),
    p('The purpose of the task. I\'ll work out the steps myself.', 'Tujuan tugas itu. Saya akan cari langkahnya sendiri.', 'The point of the task is enough. You find the steps.', 'Maksud tugas itu memadai. Anda cari langkahnya.'),
  ]),
  m('MBT-SN-07', 'SN', 'thinking-patterns', 'real-behaviour', 'friends', 'How you retell a friend’s story.', 'A friend tells you about their day. How would you tell the story to someone else later?', 'Kawan bercerita tentang hari mereka. Macam mana anda akan ceritakan semula kepada orang lain nanti?', [
    p('Tell the events in the order they happened.', 'Ceritakan kejadian mengikut urutan.', 'You retell events in order.', 'Anda ceritakan semula peristiwa mengikut urutan.'),
    p('Tell the main events and briefly suggest why they happened.', 'Ceritakan kejadian utama dan sedikit tentang kemungkinan sebabnya.', 'You retell key events and a small guess about why.', 'Anda ceritakan peristiwa penting dan tekaan kecil tentang kenapa.'),
    p('Explain what I think the story shows, with one event as an example.', 'Terangkan apa yang saya rasa ditunjukkan oleh cerita itu, dengan satu kejadian sebagai contoh.', 'You retell what it showed, plus one event.', 'Anda ceritakan apa yang ia tunjukkan, ditambah satu peristiwa.'),
    p('Share the main theme, even if I leave out some events.', 'Kongsi tema utama walaupun tinggalkan beberapa kejadian.', 'You retell the theme and may drop events.', 'Anda ceritakan tema dan mungkin gugurkan peristiwa.'),
  ]),
  m('MBT-SN-08', 'SN', 'thinking-patterns', 'decision-making', 'goals', 'How you picture a goal.', 'When you imagine a goal, what is clearest to you?', 'Bila bayangkan satu matlamat, apa yang paling jelas bagi anda?', [
    p('The next specific action I need to take.', 'Tindakan seterusnya yang perlu saya buat.', 'The next concrete action is clearest.', 'Tindakan konkrit seterusnya paling jelas.'),
    p('The next action and a rough idea of where it leads.', 'Tindakan seterusnya dan gambaran kasar tentang hasilnya.', 'The next action and a rough direction are clearest.', 'Tindakan seterusnya dan hala kasar paling jelas.'),
    p('The overall direction, even if the next step isn\'t clear.', 'Hala tuju keseluruhan, walaupun langkah seterusnya belum jelas.', 'The direction is clearer than the next action.', 'Hala tuju lebih jelas daripada tindakan seterusnya.'),
    p('The possibilities rather than any specific step.', 'Kemungkinan yang ada lebih daripada mana-mana langkah tertentu.', 'The possibility is clearer than any particular step.', 'Kemungkinan lebih jelas daripada mana-mana langkah tertentu.'),
  ]),
  m('MBT-SN-09', 'SN', 'thinking-patterns', 'changing-mind', 'personal', 'What revises your view of a situation.', 'What is most likely to change your view of a situation?', 'Apa yang paling mungkin mengubah pandangan anda tentang sesuatu keadaan?', [
    p('A fact I got wrong.', 'Fakta yang saya salah faham.', 'A wrong fact is what changes your view.', 'Fakta yang silap mengubah pandangan anda.'),
    p('A detail that doesn\'t match the rest.', 'Butiran yang tak sepadan dengan perkara lain.', 'A detail that does not match changes your view.', 'Butiran yang tidak sepadan mengubah pandangan anda.'),
    p('A different explanation that fits more of what happened.', 'Penjelasan lain yang lebih sesuai dengan apa yang berlaku.', 'A meaning that fits more of what happened changes your view.', 'Makna yang lebih sesuai dengan apa yang berlaku mengubah pandangan anda.'),
    p('A new possibility I hadn\'t thought of before.', 'Kemungkinan baru yang tak pernah saya fikirkan sebelum ini.', 'A possibility you had not imagined changes your view.', 'Kemungkinan yang tidak dibayangkan mengubah pandangan anda.'),
  ]),
  m('MBT-SN-10', 'SN', 'thinking-patterns', 'natural-preference', 'social', 'What you follow in a group story or a film.', 'What keeps you interested in a story or movie?', 'Apa yang buat anda terus berminat dengan cerita atau filem?', [
    p('What the characters actually do.', 'Apa yang watak-watak itu benar-benar buat.', 'What characters actually do holds you.', 'Apa yang watak benar-benar buat menahan anda.'),
    p('The events and a little of what they might mean.', 'Kejadian dalam cerita dan sedikit tentang maksudnya.', 'The events, and a little of what they suggest, hold you.', 'Peristiwa, dan sedikit apa yang dicadangkan, menahan anda.'),
    p('The direction or message the story is leading towards.', 'Hala tuju atau mesej yang ingin disampaikan oleh cerita itu.', 'What the story is pointing toward holds you.', 'Apa yang cerita tuju menahan anda.'),
    p('The deeper idea, even if the storyline isn\'t very clear.', 'Idea di sebalik cerita, walaupun jalan ceritanya kurang jelas.', 'The idea underneath holds you.', 'Idea di bawahnya menahan anda.'),
  ]),
  m('MBT-TF-01', 'TF', 'decision-making', 'decision-making', 'decision', 'What you weigh when two options both have a case.', 'Two options both have good reasons. What do you consider more?', 'Dua pilihan masing-masing ada alasan yang baik. Apa yang lebih anda pertimbangkan?', [
    p('Which option follows a principle I can use again.', 'Pilihan mana yang mengikut prinsip yang boleh saya gunakan lagi.', 'You weigh which option matches a reusable principle.', 'Anda timbang pilihan mana yang sepadan dengan prinsip yang boleh digunakan semula.'),
    p('The clearer reasons, while still considering people.', 'Alasan yang lebih jelas, sambil mengambil kira orang lain.', 'Clearer reasons come first, with people still noticed.', 'Alasan yang lebih jelas didahulukan, dengan orang masih diperasan.'),
    p('The people affected, while still checking the reasons.', 'Orang yang terjejas, sambil tetap menilai alasannya.', 'People come first, with the reasons still checked.', 'Orang didahulukan, dengan alasan masih disemak.'),
    p('What the people in this particular situation need.', 'Apa yang diperlukan oleh orang dalam keadaan tersebut.', 'You weigh what this situation asks of the people in it.', 'Anda timbang apa yang situasi ini minta daripada orang di dalamnya.'),
  ]),
  m('MBT-TF-02', 'TF', 'decision-making', 'self-awareness', 'criticism', 'How you receive a correction.', 'Someone corrects you. What do you look for?', 'Seseorang membetulkan kesilapan anda. Apa yang anda beri perhatian?', [
    p('Whether the correction is accurate.', 'Sama ada pembetulan itu tepat.', 'You look for whether a correction is accurate.', 'Anda cari sama ada pembetulan itu tepat.'),
    p('Whether it\'s accurate and what they meant by it.', 'Sama ada ia tepat dan apa niat mereka.', 'Accuracy first, then how it was meant.', 'Ketepatan dahulu, kemudian bagaimana ia dimaksudkan.'),
    p('How it affects our relationship, then whether it\'s true.', 'Kesannya kepada hubungan kami, kemudian sama ada ia benar.', 'The relationship first, then whether it is true.', 'Hubungan dahulu, kemudian sama ada ia benar.'),
    p('What the person needs me to understand.', 'Apa yang orang itu perlukan saya faham.', 'You look for what the person needs you to hear.', 'Anda cari apa yang orang itu perlukan anda dengar.'),
  ]),
  m('MBT-TF-03', 'TF', 'decision-making', 'natural-preference', 'friends', 'How you settle a friendly dispute you are not part of.', 'Friends disagree and ask you to be fair. What feels fair to you?', 'Kawan-kawan tak sependapat dan minta anda berlaku adil. Apa yang anda rasa adil?', [
    p('Use the same standard for both, even if one is more upset.', 'Gunakan ukuran yang sama untuk kedua-duanya, walaupun seorang lebih kecewa.', 'The same measure for both feels fair.', 'Ukuran yang sama untuk kedua-duanya terasa adil.'),
    p('Use a consistent standard with some room for what each person can handle.', 'Gunakan ukuran yang sama dengan sedikit kelonggaran mengikut kemampuan setiap orang.', 'A consistent measure, with a little room, feels fair.', 'Ukuran yang konsisten, dengan sedikit ruang, terasa adil.'),
    p('Consider what each person is facing, while checking against a basic standard.', 'Fikir apa yang dihadapi setiap orang sambil ikut ukuran asas.', 'What each person is carrying, against a basic standard, feels fair.', 'Apa yang setiap orang tanggung, dengan standard asas, terasa adil.'),
    p('Consider each person\'s difficulties more than a general rule.', 'Utamakan kesukaran setiap orang lebih daripada peraturan umum.', 'The particular strain on each person feels fair to weigh.', 'Tekanan tertentu pada setiap orang terasa adil untuk ditimbang.'),
  ]),
  m('MBT-TF-04', 'TF', 'decision-making', 'real-behaviour', 'family', 'How you choose a family compromise.', 'Your family needs to find a solution everyone can accept. What do you suggest?', 'Keluarga anda perlu cari penyelesaian yang semua boleh terima. Apa yang anda cadangkan?', [
    p('A principle everyone can agree to use again in the future.', 'Prinsip yang semua orang boleh setuju untuk guna lagi nanti.', 'You offer a principle that could be used next time.', 'Anda tawarkan prinsip yang boleh digunakan lain kali.'),
    p('The most consistent option, explained gently.', 'Pilihan yang paling konsisten, diterangkan dengan lembut.', 'You offer the most consistent option, explained gently.', 'Anda tawarkan pilihan yang paling konsisten, diterangkan dengan lembut.'),
    p('A solution that suits these people, with clear reasons.', 'Penyelesaian yang sesuai untuk mereka, dengan alasan yang jelas.', 'You fit the solution to these people, with reasons still visible.', 'Anda sesuaikan penyelesaian dengan orang-orang ini, dengan alasan masih kelihatan.'),
    p('Something that makes each person feel their needs were considered.', 'Sesuatu yang buat setiap orang rasa keperluan mereka diambil kira.', 'You aim at each person feeling considered.', 'Anda tuju setiap orang rasa diambil kira.'),
  ]),
  m('MBT-TF-05', 'TF', 'decision-making', 'changing-mind', 'personal', 'What changes a tough personal decision.', 'You\'re sure about a decision. What would make you change your mind?', 'Anda yakin dengan satu keputusan. Apa yang akan buat anda ubah fikiran?', [
    p('Finding a mistake in my reasoning.', 'Menjumpai kesilapan dalam alasan saya.', 'A flaw in the reasoning would move you.', 'Kecacatan dalam penaakulan akan menggerakkan anda.'),
    p('A stronger argument, even if someone is disappointed.', 'Alasan yang lebih kukuh, walaupun seseorang kecewa.', 'A stronger argument would move you.', 'Hujah yang lebih kuat akan menggerakkan anda.'),
    p('Realising someone would be hurt more than I expected.', 'Menyedari seseorang akan terjejas lebih daripada yang saya sangka.', 'Underestimated hurt would move you.', 'Kesakitan yang dipandang ringan akan menggerakkan anda.'),
    p('The effect on a particular person I care about.', 'Kesan kepada seseorang yang saya sayang.', 'The effect on a particular person would move you.', 'Kesan pada seorang tertentu akan menggerakkan anda.'),
  ]),
  m('MBT-TF-06', 'TF', 'decision-making', 'natural-preference', 'goals', 'How you judge whether a goal is a good one.', 'How do you decide whether a goal is a good one?', 'Macam mana anda tentukan sama ada sesuatu matlamat itu baik?', [
    p('Check if the standard is clear and consistent.', 'Semak sama ada ukuran itu jelas dan konsisten.', 'A clear, consistent standard tells you a goal is good.', 'Standard yang jelas dan konsisten memberitahu matlamat itu baik.'),
    p('Consider the standard first, then who benefits.', 'Fikir tentang ukuran dahulu, kemudian siapa yang mendapat manfaat.', 'The standard comes first, then who it serves.', 'Standard dahulu, kemudian siapa yang berkhidmat.'),
    p('Consider who benefits, as long as the reasons make sense.', 'Fikir siapa yang mendapat manfaat, asalkan alasannya masuk akal.', 'Who it serves comes first, if the reasons are sound.', 'Siapa yang berkhidmat dahulu, jika alasan kukuh.'),
    p('Consider what the goal means to the people involved.', 'Fikir apa makna matlamat itu bagi orang yang terlibat.', 'What it means for the people involved tells you.', 'Apa maknanya bagi orang yang terlibat memberitahu anda.'),
  ]),
  m('MBT-TF-07', 'TF', 'decision-making', 'self-awareness', 'mistake', 'What you examine after your own mistake.', 'After making a mistake, what do you look at first?', 'Selepas buat kesilapan, apa yang anda periksa dahulu?', [
    p('Where my judgement was inconsistent.', 'Bahagian penilaian saya yang tak konsisten.', 'You examine where the judgement was inconsistent.', 'Anda periksa di mana pertimbangan itu tidak konsisten.'),
    p('Which reason was wrong and who noticed.', 'Alasan mana yang salah dan siapa yang perasan.', 'You examine which reason failed, and who noticed.', 'Anda periksa alasan mana yang gagal, dan siapa yang perasan.'),
    p('Who was affected, then what was wrong with my reasoning.', 'Siapa yang terjejas, kemudian apa yang salah dalam alasan saya.', 'You examine who was affected, then the failed reason.', 'Anda periksa siapa yang terjejas, kemudian alasan yang gagal.'),
    p('How the people involved experienced the mistake.', 'Bagaimana orang yang terlibat mengalami kesilapan itu.', 'You examine how the people involved experienced it.', 'Anda periksa bagaimana orang yang terlibat mengalaminya.'),
  ]),
  m('MBT-TF-08', 'TF', 'decision-making', 'real-behaviour', 'conversation', 'What you track in a disagreement.', 'During a disagreement, what do you pay attention to?', 'Semasa berselisih pendapat, apa yang anda beri perhatian?', [
    p('Whether the arguments still make sense.', 'Sama ada hujah masih masuk akal.', 'You track whether the points still follow.', 'Anda ikut sama ada hujah masih bersambung.'),
    p('The arguments and whether anyone\'s views are being ignored.', 'Hujah yang diberikan dan sama ada pandangan sesiapa diabaikan.', 'You track the points and whether anyone is dismissed.', 'Anda ikut hujah dan sama ada sesiapa dipinggirkan.'),
    p('How people are reacting, then whether the argument makes sense.', 'Reaksi orang dahulu, kemudian sama ada hujah itu masuk akal.', 'You track how people take it, then whether the point is sound.', 'Anda ikut bagaimana orang menerimanya, kemudian sama ada hujah kukuh.'),
    p('What each person needs the conversation to respect.', 'Perkara yang setiap orang perlukan supaya mereka rasa dihormati dalam perbualan itu.', 'You track what each person needs respected.', 'Anda ikut apa yang setiap orang perlukan dihormati.'),
  ]),
  m('MBT-TF-09', 'TF', 'decision-making', 'natural-preference', 'social', 'How you choose a gift or a gesture.', 'You\'re choosing a thoughtful gesture for someone. What guides you?', 'Anda nak buat sesuatu sebagai tanda ingatan untuk seseorang. Apa yang membimbing pilihan anda?', [
    p('What would be reasonable for anyone in their situation.', 'Apa yang munasabah untuk sesiapa dalam keadaan yang sama.', 'What would be reasonable for anyone in their place guides you.', 'Apa yang munasabah untuk sesiapa dalam tempat mereka memandu anda.'),
    p('A fair choice, slightly adjusted for this person.', 'Pilihan yang adil, disesuaikan sedikit untuk orang ini.', 'A fair choice, adjusted a little, guides you.', 'Pilihan yang adil, dilaras sedikit, memandu anda.'),
    p('How this person would feel, as long as the choice makes sense.', 'Perasaan orang ini, asalkan pilihan itu masih masuk akal.', 'What this person would feel guides you, if it stays sensible.', 'Apa yang orang ini akan rasa memandu anda, jika ia kekal waras.'),
    p('What would mean the most to this particular person.', 'Apa yang paling bermakna bagi orang ini.', 'What would matter to this particular person guides you.', 'Apa yang penting bagi orang tertentu ini memandu anda.'),
  ]),
  m('MBT-TF-10', 'TF', 'decision-making', 'changing-mind', 'opportunity', 'How you compare two appealing opportunities.', 'Two opportunities interest you. How do you compare them?', 'Dua peluang menarik minat anda. Macam mana anda membandingkannya?', [
    p('Use the same criteria to compare both side by side.', 'Gunakan kriteria yang sama untuk bandingkan kedua-duanya.', 'You compare them by the same criteria, side by side.', 'Anda bandingkan dengan kriteria yang sama, sebelah-menyebelah.'),
    p('Consider the criteria first, then how life would feel with each option.', 'Pertimbangkan kriteria dahulu, kemudian bagaimana kehidupan dengan setiap pilihan.', 'Criteria first, then how each would feel to live.', 'Kriteria dahulu, kemudian bagaimana rasanya untuk dijalani.'),
    p('Consider what life would be like with each option, then check a few criteria.', 'Fikir bagaimana kehidupan dengan setiap pilihan, kemudian semak beberapa kriteria.', 'The life around each one comes first.', 'Kehidupan di sekitar setiap satu didahulukan.'),
    p('Choose which fits the people and current stage of my life.', 'Pilih yang sesuai dengan orang sekeliling dan keadaan hidup saya sekarang.', 'You compare by the people and the season of your life.', 'Anda bandingkan dengan orang dan musim hidup anda.'),
  ]),
  m('MBT-JP-01', 'JP', 'decision-making', 'natural-preference', 'free-time', 'How much structure you want in free time.', 'When you have free time, how much do you like to plan?', 'Bila ada masa lapang, sejauh mana anda suka merancang?', [
    p('Have a plan before my free time starts.', 'Ada rancangan sebelum masa lapang bermula.', 'You want a plan before free time begins.', 'Anda mahu rancangan sebelum masa bebas bermula.'),
    p('Have a rough plan with the main activities set.', 'Ada rancangan kasar dengan aktiviti utama ditetapkan.', 'You want a loose plan with the main pieces placed.', 'Anda mahu rancangan longgar dengan bahagian utama diletakkan.'),
    p('Have a starting point but be free to change it.', 'Ada perkara untuk dimulakan tetapi bebas untuk mengubahnya.', 'You want a starting point and freedom to change it.', 'Anda mahu titik mula dan kebebasan untuk mengubahnya.'),
    p('No plan. See what I feel like doing.', 'Tak perlu rancangan. Tengok apa yang saya rasa nak buat.', 'You want no plan and room to see what you feel like doing.', 'Anda mahu tiada rancangan dan ruang untuk lihat apa yang mahu dibuat.'),
  ]),
  m('MBT-JP-02', 'JP', 'decision-making', 'real-behaviour', 'decision', 'How you finish a small decision that has been waiting.', 'A small decision has been waiting for a while. What do you do?', 'Satu keputusan kecil dah lama tertangguh. Apa yang anda buat?', [
    p('Make a decision and move on.', 'Buat keputusan dan teruskan perkara lain.', 'You decide and move on.', 'Anda putuskan dan teruskan.'),
    p('Make a decision but leave a little room to change it.', 'Buat keputusan tetapi tinggalkan sedikit ruang untuk mengubahnya.', 'You decide and leave a small door open.', 'Anda putuskan dan tinggalkan pintu kecil terbuka.'),
    p('Reduce the choices but keep one alternative open.', 'Kurangkan pilihan tetapi kekalkan satu pilihan lain.', 'You narrow it and keep one alternative alive.', 'Anda kecilkan pilihan dan kekalkan satu alternatif.'),
    p('Wait until the situation makes the decision for me.', 'Tunggu sehingga keadaan menentukan pilihan saya.', 'You wait until the situation decides it.', 'Anda tunggu sampai situasi itu memutuskannya.'),
  ]),
  m('MBT-JP-03', 'JP', 'decision-making', 'natural-preference', 'goals', 'How you like progress on a personal project.', 'You\'re working on a personal project. How do you like to make progress?', 'Anda sedang buat projek peribadi. Macam mana anda suka teruskan kerja?', [
    p('Follow a list and finish each item in order.', 'Ikut senarai dan siapkan setiap perkara mengikut urutan.', 'A list completed in order feels like progress.', 'Senarai yang disiapkan mengikut urutan terasa seperti kemajuan.'),
    p('Follow a list but allow some items to change order.', 'Ikut senarai tetapi boleh tukar urutan beberapa perkara.', 'A list with room to swap items feels like progress.', 'Senarai dengan ruang untuk tukar perkara terasa seperti kemajuan.'),
    p('Have a general direction and work on whichever part interests me at the time.', 'Ada hala tuju umum dan buat bahagian yang menarik minat saya ketika itu.', 'A direction, and the piece that is alive, feels like progress.', 'Hala tuju, dan bahagian yang sedang hidup, terasa seperti kemajuan.'),
    p('Follow my interests, even if the order keeps changing.', 'Ikut minat saya walaupun urutan kerja selalu berubah.', 'Following interest, even if the order changes, feels like progress.', 'Ikut minat, walaupun urutan berubah, terasa seperti kemajuan.'),
  ]),
  m('MBT-JP-04', 'JP', 'decision-making', 'changing-mind', 'change', 'How you meet a change to a settled plan.', 'A confirmed plan needs to change. What do you do first?', 'Rancangan yang dah ditetapkan perlu diubah. Apa yang anda buat dahulu?', [
    p('Quickly make a new plan.', 'Cepat buat rancangan baru.', 'You make a new plan quickly.', 'Anda buat rancangan baharu dengan cepat.'),
    p('Adjust the plan and confirm the new version.', 'Ubah rancangan dan tetapkan versi baru.', 'You adjust the plan and settle the new version.', 'Anda laras rancangan dan tetapkan versi baharu.'),
    p('Take time to consider the new information before planning again.', 'Ambil masa untuk fikir tentang maklumat baru sebelum merancang semula.', 'You let new information sit before rebuilding.', 'Anda biarkan maklumat baharu sekejap sebelum membina semula.'),
    p('Let go of the plan and respond as things happen.', 'Ketepikan rancangan dan ikut keadaan semasa.', 'You drop the plan and respond as things unfold.', 'Anda gugurkan rancangan dan respons apabila keadaan berlangsung.'),
  ]),
  m('MBT-JP-05', 'JP', 'decision-making', 'natural-preference', 'learning', 'How you like to finish learning something.', 'You\'re learning something with no deadline. When do you like to finish?', 'Anda belajar sesuatu tanpa tarikh akhir. Bila anda suka menghabiskannya?', [
    p('When I reach a target I set at the start.', 'Apabila capai sasaran yang saya tetapkan sejak awal.', 'You like a finish line set at the start.', 'Anda suka garis penamat yang ditetapkan pada mula.'),
    p('When I complete the stages I can tick off.', 'Apabila selesai setiap peringkat yang boleh saya tandakan.', 'You like stages you can tick off.', 'Anda suka peringkat yang boleh ditandakan.'),
    p('When I\'ve explored the interesting parts enough.', 'Apabila saya dah cukup meneroka bahagian yang menarik.', 'You finish when the interesting parts have gone far enough.', 'Anda selesai apabila bahagian yang menarik sudah cukup jauh.'),
    p('I may not finish everything. I stop when I lose interest.', 'Saya mungkin tak habiskan semuanya. Saya berhenti apabila hilang minat.', 'You stop when it stops pulling you.', 'Anda berhenti apabila ia berhenti menarik.'),
  ]),
  m('MBT-JP-06', 'JP', 'decision-making', 'real-behaviour', 'social', 'How you arrive at meeting other people.', 'You\'re going to meet some people. How do you plan it?', 'Anda akan berjumpa dengan beberapa orang. Macam mana anda merancang?', [
    p('Set the time and place beforehand.', 'Tetapkan masa dan tempat lebih awal.', 'You like the time and place fixed beforehand.', 'Anda suka masa dan tempat ditetapkan lebih awal.'),
    p('Set the time but keep everything else flexible.', 'Tetapkan masa tetapi perkara lain masih fleksibel.', 'You like a time fixed and the rest flexible.', 'Anda suka masa ditetapkan dan selebihnya fleksibel.'),
    p('Agree on a rough idea and decide the details on the day.', 'Setuju dengan rancangan kasar dan tentukan butiran pada hari itu.', 'You like a rough intention and details on the day.', 'Anda suka niat kasar dan butiran pada hari itu.'),
    p('Decide as we go.', 'Buat keputusan mengikut keadaan nanti.', 'You like deciding as you go.', 'Anda suka memutuskan sambil berjalan.'),
  ]),
  m('MBT-JP-07', 'JP', 'decision-making', 'self-awareness', 'personal', 'How you feel about unfinished tasks.', 'You have several small unfinished tasks. How do you feel?', 'Anda ada beberapa tugas kecil yang belum selesai. Apa perasaan anda?', [
    p('Uncomfortable. I want to finish them.', 'Tak selesa. Saya nak siapkan semuanya.', 'Unfinished tasks feel uncomfortable until they are closed.', 'Tugas yang belum selesai terasa tidak selesa sampai ditutup.'),
    p('A little restless until the important ones are done.', 'Rasa kurang tenang sampai tugas penting selesai.', 'You are restless until the important ones are done.', 'Anda tidak tenang sampai yang penting siap.'),
    p('Fine, as long as I can return to them.', 'Tak apa, asalkan saya boleh sambung semula nanti.', 'Unfinished tasks are fine if you know you can come back to them.', 'Kerja yang belum selesai boleh, asalkan anda tahu boleh sambung semula.'),
    p('Normal. I often have several unfinished tasks.', 'Biasa saja. Saya selalu ada beberapa tugas yang belum siap.', 'Keeping several things open feels normal.', 'Mengekalkan beberapa perkara terbuka terasa biasa.'),
  ]),
  m('MBT-JP-08', 'JP', 'decision-making', 'natural-preference', 'family', 'How you like a family plan to be arranged.', 'Your family is planning something together. How do you like to arrange it?', 'Keluarga anda sedang merancang sesuatu bersama. Macam mana anda suka menguruskannya?', [
    p('Agree on the full plan before the day.', 'Setuju dengan semua rancangan sebelum hari itu tiba.', 'You like the plan agreed before the day.', 'Anda suka rancangan dipersetujui sebelum hari itu.'),
    p('Agree on most things but leave some room for changes.', 'Setuju dengan kebanyakan perkara tetapi beri sedikit ruang untuk perubahan.', 'You like most of it agreed, with room to change.', 'Anda suka kebanyakannya dipersetujui, dengan ruang untuk ubah.'),
    p('Agree on the main idea and decide the timing later.', 'Setuju dengan idea utama dan tentukan masa kemudian.', 'You like the idea agreed and the timing left open.', 'Anda suka idea dipersetujui dulu, masa disusun kemudian.'),
    p('Decide when everyone is together.', 'Buat keputusan apabila semua orang dah berkumpul.', 'You like deciding when everyone is actually there.', 'Anda suka buat keputusan bila semua orang dah ada.'),
  ]),
  m('MBT-JP-09', 'JP', 'decision-making', 'changing-mind', 'goals', 'How you treat a goal as the months pass.', 'As time passes, what usually happens to a goal you set?', 'Selepas beberapa bulan, apa yang biasanya berlaku kepada matlamat yang anda tetapkan?', [
    p('Keep the original goal and deadline.', 'Kekalkan matlamat asal dan tarikh akhir.', 'You keep the original shape and the deadline.', 'Anda kekalkan bentuk asal dan tarikh akhir.'),
    p('Keep the deadline but adjust the steps.', 'Kekalkan tarikh akhir tetapi ubah langkahnya.', 'You keep the deadline and adjust the steps.', 'Anda kekalkan tarikh akhir dan laras langkah.'),
    p('Keep the direction but allow the deadline to change.', 'Kekalkan hala tuju tetapi benarkan tarikh akhir berubah.', 'You keep the direction and let the deadline move.', 'Anda kekalkan hala dan biarkan tarikh akhir bergerak.'),
    p('Let the goal change to match what still interests me.', 'Biarkan matlamat berubah mengikut perkara yang masih menarik minat saya.', 'You let it become whatever still interests you.', 'Anda biarkan ia menjadi apa yang masih menarik minat anda.'),
  ]),
  m('MBT-JP-10', 'JP', 'decision-making', 'real-behaviour', 'personal', 'How you start the day.', 'At the start of a normal day, what do you usually do?', 'Pada permulaan hari biasa, apa yang biasanya anda buat?', [
    p('Look at my list and start with the first item.', 'Lihat senarai saya dan mula dengan perkara pertama.', 'You begin with the first item on a list.', 'Anda mula dengan perkara pertama dalam senarai.'),
    p('Choose an order and follow it.', 'Tentukan urutan kerja dan ikut urutan itu.', 'You choose an order, then follow it.', 'Anda pilih urutan, kemudian ikut.'),
    p('Start with whatever I feel ready to do.', 'Mula dengan perkara yang saya rasa dah bersedia untuk buat.', 'You start with whatever feels ready.', 'Anda mula dengan apa yang terasa sedia.'),
    p('Move between tasks as they come to mind.', 'Beralih antara tugas mengikut apa yang terlintas dalam fikiran.', 'You move between things as they come to mind.', 'Anda bergerak antara perkara apabila ia terlintas.'),
  ]),
]

export function comparisonDraft(
  id: string,
  pair: readonly [HouseId, HouseId],
  dimension: Dimension,
  context: QuestionContext,
  intent: string,
  en: string,
  ms: string,
  poles: [Pole, Pole, Pole, Pole],
) {
  return strengthDraft(id, 'comparison', undefined, pair, dimension, 'internal-conflict', context, intent, en, ms, poles)
}
