import type { HouseId, Localized } from '../types.ts'
import type { TraitTag } from '../types/assessment.ts'

export const TAG_PHRASE: Record<TraitTag, Localized> = {
  initiative: { en: 'taking the next step yourself', ms: 'mengambil langkah seterusnya sendiri' },
  'personal-conviction': { en: 'standing by what you believe', ms: 'berpegang pada apa yang anda percaya' },
  'moral-courage': { en: 'saying the uncomfortable true thing', ms: 'mengatakan perkara benar yang tidak selesa' },
  'willingness-to-face-challenges': { en: 'facing something before it feels easy', ms: 'menghadapi sesuatu sebelum ia terasa mudah' },
  curiosity: { en: 'wanting to understand what is really going on', ms: 'mahu faham apa yang sebenarnya berlaku' },
  'independent-thinking': { en: 'reaching your own conclusion', ms: 'sampai kepada kesimpulan sendiri' },
  originality: { en: 'looking for a fresh way to see something', ms: 'mencari cara baharu untuk melihat sesuatu' },
  'critical-judgement': { en: 'checking whether an idea really holds', ms: 'menyemak sama ada satu idea benar-benar kukuh' },
  commitment: { en: 'keeping faith with people and promises', ms: 'menepati kepercayaan dengan orang dan janji' },
  fairness: { en: 'watching who carries the cost', ms: 'memerhatikan siapa yang menanggung harga' },
  patience: { en: 'staying with something until it is ready', ms: 'kekal dengan sesuatu sampai ia sedia' },
  dependability: { en: 'being someone others can count on', ms: 'menjadi seseorang yang orang lain boleh harapkan' },
  resourcefulness: { en: 'finding a workable way through', ms: 'mencari jalan yang boleh digunakan' },
  foresight: { en: 'looking at where a choice leads', ms: 'melihat ke mana satu pilihan membawa' },
  determination: { en: 'staying with a result that matters', ms: 'kekal dengan hasil yang penting' },
  adaptability: { en: 'changing the route without dropping the aim', ms: 'mengubah laluan tanpa menggugurkan tujuan' },
}

export const TAG_STRENGTH: Record<TraitTag, Localized> = {
  initiative: { en: 'You may be willing to begin before the path feels comfortable.', ms: 'Anda mungkin sanggup mula sebelum laluan itu terasa selesa.' },
  'personal-conviction': { en: 'You may keep a clear sense of what you can stand behind.', ms: 'Anda mungkin kekalkan rasa yang jelas tentang apa yang boleh anda pertahankan.' },
  'moral-courage': { en: 'You may speak when silence would be easier.', ms: 'Anda mungkin bercakap apabila diam lebih mudah.' },
  'willingness-to-face-challenges': { en: 'You may stay with difficulty instead of waiting to feel ready.', ms: 'Anda mungkin kekal dengan kesukaran dan tidak menunggu sampai rasa bersedia.' },
  curiosity: { en: 'You may keep looking until a situation makes sense.', ms: 'Anda mungkin terus melihat sampai situasi itu masuk akal.' },
  'independent-thinking': { en: 'You may want a conclusion that is actually yours.', ms: 'Anda mungkin mahu kesimpulan yang benar-benar milik anda.' },
  originality: { en: 'You may notice angles other people skip.', ms: 'Anda mungkin perasan sudut yang orang lain langkau.' },
  'critical-judgement': { en: 'You may test an idea before you trust it.', ms: 'Anda mungkin uji idea sebelum mempercayainya.' },
  commitment: { en: 'You may treat promises as part of who you are.', ms: 'Anda mungkin layan janji sebagai sebahagian daripada diri anda.' },
  fairness: { en: 'You may notice when a cost is not being shared.', ms: 'Anda mungkin perasan apabila harga tidak dikongsi.' },
  patience: { en: 'You may give a situation time before you force it.', ms: 'Anda mungkin beri masa kepada situasi sebelum memaksanya.' },
  dependability: { en: 'You may be steady for people who are counting on you.', ms: 'Anda mungkin tetap untuk orang yang bergantung pada anda.' },
  resourcefulness: { en: 'You may look for a route that still works.', ms: 'Anda mungkin cari laluan yang masih berfungsi.' },
  foresight: { en: 'You may judge a choice by the future it creates.', ms: 'Anda mungkin nilai pilihan melalui masa depan yang ia cipta.' },
  determination: { en: 'You may stay with an aim after the first plan fails.', ms: 'Anda mungkin kekal dengan tujuan selepas rancangan pertama gagal.' },
  adaptability: { en: 'You may change your method without abandoning the point.', ms: 'Anda mungkin ubah cara tanpa meninggalkan maksudnya.' },
}

export const TAG_LIMIT: Record<TraitTag, Localized> = {
  initiative: { en: 'Moving early can leave less room to hear what other people need.', ms: 'Bergerak awal boleh meninggalkan kurang ruang untuk dengar apa yang orang lain perlukan.' },
  'personal-conviction': { en: 'A strong belief can make another person’s reason harder to hear.', ms: 'Kepercayaan yang kuat boleh membuat alasan orang lain lebih sukar didengar.' },
  'moral-courage': { en: 'Saying the hard thing can land before other people are ready.', ms: 'Mengatakan perkara sukar boleh sampai sebelum orang lain bersedia.' },
  'willingness-to-face-challenges': { en: 'Facing everything yourself can become heavier than it needs to be.', ms: 'Menghadapi semuanya sendiri boleh menjadi lebih berat daripada yang perlu.' },
  curiosity: { en: 'The next question can arrive before the last one is finished.', ms: 'Soalan seterusnya boleh tiba sebelum soalan terakhir selesai.' },
  'independent-thinking': { en: 'A private conclusion can miss what only another person would say.', ms: 'Kesimpulan peribadi boleh terlepas apa yang hanya orang lain akan katakan.' },
  originality: { en: 'A fresh view can be hard for other people to follow.', ms: 'Pandangan baharu boleh sukar diikuti oleh orang lain.' },
  'critical-judgement': { en: 'Testing every idea can slow a moment that needed a simple answer.', ms: 'Menguji setiap idea boleh melambatkan saat yang perlukan jawapan mudah.' },
  commitment: { en: 'A promise can be kept longer than the situation still deserves.', ms: 'Janji boleh ditepati lebih lama daripada yang situasi masih layak.' },
  fairness: { en: 'Watching every cost can make a simple kindness feel complicated.', ms: 'Memerhatikan setiap harga boleh membuat kebaikan yang mudah terasa rumit.' },
  patience: { en: 'Waiting can sometimes delay a step you already know is yours.', ms: 'Menunggu kadang-kadang melewatkan langkah yang anda sudah tahu milik anda.' },
  dependability: { en: 'Being reliable can make it harder to say that you are at your limit.', ms: 'Boleh diharap boleh membuat lebih sukar untuk kata anda sudah di batas.' },
  resourcefulness: { en: 'Finding a way through can skip the question of whether the way is right.', ms: 'Mencari jalan boleh melangkau soal sama ada jalan itu betul.' },
  foresight: { en: 'A future plan can make the present moment feel like only a step.', ms: 'Rancangan masa depan boleh membuat masa sekarang terasa seperti langkah semata-mata.' },
  determination: { en: 'Staying with a result can make it harder to notice when the result has changed.', ms: 'Kekal dengan hasil boleh membuat lebih sukar untuk perasan apabila hasil itu sudah berubah.' },
  adaptability: { en: 'Changing route often can make other people unsure what you will keep.', ms: 'Kerap mengubah laluan boleh membuat orang lain tidak pasti apa yang anda akan kekalkan.' },
}

export const HOUSE_WHY: Record<HouseId, Localized> = {
  G: {
    en: 'Your answers suggest you care about acting from personal conviction, even when the outcome is not comfortable or certain.',
    ms: 'Jawapan anda mencadangkan anda kisah tentang bertindak daripada keyakinan peribadi, walaupun hasilnya tidak selesa atau belum pasti.',
  },
  R: {
    en: 'Your answers suggest you care about understanding a situation for yourself and judging it with your own mind.',
    ms: 'Jawapan anda mencadangkan anda kisah tentang memahami situasi sendiri dan menilainya dengan fikiran sendiri.',
  },
  H: {
    en: 'Your answers suggest you care about fairness, promises, and being someone other people can rely on.',
    ms: 'Jawapan anda mencadangkan anda kisah tentang keadilan, janji, dan menjadi seseorang yang orang lain boleh harapkan.',
  },
  S: {
    en: 'Your answers suggest you care about choosing a path that leads somewhere meaningful, and finding a way to get there.',
    ms: 'Jawapan anda mencadangkan anda kisah tentang memilih laluan yang membawa ke sesuatu yang bermakna, dan mencari cara untuk sampai.',
  },
}

export const TAG_SCENE: Record<TraitTag, Localized> = {
  initiative: { en: 'When a room is waiting, you are often the one who starts.', ms: 'Apabila sebuah bilik sedang menunggu, anda sering orang yang memulakan.' },
  'personal-conviction': { en: 'You can feel the difference between a choice you can sign and one you are only borrowing.', ms: 'Anda boleh rasa beza antara pilihan yang boleh anda tandatangani dan pilihan yang anda hanya pinjam.' },
  'moral-courage': { en: 'A quiet room does not make the true thing smaller for you.', ms: 'Bilik yang senyap tidak membuat perkara yang benar menjadi lebih kecil bagi anda.' },
  'willingness-to-face-challenges': { en: 'You would rather meet the hard part than arrange your life so you never see it.', ms: 'Anda lebih rela temui bahagian yang sukar daripada susun hidup supaya anda tidak nampaknya.' },
  curiosity: { en: 'An answer that arrives too quickly can feel unfinished until you have turned it over.', ms: 'Jawapan yang datang terlalu cepat boleh terasa belum selesai sampai anda membalikkannya.' },
  'independent-thinking': { en: 'You want to be able to explain a conclusion without borrowing someone else’s certainty.', ms: 'Anda mahu dapat terangkan kesimpulan tanpa meminjam kepastian orang lain.' },
  originality: { en: 'The usual reading is rarely the one you stop on.', ms: 'Bacaan yang biasa jarang menjadi tempat anda berhenti.' },
  'critical-judgement': { en: 'A neat story still has to survive the question you have not asked yet.', ms: 'Cerita yang kemas tetap perlu bertahan dengan soalan yang belum anda tanya.' },
  commitment: { en: 'Once you have said you will be there, the promise stays in the room with you.', ms: 'Setelah anda kata anda akan ada, janji itu kekal dalam bilik bersama anda.' },
  fairness: { en: 'You notice the person who is paying for a decision that other people are celebrating.', ms: 'Anda perasan orang yang membayar keputusan yang orang lain sedang raikan.' },
  patience: { en: 'You can let a thing ripen instead of pulling it up to see if it is ready.', ms: 'Anda boleh biar sesuatu masak dan tidak mencabutnya untuk lihat sama ada ia sedia.' },
  dependability: { en: 'People learn that your word does not change when the mood does.', ms: 'Orang belajar bahawa kata anda tidak berubah apabila mood berubah.' },
  resourcefulness: { en: 'A blocked door sends you looking for the window, not for a reason to stop.', ms: 'Pintu yang terkunci membuat anda cari tingkap, bukan alasan untuk berhenti.' },
  foresight: { en: 'You can already see the second and third consequence while other people are still naming the first.', ms: 'Anda sudah nampak akibat kedua dan ketiga sementara orang lain masih menamakan yang pertama.' },
  determination: { en: 'A failed first attempt does not convince you the aim was wrong.', ms: 'Percubaan pertama yang gagal tidak meyakinkan anda bahawa tujuan itu salah.' },
  adaptability: { en: 'You can change the method and still know what you were trying to protect.', ms: 'Anda boleh ubah cara dan tetap tahu apa yang anda cuba lindungi.' },
}

export const GROWTH_STEP: Record<TraitTag, Localized> = {
  initiative: { en: 'The next time you begin, leave one question for someone else to answer before you move.', ms: 'Lain kali anda mula, tinggalkan satu soalan untuk orang lain jawab sebelum anda bergerak.' },
  'personal-conviction': { en: 'Ask what the other person is protecting before you decide their reason is weaker than yours.', ms: 'Tanya apa yang orang itu lindungi sebelum anda putuskan alasan mereka lebih lemah daripada anda.' },
  'moral-courage': { en: 'Say the true thing, then stay long enough to hear what it cost the person who received it.', ms: 'Katakan perkara yang benar, kemudian kekal cukup lama untuk dengar apa harganya bagi orang yang menerimanya.' },
  'willingness-to-face-challenges': { en: 'Let one hard part be shared. Facing it does not require facing it alone.', ms: 'Biarkan satu bahagian sukar dikongsi. Menghadapinya tidak mewajibkan anda menghadapinya seorang.' },
  curiosity: { en: 'Finish the thought you already have before you open the next one.', ms: 'Selesaikan fikiran yang sudah ada sebelum anda buka yang seterusnya.' },
  'independent-thinking': { en: 'Take your conclusion to one person who would not have reached it, and listen for the part you cannot see.', ms: 'Bawa kesimpulan anda kepada seorang yang tidak akan sampai ke situ, dan dengar bahagian yang anda tidak nampak.' },
  originality: { en: 'Show the path into the new view, not only the view itself.', ms: 'Tunjukkan jalan masuk ke pandangan baharu itu, bukan pandangan itu sahaja.' },
  'critical-judgement': { en: 'When a moment needs a simple answer, give the simple answer and save the test for later.', ms: 'Apabila satu saat perlukan jawapan mudah, beri jawapan mudah itu dan simpan ujian untuk kemudian.' },
  commitment: { en: 'Ask whether the promise still serves the person it was made for, not only whether you are the kind of person who keeps it.', ms: 'Tanya sama ada janji itu masih berkhidmat kepada orang yang ia dibuat untuknya, bukan hanya sama ada anda jenis orang yang menepatinya.' },
  fairness: { en: 'Let one kindness stay uncomplicated. Not every gift has to be weighed first.', ms: 'Biarkan satu kebaikan kekal mudah. Bukan setiap pemberian perlu ditimbang dahulu.' },
  patience: { en: 'If you already know the step is yours, take it while the waiting is still a choice.', ms: 'Jika anda sudah tahu langkah itu milik anda, ambil ia sementara menunggu masih satu pilihan.' },
  dependability: { en: 'Tell someone when you are near your limit before the limit decides for you.', ms: 'Beritahu seseorang apabila anda hampir di batas, sebelum batas itu yang memutuskan.' },
  resourcefulness: { en: 'After you find a way through, ask whether that way is one you still respect.', ms: 'Selepas anda jumpa jalan, tanya sama ada jalan itu masih anda hormati.' },
  foresight: { en: 'Spend one choice on the day you are actually in, not only on the future it is building.', ms: 'Gunakan satu pilihan untuk hari yang anda sedang lalui, bukan hanya untuk masa depan yang sedang dibina.' },
  determination: { en: 'Once a month, ask whether the result you are loyal to is still the result you want.', ms: 'Sekali sebulan, tanya sama ada hasil yang anda setia kepadanya masih hasil yang anda mahu.' },
  adaptability: { en: 'Name one thing you will not change, so the people beside you know what is steady.', ms: 'Namakan satu perkara yang anda tidak akan ubah, supaya orang di sisi anda tahu apa yang tetap.' },
}

export const HOUSE_DAY: Record<HouseId, Localized> = {
  G: {
    en: 'Gryffindor shows up in you as a willingness to move from what you believe, even when the ending is not guaranteed. You would rather pay a real cost than talk yourself out of a choice you can stand behind.',
    ms: 'Gryffindor muncul pada anda sebagai kesanggupan bergerak daripada apa yang anda percaya, walaupun penamatnya belum terjamin. Anda lebih rela bayar harga yang nyata daripada memujuk diri keluar daripada pilihan yang boleh anda pertahankan.',
  },
  R: {
    en: 'Ravenclaw shows up in you as a need to understand a thing in your own words before you give it your name. You are not slow. You are unwilling to wear a conclusion you have not examined.',
    ms: 'Ravenclaw muncul pada anda sebagai keperluan memahami sesuatu dalam kata anda sendiri sebelum anda berikan nama anda. Anda bukan lambat. Anda tidak mahu memakai kesimpulan yang belum anda periksa.',
  },
  H: {
    en: 'Hufflepuff shows up in you as attention to promises, fairness, and the people who would feel it if you disappeared from a task. Being reliable is not a costume. It is how you stay in a relationship with your own word.',
    ms: 'Hufflepuff muncul pada anda sebagai perhatian kepada janji, keadilan, dan orang yang akan merasainya jika anda hilang daripada satu tugas. Boleh diharap bukan pakaian. Ia cara anda kekal dalam hubungan dengan kata anda sendiri.',
  },
  S: {
    en: 'Slytherin shows up in you as a long view. You look past the first feeling toward the result, and a path earns you when it actually leads somewhere. Ambition here is not noise. It is direction.',
    ms: 'Slytherin muncul pada anda sebagai pandangan yang jauh. Anda melihat melepasi perasaan pertama menuju hasil, dan satu laluan memperoleh anda apabila ia benar-benar membawa ke suatu tempat. Azam di sini bukan bising. Ia hala tuju.',
  },
}

export const LETTER_HOW: Record<string, Localized> = {
  E: { en: 'You often sort your thoughts by talking them through.', ms: 'Anda sering menyusun fikiran dengan berbincang.' },
  I: { en: 'You often sort your thoughts in private before you share them.', ms: 'Anda sering menyusun fikiran secara sendiri sebelum berkongsi.' },
  S: { en: 'You tend to trust concrete details and what is actually in front of you.', ms: 'Anda cenderung percaya butiran konkrit dan apa yang benar-benar di hadapan.' },
  N: { en: 'You tend to look for patterns, meanings, and possibilities.', ms: 'Anda cenderung mencari corak, makna, dan kemungkinan.' },
  T: { en: 'You tend to compare options by a standard you could use again.', ms: 'Anda cenderung membandingkan pilihan dengan standard yang boleh digunakan lagi.' },
  F: { en: 'You tend to weigh what a choice means for the particular people involved.', ms: 'Anda cenderung menimbang apa makna pilihan bagi orang tertentu yang terlibat.' },
  J: { en: 'You often prefer to settle a plan and then follow it.', ms: 'Anda sering lebih suka menetapkan rancangan dan kemudian mengikutinya.' },
  P: { en: 'You often prefer to keep a little room to change course.', ms: 'Anda sering lebih suka mengekalkan sedikit ruang untuk mengubah laluan.' },
  X: { en: 'One preference stayed evenly balanced in this assessment.', ms: 'Satu kecenderungan kekal seimbang dalam penilaian ini.' },
}
