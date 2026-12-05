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
  c('CMP-GR-01', pair('G', 'R'), 'Conviction against the need to understand, when a view is challenged.', 'Someone challenges your opinion. What matters more to you at that moment?', 'Seseorang mencabar pendapat anda. Apa yang lebih penting bagi anda ketika itu?', [
    p('Stand by my opinion even before I have all the answers.', 'Pertahankan pendapat saya walaupun belum ada semua jawapan.', 'personal-conviction', 'Standing by a view before every answer matters more.', 'Mempertahankan pandangan sebelum semua jawapan lebih penting.'),
    p('Say what I believe, even if I still have a question.', 'Nyatakan pendirian saya walaupun masih ada persoalan.', 'moral-courage', 'Saying where you stand, with a question still open, matters more.', 'Mengatakan pendirian, dengan soalan masih terbuka, lebih penting.'),
    p('Understand why they disagree before I answer.', 'Faham kenapa mereka tak setuju sebelum saya jawab.', 'curiosity', 'Understanding the challenge before you answer matters more.', 'Memahami cabaran sebelum menjawab lebih penting.'),
    p('Check whether my opinion still makes sense.', 'Semak sama ada pendapat saya masih masuk akal.', 'critical-judgement', 'Seeing whether your view still makes sense matters more.', 'Melihat sama ada pandangan anda masih masuk akal lebih penting.'),
  ]),
  c('CMP-GR-02', pair('G', 'R'), 'Acting while unsure, or waiting until the picture is clearer.', 'You\'re unsure, but waiting could cost you something. What do you do?', 'Anda masih tak pasti, tetapi menunggu mungkin menyebabkan anda kehilangan sesuatu. Apa yang anda buat?', [
    p('Act on what I believe and learn from what happens.', 'Bertindak mengikut kepercayaan saya dan belajar daripada apa yang berlaku.', 'willingness-to-face-challenges', 'You act on what you believe and learn from what happens.', 'Anda bertindak atas apa yang anda percaya dan belajar daripada apa yang berlaku.'),
    p('Take a small step instead of just thinking about it.', 'Ambil satu langkah kecil supaya saya tak sekadar berfikir.', 'initiative', 'You take a small step so you are not only thinking.', 'Anda ambil langkah kecil supaya anda tidak hanya berfikir.'),
    p('Look into it a little longer, even if the opportunity starts to fade.', 'Cari tahu sedikit lagi walaupun peluang itu semakin berlalu.', 'curiosity', 'You look a little longer even if the moment cools.', 'Anda lihat sedikit lagi walaupun saat itu menjadi dingin.'),
    p('Wait until I understand what I\'m getting into.', 'Tunggu sampai saya faham apa yang akan saya hadapi.', 'independent-thinking', 'You wait until you understand what you would be walking into.', 'Anda tunggu sampai faham apa yang akan dimasuki.'),
  ]),
  c('CMP-GR-03', pair('G', 'R'), 'A belief you cannot yet justify cleanly.', 'You believe in something but can\'t explain it clearly yet. Which sounds more like you?', 'Anda percaya pada sesuatu tetapi belum boleh menerangkannya dengan jelas. Pilihan mana yang lebih menggambarkan diri anda?', [
    p('Keep believing in it and accept that I can explain it later.', 'Terus percaya dan terima bahawa saya boleh menerangkannya kemudian.', 'personal-conviction', 'You keep the belief and let the explanation come later.', 'Anda kekalkan kepercayaan dan biarkan penjelasan datang kemudian.'),
    p('Say what I believe and admit what I don\'t know yet.', 'Nyatakan kepercayaan saya dan akui apa yang belum saya tahu.', 'moral-courage', 'You will say it, including what you do not yet know.', 'Anda akan mengatakannya, termasuk apa yang belum diketahui.'),
    p('Treat it as an open question until I have a good explanation.', 'Anggap ia sebagai persoalan sehingga saya ada penjelasan yang cukup baik.', 'critical-judgement', 'You treat it as a question until the explanation is good enough.', 'Anda layan sebagai soalan sampai penjelasan cukup baik.'),
    p('Don\'t accept it as a belief until I understand it.', 'Tak terima sebagai kepercayaan sehingga saya memahaminya.', 'independent-thinking', 'You will not hold it as a belief until you understand it.', 'Anda tidak akan pegang sebagai kepercayaan sebelum faham.'),
  ]),
  c('CMP-GR-04', pair('G', 'R'), 'Reopening a decision you already stood behind.', 'You\'ve openly supported a decision, but new information comes up. What is harder for you?', 'Anda dah menyokong satu keputusan secara terbuka, tetapi maklumat baru muncul. Apa yang lebih susah bagi anda?', [
    p('Giving up a position I took in front of others.', 'Melepaskan pendirian yang saya nyatakan di hadapan orang lain.', 'personal-conviction', 'Letting go of a public stand is harder.', 'Melepaskan pendirian awam lebih sukar.'),
    p('Looking unsure after I\'ve already committed to it.', 'Kelihatan tak yakin selepas saya dah memberi komitmen.', 'initiative', 'Looking hesitant after you committed is harder.', 'Kelihatan teragak-agak selepas komited lebih sukar.'),
    p('Ignoring a fact that changes my understanding of the situation.', 'Mengabaikan fakta yang mengubah pemahaman saya tentang keadaan itu.', 'critical-judgement', 'Ignoring a fact that changes the picture is harder.', 'Mengabaikan fakta yang mengubah gambaran lebih sukar.'),
    p('Keeping an opinion I no longer find convincing.', 'Kekal dengan pendapat yang dah tak meyakinkan saya.', 'independent-thinking', 'Staying with a view you no longer find convincing is harder.', 'Kekal dengan pandangan yang tidak lagi meyakinkan lebih sukar.'),
  ]),
  c('CMP-GH-01', pair('G', 'H'), 'A personal stand versus a shared promise.', 'Someone you promised to support wants to make a choice you disagree with. What feels harder?', 'Seseorang yang anda dah janji untuk sokong mahu buat pilihan yang anda tak setuju. Apa yang lebih berat bagi anda?', [
    p('Going against my beliefs to stay by their side.', 'Bertentangan dengan kepercayaan sendiri demi terus bersama mereka.', 'personal-conviction', 'Going against what you believe in order to stay is heavier.', 'Bertentangan dengan apa yang anda percaya demi kekal lebih berat.'),
    p('Staying quiet when I think their choice is wrong.', 'Berdiam diri apabila saya rasa pilihan mereka salah.', 'moral-courage', 'Staying silent when you think the choice is wrong is heavier.', 'Diam apabila anda fikir pilihan itu salah lebih berat.'),
    p('Breaking my promise because I disagree.', 'Mungkir janji kerana saya tak setuju.', 'commitment', 'Breaking a promise because you disagree is heavier.', 'Memecahkan janji kerana tidak setuju lebih berat.'),
    p('Leaving them to face the consequences alone.', 'Biarkan mereka tanggung akibatnya seorang diri.', 'dependability', 'Leaving them to carry the consequence alone is heavier.', 'Meninggalkan mereka menanggung akibat seorang diri lebih berat.'),
  ]),
  c('CMP-GH-02', pair('G', 'H'), 'Speaking up in a close circle versus keeping the peace you promised.', 'Something feels wrong in your close group of friends or family. What would be harder to accept?', 'Ada sesuatu yang terasa tak kena dalam kumpulan rapat anda. Apa yang lebih susah untuk anda terima?', [
    p('Knowing I noticed the problem but said nothing.', 'Tahu saya nampak masalah itu tetapi tak bersuara.', 'moral-courage', 'Seeing it and not saying so is harder to live with.', 'Melihat tetapi tidak mengatakan lebih sukar diterima.'),
    p('Choosing my own comfort instead of standing up for what I believe.', 'Memilih keselesaan sendiri daripada pertahankan apa yang saya percaya.', 'personal-conviction', 'Protecting comfort instead of your point is harder.', 'Melindungi keselesaan dan bukan pendirian lebih sukar.'),
    p('Causing trouble in a group that trusted me.', 'Menjadi orang yang mengganggu keharmonian kumpulan yang mempercayai saya.', 'commitment', 'Unsettling people who trusted you is harder.', 'Menggegarkan orang yang mempercayai anda lebih sukar.'),
    p('Making the group less dependable for its members.', 'Membuatkan ahli kumpulan kurang boleh bergantung pada satu sama lain.', 'dependability', 'Making the circle less reliable is harder.', 'Membuat kalangan kurang boleh diharap lebih sukar.'),
  ]),
  c('CMP-GH-03', pair('G', 'H'), 'Starting alone versus staying with a shared task.', 'A group task is moving slowly, but you could continue alone. What matters more to you?', 'Tugas bersama berjalan perlahan, tetapi anda boleh teruskan seorang diri. Apa yang lebih penting bagi anda?', [
    p('Acting on what I already believe should happen.', 'Bertindak mengikut apa yang saya percaya patut dibuat.', 'initiative', 'Acting on what you think should happen pulls harder.', 'Bertindak atas apa yang anda fikir patut berlaku lebih menarik.'),
    p('Not wanting to keep waiting when I\'m ready.', 'Tak mahu terus menunggu apabila saya dah bersedia.', 'willingness-to-face-challenges', 'Waiting when you are ready pulls harder.', 'Menunggu apabila anda sudah sedia lebih menarik.'),
    p('Keeping our promise to do it together.', 'Menepati janji untuk buat bersama-sama.', 'commitment', 'The promise to do it together pulls harder.', 'Janji untuk buat bersama lebih menarik.'),
    p('Not leaving others halfway through their part.', 'Tak tinggalkan orang lain ketika bahagian mereka masih belum selesai.', 'dependability', 'Not leaving people halfway pulls harder.', 'Tidak meninggalkan orang di tengah jalan lebih menarik.'),
  ]),
  c('CMP-GH-04', pair('G', 'H'), 'Fairness to yourself versus fairness you owe others.', 'A choice is fair to you but difficult for others, or the other way around. What do you pay attention to?', 'Satu pilihan adil untuk anda tetapi membebankan orang lain, atau sebaliknya. Apa yang anda beri perhatian?', [
    p('Whether I\'m giving up what I believe is right.', 'Sama ada saya mengabaikan apa yang saya percaya betul.', 'personal-conviction', 'You watch whether you are abandoning what you think is right.', 'Anda perhatikan sama ada anda meninggalkan apa yang anda fikir betul.'),
    p('Whether I\'ll still respect myself afterwards.', 'Sama ada saya masih boleh menghormati diri sendiri selepas itu.', 'moral-courage', 'You watch whether you would respect yourself afterwards.', 'Anda perhatikan sama ada anda akan hormat diri sendiri selepas itu.'),
    p('Whether others are carrying more than their fair share.', 'Sama ada orang lain menanggung lebih daripada bahagian yang sepatutnya.', 'fairness', 'You watch whether others carry more than their share.', 'Anda perhatikan sama ada orang lain menanggung lebih daripada bahagian mereka.'),
    p('Whether I\'m still someone others can rely on.', 'Sama ada saya masih seseorang yang boleh diharapkan oleh orang lain.', 'dependability', 'You watch whether you are still someone they can count on.', 'Anda perhatikan sama ada anda masih seseorang yang boleh diharapkan.'),
  ]),
  c('CMP-GS-01', pair('G', 'S'), 'A principle that may spoil a result you want.', 'Following your beliefs could make your goal harder to reach. What do you protect?', 'Mengikut kepercayaan anda mungkin buat matlamat lebih susah dicapai. Apa yang anda tetap jaga?', [
    p('My principle, even if I lose the result.', 'Prinsip saya, walaupun hasilnya tak tercapai.', 'personal-conviction', 'You protect the principle even if the result slips.', 'Anda lindungi prinsip walaupun hasil terlepas.'),
    p('My willingness to make a personal sacrifice.', 'Kesanggupan saya untuk berkorban.', 'willingness-to-face-challenges', 'You protect your willingness to pay a personal cost.', 'Anda lindungi kesediaan untuk bayar harga peribadi.'),
    p('The result, if I can achieve it without pretending.', 'Hasil itu, jika boleh dicapai tanpa berpura-pura.', 'determination', 'You protect the result if you can reach it without pretending.', 'Anda lindungi hasil jika boleh dicapai tanpa berpura-pura.'),
    p('A realistic way to reach the result I still want.', 'Cara yang boleh digunakan untuk capai hasil yang masih saya mahu.', 'resourcefulness', 'You protect a workable path to the outcome.', 'Anda lindungi laluan yang boleh digunakan ke hasil itu.'),
  ]),
  c('CMP-GS-02', pair('G', 'S'), 'Adapting a plan versus refusing to bend.', 'A plan could succeed if you\'re more flexible about a limit you care about. Which sounds more like you?', 'Rancangan boleh berjaya jika anda longgarkan batas yang penting bagi anda. Pilihan mana yang lebih menggambarkan diri anda?', [
    p('Keep the limit and accept a smaller result.', 'Kekalkan batas itu dan terima hasil yang lebih kecil.', 'personal-conviction', 'You keep the line and accept a smaller result.', 'Anda kekalkan garis dan terima hasil yang lebih kecil.'),
    p('I\'d rather lose the result than cross that limit.', 'Saya lebih rela tak dapat hasil daripada melanggar batas itu.', 'moral-courage', 'You would rather lose the result than cross the line.', 'Anda lebih rela hilang hasil daripada melintasi garis.'),
    p('Adjust the limit if the result is still worth the effort.', 'Ubah batas itu jika hasilnya masih berbaloi diusahakan.', 'adaptability', 'You adapt the line if the result still deserves the effort.', 'Anda laras garis jika hasil masih layak diusahakan.'),
    p('Find a way to get a result without breaking the limit.', 'Cari cara untuk dapat hasil tanpa melanggar batas itu.', 'resourcefulness', 'You look for a result that does not need the line to break.', 'Anda cari hasil yang tidak perlukan garis itu pecah.'),
  ]),
  c('CMP-GS-03', pair('G', 'S'), 'A risk taken for its own rightness, or for what it wins.', 'You have a chance to take a risk. What makes it worth taking?', 'Anda berdepan dengan satu risiko. Apa yang buat risiko itu berbaloi untuk diambil?', [
    p('I believe it\'s the right risk to take, whatever the result.', 'Saya percaya risiko itu betul untuk diambil, apa pun hasilnya.', 'personal-conviction', 'The risk is worth it because you believe it is the right one.', 'Risiko berbaloi kerana anda percaya ia yang betul.'),
    p('Avoiding it would mean hiding from something I should face.', 'Mengelaknya bermakna saya lari daripada sesuatu yang patut saya hadapi.', 'willingness-to-face-challenges', 'Not taking it would mean hiding from something you should face.', 'Tidak mengambilnya bermaksud sembunyi daripada sesuatu yang patut dihadapi.'),
    p('The result is valuable enough to be worth the risk.', 'Hasilnya cukup bernilai untuk risiko yang diambil.', 'foresight', 'The outcome is valuable enough to justify the risk.', 'Hasilnya cukup bernilai untuk menjustifikasikan risiko.'),
    p('I see a way to take the risk without wasting the opportunity.', 'Saya nampak cara untuk ambil risiko tanpa mensia-siakan peluang.', 'resourcefulness', 'You can see a way to take it without wasting the chance.', 'Anda nampak cara untuk mengambilnya tanpa membazir peluang.'),
  ]),
  c('CMP-GS-04', pair('G', 'S'), 'Speaking plainly when a softer approach would get the result.', 'Speaking directly could cost you the result, but speaking gently might help you get it. What would you find harder to accept?', 'Bercakap terus terang mungkin buat anda tak dapat hasil yang diingini, tetapi bercakap dengan lebih lembut mungkin membantu. Apa yang lebih susah untuk anda terima?', [
    p('Softening a truth I believe should be said openly.', 'Melembutkan kebenaran yang saya rasa patut dinyatakan secara terus terang.', 'moral-courage', 'You resist softening a truth you think should be said.', 'Anda tentang melembutkan kebenaran yang patut dikatakan.'),
    p('Choosing the result over what I believe.', 'Mengutamakan hasil daripada apa yang saya percaya.', 'personal-conviction', 'You resist choosing the result over what you believe.', 'Anda tentang memilih hasil mengatasi apa yang anda percaya.'),
    p('Losing a result I had a real chance of getting.', 'Kehilangan hasil yang sebenarnya ada peluang untuk saya capai.', 'determination', 'You resist losing a result you had a real way to reach.', 'Anda tentang kehilangan hasil yang ada cara nyata untuk dicapai.'),
    p('Using a harsher approach when a gentler one could work.', 'Menggunakan cara yang lebih keras apabila cara lembut boleh berkesan.', 'adaptability', 'You resist a harder style when a workable one exists.', 'Anda tentang gaya yang lebih keras apabila gaya yang boleh digunakan wujud.'),
  ]),
  c('CMP-RH-01', pair('R', 'H'), 'Understanding a person versus staying a reliable presence.', 'A friend is upset, and you don\'t fully understand what they\'re saying. What do you offer first?', 'Kawan sedang kecewa, dan anda kurang faham apa yang mereka cuba sampaikan. Apa yang anda berikan dahulu?', [
    p('An honest effort to understand what\'s really happening.', 'Usaha yang jujur untuk faham apa yang sebenarnya berlaku.', 'curiosity', 'You give an honest attempt to understand what is going on.', 'Anda beri cubaan jujur untuk faham apa yang berlaku.'),
    p('A question that may clear things up, even if it isn\'t comforting.', 'Soalan yang boleh menjelaskan keadaan, walaupun mungkin tak menenangkan mereka.', 'independent-thinking', 'You give a question that might clarify, even if it is not comforting.', 'Anda beri soalan yang mungkin menjernihkan, walaupun tidak menenangkan.'),
    p('My presence, even before I fully understand.', 'Temani mereka walaupun saya belum faham sepenuhnya.', 'dependability', 'You give your presence before you understand.', 'Anda beri kehadiran sebelum anda faham.'),
    p('Reliable support without making it about my own curiosity.', 'Sokongan yang boleh diharap tanpa mengutamakan rasa ingin tahu sendiri.', 'commitment', 'You refuse to make their upset about your curiosity.', 'Anda enggan jadikan kekecewaan mereka tentang rasa ingin tahu anda.'),
  ]),
  c('CMP-RH-02', pair('R', 'H'), 'An independent conclusion versus a shared commitment.', 'Your own conclusion conflicts with a promise you made together with someone. What do you protect?', 'Kesimpulan anda sendiri bercanggah dengan janji bersama seseorang. Apa yang anda jaga?', [
    p('My right to reach my own conclusion.', 'Hak saya untuk buat kesimpulan sendiri.', 'independent-thinking', 'You guard the right to reach your own conclusion.', 'Anda jaga hak untuk sampai kepada kesimpulan sendiri.'),
    p('The chance to understand it properly, even if it takes longer.', 'Peluang untuk faham dengan betul, walaupun mengambil masa lebih lama.', 'curiosity', 'You guard the chance to understand it properly.', 'Anda jaga peluang untuk memahaminya dengan betul.'),
    p('The promise, until I\'ve honestly discussed it with the other person.', 'Janji itu, sehingga saya berterus terang dengan orang tersebut.', 'commitment', 'You guard the commitment until you have been honest.', 'Anda jaga komitmen sampai anda jujur.'),
    p('My responsibility to be there instead of thinking of reasons not to show up.', 'Tanggungjawab untuk terus ada bagi mereka, bukan mencari alasan untuk mengelak.', 'dependability', 'You guard against thinking your way out of showing up.', 'Anda jaga diri daripada berfikir untuk mengelak hadir.'),
  ]),
  c('CMP-RH-03', pair('R', 'H'), 'A new perspective versus an existing loyalty.', 'A new point of view could change how you show loyalty to someone. What is harder to give up?', 'Pandangan baru mungkin mengubah cara anda menunjukkan kesetiaan kepada seseorang. Apa yang lebih susah untuk dilepaskan?', [
    p('A question I haven\'t finished exploring.', 'Soalan yang belum habis saya terokai.', 'curiosity', 'An unfinished question is harder to set down.', 'Soalan yang belum selesai lebih sukar diletakkan.'),
    p('My own understanding of the situation.', 'Pemahaman saya sendiri tentang keadaan itu.', 'independent-thinking', 'Your own reading of the situation is harder to set down.', 'Bacaan anda sendiri tentang situasi lebih sukar diletakkan.'),
    p('The loyalty I had before hearing the new point of view.', 'Kesetiaan yang dah wujud sebelum saya dengar pandangan baru itu.', 'commitment', 'A loyalty that came first is harder to set down.', 'Kesetiaan yang datang dahulu lebih sukar diletakkan.'),
    p('The consistent way people expect me to treat them.', 'Cara layanan yang konsisten dan sudah diharapkan oleh orang daripada saya.', 'dependability', 'The steady treatment people expect is harder to set down.', 'Layanan tetap yang orang harapkan lebih sukar diletakkan.'),
  ]),
  c('CMP-RH-04', pair('R', 'H'), 'Being fair in judgement versus being fair in staying.', 'There are different ways to be fair. Which would you choose?', 'Ada beberapa cara untuk berlaku adil. Cara mana yang anda pilih?', [
    p('Be fair to the facts, even if the conclusion is uncomfortable.', 'Berlaku adil berdasarkan fakta walaupun kesimpulannya tak menyenangkan.', 'critical-judgement', 'You reach for fairness to the facts.', 'Anda capai keadilan kepada fakta.'),
    p('Reach a conclusion I can explain and defend to someone who disagrees.', 'Buat kesimpulan yang boleh saya jelaskan dan pertahankan kepada orang yang tak setuju.', 'independent-thinking', 'You reach for a conclusion you could defend.', 'Anda capai kesimpulan yang boleh dipertahankan.'),
    p('Be fair by making sure nobody is left out of the result.', 'Berlaku adil dengan memastikan tiada siapa diketepikan dalam hasilnya.', 'fairness', 'You reach for not leaving someone out of the outcome.', 'Anda capai untuk tidak meninggalkan seseorang di luar hasil.'),
    p('Give people enough time so nobody feels rushed.', 'Beri orang masa yang cukup supaya tiada siapa rasa tergesa-gesa.', 'patience', 'You reach for staying long enough that people are not rushed.', 'Anda capai kekal cukup lama supaya orang tidak disegerakan.'),
  ]),
  c('CMP-RS-01', pair('R', 'S'), 'Understanding for its own sake versus a useful outcome.', 'You find something interesting but don\'t see any clear use for it. What do you do?', 'Anda jumpa sesuatu yang menarik tetapi belum nampak kegunaannya. Apa yang anda buat?', [
    p('Keep exploring because understanding it is enough for me.', 'Terus meneroka kerana memahaminya saja dah cukup bagi saya.', 'curiosity', 'Understanding it is enough reason to keep exploring.', 'Memahaminya sudah cukup sebagai alasan untuk terus teroka.'),
    p('Explore a bit more, even if I might never use it.', 'Teroka sedikit lagi walaupun mungkin tak akan gunakannya.', 'independent-thinking', 'You explore a little further even if you may never use it.', 'Anda teroka sedikit lagi walaupun mungkin tidak akan menggunakannya.'),
    p('Continue if I can see a possible use in the future.', 'Teruskan jika saya nampak kemungkinan untuk menggunakannya nanti.', 'foresight', 'You continue if you can see a future use.', 'Anda teruskan jika nampak kegunaan masa depan.'),
    p('Move on to something more related to what I\'m trying to achieve.', 'Beralih kepada sesuatu yang lebih berkaitan dengan matlamat saya.', 'determination', 'You move on to something more relevant to what you are trying to do.', 'Anda beralih kepada sesuatu yang lebih relevan dengan apa yang cuba dibuat.'),
  ]),
  c('CMP-RS-02', pair('R', 'S'), 'A question you enjoy versus a result you need.', 'You have an evening to explore an interesting question or work towards a result you need. Which do you usually choose?', 'Anda ada masa pada waktu petang atau malam untuk mencari jawapan kepada soalan yang menarik atau mengusahakan hasil yang diperlukan. Mana yang biasanya anda pilih?', [
    p('The question, because I want to know the answer.', 'Soalan itu, kerana saya nak tahu jawapannya.', 'curiosity', 'The question wins because you want to know.', 'Soalan menang kerana anda mahu tahu.'),
    p('The question, if it could change the way I see things.', 'Soalan itu, jika ia boleh mengubah cara saya melihat sesuatu.', 'originality', 'The question wins if it might change how you see things.', 'Soalan menang jika ia mungkin mengubah cara anda melihat.'),
    p('The result, if I can make real progress tonight.', 'Hasil itu, jika saya boleh mencapai kemajuan malam ini.', 'determination', 'The result wins if tonight actually moves it.', 'Hasil menang jika malam ini benar-benar menggerakkannya.'),
    p('The result, because I already know why I need it.', 'Hasil itu, kerana saya dah tahu kenapa saya perlukannya.', 'foresight', 'The result wins because you know what it is for.', 'Hasil menang kerana anda tahu ia untuk apa.'),
  ]),
  c('CMP-RS-03', pair('R', 'S'), 'Changing your mind for accuracy or for advantage.', 'New information could change your plan. What makes you act on it?', 'Maklumat baru boleh mengubah rancangan anda. Apa yang buat anda menggunakannya?', [
    p('It shows me I misunderstood something.', 'Ia menunjukkan saya salah faham tentang sesuatu.', 'critical-judgement', 'You use it because it shows a misunderstanding.', 'Anda gunakan kerana ia menunjukkan salah faham.'),
    p('It gives me a more interesting way to look at the problem.', 'Ia beri cara yang lebih menarik untuk melihat masalah itu.', 'originality', 'You use it because it opens a more interesting view.', 'Anda gunakan kerana ia membuka pandangan yang lebih menarik.'),
    p('It improves the result I\'m aiming for.', 'Ia membantu saya dapat hasil yang lebih baik.', 'foresight', 'You use it because it improves the result.', 'Anda gunakan kerana ia memperbaiki hasil.'),
    p('It gives me a better way to reach my goal.', 'Ia beri cara yang lebih baik untuk mencapai matlamat saya.', 'resourcefulness', 'You use it because it gives a better route.', 'Anda gunakan kerana ia beri laluan yang lebih baik.'),
  ]),
  c('CMP-RS-04', pair('R', 'S'), 'Leaving a mystery unfinished versus leaving a goal unfinished.', 'You can\'t solve a mystery and finish a goal on the same night. Which unfinished thing bothers you more?', 'Anda tak boleh selesaikan satu misteri dan capai satu matlamat pada malam yang sama. Yang mana lebih mengganggu anda jika tak selesai?', [
    p('The mystery I was close to understanding.', 'Misteri yang hampir saya fahami.', 'curiosity', 'An almost-understood mystery bothers you more.', 'Misteri yang hampir difahami lebih mengganggu.'),
    p('Stopping before I reached a conclusion I could honestly accept.', 'Berhenti sebelum sampai kepada kesimpulan yang saya sendiri benar-benar percaya.', 'independent-thinking', 'Stopping before your own conclusion was honest bothers you more.', 'Berhenti sebelum kesimpulan sendiri jujur lebih mengganggu.'),
    p('The goal that will be harder to reach tomorrow.', 'Matlamat yang akan jadi lebih jauh untuk dicapai esok.', 'determination', 'A goal that will be further away bothers you more.', 'Matlamat yang akan lebih jauh lebih mengganggu.'),
    p('The opportunity I could have used but didn\'t.', 'Peluang yang boleh saya gunakan tetapi tak digunakan.', 'resourcefulness', 'A chance you could have used bothers you more.', 'Peluang yang boleh digunakan tetapi tidak lebih mengganggu.'),
  ]),
  c('CMP-HS-01', pair('H', 'S'), 'An existing promise versus what an opportunity would let you achieve. Trying to keep both is a mild lean, not the strongest pull toward the opportunity.', 'A new opportunity conflicts with a promise you\'ve already made. What do you think about first?', 'Peluang baru bercanggah dengan janji yang dah anda buat. Apa yang anda fikir dahulu?', [
    p('The promise. I already agreed to it.', 'Janji itu. Saya dah setuju.', 'commitment', 'You think of the promise first.', 'Anda fikir janji itu dulu.'),
    p('The person who is relying on me.', 'Orang yang sedang mengharapkan saya.', 'dependability', 'You think of the person who is counting on you.', 'Anda fikir orang yang harapkan anda.'),
    p('Whether I can keep my promise and take the opportunity too.', 'Sama ada saya boleh tepati janji dan ambil peluang itu sekali.', 'adaptability', 'You look for a way to keep your word and still take the opportunity. That is a mild lean toward the opportunity, not a decision to drop the promise.', 'Anda cari jalan untuk tepati janji dan ambil peluang. Ini condong sedikit ke peluang, bukan buang janji.'),
    p('What I could achieve if I take the opportunity.', 'Apa yang boleh saya capai jika ambil peluang itu.', 'foresight', 'You think first about what you could achieve by taking the opportunity.', 'Anda fikir dulu apa yang boleh dicapai kalau ambil peluang.'),
  ]),
  c('CMP-HS-02', pair('H', 'S'), 'Shared responsibility versus a long-term aim.', 'Time is limited. You can support people now or work towards a long-term goal. What feels more necessary?', 'Masa anda terhad. Anda boleh bantu orang sekarang atau usahakan matlamat jangka panjang. Apa yang terasa lebih perlu?', [
    p('Be there for the responsibility I\'ve already agreed to share.', 'Jalankan tanggungjawab yang dah saya setuju untuk pikul bersama.', 'dependability', 'The responsibility you already share feels more necessary.', 'Tanggungjawab yang anda dah kongsi lebih perlu.'),
    p('Make sure people don\'t feel they\'ve been left to deal with things alone.', 'Pastikan orang tak rasa ditinggalkan untuk hadapi masalah seorang diri.', 'commitment', 'You don\'t want people to find they were left to face it alone.', 'Anda tak nak orang rasa mereka kena hadap seorang.'),
    p('Work towards the long-term goal if missing it would cost more than this week.', 'Usahakan matlamat jangka panjang jika melepaskannya lebih merugikan daripada apa yang boleh saya buat minggu ini.', 'foresight', 'The longer aim feels necessary if missing it costs more than this week.', 'Tujuan lebih panjang perlu jika terlepasnya lebih mahal daripada minggu ini.'),
    p('Use this week in the way that best protects my long-term goal.', 'Gunakan minggu ini dengan cara yang paling membantu menjaga matlamat jangka panjang.', 'determination', 'Using the week to protect the aim feels necessary.', 'Menggunakan minggu untuk melindungi tujuan terasa perlu.'),
  ]),
  c('CMP-HS-03', pair('H', 'S'), 'Patience with people versus pace toward an outcome.', 'You\'re making slower progress because you\'re waiting for others. What can you accept more easily?', 'Kemajuan anda semakin perlahan kerana menunggu orang lain. Apa yang lebih mudah anda terima?', [
    p('Moving more slowly if it helps me keep their trust.', 'Bergerak lebih perlahan jika ia membantu menjaga kepercayaan mereka.', 'patience', 'A slower pace that keeps faith is easier to accept.', 'Kadar lebih perlahan yang menepati kepercayaan lebih mudah diterima.'),
    p('Repeating what I\'ve said or done so nobody is left behind.', 'Mengulangi apa yang saya cakap atau buat supaya tiada siapa ketinggalan.', 'dependability', 'Repeating yourself so nobody is left behind is easier to accept.', 'Mengulang diri supaya tiada siapa tertinggal lebih mudah diterima.'),
    p('Working at a faster pace if the result needs it.', 'Bekerja dengan lebih pantas jika diperlukan untuk capai hasil.', 'determination', 'A tighter pace is easier to accept if the outcome needs it.', 'Kadar lebih ketat lebih mudah diterima jika hasil memerlukannya.'),
    p('Changing the plan so the result doesn\'t depend on waiting.', 'Ubah rancangan supaya hasilnya tak bergantung pada penantian.', 'adaptability', 'Changing the plan so the outcome does not depend on the wait is easier.', 'Mengubah rancangan supaya hasil tidak bergantung pada penantian lebih mudah.'),
  ]),
  c('CMP-HS-04', pair('H', 'S'), 'Care for the life you already have versus a goal that could change your future.', 'When you think about next year, what matters most to you?', 'Bila anda fikir tentang tahun depan, apa yang paling penting bagi anda?', [
    p('The people and promises already in my life.', 'Orang dan janji yang dah ada dalam hidup saya.', 'commitment', 'People and promises already in your life matter most.', 'Orang dan janji yang dah ada paling penting.'),
    p('Being there for people who need me.', 'Sentiasa ada untuk orang yang perlukan saya.', 'dependability', 'Being there for the people who need you matters most.', 'Ada untuk orang yang perlukan anda paling penting.'),
    p('Achieving a goal that could change my future.', 'Capai matlamat yang boleh mengubah masa depan saya.', 'foresight', 'A goal that could change your future matters most.', 'Matlamat yang boleh ubah masa depan paling penting.'),
    p('Making choices that help turn my goal into reality.', 'Buat pilihan yang membantu jadikan matlamat saya kenyataan.', 'determination', 'The choices that make the goal real matter most.', 'Pilihan yang jadikan matlamat itu nyata paling penting.'),
  ]),
]
