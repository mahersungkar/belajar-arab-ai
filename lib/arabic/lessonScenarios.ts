import type { CallScenario, ConversationTurn, SpeakingLevel, SpeakingTopic } from './types'

export const LEVEL_PRACTICE: Record<SpeakingLevel, { turns: number; goal: string; tip: string }> = {
  A1: { turns: 3, goal: 'Jawab dengan satu kalimat sederhana setiap giliran.', tip: 'Mulai dengan أَنَا (saya), أُحِبُّ (saya suka), atau عِنْدِي (saya punya).' },
  A2: { turns: 4, goal: 'Sampaikan kebutuhan, waktu, dan pilihan dalam kalimat yang terhubung.', tip: 'Gunakan ثُمَّ (kemudian), وَ (dan), serta مِنْ فَضْلِكَ (tolong).' },
  B1: { turns: 5, goal: 'Ceritakan pengalaman, beri alasan, dan ajukan pertanyaan balik.', tip: 'Hubungkan gagasan dengan لِأَنَّ (karena) dan لِذَلِكَ (oleh karena itu).' },
  B2: { turns: 6, goal: 'Bandingkan pilihan, tanggapi keberatan, dan tawarkan solusi.', tip: 'Gunakan مَعَ ذَلِكَ (meski begitu) dan مِنْ نَاحِيَةٍ أُخْرَى (di sisi lain).' },
  C1: { turns: 7, goal: 'Bangun argumen bernuansa, uji asumsi, dan simpulkan secara formal.', tip: 'Bedakan klaim dan bukti. Gunakan غَيْرَ أَنَّ (namun) dan بِنَاءً عَلَى ذَلِكَ (berdasarkan itu).' },
}

const EXTENSIONS: Record<SpeakingLevel, ConversationTurn[]> = {
  A1: [
    { arabic: 'وَأَنْتَ، مَاذَا تُحِبُّ؟', latin: 'Wa anta, maadzaa tuhibb?', indonesian: 'Kalau kamu, apa yang kamu suka?' },
    { arabic: 'هَلْ عِنْدَكَ سُؤَالٌ لِي؟', latin: 'Hal ‘indaka su’aalun lii?', indonesian: 'Apa pertanyaanmu untukku?' },
  ],
  A2: [
    { arabic: 'مَتَى تُرِيدُ أَنْ نَبْدَأَ؟', latin: 'Mataa turiidu an nabda’?', indonesian: 'Kapan kamu ingin kita mulai?' },
    { arabic: 'مَاذَا نَفْعَلُ بَعْدَ ذَلِكَ؟', latin: 'Maadzaa naf‘alu ba‘da dzaalik?', indonesian: 'Apa yang kita lakukan setelah itu?' },
    { arabic: 'مَا سُؤَالُكَ لِي عَنْ هَذَا الْمَوْضُوعِ؟', latin: 'Maa su’aaluka lii ‘an haadzal-mawdhuu‘?', indonesian: 'Apa pertanyaanmu untukku tentang topik ini?' },
  ],
  B1: [
    { arabic: 'هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.', latin: 'Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa.', indonesian: 'Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.' },
    { arabic: 'مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟', latin: 'Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?', indonesian: 'Saran apa yang akan kamu berikan kepada teman dalam situasi ini?' },
    { arabic: 'مَا السَّبَبُ؟ هَلْ تَذْكُرُ مِثَالًا؟', latin: 'Mas-sabab? Hal tadzkuru mitsaalan?', indonesian: 'Apa alasannya? Bisa berikan contoh?' },
    { arabic: 'وَمَاذَا تُرِيدُ أَنْ تَسْأَلَنِي عَنْ هَذَا الْمَوْضُوعِ؟', latin: 'Wa maadzaa turiidu an tas’alanii ‘an haadzal-mawdhuu‘?', indonesian: 'Apa yang ingin kamu tanyakan kepadaku tentang topik ini?' },
  ],
  B2: [
    { arabic: 'مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟', latin: 'Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?', indonesian: 'Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?' },
    { arabic: 'اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.', latin: 'Iqtarih hallan wasathan yuraa‘il-jaanibayn.', indonesian: 'Usulkan jalan tengah yang mempertimbangkan kedua sisi.' },
    { arabic: 'مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟', latin: 'Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?', indonesian: 'Bukti seperti apa yang bisa mengubah pendapatmu?' },
    { arabic: 'قَارِنْ بَيْنَ بَدِيلَيْنِ فِي هَذَا الْمَوْقِفِ.', latin: 'Qaarin bayna badiilayni fii haadzal-mawqif.', indonesian: 'Bandingkan dua alternatif dalam situasi ini.' },
    { arabic: 'لَخِّصْ مَوْقِفَكَ مَعَ ذِكْرِ مِثَالٍ وَتَوْصِيَةٍ.', latin: 'Lakhkhish mawqifaka ma‘a dzikri mitsaalin wa tawshiyah.', indonesian: 'Rangkum posisi kamu dengan satu contoh dan rekomendasi.' },
  ],
  C1: [
    { arabic: 'مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟', latin: 'Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?', indonesian: 'Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?' },
    { arabic: 'كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟', latin: 'Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?', indonesian: 'Bagaimana kesimpulanmu berubah jika konteksnya berubah?' },
    { arabic: 'قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.', latin: 'Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa.', indonesian: 'Berikan rekomendasi akhir beserta syarat dan batas berlakunya.' },
    { arabic: 'مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟', latin: 'Maa aqwaa qiraa’atin mukhaalifatin litahliilik?', indonesian: 'Apa penafsiran tandingan terkuat terhadap analisismu?' },
    { arabic: 'مَا الْأَدِلَّةُ الَّتِي تَحْتَاجُ إِلَيْهَا قَبْلَ الْحُكْمِ؟', latin: 'Mal-adillatul-latii tahtaaju ilayhaa qablal-hukm?', indonesian: 'Bukti apa yang diperlukan sebelum memberikan penilaian?' },
    { arabic: 'صُغْ خُلَاصَةً مُتَوَازِنَةً تَعْتَرِفُ بِحُدُودِ الْمَعْرِفَةِ.', latin: 'Shugh khulaashatan mutawaazinatan ta‘tarifu bihuduudil-ma‘rifah.', indonesian: 'Rumuskan kesimpulan seimbang yang mengakui keterbatasan pengetahuan.' },
  ],
}

export function createLessonScenario(topic: SpeakingTopic): CallScenario {
  const practice = LEVEL_PRACTICE[topic.level]
  const opening = topic.conversation?.[0] ?? {
    arabic: topic.arabPrompt, latin: topic.latinPrompt, indonesian: topic.idPrompt,
  }
  const conversation = [
    ...(topic.conversation ?? [opening]),
    ...EXTENSIONS[topic.level],
  ].slice(0, practice.turns).map((turn) => ({ ...turn, tip: practice.tip }))
  return {
    id: `lesson-${topic.id}`,
    topicId: topic.id,
    title: topic.title,
    subtitle: topic.idPrompt,
    arabTitle: topic.arabPrompt,
    level: topic.level,
    focus: 'speaking',
    situation: topic.idPrompt,
    goals: [practice.goal, 'Gunakan kosakata bantuan, lalu coba jawab dengan kata-katamu sendiri.'],
    requiredTurns: practice.turns,
    starterArabic: opening.arabic,
    starterLatin: opening.latin,
    starterIndonesian: opening.indonesian,
    quickReplies: topic.hints,
    conversation,
  }
}

export function lessonHref(topicId: string): string {
  return `/tutor?scenario=${encodeURIComponent(`lesson-${topicId}`)}&mode=chat`
}

export function requiredTurns(scenario: CallScenario): number {
  return scenario.requiredTurns ?? LEVEL_PRACTICE[scenario.level].turns
}
