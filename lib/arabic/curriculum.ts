import type { SpeakingTopic } from './types'

export const CURRICULUM_SESSIONS_PER_TOPIC = 5

const LEVEL_FOCUS: Record<SpeakingTopic['level'], string> = {
  A1: 'Susun jumlah ismiyyah sederhana (subjek + predikat) dan gunakan kata ganti orang pertama.',
  A2: 'Rangkai fi’il mudhari’ dengan keterangan waktu dan penghubung urutan seperti ثُمَّ dan بَعْدَ ذٰلِكَ.',
  B1: 'Hubungkan alasan, pengalaman, dan akibat dengan لِأَنَّ، لِذٰلِكَ، dan kata kerja lampau yang sesuai.',
  B2: 'Kembangkan gagasan dengan perbandingan, contoh, dan ungkapan opini; jaga kesesuaian struktur dan register.',
  C1: 'Bangun wacana formal yang runtut, gunakan penghubung argumentatif, dan variasikan struktur tanpa kehilangan kejelasan.',
}

export interface CurriculumSession {
  title: string
  goal: string
  activity: string
  checkpoint: string
}

export function getCurriculumSessions(topic: SpeakingTopic): CurriculumSession[] {
  return [
    {
      title: 'Pahami tujuan dan konteks',
      goal: 'Kenali situasi komunikasi dan informasi yang perlu disampaikan.',
      activity: topic.idPrompt,
      checkpoint: 'Tentukan siapa lawan bicara dan tiga informasi utama yang akan kamu sampaikan.',
    },
    {
      title: 'Bangun kosakata inti',
      goal: 'Kuasai mufradat yang paling berguna sebelum menyusun jawaban.',
      activity: `Dengarkan setiap kata, tirukan pelafalannya, lalu buat satu frasa baru: ${topic.hints
        .map((hint) => hint.arab)
        .join(' · ')}`,
      checkpoint: 'Ingat arti dan pelafalan sekurangnya tiga kosakata tanpa melihat catatan.',
    },
    {
      title: 'Pelajari pola bahasa',
      goal: `Terapkan fokus tata bahasa untuk level ${topic.level}.`,
      activity: LEVEL_FOCUS[topic.level],
      checkpoint: 'Temukan satu contoh pola tersebut di jawaban model dan gunakan dalam kalimatmu.',
    },
    {
      title: 'Dengarkan dan tirukan model',
      goal: 'Latih pemahaman, jeda, dan pelafalan melalui jawaban contoh.',
      activity: 'Dengarkan jawaban model satu kali. Ulangi per potongan kalimat, lalu ucapkan seluruhnya dengan tempo alami.',
      checkpoint: 'Sampaikan kembali gagasan utama dengan pelafalan yang jelas dan jeda yang wajar.',
    },
    {
      title: 'Produksi mandiri dan evaluasi',
      goal: 'Gunakan kosakata dan pola yang dipelajari untuk menjawab tanpa membaca model.',
      activity: topic.idPrompt,
      checkpoint: 'Jawabanmu relevan, memuat minimal tiga kosakata target, dan tersusun runtut.',
    },
  ]
}
