import { Question } from '../types';
import vegBasketImg from '../assets/images/veg_basket_1795782153507.jpg';
import hygieneWashHandsImg from '../assets/images/hygiene_wash_hands_1795782154813.jpg';
import hygieneBrushTeethImg from '../assets/images/hygiene_brush_teeth_1795782154790.jpg';
import zooAnimalsGroupImg from '../assets/images/zoo_animals_group_1795782155432.jpg';
import zooAquariumFishImg from '../assets/images/zoo_aquarium_fish_1795782156543.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // --- PILIHAN GANDA (18 SOAL) ---
  {
    id: 1,
    type: 'pg',
    topic: 'Healthy Vegetables - Vocabulary',
    difficulty: 'Mudah',
    imageUrl: vegBasketImg,
    imageAlt: 'A basket of carrots, spinach, broccoli, and red and yellow bell peppers',
    text: 'Look at the basket of healthy vegetables in the picture. Which group lists ALL four vegetables shown in the basket?',
    options: [
      { id: 'A', text: 'Carrots, spinach, broccoli, and bell peppers' },
      { id: 'B', text: 'Potatoes, cabbage, tomatoes, and onions' },
      { id: 'C', text: 'Carrots, corn, eggplant, and cucumbers' },
      { id: 'D', text: 'Spinach, mushrooms, pumpkins, and garlic' },
    ],
    correctAnswer: 'A',
    explanation:
      'Berdasarkan gambar keranjang sayur, terdapat empat jenis sayuran sehat: wortel (carrots), bayam (spinach), brokoli (broccoli), dan paprika (bell peppers).',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Healthy Vegetables - Colors & Characteristics',
    difficulty: 'Mudah',
    imageUrl: vegBasketImg,
    imageAlt: 'Fresh vegetables showing orange carrots, leafy green spinach, green broccoli, and bell peppers',
    text: 'Observe the picture carefully. Which vegetable has broad, leafy, dark green leaves and is rich in iron for our body?',
    options: [
      { id: 'A', text: 'Carrot' },
      { id: 'B', text: 'Spinach' },
      { id: 'C', text: 'Red bell pepper' },
      { id: 'D', text: 'Yellow bell pepper' },
    ],
    correctAnswer: 'B',
    explanation:
      'Spinach (bayam) adalah sayuran berdaun lebar dan berwarna hijau gelap (leafy and green). Wortel berwarna oranye, sedangkan paprika berbentuk seperti lonceng berwarna merah dan kuning.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Healthy Vegetables - Likes & Dislikes',
    difficulty: 'Mudah',
    text: 'Rina: "Do you like eating boiled broccoli, Edo?"\nEdo: "Yes, __________. It is fresh, green, and healthy!"\nChoose the best expression to complete Edo\'s answer.',
    options: [
      { id: 'A', text: "I don't like it" },
      { id: 'B', text: 'I like it' },
      { id: 'C', text: 'she likes them' },
      { id: 'D', text: "he doesn't like it" },
    ],
    correctAnswer: 'B',
    explanation:
      'Edo menjawab "Yes" dan memuji brokoli sebagai sayuran yang segar dan sehat, maka ungkapan kesukaan yang tepat untuk subjek "I" adalah "I like it".',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Healthy Vegetables - Simple Present Tense',
    difficulty: 'Sedang',
    text: 'My little brother says, "I don\'t like bell peppers." How do we write this fact about him using Simple Present Tense?',
    options: [
      { id: 'A', text: "He don't like bell peppers." },
      { id: 'B', text: "He didn't liked bell peppers." },
      { id: 'C', text: "He doesn't like bell peppers." },
      { id: 'D', text: "He isn't like bell peppers." },
    ],
    correctAnswer: 'C',
    explanation:
      'Dalam Simple Present Tense kalimat negatif untuk subjek tunggal orang ketiga (he/she/it), kita menggunakan "does not" atau "doesn\'t" diikuti kata kerja dasar (Verb 1: like).',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Our Hygiene Habits - Vocabulary',
    difficulty: 'Mudah',
    imageUrl: hygieneWashHandsImg,
    imageAlt: 'A smiling girl washing her hands with soap and water at a sink',
    text: 'Look at the picture. What hygiene habit is the girl doing to keep germs away before eating?',
    options: [
      { id: 'A', text: 'She is clipping her nails.' },
      { id: 'B', text: 'She is combing her hair.' },
      { id: 'C', text: 'She is brushing her teeth.' },
      { id: 'D', text: 'She is washing her hands.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Pada gambar tampak seorang anak perempuan sedang mencuci tangan dengan sabun dan air mengalir di wastafel. Dalam bahasa Inggris kegiatan tersebut disebut "washing her hands".',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Our Hygiene Habits - Daily Routine',
    difficulty: 'Mudah',
    imageUrl: hygieneBrushTeethImg,
    imageAlt: 'A cheerful girl brushing her teeth with a blue toothbrush in front of a mirror',
    text: 'Look at the picture. Every morning and before going to bed, Sinta always __________ with a toothbrush and toothpaste.',
    options: [
      { id: 'A', text: 'brushes her teeth' },
      { id: 'B', text: 'clips her nails' },
      { id: 'C', text: 'combs her hair' },
      { id: 'D', text: 'washes her face' },
    ],
    correctAnswer: 'A',
    explanation:
      'Gambar menunjukkan aktivitas menyikat gigi (brush teeth). Karena subjeknya tunggal ("Sinta") dan merupakan rutinitas harian (Simple Present Tense), kata kerja "brush" mendapat akhiran "-es" menjadi "brushes her teeth".',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Our Hygiene Habits - Simple Present Interrogative',
    difficulty: 'Sedang',
    text: 'Arrange the jumbled words below into a correct interrogative sentence in Simple Present Tense:\n(nails / every / week / Does / clip / your / brother / his / ?)',
    options: [
      { id: 'A', text: 'Does your brother clip his nails every week?' },
      { id: 'B', text: 'Do your brother clips his nails every week?' },
      { id: 'C', text: 'Does your brother clips his nails every week?' },
      { id: 'D', text: 'Did your brother clipped his nails every week?' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kalimat tanya Simple Present Tense untuk subjek tunggal "your brother" diawali dengan "Does" + Subjek + Verb 1 tanpa -s/-es ("clip") + objek + keterangan waktu.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Our Hygiene Habits - Hygiene Routine & Past Question',
    difficulty: 'Sedang',
    text: 'Complete the dialogue below:\nMother: "Bima, your hair looks messy! __________ you comb your hair this morning?"\nBima: "Sorry, Mom. I woke up late, so I didn\'t."',
    options: [
      { id: 'A', text: 'Do' },
      { id: 'B', text: 'Does' },
      { id: 'C', text: 'Did' },
      { id: 'D', text: 'Were' },
    ],
    correctAnswer: 'C',
    explanation:
      'Bima menjawab "I woke up late, so I didn\'t" yang merujuk pada kejadian lampau tadi pagi ("this morning"). Pertanyaan Simple Past Tense dengan kata kerja "comb" (Verb 1) diawali dengan "Did".',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'A Trip to the Zoo - Animal Classification',
    difficulty: 'Mudah',
    imageUrl: zooAnimalsGroupImg,
    imageAlt: 'Four zoo animals: lion, macaw parrot, crocodile, and frog',
    text: 'Look at the four zoo animals in the picture (lion, macaw parrot, crocodile, and frog). Which animal belongs to the reptiles group?',
    options: [
      { id: 'A', text: 'Lion' },
      { id: 'B', text: 'Macaw parrot' },
      { id: 'C', text: 'Crocodile' },
      { id: 'D', text: 'Frog' },
    ],
    correctAnswer: 'C',
    explanation:
      'Crocodile (buaya) termasuk kelompok reptil (reptiles) karena berkulit sisik keras dan bertelur. Lion adalah mamalia, macaw parrot adalah burung (birds), dan frog adalah amfibi (amphibians).',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'A Trip to the Zoo - Fish Features',
    difficulty: 'Mudah',
    imageUrl: zooAquariumFishImg,
    imageAlt: 'Orange clownfish and blue tang fish swimming inside a zoo aquarium tank',
    text: 'Look at the zoo aquarium picture. The clownfish and blue tang fish live underwater. They breathe using __________ and swim with their __________.',
    options: [
      { id: 'A', text: 'lungs; wings' },
      { id: 'B', text: 'gills; fins' },
      { id: 'C', text: 'scales; legs' },
      { id: 'D', text: 'feathers; tails' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ikan (fish) bernapas menggunakan insang (gills) dan berenang menggunakan sirip (fins).',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'A Trip to the Zoo - Amphibians & Birds',
    difficulty: 'Sedang',
    imageUrl: zooAnimalsGroupImg,
    imageAlt: 'Zoo animals showing a lion, parrot, crocodile, and frog',
    text: 'Look at the zoo picture again. Which statement accurately describes the frog and the macaw parrot?',
    options: [
      { id: 'A', text: 'The frog is a mammal, and the parrot is a reptile.' },
      { id: 'B', text: 'The frog is an amphibian that lives on land and in water, and the parrot is a bird with feathers.' },
      { id: 'C', text: 'Both the frog and the parrot are fish because they lay eggs.' },
      { id: 'D', text: 'The frog has fur, and the parrot breathes with gills.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Katak (frog) termasuk amfibi (amphibian) yang dapat hidup di darat dan di air, sedangkan burung makaw (macaw parrot) termasuk kelompok burung (bird) yang memiliki bulu (feathers) dan sayap.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'A Trip to the Zoo - Reading Comprehension',
    difficulty: 'Sukar',
    text: 'Read the short text below:\n"Last Saturday, Class VI students visited Bali Zoo. First, they saw lions and elephants in the mammal area. Next, they watched colorful hornbills flying in the bird park. Before going home, they saw giant tortoises and komodo dragons. However, the aquarium building was closed for cleaning, so they did not see any sharks or clownfish."\n\nWhich animal group did the students NOT see during their trip?',
    options: [
      { id: 'A', text: 'Mammals' },
      { id: 'B', text: 'Birds' },
      { id: 'C', text: 'Reptiles' },
      { id: 'D', text: 'Fish' },
    ],
    correctAnswer: 'D',
    explanation:
      'Di teks dijelaskan bahwa gedung akuarium tutup sehingga siswa tidak melihat hiu maupun ikan badut ("they did not see any sharks or clownfish"), yang merupakan kelompok ikan (Fish).',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Simple Present Tense - Verb -s/-es',
    difficulty: 'Mudah',
    text: 'A healthy rabbit __________ fresh orange carrots every day because vegetables give it energy.',
    options: [
      { id: 'A', text: 'eat' },
      { id: 'B', text: 'eats' },
      { id: 'C', text: 'ate' },
      { id: 'D', text: 'eating' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kalimat menyatakan fakta umum/kebiasaan ("every day") dengan subjek tunggal ("A healthy rabbit"), sehingga menggunakan Simple Present Tense Verb 1 + -s menjadi "eats".',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Simple Present Tense - Do / Does',
    difficulty: 'Sedang',
    text: 'Teacher: "__________ lions and tigers eat spinach and broccoli?"\nStudent: "No, they __________. They are meat-eating mammals."',
    options: [
      { id: 'A', text: "Does; doesn't" },
      { id: 'B', text: "Do; don't" },
      { id: 'C', text: "Did; didn't" },
      { id: 'D', text: "Are; aren't" },
    ],
    correctAnswer: 'B',
    explanation:
      'Pertanyaan menanyakan fakta umum (Simple Present Tense) dengan subjek jamak "lions and tigers" (= they), sehingga kata bantu yang tepat adalah "Do" dan jawaban negatifnya "don\'t".',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Simple Past Tense - Irregular Verbs',
    difficulty: 'Mudah',
    text: 'Yesterday, Dayu and her family __________ to the zoo and __________ a tall giraffe eating tree leaves.',
    options: [
      { id: 'A', text: 'go; see' },
      { id: 'B', text: 'goes; sees' },
      { id: 'C', text: 'went; saw' },
      { id: 'D', text: 'going; seeing' },
    ],
    correctAnswer: 'C',
    explanation:
      'Keterangan waktu "Yesterday" menunjukkan waktu lampau (Simple Past Tense). Bentuk Verb 2 (irregular verb) dari "go" adalah "went", dan Verb 2 dari "see" adalah "saw".',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Simple Past Tense - Was / Were',
    difficulty: 'Sedang',
    text: 'Last week, the weather at the zoo __________ very sunny, and the students __________ very happy to see the baby elephant.',
    options: [
      { id: 'A', text: 'was; were' },
      { id: 'B', text: 'were; was' },
      { id: 'C', text: 'is; are' },
      { id: 'D', text: 'was; was' },
    ],
    correctAnswer: 'A',
    explanation:
      '"Last week" menandakan Simple Past Tense. Subjek "the weather" (tunggal) berpasangan dengan "was", sedangkan subjek "the students" (jamak) berpasangan dengan "were".',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Simple Past Tense - Did + Verb 1',
    difficulty: 'Sedang',
    text: 'Nadia: "Did you feed the monkeys at the zoo two days ago?"\nRaka: "No, I __________. The zookeeper didn\'t __________ visitors to feed them."',
    options: [
      { id: 'A', text: "didn't; allow" },
      { id: 'B', text: "didn't; allowed" },
      { id: 'C', text: "don't; allow" },
      { id: 'D', text: "wasn't; allowed" },
    ],
    correctAnswer: 'A',
    explanation:
      'Jawaban singkat untuk pertanyaan "Did you...?" berbentuk negatif adalah "No, I didn\'t". Setelah "didn\'t" (did not), kata kerja kembali ke bentuk dasar Verb 1 ("allow").',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Simple Present vs Simple Past Tense',
    difficulty: 'Sukar',
    text: 'Compare these two sentences carefully:\n(1) Every morning, Lani __________ her teeth after breakfast.\n(2) Yesterday morning, she __________ late, so she did not eat breakfast at home.\n\nWhich pair of verbs correctly completes both sentences?',
    options: [
      { id: 'A', text: 'brushed; wakes up' },
      { id: 'B', text: 'brushes; woke up' },
      { id: 'C', text: 'brush; waked up' },
      { id: 'D', text: 'brushing; wake up' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kalimat (1) memiliki penanda rutinitas "Every morning" (Simple Present) dengan subjek "Lani", sehingga memakai "brushes". Kalimat (2) memiliki penanda lampau "Yesterday morning" (Simple Past), sehingga memakai irregular Verb 2 dari "wake up" yaitu "woke up".',
  },

  // --- PILIHAN GANDA KOMPLEKS (3 SOAL, MASING-MASING 3 OPSI JAWABAN) ---
  {
    id: 19,
    type: 'pgk',
    topic: 'Healthy Vegetables - Description & Facts',
    difficulty: 'Sedang',
    imageUrl: vegBasketImg,
    imageAlt: 'Basket with orange carrots, green spinach, green broccoli, and red/yellow bell peppers',
    text: 'Look at the vegetables in the basket picture. Choose ALL statements (more than one) that are TRUE based on the picture and Simple Present Tense:',
    options: [
      { id: 'A', text: 'Spinach and broccoli are green vegetables.' },
      { id: 'B', text: 'Carrots are orange vegetables that are good for our eyes.' },
      { id: 'C', text: 'Bell peppers is always purple and have a bitter taste like spinach.' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Pernyataan A benar (bayam dan brokoli berwarna hijau). Pernyataan B benar (wortel berwarna oranye dan baik untuk kesehatan mata). Pernyataan C salah karena pada gambar paprika berwarna merah dan kuning serta tata bahasa "Bell peppers is" tidak tepat (seharusnya "are").',
  },
  {
    id: 20,
    type: 'pgk',
    topic: 'Our Hygiene Habits - Routine & Grammar',
    difficulty: 'Sedang',
    text: 'Choose ALL sentences (more than one) that describe good hygiene habits using grammatically CORRECT Simple Present Tense:',
    options: [
      { id: 'A', text: 'We wash our hands with soap before eating meals.' },
      { id: 'B', text: 'Lina always brush her teeth and comb her hair after wake up.' },
      { id: 'C', text: 'Putu clips his nails once a week to keep them clean.' },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      'Opsi A benar (subjek "We" + Verb 1 "wash"). Opsi C benar (subjek tunggal "Putu" + Verb 1 berakhiran -s "clips"). Opsi B salah secara tata bahasa karena subjek tunggal "Lina" seharusnya memakai "brushes" dan "combs", serta "after waking up".',
  },
  {
    id: 21,
    type: 'pgk',
    topic: 'A Trip to the Zoo - Simple Past & Classification',
    difficulty: 'Sukar',
    imageUrl: zooAnimalsGroupImg,
    imageAlt: 'Lion, macaw parrot, crocodile, and frog at the zoo',
    text: 'Last Sunday, Maya visited the zoo and wrote notes about the animals shown in the picture. Choose ALL correct statements (more than one):',
    options: [
      { id: 'A', text: 'Maya didn\'t saw the crocodile because it swam under the lily pads.' },
      { id: 'B', text: 'Maya saw a lion, which is a mammal that feeds milk to its babies.' },
      { id: 'C', text: 'She watched a colorful parrot perched on a branch; birds have feathers and wings.' },
    ],
    correctAnswer: ['B', 'C'],
    explanation:
      'Opsi B benar (penggunaan Verb 2 "saw" tepat dan singa memang mamalia). Opsi C benar (penggunaan Verb 2 "watched" tepat dan burung makaw termasuk birds yang berbulu dan bersayap). Opsi A salah karena bentuk negatif Simple Past seharusnya "didn\'t see" (Verb 1), bukan "didn\'t saw".',
  },

  // --- PILIHAN GANDA KOMPLEKS KATEGORI / BENAR-SALAH (9 SOAL, MASING-MASING 3 PERNYATAAN) ---
  {
    id: 22,
    type: 'pgk_kategori',
    topic: 'Healthy Vegetables - Vocabulary & Likes/Dislikes',
    difficulty: 'Mudah',
    imageUrl: vegBasketImg,
    imageAlt: 'Basket of carrots, leafy green spinach, broccoli, and bell peppers',
    text: 'Look at the basket of vegetables and read the short statement:\n"Adi: I like carrots and spinach because they are healthy. However, I don\'t like spicy food, and I don\'t like yellow bell peppers."\n\nDetermine whether each statement below is True (Benar) or False (Salah):',
    statements: [
      {
        id: 's1',
        text: 'Spinach is a leafy green vegetable shown in the basket.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Adi likes eating yellow bell peppers very much.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Carrots are orange vegetables that Adi likes to eat.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar: Bayam (spinach) adalah sayuran hijau berdaun yang tampak di keranjang.\n2. Salah: Adi berkata "I don\'t like yellow bell peppers" (tidak suka paprika kuning).\n3. Benar: Wortel berwarna oranye dan disukai Adi.',
  },
  {
    id: 23,
    type: 'pgk_kategori',
    topic: 'Healthy Vegetables - Simple Present Forms',
    difficulty: 'Sedang',
    text: 'Read the short paragraph about Siti and Bagus:\n"Siti loves vegetables. She eats green spinach and broccoli every day. Her brother, Bagus, prefers sweet carrots. Bagus does not like bitter vegetables, so he rarely eats bitter melon."\n\nDetermine whether each statement is True (Benar) or False (Salah):',
    statements: [
      {
        id: 's1',
        text: 'In Simple Present Tense, "She eats green spinach" uses "-s" because the subject is "She".',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'The correct negative sentence for Bagus is "Bagus don\'t like bitter vegetables."',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'To ask about Siti\'s daily habit, we say "Does Siti eat broccoli every day?"',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar: Subjek tunggal "She" pada Simple Present memakai Verb 1 + -s ("eats").\n2. Salah: Bagus adalah subjek tunggal ("he"), sehingga kalimat negatif harus memakai "doesn\'t like", bukan "don\'t like".\n3. Benar: Kalimat tanya untuk subjek tunggal "Siti" menggunakan "Does Siti eat...?".',
  },
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Our Hygiene Habits - Handwashing',
    difficulty: 'Mudah',
    imageUrl: hygieneWashHandsImg,
    imageAlt: 'A girl washing her hands with soap and water at a sink',
    text: 'Observe the picture of the girl washing her hands and evaluate the following statements (Benar / Salah):',
    statements: [
      {
        id: 's1',
        text: 'The girl in the picture is washing her hands with soap and clean water.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Washing hands before meals helps protect us from germs and illness.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'We only need to wash our hands once a month.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar: Pada gambar terlihat anak mencuci tangan memakai sabun berbusa dan air mengalir.\n2. Benar: Mencuci tangan sebelum makan melindungi tubuh dari kuman penyakit.\n3. Salah: Mencuci tangan adalah rutinitas harian setiap sebelum makan, setelah bermain, dan setelah dari toilet.',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Our Hygiene Habits - Daily Routine & Verbs',
    difficulty: 'Sedang',
    imageUrl: hygieneBrushTeethImg,
    imageAlt: 'A girl brushing her teeth in front of a bathroom mirror',
    text: 'Look at the picture and read Tari\'s daily routine:\n"Every day, Tari brushes her teeth twice a day. She clips her nails every Friday and combs her hair before going to school."\n\nDetermine whether each statement is True (Benar) or False (Salah):',
    statements: [
      {
        id: 's1',
        text: 'Brushing teeth twice a day is a healthy hygiene habit shown in the picture.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Tari clips her nails every Friday and combs her hair before school.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'The sentence "Tari brush her teeth every day" is grammatically correct.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar: Menyikat gigi dua kali sehari adalah kebiasaan kebersihan diri yang sehat seperti pada gambar.\n2. Benar: Sesuai informasi teks mengenai jadwal memotong kuku dan menyisir rambut.\n3. Salah: Subjek tunggal "Tari" memerlukan akhiran "-es" pada kata kerja "brush" menjadi "Tari brushes her teeth every day".',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'A Trip to the Zoo - Animal Classification',
    difficulty: 'Sedang',
    imageUrl: zooAnimalsGroupImg,
    imageAlt: 'Lion, macaw parrot, crocodile, and frog at the zoo',
    text: 'Look at the four zoo animals in the picture (lion, macaw parrot, crocodile, and frog). Determine whether each classification statement is True (Benar) or False (Salah):',
    statements: [
      {
        id: 's1',
        text: 'The lion is a mammal because it has fur and feeds its babies with milk.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'The crocodile is an amphibian because it only breathes through smooth, moist skin.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'The frog is an amphibian, while the macaw parrot belongs to the birds group.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar: Singa termasuk kelompok mamalia (mammals).\n2. Salah: Buaya (crocodile) bukan amfibi melainkan reptil (reptile) yang memiliki kulit bersisik keras dan bernapas dengan paru-paru.\n3. Benar: Katak termasuk amfibi (amphibian) dan burung makaw termasuk burung (birds).',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'A Trip to the Zoo - Aquarium & Past Tense',
    difficulty: 'Sedang',
    imageUrl: zooAquariumFishImg,
    imageAlt: 'Students looking at clownfish and blue tang fish in a zoo aquarium',
    text: 'Look at the zoo aquarium picture and read the note:\n"Yesterday afternoon, Budi and his classmates visited the Zoo Aquarium. They saw orange clownfish and blue tang fish swimming behind the glass. The guide explained that fish use gills to breathe underwater and fins to steer."\n\nDetermine whether each statement is True (Benar) or False (Salah):',
    statements: [
      {
        id: 's1',
        text: 'The word "visited" is a regular Verb 2 showing that the trip happened in the past.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Fish breathe using lungs just like mammals do.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Budi and his classmates saw colorful fish at the Zoo Aquarium yesterday afternoon.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar: "visited" adalah regular verb bentuk lampau (Verb 2) dari "visit".\n2. Salah: Ikan bernapas menggunakan insang (gills), bukan paru-paru (lungs).\n3. Benar: Sesuai isi teks dan ilustrasi akuarium.',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Simple Past Tense - Verbs & Was/Were',
    difficulty: 'Sedang',
    text: 'Evaluate the grammar accuracy of the following Simple Past Tense sentences (Benar / Salah):',
    statements: [
      {
        id: 's1',
        text: '"We were very excited when we saw the elephants two days ago." uses "were" and Verb 2 "saw" correctly.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: '"The zookeeper was at the bird park yesterday morning." uses "was" correctly for a singular subject.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: '"Yesterday, Dina goed to the market to buy fresh spinach." uses the correct past form of "go".',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar: Subjek "We" memakai "were" dan bentuk lampau dari "see" adalah "saw" dengan keterangan waktu "two days ago".\n2. Benar: Subjek tunggal "The zookeeper" memakai "was" pada Simple Past Tense.\n3. Salah: Kata kerja "go" adalah irregular verb sehingga bentuk Verb 2-nya adalah "went", bukan "goed".',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Simple Past Tense - Did + Verb 1 & Time Signals',
    difficulty: 'Sukar',
    text: 'Read the short dialogue about a past activity:\n"Tino: Did you wash your hands before eating dinner last night?\nReno: Yes, I did! I also brushed my teeth and clipped my nails before going to bed."\n\nDetermine whether each statement is True (Benar) or False (Salah):',
    statements: [
      {
        id: 's1',
        text: 'In "Did you wash your hands...", the verb "wash" stays in Verb 1 because "Did" is already used.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: '"Last night" is a time expression used to show a daily habit in Simple Present Tense.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'The negative form of "Reno brushed his teeth" in Simple Past Tense is "Reno did not brush his teeth".',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar: Pada kalimat tanya Simple Past Tense, pola yang benar adalah Did + Subjek + Verb 1 ("wash").\n2. Salah: "Last night" adalah keterangan waktu lampau (Simple Past Tense), bukan kebiasaan sehari-hari.\n3. Benar: Bentuk negatif Simple Past adalah "did not" + Verb 1 ("brush").',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Simple Present vs Simple Past - Context Analysis',
    difficulty: 'Sukar',
    text: 'Read Kadek\'s diary entry:\n"I usually wake up at 6 a.m. and brush my teeth every morning. However, last Sunday was special. My family and I went to the zoo. We watched the dolphin show and ate a healthy vegetable salad for lunch. It was an unforgettable trip!"\n\nDetermine whether each statement is True (Benar) or False (Salah):',
    statements: [
      {
        id: 's1',
        text: 'The first sentence uses Simple Present Tense ("wake up", "brush") because it tells about Kadek\'s daily routine.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'The words "went", "watched", and "ate" are past tense verbs (Verb 2) describing what happened last Sunday.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Because "ate" is a regular verb, we can also write it as "eated" in Simple Past Tense.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar: Kalimat pertama menceritakan rutinitas harian ("usually", "every morning") sehingga memakai Simple Present Tense.\n2. Benar: "went" (dari go), "watched" (dari watch), dan "ate" (dari eat) adalah Verb 2 untuk kejadian "last Sunday".\n3. Salah: "Eat – ate" adalah irregular verb (kata kerja tidak beraturan), bukan regular verb, sehingga tidak boleh ditulis "eated".',
  },
];
