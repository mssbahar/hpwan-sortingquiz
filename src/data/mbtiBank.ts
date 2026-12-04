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
  m('MBT-EI-01', 'EI', 'thinking-patterns', 'natural-preference', 'personal', 'How you make sense of an important experience: with someone, or in private.', 'You have just had an important experience and want to make sense of it. What feels most natural?', 'Anda baru melalui satu pengalaman penting dan mahu memahaminya. Apa yang paling biasa?', [
    p('Talk it through with someone straight away.', 'Bincang dengan seseorang terus.', 'You make sense of an experience by talking straight away.', 'Anda faham pengalaman dengan berbincang terus.'),
    p('Share some thoughts first, then reflect on them later.', 'Kongsi sedikit dahulu, kemudian renung kemudian.', 'You share some thoughts first, then reflect.', 'Anda kongsi sedikit dahulu, kemudian renung.'),
    p('Think about it yourself before discussing it with someone.', 'Fikirkan sendiri sebelum berbincang dengan seseorang.', 'You think before you discuss an experience.', 'Anda fikir sebelum berbincang tentang pengalaman.'),
    p('Work through your thoughts privately.', 'Uruskan pemikiran anda secara sendiri.', 'You work through an experience in private.', 'Anda uruskan pengalaman secara sendiri.'),
  ]),
  m('MBT-EI-02', 'EI', 'thinking-patterns', 'natural-preference', 'free-time', 'Where your attention goes when you have unstructured time.', 'You have an hour with nothing planned. Where does your attention usually go?', 'Anda ada sejam tanpa rancangan. Perhatian anda biasanya ke mana?', [
    p('Toward people I could talk with.', 'Kepada orang yang boleh saya ajak bercakap.', 'Free attention goes toward people you could talk with.', 'Perhatian bebas pergi kepada orang yang boleh diajak bercakap.'),
    p('Toward a bit of company, then some quiet.', 'Nak ada orang sekejap, kemudian senyap.', 'You want a little company, then quiet.', 'Anda nak ada orang sekejap, kemudian senyap.'),
    p('Toward my own thoughts, with people later if I feel like it.', 'Kepada pemikiran sendiri, dengan orang kemudian jika saya mahu.', 'Your own thoughts come first, people later if you want.', 'Pemikiran sendiri dahulu, orang kemudian jika mahu.'),
    p('Toward time alone with my own thoughts.', 'Kepada masa seorang dengan pemikiran sendiri.', 'You want time alone with your thoughts.', 'Anda mahu masa seorang dengan pemikiran sendiri.'),
  ]),
  m('MBT-EI-03', 'EI', 'thinking-patterns', 'real-behaviour', 'learning', 'How a new idea becomes clear.', 'A new idea still isn\'t clear. What helps you understand it?', 'Satu idea baru masih kabur. Apa yang tolong anda faham?', [
    p('I explain it to someone while I\'m still figuring it out.', 'Saya terangkan pada seseorang semasa saya masih tengah fikir.', 'You understand an idea by explaining it while it is still forming.', 'Anda faham idea dengan menerangkannya semasa masih tengah fikir.'),
    p('I talk about it briefly, then go over it again on my own.', 'Saya cerita sekejap, lepas itu saya fikir balik sendiri.', 'A short conversation, then thinking it through alone, helps.', 'Perbualan sekejap, kemudian fikir sendiri, membantu.'),
    p('I think it through on my own, then I check one part with someone.', 'Saya fikir sendiri dulu, kemudian saya tanya seseorang pasal satu bahagian.', 'You think it through alone, then check one part.', 'Anda fikir sendiri dulu, kemudian semak satu bahagian.'),
    p('I stay with it on my own until it makes sense.', 'Saya fikir seorang diri sampai saya faham.', 'You stay with an idea alone until it makes sense.', 'Anda fikir seorang diri sampai faham.'),
  ]),
  m('MBT-EI-04', 'EI', 'thinking-patterns', 'self-awareness', 'social', 'How you notice your energy in a long social day.', 'After a long day with other people, what do you usually want?', 'Selepas sehari yang panjang dengan orang lain, apa yang anda biasanya mahu?', [
    p('More conversation. I am still switched on.', 'Lebih banyak perbualan. Saya masih bertenaga.', 'More conversation still fits after a long social day.', 'Lebih banyak perbualan masih sesuai selepas hari sosial yang panjang.'),
    p('A little more company before I wind down.', 'Nak ada orang sikit lagi sebelum saya rehat.', 'A little more company, then winding down, fits.', 'Ada orang sikit lagi, kemudian rehat, sesuai.'),
    p('Quiet first, and company again only if I recover.', 'Senyap dulu, dan jumpa orang semula hanya bila saya dah okay.', 'Quiet comes first, company only after you recover.', 'Senyap dulu, jumpa orang semula hanya selepas anda dah okay.'),
    p('To be alone and let the day fade.', 'Untuk bersendirian dan biarkan hari itu reda.', 'You want to be alone and let the day fade.', 'Anda mahu bersendirian dan biarkan hari itu reda.'),
  ]),
  m('MBT-EI-05', 'EI', 'thinking-patterns', 'decision-making', 'decision', 'How a personal decision gets made.', 'You are making a personal decision. What helps most?', 'Anda membuat keputusan peribadi. Apa yang paling membantu?', [
    p('Talking until the choice becomes obvious.', 'Bercakap sampai pilihan itu menjadi jelas.', 'Talking until the choice is obvious helps most.', 'Bercakap sampai pilihan jelas paling membantu.'),
    p('Talking once, then deciding after a pause.', 'Bercakap sekali, kemudian putuskan selepas berhenti sekejap.', 'One conversation, then a pause, helps.', 'Satu perbualan, kemudian berhenti sekejap, membantu.'),
    p('Deciding privately, then telling someone what I chose.', 'Putuskan secara sendiri, kemudian beritahu seseorang apa yang saya pilih.', 'You decide privately, then tell someone.', 'Anda putuskan sendiri, kemudian beritahu seseorang.'),
    p('Deciding entirely in my own head.', 'Putuskan sepenuhnya dalam kepala sendiri.', 'You decide entirely in your own head.', 'Anda putuskan sepenuhnya dalam kepala sendiri.'),
  ]),
  m('MBT-EI-06', 'EI', 'thinking-patterns', 'natural-preference', 'friends', 'How you enjoy a good piece of news.', 'Something good happens to you. What do you want to do with it?', 'Sesuatu yang baik berlaku kepada anda. Apa yang anda mahu buat dengannya?', [
    p('Tell someone immediately.', 'Beritahu seseorang dengan segera.', 'You want to tell someone immediately.', 'Anda mahu beritahu seseorang dengan segera.'),
    p('Tell someone soon, after I enjoy it for a minute.', 'Beritahu seseorang tidak lama lagi, selepas saya nikmati sekejap.', 'You enjoy it briefly, then tell someone.', 'Anda nikmati sekejap, kemudian beritahu seseorang.'),
    p('Sit with it, and mention it later.', 'Simpan dulu, baru cerita kemudian.', 'You keep good news to yourself for a while, then mention it.', 'Anda simpan berita baik dulu, baru cerita kemudian.'),
    p('Keep it to myself and enjoy it quietly.', 'Simpan sendiri dan nikmati secara senyap.', 'You keep good news private.', 'Anda simpan berita baik secara sendiri.'),
  ]),
  m('MBT-EI-07', 'EI', 'thinking-patterns', 'real-behaviour', 'change', 'How you process an unexpected change.', 'An unexpected change lands in your week. How do you take it in?', 'Perubahan yang tidak dijangka masuk ke minggu anda. Bagaimana anda menerimanya?', [
    p('By talking it out as soon as I can.', 'Dengan berbincang secepat yang saya boleh.', 'You take in a change by talking it out quickly.', 'Anda terima perubahan dengan berbincang dengan cepat.'),
    p('By mentioning it to someone, then thinking it over.', 'Dengan menyebutnya kepada seseorang, kemudian memikirkannya.', 'You mention a change, then think it over.', 'Anda sebut perubahan, kemudian fikirkan.'),
    p('By thinking it over before I involve anyone.', 'Dengan memikirkannya sebelum saya libatkan sesiapa.', 'You think a change over before involving anyone.', 'Anda fikirkan perubahan sebelum libatkan sesiapa.'),
    p('By turning it over privately until it feels familiar.', 'Dengan memikirkannya sendiri sampai ia terasa biasa.', 'You turn a change over privately until it feels familiar.', 'Anda fikirkan perubahan sendiri sampai ia terasa biasa.'),
  ]),
  m('MBT-EI-08', 'EI', 'thinking-patterns', 'self-awareness', 'conversation', 'What you do after a meaningful conversation.', 'A conversation stays with you. What happens next?', 'Satu perbualan kekal dengan anda. Apa yang berlaku seterusnya?', [
    p('I want another conversation to keep it going.', 'Saya mahu perbualan lain untuk meneruskannya.', 'You want another conversation to keep it going.', 'Anda mahu perbualan lain untuk meneruskannya.'),
    p('I text someone a thought, then leave it.', 'Saya hantar satu fikiran kepada seseorang, kemudian biarkan.', 'You send one thought, then leave it.', 'Anda hantar satu fikiran, kemudian biarkan.'),
    p('I replay it alone before I reply to anyone.', 'Saya ulang dalam kepala sebelum membalas sesiapa.', 'You replay it alone before replying.', 'Anda ulang dalam kepala sebelum membalas.'),
    p('I let it settle without talking about it again.', 'Saya biarkan ia tenang tanpa bercakap lagi.', 'You let it settle without more talk.', 'Anda biarkan ia tenang tanpa bercakap lagi.'),
  ]),
  m('MBT-EI-09', 'EI', 'thinking-patterns', 'natural-preference', 'family', 'How ideas move in a family discussion.', 'During a family discussion, when do your best thoughts arrive?', 'Semasa perbincangan keluarga, bila fikiran terbaik anda datang?', [
    p('While I am speaking.', 'Semasa saya sedang bercakap.', 'Your best thoughts arrive while you are speaking.', 'Fikiran terbaik datang semasa anda bercakap.'),
    p('Just after I have said a first version.', 'Sejurus selepas saya kata versi pertama.', 'Your best thoughts arrive just after a first version.', 'Fikiran terbaik datang sejurus selepas versi pertama.'),
    p('After I have listened and had a quiet minute.', 'Selepas saya dengar dan ada seminit yang senyap.', 'Your best thoughts arrive after listening and a quiet minute.', 'Fikiran terbaik datang selepas mendengar dan seminit yang senyap.'),
    p('Later, when I am alone with the discussion.', 'Kemudian, apabila saya seorang dengan perbincangan itu.', 'Your best thoughts arrive later, alone.', 'Fikiran terbaik datang kemudian, apabila seorang.'),
  ]),
  m('MBT-EI-10', 'EI', 'thinking-patterns', 'real-behaviour', 'goals', 'How you check a goal before you commit.', 'You are close to committing to a goal. How do you check it?', 'Anda hampir komited pada satu matlamat. Bagaimana anda menyemaknya?', [
    p('I talk it through with more than one person.', 'Saya bincang dengan lebih daripada seorang.', 'You check a goal by talking with more than one person.', 'Anda semak matlamat dengan berbincang dengan lebih daripada seorang.'),
    p('I talk it through once, then sit with their reaction.', 'Saya bincang sekali, kemudian fikir pasal reaksi mereka.', 'You talk once, then think about their reaction.', 'Anda bincang sekali, kemudian fikir pasal reaksi mereka.'),
    p('I decide what I think, then ask one person afterwards.', 'Saya putuskan apa yang saya fikir, kemudian tanya seorang selepas itu.', 'You decide what you think, then ask one person.', 'Anda putuskan apa yang anda fikir, kemudian tanya seorang.'),
    p('I check it entirely against my own thinking.', 'Saya semak sepenuhnya dengan pemikiran sendiri.', 'You check it entirely against your own thinking.', 'Anda semak sepenuhnya dengan pemikiran sendiri.'),
  ]),
  m('MBT-SN-01', 'SN', 'thinking-patterns', 'natural-preference', 'learning', 'Concrete examples versus the wider idea.', 'When you learn something, what do you trust first?', 'Apabila anda belajar sesuatu, apa yang anda percaya dahulu?', [
    p('A concrete example I can check.', 'Contoh konkrit yang saya boleh semak.', 'You trust a concrete example you can check.', 'Anda percaya contoh konkrit yang boleh disemak.'),
    p('A practical case, then the general idea.', 'Kes praktikal, kemudian idea umum.', 'You start with a practical case, then the idea.', 'Anda mula dengan kes praktikal, kemudian idea.'),
    p('The general idea, then an example if I need one.', 'Idea umum, kemudian contoh jika saya perlukan.', 'You start with the general idea.', 'Anda mula dengan idea umum.'),
    p('The pattern, even before I have an example.', 'Corak itu, walaupun sebelum saya ada contoh.', 'You trust the pattern before you have an example.', 'Anda percaya corak sebelum ada contoh.'),
  ]),
  m('MBT-SN-02', 'SN', 'thinking-patterns', 'real-behaviour', 'change', 'How you describe something that went wrong.', 'Something goes wrong. How do you explain it?', 'Sesuatu tidak menjadi. Bagaimana anda menerangkannya?', [
    p('Step by step, in the order it happened.', 'Langkah demi langkah, mengikut urutan ia berlaku.', 'You explain a problem in the order it happened.', 'Anda terangkan masalah mengikut urutan ia berlaku.'),
    p('The main facts first, then what they might mean.', 'Fakta utama dahulu, kemudian apa yang mungkin dimaksudkan.', 'You give the main facts, then a possible meaning.', 'Anda beri fakta utama, kemudian makna yang mungkin.'),
    p('The likely meaning first, with a fact or two after.', 'Makna yang mungkin dahulu, dengan satu dua fakta kemudian.', 'You lead with the likely meaning.', 'Anda mulakan dengan makna yang mungkin.'),
    p('The pattern I think it belongs to.', 'Corak yang saya fikir ia tergolong.', 'You explain it as the pattern it belongs to.', 'Anda terangkan sebagai corak yang ia tergolong.'),
  ]),
  m('MBT-SN-03', 'SN', 'thinking-patterns', 'natural-preference', 'free-time', 'What you notice on a walk or a journey.', 'On a walk or a journey, what do you notice first?', 'Semasa berjalan atau dalam perjalanan, apa yang anda perasan dahulu?', [
    p('What is actually around me: sounds, objects, people.', 'Apa yang benar-benar di sekeliling: bunyi, benda, orang.', 'You notice what is actually around you.', 'Anda perasan apa yang benar-benar di sekeliling.'),
    p('The details, and then where they might fit.', 'Butiran, dan kemudian ke mana ia mungkin sesuai.', 'You notice details, then where they might fit.', 'Anda perasan butiran, kemudian ke mana ia mungkin sesuai.'),
    p('What the place reminds me of, then a few details.', 'Apa yang tempat itu ingatkan, kemudian beberapa butiran.', 'A place first reminds you of something else.', 'Tempat itu mula-mula mengingatkan sesuatu yang lain.'),
    p('The possibilities of the place more than its details.', 'Kemungkinan tempat itu lebih daripada butirannya.', 'You notice possibilities more than details.', 'Anda perasan kemungkinan lebih daripada butiran.'),
  ]),
  m('MBT-SN-04', 'SN', 'thinking-patterns', 'decision-making', 'decision', 'What kind of information settles a practical choice.', 'You are choosing something practical. What information settles it?', 'Anda memilih sesuatu yang praktikal. Maklumat apa yang menyelesaikannya?', [
    p('The specific facts in front of me.', 'Fakta tertentu di hadapan saya.', 'Specific facts in front of you settle a practical choice.', 'Fakta tertentu di hadapan anda menyelesaikan pilihan praktikal.'),
    p('The facts, plus one likely consequence.', 'Fakta, ditambah satu akibat yang mungkin.', 'Facts plus one likely consequence settle it.', 'Fakta ditambah satu akibat yang mungkin menyelesaikannya.'),
    p('The direction it points, checked against a fact.', 'Hala yang ia tunjuk, disemak dengan satu fakta.', 'The direction, checked against a fact, settles it.', 'Hala yang ditunjuk, disemak dengan satu fakta, menyelesaikannya.'),
    p('The future it seems to open.', 'Masa depan yang ia nampaknya buka.', 'The future it seems to open settles it.', 'Masa depan yang nampaknya dibuka menyelesaikannya.'),
  ]),
  m('MBT-SN-05', 'SN', 'thinking-patterns', 'self-awareness', 'personal', 'How you remember a conversation.', 'A week later, what do you remember from a conversation?', 'Seminggu kemudian, apa yang anda ingat daripada satu perbualan?', [
    p('Particular words and what was literally said.', 'Perkataan tertentu dan apa yang secara literal dikatakan.', 'You remember particular words.', 'Anda ingat perkataan tertentu.'),
    p('The main points, fairly close to how they were said.', 'Perkara utama, agak dekat dengan cara ia dikatakan.', 'You remember the main points close to how they were said.', 'Anda ingat perkara utama dekat dengan cara ia dikatakan.'),
    p('The impression, with only a few exact lines.', 'Kesannya, dengan hanya beberapa ayat yang tepat.', 'You remember the impression and a few lines.', 'Anda ingat kesan dan beberapa ayat.'),
    p('What the conversation seemed to mean, more than the lines.', 'Apa yang perbualan itu nampaknya maksudkan, lebih daripada ayatnya.', 'You remember the meaning more than the lines.', 'Anda ingat makna lebih daripada ayat.'),
  ]),
  m('MBT-SN-06', 'SN', 'thinking-patterns', 'natural-preference', 'learning', 'Instructions you prefer.', 'When someone teaches you a task, which instructions help?', 'Apabila seseorang mengajar anda satu tugas, arahan mana yang membantu?', [
    p('Exact steps, in order.', 'Langkah tepat, mengikut urutan.', 'Exact steps in order help you learn a task.', 'Langkah tepat mengikut urutan membantu anda belajar tugas.'),
    p('Steps first, then why they work.', 'Langkah dahulu, kemudian kenapa ia berfungsi.', 'Steps first, then why they work, help you.', 'Langkah dahulu, kemudian kenapa ia berfungsi, membantu.'),
    p('The idea first, then the steps if I get stuck.', 'Idea dahulu, kemudian langkah jika saya tersekat.', 'The idea first helps, steps if you get stuck.', 'Idea dahulu membantu, langkah jika anda tersekat.'),
    p('The point of the task. I will find the steps.', 'Maksud tugas itu. Saya akan cari langkahnya.', 'The point of the task is enough. You find the steps.', 'Maksud tugas itu memadai. Anda cari langkahnya.'),
  ]),
  m('MBT-SN-07', 'SN', 'thinking-patterns', 'real-behaviour', 'friends', 'How you retell a friend’s story.', 'A friend tells you about their day. How do you retell it later?', 'Seorang kawan ceritakan hari mereka. Bagaimana anda ceritakan semula kemudian?', [
    p('With the events in the order they happened.', 'Dengan peristiwa mengikut urutan ia berlaku.', 'You retell events in order.', 'Anda ceritakan semula peristiwa mengikut urutan.'),
    p('With the key events, and a small guess about why.', 'Dengan peristiwa penting, dan tekaan kecil tentang kenapa.', 'You retell key events and a small guess about why.', 'Anda ceritakan peristiwa penting dan tekaan kecil tentang kenapa.'),
    p('With what I think it showed, plus one event.', 'Dengan apa yang saya fikir ia tunjukkan, ditambah satu peristiwa.', 'You retell what it showed, plus one event.', 'Anda ceritakan apa yang ia tunjukkan, ditambah satu peristiwa.'),
    p('With the theme, even if I drop some events.', 'Dengan temanya, walaupun saya gugurkan beberapa peristiwa.', 'You retell the theme and may drop events.', 'Anda ceritakan tema dan mungkin gugurkan peristiwa.'),
  ]),
  m('MBT-SN-08', 'SN', 'thinking-patterns', 'decision-making', 'goals', 'How you picture a goal.', 'When you picture a goal, what is clearest?', 'Apabila anda bayangkan satu matlamat, apa yang paling jelas?', [
    p('The next concrete action.', 'Tindakan konkrit seterusnya.', 'The next concrete action is clearest.', 'Tindakan konkrit seterusnya paling jelas.'),
    p('The next action, and a rough sense of where it leads.', 'Tindakan seterusnya, dan anggaran kasar ke mana ia bawa.', 'The next action and a rough direction are clearest.', 'Tindakan seterusnya dan hala kasar paling jelas.'),
    p('The direction, with the next action still a bit vague.', 'Hala tuju, dengan tindakan seterusnya masih agak kabur.', 'The direction is clearer than the next action.', 'Hala tuju lebih jelas daripada tindakan seterusnya.'),
    p('The possibility, more than any particular step.', 'Kemungkinannya, lebih daripada mana-mana langkah tertentu.', 'The possibility is clearer than any particular step.', 'Kemungkinan lebih jelas daripada mana-mana langkah tertentu.'),
  ]),
  m('MBT-SN-09', 'SN', 'thinking-patterns', 'changing-mind', 'personal', 'What revises your view of a situation.', 'What is most likely to change your view of a situation?', 'Apa yang paling mungkin mengubah pandangan anda tentang satu situasi?', [
    p('A fact I had wrong.', 'Fakta yang saya silap.', 'A wrong fact is what changes your view.', 'Fakta yang silap mengubah pandangan anda.'),
    p('A detail that does not match the rest.', 'Butiran yang tidak sepadan dengan yang lain.', 'A detail that does not match changes your view.', 'Butiran yang tidak sepadan mengubah pandangan anda.'),
    p('A different meaning that fits more of what happened.', 'Makna lain yang lebih sesuai dengan apa yang berlaku.', 'A meaning that fits more of what happened changes your view.', 'Makna yang lebih sesuai dengan apa yang berlaku mengubah pandangan anda.'),
    p('A new possibility I had not imagined.', 'Kemungkinan baharu yang saya tidak bayangkan.', 'A possibility you had not imagined changes your view.', 'Kemungkinan yang tidak dibayangkan mengubah pandangan anda.'),
  ]),
  m('MBT-SN-10', 'SN', 'thinking-patterns', 'natural-preference', 'social', 'What you follow in a group story or a film.', 'In a story or a film, what holds you?', 'Dalam sebuah cerita atau filem, apa yang menahan anda?', [
    p('What the characters actually do.', 'Apa yang watak-watak itu benar-benar buat.', 'What characters actually do holds you.', 'Apa yang watak benar-benar buat menahan anda.'),
    p('The events, and a little of what they suggest.', 'Peristiwa, dan sedikit apa yang ia cadangkan.', 'The events, and a little of what they suggest, hold you.', 'Peristiwa, dan sedikit apa yang dicadangkan, menahan anda.'),
    p('What the story is pointing toward.', 'Apa yang cerita itu tuju.', 'What the story is pointing toward holds you.', 'Apa yang cerita tuju menahan anda.'),
    p('The idea underneath, even if the plot is loose.', 'Idea di bawahnya, walaupun plotnya longgar.', 'The idea underneath holds you.', 'Idea di bawahnya menahan anda.'),
  ]),
  m('MBT-TF-01', 'TF', 'decision-making', 'decision-making', 'decision', 'What you weigh when two options both have a case.', 'Two options both have a case. What do you weigh more?', 'Dua pilihan kedua-duanya ada hujah. Apa yang anda timbang lebih?', [
    p('Which one is more consistent with a principle I could reuse.', 'Yang mana lebih konsisten dengan prinsip yang saya boleh guna semula.', 'You weigh which option matches a reusable principle.', 'Anda timbang pilihan mana yang sepadan dengan prinsip yang boleh digunakan semula.'),
    p('The clearer reasons, while still noticing people.', 'Alasan yang lebih jelas, sambil masih perasan orang.', 'Clearer reasons come first, with people still noticed.', 'Alasan yang lebih jelas didahulukan, dengan orang masih diperasan.'),
    p('The people affected, while still checking the reasons.', 'Orang yang terjejas, sambil masih menyemak alasan.', 'People come first, with the reasons still checked.', 'Orang didahulukan, dengan alasan masih disemak.'),
    p('What this particular situation asks of the people in it.', 'Apa yang situasi tertentu ini minta daripada orang di dalamnya.', 'You weigh what this situation asks of the people in it.', 'Anda timbang apa yang situasi ini minta daripada orang di dalamnya.'),
  ]),
  m('MBT-TF-02', 'TF', 'decision-making', 'self-awareness', 'criticism', 'How you receive a correction.', 'Someone corrects you. What do you look for?', 'Seseorang membetulkan anda. Apa yang anda cari?', [
    p('Whether the correction is accurate.', 'Sama ada pembetulan itu tepat.', 'You look for whether a correction is accurate.', 'Anda cari sama ada pembetulan itu tepat.'),
    p('Whether it is accurate, and how it was meant.', 'Sama ada ia tepat, dan bagaimana ia dimaksudkan.', 'Accuracy first, then how it was meant.', 'Ketepatan dahulu, kemudian bagaimana ia dimaksudkan.'),
    p('How it affects the relationship, then whether it is true.', 'Bagaimana ia mempengaruhi hubungan, kemudian sama ada ia benar.', 'The relationship first, then whether it is true.', 'Hubungan dahulu, kemudian sama ada ia benar.'),
    p('What the person needs me to hear.', 'Apa yang orang itu perlukan saya dengar.', 'You look for what the person needs you to hear.', 'Anda cari apa yang orang itu perlukan anda dengar.'),
  ]),
  m('MBT-TF-03', 'TF', 'decision-making', 'natural-preference', 'friends', 'How you settle a friendly dispute you are not part of.', 'Friends disagree and ask you to be fair. What feels fair to you?', 'Kawan-kawan tidak setuju dan minta anda berlaku adil. Apa yang terasa adil bagi anda?', [
    p('The same measure for both, even if one is more upset.', 'Ukuran yang sama untuk kedua-duanya, walaupun seorang lebih kecewa.', 'The same measure for both feels fair.', 'Ukuran yang sama untuk kedua-duanya terasa adil.'),
    p('A consistent measure, with a little room for what each can bear.', 'Ukuran yang konsisten, dengan sedikit ruang untuk apa yang masing-masing boleh tanggung.', 'A consistent measure, with a little room, feels fair.', 'Ukuran yang konsisten, dengan sedikit ruang, terasa adil.'),
    p('What each person is carrying, checked against a basic standard.', 'Apa yang setiap orang tanggung, disemak dengan standard asas.', 'What each person is carrying, against a basic standard, feels fair.', 'Apa yang setiap orang tanggung, dengan standard asas, terasa adil.'),
    p('The particular strain on each person, more than a general rule.', 'Tekanan tertentu pada setiap orang, lebih daripada peraturan umum.', 'The particular strain on each person feels fair to weigh.', 'Tekanan tertentu pada setiap orang terasa adil untuk ditimbang.'),
  ]),
  m('MBT-TF-04', 'TF', 'decision-making', 'real-behaviour', 'family', 'How you choose a family compromise.', 'Your family needs a compromise. What do you contribute?', 'Keluarga anda perlukan kompromi. Apa yang anda sumbangkan?', [
    p('A principle everyone could accept next time too.', 'Prinsip yang semua orang boleh terima lain kali juga.', 'You offer a principle that could be used next time.', 'Anda tawarkan prinsip yang boleh digunakan lain kali.'),
    p('The most consistent option, explained gently.', 'Pilihan yang paling konsisten, diterangkan dengan lembut.', 'You offer the most consistent option, explained gently.', 'Anda tawarkan pilihan yang paling konsisten, diterangkan dengan lembut.'),
    p('A solution that fits these people, with the reasons still visible.', 'Penyelesaian yang sesuai dengan orang-orang ini, dengan alasan masih kelihatan.', 'You fit the solution to these people, with reasons still visible.', 'Anda sesuaikan penyelesaian dengan orang-orang ini, dengan alasan masih kelihatan.'),
    p('What will leave each person feeling considered.', 'Apa yang akan membuat setiap orang rasa diambil kira.', 'You aim at each person feeling considered.', 'Anda tuju setiap orang rasa diambil kira.'),
  ]),
  m('MBT-TF-05', 'TF', 'decision-making', 'changing-mind', 'personal', 'What changes a tough personal decision.', 'You are firm about a decision. What would move you?', 'Anda teguh tentang satu keputusan. Apa yang akan menggerakkan anda?', [
    p('A flaw in the reasoning.', 'Kecacatan dalam penaakulan.', 'A flaw in the reasoning would move you.', 'Kecacatan dalam penaakulan akan menggerakkan anda.'),
    p('A stronger argument, even if someone is disappointed.', 'Hujah yang lebih kuat, walaupun seseorang kecewa.', 'A stronger argument would move you.', 'Hujah yang lebih kuat akan menggerakkan anda.'),
    p('Realising who would be hurt in a way I had underestimated.', 'Menyedari siapa yang akan terluka dengan cara yang saya anggap ringan.', 'Underestimated hurt would move you.', 'Kesakitan yang dipandang ringan akan menggerakkan anda.'),
    p('The effect on a particular person I care about.', 'Kesan pada seorang tertentu yang saya sayang.', 'The effect on a particular person would move you.', 'Kesan pada seorang tertentu akan menggerakkan anda.'),
  ]),
  m('MBT-TF-06', 'TF', 'decision-making', 'natural-preference', 'goals', 'How you judge whether a goal is a good one.', 'How do you judge whether a goal is a good one?', 'Bagaimana anda nilai sama ada satu matlamat itu baik?', [
    p('By whether the standard is clear and consistent.', 'Dengan sama ada standardnya jelas dan konsisten.', 'A clear, consistent standard tells you a goal is good.', 'Standard yang jelas dan konsisten memberitahu matlamat itu baik.'),
    p('By the standard first, and then who it serves.', 'Dengan standard dahulu, dan kemudian siapa yang ia berkhidmat.', 'The standard comes first, then who it serves.', 'Standard dahulu, kemudian siapa yang berkhidmat.'),
    p('By who it serves, if the reasons are still sound.', 'Dengan siapa yang ia berkhidmat, jika alasan masih kukuh.', 'Who it serves comes first, if the reasons are sound.', 'Siapa yang berkhidmat dahulu, jika alasan kukuh.'),
    p('By what it would mean for the people involved.', 'Dengan apa maknanya bagi orang yang terlibat.', 'What it means for the people involved tells you.', 'Apa maknanya bagi orang yang terlibat memberitahu anda.'),
  ]),
  m('MBT-TF-07', 'TF', 'decision-making', 'self-awareness', 'mistake', 'What you examine after your own mistake.', 'After you make a mistake, what do you examine first?', 'Selepas anda buat kesilapan, apa yang anda periksa dahulu?', [
    p('Where the judgement was inconsistent.', 'Di mana pertimbangan itu tidak konsisten.', 'You examine where the judgement was inconsistent.', 'Anda periksa di mana pertimbangan itu tidak konsisten.'),
    p('Which reason failed, and who noticed.', 'Alasan mana yang gagal, dan siapa yang perasan.', 'You examine which reason failed, and who noticed.', 'Anda periksa alasan mana yang gagal, dan siapa yang perasan.'),
    p('Who was affected, then where the reason failed.', 'Siapa yang terjejas, kemudian di mana alasan gagal.', 'You examine who was affected, then the failed reason.', 'Anda periksa siapa yang terjejas, kemudian alasan yang gagal.'),
    p('How the people involved experienced it.', 'Bagaimana orang yang terlibat mengalaminya.', 'You examine how the people involved experienced it.', 'Anda periksa bagaimana orang yang terlibat mengalaminya.'),
  ]),
  m('MBT-TF-08', 'TF', 'decision-making', 'real-behaviour', 'conversation', 'What you track in a disagreement.', 'In a disagreement, what do you track?', 'Dalam ketidaksetujuan, apa yang anda ikut?', [
    p('Whether the points still follow.', 'Sama ada hujah itu masih bersambung.', 'You track whether the points still follow.', 'Anda ikut sama ada hujah masih bersambung.'),
    p('The points, and whether anyone is being dismissed.', 'Hujah, dan sama ada sesiapa dipinggirkan.', 'You track the points and whether anyone is dismissed.', 'Anda ikut hujah dan sama ada sesiapa dipinggirkan.'),
    p('How people are taking it, then whether the point is sound.', 'Bagaimana orang menerimanya, kemudian sama ada hujah itu kukuh.', 'You track how people take it, then whether the point is sound.', 'Anda ikut bagaimana orang menerimanya, kemudian sama ada hujah kukuh.'),
    p('What each person needs the conversation to respect.', 'Apa yang setiap orang perlukan perbualan itu hormati.', 'You track what each person needs respected.', 'Anda ikut apa yang setiap orang perlukan dihormati.'),
  ]),
  m('MBT-TF-09', 'TF', 'decision-making', 'natural-preference', 'social', 'How you choose a gift or a gesture.', 'You are choosing a gesture for someone. What guides you?', 'Anda memilih satu gerak isyarat untuk seseorang. Apa yang memandu anda?', [
    p('What would be reasonable for anyone in their place.', 'Apa yang munasabah untuk sesiapa dalam tempat mereka.', 'What would be reasonable for anyone in their place guides you.', 'Apa yang munasabah untuk sesiapa dalam tempat mereka memandu anda.'),
    p('A fair choice, adjusted a little to this person.', 'Pilihan yang adil, dilaras sedikit untuk orang ini.', 'A fair choice, adjusted a little, guides you.', 'Pilihan yang adil, dilaras sedikit, memandu anda.'),
    p('What this person would feel, if it is still a sensible choice.', 'Apa yang orang ini akan rasa, jika ia masih pilihan yang waras.', 'What this person would feel guides you, if it stays sensible.', 'Apa yang orang ini akan rasa memandu anda, jika ia kekal waras.'),
    p('What would matter to this particular person.', 'Apa yang penting bagi orang tertentu ini.', 'What would matter to this particular person guides you.', 'Apa yang penting bagi orang tertentu ini memandu anda.'),
  ]),
  m('MBT-TF-10', 'TF', 'decision-making', 'changing-mind', 'opportunity', 'How you compare two appealing opportunities.', 'Two opportunities appeal to you. How do you compare them?', 'Dua peluang menarik minat anda. Bagaimana anda membandingkannya?', [
    p('By the same criteria, side by side.', 'Dengan kriteria yang sama, sebelah-menyebelah.', 'You compare them by the same criteria, side by side.', 'Anda bandingkan dengan kriteria yang sama, sebelah-menyebelah.'),
    p('By criteria first, then by how each would feel to live.', 'Dengan kriteria dahulu, kemudian bagaimana rasanya untuk dijalani.', 'Criteria first, then how each would feel to live.', 'Kriteria dahulu, kemudian bagaimana rasanya untuk dijalani.'),
    p('By the life around each one, then by a couple of criteria.', 'Dengan kehidupan di sekitar setiap satu, kemudian dengan beberapa kriteria.', 'The life around each one comes first.', 'Kehidupan di sekitar setiap satu didahulukan.'),
    p('By which one fits the people and the season of my life.', 'Dengan yang mana sesuai dengan orang dan musim hidup saya.', 'You compare by the people and the season of your life.', 'Anda bandingkan dengan orang dan musim hidup anda.'),
  ]),
  m('MBT-JP-01', 'JP', 'decision-making', 'natural-preference', 'free-time', 'How much structure you want in free time.', 'When your time is your own, how much structure do you want?', 'Apabila masa itu milik anda, berapa banyak struktur yang anda mahu?', [
    p('A plan before the time begins.', 'Rancangan sebelum masa itu bermula.', 'You want a plan before free time begins.', 'Anda mahu rancangan sebelum masa bebas bermula.'),
    p('A loose plan, with the main pieces placed.', 'Rancangan longgar, dengan bahagian utama diletakkan.', 'You want a loose plan with the main pieces placed.', 'Anda mahu rancangan longgar dengan bahagian utama diletakkan.'),
    p('A starting point, and freedom to change it.', 'Titik mula, dan kebebasan untuk mengubahnya.', 'You want a starting point and freedom to change it.', 'Anda mahu titik mula dan kebebasan untuk mengubahnya.'),
    p('No plan. I want to see what I feel like doing.', 'Tiada rancangan. Saya mahu lihat apa yang saya rasa mahu buat.', 'You want no plan and room to see what you feel like doing.', 'Anda mahu tiada rancangan dan ruang untuk lihat apa yang mahu dibuat.'),
  ]),
  m('MBT-JP-02', 'JP', 'decision-making', 'real-behaviour', 'decision', 'How you finish a small decision that has been waiting.', 'A small decision has been waiting. What do you do?', 'Satu keputusan kecil dah lama tergantung. Apa yang anda buat?', [
    p('I decide and move on.', 'Saya putuskan dan teruskan.', 'You decide and move on.', 'Anda putuskan dan teruskan.'),
    p('I decide, but I leave a small door open.', 'Saya putuskan, tetapi saya tinggalkan pintu kecil terbuka.', 'You decide and leave a small door open.', 'Anda putuskan dan tinggalkan pintu kecil terbuka.'),
    p('I narrow it, and I keep one alternative alive.', 'Saya kecilkan pilihan, dan saya kekalkan satu alternatif.', 'You narrow it and keep one alternative alive.', 'Anda kecilkan pilihan dan kekalkan satu alternatif.'),
    p('I wait until the situation decides it for me.', 'Saya tunggu sampai situasi itu putuskan untuk saya.', 'You wait until the situation decides it.', 'Anda tunggu sampai situasi itu memutuskannya.'),
  ]),
  m('MBT-JP-03', 'JP', 'decision-making', 'natural-preference', 'goals', 'How you like progress on a personal project.', 'On a personal project, what kind of progress feels right?', 'Pada projek peribadi, kemajuan jenis apa yang terasa betul?', [
    p('A list, completed in order.', 'Senarai, disiapkan mengikut urutan.', 'A list completed in order feels like progress.', 'Senarai yang disiapkan mengikut urutan terasa seperti kemajuan.'),
    p('A list, with room to swap two items.', 'Senarai, dengan ruang untuk tukar dua perkara.', 'A list with room to swap items feels like progress.', 'Senarai dengan ruang untuk tukar perkara terasa seperti kemajuan.'),
    p('A direction, and work on whatever piece is alive.', 'Hala tuju, dan kerja pada bahagian yang sedang hidup.', 'A direction, and the piece that is alive, feels like progress.', 'Hala tuju, dan bahagian yang sedang hidup, terasa seperti kemajuan.'),
    p('Following interest, even if the order keeps changing.', 'Ikut minat, walaupun urutan terus berubah.', 'Following interest, even if the order changes, feels like progress.', 'Ikut minat, walaupun urutan berubah, terasa seperti kemajuan.'),
  ]),
  m('MBT-JP-04', 'JP', 'decision-making', 'changing-mind', 'change', 'How you meet a change to a settled plan.', 'A settled plan has to change. What is your first move?', 'Rancangan yang sudah tetap perlu berubah. Apa langkah pertama anda?', [
    p('Make a new plan quickly.', 'Buat rancangan baharu dengan cepat.', 'You make a new plan quickly.', 'Anda buat rancangan baharu dengan cepat.'),
    p('Adjust the plan and settle the new version.', 'Laras rancangan dan tetapkan versi baharu.', 'You adjust the plan and settle the new version.', 'Anda laras rancangan dan tetapkan versi baharu.'),
    p('Let the new information sit before I rebuild anything.', 'Biarkan maklumat baharu itu sekejap sebelum saya bina semula apa-apa.', 'You let new information sit before rebuilding.', 'Anda biarkan maklumat baharu sekejap sebelum membina semula.'),
    p('Drop the plan and respond as things unfold.', 'Gugurkan rancangan dan respons apabila keadaan berlangsung.', 'You drop the plan and respond as things unfold.', 'Anda gugurkan rancangan dan respons apabila keadaan berlangsung.'),
  ]),
  m('MBT-JP-05', 'JP', 'decision-making', 'natural-preference', 'learning', 'How you like to finish learning something.', 'You are learning something with no deadline. How do you like to finish?', 'Anda belajar sesuatu tanpa tarikh akhir. Bagaimana anda suka menyelesaikannya?', [
    p('By a finish line I set at the start.', 'Dengan garis penamat yang saya tetapkan pada mula.', 'You like a finish line set at the start.', 'Anda suka garis penamat yang ditetapkan pada mula.'),
    p('By stages I can tick off.', 'Dengan peringkat yang saya boleh tandakan.', 'You like stages you can tick off.', 'Anda suka peringkat yang boleh ditandakan.'),
    p('When I have followed the interesting parts far enough.', 'Apabila saya sudah ikut bahagian yang menarik cukup jauh.', 'You finish when the interesting parts have gone far enough.', 'Anda selesai apabila bahagian yang menarik sudah cukup jauh.'),
    p('I may not finish in a formal way. I stop when it stops pulling me.', 'Saya mungkin tidak selesai secara formal. Saya berhenti apabila ia berhenti menarik.', 'You stop when it stops pulling you.', 'Anda berhenti apabila ia berhenti menarik.'),
  ]),
  m('MBT-JP-06', 'JP', 'decision-making', 'real-behaviour', 'social', 'How you arrive at meeting other people.', 'You are meeting people. How do you arrive at the plan?', 'Anda akan berjumpa orang. Bagaimana anda sampai kepada rancangan itu?', [
    p('I like the time and place fixed beforehand.', 'Saya suka masa dan tempat ditetapkan lebih awal.', 'You like the time and place fixed beforehand.', 'Anda suka masa dan tempat ditetapkan lebih awal.'),
    p('I like a time fixed, and the rest flexible.', 'Saya suka masa ditetapkan, dan selebihnya fleksibel.', 'You like a time fixed and the rest flexible.', 'Anda suka masa ditetapkan dan selebihnya fleksibel.'),
    p('I like a rough intention, and the details on the day.', 'Saya suka niat kasar, dan butiran pada hari itu.', 'You like a rough intention and details on the day.', 'Anda suka niat kasar dan butiran pada hari itu.'),
    p('I like deciding as we go.', 'Saya suka memutuskan sambil berjalan.', 'You like deciding as you go.', 'Anda suka memutuskan sambil berjalan.'),
  ]),
  m('MBT-JP-07', 'JP', 'decision-making', 'self-awareness', 'personal', 'How you feel about unfinished tasks.', 'Several small tasks are unfinished. What is that like for you?', 'Beberapa tugas kecil belum selesai. Bagaimana rasanya bagi anda?', [
    p('Uncomfortable. I want them closed.', 'Tidak selesa. Saya mahu ia ditutup.', 'Unfinished tasks feel uncomfortable until they are closed.', 'Tugas yang belum selesai terasa tidak selesa sampai ditutup.'),
    p('A little restless until the important ones are done.', 'Sedikit tidak tenang sampai yang penting siap.', 'You are restless until the important ones are done.', 'Anda tidak tenang sampai yang penting siap.'),
    p('Fine, if I know I can return to them.', 'Boleh, asalkan saya tahu saya boleh sambung semula.', 'Unfinished tasks are fine if you know you can come back to them.', 'Kerja yang belum selesai boleh, asalkan anda tahu boleh sambung semula.'),
    p('Normal. I often keep several things open.', 'Biasa. Saya sering kekalkan beberapa perkara terbuka.', 'Keeping several things open feels normal.', 'Mengekalkan beberapa perkara terbuka terasa biasa.'),
  ]),
  m('MBT-JP-08', 'JP', 'decision-making', 'natural-preference', 'family', 'How you like a family plan to be arranged.', 'Your family is planning something together. How do you like to arrange it?', 'Keluarga anda nak rancang sesuatu bersama. Macam mana anda suka ia dibuat?', [
    p('Agree on the plan before the day comes.', 'Saya suka semuanya dah dipersetujui sebelum hari itu.', 'You like the plan agreed before the day.', 'Anda suka rancangan dipersetujui sebelum hari itu.'),
    p('Agree on most of it, and leave a little room to change.', 'Saya suka kebanyakannya dah dipersetujui, tapi masih ada ruang untuk ubah.', 'You like most of it agreed, with room to change.', 'Anda suka kebanyakannya dipersetujui, dengan ruang untuk ubah.'),
    p('Agree on the general idea, and sort out the timing later.', 'Saya suka kita setuju dengan ideanya dulu. Masa boleh susun kemudian.', 'You like the idea agreed and the timing left open.', 'Anda suka idea dipersetujui dulu, masa disusun kemudian.'),
    p('Decide when everyone is actually together.', 'Saya suka buat keputusan bila semua orang dah berkumpul.', 'You like deciding when everyone is actually there.', 'Anda suka buat keputusan bila semua orang dah ada.'),
  ]),
  m('MBT-JP-09', 'JP', 'decision-making', 'changing-mind', 'goals', 'How you treat a goal as the months pass.', 'As months pass, what usually happens to a goal you set?', 'Apabila bulan berlalu, apa yang biasanya berlaku kepada matlamat yang anda tetapkan?', [
    p('I keep the original shape and the deadline.', 'Saya kekalkan bentuk asal dan tarikh akhirnya.', 'You keep the original shape and the deadline.', 'Anda kekalkan bentuk asal dan tarikh akhir.'),
    p('I keep the deadline and adjust the steps.', 'Saya kekalkan tarikh akhir dan laras langkah.', 'You keep the deadline and adjust the steps.', 'Anda kekalkan tarikh akhir dan laras langkah.'),
    p('I keep the direction and let the deadline move.', 'Saya kekalkan hala dan biarkan tarikh akhir bergerak.', 'You keep the direction and let the deadline move.', 'Anda kekalkan hala dan biarkan tarikh akhir bergerak.'),
    p('I let it change into whatever still interests me.', 'Saya biarkan ia berubah menjadi apa yang masih menarik minat saya.', 'You let it become whatever still interests you.', 'Anda biarkan ia menjadi apa yang masih menarik minat anda.'),
  ]),
  m('MBT-JP-10', 'JP', 'decision-making', 'real-behaviour', 'personal', 'How you start the day.', 'At the start of an ordinary day, what do you do?', 'Pada permulaan hari biasa, apa yang anda buat?', [
    p('I look at a list and begin with the first item.', 'Saya lihat senarai dan mula dengan perkara pertama.', 'You begin with the first item on a list.', 'Anda mula dengan perkara pertama dalam senarai.'),
    p('I choose the order, then follow it.', 'Saya pilih urutan, kemudian ikut.', 'You choose an order, then follow it.', 'Anda pilih urutan, kemudian ikut.'),
    p('I start with whatever feels ready.', 'Saya mula dengan apa yang terasa sedia.', 'You start with whatever feels ready.', 'Anda mula dengan apa yang terasa sedia.'),
    p('I move between things as they come to mind.', 'Saya bergerak antara perkara apabila ia terlintas.', 'You move between things as they come to mind.', 'Anda bergerak antara perkara apabila ia terlintas.'),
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
