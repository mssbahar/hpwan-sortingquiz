# The Sorting Ceremony V5 — bilingual question bank

**Draft for implementation review.** 144 questions, 576 choices. Simple English and natural Malaysian Malay. This is a new V5 bank based on the proposed V5 architecture, not a translation of the V4 bank. No MBTI.

## Instructions for Cursor

- Use the exact English and Malay text. Do not rewrite, add or translate options automatically. Match stable answer IDs; shuffle display positions, not the mapping.
- Only general House questions award House points. Each answer totals 4; each House totals 4 across the four options. Mixed options receive 2+2 where the integrated motives warrant it. Expression and comparison questions award zero House points.
- Comparison signs favour first (+) or second (−) House in the pair; comparison is explanatory only. Do not override raw House scores.
- Trait tags are evidence of a selected preference, not a measure of ability. Use actual selected text and context; do not infer absence or weakness from unselected options. Single-motive sub-tags are draft editorial tags and require review before strong result claims.
- The JSON companion includes stable IDs, exact wording, points, evidence tags, rationales and seven numerically balanced candidate forms. Candidate forms still need semantic overlap review, adaptive branch testing and human comprehension testing. Do not publish test results that have not been run.

## Contents

| Section | Count |
|---|---:|
| Core Values | 16 |
| Personal Motivation | 16 |
| Everyday Behaviour | 16 |
| Internal Conflicts | 16 |
| Pressure Failure | 16 |
| Reflection Growth | 16 |
| Role And Influence | 5 |
| Communication | 5 |
| Problem Approach | 5 |
| Response To Obstacles | 5 |
| Boundaries And Priorities | 4 |
| House pair comparisons | 24 |
| **Total** | **144** |

**Hidden scoring legend:** G = Gryffindor, R = Ravenclaw, H = Hufflepuff, S = Slytherin. All metadata is internal, not shown to participants.

## Core Values

### V5-CV-01
*Context: group · house*

**EN:** Your group finishes a difficult task. Which part would make you proudest?

**BM:** Kumpulan anda berjaya siapkan tugas yang susah. Bahagian mana paling buat anda bangga?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | We questioned an idea that everyone had accepted. | Kami berani persoalkan idea yang dah diterima semua orang. | G2 + R2 | value.G.courage-conviction, value.R.understanding-discovery |
| B | We reached our target without leaving anyone behind. | Kami capai sasaran tanpa abaikan sesiapa. | H2 + S2 | value.H.fairness-commitment, value.S.aspiration-resourcefulness |
| C | We stood up for a teammate who wasn't treated fairly. | Kami pertahankan ahli kumpulan yang dilayan secara tak adil. | G2 + H2 | value.G.courage-conviction, value.H.fairness-commitment |
| D | We used what we learned to get a better result. | Kami gunakan apa yang dipelajari untuk dapatkan hasil lebih baik. | R2 + S2 | value.R.understanding-discovery, value.S.aspiration-resourcefulness |

### V5-CV-02
*Context: personal · house*

**EN:** You can keep only one compliment someone gives you. Which means the most?

**BM:** Seseorang puji anda. Pujian mana paling bermakna bagi anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | You stand by what you believe in. | Anda teguh dengan apa yang anda percaya. | G4 | value.G.conviction |
| B | You see things others miss. | Anda nampak perkara yang orang lain tak perasan. | R4 | value.R.understanding-discovery |
| C | People can count on you. | Orang boleh harapkan anda. | H4 | value.H.commitment |
| D | You know how to make things happen. | Anda tahu cara untuk capai apa yang anda nak. | S4 | value.S.aspiration-resourcefulness |

### V5-CV-03
*Context: friends · house*

**EN:** A friend asks what you admire about them. What would you most like to say?

**BM:** Kawan tanya apa yang anda kagum tentang dirinya. Apa yang paling anda nak cakap?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | You do difficult things even when you're scared. | Anda tetap buat perkara yang susah walaupun takut. | G4 | value.G.courage-under-uncertainty |
| B | You are open to ideas that challenge your own. | Anda terbuka kepada idea yang berbeza daripada pandangan sendiri. | R4 | value.R.understanding-discovery |
| C | You stay when people need you. | Anda tetap ada bila orang perlukan anda. | H4 | value.H.support |
| D | You make good use of every chance you get. | Anda manfaatkan setiap peluang yang ada. | S4 | value.S.opportunity |

### V5-CV-04
*Context: family · house*

**EN:** Your family is discussing what makes a good life. Which idea feels closest to yours?

**BM:** Keluarga anda berbincang tentang hidup yang baik. Pandangan mana paling dekat dengan anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Living without going against my beliefs. | Hidup tanpa melanggar prinsip saya. | G4 | value.G.conviction |
| B | Never losing the wish to learn. | Sentiasa ada keinginan untuk belajar. | R4 | value.R.curiosity |
| C | Having people who can rely on each other. | Ada orang yang boleh saling bergantung. | H4 | value.H.fairness-commitment |
| D | Building the future I want. | Membina masa depan yang saya inginkan. | S4 | value.S.future-orientation |

### V5-CV-05
*Context: community · house*

**EN:** You're choosing a small community project to support. What attracts you most?

**BM:** Anda nak pilih satu projek komuniti untuk disokong. Apa yang paling menarik minat anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | It tackles a problem people are afraid to face. | Projek itu menangani masalah yang orang takut nak hadapi. | G4 | value.G.courage-under-uncertainty |
| B | It tries a new way to solve an old problem. | Projek itu cuba cara baru untuk selesaikan masalah lama. | R4 | value.R.originality |
| C | It makes sure people who are often left out are included. | Projek itu melibatkan orang yang selalu tersisih. | H4 | value.H.fairness |
| D | It has a good chance of creating lasting results. | Projek itu berpeluang memberi hasil yang berkekalan. | S4 | value.S.future-orientation |

### V5-CV-06
*Context: learning · house*

**EN:** You can choose one skill to improve. What would you want it to give you?

**BM:** Anda boleh pilih satu kemahiran untuk diperbaiki. Apa yang anda harap dapat daripadanya?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | The confidence to do things I used to fear. | Keyakinan untuk buat perkara yang dulu saya takut nak buat. | G4 | value.G.courage-under-uncertainty |
| B | A better understanding of something interesting. | Pemahaman yang lebih mendalam tentang sesuatu yang menarik. | R4 | value.R.curiosity |
| C | The ability to be more useful to people who need me. | Kebolehan untuk lebih membantu orang yang perlukan saya. | H4 | value.H.support |
| D | More opportunities to reach my goals. | Lebih banyak peluang untuk capai matlamat saya. | S4 | value.S.opportunity |

### V5-CV-07
*Context: personal · house*

**EN:** When you remember a good decision, what usually makes it a good one?

**BM:** Bila anda ingat semula keputusan yang baik, apa yang biasanya buat keputusan itu terasa betul?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I didn't let fear decide for me. | Saya tak biarkan rasa takut menentukan pilihan saya. | G4 | value.G.courage-under-uncertainty |
| B | I understood enough to make my own choice. | Saya cukup faham untuk buat pilihan sendiri. | R4 | value.R.understanding-discovery |
| C | I considered everyone fairly. | Saya pertimbangkan semua orang dengan adil. | H4 | value.H.fairness |
| D | It moved me closer to what I wanted. | Keputusan itu mendekatkan saya kepada apa yang saya nak. | S4 | value.S.aspiration-resourcefulness |

### V5-CV-08
*Context: group · house*

**EN:** You join a new group. What makes you want to stay?

**BM:** Anda sertai kumpulan baru. Apa yang buat anda nak kekal dalam kumpulan itu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | People can speak honestly even when others disagree. | Orang boleh bercakap jujur walaupun ada yang tak setuju. | G4 | value.G.speaking-up |
| B | People enjoy sharing different ideas. | Orang suka berkongsi pelbagai idea. | R4 | value.R.originality |
| C | People keep their promises to each other. | Orang saling menepati janji. | H4 | value.H.commitment |
| D | People take their goals seriously. | Orang bersungguh-sungguh nak capai matlamat mereka. | S4 | value.S.goal-focus |

### V5-CV-09
*Context: friends · house*

**EN:** A friend succeeds at something. Which part would you most admire?

**BM:** Kawan anda berjaya dalam sesuatu perkara. Bahagian mana yang paling anda kagum?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | They tried despite being afraid of failing. | Dia tetap cuba walaupun takut gagal. | G4 | value.G.courage-under-uncertainty |
| B | They worked out something others couldn't explain. | Dia berjaya faham sesuatu yang orang lain tak dapat jelaskan. | R4 | value.R.understanding-discovery |
| C | They kept supporting the people beside them. | Dia terus menyokong orang di sisinya. | H4 | value.H.support |
| D | They turned a small chance into a big achievement. | Dia gunakan peluang kecil untuk capai kejayaan besar. | S4 | value.S.opportunity |

### V5-CV-10
*Context: personal · house*

**EN:** You find a note you wrote to yourself years ago. Which message would you most want to see?

**BM:** Anda jumpa nota yang anda tulis untuk diri sendiri beberapa tahun lepas. Pesanan mana yang paling anda nak baca?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Don't let fear stop you from doing what matters. | Jangan biarkan rasa takut halang anda buat perkara yang penting. | G4 | value.G.courage-under-uncertainty |
| B | Keep asking questions, even about things you think you know. | Terus bertanya, walaupun tentang perkara yang anda rasa dah tahu. | R4 | value.R.critical-thinking |
| C | Don't forget the people who trusted you. | Jangan lupa orang yang percayakan anda. | H4 | value.H.support |
| D | Keep working towards the life you want. | Terus berusaha untuk bina kehidupan yang anda nak. | S4 | value.S.aspiration-resourcefulness |

### V5-CV-11
*Context: community · house*

**EN:** A group is choosing a rule for a shared space. What matters most to you?

**BM:** Sekumpulan orang nak tetapkan peraturan untuk ruang yang dikongsi. Apa yang paling penting bagi anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | People can challenge a rule they believe is wrong. | Orang boleh persoalkan peraturan yang mereka rasa tak betul. | G4 | value.G.courage-under-uncertainty |
| B | The reason for the rule is clear. | Sebab peraturan itu diwujudkan jelas. | R4 | value.R.critical-thinking |
| C | The rule treats everyone fairly. | Peraturan itu adil untuk semua orang. | H4 | value.H.fairness |
| D | The rule helps the group achieve its purpose. | Peraturan itu membantu kumpulan capai tujuannya. | S4 | value.S.goal-focus |

### V5-CV-12
*Context: family · house*

**EN:** Someone younger asks what they should never forget as they grow up. What would you say?

**BM:** Seorang yang lebih muda tanya apa yang dia tak patut lupa bila dah dewasa. Apa yang anda akan cakap?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Don't be afraid to stand up for yourself. | Jangan takut untuk pertahankan diri. | G4 | value.G.speaking-up |
| B | Don't accept everything without thinking for yourself. | Jangan terima semua perkara tanpa fikir sendiri. | R4 | value.R.understanding-discovery |
| C | Keep your word, even when it's inconvenient. | Tepati janji, walaupun menyusahkan diri. | H4 | value.H.commitment |
| D | Make choices that help you build your own future. | Buat pilihan yang membantu anda bina masa depan sendiri. | S4 | value.S.future-orientation |

### V5-CV-13
*Context: learning · house*

**EN:** You admire someone who is good at a skill. Which quality attracts you most?

**BM:** Anda kagum dengan seseorang yang mahir dalam sesuatu. Sifat mana paling menarik bagi anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | They dare to question the usual way of doing things. | Dia berani persoalkan cara yang biasa digunakan. | G2 + R2 | value.G.courage-conviction, value.R.understanding-discovery |
| B | They work towards a goal their team can benefit from. | Dia usahakan matlamat yang memberi manfaat kepada kumpulannya. | H2 + S2 | value.H.fairness-commitment, value.S.aspiration-resourcefulness |
| C | They speak up for people who are not given a fair chance. | Dia bersuara untuk orang yang tak diberi peluang secara adil. | G2 + H2 | value.G.courage-conviction, value.H.fairness-commitment |
| D | They turn new knowledge into useful opportunities. | Dia gunakan ilmu baru untuk membuka peluang yang berguna. | R2 + S2 | value.R.understanding-discovery, value.S.aspiration-resourcefulness |

### V5-CV-14
*Context: group · house*

**EN:** Your team gets praised. What do you most want the praise to recognise?

**BM:** Kumpulan anda mendapat pujian. Apa yang paling anda nak orang hargai?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | We did not back down from a hard challenge. | Kami tak mengalah bila berdepan cabaran yang susah. | G4 | value.G.courage-under-uncertainty |
| B | We found an original solution. | Kami jumpa penyelesaian yang kreatif. | R4 | value.R.originality |
| C | We all worked hard, including those behind the scenes. | Kami semua bekerja keras, termasuk orang di belakang tabir. | H4 | value.H.fairness-commitment |
| D | We delivered a result that opens more doors. | Kami capai hasil yang membuka lebih banyak peluang. | S4 | value.S.opportunity |

### V5-CV-15
*Context: friends · house*

**EN:** A friend says you have changed for the better. What change would mean most to you?

**BM:** Kawan kata anda dah berubah menjadi lebih baik. Perubahan mana paling bermakna bagi anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I can face things I used to avoid. | Saya boleh hadapi perkara yang dulu saya elakkan. | G4 | value.G.courage-under-uncertainty |
| B | I can admit when my thinking is wrong. | Saya boleh mengaku bila cara saya berfikir salah. | R4 | value.R.critical-thinking |
| C | I am more reliable when others need me. | Saya lebih boleh diharap bila orang perlukan saya. | H4 | value.H.commitment |
| D | I take better control of where my life is going. | Saya lebih pandai menentukan hala tuju hidup saya. | S4 | value.S.aspiration-resourcefulness |

### V5-CV-16
*Context: personal · house*

**EN:** You have to give up one free afternoon for something important. What would make it worthwhile?

**BM:** Anda terpaksa korbankan satu petang yang lapang untuk sesuatu yang penting. Apa yang buat pengorbanan itu berbaloi?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Doing something I know I shouldn't keep avoiding. | Buat sesuatu yang saya tahu tak patut terus elakkan. | G4 | value.G.courage-under-uncertainty |
| B | Finding an answer I've wanted for a long time. | Jumpa jawapan yang dah lama saya cari. | R4 | value.R.understanding-discovery |
| C | Being there for someone who counts on me. | Ada bersama orang yang mengharapkan saya. | H4 | value.H.commitment |
| D | Making progress on a goal that matters to my future. | Membuat kemajuan dalam matlamat yang penting untuk masa depan saya. | S4 | value.S.future-orientation |

## Personal Motivation

### V5-MO-01
*Context: learning · house*

**EN:** You start learning something with no exam or reward. What keeps you going?

**BM:** Anda mula belajar sesuatu tanpa peperiksaan atau ganjaran. Apa yang buat anda teruskan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I want to prove to myself I can face the challenge. | Saya nak buktikan pada diri sendiri yang saya boleh hadapi cabaran itu. | G4 | value.G.courage-under-uncertainty |
| B | I enjoy discovering how it works. | Saya seronok mengetahui cara ia berfungsi. | R4 | value.R.curiosity |
| C | I promised someone I would see it through. | Saya dah janji dengan seseorang yang saya akan habiskan. | H4 | value.H.commitment |
| D | I see how this skill could help my future. | Saya nampak bagaimana kemahiran itu boleh membantu masa depan saya. | S4 | value.S.future-orientation |

### V5-MO-02
*Context: personal · house*

**EN:** You wake up early for something you chose to do. Why is it worth the effort?

**BM:** Anda bangun awal untuk sesuatu yang anda sendiri pilih. Kenapa usaha itu berbaloi?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | It is something I used to be afraid to try. | Ia sesuatu yang dulu saya takut nak cuba. | G4 | value.G.courage-under-uncertainty |
| B | I want time to explore it properly. | Saya nak ada masa untuk menerokainya dengan betul. | R4 | value.R.curiosity |
| C | Someone is expecting me to be there. | Ada orang yang mengharapkan saya datang. | H4 | value.H.commitment |
| D | It gets me closer to an important goal. | Ia mendekatkan saya kepada matlamat penting. | S4 | value.S.goal-focus |

### V5-MO-03
*Context: group · house*

**EN:** A group task has become difficult. What gives you a reason to continue?

**BM:** Tugas berkumpulan jadi semakin susah. Apa yang beri anda sebab untuk teruskan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I want to challenge an idea that may be holding us back. | Saya nak persoalkan idea yang mungkin menghalang kami daripada maju. | G2 + R2 | value.G.courage-conviction, value.R.understanding-discovery |
| B | I want to reach the target we promised to work towards together. | Saya nak capai sasaran yang kami dah janji untuk usahakan bersama. | H2 + S2 | value.H.fairness-commitment, value.S.aspiration-resourcefulness |
| C | I don't want someone else to face the hard part alone. | Saya tak nak orang lain hadapi bahagian yang susah seorang diri. | G2 + H2 | value.G.courage-conviction, value.H.fairness-commitment |
| D | I want to find a better method that gets us to our target. | Saya nak cari cara yang lebih baik untuk capai sasaran kami. | R2 + S2 | value.R.understanding-discovery, value.S.aspiration-resourcefulness |

### V5-MO-04
*Context: friends · house*

**EN:** You spend time helping a friend with a problem. What matters most to you about helping?

**BM:** Anda luangkan masa untuk bantu kawan yang ada masalah. Apa yang paling penting bagi anda bila membantu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Helping them face something they've been avoiding. | Bantu dia hadapi perkara yang selama ini dia elakkan. | G4 | value.G.courage-under-uncertainty |
| B | Finding out what is really causing the problem. | Cari tahu punca sebenar masalah itu. | R4 | value.R.understanding-discovery |
| C | Making sure they don't have to deal with it alone. | Pastikan dia tak perlu hadapi masalah itu seorang diri. | H4 | value.H.support |
| D | Helping them find a way to improve their situation. | Bantu dia cari cara untuk perbaiki keadaannya. | S4 | value.S.aspiration-resourcefulness |

### V5-MO-05
*Context: personal · house*

**EN:** You are working on a personal project. Nobody will see the result. Why continue?

**BM:** Anda sedang buat projek sendiri. Tiada siapa akan tengok hasilnya. Kenapa anda teruskan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I want to finish something I once doubted I could do. | Saya nak siapkan sesuatu yang dulu saya ragu-ragu boleh buat. | G4 | value.G.courage-conviction |
| B | I enjoy working out new ideas as I go. | Saya seronok mencari idea baru sepanjang proses itu. | R4 | value.R.originality |
| C | I want to keep the promise I made to myself. | Saya nak tepati janji yang saya buat kepada diri sendiri. | H4 | value.H.commitment |
| D | The result is useful for something I want later. | Hasilnya berguna untuk sesuatu yang saya nak pada masa depan. | S4 | value.S.future-orientation |

### V5-MO-06
*Context: family · house*

**EN:** You agree to help at a family event. Which reason feels most like you?

**BM:** Anda setuju nak bantu semasa majlis keluarga. Sebab mana paling dekat dengan diri anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I want to take on a part I normally avoid. | Saya nak cuba buat bahagian yang biasanya saya elakkan. | G4 | value.G.courage-under-uncertainty |
| B | I like learning how the event comes together. | Saya suka belajar macam mana majlis itu diuruskan. | R4 | value.R.curiosity |
| C | I want to share the work with my family. | Saya nak ringankan kerja keluarga saya. | H4 | value.H.fairness |
| D | I want to make the event run as well as possible. | Saya nak pastikan majlis itu berjalan sebaik mungkin. | S4 | value.S.aspiration-resourcefulness |

### V5-MO-07
*Context: community · house*

**EN:** A local group needs someone to start a new activity. What would make you interested?

**BM:** Satu kumpulan komuniti perlukan seseorang untuk mulakan aktiviti baru. Apa yang buat anda berminat?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | It gives me a chance to step outside my comfort zone. | Saya berpeluang cuba sesuatu di luar kebiasaan saya. | G4 | value.G.courage-conviction |
| B | I can experiment with a different idea. | Saya boleh cuba idea yang berbeza. | R4 | value.R.originality |
| C | People who need support will benefit. | Orang yang perlukan bantuan akan mendapat manfaat. | H4 | value.H.support |
| D | It could grow into something bigger over time. | Aktiviti itu boleh berkembang menjadi sesuatu yang lebih besar. | S4 | value.S.aspiration-resourcefulness |

### V5-MO-08
*Context: learning · house*

**EN:** You have finished the basic part of a course. Why would you continue to the next level?

**BM:** Anda dah habis bahagian asas satu kursus. Kenapa anda nak teruskan ke peringkat seterusnya?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I want to take on a challenge that scares me a little. | Saya nak hadapi cabaran yang buat saya sedikit takut. | G4 | value.G.courage-under-uncertainty |
| B | I have more questions I want answered. | Masih ada banyak soalan yang saya nak tahu jawapannya. | R4 | value.R.critical-thinking |
| C | I want to be someone others can learn from reliably. | Saya nak jadi orang yang boleh diharap untuk mengajar orang lain. | H4 | value.H.commitment |
| D | I want a skill that gives me more options later. | Saya nak kemahiran yang beri saya lebih banyak pilihan nanti. | S4 | value.S.future-orientation |

### V5-MO-09
*Context: friends · house*

**EN:** You and a friend have a shared goal. What keeps you involved when it takes longer than expected?

**BM:** Anda dan kawan ada matlamat bersama. Apa yang buat anda terus terlibat bila ia ambil masa lebih lama daripada jangkaan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I don't want fear of failure to be the reason I stop. | Saya tak nak berhenti hanya sebab takut gagal. | G4 | value.G.courage-under-uncertainty |
| B | I want to see what we can learn from the process. | Saya nak tahu apa yang boleh kami pelajari daripada proses itu. | R4 | value.R.curiosity |
| C | I don't want to leave my friend to finish it alone. | Saya tak nak biarkan kawan saya siapkannya seorang diri. | H4 | value.H.support |
| D | I still believe the result is worth reaching. | Saya masih rasa hasil itu berbaloi untuk dicapai. | S4 | value.S.goal-focus |

### V5-MO-10
*Context: personal · house*

**EN:** You are saving a little money each month. What makes it easier to keep doing it?

**BM:** Anda simpan sedikit duit setiap bulan. Apa yang buat anda lebih mudah terus menyimpan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I want to be brave enough to make my own choices. | Saya nak cukup berani untuk buat pilihan sendiri. | G4 | value.G.courage-conviction |
| B | I like understanding how my spending habits work. | Saya suka memahami cara saya berbelanja. | R4 | value.R.understanding |
| C | I want to keep a commitment I made to someone. | Saya nak tepati janji yang saya buat kepada seseorang. | H4 | value.H.commitment |
| D | I have a clear future goal for the money. | Saya ada matlamat masa depan yang jelas untuk duit itu. | S4 | value.S.future-orientation |

### V5-MO-11
*Context: group · house*

**EN:** Your group is halfway through a boring task. What gives you a reason to finish?

**BM:** Kumpulan anda dah buat separuh daripada tugas yang membosankan. Apa yang beri anda sebab untuk habiskan tugas itu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I want to get through the part I'd normally avoid. | Saya nak selesaikan bahagian yang biasanya saya elakkan. | G4 | value.G.courage-under-uncertainty |
| B | I might discover a better method along the way. | Saya mungkin jumpa cara yang lebih baik semasa buat kerja itu. | R4 | value.R.curiosity |
| C | Other people are doing their share, so I should do mine. | Orang lain buat bahagian mereka, jadi saya patut buat bahagian saya. | H4 | value.H.fairness-commitment |
| D | Finishing it lets us move on to a more important goal. | Menyiapkannya membolehkan kami teruskan matlamat yang lebih penting. | S4 | value.S.goal-focus |

### V5-MO-12
*Context: community · house*

**EN:** A recurring problem is affecting your community. What makes you want to help?

**BM:** Masalah yang berulang menjejaskan komuniti anda. Apa yang buat anda nak membantu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I want to question the reasons people give for doing nothing. | Saya nak persoalkan alasan orang yang memilih untuk tak buat apa-apa. | G2 + R2 | value.G.courage-conviction, value.R.understanding-discovery |
| B | I want to build something the community can rely on in the future. | Saya nak bina sesuatu yang boleh diharap oleh komuniti pada masa depan. | H2 + S2 | value.H.fairness-commitment, value.S.aspiration-resourcefulness |
| C | I want to speak up for people who are being ignored. | Saya nak bersuara untuk orang yang tak dipedulikan. | G2 + H2 | value.G.courage-conviction, value.H.fairness-commitment |
| D | I want to understand the cause so I can find a lasting solution. | Saya nak faham puncanya supaya boleh cari penyelesaian jangka panjang. | R2 + S2 | value.R.understanding-discovery, value.S.aspiration-resourcefulness |

### V5-MO-13
*Context: family · house*

**EN:** You spend time planning something for your family. Which part makes it satisfying?

**BM:** Anda luangkan masa merancang sesuatu untuk keluarga. Bahagian mana yang buat anda rasa puas hati?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I get to deal with a difficult issue we have avoided. | Saya dapat hadapi isu susah yang selama ini kami elakkan. | G4 | value.G.courage-under-uncertainty |
| B | I learn more about what each person actually needs. | Saya lebih faham apa yang setiap orang sebenarnya perlukan. | R4 | value.R.curiosity |
| C | I make sure nobody is forgotten. | Saya pastikan tiada siapa yang dilupakan. | H4 | value.H.fairness-commitment |
| D | I can make arrangements that benefit us in the long run. | Saya boleh buat persediaan yang bermanfaat untuk jangka panjang. | S4 | value.S.aspiration-resourcefulness |

### V5-MO-14
*Context: personal · house*

**EN:** You could stop a hobby now and nobody would mind. Why might you keep it?

**BM:** Anda boleh berhenti buat hobi sekarang dan tiada siapa akan kisah. Kenapa anda mungkin teruskan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | It helps me face my own fears. | Ia membantu saya hadapi ketakutan sendiri. | G4 | value.G.courage-under-uncertainty |
| B | There is always something new to discover. | Sentiasa ada sesuatu yang baru untuk diterokai. | R4 | value.R.curiosity |
| C | I value the people I've made a commitment to through it. | Saya hargai orang yang saya dah berjanji untuk terus bersama dalam hobi itu. | H4 | value.H.commitment |
| D | I can build it into something I want to achieve. | Saya boleh jadikannya sesuatu yang membantu saya capai matlamat. | S4 | value.S.goal-focus |

### V5-MO-15
*Context: learning · house*

**EN:** You find a task much harder than you expected. What would make you want another attempt?

**BM:** Anda dapati satu tugas jauh lebih susah daripada jangkaan. Apa yang buat anda nak cuba lagi?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I want to face the thing that stopped me. | Saya nak hadapi perkara yang menghalang saya tadi. | G4 | value.G.courage-conviction |
| B | I am curious about why my first method failed. | Saya nak tahu kenapa cara pertama saya gagal. | R4 | value.R.curiosity |
| C | I don't want to give up on someone who believed in me. | Saya tak nak putus asa terhadap orang yang percayakan saya. | H4 | value.H.fairness-commitment |
| D | I can see a different route to the result I want. | Saya nampak cara lain untuk dapatkan hasil yang saya nak. | S4 | value.S.resourcefulness |

### V5-MO-16
*Context: friends · house*

**EN:** A friend invites you to join a new activity. What is the strongest reason to say yes?

**BM:** Kawan ajak anda sertai aktiviti baru. Apa sebab paling kuat untuk anda setuju?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | It is a chance to try something I've been nervous about. | Ini peluang cuba sesuatu yang selama ini buat saya gementar. | G4 | value.G.courage-under-uncertainty |
| B | It is something I have always wanted to understand. | Ini sesuatu yang dah lama saya nak faham. | R4 | value.R.understanding |
| C | It would mean a lot to the friend who invited me. | Ia sangat bermakna bagi kawan yang ajak saya. | H4 | value.H.fairness-commitment |
| D | It could lead to an opportunity I've been looking for. | Ia boleh membuka peluang yang selama ini saya cari. | S4 | value.S.opportunity |

## Everyday Behaviour

### V5-EB-01
*Context: group · house*

**EN:** Your group is stuck on a decision. What would you do first?

**BM:** Kumpulan anda buntu nak buat keputusan. Apa yang anda akan buat dulu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Question an assumption nobody wants to challenge. | Persoalkan andaian yang tiada siapa berani cabar. | G2 + R2 | value.G.courage-conviction, value.R.understanding-discovery |
| B | Find a way forward that respects what we've promised people. | Cari jalan untuk maju tanpa mengabaikan janji kami kepada orang lain. | H2 + S2 | value.H.fairness-commitment, value.S.aspiration-resourcefulness |
| C | Speak up for someone whose view was ignored. | Bersuara untuk orang yang pandangannya tak dipedulikan. | G2 + H2 | value.G.courage-conviction, value.H.fairness-commitment |
| D | Compare the options to find the most useful way forward. | Bandingkan pilihan untuk cari cara terbaik untuk maju. | R2 + S2 | value.R.understanding-discovery, value.S.aspiration-resourcefulness |

### V5-EB-02
*Context: friends · house*

**EN:** A friend tells you about a plan that may not work. What do you normally ask?

**BM:** Kawan ceritakan rancangan yang mungkin tak menjadi. Apa yang biasanya anda tanya?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Is fear stopping you from doing what you believe is right? | Adakah rasa takut menghalang awak buat apa yang awak rasa betul? | G4 | value.G.courage-under-uncertainty |
| B | What makes you think this will work? | Apa yang buat awak rasa rancangan ini akan berjaya? | R4 | value.R.understanding-discovery |
| C | Who else is counting on this plan? | Siapa lagi yang mengharapkan rancangan ini berjaya? | H4 | value.H.commitment |
| D | What other way could get you the same result? | Ada cara lain untuk dapatkan hasil yang sama? | S4 | value.S.goal-focus |

### V5-EB-03
*Context: personal · house*

**EN:** You get an afternoon to yourself. Which activity would you pick?

**BM:** Anda ada satu petang untuk diri sendiri. Aktiviti mana yang anda pilih?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Try something I've been nervous about. | Cuba sesuatu yang selama ini buat saya gementar. | G4 | value.G.courage-under-uncertainty |
| B | Explore a topic that caught my interest. | Terokai topik yang menarik minat saya. | R4 | value.R.curiosity |
| C | Finish a favour I said I would do. | Siapkan bantuan yang saya dah janji nak buat. | H4 | value.H.fairness-commitment |
| D | Work on a plan for a future goal. | Usahakan rancangan untuk matlamat masa depan. | S4 | value.S.future-orientation |

### V5-EB-04
*Context: family · house*

**EN:** Your family is deciding on an outing. What do you tend to notice?

**BM:** Keluarga anda nak pilih tempat untuk keluar bersama. Apa yang biasanya anda perasan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Whether anyone is afraid to say what they want. | Sama ada ada orang yang takut nak cakap apa yang dia nak. | G4 | value.G.speaking-up |
| B | What interesting things we could discover there. | Perkara menarik yang boleh kami terokai di sana. | R4 | value.R.curiosity |
| C | Whether the choice suits everyone. | Sama ada pilihan itu sesuai untuk semua orang. | H4 | value.H.fairness |
| D | How to make the most of the time and budget. | Cara manfaatkan masa dan bajet sebaik mungkin. | S4 | value.S.resourcefulness |

### V5-EB-05
*Context: learning · house*

**EN:** Someone shows you a new way to do a familiar task. What would make you try it?

**BM:** Seseorang tunjuk cara baru untuk buat tugas yang biasa anda buat. Apa yang buat anda nak cuba?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | It is a challenge I haven't faced before. | Ia cabaran yang belum pernah saya hadapi. | G4 | value.G.courage-under-uncertainty |
| B | I want to understand why it works. | Saya nak faham kenapa cara itu berkesan. | R4 | value.R.understanding |
| C | It would make things easier for the people I work with. | Ia memudahkan kerja orang yang bersama saya. | H4 | value.H.fairness-commitment |
| D | It could help me reach a better result. | Ia boleh membantu saya dapatkan hasil yang lebih baik. | S4 | value.S.goal-focus |

### V5-EB-06
*Context: community · house*

**EN:** You notice a new member being ignored in a group. What would you do?

**BM:** Anda nampak ahli baru tak dipedulikan dalam kumpulan. Apa yang anda akan buat?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Question the idea that newcomers have nothing to offer. | Persoalkan anggapan bahawa ahli baru tak boleh menyumbang. | G2 + R2 | value.G.courage-conviction, value.R.understanding-discovery |
| B | Find a role that helps them contribute to our shared goal. | Cari peranan yang membantu dia menyumbang kepada matlamat bersama. | H2 + S2 | value.H.fairness-commitment, value.S.aspiration-resourcefulness |
| C | Speak up so they get the same chance as everyone else. | Bersuara supaya dia dapat peluang yang sama seperti orang lain. | G2 + H2 | value.G.courage-conviction, value.H.fairness-commitment |
| D | Find out what they know that could help the group improve. | Cari tahu apa yang dia tahu yang boleh membantu kumpulan jadi lebih baik. | R2 + S2 | value.R.understanding-discovery, value.S.aspiration-resourcefulness |

### V5-EB-07
*Context: group · house*

**EN:** A small task needs a volunteer. What makes you put your hand up?

**BM:** Satu tugas kecil perlukan sukarelawan. Apa yang buat anda tawarkan diri?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I am willing to take on the uncomfortable part. | Saya sanggup buat bahagian yang kurang selesa. | G4 | value.G.courage-under-uncertainty |
| B | It's a chance to learn how something works. | Ini peluang belajar cara sesuatu berfungsi. | R4 | value.R.curiosity |
| C | I notice others have already done their share. | Saya nampak orang lain dah buat bahagian mereka. | H4 | value.H.fairness-commitment |
| D | I can use my skills to move the work forward. | Saya boleh gunakan kemahiran saya untuk memajukan kerja itu. | S4 | value.S.aspiration-resourcefulness |

### V5-EB-08
*Context: friends · house*

**EN:** A friend shares good news. What are you most interested to hear about?

**BM:** Kawan kongsi berita gembira. Apa yang paling anda berminat nak dengar?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | What they had to overcome to get there. | Cabaran yang dia perlu hadapi untuk sampai ke tahap itu. | G4 | value.G.courage-conviction |
| B | What they learned along the way. | Apa yang dia pelajari sepanjang proses itu. | R4 | value.R.curiosity |
| C | Who supported them along the way. | Siapa yang menyokong dia sepanjang proses itu. | H4 | value.H.support |
| D | What this achievement makes possible next. | Peluang seterusnya yang terbuka dengan kejayaan itu. | S4 | value.S.future-orientation |

### V5-EB-09
*Context: personal · house*

**EN:** You find an old unfinished project. What do you look at first?

**BM:** Anda jumpa projek lama yang belum siap. Apa yang anda tengok dulu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Whether I stopped because I was afraid. | Sama ada saya berhenti sebab takut. | G4 | value.G.courage-under-uncertainty |
| B | Whether I understand it better now. | Sama ada saya lebih faham tentangnya sekarang. | R4 | value.R.understanding |
| C | Whether I still owe someone something from it. | Sama ada masih ada tanggungjawab saya terhadap seseorang berkaitan projek itu. | H4 | value.H.fairness-commitment |
| D | Whether finishing it still serves my goals. | Sama ada menyiapkannya masih membantu matlamat saya. | S4 | value.S.goal-focus |

### V5-EB-10
*Context: family · house*

**EN:** A family member asks for advice about a choice. What do you encourage first?

**BM:** Ahli keluarga minta nasihat tentang satu pilihan. Apa yang anda galakkan dulu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Don't let fear make the choice for you. | Jangan biarkan rasa takut menentukan pilihan awak. | G4 | value.G.courage-under-uncertainty |
| B | Understand the facts before deciding. | Fahami fakta sebelum buat keputusan. | R4 | value.R.critical-thinking |
| C | Think about the people who rely on you. | Fikir tentang orang yang mengharapkan awak. | H4 | value.H.fairness-commitment |
| D | Consider where each choice could lead. | Fikirkan hasil yang mungkin datang daripada setiap pilihan. | S4 | value.S.aspiration-resourcefulness |

### V5-EB-11
*Context: learning · house*

**EN:** You read something that challenges your usual opinion. What catches your attention?

**BM:** Anda baca sesuatu yang mencabar pandangan biasa anda. Apa yang menarik perhatian anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Whether I'd still stand by my view publicly. | Sama ada saya masih sanggup pertahankan pandangan saya di depan orang. | G4 | value.G.conviction |
| B | What evidence might change my mind. | Bukti apa yang mungkin mengubah fikiran saya. | R4 | value.R.critical-thinking |
| C | Whether the view is fair to those affected. | Sama ada pandangan itu adil kepada orang yang terjejas. | H4 | value.H.fairness |
| D | Whether the idea could improve my decisions later. | Sama ada idea itu boleh membantu saya buat keputusan lebih baik nanti. | S4 | value.S.future-orientation |

### V5-EB-12
*Context: community · house*

**EN:** A shared space has been left messy. What is your first concern?

**BM:** Ruang yang dikongsi dibiarkan bersepah. Apa yang anda risaukan dulu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Whether someone should raise the issue openly. | Sama ada seseorang patut bangkitkan isu itu secara terbuka. | G4 | value.G.speaking-up |
| B | Why the usual arrangement isn't working. | Kenapa cara pengurusan biasa tak berkesan. | R4 | value.R.understanding |
| C | Whether the same people always have to clean it. | Sama ada orang yang sama selalu terpaksa bersihkan. | H4 | value.H.fairness-commitment |
| D | How to prevent it from becoming a recurring problem. | Cara elakkan masalah itu daripada berulang. | S4 | value.S.aspiration-resourcefulness |

### V5-EB-13
*Context: group · house*

**EN:** You are choosing between four tasks for a shared project. What attracts you most?

**BM:** Anda nak pilih antara empat tugas untuk satu projek bersama. Tugas macam mana paling menarik bagi anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | One that pushes me to face a challenge. | Tugas yang mendorong saya hadapi cabaran. | G4 | value.G.courage-under-uncertainty |
| B | One that lets me figure out something new. | Tugas yang membolehkan saya memahami sesuatu yang baru. | R4 | value.R.understanding |
| C | One that fills a gap others need covered. | Tugas yang memenuhi keperluan orang lain. | H4 | value.H.fairness-commitment |
| D | One that has the biggest effect on our goal. | Tugas yang memberi kesan paling besar kepada matlamat kami. | S4 | value.S.goal-focus |

### V5-EB-14
*Context: friends · house*

**EN:** Your friend is unsure about trying a new activity. What would you offer?

**BM:** Kawan anda tak pasti nak cuba aktiviti baru. Apa yang anda akan tawarkan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | To try the part they're scared of together. | Untuk cuba bersama bahagian yang dia takut. | G4 | value.G.courage-under-uncertainty |
| B | To find out more about the activity with them. | Untuk cari maklumat lanjut tentang aktiviti itu bersamanya. | R4 | value.R.understanding-discovery |
| C | To stay with them throughout the activity. | Untuk temani dia sepanjang aktiviti itu. | H4 | value.H.support |
| D | To help them choose an activity that suits their goals. | Untuk bantu dia pilih aktiviti yang sesuai dengan matlamatnya. | S4 | value.S.goal-focus |

### V5-EB-15
*Context: personal · house*

**EN:** You have a choice between several ways to use a free morning. What helps you choose?

**BM:** Anda ada beberapa pilihan untuk isi pagi yang lapang. Apa yang membantu anda memilih?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Which task I've been putting off out of fear. | Tugas mana yang saya selalu tangguh sebab takut. | G4 | value.G.courage-under-uncertainty |
| B | Which thing I would most enjoy exploring. | Perkara mana yang paling saya seronok terokai. | R4 | value.R.curiosity |
| C | Which promise I haven't fulfilled yet. | Janji mana yang belum saya tepati. | H4 | value.H.commitment |
| D | Which task would give me the most useful progress. | Tugas mana yang paling membantu saya mencapai kemajuan. | S4 | value.S.goal-focus |

### V5-EB-16
*Context: family · house*

**EN:** Your family wants to change a regular routine. What do you bring up?

**BM:** Keluarga anda nak ubah rutin biasa. Apa yang anda bangkitkan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | The concern we haven't dared to discuss. | Kebimbangan yang kami belum berani bincangkan. | G4 | value.G.courage-conviction |
| B | Why the current routine works or doesn't work. | Kenapa rutin sekarang berkesan atau tak berkesan. | R4 | value.R.understanding |
| C | How the change affects each person. | Kesan perubahan itu terhadap setiap orang. | H4 | value.H.fairness |
| D | Whether the change will be worth it in the long run. | Sama ada perubahan itu berbaloi untuk jangka panjang. | S4 | value.S.resourcefulness |

## Internal Conflicts

### V5-IC-01
*Context: group · house*

**EN:** A faster way to finish your task is suggested. What would make you reject it?

**BM:** Ada cadangan cara lebih cepat untuk siapkan tugas anda. Apa yang buat anda menolaknya?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | It depends on an assumption I feel I must challenge. | Cara itu bergantung pada andaian yang saya rasa perlu dicabar. | G2 + R2 | value.G.courage-conviction, value.R.understanding-discovery |
| B | It could damage the long-term work we've committed to together. | Ia boleh menjejaskan kerja jangka panjang yang dah kami janji nak buat bersama. | H2 + S2 | value.H.fairness-commitment, value.S.aspiration-resourcefulness |
| C | It asks me to stay silent about unfair treatment. | Ia meminta saya berdiam diri tentang layanan yang tak adil. | G2 + H2 | value.G.courage-conviction, value.H.fairness-commitment |
| D | What we know suggests it will lead to a worse result. | Maklumat yang kami ada menunjukkan cara itu akan memberi hasil lebih teruk. | R2 + S2 | value.R.understanding-discovery, value.S.aspiration-resourcefulness |

### V5-IC-02
*Context: personal · house*

**EN:** You have two good opportunities but time for only one. What would you regret losing?

**BM:** Anda ada dua peluang yang baik tapi masa untuk satu saja. Apa yang paling anda kesal jika terlepas?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | The chance to do something I believe in. | Peluang buat sesuatu yang saya percaya betul. | G4 | value.G.conviction |
| B | The chance to explore something I may never understand otherwise. | Peluang terokai sesuatu yang mungkin tak dapat saya fahami selepas ini. | R4 | value.R.curiosity |
| C | The chance to honour a commitment I made. | Peluang tepati janji yang saya dah buat. | H4 | value.H.commitment |
| D | The chance that could change my future. | Peluang yang boleh mengubah masa depan saya. | S4 | value.S.future-orientation |

### V5-IC-03
*Context: friends · house*

**EN:** A friend wants you to agree with a decision you doubt. What feels hardest?

**BM:** Kawan mahu anda setuju dengan keputusan yang anda ragui. Apa yang paling susah bagi anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Keeping quiet about what I truly believe. | Berdiam diri tentang apa yang sebenarnya saya percaya. | G4 | value.G.speaking-up |
| B | Agreeing before I understand the reasons. | Bersetuju sebelum saya faham sebabnya. | R4 | value.R.critical-thinking |
| C | Making my friend feel I no longer support them. | Buat kawan rasa saya dah tak menyokongnya. | H4 | value.H.support |
| D | Backing a choice that could harm their future plans. | Menyokong pilihan yang boleh menjejaskan rancangan masa depannya. | S4 | value.S.future-orientation |

### V5-IC-04
*Context: family · house*

**EN:** Your family prefers a safe choice, but you want a different one. What matters most?

**BM:** Keluarga anda lebih suka pilihan yang selamat, tapi anda nak pilihan lain. Apa yang paling penting?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Whether I can make the choice I believe in. | Sama ada saya boleh buat pilihan yang saya percaya betul. | G4 | value.G.conviction |
| B | Whether I have understood both options for myself. | Sama ada saya sendiri dah faham kedua-dua pilihan. | R4 | value.R.understanding-discovery |
| C | Whether I can keep the trust between us. | Sama ada saya boleh jaga kepercayaan antara kami. | H4 | value.H.support |
| D | Whether my choice helps me build the future I want. | Sama ada pilihan saya membantu saya bina masa depan yang saya nak. | S4 | value.S.future-orientation |

### V5-IC-05
*Context: learning · house*

**EN:** A teacher offers an easier method, but you're interested in a harder one. What decides your choice?

**BM:** Seorang pengajar tawarkan cara yang lebih mudah, tapi anda berminat dengan cara yang lebih susah. Apa yang menentukan pilihan anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Whether I want to face the harder challenge. | Sama ada saya nak hadapi cabaran yang lebih susah itu. | G4 | value.G.courage-under-uncertainty |
| B | Which method helps me understand more deeply. | Cara mana yang membantu saya faham dengan lebih mendalam. | R4 | value.R.understanding |
| C | Whether my choice affects people learning with me. | Sama ada pilihan saya memberi kesan kepada orang yang belajar bersama saya. | H4 | value.H.fairness-commitment |
| D | Which method is more useful for my long-term goal. | Cara mana lebih berguna untuk matlamat jangka panjang saya. | S4 | value.S.future-orientation |

### V5-IC-06
*Context: community · house*

**EN:** A group has limited funds for two useful activities. What should guide the choice?

**BM:** Satu kumpulan ada dana terhad untuk dua aktiviti yang berguna. Apa yang patut menentukan pilihan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Which issue we should stop avoiding. | Isu mana yang kami patut berhenti elakkan. | G4 | value.G.courage-under-uncertainty |
| B | Which idea is supported by better information. | Idea mana disokong oleh maklumat yang lebih baik. | R4 | value.R.understanding-discovery |
| C | Which choice gives people a fair chance. | Pilihan mana memberi peluang yang adil kepada orang ramai. | H4 | value.H.fairness |
| D | Which choice produces the most lasting benefit. | Pilihan mana memberi manfaat yang paling berkekalan. | S4 | value.S.future-orientation |

### V5-IC-07
*Context: group · house*

**EN:** You disagree with a popular group decision. What would be hardest to accept?

**BM:** Anda tak setuju dengan keputusan yang disokong ramai dalam kumpulan. Apa yang paling susah nak terima?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I stayed silent even though I believed it was wrong. | Saya diam walaupun saya percaya keputusan itu salah. | G4 | value.G.speaking-up |
| B | We never checked whether our reasons were sound. | Kami tak pernah semak sama ada alasan kami kukuh. | R4 | value.R.critical-thinking |
| C | Some people had less say than others. | Ada orang yang kurang diberi peluang bersuara. | H4 | value.H.fairness-commitment |
| D | We missed a better way to reach our goal. | Kami terlepas cara yang lebih baik untuk capai matlamat. | S4 | value.S.resourcefulness |

### V5-IC-08
*Context: friends · house*

**EN:** You promised to meet a friend, then receive an unexpected invitation. What do you consider most?

**BM:** Anda dah janji nak jumpa kawan, kemudian dapat jemputan yang tak dijangka. Apa yang paling anda pertimbangkan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Which decision I can honestly stand by. | Keputusan mana yang saya boleh pertahankan dengan jujur. | G4 | value.G.conviction |
| B | Whether I know enough about both arrangements. | Sama ada saya cukup tahu tentang kedua-dua rancangan. | R4 | value.R.understanding-discovery |
| C | The promise I already made to my friend. | Janji yang saya dah buat kepada kawan saya. | H4 | value.H.commitment |
| D | Whether the new invitation offers a rare opportunity. | Sama ada jemputan baru itu menawarkan peluang yang jarang ada. | S4 | value.S.opportunity |

### V5-IC-09
*Context: personal · house*

**EN:** You could get a result quickly by using a method you dislike. What would stop you?

**BM:** Anda boleh dapat hasil dengan cepat melalui cara yang anda tak suka. Apa yang akan menghalang anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | It goes against a principle I want to keep. | Cara itu bertentangan dengan prinsip yang saya nak pegang. | G4 | value.G.conviction |
| B | I don't understand the method well enough to trust it. | Saya tak cukup faham cara itu untuk mempercayainya. | R4 | value.R.understanding |
| C | It would mean going back on an agreement. | Cara itu menyebabkan saya mungkir janji. | H4 | value.H.fairness-commitment |
| D | It could limit what I can achieve later. | Cara itu mungkin mengehadkan apa yang saya boleh capai nanti. | S4 | value.S.future-orientation |

### V5-IC-10
*Context: family · house*

**EN:** You have a personal plan that clashes with a family request. What would you try to protect?

**BM:** Rancangan peribadi anda bercanggah dengan permintaan keluarga. Apa yang anda cuba jaga?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | My freedom to act on what I believe. | Kebebasan saya bertindak mengikut apa yang saya percaya. | G4 | value.G.conviction |
| B | My ability to decide after understanding the situation. | Peluang saya buat keputusan selepas faham situasi itu. | R4 | value.R.understanding |
| C | The commitment I have to my family. | Tanggungjawab saya terhadap keluarga. | H4 | value.H.commitment |
| D | The progress I've made towards my goal. | Kemajuan yang saya dah capai ke arah matlamat saya. | S4 | value.S.goal-focus |

### V5-IC-11
*Context: learning · house*

**EN:** You have time for only one learning activity. What makes the choice difficult?

**BM:** Anda ada masa untuk satu aktiviti belajar saja. Apa yang buat pilihan itu susah?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Giving up the chance to question something I've always accepted. | Melepaskan peluang persoalkan sesuatu yang selama ini saya terima. | G2 + R2 | value.G.courage-conviction, value.R.understanding-discovery |
| B | Giving up a shared learning goal I've promised to work towards. | Melepaskan matlamat belajar bersama yang dah saya janji nak usahakan. | H2 + S2 | value.H.fairness-commitment, value.S.aspiration-resourcefulness |
| C | Leaving someone to face a difficult task alone. | Membiarkan seseorang hadapi tugas susah seorang diri. | G2 + H2 | value.G.courage-conviction, value.H.fairness-commitment |
| D | Missing knowledge that could help me reach an important goal. | Terlepas ilmu yang boleh membantu saya capai matlamat penting. | R2 + S2 | value.R.understanding-discovery, value.S.aspiration-resourcefulness |

### V5-IC-12
*Context: community · house*

**EN:** A community plan could help many people, but some details are still unclear. What worries you most?

**BM:** Rancangan komuniti boleh bantu ramai orang, tapi beberapa perkara masih belum jelas. Apa yang paling anda risaukan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | We might avoid speaking about a difficult concern. | Kami mungkin elak bercakap tentang kebimbangan yang susah dibincangkan. | G4 | value.G.speaking-up |
| B | We might make a decision based on a wrong assumption. | Kami mungkin buat keputusan berdasarkan andaian yang salah. | R4 | value.R.critical-thinking |
| C | Some people may be treated unfairly. | Ada orang mungkin dilayan secara tak adil. | H4 | value.H.fairness |
| D | The plan might use resources without lasting results. | Rancangan itu mungkin gunakan sumber tanpa hasil yang berkekalan. | S4 | value.S.future-orientation |

### V5-IC-13
*Context: group · house*

**EN:** Your team can change direction after spending weeks on a plan. What is hardest to let go of?

**BM:** Kumpulan anda boleh ubah hala tuju selepas berminggu-minggu buat satu rancangan. Apa yang paling susah nak lepaskan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | The reason I believed in the original plan. | Sebab saya percaya pada rancangan asal. | G4 | value.G.conviction |
| B | The questions we haven't answered yet. | Soalan yang belum kami jawab. | R4 | value.R.critical-thinking |
| C | The work people already committed to doing. | Kerja yang orang dah beri komitmen untuk buat. | H4 | value.H.commitment |
| D | The progress towards the original target. | Kemajuan ke arah sasaran asal. | S4 | value.S.goal-focus |

### V5-IC-14
*Context: friends · house*

**EN:** A friend asks you to keep something private, but you think it needs discussing. What weighs on you?

**BM:** Kawan minta anda rahsiakan sesuatu, tapi anda rasa perkara itu perlu dibincangkan. Apa yang paling membebankan fikiran anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Whether staying silent is going against my beliefs. | Sama ada berdiam diri bertentangan dengan prinsip saya. | G4 | value.G.conviction |
| B | Whether I understand the situation correctly. | Sama ada saya faham situasi itu dengan betul. | R4 | value.R.understanding |
| C | Whether speaking would break my friend's trust. | Sama ada bercakap akan merosakkan kepercayaan kawan saya. | H4 | value.H.support |
| D | Whether speaking now could create problems later. | Sama ada bercakap sekarang boleh timbulkan masalah kemudian. | S4 | value.S.future-orientation |

### V5-IC-15
*Context: personal · house*

**EN:** A goal you chose no longer feels right. What is hardest about changing direction?

**BM:** Matlamat yang anda pilih dah tak terasa sesuai. Apa yang paling susah bila nak ubah hala tuju?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Admitting I no longer believe in my original choice. | Mengaku saya dah tak percaya pada pilihan asal saya. | G4 | value.G.conviction |
| B | Accepting I may have misunderstood what I wanted. | Menerima kemungkinan saya silap faham apa yang saya nak. | R4 | value.R.understanding-discovery |
| C | Letting down someone I made a promise to. | Mengecewakan orang yang saya dah berjanji dengannya. | H4 | value.H.commitment |
| D | Losing progress that could have led somewhere useful. | Kehilangan kemajuan yang mungkin membawa hasil berguna. | S4 | value.S.goal-focus |

### V5-IC-16
*Context: family · house*

**EN:** A family member wants you to agree to a new responsibility. What could make you say no?

**BM:** Ahli keluarga mahu anda setuju dengan tanggungjawab baru. Apa yang boleh buat anda menolak?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I would have to go against my own principles. | Saya terpaksa melanggar prinsip sendiri. | G4 | value.G.conviction |
| B | I don't have enough information about what's involved. | Saya belum cukup tahu apa yang perlu dibuat. | R4 | value.R.understanding-discovery |
| C | I would break an existing promise to someone else. | Saya akan mungkir janji yang dah dibuat kepada orang lain. | H4 | value.H.commitment |
| D | It would seriously delay an important long-term goal. | Ia akan banyak melambatkan matlamat jangka panjang yang penting. | S4 | value.S.future-orientation |

## Pressure Failure

### V5-PF-01
*Context: group · house*

**EN:** Your team's first attempt fails. What do you want to deal with first?

**BM:** Percubaan pertama kumpulan anda gagal. Apa yang anda nak urus dulu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Question the assumption we were afraid to challenge. | Persoalkan andaian yang kami takut nak cabar. | G2 + R2 | value.G.courage-conviction, value.R.understanding-discovery |
| B | Recover the progress that other people are counting on. | Pulihkan kemajuan yang orang lain harapkan. | H2 + S2 | value.H.fairness-commitment, value.S.aspiration-resourcefulness |
| C | Speak up if someone is being blamed unfairly. | Bersuara jika seseorang dipersalahkan secara tak adil. | G2 + H2 | value.G.courage-conviction, value.H.fairness-commitment |
| D | Use the lessons from the failure to find a better route. | Gunakan pengajaran daripada kegagalan untuk cari cara yang lebih baik. | R2 + S2 | value.R.understanding-discovery, value.S.aspiration-resourcefulness |

### V5-PF-02
*Context: personal · house*

**EN:** An unexpected setback ruins your plans for the day. What helps you recover?

**BM:** Masalah yang tak dijangka merosakkan rancangan anda hari ini. Apa yang bantu anda bangkit semula?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Facing the difficult part instead of avoiding it. | Hadapi bahagian yang susah, bukan mengelaknya. | G4 | value.G.courage-under-uncertainty |
| B | Working out what actually happened. | Cari tahu apa yang sebenarnya berlaku. | R4 | value.R.understanding-discovery |
| C | Making sure I still keep my commitments. | Pastikan saya masih tepati janji saya. | H4 | value.H.commitment |
| D | Finding a new way to make useful progress. | Cari cara baru untuk terus membuat kemajuan. | S4 | value.S.goal-focus |

### V5-PF-03
*Context: friends · house*

**EN:** You let a friend down by mistake. What bothers you most?

**BM:** Anda tak sengaja mengecewakan kawan. Apa yang paling mengganggu fikiran anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I didn't have the courage to tell them earlier. | Saya tak cukup berani untuk beritahu dia lebih awal. | G4 | value.G.courage-conviction |
| B | I misunderstood what was needed. | Saya silap faham apa yang diperlukan. | R4 | value.R.understanding-discovery |
| C | I didn't keep my word to them. | Saya tak tepati janji saya kepadanya. | H4 | value.H.commitment |
| D | My mistake made their plans harder to achieve. | Kesilapan saya menyukarkan dia mencapai rancangannya. | S4 | value.S.goal-focus |

### V5-PF-04
*Context: family · house*

**EN:** A family event doesn't go as planned. What is your first concern?

**BM:** Majlis keluarga tak berjalan seperti dirancang. Apa yang anda risaukan dulu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Whether we need to face an issue we've avoided. | Sama ada kami perlu hadapi isu yang selama ini dielakkan. | G4 | value.G.courage-under-uncertainty |
| B | What caused the problem. | Apa punca masalah itu. | R4 | value.R.understanding |
| C | Whether anyone who helped feels overlooked. | Sama ada orang yang membantu rasa tak dihargai. | H4 | value.H.fairness |
| D | What we can still do with the time available. | Apa yang masih boleh kami buat dengan masa yang ada. | S4 | value.S.aspiration-resourcefulness |

### V5-PF-05
*Context: learning · house*

**EN:** You make the same mistake several times while learning. What keeps you from giving up?

**BM:** Anda buat kesilapan yang sama beberapa kali semasa belajar. Apa yang buat anda tak mengalah?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I want to get past the fear of making another mistake. | Saya nak atasi rasa takut untuk buat kesilapan lagi. | G4 | value.G.courage-under-uncertainty |
| B | I want to understand why it keeps happening. | Saya nak faham kenapa kesilapan itu berulang. | R4 | value.R.understanding |
| C | I promised to keep practising with someone. | Saya dah janji nak terus berlatih dengan seseorang. | H4 | value.H.commitment |
| D | I can still reach my target by changing my method. | Saya masih boleh capai sasaran dengan ubah cara saya. | S4 | value.S.resourcefulness |

### V5-PF-06
*Context: community · house*

**EN:** A shared activity attracts fewer people than expected. What would you do next?

**BM:** Aktiviti bersama kurang mendapat sambutan daripada jangkaan. Apa yang anda nak buat selepas itu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Raise the difficult issue people have avoided discussing. | Bangkitkan isu susah yang orang elak bincangkan. | G4 | value.G.speaking-up |
| B | Find out why people didn't join. | Cari tahu kenapa orang tak sertai aktiviti itu. | R4 | value.R.understanding |
| C | Give those who did turn up the attention they deserve. | Beri perhatian yang sewajarnya kepada mereka yang datang. | H4 | value.H.fairness-commitment |
| D | Change the approach to improve the next event. | Ubah cara untuk tingkatkan hasil aktiviti seterusnya. | S4 | value.S.future-orientation |

### V5-PF-07
*Context: group · house*

**EN:** Time is running out on a shared task. What would you refuse to sacrifice?

**BM:** Masa untuk siapkan tugas bersama makin suntuk. Apa yang anda tak sanggup korbankan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | The principle we agreed was important. | Prinsip yang kami setuju penting. | G4 | value.G.conviction |
| B | Checking the facts that matter most. | Menyemak fakta yang paling penting. | R4 | value.R.critical-thinking |
| C | The promise we made to the people waiting. | Janji kami kepada orang yang menunggu. | H4 | value.H.commitment |
| D | The part of the result that matters for our next goal. | Bahagian hasil yang penting untuk matlamat kami seterusnya. | S4 | value.S.future-orientation |

### V5-PF-08
*Context: personal · house*

**EN:** You worked hard towards a goal but missed your target. What would you think about first?

**BM:** Anda dah berusaha keras tapi tak capai sasaran. Apa yang anda fikirkan dulu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Whether I held back because I was afraid. | Sama ada saya tak beri sepenuh usaha sebab takut. | G4 | value.G.courage-under-uncertainty |
| B | What I learned about my approach. | Apa yang saya pelajari tentang cara saya berusaha. | R4 | value.R.curiosity |
| C | Whether I let down someone who supported me. | Sama ada saya mengecewakan orang yang menyokong saya. | H4 | value.H.support |
| D | What I could change to reach the next target. | Apa yang boleh saya ubah untuk capai sasaran seterusnya. | S4 | value.S.future-orientation |

### V5-PF-09
*Context: friends · house*

**EN:** A friend is upset after a disagreement with you. What do you wish you'd done differently?

**BM:** Kawan anda terasa hati selepas berselisih pendapat dengan anda. Apa yang anda harap anda buat secara berbeza?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Spoken honestly about what I believed sooner. | Cakap dengan jujur tentang apa yang saya percaya lebih awal. | G4 | value.G.speaking-up |
| B | Tried to understand their point before replying. | Cuba faham pandangan dia sebelum menjawab. | R4 | value.R.understanding |
| C | Taken more care of the trust between us. | Lebih menjaga kepercayaan antara kami. | H4 | value.H.support |
| D | Found a solution before the problem got bigger. | Cari penyelesaian sebelum masalah jadi lebih besar. | S4 | value.S.aspiration-resourcefulness |

### V5-PF-10
*Context: family · house*

**EN:** Your family needs to make a quick decision under pressure. What do you prioritise?

**BM:** Keluarga anda perlu buat keputusan cepat dalam keadaan tertekan. Apa yang anda utamakan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Not letting fear decide everything. | Tak membiarkan rasa takut menentukan segalanya. | G4 | value.G.courage-under-uncertainty |
| B | Knowing which facts are actually certain. | Mengetahui fakta mana yang benar-benar pasti. | R4 | value.R.critical-thinking |
| C | Making sure nobody is unfairly burdened. | Pastikan tiada siapa dibebankan secara tak adil. | H4 | value.H.fairness |
| D | Choosing what avoids the biggest future setback. | Pilih cara yang mengelakkan masalah besar pada masa depan. | S4 | value.S.future-orientation |

### V5-PF-11
*Context: learning · house*

**EN:** You receive feedback that your work needs improvement. Which part do you take most seriously?

**BM:** Anda diberitahu kerja anda perlu diperbaiki. Bahagian mana paling anda ambil serius?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | The challenge I haven't been willing to face. | Cabaran yang selama ini saya tak sanggup hadapi. | G4 | value.G.courage-under-uncertainty |
| B | The mistake in my understanding. | Kesilapan dalam pemahaman saya. | R4 | value.R.understanding |
| C | The part others were relying on me to do properly. | Bahagian yang orang harapkan saya buat dengan baik. | H4 | value.H.fairness-commitment |
| D | The improvement that would make the result more useful. | Penambahbaikan yang akan menjadikan hasil lebih berguna. | S4 | value.S.goal-focus |

### V5-PF-12
*Context: community · house*

**EN:** A plan to improve a shared space failed. What would encourage you to try again?

**BM:** Rancangan untuk perbaiki ruang bersama gagal. Apa yang buat anda nak cuba lagi?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | There is an old assumption that still needs challenging. | Masih ada andaian lama yang perlu dipersoalkan. | G2 + R2 | value.G.courage-conviction, value.R.understanding-discovery |
| B | People still depend on us to deliver the improvement we promised. | Orang masih harapkan kami buat penambahbaikan yang kami janjikan. | H2 + S2 | value.H.fairness-commitment, value.S.aspiration-resourcefulness |
| C | People treated unfairly still need someone to speak up. | Orang yang dilayan tak adil masih perlukan seseorang untuk bersuara. | G2 + H2 | value.G.courage-conviction, value.H.fairness-commitment |
| D | We now know enough to design a more effective solution. | Sekarang kami tahu lebih banyak untuk merancang penyelesaian yang lebih berkesan. | R2 + S2 | value.R.understanding-discovery, value.S.aspiration-resourcefulness |

### V5-PF-13
*Context: group · house*

**EN:** You made a mistake and your group notices. What do you want to do first?

**BM:** Anda buat kesilapan dan kumpulan anda menyedarinya. Apa yang anda nak buat dulu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Own up to the mistake even if it's embarrassing. | Mengaku kesilapan itu walaupun memalukan. | G4 | value.G.courage-conviction |
| B | Understand exactly where I went wrong. | Faham dengan tepat di mana saya silap. | R4 | value.R.critical-thinking |
| C | Check who was affected by my mistake. | Semak siapa yang terjejas akibat kesilapan saya. | H4 | value.H.fairness-commitment |
| D | Work out how to recover the lost progress. | Cari cara untuk pulihkan kemajuan yang terjejas. | S4 | value.S.goal-focus |

### V5-PF-14
*Context: personal · house*

**EN:** You're nervous before an important decision. What do you remind yourself?

**BM:** Anda rasa gementar sebelum buat keputusan penting. Apa yang anda ingatkan kepada diri sendiri?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I can do what I think is right even when I'm afraid. | Saya boleh buat apa yang saya rasa betul walaupun takut. | G4 | value.G.courage-under-uncertainty |
| B | I can question my assumptions before I choose. | Saya boleh semak andaian sendiri sebelum memilih. | R4 | value.R.critical-thinking |
| C | I should remember the commitments I've made. | Saya patut ingat tanggungjawab yang dah saya terima. | H4 | value.H.commitment |
| D | I should focus on what this choice means for my future. | Saya patut fokus pada kesan pilihan ini terhadap masa depan saya. | S4 | value.S.future-orientation |

### V5-PF-15
*Context: friends · house*

**EN:** A friend cancels a plan you were looking forward to. What helps you accept it?

**BM:** Kawan batalkan rancangan yang anda nanti-nantikan. Apa yang bantu anda terima keadaan itu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Being honest about how disappointed I am. | Bercakap jujur tentang betapa kecewanya saya. | G4 | value.G.conviction |
| B | Understanding why the plan had to change. | Memahami kenapa rancangan itu perlu diubah. | R4 | value.R.understanding |
| C | Remembering what my friend is dealing with. | Ingat apa yang sedang dihadapi oleh kawan saya. | H4 | value.H.fairness-commitment |
| D | Making another plan that still gives me something worthwhile. | Buat rancangan lain yang masih memberi sesuatu yang berbaloi. | S4 | value.S.aspiration-resourcefulness |

### V5-PF-16
*Context: family · house*

**EN:** A family plan has already used a lot of effort but is not working. What would make you stop?

**BM:** Rancangan keluarga dah ambil banyak usaha tapi tak menjadi. Apa yang buat anda berhenti?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Continuing would go against something I believe in. | Meneruskannya akan bertentangan dengan apa yang saya percaya. | G4 | value.G.conviction |
| B | The facts show that our understanding was wrong. | Fakta menunjukkan pemahaman kami salah. | R4 | value.R.critical-thinking |
| C | Continuing would unfairly burden someone. | Meneruskannya akan membebankan seseorang secara tak adil. | H4 | value.H.fairness |
| D | The effort no longer helps us achieve what we need. | Usaha itu dah tak membantu kami capai apa yang diperlukan. | S4 | value.S.goal-focus |

## Reflection Growth

### V5-RG-01
*Context: personal · house*

**EN:** Looking back on the past year, what would make you feel you've grown?

**BM:** Bila imbas kembali tahun lalu, apa yang buat anda rasa dah berkembang?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I faced things I used to avoid. | Saya hadapi perkara yang dulu saya elakkan. | G4 | value.G.courage-under-uncertainty |
| B | I changed my mind when I learned something new. | Saya ubah pandangan bila belajar sesuatu yang baru. | R4 | value.R.curiosity |
| C | I became more reliable to the people around me. | Saya jadi lebih boleh diharap oleh orang di sekeliling saya. | H4 | value.H.commitment |
| D | I made real progress towards my own goals. | Saya capai kemajuan yang nyata dalam matlamat sendiri. | S4 | value.S.goal-focus |

### V5-RG-02
*Context: friends · house*

**EN:** What would you most want to improve about how you handle friendships?

**BM:** Apa yang paling anda nak perbaiki dalam cara anda menjaga persahabatan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Speak honestly even when a conversation is difficult. | Bercakap jujur walaupun perbualan itu susah. | G4 | value.G.speaking-up |
| B | Understand my friends before making assumptions. | Faham keadaan kawan sebelum buat andaian. | R4 | value.R.critical-thinking |
| C | Be more consistent when my friends rely on me. | Lebih konsisten bila kawan mengharapkan saya. | H4 | value.H.fairness-commitment |
| D | Help my friends find ways to reach their goals. | Bantu kawan cari cara capai matlamat mereka. | S4 | value.S.goal-focus |

### V5-RG-03
*Context: group · house*

**EN:** Think of a group task you've done. What would you most want to improve next time?

**BM:** Fikir tentang tugas berkumpulan yang pernah anda buat. Apa yang paling anda nak perbaiki lain kali?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Question ideas instead of accepting them because others do. | Persoalkan idea dan bukan terima hanya sebab orang lain menerimanya. | G2 + R2 | value.G.courage-conviction, value.R.understanding-discovery |
| B | Deliver the results other people are relying on. | Capai hasil yang orang lain harapkan. | H2 + S2 | value.H.fairness-commitment, value.S.aspiration-resourcefulness |
| C | Speak up when work is shared unfairly. | Bersuara bila kerja dibahagikan secara tak adil. | G2 + H2 | value.G.courage-conviction, value.H.fairness-commitment |
| D | Use what we learned to make our next attempt more effective. | Gunakan apa yang kami pelajari untuk jadikan percubaan seterusnya lebih berkesan. | R2 + S2 | value.R.understanding-discovery, value.S.aspiration-resourcefulness |

### V5-RG-04
*Context: family · house*

**EN:** What would you want your family to notice about you a year from now?

**BM:** Apa yang anda nak keluarga anda perasan tentang diri anda setahun dari sekarang?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I can make my own choices without fear. | Saya boleh buat pilihan sendiri tanpa takut. | G4 | value.G.courage-under-uncertainty |
| B | I am more willing to listen to different views. | Saya lebih sanggup mendengar pandangan yang berbeza. | R4 | value.R.critical-thinking |
| C | I keep the commitments I make to them. | Saya tepati janji yang saya buat kepada mereka. | H4 | value.H.commitment |
| D | I am building a more secure future. | Saya sedang bina masa depan yang lebih terjamin. | S4 | value.S.future-orientation |

### V5-RG-05
*Context: learning · house*

**EN:** You look back at a skill you've learned. What improvement feels most meaningful?

**BM:** Anda ingat semula kemahiran yang dah dipelajari. Perubahan mana paling bermakna?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I can attempt the difficult parts without avoiding them. | Saya boleh cuba bahagian yang susah tanpa mengelaknya. | G4 | value.G.courage-under-uncertainty |
| B | I understand the reasons behind what I do. | Saya faham sebab di sebalik apa yang saya buat. | R4 | value.R.critical-thinking |
| C | I can support others who are learning it too. | Saya boleh bantu orang lain yang turut mempelajarinya. | H4 | value.H.support |
| D | I can use the skill to open new opportunities. | Saya boleh gunakan kemahiran itu untuk buka peluang baru. | S4 | value.S.opportunity |

### V5-RG-06
*Context: community · house*

**EN:** If you could change one thing about how you contribute to a group, what would it be?

**BM:** Kalau anda boleh ubah satu perkara tentang cara anda menyumbang kepada kumpulan, apa yang anda pilih?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Be more willing to challenge things that aren't right. | Lebih berani mempersoalkan perkara yang tak betul. | G4 | value.G.courage-under-uncertainty |
| B | Bring more original ideas to the group. | Bawa lebih banyak idea baru kepada kumpulan. | R4 | value.R.originality |
| C | Notice people whose efforts are often missed. | Perasan orang yang usahanya selalu terlepas pandang. | H4 | value.H.fairness-commitment |
| D | Make better use of the group's opportunities. | Manfaatkan peluang kumpulan dengan lebih baik. | S4 | value.S.opportunity |

### V5-RG-07
*Context: personal · house*

**EN:** When you make a choice you regret, what lesson matters most?

**BM:** Bila anda buat pilihan yang anda kesali, pengajaran apa yang paling penting?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Don't let fear silence what I believe. | Jangan biarkan rasa takut membuat saya diam tentang apa yang saya percaya. | G4 | value.G.speaking-up |
| B | Check what I think I know. | Semak perkara yang saya rasa saya dah tahu. | R4 | value.R.critical-thinking |
| C | Take better care of the promises I make. | Lebih menjaga janji yang saya buat. | H4 | value.H.commitment |
| D | Think further ahead about the consequences. | Fikir lebih jauh tentang kesan keputusan saya. | S4 | value.S.future-orientation |

### V5-RG-08
*Context: friends · house*

**EN:** A close friend gives you honest advice. Which advice would you most want to act on?

**BM:** Kawan rapat beri anda nasihat yang jujur. Nasihat mana yang paling anda nak ikut?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Stop waiting until you feel completely brave. | Jangan tunggu sampai awak langsung tak rasa takut. | G4 | value.G.courage-conviction |
| B | Be willing to rethink what you believe you know. | Sanggup fikir semula perkara yang awak rasa dah tahu. | R4 | value.R.understanding-discovery |
| C | Be more consistent with the people who count on you. | Lebih konsisten dengan orang yang mengharapkan awak. | H4 | value.H.commitment |
| D | Be clearer about what you want to achieve. | Lebih jelas tentang apa yang awak nak capai. | S4 | value.S.goal-focus |

### V5-RG-09
*Context: group · house*

**EN:** You are proud of a decision you made with others. What would you want to repeat next time?

**BM:** Anda bangga dengan keputusan yang dibuat bersama orang lain. Apa yang anda nak ulang lain kali?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Speak up even when my view isn't popular. | Bersuara walaupun pandangan saya tak disukai ramai. | G4 | value.G.speaking-up |
| B | Keep looking until I understand the issue. | Terus mencari sehingga saya faham isu itu. | R4 | value.R.understanding |
| C | Take everyone's contribution seriously. | Hargai sumbangan setiap orang. | H4 | value.H.fairness |
| D | Choose a direction that makes the best use of our efforts. | Pilih hala tuju yang memanfaatkan usaha kami sebaik mungkin. | S4 | value.S.aspiration-resourcefulness |

### V5-RG-10
*Context: family · house*

**EN:** Think of a difficult family conversation. What would you most want to learn from it?

**BM:** Fikir tentang perbualan keluarga yang susah. Apa yang paling anda nak belajar daripadanya?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | How to say what I believe without backing down from fear. | Cara cakap apa yang saya percaya tanpa mengundur sebab takut. | G4 | value.G.speaking-up |
| B | How to understand what others actually mean. | Cara faham apa yang sebenarnya orang lain maksudkan. | R4 | value.R.understanding |
| C | How to protect trust when we disagree. | Cara menjaga kepercayaan bila kami tak sependapat. | H4 | value.H.support |
| D | How to find a solution that works for our future. | Cara cari penyelesaian yang sesuai untuk masa depan kami. | S4 | value.S.future-orientation |

### V5-RG-11
*Context: learning · house*

**EN:** You can spend a month working on yourself. Which goal would you choose?

**BM:** Anda ada sebulan untuk perbaiki diri sendiri. Matlamat mana yang anda pilih?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Try things I've been afraid to do. | Cuba perkara yang selama ini saya takut nak buat. | G4 | value.G.courage-under-uncertainty |
| B | Explore ideas outside what I already know. | Terokai idea di luar perkara yang saya dah tahu. | R4 | value.R.curiosity |
| C | Build habits that make me more dependable. | Bina tabiat yang menjadikan saya lebih boleh diharap. | H4 | value.H.commitment |
| D | Develop a plan for the next stage of my life. | Bina rancangan untuk peringkat hidup saya yang seterusnya. | S4 | value.S.future-orientation |

### V5-RG-12
*Context: community · house*

**EN:** You are joining another community activity. What do you want to do better this time?

**BM:** Anda akan sertai satu lagi aktiviti komuniti. Apa yang anda nak buat lebih baik kali ini?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Be willing to challenge old ideas that don't make sense. | Sanggup persoalkan idea lama yang tak masuk akal. | G2 + R2 | value.G.courage-conviction, value.R.understanding-discovery |
| B | Follow through on the results we promised the community. | Capai hasil yang dah kami janjikan kepada komuniti. | H2 + S2 | value.H.fairness-commitment, value.S.aspiration-resourcefulness |
| C | Stand up for people whose needs are being overlooked. | Pertahankan orang yang keperluannya terlepas pandang. | G2 + H2 | value.G.courage-conviction, value.H.fairness-commitment |
| D | Apply what I learned to make better use of our resources. | Gunakan apa yang saya pelajari untuk manfaatkan sumber dengan lebih baik. | R2 + S2 | value.R.understanding-discovery, value.S.aspiration-resourcefulness |

### V5-RG-13
*Context: personal · house*

**EN:** You imagine yourself five years from now. What would disappoint you most if it hadn't changed?

**BM:** Anda bayangkan diri anda lima tahun lagi. Apa yang paling mengecewakan jika masih tak berubah?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Still avoiding things because of fear. | Masih mengelak perkara kerana takut. | G4 | value.G.courage-under-uncertainty |
| B | Still accepting ideas without questioning them. | Masih menerima idea tanpa mempersoalkannya. | R4 | value.R.critical-thinking |
| C | Still failing to keep important promises. | Masih gagal menepati janji penting. | H4 | value.H.commitment |
| D | Still having no progress towards a goal I care about. | Masih tak ada kemajuan ke arah matlamat yang penting bagi saya. | S4 | value.S.goal-focus |

### V5-RG-14
*Context: friends · house*

**EN:** What would you most like a good friend to learn from knowing you?

**BM:** Apa yang paling anda harap kawan baik pelajari daripada mengenali anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | It's possible to do the right thing even when it's hard. | Kita boleh buat perkara yang betul walaupun susah. | G4 | value.G.courage-conviction |
| B | There is always another way to look at things. | Sentiasa ada cara lain untuk melihat sesuatu. | R4 | value.R.understanding-discovery |
| C | People deserve someone they can count on. | Setiap orang perlukan seseorang yang boleh diharap. | H4 | value.H.commitment |
| D | You can build opportunities instead of waiting for them. | Kita boleh cipta peluang, bukan hanya menunggunya. | S4 | value.S.opportunity |

### V5-RG-15
*Context: group · house*

**EN:** Your group is reviewing a project. What question would you most want them to ask?

**BM:** Kumpulan anda sedang menilai semula satu projek. Soalan apa yang paling anda nak mereka tanya?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | What did we avoid because it was uncomfortable? | Apa yang kami elakkan sebab tak selesa? | G4 | value.G.courage-under-uncertainty |
| B | What did we learn that we didn't know before? | Apa yang kami pelajari yang sebelum ini kami tak tahu? | R4 | value.R.curiosity |
| C | Did everyone receive fair credit for their work? | Adakah semua orang dihargai secara adil atas kerja mereka? | H4 | value.H.fairness |
| D | What can we do next to build on this result? | Apa yang boleh kami buat seterusnya untuk tingkatkan hasil ini? | S4 | value.S.future-orientation |

### V5-RG-16
*Context: family · house*

**EN:** When you think about becoming a better person, which change matters most at home?

**BM:** Bila fikir tentang menjadi insan yang lebih baik, perubahan mana paling penting di rumah?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Be willing to speak about difficult matters. | Sanggup bercakap tentang perkara yang susah dibincangkan. | G4 | value.G.speaking-up |
| B | Be less quick to assume I understand everyone. | Tak terlalu cepat menganggap saya faham semua orang. | R4 | value.R.understanding |
| C | Be someone my family can consistently rely on. | Jadi orang yang sentiasa boleh diharap oleh keluarga. | H4 | value.H.fairness-commitment |
| D | Make choices that help us prepare for the future. | Buat pilihan yang membantu kami bersedia untuk masa depan. | S4 | value.S.future-orientation |

## Role And Influence

### V5-RI-01
*Context: group · expression*

**EN:** Your group has a task but no roles have been assigned. What would you prefer to do?

**BM:** Kumpulan anda ada satu tugas, tapi peranan belum dibahagikan. Anda lebih suka buat apa?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Organise the team and divide the work. | Susun kerja dan bahagikan tugas. | 0 | expression.coordinates |
| B | Take one part and complete it myself. | Ambil satu bahagian dan siapkannya sendiri. | 0 | expression.independent |
| C | Keep everyone updated and help where needed. | Maklumkan perkembangan kepada semua dan bantu bila perlu. | 0 | expression.supports |
| D | Discuss the roles and decide together. | Bincang peranan dan buat keputusan bersama. | 0 | expression.shared |

### V5-RI-02
*Context: friends · expression*

**EN:** Your friends are planning a trip. Which role would you enjoy most?

**BM:** Kawan-kawan anda sedang rancang satu perjalanan. Peranan mana paling anda suka?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Take charge of organising the trip. | Ambil peranan untuk uruskan perjalanan. | 0 | expression.coordinates |
| B | Handle my own arrangements. | Urus persediaan saya sendiri. | 0 | expression.independent |
| C | Help others sort out their arrangements. | Bantu orang lain urus persediaan mereka. | 0 | expression.supports |
| D | Plan the trip together with everyone. | Rancang perjalanan bersama-sama. | 0 | expression.shared |

### V5-RI-03
*Context: family · expression*

**EN:** Your family is preparing for a gathering. Where do you naturally fit in?

**BM:** Keluarga anda sedang bersedia untuk satu majlis. Anda biasanya ambil peranan yang mana?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Decide who will handle each task. | Tentukan siapa yang akan urus setiap tugas. | 0 | expression.coordinates |
| B | Choose a task I can handle on my own. | Pilih tugas yang saya boleh urus sendiri. | 0 | expression.independent |
| C | Check who needs an extra hand. | Tengok siapa yang perlukan bantuan tambahan. | 0 | expression.supports |
| D | Agree on the jobs together as a family. | Bincang dan setuju tentang tugas bersama keluarga. | 0 | expression.shared |

### V5-RI-04
*Context: community · expression*

**EN:** You're joining a small volunteer activity. What role would suit you best?

**BM:** Anda sertai aktiviti sukarelawan kecil. Peranan mana paling sesuai dengan anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Guide the team through the activity. | Bimbing kumpulan sepanjang aktiviti. | 0 | expression.coordinates |
| B | Complete a specific job by myself. | Siapkan satu tugas tertentu sendiri. | 0 | expression.independent |
| C | Move between people to help where needed. | Bantu mana-mana orang yang perlukan bantuan. | 0 | expression.supports |
| D | Work out the arrangements with the other volunteers. | Bincang cara mengurus aktiviti bersama sukarelawan lain. | 0 | expression.shared |

### V5-RI-05
*Context: learning · expression*

**EN:** Several people are learning the same skill together. How would you prefer to contribute?

**BM:** Beberapa orang sedang belajar kemahiran yang sama bersama-sama. Macam mana anda lebih suka menyumbang?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Organise the practice for everyone. | Aturkan sesi latihan untuk semua. | 0 | expression.coordinates |
| B | Practise my own part at my own pace. | Berlatih bahagian saya sendiri ikut kemampuan saya. | 0 | expression.independent |
| C | Help others when they get stuck. | Bantu orang lain bila mereka buntu. | 0 | expression.supports |
| D | Exchange ideas and practise together. | Bertukar idea dan berlatih bersama. | 0 | expression.shared |

## Communication

### V5-CM-01
*Context: friends · expression*

**EN:** A close friend asks for your opinion on a difficult matter. What feels natural?

**BM:** Kawan rapat minta pendapat anda tentang perkara yang susah. Apa yang biasanya anda buat?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Say what I think straight away. | Terus cakap apa yang saya fikir. | 0 | expression.direct |
| B | Take time to think before I answer. | Ambil masa fikir sebelum jawab. | 0 | expression.reflective |
| C | Let them finish explaining before sharing my view. | Biar dia habis terangkan sebelum saya beri pandangan. | 0 | expression.listens |
| D | Talk through the different possibilities together. | Bincang pelbagai kemungkinan bersama-sama. | 0 | expression.discussion |

### V5-CM-02
*Context: group · expression*

**EN:** An idea comes to you during a group discussion. What do you usually do?

**BM:** Anda dapat satu idea semasa perbincangan kumpulan. Apa yang biasanya anda buat?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Share it as soon as I think of it. | Terus kongsi bila idea itu terlintas. | 0 | expression.direct |
| B | Think it through before sharing. | Fikir betul-betul sebelum kongsi. | 0 | expression.reflective |
| C | Hear the others out before I add it. | Dengar pandangan orang lain dulu sebelum tambah idea saya. | 0 | expression.listens |
| D | Bring it up as something we can explore together. | Bangkitkan idea itu untuk diterokai bersama. | 0 | expression.discussion |

### V5-CM-03
*Context: family · expression*

**EN:** Someone in your family asks you about a personal decision. How do you respond?

**BM:** Ahli keluarga tanya tentang keputusan peribadi anda. Macam mana anda jawab?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Explain my position clearly right away. | Terus jelaskan pendirian saya. | 0 | expression.direct |
| B | Ask for time to think about how to explain it. | Minta masa untuk fikir cara nak jelaskan. | 0 | expression.reflective |
| C | Ask what they want to understand before I answer. | Tanya apa yang mereka nak faham sebelum saya jawab. | 0 | expression.listens |
| D | Use the conversation to work through the decision. | Bincang bersama untuk memahami keputusan itu. | 0 | expression.discussion |

### V5-CM-04
*Context: learning · expression*

**EN:** You are unsure about a new idea someone explains. How do you respond?

**BM:** Anda tak pasti tentang idea baru yang diterangkan seseorang. Macam mana anda respon?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Say which part I disagree with or don't get. | Terus nyatakan bahagian yang saya tak setuju atau tak faham. | 0 | expression.direct |
| B | Think about it alone before asking anything. | Fikir sendiri dulu sebelum tanya apa-apa. | 0 | expression.reflective |
| C | Let the person explain fully before I respond. | Biar orang itu habis terangkan sebelum saya jawab. | 0 | expression.listens |
| D | Ask questions and work it out together. | Tanya soalan dan cuba faham bersama-sama. | 0 | expression.discussion |

### V5-CM-05
*Context: community · expression*

**EN:** At a meeting you have a concern about a suggestion. How would you raise it?

**BM:** Dalam mesyuarat, anda ada kebimbangan tentang satu cadangan. Macam mana anda akan bangkitkannya?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | State my concern openly during the meeting. | Nyatakan kebimbangan saya secara terbuka semasa mesyuarat. | 0 | expression.direct |
| B | Write down my thoughts and share them later. | Catat pemikiran saya dan kongsi kemudian. | 0 | expression.reflective |
| C | Hear the reasons behind the suggestion first. | Dengar sebab di sebalik cadangan itu dahulu. | 0 | expression.listens |
| D | Invite others to explore the concern with me. | Ajak orang lain bincangkan kebimbangan itu bersama saya. | 0 | expression.discussion |

## Problem Approach

### V5-PA-01
*Context: personal · expression*

**EN:** You buy something that needs assembling. How do you start?

**BM:** Anda beli barang yang perlu dipasang. Macam mana anda mula?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Look at the different ways it could fit together. | Tengok pelbagai cara bahagian itu boleh dicantumkan. | 0 | expression.options |
| B | Lay everything out and plan the order. | Susun semua barang dan rancang urutan pemasangan. | 0 | expression.prepares |
| C | Start fitting the pieces and adjust as I go. | Mula pasang bahagian dan ubah cara jika perlu. | 0 | expression.tries |
| D | Check the instructions to understand how it fits. | Semak arahan untuk faham cara ia dipasang. | 0 | expression.evidence |

### V5-PA-02
*Context: group · expression*

**EN:** Your group needs to create something new. How would you start?

**BM:** Kumpulan anda perlu hasilkan sesuatu yang baru. Macam mana anda nak mula?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Suggest a few different ideas to explore. | Cadangkan beberapa idea berbeza untuk diterokai. | 0 | expression.options |
| B | Plan the steps before starting the work. | Rancang langkah sebelum mula kerja. | 0 | expression.prepares |
| C | Make a simple first version and improve it. | Buat versi awal yang ringkas dan perbaikinya. | 0 | expression.tries |
| D | Find out what has worked in similar projects. | Cari tahu apa yang pernah berjaya dalam projek serupa. | 0 | expression.evidence |

### V5-PA-03
*Context: learning · expression*

**EN:** You're learning to use an unfamiliar app. What would you do first?

**BM:** Anda sedang belajar guna aplikasi yang belum biasa. Apa yang anda buat dulu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Explore what the different features might let me do. | Terokai kegunaan pelbagai fungsi yang ada. | 0 | expression.options |
| B | Decide what I need to learn and in what order. | Tentukan apa yang perlu dipelajari dan urutannya. | 0 | expression.prepares |
| C | Try the features and learn by using them. | Cuba fungsi yang ada dan belajar sambil guna. | 0 | expression.tries |
| D | Read the guide to understand how it works. | Baca panduan untuk faham cara ia berfungsi. | 0 | expression.evidence |

### V5-PA-04
*Context: family · expression*

**EN:** Your family is rearranging a room. How do you approach it?

**BM:** Keluarga anda nak susun semula sebuah bilik. Macam mana anda uruskannya?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Imagine a few possible layouts. | Bayangkan beberapa susunan yang boleh dibuat. | 0 | expression.options |
| B | Measure the room and plan the order of work. | Ukur bilik dan rancang urutan kerja. | 0 | expression.prepares |
| C | Move things around and see what fits. | Alihkan barang dan tengok susunan mana yang sesuai. | 0 | expression.tries |
| D | Check what has caused problems with the current layout. | Semak apa yang menyebabkan masalah dengan susunan sekarang. | 0 | expression.evidence |

### V5-PA-05
*Context: friends · expression*

**EN:** A friend asks you to help choose an activity for the weekend. How do you go about it?

**BM:** Kawan minta anda bantu pilih aktiviti hujung minggu. Macam mana anda lakukannya?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Come up with a few different activities. | Fikirkan beberapa aktiviti yang berbeza. | 0 | expression.options |
| B | Work out the time and arrangements in advance. | Rancang masa dan persediaan lebih awal. | 0 | expression.prepares |
| C | Try something nearby and decide from there. | Cuba sesuatu yang berdekatan dan buat keputusan selepas itu. | 0 | expression.tries |
| D | Check the details and reviews first. | Semak maklumat dan ulasan dulu. | 0 | expression.evidence |

## Response To Obstacles

### V5-OB-01
*Context: personal · expression*

**EN:** You have tried the same method twice and it hasn't worked. What next?

**BM:** Anda dah cuba cara yang sama dua kali tapi tak berjaya. Apa yang anda buat seterusnya?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Give the same method another careful try. | Cuba cara yang sama sekali lagi dengan lebih teliti. | 0 | expression.persists |
| B | Try a different method for the same goal. | Cuba cara lain untuk capai matlamat yang sama. | 0 | expression.adapts |
| C | Ask someone for advice or practical help. | Minta nasihat atau bantuan daripada seseorang. | 0 | expression.seeksHelp |
| D | Consider whether the goal is still worth pursuing. | Pertimbangkan sama ada matlamat itu masih berbaloi diteruskan. | 0 | expression.reassesses |

### V5-OB-02
*Context: group · expression*

**EN:** Your team is behind schedule. What would you prefer to do?

**BM:** Kumpulan anda ketinggalan daripada jadual. Apa yang anda lebih suka buat?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Continue the agreed method and put in more effort. | Teruskan cara yang dipersetujui dan tambah usaha. | 0 | expression.persists |
| B | Change the way we work to catch up. | Ubah cara kerja untuk mengejar semula jadual. | 0 | expression.adapts |
| C | Ask for advice or extra support. | Minta nasihat atau sokongan tambahan. | 0 | expression.seeksHelp |
| D | Review whether the original target is still realistic. | Semak sama ada sasaran asal masih realistik. | 0 | expression.reassesses |

### V5-OB-03
*Context: learning · expression*

**EN:** You are not improving at a skill despite practising. How would you respond?

**BM:** Kemahiran anda tak meningkat walaupun dah berlatih. Macam mana anda respon?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Keep practising the same routine for longer. | Teruskan rutin latihan yang sama untuk tempoh lebih lama. | 0 | expression.persists |
| B | Try a different practice routine. | Cuba rutin latihan yang berbeza. | 0 | expression.adapts |
| C | Ask someone experienced to guide me. | Minta orang yang berpengalaman bimbing saya. | 0 | expression.seeksHelp |
| D | Review whether I've chosen the right skill to learn. | Fikir semula sama ada saya pilih kemahiran yang sesuai. | 0 | expression.reassesses |

### V5-OB-04
*Context: friends · expression*

**EN:** An activity you've planned with friends keeps being postponed. What do you suggest?

**BM:** Aktiviti yang anda rancang dengan kawan-kawan asyik ditangguhkan. Apa yang anda cadangkan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Keep the plan and look for another date. | Kekalkan rancangan dan cari tarikh lain. | 0 | expression.persists |
| B | Change the activity so it is easier to arrange. | Ubah aktiviti supaya lebih mudah diatur. | 0 | expression.adapts |
| C | Ask another friend to help with the arrangements. | Minta kawan lain bantu dengan persediaan. | 0 | expression.seeksHelp |
| D | Decide whether everyone still wants to do it. | Semak sama ada semua orang masih nak buat aktiviti itu. | 0 | expression.reassesses |

### V5-OB-05
*Context: family · expression*

**EN:** A routine your family agreed on is not working. What would you try next?

**BM:** Rutin yang keluarga anda setujui tak berkesan. Apa yang anda nak cuba seterusnya?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Give the current routine more time. | Beri rutin sekarang lebih banyak masa. | 0 | expression.persists |
| B | Make changes to the routine. | Buat perubahan pada rutin itu. | 0 | expression.adapts |
| C | Ask someone for suggestions. | Minta cadangan daripada seseorang. | 0 | expression.seeksHelp |
| D | Review whether the original purpose is still relevant. | Semak sama ada tujuan asal masih relevan. | 0 | expression.reassesses |

## Boundaries And Priorities

### V5-BP-01
*Context: friends · expression*

**EN:** A friend asks for a favour when you already have plans. How do you respond?

**BM:** Kawan minta tolong ketika anda dah ada rancangan. Macam mana anda jawab?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Keep my own plans and say I'm unavailable. | Kekalkan rancangan sendiri dan beritahu saya tak lapang. | 0 | expression.protects |
| B | Prioritise whichever commitment I made first. | Utamakan janji yang saya buat dahulu. | 0 | expression.honours |
| C | Suggest a different time to help. | Cadangkan masa lain untuk membantu. | 0 | expression.negotiates |
| D | Adjust both plans so I can do a little of each. | Ubah kedua-dua rancangan supaya saya boleh buat sebahagian daripada kedua-duanya. | 0 | expression.balances |

### V5-BP-02
*Context: family · expression*

**EN:** Your family asks you to take on another task during a busy week. What do you do?

**BM:** Keluarga minta anda buat satu lagi tugas pada minggu yang sibuk. Apa yang anda buat?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Say I need to keep some time for myself. | Beritahu saya perlukan sedikit masa untuk diri sendiri. | 0 | expression.protects |
| B | Stick to the duties I already agreed to do. | Kekalkan tugas yang saya dah setuju nak buat. | 0 | expression.honours |
| C | Agree on a smaller task I can manage. | Bincang dan setuju buat tugas yang lebih kecil. | 0 | expression.negotiates |
| D | Reschedule my tasks to make room for both. | Susun semula tugas saya untuk luangkan masa bagi kedua-duanya. | 0 | expression.balances |

### V5-BP-03
*Context: group · expression*

**EN:** Someone asks you to take on an extra part of a shared project. How do you decide?

**BM:** Seseorang minta anda ambil bahagian tambahan dalam projek bersama. Macam mana anda buat keputusan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Keep to the amount of work I can comfortably handle. | Kekalkan jumlah kerja yang saya mampu urus dengan selesa. | 0 | expression.protects |
| B | Make sure I can finish the part I already promised. | Pastikan saya boleh siapkan bahagian yang dah saya janjikan. | 0 | expression.honours |
| C | Agree on exactly how much extra work I'll do. | Bincang dan setuju berapa banyak kerja tambahan yang saya akan buat. | 0 | expression.negotiates |
| D | Adjust my current tasks to help with both parts. | Ubah tugas sekarang supaya saya boleh bantu kedua-dua bahagian. | 0 | expression.balances |

### V5-BP-04
*Context: personal · expression*

**EN:** A new activity interests you, but your week is full. How would you make room for it?

**BM:** Aktiviti baru menarik minat anda, tapi jadual minggu ini penuh. Macam mana anda nak luangkan masa?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Wait until I have enough free time for myself. | Tunggu sampai saya ada masa lapang yang cukup untuk diri sendiri. | 0 | expression.protects |
| B | Finish the things I've committed to before adding it. | Siapkan perkara yang dah saya janjikan sebelum tambah aktiviti itu. | 0 | expression.honours |
| C | Arrange a later start date with the organiser. | Bincang tarikh mula yang lebih lewat dengan penganjur. | 0 | expression.negotiates |
| D | Spend a little less time on other things to fit it in. | Kurangkan sedikit masa untuk perkara lain supaya sempat buat aktiviti itu. | 0 | expression.balances |

## Comparison: Gryffindor Vs Ravenclaw

### V5-GR-01
*Context: group · comparison*

**EN:** Your group is about to agree on something you doubt. Which response is closest to yours?

**BM:** Kumpulan anda hampir bersetuju dengan sesuatu yang anda ragui. Tindakan mana paling dekat dengan diri anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Speak up now, even if I can't explain every reason yet. | Bersuara sekarang walaupun belum boleh jelaskan semua sebab. | +2 (G/R) | comparison.G.speaking-up |
| B | State my concern, then ask for more information. | Nyatakan kebimbangan saya, kemudian minta maklumat lanjut. | +1 (G/R) | comparison.G.courage-conviction |
| C | Ask a few questions before sharing my concern. | Tanya beberapa soalan sebelum nyatakan kebimbangan saya. | -1 (G/R) | comparison.R.critical-thinking |
| D | Work out whether my concern is justified before speaking. | Pastikan kebimbangan saya berasas sebelum bersuara. | -2 (G/R) | comparison.R.understanding |

### V5-GR-02
*Context: personal · comparison*

**EN:** You can try something unfamiliar today, but you don't fully understand it yet. What feels right?

**BM:** Anda boleh cuba sesuatu yang belum biasa hari ini, tapi belum faham sepenuhnya. Apa yang terasa sesuai?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Try it despite my doubts and learn from the experience. | Cuba walaupun ragu-ragu dan belajar daripada pengalaman itu. | +2 (G/R) | comparison.G.courage-conviction |
| B | Try a small part once I know the basics. | Cuba bahagian kecil selepas faham asasnya. | +1 (G/R) | comparison.G.courage-conviction |
| C | Find out more, then try a small part. | Cari tahu lebih lanjut, kemudian cuba bahagian kecil. | -1 (G/R) | comparison.R.understanding-discovery |
| D | Understand the method properly before attempting it. | Faham cara itu betul-betul sebelum mencuba. | -2 (G/R) | comparison.R.understanding |

### V5-GR-03
*Context: friends · comparison*

**EN:** A friend challenges an opinion you care about. What matters more?

**BM:** Kawan persoalkan pendapat yang penting bagi anda. Apa yang lebih penting?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Being honest about my belief even if I can't convince them. | Jujur tentang kepercayaan saya walaupun tak dapat meyakinkannya. | +2 (G/R) | comparison.G.conviction |
| B | Explaining where I stand while hearing their reasons. | Terangkan pendirian saya sambil dengar sebabnya. | +1 (G/R) | comparison.G.courage-conviction |
| C | Understanding their reasons before defending my view. | Faham sebabnya sebelum pertahankan pandangan saya. | -1 (G/R) | comparison.R.critical-thinking |
| D | Checking whether my own belief still makes sense. | Semak sama ada kepercayaan saya sendiri masih masuk akal. | -2 (G/R) | comparison.R.critical-thinking |

### V5-GR-04
*Context: learning · comparison*

**EN:** A difficult problem has no clear answer yet. Which part keeps you interested?

**BM:** Masalah yang susah belum ada jawapan jelas. Bahagian mana yang buat anda terus berminat?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | The chance to face a challenge I've been avoiding. | Peluang hadapi cabaran yang selama ini saya elakkan. | +2 (G/R) | comparison.G.courage-under-uncertainty |
| B | Taking the first step even if I need to learn more. | Ambil langkah pertama walaupun masih perlu belajar. | +1 (G/R) | comparison.G.courage-conviction |
| C | Learning enough to try a better approach. | Belajar secukupnya untuk cuba cara yang lebih baik. | -1 (G/R) | comparison.R.curiosity |
| D | Discovering why the problem is difficult in the first place. | Mengetahui kenapa masalah itu sebenarnya susah. | -2 (G/R) | comparison.R.curiosity |

## Comparison: Gryffindor Vs Hufflepuff

### V5-GH-01
*Context: friends · comparison*

**EN:** A close friend made a choice you believe is unfair. What would you prioritise?

**BM:** Kawan rapat buat pilihan yang anda rasa tak adil. Apa yang anda utamakan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Tell them directly why I believe it is wrong. | Terus beritahu dia kenapa saya rasa pilihan itu salah. | +2 (G/H) | comparison.G.conviction |
| B | Raise my concern gently and offer to help. | Bangkitkan kebimbangan saya dengan baik dan tawarkan bantuan. | +1 (G/H) | comparison.G.speaking-up |
| C | Reassure them I'm still there before discussing my concern. | Yakinkan dia yang saya masih ada untuknya sebelum bincang kebimbangan saya. | -1 (G/H) | comparison.H.fairness-commitment |
| D | Protect the trust between us while finding a way to support them. | Jaga kepercayaan antara kami sambil cari cara untuk menyokongnya. | -2 (G/H) | comparison.H.support |

### V5-GH-02
*Context: family · comparison*

**EN:** You made a promise to your family, but a change makes you question it. What matters most?

**BM:** Anda dah buat janji dengan keluarga, tapi perubahan buat anda mula mempersoalkannya. Apa yang paling penting?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Not going against what I now believe is right. | Tak bertindak bertentangan dengan apa yang sekarang saya rasa betul. | +2 (G/H) | comparison.G.conviction |
| B | Explain my change of mind and discuss the promise. | Jelaskan kenapa fikiran saya berubah dan bincangkan janji itu. | +1 (G/H) | comparison.G.courage-conviction |
| C | Try to keep the promise while explaining my doubts. | Cuba tepati janji sambil jelaskan keraguan saya. | -1 (G/H) | comparison.H.commitment |
| D | Keep the commitment my family is relying on. | Tepati janji yang keluarga saya harapkan. | -2 (G/H) | comparison.H.commitment |

### V5-GH-03
*Context: group · comparison*

**EN:** A shared task feels unfairly arranged. What would you do?

**BM:** Pembahagian tugas bersama terasa tak adil. Apa yang anda akan buat?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Challenge the arrangement openly, even if people disagree. | Persoalkan pembahagian itu secara terbuka walaupun ada yang tak setuju. | +2 (G/H) | comparison.G.courage-under-uncertainty |
| B | Speak up and suggest a fairer arrangement. | Bersuara dan cadangkan pembahagian yang lebih adil. | +1 (G/H) | comparison.G.speaking-up |
| C | Work with the others to share the burden more fairly. | Bekerjasama dengan orang lain untuk bahagikan beban dengan lebih adil. | -1 (G/H) | comparison.H.fairness |
| D | Make sure the people carrying too much work receive support. | Pastikan orang yang menanggung terlalu banyak kerja mendapat bantuan. | -2 (G/H) | comparison.H.support |

### V5-GH-04
*Context: community · comparison*

**EN:** Your group has a difficult issue that may upset people if discussed. What matters more?

**BM:** Kumpulan anda ada isu susah yang mungkin buat orang terasa hati jika dibincangkan. Apa yang lebih penting?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Raise the issue rather than keep silent about what is wrong. | Bangkitkan isu itu daripada terus diam tentang perkara yang salah. | +2 (G/H) | comparison.G.speaking-up |
| B | Start an honest conversation while respecting the group. | Mulakan perbualan yang jujur sambil menghormati kumpulan. | +1 (G/H) | comparison.G.conviction |
| C | Talk privately first to protect trust within the group. | Bercakap secara peribadi dulu untuk jaga kepercayaan dalam kumpulan. | -1 (G/H) | comparison.H.support |
| D | Keep the group connected and give people time to work through it. | Jaga hubungan kumpulan dan beri orang masa untuk selesaikan isu itu. | -2 (G/H) | comparison.H.fairness-commitment |

## Comparison: Gryffindor Vs Slytherin

### V5-GS-01
*Context: personal · comparison*

**EN:** You could reach a goal faster by doing something that feels against your principles. What matters more?

**BM:** Anda boleh capai matlamat lebih cepat dengan buat sesuatu yang terasa bertentangan dengan prinsip anda. Apa yang lebih penting?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Keep my principle even if I lose the opportunity. | Kekalkan prinsip walaupun terlepas peluang. | +2 (G/S) | comparison.G.conviction |
| B | Find a slower way that still respects my principle. | Cari cara yang lebih perlahan tapi masih menghormati prinsip saya. | +1 (G/S) | comparison.G.conviction |
| C | Look for a compromise that still gets me to the goal. | Cari jalan tengah yang masih membantu saya capai matlamat. | -1 (G/S) | comparison.S.goal-focus |
| D | Choose the best acceptable route to the result I want. | Pilih cara terbaik yang masih boleh diterima untuk capai hasil yang saya nak. | -2 (G/S) | comparison.S.resourcefulness |

### V5-GS-02
*Context: group · comparison*

**EN:** A difficult conversation could put a shared goal at risk. How would you approach it?

**BM:** Perbualan yang susah boleh menjejaskan matlamat bersama. Macam mana anda akan menghadapinya?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Say what I believe clearly, even if it costs us progress. | Cakap dengan jelas apa yang saya percaya walaupun kemajuan kami terjejas. | +2 (G/S) | comparison.G.speaking-up |
| B | Be honest and try to keep the plan moving. | Bercakap jujur dan cuba pastikan rancangan terus berjalan. | +1 (G/S) | comparison.G.conviction |
| C | Choose my words carefully so the conversation helps the goal. | Pilih kata-kata dengan teliti supaya perbualan membantu matlamat itu. | -1 (G/S) | comparison.S.goal-focus |
| D | Focus on a way to get the result without worsening the situation. | Fokus pada cara mendapatkan hasil tanpa memburukkan keadaan. | -2 (G/S) | comparison.S.goal-focus |

### V5-GS-03
*Context: friends · comparison*

**EN:** A friend asks whether you should take a risky opportunity. What would decide it for you?

**BM:** Kawan tanya sama ada anda patut ambil peluang yang berisiko. Apa yang menentukan pilihan anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Whether I believe it's worth facing the fear. | Sama ada saya percaya ia berbaloi walaupun perlu hadapi ketakutan. | +2 (G/S) | comparison.G.courage-under-uncertainty |
| B | Whether it is a challenge I believe in and can manage. | Sama ada saya percaya pada cabaran itu dan mampu menghadapinya. | +1 (G/S) | comparison.G.courage-under-uncertainty |
| C | Whether I can manage the risk to reach a useful goal. | Sama ada saya boleh urus risiko untuk capai matlamat berguna. | -1 (G/S) | comparison.S.goal-focus |
| D | Whether the possible result is worth the risk. | Sama ada hasil yang mungkin dicapai berbaloi dengan risikonya. | -2 (G/S) | comparison.S.goal-focus |

### V5-GS-04
*Context: learning · comparison*

**EN:** Your original approach isn't giving you the result you want. What would make you change it?

**BM:** Cara asal anda tak memberi hasil yang anda nak. Apa yang buat anda ubah cara itu?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I no longer believe it's the right way to proceed. | Saya dah tak percaya itu cara yang betul untuk diteruskan. | +2 (G/S) | comparison.G.conviction |
| B | I find another way that still fits my principles. | Saya jumpa cara lain yang masih selari dengan prinsip saya. | +1 (G/S) | comparison.G.conviction |
| C | I find a more useful way that I can still accept. | Saya jumpa cara yang lebih berguna dan masih boleh saya terima. | -1 (G/S) | comparison.S.aspiration-resourcefulness |
| D | I find a more effective way to reach the same target. | Saya jumpa cara yang lebih berkesan untuk capai sasaran yang sama. | -2 (G/S) | comparison.S.goal-focus |

## Comparison: Ravenclaw Vs Hufflepuff

### V5-RH-01
*Context: friends · comparison*

**EN:** A friend is upset about a problem you don't understand. What do you give priority to?

**BM:** Kawan kecewa tentang masalah yang anda tak faham. Apa yang anda utamakan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Understand what happened before offering advice. | Faham apa yang berlaku sebelum beri nasihat. | +2 (R/H) | comparison.R.understanding |
| B | Ask questions while staying with them. | Tanya soalan sambil menemani dia. | +1 (R/H) | comparison.R.critical-thinking |
| C | Stay with them first, then ask what happened. | Temani dia dulu, kemudian tanya apa yang berlaku. | -1 (R/H) | comparison.H.support |
| D | Be there for them even if I don't fully understand the problem. | Tetap ada untuk dia walaupun saya belum faham masalah itu sepenuhnya. | -2 (R/H) | comparison.H.fairness-commitment |

### V5-RH-02
*Context: group · comparison*

**EN:** Two people disagree over how to share work. What would you focus on?

**BM:** Dua orang tak sependapat tentang pembahagian kerja. Apa yang anda akan fokuskan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Understand the reasons and evidence behind each view. | Faham sebab dan bukti di sebalik setiap pandangan. | +2 (R/H) | comparison.R.critical-thinking |
| B | Check the facts and consider how each person is affected. | Semak fakta dan pertimbangkan kesan terhadap setiap orang. | +1 (R/H) | comparison.R.critical-thinking |
| C | Make sure each person is heard, then examine the facts. | Pastikan setiap orang didengar, kemudian semak fakta. | -1 (R/H) | comparison.H.fairness |
| D | Find a fair arrangement that everyone can accept. | Cari pembahagian yang adil dan boleh diterima semua. | -2 (R/H) | comparison.H.fairness |

### V5-RH-03
*Context: learning · comparison*

**EN:** You promised to study with someone, but a new topic interests you more. What would you prefer?

**BM:** Anda dah janji nak belajar dengan seseorang, tapi topik baru lebih menarik minat anda. Apa yang anda lebih suka?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Explore the new topic while my curiosity is fresh. | Terokai topik baru sementara saya masih sangat berminat. | +2 (R/H) | comparison.R.curiosity |
| B | Explore it briefly and arrange another study time. | Terokainya sekejap dan aturkan masa belajar lain. | +1 (R/H) | comparison.R.curiosity |
| C | Keep the study plan and explore the new topic later. | Kekalkan rancangan belajar dan terokai topik baru kemudian. | -1 (R/H) | comparison.H.fairness-commitment |
| D | Give my full attention to the person I promised to study with. | Beri perhatian sepenuhnya kepada orang yang saya dah janji nak belajar bersama. | -2 (R/H) | comparison.H.commitment |

### V5-RH-04
*Context: family · comparison*

**EN:** Your own understanding of a family matter differs from what others believe. What matters more?

**BM:** Pemahaman anda tentang satu hal keluarga berbeza daripada kepercayaan orang lain. Apa yang lebih penting?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Reach my own understanding, even if we disagree. | Capai pemahaman sendiri walaupun kami tak sependapat. | +2 (R/H) | comparison.R.understanding |
| B | Explain what I've learned while hearing their concerns. | Jelaskan apa yang saya pelajari sambil dengar kebimbangan mereka. | +1 (R/H) | comparison.R.curiosity |
| C | Keep the discussion respectful before exploring the difference. | Jaga perbincangan supaya saling menghormati sebelum menerokai perbezaan. | -1 (R/H) | comparison.H.fairness-commitment |
| D | Protect our trust while accepting that we may not agree. | Jaga kepercayaan antara kami sambil menerima bahawa kami mungkin tak sependapat. | -2 (R/H) | comparison.H.support |

## Comparison: Ravenclaw Vs Slytherin

### V5-RS-01
*Context: personal · comparison*

**EN:** You discover an interesting topic with no obvious use. How much time would you give it?

**BM:** Anda jumpa topik menarik yang belum nampak kegunaannya. Berapa banyak masa anda nak luangkan?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Keep exploring as long as it interests me. | Terus terokai selagi saya berminat. | +2 (R/S) | comparison.R.curiosity |
| B | Explore it for a while even if it doesn't help my goals. | Terokainya sekejap walaupun tak membantu matlamat saya. | +1 (R/S) | comparison.R.curiosity |
| C | Explore it briefly if it might be useful later. | Terokainya sekejap jika mungkin berguna nanti. | -1 (R/S) | comparison.S.future-orientation |
| D | Spend my time on something that supports my current goals. | Luangkan masa pada perkara yang membantu matlamat sekarang. | -2 (R/S) | comparison.S.goal-focus |

### V5-RS-02
*Context: learning · comparison*

**EN:** You can learn how something works or practise using it for a goal. Which draws you more?

**BM:** Anda boleh belajar cara sesuatu berfungsi atau berlatih menggunakannya untuk matlamat. Mana yang lebih menarik minat anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Understand how it works, even if I never need to use it. | Faham cara ia berfungsi walaupun saya mungkin tak perlu guna. | +2 (R/S) | comparison.R.understanding |
| B | Understand it first, then see what I can do with it. | Faham dulu, kemudian tengok apa yang boleh saya buat dengannya. | +1 (R/S) | comparison.R.understanding |
| C | Learn enough about it to use it for my goal. | Belajar secukupnya untuk gunakannya bagi matlamat saya. | -1 (R/S) | comparison.S.goal-focus |
| D | Focus on practising what will help me reach my goal. | Fokus berlatih perkara yang membantu saya capai matlamat. | -2 (R/S) | comparison.S.goal-focus |

### V5-RS-03
*Context: group · comparison*

**EN:** Your group finds a surprising result while working on a task. What do you want to do?

**BM:** Kumpulan anda jumpa hasil yang mengejutkan semasa buat tugas. Apa yang anda nak buat?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Investigate why it happened, even if it takes extra time. | Selidik kenapa ia berlaku walaupun ambil masa tambahan. | +2 (R/S) | comparison.R.understanding |
| B | Investigate it briefly before returning to the task. | Selidik sekejap sebelum sambung tugas. | +1 (R/S) | comparison.R.understanding-discovery |
| C | Check whether it changes the way we should finish the task. | Semak sama ada ia mengubah cara kami patut siapkan tugas. | -1 (R/S) | comparison.S.resourcefulness |
| D | Use it only if it helps us achieve a better result. | Gunakannya hanya jika membantu kami capai hasil lebih baik. | -2 (R/S) | comparison.S.goal-focus |

### V5-RS-04
*Context: friends · comparison*

**EN:** A friend offers to teach you something unfamiliar. What makes you more likely to accept?

**BM:** Kawan tawarkan diri untuk ajar anda sesuatu yang belum biasa. Apa yang buat anda lebih cenderung nak terima?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | I simply want to know more about it. | Saya cuma nak tahu lebih lanjut tentangnya. | +2 (R/S) | comparison.R.understanding-discovery |
| B | It interests me and might also be useful. | Ia menarik minat saya dan mungkin juga berguna. | +1 (R/S) | comparison.R.curiosity |
| C | It is useful for a goal and seems interesting too. | Ia berguna untuk matlamat saya dan juga nampak menarik. | -1 (R/S) | comparison.S.goal-focus |
| D | It gives me a skill or opportunity I need. | Ia beri saya kemahiran atau peluang yang saya perlukan. | -2 (R/S) | comparison.S.opportunity |

## Comparison: Hufflepuff Vs Slytherin

### V5-HS-01
*Context: friends · comparison*

**EN:** A rare opportunity clashes with a promise you made to a friend. What would you do?

**BM:** Peluang yang jarang ada bercanggah dengan janji anda kepada kawan. Apa yang anda akan buat?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Keep my promise even if I miss the opportunity. | Tepati janji walaupun terlepas peluang. | +2 (H/S) | comparison.H.commitment |
| B | Try to take the opportunity without changing my promise. | Cuba ambil peluang tanpa mengubah janji saya. | +1 (H/S) | comparison.H.commitment |
| C | Ask if we can change the arrangement so I can take the opportunity. | Tanya sama ada kami boleh ubah rancangan supaya saya boleh ambil peluang. | -1 (H/S) | comparison.S.resourcefulness |
| D | Prioritise the rare opportunity and explain my decision to my friend. | Utamakan peluang itu dan jelaskan keputusan saya kepada kawan. | -2 (H/S) | comparison.S.opportunity |

### V5-HS-02
*Context: group · comparison*

**EN:** You can finish your own task early or help others finish theirs. What would you prefer?

**BM:** Anda boleh siapkan tugas sendiri lebih awal atau bantu orang lain siapkan tugas mereka. Apa yang anda lebih suka?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Help them, even if my own next task has to wait. | Bantu mereka walaupun tugas saya seterusnya perlu tunggu. | +2 (H/S) | comparison.H.support |
| B | Help them for a while before moving to my next task. | Bantu mereka sekejap sebelum teruskan tugas saya seterusnya. | +1 (H/S) | comparison.H.support |
| C | Finish my work first, then help if I have time. | Siapkan kerja saya dulu, kemudian bantu jika ada masa. | -1 (H/S) | comparison.S.aspiration-resourcefulness |
| D | Use the extra time to move ahead with my own goal. | Gunakan masa tambahan untuk majukan matlamat saya sendiri. | -2 (H/S) | comparison.S.future-orientation |

### V5-HS-03
*Context: family · comparison*

**EN:** A family request would delay an important personal plan. What matters more to you?

**BM:** Permintaan keluarga akan melambatkan rancangan peribadi yang penting. Apa yang lebih penting bagi anda?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Being there for my family even if my plan is delayed. | Ada bersama keluarga walaupun rancangan saya tertangguh. | +2 (H/S) | comparison.H.support |
| B | Help my family while keeping some time for my plan. | Bantu keluarga sambil kekalkan sedikit masa untuk rancangan saya. | +1 (H/S) | comparison.H.support |
| C | Protect my plan and offer help at another time. | Jaga rancangan saya dan tawarkan bantuan pada masa lain. | -1 (H/S) | comparison.S.aspiration-resourcefulness |
| D | Keep moving towards my important goal and explain my limit. | Teruskan matlamat penting saya dan jelaskan had saya. | -2 (H/S) | comparison.S.goal-focus |

### V5-HS-04
*Context: community · comparison*

**EN:** A group has little time left. It can support more people now or invest in a bigger future project. What do you prefer?

**BM:** Kumpulan ada sedikit masa lagi. Ia boleh bantu lebih ramai orang sekarang atau buat persediaan untuk projek masa depan yang lebih besar. Apa yang anda lebih suka?

| ID | English | Bahasa Melayu | Hidden score | Evidence tag |
|---|---|---|---|---|
| A | Focus on people who need us now. | Fokus pada orang yang perlukan kami sekarang. | +2 (H/S) | comparison.H.support |
| B | Support people now and save some resources for the future. | Bantu orang sekarang dan simpan sedikit sumber untuk masa depan. | +1 (H/S) | comparison.H.support |
| C | Prepare for the future project while keeping some support for today. | Bersedia untuk projek masa depan sambil kekalkan sedikit bantuan untuk hari ini. | -1 (H/S) | comparison.S.future-orientation |
| D | Focus on the project that can achieve more in the future. | Fokus pada projek yang boleh capai lebih banyak hasil pada masa depan. | -2 (H/S) | comparison.S.future-orientation |

## Structural checks

Passed: 144 distinct IDs; 576 non-empty bilingual options; 96 House, 24 expression, 24 comparison; all House vectors and per-item balance; zero House points for other item kinds; every comparison contains −2, −1, +1, +2; seven candidate forms with required 16+5 split, dimension allocation, per-House magnitude distribution and general-context cap.

Length-review flags (stem >35 words or choice >20 words in either language): 0.

Not tested: native-speaker comprehension, House guessability, social desirability, score validity, within-form semantic duplicates, adaptive algorithm, full simulated runs, actual result composer. The 12 mixed items and motive sub-tags are proposed, not psychometrically validated.

