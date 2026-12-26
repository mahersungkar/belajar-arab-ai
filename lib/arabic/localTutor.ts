import type { ScenarioId, TutorGender } from './types'
import { CALL_SCENARIOS } from './scenarios'
import { requiredTurns } from './lessonScenarios'

export interface StructuredTutorReply {
  arabic: string
  latin: string
  indonesian: string
  tip: string
  fullText: string
}

const BANK: Partial<Record<ScenarioId, StructuredTutorReply[]>> = {
  taaruf: [
    {
      arabic: 'تَشَرَّفْنَا بِمَعْرِفَتِكَ! مَاذَا تَعْمَلُ أَوْ تَدْرُسُ الْآنَ؟',
      latin: 'Tasyarrafnaa bima‘rifatika! Maadzaa ta‘malu aw tadrusul-aan?',
      indonesian: 'Senang berkenalan denganmu! Sekarang kamu sedang bekerja atau belajar apa?',
      tip: 'Coba jawab dengan «أَنَا طَالِبٌ...» (saya pelajar) atau «أَعْمَلُ فِي...» (saya bekerja di...).',
      fullText: 'تَشَرَّفْنَا بِمَعْرِفَتِكَ! مَاذَا تَعْمَلُ أَوْ تَدْرُسُ الْآنَ؟\nSenang berkenalan denganmu! Sekarang kamu sedang bekerja atau belajar apa?',
    },
    {
      arabic: 'مَا شَاءَ اللَّهُ، هَذَا رَائِعٌ! مَا هِوَايَتُكَ فِي وَقْتِ الْفَرَاغِ؟',
      latin: 'Maa syaa Allaah, haadzaa raa’i‘! Maa hiwaayatuka fii waqtil-faraagh?',
      indonesian: 'MasyaAllah, keren sekali! Apa hobimu di waktu luang?',
      tip: 'Gunakan kata «أُحِبُّ» (saya suka) diikuti mashdar seperti «الْقِرَاءَةَ» (membaca).',
      fullText: 'مَا شَاءَ اللَّهُ، هَذَا رَائِعٌ! مَا هِوَايَتُكَ فِي وَقْتِ الْفَرَاغِ؟\nMasyaAllah, keren sekali! Apa hobimu di waktu luang?',
    },
  ],
  kafe: [
    {
      arabic: 'حَاضِرٌ، طَلَبٌ مُمْتَازٌ! هَلْ تُرِيدُ مَعَهُ قِطْعَةَ حَلْوَى أَمْ تَمْرًا؟',
      latin: 'Haadhirun, thalabun mumtaaz! Hal turiidu ma‘ahu qith‘ata halwaa am tamran?',
      indonesian: 'Baik, pilihan mantap! Apakah kamu mau sekalian kue manis atau kurma?',
      tip: 'Jawab sopan dengan «نَعَمْ، مِنْ فَضْلِكَ» (ya, silakan) atau «لَا، شُكْرًا» (tidak, terima kasih).',
      fullText: 'حَاضِرٌ، طَلَبٌ مُمْتَازٌ! هَلْ تُرِيدُ مَعَهُ قِطْعَةَ حَلْوَى أَمْ تَمْرًا؟\nBaik, pilihan mantap! Apakah kamu mau sekalian kue manis atau kurma?',
    },
    {
      arabic: 'تَفَضَّلْ بِالْجُلُوسِ. هَلْ تُرِيدُ الدَّفْعَ نَقْدًا أَمْ بِالْبِطَاقَةِ؟',
      latin: 'Tafadhdhal bil-juluus. Hal turiidud-daf‘a naqdan am bil-bithaaqah?',
      indonesian: 'Silakan duduk. Apakah kamu mau membayar tunai atau dengan kartu?',
      tip: '«نَقْدًا» artinya tunai, «بِالْبِطَاقَةِ» artinya dengan kartu.',
      fullText: 'تَفَضَّلْ بِالْجُلُوسِ. هَلْ تُرِيدُ الدَّفْعَ نَقْدًا أَمْ بِالْبِطَاقَةِ؟\nSilakan duduk. Apakah kamu mau membayar tunai atau dengan kartu?',
    },
  ],
  umrah: [
    {
      arabic: 'بِالتَّأْكِيدِ، الْمَسَافَةُ حَوَالَيْ أَرْبَعِينَ دَقِيقَةً. هَلْ مَعَكَ حَقَائِبُ كَثِيرَةٌ؟',
      latin: 'Bitta’kiid, al-masaafatu hawaalay arba‘iina daqiiqah. Hal ma‘aka haqaa’ibu katsiirah?',
      indonesian: 'Tentu saja, jaraknya sekitar 40 menit. Apakah kamu membawa banyak koper?',
      tip: '«حَقِيبَةٌ» = koper/tas (jamaknya «حَقَائِبُ»).',
      fullText: 'بِالتَّأْكِيدِ، الْمَسَافَةُ حَوَالَيْ أَرْبَعِينَ دَقِيقَةً. هَلْ مَعَكَ حَقَائِبُ كَثِيرَةٌ؟\nTentu saja, jaraknya sekitar 40 menit. Apakah kamu membawa banyak koper?',
    },
    {
      arabic: 'وُصُولٌ مُبَارَكٌ! هَلْ هَذِهِ أَوَّلُ مَرَّةٍ تَزُورُ فِيهَا مَكَّةَ؟',
      latin: 'Wushuulun mubaarak! Hal haadzihi awwalu marratin tazuuru fiihaa Makkah?',
      indonesian: 'Selamat datang yang penuh berkah! Apakah ini pertama kalinya kamu mengunjungi Makkah?',
      tip: 'Jawab «نَعَمْ، هَذِهِ أَوَّلُ مَرَّةٍ» untuk menyatakan pertama kali.',
      fullText: 'وُصُولٌ مُبَارَكٌ! هَلْ هَذِهِ أَوَّلُ مَرَّةٍ تَزُورُ فِيهَا مَكَّةَ؟\nSelamat datang yang penuh berkah! Apakah ini pertama kalinya kamu mengunjungi Makkah?',
    },
  ],
  wawancara: [
    {
      arabic: 'إِجَابَةٌ مَنْطِقِيَّةٌ. كَيْفَ تَصِفُ خِبْرَتَكَ فِي الْعَمَلِ الْجَمَاعِيِّ؟',
      latin: 'Ijaabatun manthiqiyyah. Kayfa tashifu khibrataka fil-‘amalil-jamaa‘iy?',
      indonesian: 'Jawaban yang logis. Bagaimana kamu menggambarkan pengalaman kerja timmu?',
      tip: 'Sisipkan contoh nyata dengan awalan «عَلَى سَبِيلِ الْمِثَالِ...» (sebagai contoh...).',
      fullText: 'إِجَابَةٌ مَنْطِقِيَّةٌ. كَيْفَ تَصِفُ خِبْرَتَكَ فِي الْعَمَلِ الْجَمَاعِيِّ؟\nJawaban yang logis. Bagaimana kamu menggambarkan pengalaman kerja timmu?',
    },
    {
      arabic: 'أَحْسَنْتَ. مَا هِيَ خُطَّتُكَ لِتَطْوِيرِ لُغَتِكَ الْعَرَبِيَّةِ خِلَالَ هَذِهِ السَّنَةِ؟',
      latin: 'Ahsanta. Maa hiya khuththatuka litathwiiri lughatikal-‘arabiyyati khilaala haadzihis-sanah?',
      indonesian: 'Bagus sekali. Apa rencanamu untuk meningkatkan bahasa Arabmu tahun ini?',
      tip: 'Pakai fi’il istiqbal «سَأَتَدَرَّبُ...» (saya akan berlatih...).',
      fullText: 'أَحْسَنْتَ. مَا هِيَ خُطَّتُكَ لِتَطْوِيرِ لُغَتِكَ الْعَرَبِيَّةِ خِلَالَ هَذِهِ السَّنَةِ؟\nBagus sekali. Apa rencanamu untuk meningkatkan bahasa Arabmu tahun ini?',
    },
  ],
  nahwu: [
    {
      arabic: 'جُمْلَةٌ مُفِيدَةٌ! الْكَلِمَةُ الْأُولَى مُبْتَدَأٌ مَرْفُوعٌ، وَالثَّانِيَةُ خَبَرٌ مَرْفُوعٌ. هَلْ تُعْطِينِي مِثَالًا آخَرَ؟',
      latin: 'Jumlatun mufiidah! Al-kalimatul-uulaa mubtada’un marfuu‘, wats-tsaaniyatu khabarun marfuu‘.',
      indonesian: 'Kalimat yang bagus! Kata pertama adalah mubtada (marfu’) dan kata kedua adalah khabar (marfu’). Coba berikan contoh lain?',
      tip: 'Mubtada biasanya ma’rifah (ber-ال), sedangkan khabar umumnya nakirah.',
      fullText: 'جُمْلَةٌ مُفِيدَةٌ! الْكَلِمَةُ الْأُولَى مُبْتَدَأٌ مَرْفُوعٌ، وَالثَّانِيَةُ خَبَرٌ مَرْفُوعٌ.\nKalimat yang bagus! Coba buat satu kalimat ismiyah lagi!',
    },
  ],
  sharaf: [
    {
      arabic: 'تَصْرِيفٌ رَائِعٌ: كَتَبَ - يَكْتُبُ - اُكْتُبْ، وَاسْمُ الْفَاعِلِ كَاتِبٌ. جَرِّبْ الْآنَ مَعَ فِعْلِ «دَرَسَ»!',
      latin: 'Kataba - yaktubu - uktub, isim fa’il: kaatibun. Coba sekarang dengan fi’il «darasa»!',
      indonesian: 'Pola tashrif: kataba (telah menulis) - yaktubu (sedang menulis) - uktub (tulislah) - kaatib (penulis). Sekarang coba dengan kata «دَرَسَ»!',
      tip: 'Ikuti pola fa‘ala – yaf‘ulu – uf‘ul – faa‘ilun.',
      fullText: 'كَتَبَ - يَكْتُبُ - اُكْتُبْ، وَاسْمُ الْفَاعِلِ كَاتِبٌ.\nSekarang coba polakan kata «دَرَسَ» (belajar)!',
    },
  ],
  quran: [
    {
      arabic: 'كَلِمَةُ «صَبْرٌ» تَعْنِي الثَّبَاتَ وَالْهُدُوءَ عِنْدَ الشَّدَائِدِ. أَتَعْرِفُ كَلِمَةً أُخْرَى تُحِبُّهَا؟',
      latin: 'Kalimatu «shabrun» ta‘niits-tsabaata wal-huduu’a ‘indasy-syadaa’id.',
      indonesian: 'Secara bahasa, kata «صَبْرٌ» bermakna keteguhan dan ketenangan saat menghadapi kesulitan. Untuk tafsir mendalam, rujuklah pengajar resmi.',
      tip: 'Coba bentuk fi’il mudhari’nya: «يَصْبِرُ» (dia bersabar).',
      fullText: 'كَلِمَةُ «صَبْرٌ» تَعْنِي الثَّبَاتَ وَالْهُدُوءَ عِنْدَ الشَّدَائِدِ.\nSecara bahasa artinya keteguhan & ketenangan. Ada kata lain yang ingin dipelajari?',
    },
  ],
  budaya: [
    {
      arabic: 'نَعَمْ! إِكْرَامُ الضَّيْفِ قِيمَةٌ أَصِيلَةٌ. كَيْفَ تَسْتَقْبِلُونَ الضُّيُوفَ فِي بَلَدِكُمْ؟',
      latin: 'Na‘am! Ikraamudh-dhayfi qiimatun ashiilah. Kayfa tastaqbiluunadh-dhuyuufa fii baladikum?',
      indonesian: 'Benar! Memuliakan tamu adalah nilai luhur. Bagaimana cara kalian menyambut tamu di daerahmu?',
      tip: 'Pakai ungkapan «نُقَدِّمُ لَهُمُ الْقَهْوَةَ...» (kami menyuguhkan kopi untuk mereka...).',
      fullText: 'نَعَمْ! إِكْرَامُ الضَّيْفِ قِيمَةٌ أَصِيلَةٌ. كَيْفَ تَسْتَقْبِلُونَ الضُّيُوفَ فِي بَلَدِكُمْ؟\nBagaimana cara kalian menyambut tamu di daerahmu?',
    },
  ],
  debat: [
    {
      arabic: 'طَرْحٌ مَوْضُوعِيٌّ! وَلَكِنْ كَيْفَ نَضْمَنُ التَّفَاعُلَ الْجَيِّدَ فِي التَّعْلِيمِ الرَّقْمِيِّ؟',
      latin: 'Tharhun mawdhuu‘iy! Wa laakin kayfa nadhmanut-tafaa‘ulal-jayyida fit-ta‘liimir-raqmiy?',
      indonesian: 'Argumen yang objektif! Namun bagaimana kita memastikan interaksi tetap hidup dalam belajar digital?',
      tip: 'Gunakan frasa transisi «مِنْ خِلَالِ...» (melalui...) atau «عَلَى الرَّغْمِ مِنْ...» (meskipun...).',
      fullText: 'طَرْحٌ مَوْضُوعِيٌّ! وَلَكِنْ كَيْفَ نَضْمَنُ التَّفَاعُلَ الْجَيِّدَ فِي التَّعْلِيمِ الرَّقْمِيِّ؟\nBagaimana memastikan interaksi tetap hidup dalam belajar digital?',
    },
  ],
  balaghah: [
    {
      arabic: 'أَحْسَنْتَ الِاسْتِشْهَادَ! أَرْجُو أَنْ تُكَوِّنَ تَشْبِيهًا بَلِيغًا مِنْ إِنْشَائِكَ عَنِ الصَّبْرِ أَوِ الْعِلْمِ.',
      latin: 'Ahsantal-istisyhaad! Arjuu an tukawwina tasybiihan baliighan min insyaa’ika ‘anish-shabri awil-‘ilm.',
      indonesian: 'Kutipan yang tepat! Sekarang coba buat satu tasybih baligh buatanmu sendiri tentang kesabaran atau ilmu.',
      tip: 'Contoh pola tasybih: «الْعِلْمُ نُورٌ يَهْدِي الْعُقُولَ» (Ilmu adalah cahaya yang menuntun akal).',
      fullText: 'أَحْسَنْتَ الِاسْتِشْهَادَ! كَوِّنْ تَشْبِيهًا بَلِيغًا عَنِ الْعِلْمِ.\nCoba buat satu tasybih baligh tentang ilmu!',
    },
  ],
  konferensi: [
    {
      arabic: 'مُلَخَّصٌ وَافٍ وَمُنَظَّمٌ. مَا أَبْرَزُ تَوْصِيَةٍ تُقَدِّمُهَا لِلْمُؤَسَّسَاتِ التَّعْلِيمِيَّةِ؟',
      latin: 'Mulakhkhashun waafin wa munazhzham. Maa abrazu tawshiyatin tuqaddimuhaa lil-mu’assasaatit-ta‘liimiyyah?',
      indonesian: 'Ringkasan yang padat dan terstruktur. Apa rekomendasi utama yang kamu ajukan untuk lembaga pendidikan?',
      tip: 'Awali rekomendasi resmi dengan «أُوصِي بِتَبَنِّي...» (saya merekomendasikan penerapan...).',
      fullText: 'مُلَخَّصٌ وَافٍ وَمُنَظَّمٌ. مَا أَبْرَزُ تَوْصِيَةٍ تُقَدِّمُهَا لِلْمُؤَسَّسَاتِ؟\nApa rekomendasi utama yang kamu ajukan?',
    },
  ],
}

export function buildLocalTutorReply(
  scenario: ScenarioId,
  turnIndex: number,
  gender: TutorGender
): StructuredTutorReply {
  const lesson = CALL_SCENARIOS.find((item) => item.id === scenario)
  if (lesson?.conversation) {
    const turn = lesson.conversation[turnIndex + 1]
    if (turn) {
      return { ...turn, tip: turn.tip ?? '', fullText: `${turn.arabic}\n${turn.indonesian}` }
    }
    const arabic = 'شُكْرًا عَلَى الْحِوَارِ! يُمْكِنُكَ مُرَاجَعَةُ إِجَابَاتِكَ أَوِ الِانْتِقَالُ إِلَى الدَّرْسِ التَّالِي.'
    const indonesian = 'Terima kasih sudah berlatih! Tinjau jawabanmu, ulangi percakapan, atau lanjut ke pelajaran berikutnya.'
    return { arabic, latin: 'Syukran ‘alal-hiwaar! Yumkinuka muraaja‘atu ijaabaatika awil-intiqaalu ilad-darsit-taalii.', indonesian,
      tip: `${requiredTurns(lesson)} giliran latihan telah dilalui. Mode simulasi memakai pertanyaan terstruktur dan tidak menilai kebenaran jawabanmu.`,
      fullText: `${arabic}\n${indonesian}` }
  }
  const list = BANK[scenario] ?? BANK.taaruf!
  const base = list[turnIndex % list.length]
  if (gender === 'female' && scenario === 'taaruf' && turnIndex === 0) {
    return {
      ...base,
      arabic: 'تَشَرَّفْتُ بِمَعْرِفَتِكَ! أَنَا سَلْمَى. مَاذَا تَفْعَلُ فِي الصَّبَاحِ عَادَةً؟',
      latin: 'Tasyarraftu bima‘rifatika! Anaa Salmaa. Maadzaa taf‘alu fish-shabaahi ‘aadatan?',
      indonesian: 'Senang berkenalan! Aku Salma. Apa yang biasanya kamu lakukan di pagi hari?',
      fullText: 'تَشَرَّفْتُ بِمَعْرِفَتِكَ! أَنَا سَلْمَى. مَاذَا تَفْعَلُ فِي الصَّبَاحِ عَادَةً؟\nSenang berkenalan! Aku Salma. Apa yang biasanya kamu lakukan di pagi hari?',
    }
  }
  return base
}
