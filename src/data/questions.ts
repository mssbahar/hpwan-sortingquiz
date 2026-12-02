import type { AnswerId, Question } from '../types.ts'

function answer(
  id: AnswerId,
  en: string,
  ms: string,
  primary: Question['answers'][number]['primary'],
  secondary: Question['answers'][number]['secondary'],
): Question['answers'][number] {
  return { id, text: { en, ms }, primary, secondary }
}

export const QUESTIONS: readonly Question[] = [
  {
    id: 'Q01',
    text: {
      en: 'When facing a challenge you have never encountered before, what would you naturally do?',
      ms: 'Apabila berdepan dengan cabaran yang belum pernah anda hadapi, apakah tindakan yang biasanya anda ambil?',
    },
    answers: [
      answer('A', 'Give it a try and figure things out along the way.', 'Cuba dahulu dan cari jalan penyelesaian sambil melakukannya.', 'G', 'R'),
      answer('B', 'Observe and understand the situation before starting.', 'Perhatikan dan fahami situasi terlebih dahulu sebelum mula bertindak.', 'R', 'S'),
      answer('C', 'Work through it patiently, one step at a time.', 'Hadapinya dengan sabar, satu langkah pada satu masa.', 'H', 'G'),
      answer('D', 'Identify the most effective approach before committing.', 'Kenal pasti cara yang paling berkesan sebelum mula bertindak.', 'S', 'H'),
    ],
  },
  {
    id: 'Q02',
    text: {
      en: 'Your group is struggling to make a decision. What role would you naturally take?',
      ms: 'Apabila kumpulan anda sukar membuat keputusan, apakah peranan yang biasanya anda ambil?',
    },
    answers: [
      answer('A', 'Suggest a direction and encourage everyone to move forward.', 'Cadangkan satu hala tuju dan galakkan semua orang untuk teruskan.', 'G', 'S'),
      answer('B', 'Introduce a different perspective that others may have overlooked.', 'Berikan pandangan berbeza yang mungkin tidak terfikir oleh orang lain.', 'R', 'G'),
      answer('C', 'Listen to everyone and find common ground.', 'Dengar pendapat semua orang dan cari titik persamaan.', 'H', 'R'),
      answer('D', 'Compare the options and recommend the most beneficial outcome.', 'Bandingkan pilihan yang ada dan cadangkan pilihan yang paling menguntungkan.', 'S', 'H'),
    ],
  },
  {
    id: 'Q03',
    text: {
      en: 'Which achievement would give you the greatest personal satisfaction?',
      ms: 'Pencapaian manakah yang memberikan anda kepuasan paling besar?',
    },
    answers: [
      answer('A', "Overcoming something I once thought I couldn't do.", 'Berjaya melakukan sesuatu yang dahulu saya fikir saya tidak mampu lakukan.', 'G', 'S'),
      answer('B', 'Discovering or understanding something complicated.', 'Menemui atau memahami sesuatu yang rumit.', 'R', 'G'),
      answer('C', 'Completing a commitment that others depended on.', 'Menunaikan tanggungjawab yang diharapkan oleh orang lain.', 'H', 'R'),
      answer('D', 'Achieving a goal I have been working towards for a long time.', 'Mencapai matlamat yang telah lama saya usahakan.', 'S', 'H'),
    ],
  },
  {
    id: 'Q04',
    text: {
      en: 'Someone strongly disagrees with your opinion. How would you respond?',
      ms: 'Seseorang sangat tidak bersetuju dengan pendapat anda. Bagaimana anda akan memberikan respons?',
    },
    answers: [
      answer('A', 'Explain my position confidently.', 'Jelaskan pendirian saya dengan yakin.', 'G', 'R'),
      answer('B', 'Explore the reasoning behind our different opinions.', 'Cuba memahami sebab di sebalik perbezaan pendapat kami.', 'R', 'H'),
      answer('C', 'Look for a solution that both of us can accept.', 'Cari penyelesaian yang boleh diterima oleh kedua-dua pihak.', 'H', 'S'),
      answer('D', 'Adjust my approach to make the conversation more productive.', 'Ubah cara saya berkomunikasi supaya perbincangan lebih membuahkan hasil.', 'S', 'G'),
    ],
  },
  {
    id: 'Q05',
    text: {
      en: 'You unexpectedly have an entire day with no responsibilities. How would you spend it?',
      ms: 'Jika tiba-tiba anda mempunyai satu hari tanpa sebarang tanggungjawab, bagaimana anda akan menghabiskan masa tersebut?',
    },
    answers: [
      answer('A', 'Try something different from my usual routine.', 'Cuba sesuatu yang berbeza daripada rutin harian saya.', 'G', 'R'),
      answer('B', 'Explore something that has recently caught my curiosity.', 'Terokai sesuatu yang kebelakangan ini membuatkan saya ingin tahu dengan lebih lanjut.', 'R', 'G'),
      answer('C', 'Enjoy meaningful time with people close to me.', 'Luangkan masa berkualiti bersama orang yang rapat dengan saya.', 'H', 'S'),
      answer('D', 'Make progress on something personally important.', 'Gunakan masa untuk meneruskan sesuatu yang penting bagi diri saya.', 'S', 'H'),
    ],
  },
  {
    id: 'Q06',
    text: {
      en: 'An important plan suddenly falls apart. What is your first instinct?',
      ms: 'Rancangan penting anda tiba-tiba tidak menjadi. Apakah reaksi pertama anda?',
    },
    answers: [
      answer('A', 'Take immediate action and find another way forward.', 'Terus bertindak dan cari jalan lain untuk meneruskan rancangan.', 'G', 'S'),
      answer('B', 'Understand what went wrong before deciding what to do.', 'Fahami apa yang tidak kena sebelum menentukan tindakan seterusnya.', 'R', 'G'),
      answer('C', 'Make sure everyone involved is managing the situation.', 'Pastikan semua orang yang terlibat dapat menghadapi situasi tersebut dengan baik.', 'H', 'R'),
      answer('D', 'Reorganise my resources and develop an alternative plan.', 'Susun semula sumber yang ada dan sediakan rancangan alternatif.', 'S', 'H'),
    ],
  },
  {
    id: 'Q07',
    text: {
      en: 'When joining a new team, what matters most to you?',
      ms: 'Apabila menyertai kumpulan baharu, apakah perkara yang paling penting bagi anda?',
    },
    answers: [
      answer('A', 'Having the opportunity to contribute and take initiative.', 'Mendapat peluang untuk menyumbang dan mengambil inisiatif.', 'G', 'H'),
      answer('B', 'Understanding how the team operates and thinks.', 'Memahami cara kumpulan tersebut bekerja dan berfikir.', 'R', 'S'),
      answer('C', 'Building trust and comfortable relationships.', 'Membina kepercayaan dan hubungan yang selesa dengan ahli kumpulan.', 'H', 'R'),
      answer('D', 'Understanding where my abilities can make the greatest impact.', 'Mengenal pasti bagaimana kebolehan saya boleh memberikan kesan yang paling besar.', 'S', 'G'),
    ],
  },
  {
    id: 'Q08',
    text: {
      en: 'You receive an opportunity that could change your future, but the outcome is uncertain. What influences your decision most?',
      ms: 'Anda menerima peluang yang mungkin mengubah masa depan anda, tetapi hasilnya belum pasti. Apakah yang paling mempengaruhi keputusan anda?',
    },
    answers: [
      answer('A', 'Whether it is an experience worth taking a chance on.', 'Sama ada pengalaman tersebut berbaloi untuk dicuba walaupun ada risiko.', 'G', 'S'),
      answer('B', 'Whether I have enough information to make an informed decision.', 'Sama ada saya mempunyai maklumat yang mencukupi untuk membuat keputusan.', 'R', 'G'),
      answer('C', 'Whether it fits my existing responsibilities and commitments.', 'Sama ada peluang tersebut sesuai dengan tanggungjawab dan komitmen saya sekarang.', 'H', 'R'),
      answer('D', 'Whether it brings me closer to my long-term goals.', 'Sama ada peluang tersebut mendekatkan saya kepada matlamat jangka panjang.', 'S', 'H'),
    ],
  },
  {
    id: 'Q09',
    text: {
      en: 'When learning something new, which approach feels most natural to you?',
      ms: 'Apabila mempelajari sesuatu yang baharu, cara manakah yang paling sesuai dengan diri anda?',
    },
    answers: [
      answer('A', 'Learn through hands-on experience.', 'Belajar dengan mencuba sendiri secara praktikal.', 'G', 'H'),
      answer('B', 'Understand the principles behind how it works.', 'Fahami konsep dan bagaimana sesuatu itu berfungsi.', 'R', 'G'),
      answer('C', 'Practise consistently until I become comfortable.', 'Berlatih secara konsisten sehingga saya semakin terbiasa.', 'H', 'S'),
      answer('D', 'Focus on the knowledge that will be most useful.', 'Fokus pada pengetahuan yang paling berguna untuk saya.', 'S', 'R'),
    ],
  },
  {
    id: 'Q10',
    text: {
      en: 'A friend comes to you with a difficult personal problem. What would you naturally offer?',
      ms: 'Seorang rakan datang kepada anda dengan masalah peribadi yang sukar. Apakah yang biasanya anda lakukan?',
    },
    answers: [
      answer('A', 'Encourage them to face the situation with confidence.', 'Berikan semangat supaya dia lebih yakin menghadapi situasi tersebut.', 'G', 'H'),
      answer('B', 'Help them see the problem from another perspective.', 'Bantu dia melihat masalah tersebut daripada sudut pandangan yang berbeza.', 'R', 'G'),
      answer('C', 'Listen and give them the time and support they need.', 'Dengar luahannya dan berikan masa serta sokongan yang diperlukan.', 'H', 'S'),
      answer('D', 'Help them identify practical options and next steps.', 'Bantu dia mengenal pasti pilihan yang praktikal dan langkah seterusnya.', 'S', 'R'),
    ],
  },
  {
    id: 'Q11',
    text: {
      en: 'You are given responsibility for an important project. What would you prioritise?',
      ms: 'Anda diberikan tanggungjawab untuk menguruskan sebuah projek penting. Apakah keutamaan anda?',
    },
    answers: [
      answer('A', 'Getting things started and maintaining momentum.', 'Mulakan kerja dan pastikan projek terus bergerak ke hadapan.', 'G', 'S'),
      answer('B', 'Developing an original and well-considered approach.', 'Menghasilkan pendekatan yang kreatif dan difikirkan dengan teliti.', 'R', 'G'),
      answer('C', 'Ensuring everyone can contribute and fulfil their responsibilities.', 'Pastikan semua orang dapat menyumbang dan menjalankan tanggungjawab masing-masing.', 'H', 'R'),
      answer('D', 'Establishing clear objectives and an efficient plan.', 'Tetapkan objektif yang jelas dan rancangan kerja yang cekap.', 'S', 'H'),
    ],
  },
  {
    id: 'Q12',
    text: {
      en: 'When something does not go your way, what motivates you to keep going?',
      ms: 'Apabila sesuatu tidak berjalan seperti yang diharapkan, apakah yang mendorong anda untuk terus mencuba?',
    },
    answers: [
      answer('A', 'The desire to prove to myself that I can overcome it.', 'Keinginan untuk membuktikan kepada diri sendiri bahawa saya mampu mengatasinya.', 'G', 'S'),
      answer('B', 'The curiosity to discover a better way of doing things.', 'Rasa ingin tahu untuk mencari cara yang lebih baik.', 'R', 'G'),
      answer('C', 'The commitment I have made to myself or others.', 'Komitmen yang telah saya buat kepada diri sendiri atau orang lain.', 'H', 'R'),
      answer('D', 'The bigger goal that I still want to achieve.', 'Matlamat yang lebih besar yang masih ingin saya capai.', 'S', 'H'),
    ],
  },
  {
    id: 'Q13',
    text: {
      en: 'When making an important personal decision, what do you trust most?',
      ms: 'Apabila membuat keputusan peribadi yang penting, apakah yang paling anda percayai?',
    },
    answers: [
      answer('A', 'My instincts and personal convictions.', 'Naluri dan pendirian diri sendiri.', 'G', 'R'),
      answer('B', 'My own research and independent judgement.', 'Penyelidikan dan pertimbangan saya sendiri.', 'R', 'S'),
      answer('C', 'My values and consideration of those involved.', 'Nilai peribadi saya serta pertimbangan terhadap orang yang terlibat.', 'H', 'G'),
      answer('D', 'My assessment of the possible long-term outcomes.', 'Penilaian saya terhadap kemungkinan kesan jangka panjang.', 'S', 'H'),
    ],
  },
  {
    id: 'Q14',
    text: {
      en: 'What kind of environment brings out the best in you?',
      ms: 'Persekitaran seperti manakah yang membantu anda menyerlahkan potensi diri?',
    },
    answers: [
      answer('A', 'One that gives me opportunities to face new challenges.', 'Persekitaran yang memberi saya peluang untuk menghadapi cabaran baharu.', 'G', 'S'),
      answer('B', 'One that allows me to explore ideas freely.', 'Persekitaran yang membolehkan saya meneroka idea dengan bebas.', 'R', 'G'),
      answer('C', 'One where people trust and support one another.', 'Persekitaran di mana semua orang saling mempercayai dan menyokong.', 'H', 'R'),
      answer('D', 'One that encourages growth and meaningful achievements.', 'Persekitaran yang menggalakkan perkembangan diri dan pencapaian yang bermakna.', 'S', 'H'),
    ],
  },
  {
    id: 'Q15',
    text: {
      en: 'When you reflect on your life in the future, what would you most like to feel?',
      ms: 'Apabila mengenang kembali perjalanan hidup anda pada masa hadapan, apakah yang paling ingin anda rasakan?',
    },
    answers: [
      answer('A', 'That I had the courage to pursue the things that mattered to me.', 'Bahawa saya mempunyai keberanian untuk mengejar perkara yang penting bagi diri saya.', 'G', 'S'),
      answer('B', 'That I never stopped learning and developing my own understanding.', 'Bahawa saya tidak pernah berhenti belajar dan memperluaskan pemahaman saya.', 'R', 'G'),
      answer('C', 'That I built meaningful relationships and stayed true to my commitments.', 'Bahawa saya telah membina hubungan yang bermakna dan kekal setia pada komitmen saya.', 'H', 'R'),
      answer('D', 'That I turned my aspirations into something meaningful.', 'Bahawa saya berjaya menjadikan cita-cita saya sesuatu yang bermakna.', 'S', 'H'),
    ],
  },
]

export function questionById(id: string): Question {
  const question = QUESTIONS.find((item) => item.id === id)
  if (!question) throw new Error(`Unknown question ${id}`)
  return question
}
