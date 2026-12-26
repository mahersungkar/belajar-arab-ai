import type { SpeakingTopic } from './types'

export const BEGINNER_TOPICS: SpeakingTopic[] = [
  {
    id: 'taaruf-diri',
    category: 'taaruf',
    level: 'A1',
    title: 'Salam & Perkenalan Diri',
    arabPrompt: 'السَّلَامُ عَلَيْكُمْ! مَا اسْمُكَ؟ وَمِنْ أَيْنَ أَنْتَ؟',
    latinPrompt: 'Assalaamu ‘alaykum! Masmuka? Wa min ayna anta?',
    idPrompt: 'Ucapkan salam, sebutkan namamu, asal kota, dan alasan singkat belajar bahasa Arab.',
    durationSeconds: 45,
    hints: [
      { arab: 'اِسْمِي', latin: 'ismii', arti: 'nama saya' },
      { arab: 'أَنَا مِنْ إِنْدُونِيسِيَا', latin: 'anaa min Induuniisiyaa', arti: 'saya dari Indonesia' },
      { arab: 'تَشَرَّفْنَا', latin: 'tasyarrafnaa', arti: 'senang berkenalan' },
    ],
    sampleTranscript:
      'السَّلَامُ عَلَيْكُمْ، اِسْمِي رَاشِد. أَنَا مِنْ جَاكَرْتَا فِي إِنْدُونِيسِيَا. أَنَا طَالِبٌ وَأَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ كُلَّ يَوْمٍ بِحَمَاسٍ.',
  },
  {
    id: 'angka-waktu',
    category: 'sehari-hari',
    level: 'A1',
    title: 'Angka, Hari & Jam Sederhana',
    arabPrompt: 'كَمِ السَّاعَةُ الْآنَ؟ وَمَا هُوَ يَوْمُكَ الْمُفَضَّلُ فِي الْأُسْبُوعِ؟',
    latinPrompt: 'Kamis-saa‘atul-aan? Wa maa huwa yawmukal-mufadhdhal fil-usbuu‘?',
    idPrompt: 'Sebutkan jam saat ini, hari favoritmu dalam sepekan, dan aktivitas singkatmu hari ini.',
    durationSeconds: 45,
    hints: [
      { arab: 'السَّاعَةُ السَّابِعَةُ', latin: 'as-saa‘atus-saabi‘ah', arti: 'jam tujuh' },
      { arab: 'يَوْمُ الْجُمُعَةِ', latin: 'yawmul-jumu‘ah', arti: 'hari Jumat' },
      { arab: 'فِي الصَّبَاحِ', latin: 'fish-shabaah', arti: 'di pagi hari' },
    ],
    sampleTranscript:
      'السَّاعَةُ الْآنَ الثَّامِنَةُ صَبَاحًا. يَوْمِي الْمُفَضَّلُ هُوَ يَوْمُ الْجُمُعَةِ لِأَنَّنِي أَذْهَبُ إِلَى الْمَسْجِدِ وَأَجْتَمِعُ مَعَ أُسْرَتِي.',
  },
  {
    id: 'keluarga-rumah',
    category: 'taaruf',
    level: 'A1',
    title: 'Keluarga & Tempat Tinggal',
    arabPrompt: 'كَمْ فَرْدًا فِي أُسْرَتِكَ وَأَيْنَ تَسْكُنُونَ؟',
    latinPrompt: 'Kam fardan fii usratika wa ayna taskunuun?',
    idPrompt: 'Sebutkan anggota keluargamu, di mana kalian tinggal, dan suasana rumah kalian.',
    durationSeconds: 50,
    hints: [
      { arab: 'أَبِي وَأُمِّي', latin: 'abii wa ummii', arti: 'ayah dan ibuku' },
      { arab: 'أُسْرَتِي سَعِيدَةٌ', latin: 'usratii sa‘iidah', arti: 'keluargaku bahagia' },
      { arab: 'بَيْتٌ هَادِئٌ', latin: 'baytun haadi’', arti: 'rumah yang tenang' },
    ],
    sampleTranscript:
      'فِي أُسْرَتِي خَمْسَةُ أَفْرَادٍ: أَبِي وَأُمِّي وَأَخِي وَأُخْتِي وَأَنَا. نَسْكُنُ فِي بَيْتٍ جَمِيلٍ وَهَادِئٍ فِي بَانْدُونْج.',
  },
  {
    id: 'hobi-kesukaan',
    category: 'sehari-hari',
    level: 'A1',
    title: 'Benda & Hobi Sederhana',
    arabPrompt: 'مَا هِوَايَتُكَ الْمُفَضَّلَةُ فِي وَقْتِ الْفَرَاغِ؟',
    latinPrompt: 'Maa hiwaayatukal-mufadhdhalatu fii waqtil-faraagh?',
    idPrompt: 'Ceritakan satu atau dua hobi yang paling sering kamu lakukan saat waktu luang.',
    durationSeconds: 50,
    hints: [
      { arab: 'أُحِبُّ الْقِرَاءَةَ', latin: 'uhibbul-qiraa’ah', arti: 'saya suka membaca' },
      { arab: 'الرِّيَاضَةُ', latin: 'ar-riyaadhah', arti: 'olahraga' },
      { arab: 'فِي وَقْتِ الْفَرَاغِ', latin: 'fii waqtil-faraagh', arti: 'di waktu luang' },
    ],
    sampleTranscript:
      'فِي وَقْتِ الْفَرَاغِ أُحِبُّ قِرَاءَةَ الْكُتُبِ الْعَرَبِيَّةِ وَمُمَارَسَةَ الرِّيَاضَةِ فِي الْحَدِيقَةِ مَعَ أَصْدِقَائِي.',
  },
  {
    id: 'rutinitas-pagi',
    category: 'sehari-hari',
    level: 'A2',
    title: 'Rutinitas Pagi Hari',
    arabPrompt: 'مَاذَا تَفْعَلُ فِي الصَّبَاحِ بَعْدَ الِاسْتِيقَاظِ؟',
    latinPrompt: 'Maadzaa taf‘alu fish-shabaahi ba‘dal-istiiqaazh?',
    idPrompt: 'Jelaskan kebiasaanmu sejak bangun tidur sampai berangkat kerja atau belajar.',
    durationSeconds: 60,
    hints: [
      { arab: 'أَسْتَيْقِظُ مُبَكِّرًا', latin: 'astayqizhu mubakkiran', arti: 'saya bangun pagi' },
      { arab: 'أَتَنَاوَلُ الْفَطُورَ', latin: 'atanaawalul-fathuur', arti: 'saya sarapan' },
      { arab: 'بَعْدَ ذٰلِكَ', latin: 'ba‘da dzaalika', arti: 'setelah itu' },
    ],
    sampleTranscript:
      'أَسْتَيْقِظُ فِي السَّاعَةِ الْخَامِسَةِ صَبَاحًا. أُصَلِّي الْفَجْرَ ثُمَّ أَقْرَأُ قَلِيلًا مِنَ الْقُرْآنِ. بَعْدَ ذَلِكَ أَتَنَاوَلُ الْفَطُورَ وَأَذْهَبُ إِلَى الْعَمَلِ.',
  },
  {
    id: 'di-kafe',
    category: 'sehari-hari',
    level: 'A2',
    title: 'Makanan & Memesan di Kafe',
    arabPrompt: 'مَا هُوَ طَعَامُكَ أَوْ شَرَابُكَ الْمُفَضَّلُ وَلِمَاذَا؟',
    latinPrompt: 'Maa huwa tha‘aamuka aw syaraabukal-mufadhdhal wa limaadzaa?',
    idPrompt: 'Ceritakan makanan atau minuman kesukaanmu, rasanya, dan kapan kamu menikmatinya.',
    durationSeconds: 60,
    hints: [
      { arab: 'قَهْوَةٌ عَرَبِيَّةٌ', latin: 'qahwatun ‘arabiyyah', arti: 'kopi Arab' },
      { arab: 'لَذِيذٌ جِدًّا', latin: 'ladziidzun jiddan', arti: 'sangat lezat' },
      { arab: 'مِنْ فَضْلِكَ', latin: 'min fadhlika', arti: 'tolong / silakan' },
    ],
    sampleTranscript:
      'طَعَامِي الْمُفَضَّلُ هُوَ الأَرُزُّ الْمَقْلِيُّ لِأَنَّهُ لَذِيذٌ جِدًّا. وَأُحِبُّ شُرْبَ الْقَهْوَةِ الْعَرَبِيَّةِ السَّاخِنَةِ فِي الْمَسَاءِ مَعَ عَائِلَتِي.',
  },
  {
    id: 'belanja-pasar',
    category: 'sehari-hari',
    level: 'A2',
    title: 'Belanja & Menawar Harga',
    arabPrompt: 'كَيْفَ تَتَحَدَّثُ مَعَ الْبَائِعِ عِنْدَمَا تَشْتَرِي مَلَابِسَ أَوْ فَوَاكِهَ؟',
    latinPrompt: 'Kayfa tatahadatsu ma‘al-baa’i‘ ‘indamaa tasytarii malaabisa aw fawaakih?',
    idPrompt: 'Praktikkan percakapan menanyakan harga, warna, atau diskon saat berbelanja.',
    durationSeconds: 60,
    hints: [
      { arab: 'بِكَمْ هَذَا؟', latin: 'bikam haadzaa?', arti: 'berapa harga ini?' },
      { arab: 'هَلْ هُنَاكَ تَخْفِيضٌ؟', latin: 'hal hunaaka takhfiidh?', arti: 'apakah ada diskon?' },
      { arab: 'مُنَاسِبٌ جِدًّا', latin: 'munaasibun jiddan', arti: 'sangat cocok' },
    ],
    sampleTranscript:
      'السَّلَامُ عَلَيْكُمْ، بِكَمْ هَذَا الْقَمِيصُ الْأَبْيَضُ؟ هَلْ هُنَاكَ تَخْفِيضٌ إِذَا اشْتَرَيْتُ اثْنَيْنِ؟ السِّعْرُ مُنَاسِبٌ، شُكْرًا لَكَ.',
  },
  {
    id: 'arah-transportasi',
    category: 'umrah',
    level: 'A2',
    title: 'Menanyakan Arah & Transportasi',
    arabPrompt: 'تَخَيَّلْ أَنَّكَ تَسْأَلُ عَنْ مَوْقِعِ الْمَسْجِدِ أَوْ مَحَطَّةِ الْقِطَارِ.',
    latinPrompt: 'Takhayyal annaka tas’alu ‘an mawqi‘il-masjidi aw mahaththatil-qithaar.',
    idPrompt: 'Tanyakan arah jalan menuju tempat tujuan dan transportasi yang paling cepat.',
    durationSeconds: 60,
    hints: [
      { arab: 'مِنْ أَيِّ اتِّجَاهٍ؟', latin: 'min ayyittijaah?', arti: 'dari arah mana?' },
      { arab: 'عَلَى الْيَمِينِ', latin: '‘alal-yamiin', arti: 'di sebelah kanan' },
      { arab: 'قَرِيبٌ مِنَ الْمَحَطَّةِ', latin: 'qariibun minal-mahaththah', arti: 'dekat stasiun' },
    ],
    sampleTranscript:
      'عَفْوًا يَا أَخِي، أَيْنَ مَحَطَّةُ الْقِطَارِ؟ هَلْ أَمْشِي مُبَاشَرَةً ثُمَّ أَتَّجِهُ إِلَى الْيَمِينِ؟ شُكْرًا جَزِيلًا عَلَى مُسَاعَدَتِكَ.',
  },
]
