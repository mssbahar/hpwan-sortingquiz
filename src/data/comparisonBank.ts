import type { HouseId } from '../types.ts'
import { comparisonDraft } from './mbtiBank.ts'

type Pole = [string, string, string, string, string]
const pair = (left: HouseId, right: HouseId) => [left, right] as const

function p(en: string, ms: string, tag: string, evidenceEn: string, evidenceMs: string): Pole {
  return [en, ms, tag, evidenceEn, evidenceMs]
}

function c(
  id: string,
  houses: readonly [HouseId, HouseId],
  intent: string,
  en: string,
  ms: string,
  poles: [Pole, Pole, Pole, Pole],
) {
  return comparisonDraft(id, houses, 'decision-making', 'decision', intent, en, ms, poles)
}

export const COMPARISON_DRAFTS = [
  c('CMP-GR-01', pair('G', 'R'), 'Conviction against the need to understand, when a view is challenged.', 'Someone challenges a view you hold. What matters more in the moment?', 'Seseorang mencabar pandangan yang anda pegang. Apa yang lebih penting pada masa itu?', [
    p('Standing by it before I have every answer.', 'Mempertahankannya sebelum saya ada semua jawapan.', 'personal-conviction', 'Standing by a view before every answer matters more.', 'Mempertahankan pandangan sebelum semua jawapan lebih penting.'),
    p('Saying where I stand, even while a question remains.', 'Mengatakan di mana saya berdiri, walaupun satu soalan masih ada.', 'moral-courage', 'Saying where you stand, with a question still open, matters more.', 'Mengatakan pendirian, dengan soalan masih terbuka, lebih penting.'),
    p('Understanding their challenge before I answer.', 'Memahami cabaran mereka sebelum saya menjawab.', 'curiosity', 'Understanding the challenge before you answer matters more.', 'Memahami cabaran sebelum menjawab lebih penting.'),
    p('Seeing whether my view still makes sense at all.', 'Melihat sama ada pandangan saya masih masuk akal.', 'critical-judgement', 'Seeing whether your view still makes sense matters more.', 'Melihat sama ada pandangan anda masih masuk akal lebih penting.'),
  ]),
  c('CMP-GR-02', pair('G', 'R'), 'Acting while unsure, or waiting until the picture is clearer.', 'You are unsure, and waiting has a cost. What do you do?', 'Anda tidak pasti, dan menunggu ada harganya. Apa yang anda buat?', [
    p('I act on what I believe and learn from what happens.', 'Saya bertindak atas apa yang saya percaya dan belajar daripada apa yang berlaku.', 'willingness-to-face-challenges', 'You act on what you believe and learn from what happens.', 'Anda bertindak atas apa yang anda percaya dan belajar daripada apa yang berlaku.'),
    p('I take a small step so I am not only thinking.', 'Saya ambil langkah kecil supaya saya tidak hanya berfikir.', 'initiative', 'You take a small step so you are not only thinking.', 'Anda ambil langkah kecil supaya anda tidak hanya berfikir.'),
    p('I look a little longer, even if the moment cools.', 'Saya lihat sedikit lagi, walaupun saat itu menjadi dingin.', 'curiosity', 'You look a little longer even if the moment cools.', 'Anda lihat sedikit lagi walaupun saat itu menjadi dingin.'),
    p('I wait until I understand what I would be walking into.', 'Saya tunggu sampai saya faham apa yang saya akan masuki.', 'independent-thinking', 'You wait until you understand what you would be walking into.', 'Anda tunggu sampai faham apa yang akan dimasuki.'),
  ]),
  c('CMP-GR-03', pair('G', 'R'), 'A belief you cannot yet justify cleanly.', 'You believe something you cannot yet explain cleanly. What feels more like you?', 'Anda percaya sesuatu yang belum boleh anda terangkan dengan kemas. Apa yang lebih dekat dengan diri anda?', [
    p('I keep the belief and accept that the explanation can come later.', 'Saya kekalkan kepercayaan dan terima penjelasan boleh datang kemudian.', 'personal-conviction', 'You keep the belief and let the explanation come later.', 'Anda kekalkan kepercayaan dan biarkan penjelasan datang kemudian.'),
    p('I will say it, and I will also say what I do not yet know.', 'Saya akan katakan, dan saya juga akan kata apa yang saya belum tahu.', 'moral-courage', 'You will say it, including what you do not yet know.', 'Anda akan mengatakannya, termasuk apa yang belum diketahui.'),
    p('I treat it as a question until the explanation is good enough.', 'Saya layan sebagai soalan sampai penjelasan cukup baik.', 'critical-judgement', 'You treat it as a question until the explanation is good enough.', 'Anda layan sebagai soalan sampai penjelasan cukup baik.'),
    p('I will not hold it as a belief until I understand it.', 'Saya tidak akan pegang sebagai kepercayaan sebelum saya faham.', 'independent-thinking', 'You will not hold it as a belief until you understand it.', 'Anda tidak akan pegang sebagai kepercayaan sebelum faham.'),
  ]),
  c('CMP-GR-04', pair('G', 'R'), 'Reopening a decision you already stood behind.', 'You stood behind a decision. New information arrives. What is harder?', 'Anda sudah pertahankan satu keputusan. Maklumat baharu tiba. Apa yang lebih sukar?', [
    p('Letting go of a stand I took in public.', 'Melepaskan pendirian yang saya ambil di hadapan orang.', 'personal-conviction', 'Letting go of a public stand is harder.', 'Melepaskan pendirian awam lebih sukar.'),
    p('Looking hesitant after I had committed myself.', 'Kelihatan teragak-agak selepas saya sudah komited.', 'initiative', 'Looking hesitant after you committed is harder.', 'Kelihatan teragak-agak selepas komited lebih sukar.'),
    p('Ignoring a fact that changes the picture.', 'Mengabaikan fakta yang mengubah gambaran.', 'critical-judgement', 'Ignoring a fact that changes the picture is harder.', 'Mengabaikan fakta yang mengubah gambaran lebih sukar.'),
    p('Staying with a view I no longer find convincing.', 'Kekal dengan pandangan yang saya tidak lagi rasa meyakinkan.', 'independent-thinking', 'Staying with a view you no longer find convincing is harder.', 'Kekal dengan pandangan yang tidak lagi meyakinkan lebih sukar.'),
  ]),
  c('CMP-GH-01', pair('G', 'H'), 'A personal stand versus a shared promise.', 'Someone you promised to support wants a different choice from the one you believe in. What is heavier?', 'Seseorang yang anda janjikan sokongan mahukan pilihan yang berbeza daripada yang anda percaya. Apa yang lebih berat?', [
    p('Going against what I believe in order to stay.', 'Bertentangan dengan apa yang saya percaya demi untuk kekal.', 'personal-conviction', 'Going against what you believe in order to stay is heavier.', 'Bertentangan dengan apa yang anda percaya demi kekal lebih berat.'),
    p('Staying silent when I think the choice is wrong.', 'Diam apabila saya fikir pilihan itu salah.', 'moral-courage', 'Staying silent when you think the choice is wrong is heavier.', 'Diam apabila anda fikir pilihan itu salah lebih berat.'),
    p('Breaking a promise because I disagree.', 'Memecahkan janji kerana saya tidak setuju.', 'commitment', 'Breaking a promise because you disagree is heavier.', 'Memecahkan janji kerana tidak setuju lebih berat.'),
    p('Leaving them to carry the consequence alone.', 'Meninggalkan mereka menanggung akibat seorang diri.', 'dependability', 'Leaving them to carry the consequence alone is heavier.', 'Meninggalkan mereka menanggung akibat seorang diri lebih berat.'),
  ]),
  c('CMP-GH-02', pair('G', 'H'), 'Speaking up in a close circle versus keeping the peace you promised.', 'In a close circle, something feels wrong. What do you find harder to live with?', 'Dalam kalangan rapat, sesuatu terasa tidak kena. Apa yang lebih sukar untuk diterima?', [
    p('Knowing I saw it and did not say so.', 'Tahu saya nampak tetapi tidak mengatakannya.', 'moral-courage', 'Seeing it and not saying so is harder to live with.', 'Melihat tetapi tidak mengatakan lebih sukar diterima.'),
    p('Protecting my comfort instead of the point I believe.', 'Melindungi keselesaan saya dan bukan perkara yang saya percaya.', 'personal-conviction', 'Protecting comfort instead of your point is harder.', 'Melindungi keselesaan dan bukan pendirian lebih sukar.'),
    p('Becoming the person who unsettles a group that trusted me.', 'Menjadi orang yang menggegarkan kumpulan yang mempercayai saya.', 'commitment', 'Unsettling people who trusted you is harder.', 'Menggegarkan orang yang mempercayai anda lebih sukar.'),
    p('Making the circle less reliable for the people in it.', 'Membuat kalangan itu kurang boleh diharap untuk orang di dalamnya.', 'dependability', 'Making the circle less reliable is harder.', 'Membuat kalangan kurang boleh diharap lebih sukar.'),
  ]),
  c('CMP-GH-03', pair('G', 'H'), 'Starting alone versus staying with a shared task.', 'A shared task is slow. You could move ahead alone. What pulls harder?', 'Tugas bersama berjalan perlahan. Anda boleh bergerak dahulu seorang. Apa yang lebih menarik?', [
    p('The wish to act on what I already think should happen.', 'Keinginan untuk bertindak atas apa yang saya sudah fikir patut berlaku.', 'initiative', 'Acting on what you think should happen pulls harder.', 'Bertindak atas apa yang anda fikir patut berlaku lebih menarik.'),
    p('The discomfort of waiting when I am ready.', 'Ketidakselesaan menunggu apabila saya sudah sedia.', 'willingness-to-face-challenges', 'Waiting when you are ready pulls harder.', 'Menunggu apabila anda sudah sedia lebih menarik.'),
    p('The promise that we would do this together.', 'Janji bahawa kami akan buat ini bersama.', 'commitment', 'The promise to do it together pulls harder.', 'Janji untuk buat bersama lebih menarik.'),
    p('Not leaving people halfway through their part.', 'Tidak meninggalkan orang di tengah bahagian mereka.', 'dependability', 'Not leaving people halfway pulls harder.', 'Tidak meninggalkan orang di tengah jalan lebih menarik.'),
  ]),
  c('CMP-GH-04', pair('G', 'H'), 'Fairness to yourself versus fairness you owe others.', 'A choice is fair to you and costly for others, or the other way around. What do you watch?', 'Satu pilihan adil untuk anda dan mahal untuk orang lain, atau sebaliknya. Apa yang anda perhatikan?', [
    p('Whether I am abandoning what I think is right.', 'Sama ada saya meninggalkan apa yang saya fikir betul.', 'personal-conviction', 'You watch whether you are abandoning what you think is right.', 'Anda perhatikan sama ada anda meninggalkan apa yang anda fikir betul.'),
    p('Whether I would respect myself afterwards.', 'Sama ada saya akan hormat diri sendiri selepas itu.', 'moral-courage', 'You watch whether you would respect yourself afterwards.', 'Anda perhatikan sama ada anda akan hormat diri sendiri selepas itu.'),
    p('Whether other people are carrying more than their share.', 'Sama ada orang lain menanggung lebih daripada bahagian mereka.', 'fairness', 'You watch whether others carry more than their share.', 'Anda perhatikan sama ada orang lain menanggung lebih daripada bahagian mereka.'),
    p('Whether I am still someone they can count on.', 'Sama ada saya masih seseorang yang mereka boleh harapkan.', 'dependability', 'You watch whether you are still someone they can count on.', 'Anda perhatikan sama ada anda masih seseorang yang boleh diharapkan.'),
  ]),
  c('CMP-GS-01', pair('G', 'S'), 'A principle that may spoil a result you want.', 'Doing what you believe would make a result harder to reach. What do you protect?', 'Buat apa yang anda percaya akan membuat hasil lebih sukar dicapai. Apa yang anda lindungi?', [
    p('The principle, even if the result slips.', 'Prinsip itu, walaupun hasilnya terlepas.', 'personal-conviction', 'You protect the principle even if the result slips.', 'Anda lindungi prinsip walaupun hasil terlepas.'),
    p('My willingness to pay a personal cost.', 'Kesediaan saya untuk bayar harga peribadi.', 'willingness-to-face-challenges', 'You protect your willingness to pay a personal cost.', 'Anda lindungi kesediaan untuk bayar harga peribadi.'),
    p('The result, if I can reach it without pretending.', 'Hasil itu, jika saya boleh capai tanpa berpura-pura.', 'determination', 'You protect the result if you can reach it without pretending.', 'Anda lindungi hasil jika boleh dicapai tanpa berpura-pura.'),
    p('A workable path to the outcome I still want.', 'Laluan yang boleh digunakan ke hasil yang saya masih mahu.', 'resourcefulness', 'You protect a workable path to the outcome.', 'Anda lindungi laluan yang boleh digunakan ke hasil itu.'),
  ]),
  c('CMP-GS-02', pair('G', 'S'), 'Adapting a plan versus refusing to bend.', 'A plan can succeed if you soften a line you cared about. What is more like you?', 'Rancangan boleh berjaya jika anda lembutkan garis yang anda peduli. Apa yang lebih dekat dengan diri anda?', [
    p('I keep the line and accept a smaller result.', 'Saya kekalkan garis itu dan terima hasil yang lebih kecil.', 'personal-conviction', 'You keep the line and accept a smaller result.', 'Anda kekalkan garis dan terima hasil yang lebih kecil.'),
    p('I would rather lose the result than cross that line.', 'Saya lebih rela hilang hasil daripada lintasi garis itu.', 'moral-courage', 'You would rather lose the result than cross the line.', 'Anda lebih rela hilang hasil daripada melintasi garis.'),
    p('I adapt the line if the result still deserves the effort.', 'Saya laras garis jika hasil itu masih layak diusahakan.', 'adaptability', 'You adapt the line if the result still deserves the effort.', 'Anda laras garis jika hasil masih layak diusahakan.'),
    p('I find a version of the result that does not need the line to break.', 'Saya cari versi hasil yang tidak perlukan garis itu pecah.', 'resourcefulness', 'You look for a result that does not need the line to break.', 'Anda cari hasil yang tidak perlukan garis itu pecah.'),
  ]),
  c('CMP-GS-03', pair('G', 'S'), 'A risk taken for its own rightness, or for what it wins.', 'A risk is in front of you. What makes it worth taking?', 'Satu risiko ada di hadapan anda. Apa yang membuatkan ia berbaloi diambil?', [
    p('I believe it is the right risk, whatever it returns.', 'Saya percaya ia risiko yang betul, apa pun yang ia pulangkan.', 'personal-conviction', 'The risk is worth it because you believe it is the right one.', 'Risiko berbaloi kerana anda percaya ia yang betul.'),
    p('Not taking it would mean hiding from something I should face.', 'Tidak mengambilnya bermaksud sembunyi daripada sesuatu yang saya patut hadapi.', 'willingness-to-face-challenges', 'Not taking it would mean hiding from something you should face.', 'Tidak mengambilnya bermaksud sembunyi daripada sesuatu yang patut dihadapi.'),
    p('The outcome is valuable enough to justify the risk.', 'Hasilnya cukup bernilai untuk menjustifikasikan risiko.', 'foresight', 'The outcome is valuable enough to justify the risk.', 'Hasilnya cukup bernilai untuk menjustifikasikan risiko.'),
    p('I can see a way to take it without wasting the chance.', 'Saya nampak cara untuk mengambilnya tanpa membazir peluang.', 'resourcefulness', 'You can see a way to take it without wasting the chance.', 'Anda nampak cara untuk mengambilnya tanpa membazir peluang.'),
  ]),
  c('CMP-GS-04', pair('G', 'S'), 'Speaking plainly when a softer approach would get the result.', 'Plain speech might cost you the result. A softer approach might get it. What do you resist?', 'Kata yang terus terang mungkin rugikan hasil. Cara yang lebih lembut mungkin mendapatkannya. Apa yang anda tentang?', [
    p('Softening a truth I think should be said.', 'Melembutkan kebenaran yang saya fikir patut dikatakan.', 'moral-courage', 'You resist softening a truth you think should be said.', 'Anda tentang melembutkan kebenaran yang patut dikatakan.'),
    p('Choosing the result over what I believe.', 'Memilih hasil mengatasi apa yang saya percaya.', 'personal-conviction', 'You resist choosing the result over what you believe.', 'Anda tentang memilih hasil mengatasi apa yang anda percaya.'),
    p('Losing a result I had a real way to reach.', 'Kehilangan hasil yang saya ada cara nyata untuk capai.', 'determination', 'You resist losing a result you had a real way to reach.', 'Anda tentang kehilangan hasil yang ada cara nyata untuk dicapai.'),
    p('Using a harder style when a workable one exists.', 'Menggunakan gaya yang lebih keras apabila gaya yang boleh digunakan wujud.', 'adaptability', 'You resist a harder style when a workable one exists.', 'Anda tentang gaya yang lebih keras apabila gaya yang boleh digunakan wujud.'),
  ]),
  c('CMP-RH-01', pair('R', 'H'), 'Understanding a person versus staying a reliable presence.', 'A friend is upset and also confusing. What do you give first?', 'Seorang kawan kecewa dan juga mengelirukan. Apa yang anda beri dahulu?', [
    p('An honest attempt to understand what is actually going on.', 'Cubaan jujur untuk faham apa yang sebenarnya berlaku.', 'curiosity', 'You give an honest attempt to understand what is going on.', 'Anda beri cubaan jujur untuk faham apa yang berlaku.'),
    p('A question that might clarify things, even if it is not comforting.', 'Soalan yang mungkin menjernihkan, walaupun ia tidak menenangkan.', 'independent-thinking', 'You give a question that might clarify, even if it is not comforting.', 'Anda beri soalan yang mungkin menjernihkan, walaupun tidak menenangkan.'),
    p('My presence, even before I understand.', 'Kehadiran saya, walaupun sebelum saya faham.', 'dependability', 'You give your presence before you understand.', 'Anda beri kehadiran sebelum anda faham.'),
    p('The reliability of not making this about my curiosity.', 'Kebolehpercayaan untuk tidak jadikan ini tentang rasa ingin tahu saya.', 'commitment', 'You refuse to make their upset about your curiosity.', 'Anda enggan jadikan kekecewaan mereka tentang rasa ingin tahu anda.'),
  ]),
  c('CMP-RH-02', pair('R', 'H'), 'An independent conclusion versus a shared commitment.', 'Your own conclusion and a commitment you share are pulling apart. What do you guard?', 'Kesimpulan sendiri dan komitmen yang dikongsi sedang berpisah. Apa yang anda jaga?', [
    p('The right to reach my own conclusion.', 'Hak untuk sampai kepada kesimpulan sendiri.', 'independent-thinking', 'You guard the right to reach your own conclusion.', 'Anda jaga hak untuk sampai kepada kesimpulan sendiri.'),
    p('The chance to understand this properly, even if it takes longer.', 'Peluang untuk faham ini dengan betul, walaupun ia mengambil masa lebih lama.', 'curiosity', 'You guard the chance to understand it properly.', 'Anda jaga peluang untuk memahaminya dengan betul.'),
    p('The commitment, until I have been honest with the other person.', 'Komitmen itu, sampai saya jujur dengan orang yang satu lagi.', 'commitment', 'You guard the commitment until you have been honest.', 'Anda jaga komitmen sampai anda jujur.'),
    p('Not becoming someone who thinks their way out of showing up.', 'Tidak menjadi orang yang berfikir untuk keluar daripada hadir.', 'dependability', 'You guard against thinking your way out of showing up.', 'Anda jaga diri daripada berfikir untuk mengelak hadir.'),
  ]),
  c('CMP-RH-03', pair('R', 'H'), 'A new perspective versus an existing loyalty.', 'A new perspective would change how you treat a loyalty. What is harder to set down?', 'Perspektif baharu akan mengubah cara anda layan satu kesetiaan. Apa yang lebih sukar diletakkan?', [
    p('A question I have not finished asking.', 'Soalan yang saya belum selesai tanya.', 'curiosity', 'An unfinished question is harder to set down.', 'Soalan yang belum selesai lebih sukar diletakkan.'),
    p('My own reading of the situation.', 'Bacaan saya sendiri tentang situasi itu.', 'independent-thinking', 'Your own reading of the situation is harder to set down.', 'Bacaan anda sendiri tentang situasi lebih sukar diletakkan.'),
    p('A loyalty that was there before the new perspective.', 'Kesetiaan yang ada sebelum perspektif baharu.', 'commitment', 'A loyalty that came first is harder to set down.', 'Kesetiaan yang datang dahulu lebih sukar diletakkan.'),
    p('The steady treatment people already expect from me.', 'Layanan tetap yang orang sudah harapkan daripada saya.', 'dependability', 'The steady treatment people expect is harder to set down.', 'Layanan tetap yang orang harapkan lebih sukar diletakkan.'),
  ]),
  c('CMP-RH-04', pair('R', 'H'), 'Being fair in judgement versus being fair in staying.', 'Two kinds of fairness are available. Which one do you reach for?', 'Dua jenis keadilan ada. Yang mana anda capai?', [
    p('Fairness to the facts, even if the conclusion is uncomfortable.', 'Keadilan kepada fakta, walaupun kesimpulannya tidak selesa.', 'critical-judgement', 'You reach for fairness to the facts.', 'Anda capai keadilan kepada fakta.'),
    p('A conclusion I could defend to someone who disagrees.', 'Kesimpulan yang saya boleh pertahankan kepada seseorang yang tidak setuju.', 'independent-thinking', 'You reach for a conclusion you could defend.', 'Anda capai kesimpulan yang boleh dipertahankan.'),
    p('Fairness in not leaving someone out of the outcome.', 'Keadilan dalam tidak meninggalkan seseorang di luar hasil.', 'fairness', 'You reach for not leaving someone out of the outcome.', 'Anda capai untuk tidak meninggalkan seseorang di luar hasil.'),
    p('Staying long enough that people are not rushed.', 'Kekal cukup lama supaya orang tidak disegerakan.', 'patience', 'You reach for staying long enough that people are not rushed.', 'Anda capai kekal cukup lama supaya orang tidak disegerakan.'),
  ]),
  c('CMP-RS-01', pair('R', 'S'), 'Understanding for its own sake versus a useful outcome.', 'You discover something interesting with no obvious use. What do you do?', 'Anda temui sesuatu yang menarik tanpa kegunaan yang jelas. Apa yang anda buat?', [
    p('I keep exploring because understanding it is enough.', 'Saya terus teroka kerana memahaminya sudah memadai.', 'curiosity', 'Understanding it is enough reason to keep exploring.', 'Memahaminya sudah cukup sebagai alasan untuk terus teroka.'),
    p('I explore it a little further even if I may never use it.', 'Saya teroka sedikit lagi walaupun saya mungkin tidak akan gunakannya.', 'independent-thinking', 'You explore a little further even if you may never use it.', 'Anda teroka sedikit lagi walaupun mungkin tidak akan menggunakannya.'),
    p('I continue if I can see some future use.', 'Saya teruskan jika saya nampak kegunaan masa depan.', 'foresight', 'You continue if you can see a future use.', 'Anda teruskan jika nampak kegunaan masa depan.'),
    p('I move on to something more relevant to what I am trying to do.', 'Saya beralih kepada sesuatu yang lebih relevan dengan apa yang saya cuba buat.', 'determination', 'You move on to something more relevant to what you are trying to do.', 'Anda beralih kepada sesuatu yang lebih relevan dengan apa yang cuba dibuat.'),
  ]),
  c('CMP-RS-02', pair('R', 'S'), 'A question you enjoy versus a result you need.', 'You can spend the evening on a question you enjoy or a result you need. What wins more often?', 'Anda boleh habiskan petang dengan soalan yang anda suka atau hasil yang anda perlukan. Apa yang lebih kerap menang?', [
    p('The question, because I want to know.', 'Soalan itu, kerana saya mahu tahu.', 'curiosity', 'The question wins because you want to know.', 'Soalan menang kerana anda mahu tahu.'),
    p('The question, if it might change how I see things.', 'Soalan itu, jika ia mungkin mengubah cara saya melihat.', 'originality', 'The question wins if it might change how you see things.', 'Soalan menang jika ia mungkin mengubah cara anda melihat.'),
    p('The result, if tonight actually moves it.', 'Hasil itu, jika malam ini benar-benar menggerakkannya.', 'determination', 'The result wins if tonight actually moves it.', 'Hasil menang jika malam ini benar-benar menggerakkannya.'),
    p('The result, because I already know what it is for.', 'Hasil itu, kerana saya sudah tahu ia untuk apa.', 'foresight', 'The result wins because you know what it is for.', 'Hasil menang kerana anda tahu ia untuk apa.'),
  ]),
  c('CMP-RS-03', pair('R', 'S'), 'Changing your mind for accuracy or for advantage.', 'New information could change your plan. What makes you use it?', 'Maklumat baharu boleh mengubah rancangan anda. Apa yang membuat anda menggunakannya?', [
    p('It shows me I had misunderstood.', 'Ia menunjukkan saya telah salah faham.', 'critical-judgement', 'You use it because it shows a misunderstanding.', 'Anda gunakan kerana ia menunjukkan salah faham.'),
    p('It opens a more interesting way to see the problem.', 'Ia membuka cara yang lebih menarik untuk lihat masalah itu.', 'originality', 'You use it because it opens a more interesting view.', 'Anda gunakan kerana ia membuka pandangan yang lebih menarik.'),
    p('It improves the result I am aiming at.', 'Ia memperbaiki hasil yang saya tuju.', 'foresight', 'You use it because it improves the result.', 'Anda gunakan kerana ia memperbaiki hasil.'),
    p('It gives me a better route than the one I had.', 'Ia beri saya laluan yang lebih baik daripada yang saya ada.', 'resourcefulness', 'You use it because it gives a better route.', 'Anda gunakan kerana ia beri laluan yang lebih baik.'),
  ]),
  c('CMP-RS-04', pair('R', 'S'), 'Leaving a mystery unfinished versus leaving a goal unfinished.', 'You cannot finish both a mystery and a goal tonight. Which unfinished thing bothers you more?', 'Anda tidak boleh siapkan misteri dan matlamat malam ini. Perkara yang belum selesai mana yang lebih mengganggu?', [
    p('The mystery I was close to understanding.', 'Misteri yang saya hampir faham.', 'curiosity', 'An almost-understood mystery bothers you more.', 'Misteri yang hampir difahami lebih mengganggu.'),
    p('Stopping before my own conclusion was honest.', 'Berhenti sebelum kesimpulan saya sendiri jujur.', 'independent-thinking', 'Stopping before your own conclusion was honest bothers you more.', 'Berhenti sebelum kesimpulan sendiri jujur lebih mengganggu.'),
    p('A goal that will be further away tomorrow.', 'Matlamat yang akan lebih jauh esok.', 'determination', 'A goal that will be further away bothers you more.', 'Matlamat yang akan lebih jauh lebih mengganggu.'),
    p('A chance I could have used and did not.', 'Peluang yang saya boleh guna tetapi tidak.', 'resourcefulness', 'A chance you could have used bothers you more.', 'Peluang yang boleh digunakan tetapi tidak lebih mengganggu.'),
  ]),
  c('CMP-HS-01', pair('H', 'S'), 'An existing promise versus what an opportunity would let you achieve. Trying to keep both is a mild lean, not the strongest pull toward the opportunity.', 'A new opportunity clashes with a promise you\'ve already made. What do you think about first?', 'Ada peluang baru, tapi ia bertembung dengan janji yang anda dah buat. Apa yang anda fikirkan dulu?', [
    p('The promise. I already said yes.', 'Janji itu. Saya dah kata ya.', 'commitment', 'You think of the promise first.', 'Anda fikir janji itu dulu.'),
    p('The person who is counting on me.', 'Orang yang tengah harapkan saya.', 'dependability', 'You think of the person who is counting on you.', 'Anda fikir orang yang harapkan anda.'),
    p('Whether I can keep my word and still take the opportunity.', 'Sama ada saya boleh tepati janji dan ambil peluang itu sekali.', 'adaptability', 'You look for a way to keep your word and still take the opportunity. That is a mild lean toward the opportunity, not a decision to drop the promise.', 'Anda cari jalan untuk tepati janji dan ambil peluang. Ini condong sedikit ke peluang, bukan buang janji.'),
    p('What I could achieve if I take this opportunity.', 'Apa yang boleh saya capai kalau ambil peluang ini.', 'foresight', 'You think first about what you could achieve by taking the opportunity.', 'Anda fikir dulu apa yang boleh dicapai kalau ambil peluang.'),
  ]),
  c('CMP-HS-02', pair('H', 'S'), 'Shared responsibility versus a long-term aim.', 'Time is short. You can support people now or push a longer aim. What feels more necessary?', 'Masa singkat. Anda boleh sokong orang sekarang atau tolak tujuan yang lebih panjang. Apa yang lebih perlu?', [
    p('Being there for the responsibility I already share.', 'Saya nak ada untuk tanggungjawab yang saya dah kongsi.', 'dependability', 'The responsibility you already share feels more necessary.', 'Tanggungjawab yang anda dah kongsi lebih perlu.'),
    p('Not letting people discover they were on their own.', 'Saya tak nak orang rasa mereka kena hadap seorang.', 'commitment', 'You don\'t want people to find they were left to face it alone.', 'Anda tak nak orang rasa mereka kena hadap seorang.'),
    p('The longer aim, if missing it costs more than this week.', 'Tujuan yang lebih panjang, jika terlepasnya lebih mahal daripada minggu ini.', 'foresight', 'The longer aim feels necessary if missing it costs more than this week.', 'Tujuan lebih panjang perlu jika terlepasnya lebih mahal daripada minggu ini.'),
    p('Using this week in the way that most protects the aim.', 'Menggunakan minggu ini dengan cara yang paling melindungi tujuan.', 'determination', 'Using the week to protect the aim feels necessary.', 'Menggunakan minggu untuk melindungi tujuan terasa perlu.'),
  ]),
  c('CMP-HS-03', pair('H', 'S'), 'Patience with people versus pace toward an outcome.', 'Progress is slower because you are waiting for other people. What do you accept more easily?', 'Kemajuan lebih perlahan kerana anda menunggu orang lain. Apa yang lebih mudah anda terima?', [
    p('A slower pace, if it keeps faith with them.', 'Kadar yang lebih perlahan, jika ia menepati kepercayaan dengan mereka.', 'patience', 'A slower pace that keeps faith is easier to accept.', 'Kadar lebih perlahan yang menepati kepercayaan lebih mudah diterima.'),
    p('Repeating myself so nobody is left behind.', 'Mengulang diri supaya tiada siapa tertinggal.', 'dependability', 'Repeating yourself so nobody is left behind is easier to accept.', 'Mengulang diri supaya tiada siapa tertinggal lebih mudah diterima.'),
    p('A tighter pace, if the outcome needs it.', 'Kadar yang lebih ketat, jika hasil memerlukannya.', 'determination', 'A tighter pace is easier to accept if the outcome needs it.', 'Kadar lebih ketat lebih mudah diterima jika hasil memerlukannya.'),
    p('Changing the plan so the outcome does not depend on the wait.', 'Mengubah rancangan supaya hasil tidak bergantung pada penantian.', 'adaptability', 'Changing the plan so the outcome does not depend on the wait is easier.', 'Mengubah rancangan supaya hasil tidak bergantung pada penantian lebih mudah.'),
  ]),
  c('CMP-HS-04', pair('H', 'S'), 'Care for the life you already have versus a goal that could change your future.', 'When you think about the next year, what matters most to you?', 'Bila anda fikir pasal tahun depan, apa yang paling penting untuk anda?', [
    p('The people and the promises already in my life.', 'Orang dan janji yang dah ada dalam hidup saya.', 'commitment', 'People and promises already in your life matter most.', 'Orang dan janji yang dah ada paling penting.'),
    p('Being there for the people who need me.', 'Saya nak ada untuk orang yang perlukan saya.', 'dependability', 'Being there for the people who need you matters most.', 'Ada untuk orang yang perlukan anda paling penting.'),
    p('Achieving a goal that could change my future.', 'Saya nak capai matlamat yang boleh ubah masa depan saya.', 'foresight', 'A goal that could change your future matters most.', 'Matlamat yang boleh ubah masa depan paling penting.'),
    p('Making the choices that turn that goal into something real.', 'Saya nak buat pilihan yang jadikan matlamat itu betul-betul jadi.', 'determination', 'The choices that make the goal real matter most.', 'Pilihan yang jadikan matlamat itu nyata paling penting.'),
  ]),
]
