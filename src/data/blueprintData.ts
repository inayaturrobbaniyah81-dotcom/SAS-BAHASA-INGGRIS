import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas VI) Mata Pelajaran Bahasa Inggris
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal Bahasa Inggris Kelas VI
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Healthy Vegetables',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi kosakata sayuran sehat dalam bahasa Inggris (carrots, spinach, broccoli, bell peppers).',
    indikatorSoal:
      'Disajikan gambar keranjang berisi empat jenis sayuran sehat, peserta didik dapat memilih daftar kosakata bahasa Inggris yang tepat sesuai gambar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Healthy Vegetables',
    tujuanPembelajaran:
      'Peserta didik dapat memahami kosakata warna dan sifat sayuran (leafy, green, orange, dll.).',
    indikatorSoal:
      'Disajikan gambar aneka sayuran, peserta didik dapat menentukan nama sayuran yang memiliki ciri berdaun lebar dan berwarna hijau gelap.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Healthy Vegetables',
    tujuanPembelajaran:
      'Peserta didik dapat mengungkapkan kesukaan dan ketidaksukaan terhadap sayuran (I like it / I don\'t like it).',
    indikatorSoal:
      'Disajikan dialog singkat mengenai kesukaan terhadap brokoli rebus, peserta didik dapat melengkapi kalimat dengan ungkapan suka yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Healthy Vegetables',
    tujuanPembelajaran:
      'Peserta didik dapat menggunakan Simple Present Tense bentuk negatif dalam konteks kesukaan terhadap sayuran.',
    indikatorSoal:
      'Disajikan kalimat langsung tentang ketidaksukaan terhadap paprika, peserta didik dapat mengubahnya menjadi kalimat Simple Present Tense negatif untuk subjek orang ketiga tunggal.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi kosakata kebiasaan menjaga kebersihan diri (wash hands, brush teeth, comb hair, clip nails).',
    indikatorSoal:
      'Disajikan gambar seorang anak mencuci tangan dengan sabun di wastafel, peserta didik dapat memilih kalimat yang sesuai dengan aktivitas kebersihan diri tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat menyebutkan rutinitas harian menjaga kebersihan diri menggunakan Simple Present Tense.',
    indikatorSoal:
      'Disajikan gambar anak menyikat gigi dan kalimat rumpang rutinitas harian, peserta didik dapat melengkapi kalimat dengan frasa kata kerja berakhiran -es yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat menyusun kalimat interogatif sederhana tentang kebiasaan menjaga kebersihan diri.',
    indikatorSoal:
      'Disajikan kata-kata acak mengenai kebiasaan memotong kuku, peserta didik dapat menyusunnya menjadi kalimat tanya Simple Present Tense yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat menggunakan bentuk kalimat tanya Simple Past Tense dalam konteks rutinitas kebersihan diri.',
    indikatorSoal:
      'Disajikan dialog mengenai kebiasaan menyisir rambut tadi pagi yang merujuk pada jawaban lampau, peserta didik dapat melengkapi kalimat tanya dengan auxiliary "Did".',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'A Trip to the Zoo',
    tujuanPembelajaran:
      'Peserta didik dapat mengelompokkan hewan berdasarkan kategori mammals, fish, reptiles, birds, dan amphibians.',
    indikatorSoal:
      'Disajikan gambar empat hewan kebun binatang (singa, burung makaw, buaya, dan katak), peserta didik dapat mengidentifikasi hewan yang termasuk kelompok reptiles.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'A Trip to the Zoo',
    tujuanPembelajaran:
      'Peserta didik dapat mendeskripsikan ciri-ciri fisik dan organ tubuh hewan kelompok fish.',
    indikatorSoal:
      'Disajikan gambar akuarium kebun binatang berisi ikan badut dan blue tang, peserta didik dapat menentukan organ pernapasan dan alat gerak ikan dalam bahasa Inggris.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  11: {
    elemen: 'A Trip to the Zoo',
    tujuanPembelajaran:
      'Peserta didik dapat mendeskripsikan ciri-ciri hewan kelompok amphibians dan birds.',
    indikatorSoal:
      'Disajikan gambar hewan kebun binatang, peserta didik dapat memilih deskripsi klasifikasi yang tepat untuk katak (amphibian) dan burung makaw (bird).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'A Trip to the Zoo',
    tujuanPembelajaran:
      'Peserta didik dapat memahami informasi tersirat dan tersurat dalam teks sederhana tentang kunjungan ke kebun binatang.',
    indikatorSoal:
      'Disajikan teks naratif singkat mengenai kunjungan siswa ke kebun binatang, peserta didik dapat menganalisis kelompok hewan yang tidak dilihat siswa.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Simple Present Tense',
    tujuanPembelajaran:
      'Peserta didik dapat menggunakan Verb 1 dan akhiran -s/-es dengan tepat untuk menyatakan fakta umum.',
    indikatorSoal:
      'Disajikan kalimat rumpang tentang fakta kebiasaan makan kelinci setiap hari, peserta didik dapat memilih kata kerja Simple Present Tense berakhiran -s yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Simple Present Tense',
    tujuanPembelajaran:
      'Peserta didik dapat menyusun kalimat tanya dan jawaban negatif Simple Present Tense menggunakan do/does.',
    indikatorSoal:
      'Disajikan dialog rumpang antara guru dan siswa mengenai makanan singa dan harimau, peserta didik dapat melengkapi kalimat tanya dan jawaban negatif dengan "Do" dan "don\'t".',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat menggunakan Verb 2 irregular verbs dengan keterangan waktu lampau.',
    indikatorSoal:
      'Disajikan kalimat rumpang bertanda waktu "Yesterday" tentang kunjungan ke kebun binatang, peserta didik dapat memilih pasangan Verb 2 irregular (went; saw) yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat menggunakan to be lampau (was/were) sesuai subjek kalimat.',
    indikatorSoal:
      'Disajikan kalimat rumpang bertanda waktu "Last week" dengan subjek tunggal dan jamak, peserta didik dapat melengkapi dengan pasangan "was" dan "were" secara tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat menyusun kalimat negatif dan interogatif Simple Past Tense menggunakan did + Verb 1.',
    indikatorSoal:
      'Disajikan dialog rumpang tentang memberi makan monyet dua hari lalu, peserta didik dapat memilih bentuk jawaban negatif "didn\'t" dan Verb 1 "allow".',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan Simple Present Tense dan Simple Past Tense berdasarkan konteks dan keterangan waktu.',
    indikatorSoal:
      'Disajikan dua kalimat kontras bertanda waktu "Every morning" dan "Yesterday morning", peserta didik dapat memilih pasangan kata kerja Present dan Past yang tepat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Healthy Vegetables',
    tujuanPembelajaran:
      'Peserta didik dapat mendeskripsikan sayuran sehat menggunakan sifat/warna dan Simple Present Tense.',
    indikatorSoal:
      'Disajikan gambar keranjang sayuran dan 3 pernyataan deskriptif, peserta didik dapat memilih semua pernyataan yang benar mengenai ciri, warna, dan tata bahasa.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat menyusun dan mengevaluasi kalimat tentang kebiasaan kebersihan diri menggunakan Simple Present Tense.',
    indikatorSoal:
      'Disajikan 3 kalimat tentang rutinitas kebersihan diri, peserta didik dapat memilih semua kalimat yang benar secara tata bahasa Simple Present Tense.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'A Trip to the Zoo',
    tujuanPembelajaran:
      'Peserta didik dapat memadukan klasifikasi hewan kebun binatang dengan kalimat Simple Past Tense yang tepat.',
    indikatorSoal:
      'Disajikan gambar hewan kebun binatang dan 3 pernyataan catatan perjalanan masa lalu, peserta didik dapat memilih semua pernyataan yang benar secara konsep dan tata bahasa.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Healthy Vegetables',
    tujuanPembelajaran:
      'Peserta didik dapat memahami kosakata sayuran, warna, dan ungkapan suka/tidak suka dalam konteks teks dan gambar.',
    indikatorSoal:
      'Disajikan gambar keranjang sayuran dan kutipan pernyataan suka/tidak suka, peserta didik dapat menentukan kebenaran (Benar/Salah) pada 3 pernyataan terkait.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Simple Present Tense',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis penggunaan kalimat positif, negatif, dan tanya Simple Present Tense dalam konteks sayuran.',
    indikatorSoal:
      'Disajikan paragraf pendek tentang sayuran kesukaan Siti dan Bagus, peserta didik dapat menilai kebenaran (Benar/Salah) 3 pernyataan tata bahasa Simple Present Tense.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat memahami kosakata dan makna kebiasaan mencuci tangan untuk menjaga kesehatan.',
    indikatorSoal:
      'Disajikan gambar anak mencuci tangan dengan sabun, peserta didik dapat menentukan kebenaran (Benar/Salah) 3 pernyataan mengenai kebiasaan menjaga kebersihan tangan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat memahami rutinitas kebersihan diri dan penggunaan akhiran -s/-es pada Simple Present Tense.',
    indikatorSoal:
      'Disajikan gambar menyikat gigi dan teks rutinitas harian Tari, peserta didik dapat menentukan nilai kebenaran (Benar/Salah) untuk 3 pernyataan terkait rutinitas dan tata bahasa.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'A Trip to the Zoo',
    tujuanPembelajaran:
      'Peserta didik dapat mengklasifikasikan hewan ke dalam kelompok mammals, reptiles, birds, dan amphibians beserta ciri khasnya.',
    indikatorSoal:
      'Disajikan gambar empat hewan kebun binatang, peserta didik dapat menentukan kebenaran (Benar/Salah) 3 pernyataan pengelompokan dan ciri hewan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  27: {
    elemen: 'A Trip to the Zoo',
    tujuanPembelajaran:
      'Peserta didik dapat memahami teks kunjungan akuarium kebun binatang serta mengidentifikasi ciri ikan dan Verb 2 regular.',
    indikatorSoal:
      'Disajikan gambar akuarium kebun binatang dan narasi lampau, peserta didik dapat menilai kebenaran (Benar/Salah) 3 pernyataan terkait Verb 2, organ pernapasan ikan, dan isi teks.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi penggunaan Verb 2 (regular & irregular) serta was/were dalam kalimat Simple Past Tense.',
    indikatorSoal:
      'Disajikan 3 kalimat Simple Past Tense, peserta didik dapat mengidentifikasi ketepatan penggunaan "were", "was", dan irregular verb "go/went" (Benar/Salah).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis struktur kalimat tanya dan negatif did + Verb 1 serta mengidentifikasi keterangan waktu lampau.',
    indikatorSoal:
      'Disajikan dialog singkat kegiatan malam sebelumnya, peserta didik dapat menentukan kebenaran (Benar/Salah) 3 pernyataan mengenai struktur did + Verb 1 dan keterangan waktu.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan Simple Present Tense dan Simple Past Tense serta mengidentifikasi irregular verb dalam teks catatan harian.',
    indikatorSoal:
      'Disajikan teks diary berisi campuran rutinitas harian dan liburan minggu lalu ke kebun binatang, peserta didik dapat menentukan kebenaran (Benar/Salah) 3 pernyataan analisis tenses.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  // Gunakan data dari definisi atau field internal question, atau inferensi logis
  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan materi ${q.topic} dalam bahasa Inggris.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus teks atau gambar tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('vegetable')) return 'Healthy Vegetables';
  if (t.includes('hygiene')) return 'Our Hygiene Habits';
  if (t.includes('zoo') || t.includes('animal') || t.includes('fish') || t.includes('amphibian')) {
    return 'A Trip to the Zoo';
  }
  if (t.includes('past')) return 'Simple Past Tense';
  if (t.includes('present')) return 'Simple Present Tense';
  return 'Healthy Vegetables';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  // Distribusi Elemen
  const elemenCountMap: Record<string, number> = {};
  // Distribusi Level Kognitif
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  // Distribusi Tingkat Kesukaran
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  // Distribusi Bentuk Soal
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
