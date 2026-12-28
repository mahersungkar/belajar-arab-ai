const curriculum = [
 {
  "n": 1,
  "title": "Salam & Perkenalan Diri",
  "level": "A1",
  "id": "taaruf-diri",
  "hints": [
   {
    "arab": "اِسْمِي",
    "latin": "ismii",
    "arti": "nama saya"
   },
   {
    "arab": "أَنَا مِنْ إِنْدُونِيسِيَا",
    "latin": "anaa min Induuniisiyaa",
    "arti": "saya dari Indonesia"
   },
   {
    "arab": "تَشَرَّفْنَا",
    "latin": "tasyarrafnaa",
    "arti": "senang berkenalan"
   }
  ],
  "questions": [
   [
    "مَا اسْمُكَ؟",
    "Siapa namamu?"
   ],
   [
    "مِنْ أَيْنَ أَنْتَ؟",
    "Kamu berasal dari mana?"
   ],
   [
    "لِمَاذَا تَتَعَلَّمُ الْعَرَبِيَّةَ؟",
    "Mengapa kamu belajar bahasa Arab?"
   ]
  ],
  "arabPrompt": "السَّلَامُ عَلَيْكُمْ! مَا اسْمُكَ؟ وَمِنْ أَيْنَ أَنْتَ؟",
  "latinPrompt": "Assalaamu ‘alaykum! Masmuka? Wa min ayna anta?",
  "idPrompt": "Ucapkan salam, sebutkan namamu, asal kota, dan alasan singkat belajar bahasa Arab.",
  "model": [
   "السَّلَامُ عَلَيْكُمْ، اِسْمِي رَاشِد.",
   "أَنَا مِنْ جَاكَرْتَا فِي إِنْدُونِيسِيَا.",
   "أَنَا طَالِبٌ وَأَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ كُلَّ يَوْمٍ بِحَمَاسٍ."
  ],
  "short": "مَا اسْمُكَ؟",
  "patterns": [
   [
    "اِسْمِي رَاشِدٌ",
    "Nama saya Rasyid"
   ],
   [
    "أَنَا مِنْ إِنْدُونِيسِيَا",
    "saya dari Indonesia"
   ]
  ],
  "twister": "سَارَ سَامِي مَعَ شَادِي فِي شَارِعٍ شَاسِعٍ"
 },
 {
  "n": 2,
  "title": "Angka, Hari & Jam Sederhana",
  "level": "A1",
  "id": "angka-waktu",
  "hints": [
   {
    "arab": "السَّاعَةُ السَّابِعَةُ",
    "latin": "as-saa‘atus-saabi‘ah",
    "arti": "jam tujuh"
   },
   {
    "arab": "يَوْمُ الْجُمُعَةِ",
    "latin": "yawmul-jumu‘ah",
    "arti": "hari Jumat"
   },
   {
    "arab": "فِي الصَّبَاحِ",
    "latin": "fish-shabaah",
    "arti": "di pagi hari"
   }
  ],
  "questions": [
   [
    "كَمِ السَّاعَةُ الْآنَ؟",
    "Pukul berapa sekarang?"
   ],
   [
    "مَا يَوْمُكَ الْمُفَضَّلُ؟",
    "Apa hari favoritmu?"
   ],
   [
    "مَاذَا تَفْعَلُ الْيَوْمَ؟",
    "Apa kegiatanmu hari ini?"
   ]
  ],
  "arabPrompt": "كَمِ السَّاعَةُ الْآنَ؟ وَمَا هُوَ يَوْمُكَ الْمُفَضَّلُ فِي الْأُسْبُوعِ؟",
  "latinPrompt": "Kamis-saa‘atul-aan? Wa maa huwa yawmukal-mufadhdhal fil-usbuu‘?",
  "idPrompt": "Sebutkan jam saat ini, hari favoritmu dalam sepekan, dan aktivitas singkatmu hari ini.",
  "model": [
   "السَّاعَةُ الْآنَ الثَّامِنَةُ صَبَاحًا.",
   "يَوْمِي الْمُفَضَّلُ هُوَ يَوْمُ الْجُمُعَةِ لِأَنَّنِي أَذْهَبُ إِلَى الْمَسْجِدِ وَأَجْتَمِعُ مَعَ أُسْرَتِي."
  ],
  "short": "كَمِ السَّاعَةُ؟",
  "patterns": [
   [
    "السَّاعَةُ السَّابِعَةُ",
    "jam tujuh"
   ],
   [
    "يَوْمُ الْجُمُعَةِ",
    "hari Jumat"
   ]
  ],
  "twister": "سَبْعُ سَاعَاتٍ وَسَبْعُ ثَوَانٍ"
 },
 {
  "n": 3,
  "title": "Keluarga & Tempat Tinggal",
  "level": "A1",
  "id": "keluarga-rumah",
  "hints": [
   {
    "arab": "أَبِي وَأُمِّي",
    "latin": "abii wa ummii",
    "arti": "ayah dan ibuku"
   },
   {
    "arab": "أُسْرَتِي سَعِيدَةٌ",
    "latin": "usratii sa‘iidah",
    "arti": "keluargaku bahagia"
   },
   {
    "arab": "بَيْتٌ هَادِئٌ",
    "latin": "baytun haadi’",
    "arti": "rumah yang tenang"
   }
  ],
  "questions": [
   [
    "كَمْ فَرْدًا فِي أُسْرَتِكَ؟",
    "Berapa anggota keluargamu?"
   ],
   [
    "أَيْنَ تَسْكُنُونَ؟",
    "Di mana kalian tinggal?"
   ],
   [
    "كَيْفَ هُوَ بَيْتُكَ؟",
    "Seperti apa rumahmu?"
   ]
  ],
  "arabPrompt": "كَمْ فَرْدًا فِي أُسْرَتِكَ وَأَيْنَ تَسْكُنُونَ؟",
  "latinPrompt": "Kam fardan fii usratika wa ayna taskunuun?",
  "idPrompt": "Sebutkan anggota keluargamu, di mana kalian tinggal, dan suasana rumah kalian.",
  "model": [
   "فِي أُسْرَتِي خَمْسَةُ أَفْرَادٍ: أَبِي وَأُمِّي وَأَخِي وَأُخْتِي وَأَنَا.",
   "نَسْكُنُ فِي بَيْتٍ جَمِيلٍ وَهَادِئٍ فِي بَانْدُونْج."
  ],
  "short": "أَيْنَ تَسْكُنُ؟",
  "patterns": [
   [
    "أَبِي وَأُمِّي",
    "ayah dan ibuku"
   ],
   [
    "أُسْرَتِي سَعِيدَةٌ",
    "keluargaku bahagia"
   ]
  ],
  "twister": "سَكَنَ سَعِيدٌ مَعَ سِتَّةِ إِخْوَةٍ"
 },
 {
  "n": 4,
  "title": "Benda & Hobi Sederhana",
  "level": "A1",
  "id": "hobi-kesukaan",
  "hints": [
   {
    "arab": "أُحِبُّ الْقِرَاءَةَ",
    "latin": "uhibbul-qiraa’ah",
    "arti": "saya suka membaca"
   },
   {
    "arab": "الرِّيَاضَةُ",
    "latin": "ar-riyaadhah",
    "arti": "olahraga"
   },
   {
    "arab": "فِي وَقْتِ الْفَرَاغِ",
    "latin": "fii waqtil-faraagh",
    "arti": "di waktu luang"
   }
  ],
  "questions": [
   [
    "مَا هِوَايَتُكَ؟",
    "Apa hobimu?"
   ],
   [
    "مَتَى تُمَارِسُ هِوَايَتَكَ؟",
    "Kapan kamu melakukan hobimu?"
   ],
   [
    "مَعَ مَنْ تُمَارِسُهَا؟",
    "Dengan siapa kamu melakukannya?"
   ]
  ],
  "arabPrompt": "مَا هِوَايَتُكَ الْمُفَضَّلَةُ فِي وَقْتِ الْفَرَاغِ؟",
  "latinPrompt": "Maa hiwaayatukal-mufadhdhalatu fii waqtil-faraagh?",
  "idPrompt": "Ceritakan satu atau dua hobi yang paling sering kamu lakukan saat waktu luang.",
  "model": [
   "فِي وَقْتِ الْفَرَاغِ أُحِبُّ قِرَاءَةَ الْكُتُبِ الْعَرَبِيَّةِ",
   "وَمُمَارَسَةَ الرِّيَاضَةِ فِي الْحَدِيقَةِ مَعَ أَصْدِقَائِي."
  ],
  "short": "مَا هِوَايَتُكَ؟",
  "patterns": [
   [
    "أُحِبُّ الْقِرَاءَةَ",
    "saya suka membaca"
   ],
   [
    "فِي وَقْتِ الْفَرَاغِ",
    "di waktu luang"
   ]
  ],
  "twister": "قَرَأَ قَاسِمٌ قِصَّةً قَصِيرَةً"
 },
 {
  "n": 5,
  "title": "Film Apa yang Kamu Suka?",
  "level": "A1",
  "id": "film-favorit",
  "hints": [
   {
    "arab": "أُحِبُّ أَفْلَامَ الْمُغَامَرَاتِ.",
    "latin": "Uhibbu aflaamal-mughaamaraat.",
    "arti": "Aku suka film petualangan."
   },
   {
    "arab": "فِلْمِي الْمُفَضَّلُ هُوَ الْأَسَدُ الْمَلِكُ.",
    "latin": "Filmiyal-mufadhdhalu huwal-asadul-malik.",
    "arti": "Film favoritku The Lion King."
   },
   {
    "arab": "أُشَاهِدُ الْأَفْلَامَ مَعَ أُسْرَتِي.",
    "latin": "Usyaahidul-aflaama ma‘a usratii.",
    "arti": "Aku menonton film bersama keluarga."
   }
  ],
  "questions": [
   [
    "أَهْلًا! أُحِبُّ الْأَفْلَامَ. مَا نَوْعُ الْأَفْلَامِ الَّذِي تُحِبُّهُ؟",
    "Halo! Aku suka film. Jenis film apa yang kamu suka?",
    "Ahlan! Uhibbul-aflaam. Maa naw‘ul-aflaamil-ladzii tuhibbuh?"
   ],
   [
    "مَا اسْمُ فِلْمِكَ الْمُفَضَّلِ؟",
    "Apa judul film favoritmu?",
    "Masmu filmikal-mufadhdhal?"
   ],
   [
    "مَعَ مَنْ تُشَاهِدُ الْأَفْلَامَ؟",
    "Dengan siapa kamu menonton film?",
    "Ma‘a man tusyaahidul-aflaam?"
   ]
  ],
  "arabPrompt": "أَهْلًا! أُحِبُّ الْأَفْلَامَ. مَا نَوْعُ الْأَفْلَامِ الَّذِي تُحِبُّهُ؟",
  "latinPrompt": "Ahlan! Uhibbul-aflaam. Maa naw‘ul-aflaamil-ladzii tuhibbuh?",
  "idPrompt": "Kamu berkenalan dengan teman di klub film. Sebutkan jenis film, satu judul favorit, dan teman menontonmu. Jawab satu kalimat pendek setiap giliran.",
  "model": [
   "أُحِبُّ أَفْلَامَ الْمُغَامَرَاتِ.",
   "فِلْمِي الْمُفَضَّلُ هُوَ الْأَسَدُ الْمَلِكُ.",
   "أُشَاهِدُ الْأَفْلَامَ مَعَ أُسْرَتِي."
  ],
  "short": "مَا فِيلْمُكَ الْمُفَضَّلُ؟",
  "patterns": [
   [
    "أُحِبُّ أَفْلَامَ الْمُغَامَرَاتِ.",
    "Aku suka film petualangan."
   ],
   [
    "فِلْمِي الْمُفَضَّلُ هُوَ الْأَسَدُ الْمَلِكُ.",
    "Film favoritku The Lion King."
   ]
  ],
  "twister": "شَاهَدَ شَاكِرٌ شَرِيطًا شَيِّقًا"
 },
 {
  "n": 6,
  "title": "Sarapan Bersama Teman",
  "level": "A1",
  "id": "sarapan",
  "hints": [
   {
    "arab": "آكُلُ الْخُبْزَ وَالْبَيْضَ.",
    "latin": "Aakulul-khubza wal-baydh.",
    "arti": "Aku makan roti dan telur."
   },
   {
    "arab": "أُحِبُّ الْحَلِيبَ.",
    "latin": "Uhibbul-haliib.",
    "arti": "Aku suka susu."
   },
   {
    "arab": "مَاذَا تُحِبُّ أَنْ تَأْكُلَ؟",
    "latin": "Maadzaa tuhibbu an ta’kul?",
    "arti": "Apa yang kamu suka makan?"
   }
  ],
  "questions": [
   [
    "صَبَاحُ الْخَيْرِ! مَاذَا تَأْكُلُ فِي الْفَطُورِ؟",
    "Selamat pagi! Apa yang kamu makan untuk sarapan?",
    "Shabaahul-khayr! Maadzaa ta’kulu fil-fathuur?"
   ],
   [
    "هَلْ تُحِبُّ الشَّايَ أَمِ الْحَلِيبَ؟",
    "Kamu suka teh atau susu?",
    "Hal tuhibbusy-syaaya amil-haliib?"
   ],
   [
    "هَلْ عِنْدَكَ سُؤَالٌ لِي عَنِ الْفَطُورِ؟",
    "Ada pertanyaan untukku tentang sarapan?",
    "Hal ‘indaka su’aalun lii ‘anil-fathuur?"
   ]
  ],
  "arabPrompt": "صَبَاحُ الْخَيْرِ! مَاذَا تَأْكُلُ فِي الْفَطُورِ؟",
  "latinPrompt": "Shabaahul-khayr! Maadzaa ta’kulu fil-fathuur?",
  "idPrompt": "Tutor menjadi teman sarapanmu. Sebutkan makanan dan minuman yang disukai, lalu tanyakan kesukaannya.",
  "model": [
   "آكُلُ الْخُبْزَ وَالْبَيْضَ.",
   "أُحِبُّ الْحَلِيبَ.",
   "مَاذَا تُحِبُّ أَنْ تَأْكُلَ؟"
  ],
  "short": "مَاذَا تَأْكُلُ؟",
  "patterns": [
   [
    "آكُلُ الْخُبْزَ وَالْبَيْضَ.",
    "Aku makan roti dan telur."
   ],
   [
    "أُحِبُّ الْحَلِيبَ.",
    "Aku suka susu."
   ]
  ],
  "twister": "فَطَرَ فَادِي مَعَ فَهْدٍ فِي الْفِنَاءِ"
 },
 {
  "n": 7,
  "title": "Meminjam Alat Tulis",
  "level": "A1",
  "id": "benda-kelas",
  "hints": [
   {
    "arab": "نَعَمْ، أَحْتَاجُ إِلَى قَلَمٍ.",
    "latin": "Na‘am, ahtaaju ilaa qalam.",
    "arti": "Ya, aku membutuhkan pena."
   },
   {
    "arab": "أُرِيدُ قَلَمًا أَزْرَقَ.",
    "latin": "Uriidu qalaman azraq.",
    "arti": "Aku mau pena biru."
   },
   {
    "arab": "شُكْرًا جَزِيلًا لَكَ.",
    "latin": "Syukran jaziilan lak.",
    "arti": "Terima kasih banyak."
   }
  ],
  "questions": [
   [
    "أَهْلًا! هَلْ تَحْتَاجُ إِلَى قَلَمٍ؟",
    "Halo! Kamu membutuhkan pena?",
    "Ahlan! Hal tahtaaju ilaa qalam?"
   ],
   [
    "أَتُرِيدُ قَلَمًا أَزْرَقَ أَمْ أَسْوَدَ؟",
    "Mau pena biru atau hitam?",
    "Aturiidu qalaman azraqa am aswad?"
   ],
   [
    "تَفَضَّلْ، هَذَا الْقَلَمُ لَكَ. مَاذَا تَقُولُ؟",
    "Silakan, pena ini untukmu. Apa yang kamu ucapkan?",
    "Tafadhdhal, haadzal-qalamu lak. Maadzaa taquul?"
   ]
  ],
  "arabPrompt": "أَهْلًا! هَلْ تَحْتَاجُ إِلَى قَلَمٍ؟",
  "latinPrompt": "Ahlan! Hal tahtaaju ilaa qalam?",
  "idPrompt": "Kamu lupa membawa alat tulis. Tutor adalah teman sekelas. Minta pena, sebutkan warnanya, lalu ucapkan terima kasih.",
  "model": [
   "نَعَمْ، أَحْتَاجُ إِلَى قَلَمٍ.",
   "أُرِيدُ قَلَمًا أَزْرَقَ.",
   "شُكْرًا جَزِيلًا لَكَ."
  ],
  "short": "هَلْ عِنْدَكَ قَلَمٌ؟",
  "patterns": [
   [
    "نَعَمْ، أَحْتَاجُ إِلَى قَلَمٍ.",
    "Ya, aku membutuhkan pena."
   ],
   [
    "أُرِيدُ قَلَمًا أَزْرَقَ.",
    "Aku mau pena biru."
   ]
  ],
  "twister": "قَلَمُ قَاسِمٍ قُرْبَ قَلَمِ كَرِيمٍ"
 },
 {
  "n": 8,
  "title": "Kenalan dengan Hewan Peliharaan",
  "level": "A1",
  "id": "hewan-peliharaan",
  "hints": [
   {
    "arab": "عِنْدِي قِطٌّ.",
    "latin": "‘Indii qithth.",
    "arti": "Aku punya kucing jantan."
   },
   {
    "arab": "اِسْمُهُ مِيمِي.",
    "latin": "Ismuhu Miimii.",
    "arti": "Namanya Mimi."
   },
   {
    "arab": "لَوْنُهُ أَبْيَضُ.",
    "latin": "Lawnuhu abyadh.",
    "arti": "Warnanya putih."
   }
  ],
  "questions": [
   [
    "عِنْدِي قِطَّةٌ. هَلْ عِنْدَكَ حَيَوَانٌ فِي الْبَيْتِ؟",
    "Aku punya kucing. Kamu punya hewan di rumah?",
    "‘Indii qiththah. Hal ‘indaka hayawaanun fil-bayt?"
   ],
   [
    "مَا اسْمُهُ؟",
    "Siapa namanya?",
    "Maa ismuh?"
   ],
   [
    "مَا لَوْنُهُ؟",
    "Apa warnanya?",
    "Maa lawnuh?"
   ]
  ],
  "arabPrompt": "عِنْدِي قِطَّةٌ. هَلْ عِنْدَكَ حَيَوَانٌ فِي الْبَيْتِ؟",
  "latinPrompt": "‘Indii qiththah. Hal ‘indaka hayawaanun fil-bayt?",
  "idPrompt": "Tutor mengajak bicara tentang hewan di rumah. Sebutkan jenis hewan, nama, dan warnanya. Boleh memakai hewan imajinasi.",
  "model": [
   "عِنْدِي قِطٌّ.",
   "اِسْمُهُ مِيمِي.",
   "لَوْنُهُ أَبْيَضُ."
  ],
  "short": "عِنْدِي قِطَّةٌ",
  "patterns": [
   [
    "عِنْدِي قِطٌّ.",
    "Aku punya kucing jantan."
   ],
   [
    "اِسْمُهُ مِيمِي.",
    "Namanya Mimi."
   ]
  ],
  "twister": "قِطَّةُ قَمَرَ تَقْفِزُ قُرْبَ الْقَفَصِ"
 },
 {
  "n": 9,
  "title": "Cuaca & Rencana Sederhana",
  "level": "A1",
  "id": "cuaca-hari-ini",
  "hints": [
   {
    "arab": "الْجَوُّ حَارٌّ الْيَوْمَ.",
    "latin": "Al-jawwu haarrun al-yawm.",
    "arti": "Hari ini cuacanya panas."
   },
   {
    "arab": "نَعَمْ، أُحِبُّ الْجَوَّ الْبَارِدَ.",
    "latin": "Na‘am, uhibbul-jawwal-baarid.",
    "arti": "Ya, aku suka cuaca dingin."
   },
   {
    "arab": "أَذْهَبُ إِلَى الْحَدِيقَةِ.",
    "latin": "Adzhabu ilal-hadiiqah.",
    "arti": "Aku pergi ke taman."
   }
  ],
  "questions": [
   [
    "كَيْفَ الْجَوُّ عِنْدَكَ الْيَوْمَ؟",
    "Bagaimana cuaca di tempatmu hari ini?",
    "Kayfal-jawwu ‘indakal-yawm?"
   ],
   [
    "هَلْ تُحِبُّ الْجَوَّ الْبَارِدَ؟",
    "Apakah kamu suka cuaca dingin?",
    "Hal tuhibbul-jawwal-baarid?"
   ],
   [
    "إِلَى أَيْنَ تَذْهَبُ الْيَوْمَ؟",
    "Ke mana kamu pergi hari ini?",
    "Ilaa ayna tadzhabul-yawm?"
   ]
  ],
  "arabPrompt": "كَيْفَ الْجَوُّ عِنْدَكَ الْيَوْمَ؟",
  "latinPrompt": "Kayfal-jawwu ‘indakal-yawm?",
  "idPrompt": "Kamu hendak keluar rumah. Bicarakan cuaca, cuaca favorit, dan tujuan hari ini dengan temanmu.",
  "model": [
   "الْجَوُّ حَارٌّ الْيَوْمَ.",
   "نَعَمْ، أُحِبُّ الْجَوَّ الْبَارِدَ.",
   "أَذْهَبُ إِلَى الْحَدِيقَةِ."
  ],
  "short": "كَيْفَ الْجَوُّ؟",
  "patterns": [
   [
    "الْجَوُّ حَارٌّ الْيَوْمَ.",
    "Hari ini cuacanya panas."
   ],
   [
    "نَعَمْ، أُحِبُّ الْجَوَّ الْبَارِدَ.",
    "Ya, aku suka cuaca dingin."
   ]
  ],
  "twister": "شَمْسُ الشِّتَاءِ تُشْرِقُ شَرْقًا"
 },
 {
  "n": 10,
  "title": "Warna Kesukaan",
  "level": "A1",
  "id": "warna-favorit",
  "hints": [
   {
    "arab": "لَوْنِي الْمُفَضَّلُ أَخْضَرُ.",
    "latin": "Lawniyal-mufadhdhalu akhdhar.",
    "arti": "Warna favoritku hijau."
   },
   {
    "arab": "قَمِيصِي أَبْيَضُ.",
    "latin": "Qamiishii abyadh.",
    "arti": "Kemejaku putih."
   },
   {
    "arab": "لَا، أُحِبُّ الْأَزْرَقَ.",
    "latin": "Laa, uhibbul-azraq.",
    "arti": "Tidak, aku suka biru."
   }
  ],
  "questions": [
   [
    "مَا لَوْنُكَ الْمُفَضَّلُ؟",
    "Apa warna favoritmu?",
    "Maa lawnukal-mufadhdhal?"
   ],
   [
    "مَا لَوْنُ قَمِيصِكَ الْيَوْمَ؟",
    "Apa warna kemejamu hari ini?",
    "Maa lawnu qamiishikal-yawm?"
   ],
   [
    "هَلْ تُحِبُّ اللَّوْنَ الْأَحْمَرَ؟",
    "Apakah kamu suka warna merah?",
    "Hal tuhibbul-lawnal-ahmar?"
   ]
  ],
  "arabPrompt": "مَا لَوْنُكَ الْمُفَضَّلُ؟",
  "latinPrompt": "Maa lawnukal-mufadhdhal?",
  "idPrompt": "Teman barumu ingin memilihkan hadiah. Sebutkan warna kesukaanmu dan warna bajumu.",
  "model": [
   "لَوْنِي الْمُفَضَّلُ أَخْضَرُ.",
   "قَمِيصِي أَبْيَضُ.",
   "لَا، أُحِبُّ الْأَزْرَقَ."
  ],
  "short": "مَا لَوْنُكَ الْمُفَضَّلُ؟",
  "patterns": [
   [
    "لَوْنِي الْمُفَضَّلُ أَخْضَرُ.",
    "Warna favoritku hijau."
   ],
   [
    "قَمِيصِي أَبْيَضُ.",
    "Kemejaku putih."
   ]
  ],
  "twister": "لَوَّنَ لُؤَيٌّ لَوْحَةً بِلَوْنِ اللَّيْمُونِ"
 },
 {
  "n": 11,
  "title": "Aku Sakit Kepala",
  "level": "A1",
  "id": "anggota-badan",
  "hints": [
   {
    "arab": "نَعَمْ، أَنَا مَرِيضٌ قَلِيلًا.",
    "latin": "Na‘am, ana mariidhun qaliilaa.",
    "arti": "Ya, aku agak sakit."
   },
   {
    "arab": "رَأْسِي يُؤْلِمُنِي.",
    "latin": "Ra’sii yu’limunii.",
    "arti": "Kepalaku sakit."
   },
   {
    "arab": "أَحْتَاجُ إِلَى الْمَاءِ وَالرَّاحَةِ.",
    "latin": "Ahtaaju ilal-maa’i war-raahah.",
    "arti": "Aku butuh air dan istirahat."
   }
  ],
  "questions": [
   [
    "مَا بِكَ؟ هَلْ أَنْتَ مَرِيضٌ؟",
    "Ada apa? Apakah kamu sakit?",
    "Maa bik? Hal anta mariidh?"
   ],
   [
    "أَيْنَ الْأَلَمُ؟",
    "Di mana sakitnya?",
    "Aynal-alam?"
   ],
   [
    "مَاذَا تَحْتَاجُ الْآنَ؟",
    "Apa yang kamu butuhkan sekarang?",
    "Maadzaa tahtaajul-aan?"
   ]
  ],
  "arabPrompt": "مَا بِكَ؟ هَلْ أَنْتَ مَرِيضٌ؟",
  "latinPrompt": "Maa bik? Hal anta mariidh?",
  "idPrompt": "Temanmu melihat kamu lesu. Katakan bagian tubuh yang sakit dan apa yang kamu butuhkan.",
  "model": [
   "نَعَمْ، أَنَا مَرِيضٌ قَلِيلًا.",
   "رَأْسِي يُؤْلِمُنِي.",
   "أَحْتَاجُ إِلَى الْمَاءِ وَالرَّاحَةِ."
  ],
  "short": "رَأْسِي يُؤْلِمُنِي",
  "patterns": [
   [
    "نَعَمْ، أَنَا مَرِيضٌ قَلِيلًا.",
    "Ya, aku agak sakit."
   ],
   [
    "رَأْسِي يُؤْلِمُنِي.",
    "Kepalaku sakit."
   ]
  ],
  "twister": "صُدَاعٌ صَبَاحِيٌّ أَصَابَ صَالِحًا"
 },
 {
  "n": 12,
  "title": "Di Mana Kunciku?",
  "level": "A1",
  "id": "di-kamar",
  "hints": [
   {
    "arab": "الْمِفْتَاحُ عَلَى الْمَكْتَبِ.",
    "latin": "Al-miftaahu ‘alal-maktab.",
    "arti": "Kuncinya di atas meja."
   },
   {
    "arab": "الْحَقِيبَةُ تَحْتَ السَّرِيرِ.",
    "latin": "Al-haqiibatu tahtas-sariir.",
    "arti": "Tasnya di bawah tempat tidur."
   },
   {
    "arab": "فِي غُرْفَتِي سَرِيرٌ وَمَكْتَبٌ.",
    "latin": "Fii ghurfatii sariirun wa maktab.",
    "arti": "Di kamarku ada tempat tidur dan meja."
   }
  ],
  "questions": [
   [
    "أَيْنَ الْمِفْتَاحُ؟",
    "Di mana kuncinya?",
    "Aynal-miftaah?"
   ],
   [
    "وَأَيْنَ الْحَقِيبَةُ؟",
    "Lalu di mana tasnya?",
    "Wa aynal-haqiibah?"
   ],
   [
    "مَاذَا يُوجَدُ فِي غُرْفَتِكَ؟",
    "Apa saja yang ada di kamarmu?",
    "Maadzaa yuujadu fii ghurfatik?"
   ]
  ],
  "arabPrompt": "أَيْنَ الْمِفْتَاحُ؟",
  "latinPrompt": "Aynal-miftaah?",
  "idPrompt": "Kamu dan temanmu mencari barang di kamar. Sebutkan posisi benda dengan kata di, di atas, dan di bawah.",
  "model": [
   "الْمِفْتَاحُ عَلَى الْمَكْتَبِ.",
   "الْحَقِيبَةُ تَحْتَ السَّرِيرِ.",
   "فِي غُرْفَتِي سَرِيرٌ وَمَكْتَبٌ."
  ],
  "short": "أَيْنَ مِفْتَاحِي؟",
  "patterns": [
   [
    "الْمِفْتَاحُ عَلَى الْمَكْتَبِ.",
    "Kuncinya di atas meja."
   ],
   [
    "الْحَقِيبَةُ تَحْتَ السَّرِيرِ.",
    "Tasnya di bawah tempat tidur."
   ]
  ],
  "twister": "مِفْتَاحُ فَتْحِي فَوْقَ مِفْتَاحِ فَهْدٍ"
 },
 {
  "n": 13,
  "title": "Apa Pekerjaan Keluargamu?",
  "level": "A1",
  "id": "pekerjaan-ayah",
  "hints": [
   {
    "arab": "أَبِي تَاجِرٌ.",
    "latin": "Abii taajir.",
    "arti": "Ayahku pedagang."
   },
   {
    "arab": "أُمِّي مُعَلِّمَةٌ.",
    "latin": "Ummii mu‘allimah.",
    "arti": "Ibuku guru."
   },
   {
    "arab": "أُرِيدُ أَنْ أَكُونَ طَبِيبًا.",
    "latin": "Uriidu an akuuna thabiibaa.",
    "arti": "Aku ingin menjadi dokter."
   }
  ],
  "questions": [
   [
    "مَا عَمَلُ أَبِيكَ؟",
    "Apa pekerjaan ayahmu?",
    "Maa ‘amalu abiik?"
   ],
   [
    "وَمَاذَا تَعْمَلُ أُمُّكَ؟",
    "Lalu apa pekerjaan ibumu?",
    "Wa maadzaa ta‘malu ummuk?"
   ],
   [
    "مَاذَا تُرِيدُ أَنْ تَكُونَ؟",
    "Kamu ingin menjadi apa?",
    "Maadzaa turiidu an takuun?"
   ]
  ],
  "arabPrompt": "مَا عَمَلُ أَبِيكَ؟",
  "latinPrompt": "Maa ‘amalu abiik?",
  "idPrompt": "Teman sekelas bertanya tentang pekerjaan. Sebutkan pekerjaan ayah, ibu, dan cita-citamu.",
  "model": [
   "أَبِي تَاجِرٌ.",
   "أُمِّي مُعَلِّمَةٌ.",
   "أُرِيدُ أَنْ أَكُونَ طَبِيبًا."
  ],
  "short": "مَاذَا يَعْمَلُ أَبُوكَ؟",
  "patterns": [
   [
    "أَبِي تَاجِرٌ.",
    "Ayahku pedagang."
   ],
   [
    "أُمِّي مُعَلِّمَةٌ.",
    "Ibuku guru."
   ]
  ],
  "twister": "خَالُ خَالِدٍ خَيَّاطٌ خَبِيرٌ"
 },
 {
  "n": 14,
  "title": "Buah di Meja Makan",
  "level": "A1",
  "id": "buah-buahan",
  "hints": [
   {
    "arab": "أُحِبُّ الْمَوْزَ.",
    "latin": "Uhibbul-mawz.",
    "arti": "Aku suka pisang."
   },
   {
    "arab": "الْمَوْزُ حُلْوٌ وَلَذِيذٌ.",
    "latin": "Al-mawzu hulwun wa ladziidz.",
    "arti": "Pisang itu manis dan enak."
   },
   {
    "arab": "شُكْرًا، هَذَا لَطِيفٌ مِنْكَ.",
    "latin": "Syukran, haadzaa lathiifun mink.",
    "arti": "Terima kasih, kamu baik sekali."
   }
  ],
  "questions": [
   [
    "أَيَّ فَاكِهَةٍ تُحِبُّ؟",
    "Buah apa yang kamu suka?",
    "Ayya faakihatin tuhibb?"
   ],
   [
    "كَيْفَ طَعْمُ الْمَوْزِ؟",
    "Bagaimana rasa pisang?",
    "Kayfa tha‘mul-mawz?"
   ],
   [
    "تَفَضَّلْ هَذِهِ التُّفَّاحَةَ.",
    "Silakan ambil apel ini.",
    "Tafadhdhal haadzihit-tuffaahah."
   ]
  ],
  "arabPrompt": "أَيَّ فَاكِهَةٍ تُحِبُّ؟",
  "latinPrompt": "Ayya faakihatin tuhibb?",
  "idPrompt": "Tuan rumah menawarkan buah. Pilih buah, sebutkan rasanya, dan ucapkan terima kasih.",
  "model": [
   "أُحِبُّ الْمَوْزَ.",
   "الْمَوْزُ حُلْوٌ وَلَذِيذٌ.",
   "شُكْرًا، هَذَا لَطِيفٌ مِنْكَ."
  ],
  "short": "أُحِبُّ التُّفَّاحَ",
  "patterns": [
   [
    "أُحِبُّ الْمَوْزَ.",
    "Aku suka pisang."
   ],
   [
    "الْمَوْزُ حُلْوٌ وَلَذِيذٌ.",
    "Pisang itu manis dan enak."
   ]
  ],
  "twister": "تُفَّاحَةٌ تَحْتَ تِينَةٍ وَتِينَةٌ تَحْتَ تُفَّاحَةٍ"
 },
 {
  "n": 15,
  "title": "Umur & Kota Kelahiran",
  "level": "A1",
  "id": "umur-kelahiran",
  "hints": [
   {
    "arab": "عُمْرِي عِشْرُونَ سَنَةً.",
    "latin": "‘Umrii ‘isyruuna sanah.",
    "arti": "Umurku dua puluh tahun."
   },
   {
    "arab": "وُلِدْتُ فِي سُورَابَايَا.",
    "latin": "Wulidtu fii Suurabaayaa.",
    "arti": "Aku lahir di Surabaya."
   },
   {
    "arab": "أَسْكُنُ فِي جَاكَرْتَا.",
    "latin": "Askunu fii Jaakartaa.",
    "arti": "Aku tinggal di Jakarta."
   }
  ],
  "questions": [
   [
    "كَمْ عُمْرُكَ؟",
    "Berapa umurmu?",
    "Kam ‘umruk?"
   ],
   [
    "أَيْنَ وُلِدْتَ؟",
    "Di mana kamu lahir?",
    "Ayna wulidt?"
   ],
   [
    "وَأَيْنَ تَسْكُنُ الْآنَ؟",
    "Lalu di mana kamu tinggal sekarang?",
    "Wa ayna taskunul-aan?"
   ]
  ],
  "arabPrompt": "كَمْ عُمْرُكَ؟",
  "latinPrompt": "Kam ‘umruk?",
  "idPrompt": "Kamu mengisi data di kursus bahasa. Sebutkan umur, kota lahir, dan tempat tinggalmu.",
  "model": [
   "عُمْرِي عِشْرُونَ سَنَةً.",
   "وُلِدْتُ فِي سُورَابَايَا.",
   "أَسْكُنُ فِي جَاكَرْتَا."
  ],
  "short": "كَمْ عُمْرُكَ؟",
  "patterns": [
   [
    "عُمْرِي عِشْرُونَ سَنَةً.",
    "Umurku dua puluh tahun."
   ],
   [
    "وُلِدْتُ فِي سُورَابَايَا.",
    "Aku lahir di Surabaya."
   ]
  ],
  "twister": "وُلِدَ وَلِيدٌ فِي وَادٍ وَاسِعٍ"
 },
 {
  "n": 16,
  "title": "Pelajaran Kesukaan di Sekolah",
  "level": "A1",
  "id": "di-sekolah",
  "hints": [
   {
    "arab": "دَرْسِي الْمُفَضَّلُ اللُّغَةُ الْعَرَبِيَّةُ.",
    "latin": "Darsiyal-mufadhdhalul-lughatul-‘arabiyyah.",
    "arti": "Pelajaran favoritku bahasa Arab."
   },
   {
    "arab": "مُعَلِّمِي الْأُسْتَاذُ أَحْمَدُ.",
    "latin": "Mu‘allimiyal-ustaadzu Ahmad.",
    "arti": "Guruku Ustadz Ahmad."
   },
   {
    "arab": "الدَّرْسُ فِي السَّاعَةِ الثَّامِنَةِ.",
    "latin": "Ad-darsu fis-saa‘atits-tsaaminah.",
    "arti": "Pelajarannya pukul delapan."
   }
  ],
  "questions": [
   [
    "مَا دَرْسُكَ الْمُفَضَّلُ؟",
    "Apa pelajaran favoritmu?",
    "Maa darsukal-mufadhdhal?"
   ],
   [
    "مَنْ مُعَلِّمُكَ؟",
    "Siapa gurumu?",
    "Man mu‘allimuk?"
   ],
   [
    "مَتَى الدَّرْسُ الْيَوْمَ؟",
    "Kapan pelajaran hari ini?",
    "Matad-darsul-yawm?"
   ]
  ],
  "arabPrompt": "مَا دَرْسُكَ الْمُفَضَّلُ؟",
  "latinPrompt": "Maa darsukal-mufadhdhal?",
  "idPrompt": "Tutor adalah teman sekolah. Bicarakan pelajaran kesukaan, guru, dan jadwal hari ini.",
  "model": [
   "دَرْسِي الْمُفَضَّلُ اللُّغَةُ الْعَرَبِيَّةُ.",
   "مُعَلِّمِي الْأُسْتَاذُ أَحْمَدُ.",
   "الدَّرْسُ فِي السَّاعَةِ الثَّامِنَةِ."
  ],
  "short": "أُحِبُّ الْعَرَبِيَّةَ",
  "patterns": [
   [
    "دَرْسِي الْمُفَضَّلُ اللُّغَةُ الْعَرَبِيَّةُ.",
    "Pelajaran favoritku bahasa Arab."
   ],
   [
    "مُعَلِّمِي الْأُسْتَاذُ أَحْمَدُ.",
    "Guruku Ustadz Ahmad."
   ]
  ],
  "twister": "دَرَسَ إِدْرِيسُ دَرْسًا دَقِيقًا"
 },
 {
  "n": 17,
  "title": "Hari Liburku",
  "level": "A1",
  "id": "akhir-pekan",
  "hints": [
   {
    "arab": "عُطْلَتِي يَوْمُ الْأَحَدِ.",
    "latin": "‘Uthlatii yawmul-ahad.",
    "arti": "Liburku hari Ahad."
   },
   {
    "arab": "أَلْعَبُ كُرَةَ الْقَدَمِ.",
    "latin": "Al‘abu kuratal-qadam.",
    "arti": "Aku bermain sepak bola."
   },
   {
    "arab": "أَلْعَبُ مَعَ أَصْدِقَائِي.",
    "latin": "Al‘abu ma‘a ashdiqaa’ii.",
    "arti": "Aku bermain bersama teman-temanku."
   }
  ],
  "questions": [
   [
    "مَتَى عُطْلَتُكَ؟",
    "Kapan hari liburmu?",
    "Mataa ‘uthlatuk?"
   ],
   [
    "مَاذَا تَفْعَلُ فِي الْعُطْلَةِ؟",
    "Apa yang kamu lakukan saat libur?",
    "Maadzaa taf‘alu fil-‘uthlah?"
   ],
   [
    "مَعَ مَنْ تَلْعَبُ؟",
    "Dengan siapa kamu bermain?",
    "Ma‘a man tal‘ab?"
   ]
  ],
  "arabPrompt": "مَتَى عُطْلَتُكَ؟",
  "latinPrompt": "Mataa ‘uthlatuk?",
  "idPrompt": "Teman bertanya tentang hari libur. Sebutkan harinya, kegiatanmu, dan teman kegiatanmu.",
  "model": [
   "عُطْلَتِي يَوْمُ الْأَحَدِ.",
   "أَلْعَبُ كُرَةَ الْقَدَمِ.",
   "أَلْعَبُ مَعَ أَصْدِقَائِي."
  ],
  "short": "يَوْمُ الْعُطْلَةِ",
  "patterns": [
   [
    "عُطْلَتِي يَوْمُ الْأَحَدِ.",
    "Liburku hari Ahad."
   ],
   [
    "أَلْعَبُ كُرَةَ الْقَدَمِ.",
    "Aku bermain sepak bola."
   ]
  ],
  "twister": "رَاحَ رَامِي فِي رِحْلَةٍ رَبِيعِيَّةٍ"
 },
 {
  "n": 18,
  "title": "Bertemu di Masjid",
  "level": "A1",
  "id": "di-masjid",
  "hints": [
   {
    "arab": "وَعَلَيْكُمُ السَّلَامُ، أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.",
    "latin": "Wa ‘alaykumus-salaam, ana bikhayrin wal-hamdu lillaah.",
    "arti": "Waalaikumsalam, aku baik, alhamdulillah."
   },
   {
    "arab": "بَعْدَ قَلِيلٍ، إِنْ شَاءَ اللَّهُ.",
    "latin": "Ba‘da qaliil, in syaa’allaah.",
    "arti": "Sebentar lagi, insya Allah."
   },
   {
    "arab": "لِنَجْلِسْ هُنَا.",
    "latin": "Linajlis hunaa.",
    "arti": "Mari duduk di sini."
   }
  ],
  "questions": [
   [
    "السَّلَامُ عَلَيْكُمْ، كَيْفَ حَالُكَ؟",
    "Assalamualaikum, apa kabar?",
    "As-salaamu ‘alaykum, kayfa haaluk?"
   ],
   [
    "مَتَى صَلَاةُ الْعَصْرِ؟",
    "Kapan salat Asar?",
    "Mataa shalaatul-‘ashr?"
   ],
   [
    "أَيْنَ تُرِيدُ أَنْ تَجْلِسَ؟",
    "Kamu ingin duduk di mana?",
    "Ayna turiidu an tajlis?"
   ]
  ],
  "arabPrompt": "السَّلَامُ عَلَيْكُمْ، كَيْفَ حَالُكَ؟",
  "latinPrompt": "As-salaamu ‘alaykum, kayfa haaluk?",
  "idPrompt": "Kamu bertemu kenalan di masjid. Jawab salamnya, sebutkan waktu salat, dan ajak duduk bersama.",
  "model": [
   "وَعَلَيْكُمُ السَّلَامُ، أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.",
   "بَعْدَ قَلِيلٍ، إِنْ شَاءَ اللَّهُ.",
   "لِنَجْلِسْ هُنَا."
  ],
  "short": "نَلْتَقِي فِي الْمَسْجِدِ",
  "patterns": [
   [
    "وَعَلَيْكُمُ السَّلَامُ، أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.",
    "Waalaikumsalam, aku baik, alhamdulillah."
   ],
   [
    "بَعْدَ قَلِيلٍ، إِنْ شَاءَ اللَّهُ.",
    "Sebentar lagi, insya Allah."
   ]
  ],
  "twister": "سَلَّمَ سَالِمٌ عَلَى سَلْمَانَ فِي الْمَسْجِدِ"
 },
 {
  "n": 19,
  "title": "Naik Apa ke Sekolah?",
  "level": "A1",
  "id": "alat-transportasi",
  "hints": [
   {
    "arab": "أَذْهَبُ بِالْحَافِلَةِ.",
    "latin": "Adzhabu bil-haafilah.",
    "arti": "Aku pergi naik bus."
   },
   {
    "arab": "لَا، هِيَ بَعِيدَةٌ قَلِيلًا.",
    "latin": "Laa, hiya ba‘iidatun qaliilaa.",
    "arti": "Tidak, agak jauh."
   },
   {
    "arab": "عِشْرُونَ دَقِيقَةً تَقْرِيبًا.",
    "latin": "‘Isyruuna daqiiqatan taqriibaa.",
    "arti": "Sekitar dua puluh menit."
   }
  ],
  "questions": [
   [
    "كَيْفَ تَذْهَبُ إِلَى الْمَدْرَسَةِ؟",
    "Bagaimana kamu pergi ke sekolah?",
    "Kayfa tadzhabu ilal-madrasah?"
   ],
   [
    "هَلِ الْمَدْرَسَةُ قَرِيبَةٌ؟",
    "Apakah sekolahnya dekat?",
    "Halil-madrasatu qariibah?"
   ],
   [
    "كَمْ دَقِيقَةً تَسْتَغْرِقُ الرِّحْلَةُ؟",
    "Berapa menit perjalanannya?",
    "Kam daqiiqatan tastaghriqur-rihlah?"
   ]
  ],
  "arabPrompt": "كَيْفَ تَذْهَبُ إِلَى الْمَدْرَسَةِ؟",
  "latinPrompt": "Kayfa tadzhabu ilal-madrasah?",
  "idPrompt": "Ceritakan cara pergi ke sekolah atau kantor, jaraknya, dan lama perjalanannya.",
  "model": [
   "أَذْهَبُ بِالْحَافِلَةِ.",
   "لَا، هِيَ بَعِيدَةٌ قَلِيلًا.",
   "عِشْرُونَ دَقِيقَةً تَقْرِيبًا."
  ],
  "short": "كَيْفَ تَذْهَبُ؟",
  "patterns": [
   [
    "أَذْهَبُ بِالْحَافِلَةِ.",
    "Aku pergi naik bus."
   ],
   [
    "لَا، هِيَ بَعِيدَةٌ قَلِيلًا.",
    "Tidak, agak jauh."
   ]
  ],
  "twister": "رَكِبَ رَاشِدٌ دَرَّاجَةَ رَامِي"
 },
 {
  "n": 20,
  "title": "Menelepon Ibu",
  "level": "A1",
  "id": "menelepon-ibu",
  "hints": [
   {
    "arab": "أَنَا فِي الْمَكْتَبَةِ يَا أُمِّي.",
    "latin": "Ana fil-maktabati yaa ummii.",
    "arti": "Aku di perpustakaan, Bu."
   },
   {
    "arab": "نَعَمْ، أَكَلْتُ الْأَرُزَّ.",
    "latin": "Na‘am, akaltul-aruzz.",
    "arti": "Sudah, aku makan nasi."
   },
   {
    "arab": "أَرْجِعُ بَعْدَ الْمَغْرِبِ.",
    "latin": "Arji‘u ba‘dal-maghrib.",
    "arti": "Aku pulang setelah Magrib."
   }
  ],
  "questions": [
   [
    "أَلُو، أَيْنَ أَنْتَ يَا بُنَيَّ؟",
    "Halo, kamu di mana, Nak?",
    "Aluu, ayna anta yaa bunayy?"
   ],
   [
    "هَلْ أَكَلْتَ؟",
    "Sudah makan?",
    "Hal akalt?"
   ],
   [
    "مَتَى تَرْجِعُ إِلَى الْبَيْتِ؟",
    "Kapan kamu pulang?",
    "Mataa tarji‘u ilal-bayt?"
   ]
  ],
  "arabPrompt": "أَلُو، أَيْنَ أَنْتَ يَا بُنَيَّ؟",
  "latinPrompt": "Aluu, ayna anta yaa bunayy?",
  "idPrompt": "Ibu meneleponmu. Katakan posisimu, apakah sudah makan, dan kapan pulang.",
  "model": [
   "أَنَا فِي الْمَكْتَبَةِ يَا أُمِّي.",
   "نَعَمْ، أَكَلْتُ الْأَرُزَّ.",
   "أَرْجِعُ بَعْدَ الْمَغْرِبِ."
  ],
  "short": "كَيْفَ حَالُكِ يَا أُمِّي؟",
  "patterns": [
   [
    "أَنَا فِي الْمَكْتَبَةِ يَا أُمِّي.",
    "Aku di perpustakaan, Bu."
   ],
   [
    "نَعَمْ، أَكَلْتُ الْأَرُزَّ.",
    "Sudah, aku makan nasi."
   ]
  ],
  "twister": "هَاتَفَ هَانِي أُمَّهُ مِنْ هَاتِفِ هِشَامٍ"
 },
 {
  "n": 21,
  "title": "Jalan ke Kebun Binatang",
  "level": "A1",
  "id": "di-kebun-binatang",
  "hints": [
   {
    "arab": "أَرَى فِيلًا وَأَسَدًا.",
    "latin": "Araa fiilan wa asadaa.",
    "arti": "Aku melihat gajah dan singa."
   },
   {
    "arab": "لَا، الْفِيلُ كَبِيرٌ جِدًّا.",
    "latin": "Laa, al-fiilu kabiirun jiddaa.",
    "arti": "Tidak, gajah sangat besar."
   },
   {
    "arab": "أُحِبُّ الزَّرَافَةَ.",
    "latin": "Uhibbuz-zaraafah.",
    "arti": "Aku suka jerapah."
   }
  ],
  "questions": [
   [
    "مَاذَا تَرَى هُنَاكَ؟",
    "Apa yang kamu lihat di sana?",
    "Maadzaa taraa hunaak?"
   ],
   [
    "هَلِ الْفِيلُ صَغِيرٌ؟",
    "Apakah gajah itu kecil?",
    "Halil-fiilu shaghiir?"
   ],
   [
    "أَيَّ حَيَوَانٍ تُحِبُّ؟",
    "Hewan apa yang kamu suka?",
    "Ayya hayawaanin tuhibb?"
   ]
  ],
  "arabPrompt": "مَاذَا تَرَى هُنَاكَ؟",
  "latinPrompt": "Maadzaa taraa hunaak?",
  "idPrompt": "Kamu berjalan bersama adik di kebun binatang. Sebutkan hewan, ukurannya, dan yang paling disukai.",
  "model": [
   "أَرَى فِيلًا وَأَسَدًا.",
   "لَا، الْفِيلُ كَبِيرٌ جِدًّا.",
   "أُحِبُّ الزَّرَافَةَ."
  ],
  "short": "حَدِيقَةُ الْحَيَوَانِ",
  "patterns": [
   [
    "أَرَى فِيلًا وَأَسَدًا.",
    "Aku melihat gajah dan singa."
   ],
   [
    "لَا، الْفِيلُ كَبِيرٌ جِدًّا.",
    "Tidak, gajah sangat besar."
   ]
  ],
  "twister": "زَارَ زَيْدٌ زَرَافَةً فِي حَدِيقَةِ الْحَيَوَانِ"
 },
 {
  "n": 22,
  "title": "Olahraga Kesukaan",
  "level": "A1",
  "id": "olahraga-ringan",
  "hints": [
   {
    "arab": "أُمَارِسُ السِّبَاحَةَ.",
    "latin": "Umaarisus-sibaahah.",
    "arti": "Aku berenang."
   },
   {
    "arab": "فِي صَبَاحِ السَّبْتِ.",
    "latin": "Fii shabaahis-sabt.",
    "arti": "Pada Sabtu pagi."
   },
   {
    "arab": "لِأَنَّهَا مُفِيدَةٌ لِلصِّحَّةِ.",
    "latin": "Li’annahaa mufiidatun lish-shihhah.",
    "arti": "Karena bermanfaat untuk kesehatan."
   }
  ],
  "questions": [
   [
    "أَيَّ رِيَاضَةٍ تُمَارِسُ؟",
    "Olahraga apa yang kamu lakukan?",
    "Ayya riyaadhatin tumaaris?"
   ],
   [
    "مَتَى تُمَارِسُهَا؟",
    "Kapan kamu melakukannya?",
    "Mataa tumaarisuhaa?"
   ],
   [
    "لِمَاذَا تُحِبُّهَا؟",
    "Mengapa kamu menyukainya?",
    "Limaadzaa tuhibbuhaa?"
   ]
  ],
  "arabPrompt": "أَيَّ رِيَاضَةٍ تُمَارِسُ؟",
  "latinPrompt": "Ayya riyaadhatin tumaaris?",
  "idPrompt": "Teman mengajak bicara soal olahraga. Sebutkan olahraga, waktunya, dan manfaat sederhananya.",
  "model": [
   "أُمَارِسُ السِّبَاحَةَ.",
   "فِي صَبَاحِ السَّبْتِ.",
   "لِأَنَّهَا مُفِيدَةٌ لِلصِّحَّةِ."
  ],
  "short": "أُحِبُّ السِّبَاحَةَ",
  "patterns": [
   [
    "أُمَارِسُ السِّبَاحَةَ.",
    "Aku berenang."
   ],
   [
    "فِي صَبَاحِ السَّبْتِ.",
    "Pada Sabtu pagi."
   ]
  ],
  "twister": "رَكَضَ رَامِي وَرَاءَ رَائِدٍ"
 },
 {
  "n": 23,
  "title": "Rutinitas Pagi Hari",
  "level": "A2",
  "id": "rutinitas-pagi",
  "hints": [
   {
    "arab": "أَسْتَيْقِظُ مُبَكِّرًا",
    "latin": "astayqizhu mubakkiran",
    "arti": "saya bangun pagi"
   },
   {
    "arab": "أَتَنَاوَلُ الْفَطُورَ",
    "latin": "atanaawalul-fathuur",
    "arti": "saya sarapan"
   },
   {
    "arab": "بَعْدَ ذٰلِكَ",
    "latin": "ba‘da dzaalika",
    "arti": "setelah itu"
   }
  ],
  "questions": [
   [
    "مَاذَا تَفْعَلُ فِي الصَّبَاحِ بَعْدَ الِاسْتِيقَاظِ؟",
    "Jelaskan kebiasaanmu sejak bangun tidur sampai berangkat kerja atau belajar.",
    "Maadzaa taf‘alu fish-shabaahi ba‘dal-istiiqaazh?"
   ],
   [
    "مَتَى تُرِيدُ أَنْ نَبْدَأَ؟",
    "Kapan kamu ingin kita mulai?",
    "Mataa turiidu an nabda’?"
   ],
   [
    "مَاذَا نَفْعَلُ بَعْدَ ذَلِكَ؟",
    "Apa yang kita lakukan setelah itu?",
    "Maadzaa naf‘alu ba‘da dzaalik?"
   ],
   [
    "مَا سُؤَالُكَ لِي عَنْ هَذَا الْمَوْضُوعِ؟",
    "Apa pertanyaanmu untukku tentang topik ini?",
    "Maa su’aaluka lii ‘an haadzal-mawdhuu‘?"
   ]
  ],
  "arabPrompt": "مَاذَا تَفْعَلُ فِي الصَّبَاحِ بَعْدَ الِاسْتِيقَاظِ؟",
  "latinPrompt": "Maadzaa taf‘alu fish-shabaahi ba‘dal-istiiqaazh?",
  "idPrompt": "Jelaskan kebiasaanmu sejak bangun tidur sampai berangkat kerja atau belajar.",
  "model": [
   "أَسْتَيْقِظُ فِي السَّاعَةِ الْخَامِسَةِ صَبَاحًا.",
   "أُصَلِّي الْفَجْرَ ثُمَّ أَقْرَأُ قَلِيلًا مِنَ الْقُرْآنِ.",
   "بَعْدَ ذَلِكَ أَتَنَاوَلُ الْفَطُورَ وَأَذْهَبُ إِلَى الْعَمَلِ."
  ],
  "short": "مَتَى تَسْتَيْقِظُ؟",
  "patterns": [
   [
    "أَسْتَيْقِظُ مُبَكِّرًا",
    "saya bangun pagi"
   ],
   [
    "أَتَنَاوَلُ الْفَطُورَ",
    "saya sarapan"
   ]
  ],
  "twister": "أَسْتَيْقِظُ صَبَاحًا وَأَسْتَحِمُّ سَرِيعًا"
 },
 {
  "n": 24,
  "title": "Makanan & Memesan di Kafe",
  "level": "A2",
  "id": "di-kafe",
  "hints": [
   {
    "arab": "قَهْوَةٌ عَرَبِيَّةٌ",
    "latin": "qahwatun ‘arabiyyah",
    "arti": "kopi Arab"
   },
   {
    "arab": "لَذِيذٌ جِدًّا",
    "latin": "ladziidzun jiddan",
    "arti": "sangat lezat"
   },
   {
    "arab": "مِنْ فَضْلِكَ",
    "latin": "min fadhlika",
    "arti": "tolong / silakan"
   }
  ],
  "questions": [
   [
    "مَا هُوَ طَعَامُكَ أَوْ شَرَابُكَ الْمُفَضَّلُ وَلِمَاذَا؟",
    "Ceritakan makanan atau minuman kesukaanmu, rasanya, dan kapan kamu menikmatinya.",
    "Maa huwa tha‘aamuka aw syaraabukal-mufadhdhal wa limaadzaa?"
   ],
   [
    "مَتَى تُرِيدُ أَنْ نَبْدَأَ؟",
    "Kapan kamu ingin kita mulai?",
    "Mataa turiidu an nabda’?"
   ],
   [
    "مَاذَا نَفْعَلُ بَعْدَ ذَلِكَ؟",
    "Apa yang kita lakukan setelah itu?",
    "Maadzaa naf‘alu ba‘da dzaalik?"
   ],
   [
    "مَا سُؤَالُكَ لِي عَنْ هَذَا الْمَوْضُوعِ؟",
    "Apa pertanyaanmu untukku tentang topik ini?",
    "Maa su’aaluka lii ‘an haadzal-mawdhuu‘?"
   ]
  ],
  "arabPrompt": "مَا هُوَ طَعَامُكَ أَوْ شَرَابُكَ الْمُفَضَّلُ وَلِمَاذَا؟",
  "latinPrompt": "Maa huwa tha‘aamuka aw syaraabukal-mufadhdhal wa limaadzaa?",
  "idPrompt": "Ceritakan makanan atau minuman kesukaanmu, rasanya, dan kapan kamu menikmatinya.",
  "model": [
   "طَعَامِي الْمُفَضَّلُ هُوَ الأَرُزُّ الْمَقْلِيُّ لِأَنَّهُ لَذِيذٌ جِدًّا.",
   "وَأُحِبُّ شُرْبَ الْقَهْوَةِ الْعَرَبِيَّةِ السَّاخِنَةِ فِي الْمَسَاءِ مَعَ عَائِلَتِي."
  ],
  "short": "قَهْوَةٌ مِنْ فَضْلِكَ",
  "patterns": [
   [
    "قَهْوَةٌ عَرَبِيَّةٌ",
    "kopi Arab"
   ],
   [
    "لَذِيذٌ جِدًّا",
    "sangat lezat"
   ]
  ],
  "twister": "قَهْوَةُ قَاسِمٍ قَلِيلَةُ السُّكَّرِ"
 },
 {
  "n": 25,
  "title": "Belanja & Menawar Harga",
  "level": "A2",
  "id": "belanja-pasar",
  "hints": [
   {
    "arab": "بِكَمْ هَذَا؟",
    "latin": "bikam haadzaa?",
    "arti": "berapa harga ini?"
   },
   {
    "arab": "هَلْ هُنَاكَ تَخْفِيضٌ؟",
    "latin": "hal hunaaka takhfiidh?",
    "arti": "apakah ada diskon?"
   },
   {
    "arab": "مُنَاسِبٌ جِدًّا",
    "latin": "munaasibun jiddan",
    "arti": "sangat cocok"
   }
  ],
  "questions": [
   [
    "كَيْفَ تَتَحَدَّثُ مَعَ الْبَائِعِ عِنْدَمَا تَشْتَرِي مَلَابِسَ أَوْ فَوَاكِهَ؟",
    "Praktikkan percakapan menanyakan harga, warna, atau diskon saat berbelanja.",
    "Kayfa tatahadatsu ma‘al-baa’i‘ ‘indamaa tasytarii malaabisa aw fawaakih?"
   ],
   [
    "مَتَى تُرِيدُ أَنْ نَبْدَأَ؟",
    "Kapan kamu ingin kita mulai?",
    "Mataa turiidu an nabda’?"
   ],
   [
    "مَاذَا نَفْعَلُ بَعْدَ ذَلِكَ؟",
    "Apa yang kita lakukan setelah itu?",
    "Maadzaa naf‘alu ba‘da dzaalik?"
   ],
   [
    "مَا سُؤَالُكَ لِي عَنْ هَذَا الْمَوْضُوعِ؟",
    "Apa pertanyaanmu untukku tentang topik ini?",
    "Maa su’aaluka lii ‘an haadzal-mawdhuu‘?"
   ]
  ],
  "arabPrompt": "كَيْفَ تَتَحَدَّثُ مَعَ الْبَائِعِ عِنْدَمَا تَشْتَرِي مَلَابِسَ أَوْ فَوَاكِهَ؟",
  "latinPrompt": "Kayfa tatahadatsu ma‘al-baa’i‘ ‘indamaa tasytarii malaabisa aw fawaakih?",
  "idPrompt": "Praktikkan percakapan menanyakan harga, warna, atau diskon saat berbelanja.",
  "model": [
   "السَّلَامُ عَلَيْكُمْ، بِكَمْ هَذَا الْقَمِيصُ الْأَبْيَضُ؟",
   "هَلْ هُنَاكَ تَخْفِيضٌ إِذَا اشْتَرَيْتُ اثْنَيْنِ؟",
   "السِّعْرُ مُنَاسِبٌ، شُكْرًا لَكَ."
  ],
  "short": "بِكَمْ هَذَا؟",
  "patterns": [
   [
    "بِكَمْ هَذَا؟",
    "berapa harga ini?"
   ],
   [
    "هَلْ هُنَاكَ تَخْفِيضٌ؟",
    "apakah ada diskon?"
   ]
  ],
  "twister": "بَاعَ بَائِعُ الْبَطِّيخِ بَطِّيخَةً بِدِينَارٍ"
 },
 {
  "n": 26,
  "title": "Menanyakan Arah & Transportasi",
  "level": "A2",
  "id": "arah-transportasi",
  "hints": [
   {
    "arab": "مِنْ أَيِّ اتِّجَاهٍ؟",
    "latin": "min ayyittijaah?",
    "arti": "dari arah mana?"
   },
   {
    "arab": "عَلَى الْيَمِينِ",
    "latin": "‘alal-yamiin",
    "arti": "di sebelah kanan"
   },
   {
    "arab": "قَرِيبٌ مِنَ الْمَحَطَّةِ",
    "latin": "qariibun minal-mahaththah",
    "arti": "dekat stasiun"
   }
  ],
  "questions": [
   [
    "تَخَيَّلْ أَنَّكَ تَسْأَلُ عَنْ مَوْقِعِ الْمَسْجِدِ أَوْ مَحَطَّةِ الْقِطَارِ.",
    "Tanyakan arah jalan menuju tempat tujuan dan transportasi yang paling cepat.",
    "Takhayyal annaka tas’alu ‘an mawqi‘il-masjidi aw mahaththatil-qithaar."
   ],
   [
    "مَتَى تُرِيدُ أَنْ نَبْدَأَ؟",
    "Kapan kamu ingin kita mulai?",
    "Mataa turiidu an nabda’?"
   ],
   [
    "مَاذَا نَفْعَلُ بَعْدَ ذَلِكَ؟",
    "Apa yang kita lakukan setelah itu?",
    "Maadzaa naf‘alu ba‘da dzaalik?"
   ],
   [
    "مَا سُؤَالُكَ لِي عَنْ هَذَا الْمَوْضُوعِ؟",
    "Apa pertanyaanmu untukku tentang topik ini?",
    "Maa su’aaluka lii ‘an haadzal-mawdhuu‘?"
   ]
  ],
  "arabPrompt": "تَخَيَّلْ أَنَّكَ تَسْأَلُ عَنْ مَوْقِعِ الْمَسْجِدِ أَوْ مَحَطَّةِ الْقِطَارِ.",
  "latinPrompt": "Takhayyal annaka tas’alu ‘an mawqi‘il-masjidi aw mahaththatil-qithaar.",
  "idPrompt": "Tanyakan arah jalan menuju tempat tujuan dan transportasi yang paling cepat.",
  "model": [
   "عَفْوًا يَا أَخِي، أَيْنَ مَحَطَّةُ الْقِطَارِ؟",
   "هَلْ أَمْشِي مُبَاشَرَةً ثُمَّ أَتَّجِهُ إِلَى الْيَمِينِ؟",
   "شُكْرًا جَزِيلًا عَلَى مُسَاعَدَتِكَ."
  ],
  "short": "أَيْنَ الْمَحَطَّةُ؟",
  "patterns": [
   [
    "مِنْ أَيِّ اتِّجَاهٍ؟",
    "dari arah mana?"
   ],
   [
    "عَلَى الْيَمِينِ",
    "di sebelah kanan"
   ]
  ],
  "twister": "خُذْ خَطَّ الْحَافِلَةِ الْخَامِسَ خَلْفَ الْحَدِيقَةِ"
 },
 {
  "n": 27,
  "title": "Mengajak Teman Menonton",
  "level": "A2",
  "id": "ajak-nonton",
  "hints": [
   {
    "arab": "أَقْتَرِحُ فِلْمًا كُومِيدِيًّا.",
    "latin": "Aqtarihu filman kuumiidiyyan.",
    "arti": "Aku mengusulkan film komedi."
   },
   {
    "arab": "نَلْتَقِي فِي السَّاعَةِ السَّادِسَةِ أَمَامَ السِّينَمَا.",
    "latin": "Naltaqii fis-saa‘atis-saadisati amaamas-siinamaa.",
    "arti": "Kita bertemu pukul enam di depan bioskop."
   },
   {
    "arab": "نَشْتَرِي التَّذَاكِرَ عَبْرَ الْإِنْتَرْنِتِ.",
    "latin": "Nasytarit-tadzaakira ‘abral-intirnit.",
    "arti": "Kita membeli tiket lewat internet."
   }
  ],
  "questions": [
   [
    "هَلْ نُشَاهِدُ فِلْمًا هَذَا الْمَسَاءَ؟ مَاذَا تَقْتَرِحُ؟",
    "Bagaimana kalau menonton malam ini? Apa usulmu?",
    "Hal nusyaahidu filman haadzal-masaa’? Maadzaa taqtarih?"
   ],
   [
    "فِي أَيِّ سَاعَةٍ نَلْتَقِي؟",
    "Jam berapa kita bertemu?",
    "Fii ayyi saa‘atin naltaqii?"
   ],
   [
    "أَيْنَ نَلْتَقِي قَبْلَ الْفِلْمِ؟",
    "Di mana kita bertemu sebelum film dimulai?",
    "Ayna naltaqii qablal-film?"
   ],
   [
    "كَيْفَ نَشْتَرِي التَّذَاكِرَ؟",
    "Bagaimana kita membeli tiket?",
    "Kayfa nasytarit-tadzaakir?"
   ]
  ],
  "arabPrompt": "هَلْ نُشَاهِدُ فِلْمًا هَذَا الْمَسَاءَ؟ مَاذَا تَقْتَرِحُ؟",
  "latinPrompt": "Hal nusyaahidu filman haadzal-masaa’? Maadzaa taqtarih?",
  "idPrompt": "Kamu dan tutor ingin menonton akhir pekan ini. Sepakati jenis film, jam, tempat, dan cara membeli tiket.",
  "model": [
   "أَقْتَرِحُ فِلْمًا كُومِيدِيًّا.",
   "نَلْتَقِي فِي السَّاعَةِ السَّادِسَةِ أَمَامَ السِّينَمَا.",
   "نَشْتَرِي التَّذَاكِرَ عَبْرَ الْإِنْتَرْنِتِ."
  ],
  "short": "هَلْ تَأْتِي مَعِي؟",
  "patterns": [
   [
    "أَقْتَرِحُ فِلْمًا كُومِيدِيًّا.",
    "Aku mengusulkan film komedi."
   ],
   [
    "نَلْتَقِي فِي السَّاعَةِ السَّادِسَةِ أَمَامَ السِّينَمَا.",
    "Kita bertemu pukul enam di depan bioskop."
   ]
  ],
  "twister": "دَعَا دَاوُدُ صَدِيقَهُ لِمُشَاهَدَةِ فِيلْمٍ جَدِيدٍ"
 },
 {
  "n": 28,
  "title": "Memesan Makan Siang",
  "level": "A2",
  "id": "pesan-makanan",
  "hints": [
   {
    "arab": "أُرِيدُ أَرُزًّا وَدَجَاجًا مِنْ فَضْلِكَ.",
    "latin": "Uriidu aruzzan wa dajaajan min fadhlik.",
    "arti": "Saya mau nasi dan ayam."
   },
   {
    "arab": "بِدُونِ فُلْفُلٍ، وَمَاءً مِنْ فَضْلِكَ.",
    "latin": "Biduuni fulful, wa maa’an min fadhlik.",
    "arti": "Tanpa cabai, dan air putih, tolong."
   },
   {
    "arab": "الْحِسَابَ مِنْ فَضْلِكَ.",
    "latin": "Al-hisaaba min fadhlik.",
    "arti": "Minta tagihannya, tolong."
   }
  ],
  "questions": [
   [
    "أَهْلًا بِكَ! مَاذَا تُرِيدُ لِلْغَدَاءِ؟",
    "Selamat datang! Mau makan apa untuk siang ini?",
    "Ahlan bik! Maadzaa turiidu lil-ghadaa’?"
   ],
   [
    "هَلْ تُرِيدُ الطَّعَامَ حَارًّا؟",
    "Mau makanannya pedas?",
    "Hal turiiduth-tha‘aama haarran?"
   ],
   [
    "مَاذَا تُرِيدُ أَنْ تَشْرَبَ؟",
    "Mau minum apa?",
    "Maadzaa turiidu an tasyrab?"
   ],
   [
    "هَلْ تَحْتَاجُ إِلَى شَيْءٍ آخَرَ؟",
    "Apakah kamu membutuhkan yang lain?",
    "Hal tahtaaju ilaa syay’in aakhar?"
   ]
  ],
  "arabPrompt": "أَهْلًا بِكَ! مَاذَا تُرِيدُ لِلْغَدَاءِ؟",
  "latinPrompt": "Ahlan bik! Maadzaa turiidu lil-ghadaa’?",
  "idPrompt": "Tutor berperan sebagai pelayan restoran. Pilih hidangan, jelaskan permintaan khusus, lalu minta tagihan.",
  "model": [
   "أُرِيدُ أَرُزًّا وَدَجَاجًا مِنْ فَضْلِكَ.",
   "بِدُونِ فُلْفُلٍ، وَمَاءً مِنْ فَضْلِكَ.",
   "الْحِسَابَ مِنْ فَضْلِكَ."
  ],
  "short": "أُرِيدُ طَبَقًا",
  "patterns": [
   [
    "أُرِيدُ أَرُزًّا وَدَجَاجًا مِنْ فَضْلِكَ.",
    "Saya mau nasi dan ayam."
   ],
   [
    "بِدُونِ فُلْفُلٍ، وَمَاءً مِنْ فَضْلِكَ.",
    "Tanpa cabai, dan air putih, tolong."
   ]
  ],
  "twister": "طَلَبَ طَارِقٌ طَبَقًا مِنَ الطَّمَاطِمِ الطَّازَجَةِ"
 },
 {
  "n": 29,
  "title": "Mencari Baju yang Pas",
  "level": "A2",
  "id": "belanja-pakaian",
  "hints": [
   {
    "arab": "أَبْحَثُ عَنْ قَمِيصٍ.",
    "latin": "Abhatsu ‘an qamiish.",
    "arti": "Saya mencari kemeja."
   },
   {
    "arab": "أُرِيدُ مَقَاسًا مُتَوَسِّطًا.",
    "latin": "Uriidu maqaasan mutawassithan.",
    "arti": "Saya mau ukuran sedang."
   },
   {
    "arab": "السِّعْرُ مُنَاسِبٌ، أَخْتَارُ الْأَزْرَقَ.",
    "latin": "As-si‘ru munaasib, akhtaarul-azraq.",
    "arti": "Harganya cocok, saya pilih yang biru."
   }
  ],
  "questions": [
   [
    "مَرْحَبًا! عَنْ أَيِّ مَلَابِسَ تَبْحَثُ؟",
    "Halo! Kamu mencari pakaian apa?",
    "Marhaban! ‘An ayyi malaabisa tabhats?"
   ],
   [
    "مَا الْمَقَاسُ الَّذِي تُرِيدُهُ؟",
    "Ukuran apa yang kamu inginkan?",
    "Mal-maqaasul-ladzii turiiduh?"
   ],
   [
    "هَذَا بِخَمْسِينَ رِيَالًا. مَا رَأْيُكَ؟",
    "Ini harganya lima puluh riyal. Bagaimana menurutmu?",
    "Haadzaa bikhamsiina riyaalan. Maa ra’yuk?"
   ],
   [
    "أَيَّ لَوْنٍ تَخْتَارُ؟",
    "Warna apa yang kamu pilih?",
    "Ayya lawnin takhtaar?"
   ]
  ],
  "arabPrompt": "مَرْحَبًا! عَنْ أَيِّ مَلَابِسَ تَبْحَثُ؟",
  "latinPrompt": "Marhaban! ‘An ayyi malaabisa tabhats?",
  "idPrompt": "Kamu masuk toko pakaian. Tutor menjadi penjual. Tanyakan ukuran dan harga, lalu tentukan pilihan.",
  "model": [
   "أَبْحَثُ عَنْ قَمِيصٍ.",
   "أُرِيدُ مَقَاسًا مُتَوَسِّطًا.",
   "السِّعْرُ مُنَاسِبٌ، أَخْتَارُ الْأَزْرَقَ."
  ],
  "short": "هَلْ هَذَا مُنَاسِبٌ؟",
  "patterns": [
   [
    "أَبْحَثُ عَنْ قَمِيصٍ.",
    "Saya mencari kemeja."
   ],
   [
    "أُرِيدُ مَقَاسًا مُتَوَسِّطًا.",
    "Saya mau ukuran sedang."
   ]
  ],
  "twister": "قَاسَ قَاسِمٌ قَمِيصًا قَصِيرًا"
 },
 {
  "n": 30,
  "title": "Mengatur Janji & Mengubah Jadwal",
  "level": "A2",
  "id": "janji-bertemu",
  "hints": [
   {
    "arab": "أَنَا مَشْغُولٌ صَبَاحًا.",
    "latin": "Anaa masyghuulun shabaahan.",
    "arti": "Saya sibuk pada pagi hari."
   },
   {
    "arab": "مَا رَأْيُكَ فِي السَّبْتِ مَسَاءً؟",
    "latin": "Maa ra’yuka fis-sabti masaa’an?",
    "arti": "Bagaimana kalau Sabtu sore?"
   },
   {
    "arab": "نَلْتَقِي فِي الْمَكْتَبَةِ.",
    "latin": "Naltaqii fil-maktabah.",
    "arti": "Kita bertemu di perpustakaan."
   }
  ],
  "questions": [
   [
    "مَتَى نَدْرُسُ مَعًا هَذَا الْأُسْبُوعَ؟",
    "Kapan kita belajar bersama minggu ini?",
    "Mataa nadrusu ma‘an haadzal-usbuu‘?"
   ],
   [
    "هَلْ يُنَاسِبُكَ يَوْمُ السَّبْتِ صَبَاحًا؟",
    "Apakah Sabtu pagi cocok untukmu?",
    "Hal yunaasibuka yawmus-sabti shabaahan?"
   ],
   [
    "إِذَنْ مَا الْمَوْعِدُ الْبَدِيلُ؟",
    "Kalau begitu, kapan waktu penggantinya?",
    "Idzan mal-maw‘idul-badiil?"
   ],
   [
    "أَيْنَ نَلْتَقِي لِلدِّرَاسَةِ؟",
    "Di mana kita bertemu untuk belajar?",
    "Ayna naltaqii lid-diraasah?"
   ]
  ],
  "arabPrompt": "مَتَى نَدْرُسُ مَعًا هَذَا الْأُسْبُوعَ؟",
  "latinPrompt": "Mataa nadrusu ma‘an haadzal-usbuu‘?",
  "idPrompt": "Tutor mengajak belajar bersama. Tentukan waktu, jelaskan benturan jadwal, dan usulkan waktu pengganti.",
  "model": [
   "أَنَا مَشْغُولٌ صَبَاحًا.",
   "مَا رَأْيُكَ فِي السَّبْتِ مَسَاءً؟",
   "نَلْتَقِي فِي الْمَكْتَبَةِ."
  ],
  "short": "مَتَى نَلْتَقِي؟",
  "patterns": [
   [
    "أَنَا مَشْغُولٌ صَبَاحًا.",
    "Saya sibuk pada pagi hari."
   ],
   [
    "مَا رَأْيُكَ فِي السَّبْتِ مَسَاءً؟",
    "Bagaimana kalau Sabtu sore?"
   ]
  ],
  "twister": "غَيَّرَ غَانِمٌ مَوْعِدَ الْغَدَاءِ غَدًا"
 },
 {
  "n": 31,
  "title": "Check-in di Hotel",
  "level": "A2",
  "id": "checkin-hotel",
  "hints": [
   {
    "arab": "نَعَمْ، عِنْدِي حَجْزٌ بِاسْمِ أَحْمَدَ.",
    "latin": "Na‘am, ‘indii hajzun bismi Ahmad.",
    "arti": "Ya, reservasi atas nama Ahmad."
   },
   {
    "arab": "سَأَبْقَى لَيْلَتَيْنِ فِي غُرْفَةٍ مُفْرَدَةٍ.",
    "latin": "Sa’abqaa laylatayni fii ghurfatin mufradah.",
    "arti": "Saya menginap dua malam di kamar tunggal."
   },
   {
    "arab": "مَتَى يُقَدَّمُ الْفَطُورُ؟",
    "latin": "Mataa yuqaddamul-fathuur?",
    "arti": "Kapan sarapan disajikan?"
   }
  ],
  "questions": [
   [
    "أَهْلًا بِكَ فِي الْفُنْدُقِ. هَلْ لَدَيْكَ حَجْزٌ؟",
    "Selamat datang di hotel. Apakah kamu punya reservasi?",
    "Ahlan bika fil-funduq. Hal ladayka hajz?"
   ],
   [
    "كَمْ لَيْلَةً سَتَبْقَى؟",
    "Berapa malam kamu akan menginap?",
    "Kam laylatan satabqaa?"
   ],
   [
    "مَا نَوْعُ الْغُرْفَةِ الَّذِي تُرِيدُهُ؟",
    "Jenis kamar apa yang kamu inginkan?",
    "Maa naw‘ul-ghurfatil-ladzii turiiduh?"
   ],
   [
    "هَلْ عِنْدَكَ سُؤَالٌ عَنْ خَدَمَاتِ الْفُنْدُقِ؟",
    "Ada pertanyaan tentang layanan hotel?",
    "Hal ‘indaka su’aalun ‘an khadamaatil-funduq?"
   ]
  ],
  "arabPrompt": "أَهْلًا بِكَ فِي الْفُنْدُقِ. هَلْ لَدَيْكَ حَجْزٌ؟",
  "latinPrompt": "Ahlan bika fil-funduq. Hal ladayka hajz?",
  "idPrompt": "Tutor menjadi resepsionis. Sampaikan reservasi, jumlah malam, kebutuhan kamar, dan tanyakan waktu sarapan.",
  "model": [
   "نَعَمْ، عِنْدِي حَجْزٌ بِاسْمِ أَحْمَدَ.",
   "سَأَبْقَى لَيْلَتَيْنِ فِي غُرْفَةٍ مُفْرَدَةٍ.",
   "مَتَى يُقَدَّمُ الْفَطُورُ؟"
  ],
  "short": "عِنْدِي حَجْزٌ",
  "patterns": [
   [
    "نَعَمْ، عِنْدِي حَجْزٌ بِاسْمِ أَحْمَدَ.",
    "Ya, reservasi atas nama Ahmad."
   ],
   [
    "سَأَبْقَى لَيْلَتَيْنِ فِي غُرْفَةٍ مُفْرَدَةٍ.",
    "Saya menginap dua malam di kamar tunggal."
   ]
  ],
  "twister": "فِي فُنْدُقِ فَوَّازٍ غُرْفَةٌ فَسِيحَةٌ"
 },
 {
  "n": 32,
  "title": "Membeli Obat di Apotek",
  "level": "A2",
  "id": "di-apotek",
  "hints": [
   {
    "arab": "عِنْدِي سُعَالٌ وَأُرِيدُ دَوَاءً.",
    "latin": "‘Indii su‘aalun wa uriidu dawaa’aa.",
    "arti": "Aku batuk dan mau obat."
   },
   {
    "arab": "مُنْذُ يَوْمَيْنِ.",
    "latin": "Mundzu yawmayn.",
    "arti": "Sejak dua hari."
   },
   {
    "arab": "كَمْ مَرَّةً أَشْرَبُهُ فِي الْيَوْمِ؟",
    "latin": "Kam marratan asyrabuhu fil-yawm?",
    "arti": "Berapa kali sehari kuminum?"
   }
  ],
  "questions": [
   [
    "أَهْلًا، كَيْفَ أُسَاعِدُكَ؟",
    "Halo, ada yang bisa dibantu?",
    "Ahlan, kayfa usaa‘iduk?"
   ],
   [
    "مُنْذُ مَتَى تَشْعُرُ بِهَذَا؟",
    "Sejak kapan kamu merasakannya?",
    "Mundzu mataa tasy‘uru bihaadzaa?"
   ],
   [
    "هَلْ عِنْدَكَ حَسَاسِيَّةٌ مِنْ دَوَاءٍ؟",
    "Apakah kamu alergi obat tertentu?",
    "Hal ‘indaka hasaasiyyatun min dawaa’?"
   ],
   [
    "خُذْ هَذَا الشَّرَابَ. هَلْ فَهِمْتَ الطَّرِيقَةَ؟",
    "Ambil sirup ini. Sudah paham caranya?",
    "Khudz haadzasy-syaraab. Hal fahimtath-thariiqah?"
   ]
  ],
  "arabPrompt": "أَهْلًا، كَيْفَ أُسَاعِدُكَ؟",
  "latinPrompt": "Ahlan, kayfa usaa‘iduk?",
  "idPrompt": "Kamu pergi ke apotek karena batuk. Jelaskan keluhan, lama sakit, dan tanyakan cara minum obat.",
  "model": [
   "عِنْدِي سُعَالٌ وَأُرِيدُ دَوَاءً.",
   "مُنْذُ يَوْمَيْنِ.",
   "كَمْ مَرَّةً أَشْرَبُهُ فِي الْيَوْمِ؟"
  ],
  "short": "أَيْنَ الصَّيْدَلِيَّةُ؟",
  "patterns": [
   [
    "عِنْدِي سُعَالٌ وَأُرِيدُ دَوَاءً.",
    "Aku batuk dan mau obat."
   ],
   [
    "مُنْذُ يَوْمَيْنِ.",
    "Sejak dua hari."
   ]
  ],
  "twister": "سَأَلَ صَالِحٌ صَيْدَلِيًّا عَنْ سِعْرِ الدَّوَاءِ"
 },
 {
  "n": 33,
  "title": "Membuka Rekening Bank",
  "level": "A2",
  "id": "di-bank",
  "hints": [
   {
    "arab": "أُرِيدُ أَنْ أَفْتَحَ حِسَابًا.",
    "latin": "Uriidu an aftaha hisaabaa.",
    "arti": "Aku ingin membuka rekening."
   },
   {
    "arab": "نَعَمْ، هَذَا جَوَازِي وَبِطَاقَةُ الطَّالِبِ.",
    "latin": "Na‘am, haadzaa jawaazii wa bithaaqatuth-thaalib.",
    "arti": "Ya, ini pasporku dan kartu pelajar."
   },
   {
    "arab": "سَأُودِعُ مِئَةَ رِيَالٍ.",
    "latin": "Sa’uudi‘u mi’ata riyaal.",
    "arti": "Aku akan setor seratus riyal."
   }
  ],
  "questions": [
   [
    "صَبَاحُ الْخَيْرِ، مَاذَا تُرِيدُ؟",
    "Selamat pagi, ada keperluan apa?",
    "Shabaahul-khayr, maadzaa turiid?"
   ],
   [
    "هَلْ مَعَكَ جَوَازُ السَّفَرِ؟",
    "Apakah kamu membawa paspor?",
    "Hal ma‘aka jawaazus-safar?"
   ],
   [
    "كَمْ تُرِيدُ أَنْ تُودِعَ؟",
    "Berapa yang ingin kamu setor?",
    "Kam turiidu an tuudi‘?"
   ],
   [
    "هَلْ تَحْتَاجُ إِلَى بِطَاقَةٍ مَصْرِفِيَّةٍ؟",
    "Apakah kamu butuh kartu bank?",
    "Hal tahtaaju ilaa bithaaqatin mashrafiyyah?"
   ]
  ],
  "arabPrompt": "صَبَاحُ الْخَيْرِ، مَاذَا تُرِيدُ؟",
  "latinPrompt": "Shabaahul-khayr, maadzaa turiid?",
  "idPrompt": "Kamu pelajar asing yang membuka rekening. Sampaikan keperluan, dokumen, dan setoran awal.",
  "model": [
   "أُرِيدُ أَنْ أَفْتَحَ حِسَابًا.",
   "نَعَمْ، هَذَا جَوَازِي وَبِطَاقَةُ الطَّالِبِ.",
   "سَأُودِعُ مِئَةَ رِيَالٍ."
  ],
  "short": "فَتْحُ حِسَابٍ",
  "patterns": [
   [
    "أُرِيدُ أَنْ أَفْتَحَ حِسَابًا.",
    "Aku ingin membuka rekening."
   ],
   [
    "نَعَمْ، هَذَا جَوَازِي وَبِطَاقَةُ الطَّالِبِ.",
    "Ya, ini pasporku dan kartu pelajar."
   ]
  ],
  "twister": "حَسَبَ حَسَنٌ رَصِيدَ حِسَابِهِ"
 },
 {
  "n": 34,
  "title": "Check-in di Bandara",
  "level": "A2",
  "id": "di-bandara",
  "hints": [
   {
    "arab": "أُسَافِرُ إِلَى جُدَّةَ.",
    "latin": "Usaafiru ilaa Juddah.",
    "arti": "Aku terbang ke Jeddah."
   },
   {
    "arab": "عِنْدِي حَقِيبَةٌ وَاحِدَةٌ كَبِيرَةٌ.",
    "latin": "‘Indii haqiibatun waahidatun kabiirah.",
    "arti": "Aku punya satu koper besar."
   },
   {
    "arab": "أَيْنَ بَوَّابَةُ الرِّحْلَةِ؟",
    "latin": "Ayna bawwaabatur-rihlah?",
    "arti": "Di mana gerbang penerbangannya?"
   }
  ],
  "questions": [
   [
    "جَوَازُكَ مِنْ فَضْلِكَ. إِلَى أَيْنَ تُسَافِرُ؟",
    "Paspornya, silakan. Mau terbang ke mana?",
    "Jawaazuka min fadhlik. Ilaa ayna tusaafir?"
   ],
   [
    "كَمْ حَقِيبَةً عِنْدَكَ؟",
    "Berapa koper yang kamu bawa?",
    "Kam haqiibatan ‘indak?"
   ],
   [
    "هَلْ تُفَضِّلُ مَقْعَدًا بِجَانِبِ النَّافِذَةِ؟",
    "Mau kursi di dekat jendela?",
    "Hal tufadhdhilu maq‘adan bijaanibin-naafidzah?"
   ],
   [
    "هَذِهِ بِطَاقَةُ الصُّعُودِ. هَلْ عِنْدَكَ سُؤَالٌ؟",
    "Ini boarding pass. Ada pertanyaan?",
    "Haadzihi bithaaqatush-shu‘uud. Hal ‘indaka su’aal?"
   ]
  ],
  "arabPrompt": "جَوَازُكَ مِنْ فَضْلِكَ. إِلَى أَيْنَ تُسَافِرُ؟",
  "latinPrompt": "Jawaazuka min fadhlik. Ilaa ayna tusaafir?",
  "idPrompt": "Kamu akan terbang ke Jeddah. Tunjukkan dokumen, timbang koper, pilih kursi, dan tanyakan gerbang.",
  "model": [
   "أُسَافِرُ إِلَى جُدَّةَ.",
   "عِنْدِي حَقِيبَةٌ وَاحِدَةٌ كَبِيرَةٌ.",
   "أَيْنَ بَوَّابَةُ الرِّحْلَةِ؟"
  ],
  "short": "بِطَاقَةُ الصُّعُودِ",
  "patterns": [
   [
    "أُسَافِرُ إِلَى جُدَّةَ.",
    "Aku terbang ke Jeddah."
   ],
   [
    "عِنْدِي حَقِيبَةٌ وَاحِدَةٌ كَبِيرَةٌ.",
    "Aku punya satu koper besar."
   ]
  ],
  "twister": "فَتَّشَ فَرِيدٌ فِي حَقِيبَتِهِ عَنْ جَوَازِ سَفَرِهِ"
 },
 {
  "n": 35,
  "title": "Mencari Kamar Sewa",
  "level": "A2",
  "id": "sewa-kamar",
  "hints": [
   {
    "arab": "نَعَمْ، أُرِيدُ غُرْفَةً قَرِيبَةً مِنَ الْجَامِعَةِ.",
    "latin": "Na‘am, uriidu ghurfatan qariibatan minal-jaami‘ah.",
    "arti": "Ya, aku mau kamar dekat kampus."
   },
   {
    "arab": "أَحْتَاجُ إِلَى سَرِيرٍ وَمُكَيِّفٍ وَإِنْتَرْنِتْ.",
    "latin": "Ahtaaju ilaa sariirin wa mukayyifin wa intarnit.",
    "arti": "Aku butuh tempat tidur, AC, dan internet."
   },
   {
    "arab": "هَلْ يُمْكِنُ غَدًا بَعْدَ الظُّهْرِ؟",
    "latin": "Hal yumkinu ghadan ba‘dazh-zhuhr?",
    "arti": "Bisakah besok setelah Zuhur?"
   }
  ],
  "questions": [
   [
    "أَهْلًا، هَلْ تَبْحَثُ عَنْ غُرْفَةٍ؟",
    "Halo, sedang mencari kamar?",
    "Ahlan, hal tabhatsu ‘an ghurfah?"
   ],
   [
    "كَمْ تَسْتَطِيعُ أَنْ تَدْفَعَ شَهْرِيًّا؟",
    "Berapa yang sanggup kamu bayar per bulan?",
    "Kam tastathii‘u an tadfa‘a syahriyyaa?"
   ],
   [
    "مَا الَّذِي تَحْتَاجُهُ فِي الْغُرْفَةِ؟",
    "Apa yang kamu butuhkan di kamar?",
    "Mal-ladzii tahtaajuhu fil-ghurfah?"
   ],
   [
    "مَتَى تُرِيدُ أَنْ تَرَاهَا؟",
    "Kapan ingin melihatnya?",
    "Mataa turiidu an taraahaa?"
   ]
  ],
  "arabPrompt": "أَهْلًا، هَلْ تَبْحَثُ عَنْ غُرْفَةٍ؟",
  "latinPrompt": "Ahlan, hal tabhatsu ‘an ghurfah?",
  "idPrompt": "Kamu mencari kamar dekat kampus. Tanyakan harga, fasilitas, dan jadwal melihat kamar.",
  "model": [
   "نَعَمْ، أُرِيدُ غُرْفَةً قَرِيبَةً مِنَ الْجَامِعَةِ.",
   "أَحْتَاجُ إِلَى سَرِيرٍ وَمُكَيِّفٍ وَإِنْتَرْنِتْ.",
   "هَلْ يُمْكِنُ غَدًا بَعْدَ الظُّهْرِ؟"
  ],
  "short": "غُرْفَةٌ لِلْإِيجَارِ",
  "patterns": [
   [
    "نَعَمْ، أُرِيدُ غُرْفَةً قَرِيبَةً مِنَ الْجَامِعَةِ.",
    "Ya, aku mau kamar dekat kampus."
   ],
   [
    "أَحْتَاجُ إِلَى سَرِيرٍ وَمُكَيِّفٍ وَإِنْتَرْنِتْ.",
    "Aku butuh tempat tidur, AC, dan internet."
   ]
  ],
  "twister": "اِسْتَأْجَرَ جَارِي شَقَّةً بِجَانِبِ الْجَامِعَةِ"
 },
 {
  "n": 36,
  "title": "Meminjam Buku di Perpustakaan",
  "level": "A2",
  "id": "di-perpustakaan",
  "hints": [
   {
    "arab": "أَبْحَثُ عَنْ كِتَابٍ فِي النَّحْوِ.",
    "latin": "Abhatsu ‘an kitaabin fin-nahw.",
    "arti": "Aku mencari buku nahwu."
   },
   {
    "arab": "نَعَمْ، هَذِهِ بِطَاقَتِي.",
    "latin": "Na‘am, haadzihi bithaaqatii.",
    "arti": "Ya, ini kartuku."
   },
   {
    "arab": "هَلْ يُمْكِنُ تَمْدِيدُ الْمُدَّةِ؟",
    "latin": "Hal yumkinu tamdiidul-muddah?",
    "arti": "Bisakah masa pinjam diperpanjang?"
   }
  ],
  "questions": [
   [
    "أَهْلًا، عَنْ أَيِّ كِتَابٍ تَبْحَثُ؟",
    "Halo, buku apa yang kamu cari?",
    "Ahlan, ‘an ayyi kitaabin tabhats?"
   ],
   [
    "هَلْ عِنْدَكَ بِطَاقَةُ الْمَكْتَبَةِ؟",
    "Punya kartu perpustakaan?",
    "Hal ‘indaka bithaaqatul-maktabah?"
   ],
   [
    "مُدَّةُ الِاسْتِعَارَةِ أُسْبُوعَانِ. هَلْ تَكْفِيكَ؟",
    "Masa pinjam dua minggu. Cukup?",
    "Muddatul-isti‘aarati usbuu‘aan. Hal takfiik?"
   ],
   [
    "مَتَى سَتَقْرَأُ الْكِتَابَ؟",
    "Kapan kamu akan membaca bukunya?",
    "Mataa sataqra’ul-kitaab?"
   ]
  ],
  "arabPrompt": "أَهْلًا، عَنْ أَيِّ كِتَابٍ تَبْحَثُ؟",
  "latinPrompt": "Ahlan, ‘an ayyi kitaabin tabhats?",
  "idPrompt": "Kamu ingin meminjam buku nahwu. Sebutkan bukunya, tanyakan batas pinjam, dan minta perpanjangan.",
  "model": [
   "أَبْحَثُ عَنْ كِتَابٍ فِي النَّحْوِ.",
   "نَعَمْ، هَذِهِ بِطَاقَتِي.",
   "هَلْ يُمْكِنُ تَمْدِيدُ الْمُدَّةِ؟"
  ],
  "short": "أَسْتَعِيرُ كِتَابًا",
  "patterns": [
   [
    "أَبْحَثُ عَنْ كِتَابٍ فِي النَّحْوِ.",
    "Aku mencari buku nahwu."
   ],
   [
    "نَعَمْ، هَذِهِ بِطَاقَتِي.",
    "Ya, ini kartuku."
   ]
  ],
  "twister": "كَتَبَ الْكَاتِبُ عُنْوَانَ الْكِتَابِ فِي الْمَكْتَبَةِ"
 },
 {
  "n": 37,
  "title": "Mengirim Paket di Kantor Pos",
  "level": "A2",
  "id": "kirim-paket",
  "hints": [
   {
    "arab": "أُرِيدُ أَنْ أُرْسِلَ هَدِيَّةً لِأُسْرَتِي.",
    "latin": "Uriidu an ursila hadiyyatan li’usratii.",
    "arti": "Aku ingin mengirim hadiah untuk keluargaku."
   },
   {
    "arab": "إِلَى إِنْدُونِيسِيَا بِالْبَرِيدِ السَّرِيعِ.",
    "latin": "Ilaa Induuniisiyaa bil-bariidis-sarii‘.",
    "arti": "Ke Indonesia dengan pos kilat."
   },
   {
    "arab": "كَمِ التَّكْلِفَةُ وَمَتَى يَصِلُ؟",
    "latin": "Kamit-taklifatu wa mataa yashil?",
    "arti": "Berapa biayanya dan kapan sampai?"
   }
  ],
  "questions": [
   [
    "مَاذَا تُرِيدُ أَنْ تُرْسِلَ؟",
    "Apa yang ingin kamu kirim?",
    "Maadzaa turiidu an tursil?"
   ],
   [
    "إِلَى أَيِّ بَلَدٍ؟",
    "Ke negara mana?",
    "Ilaa ayyi balad?"
   ],
   [
    "تُرِيدُ الْبَرِيدَ السَّرِيعَ أَمِ الْعَادِيَّ؟",
    "Mau pos kilat atau biasa?",
    "Turiidul-bariidas-sarii‘a amil-‘aadiyy?"
   ],
   [
    "اُكْتُبِ الْعُنْوَانَ هُنَا. هَلْ مِنْ سُؤَالٍ؟",
    "Tulis alamatnya di sini. Ada pertanyaan?",
    "Uktubil-‘unwaana hunaa. Hal min su’aal?"
   ]
  ],
  "arabPrompt": "مَاذَا تُرِيدُ أَنْ تُرْسِلَ؟",
  "latinPrompt": "Maadzaa turiidu an tursil?",
  "idPrompt": "Kamu mengirim hadiah ke keluarga. Sebutkan isi paket, tujuan, dan tanyakan biaya serta lama pengiriman.",
  "model": [
   "أُرِيدُ أَنْ أُرْسِلَ هَدِيَّةً لِأُسْرَتِي.",
   "إِلَى إِنْدُونِيسِيَا بِالْبَرِيدِ السَّرِيعِ.",
   "كَمِ التَّكْلِفَةُ وَمَتَى يَصِلُ؟"
  ],
  "short": "إِرْسَالُ طَرْدٍ",
  "patterns": [
   [
    "أُرِيدُ أَنْ أُرْسِلَ هَدِيَّةً لِأُسْرَتِي.",
    "Aku ingin mengirim hadiah untuk keluargaku."
   ],
   [
    "إِلَى إِنْدُونِيسِيَا بِالْبَرِيدِ السَّرِيعِ.",
    "Ke Indonesia dengan pos kilat."
   ]
  ],
  "twister": "أَرْسَلَ رَسُولٌ رِسَالَةً وَطَرْدًا إِلَى رَاشِدٍ"
 },
 {
  "n": 38,
  "title": "Memasak Nasi Goreng",
  "level": "A2",
  "id": "resep-masakan",
  "hints": [
   {
    "arab": "سَنَطْبُخُ الْأَرُزَّ الْمَقْلِيَّ.",
    "latin": "Sanathbukhul-aruzzal-maqliyy.",
    "arti": "Kita akan masak nasi goreng."
   },
   {
    "arab": "نَحْتَاجُ إِلَى الْأَرُزِّ وَالْبَيْضِ وَالْبَصَلِ.",
    "latin": "Nahtaaju ilal-aruzzi wal-baydhi wal-bashal.",
    "arti": "Kita butuh nasi, telur, dan bawang."
   },
   {
    "arab": "أَوَّلًا نَقْلِي الْبَصَلَ، ثُمَّ نُضِيفُ الْأَرُزَّ.",
    "latin": "Awwalan naqlil-bashal, tsumma nudhiiful-aruzz.",
    "arti": "Pertama kita tumis bawang, lalu tambahkan nasi."
   }
  ],
  "questions": [
   [
    "مَاذَا سَنَطْبُخُ الْيَوْمَ؟",
    "Apa yang akan kita masak hari ini?",
    "Maadzaa sanathbukhul-yawm?"
   ],
   [
    "مَا الْمُكَوِّنَاتُ الَّتِي نَحْتَاجُهَا؟",
    "Bahan apa yang kita butuhkan?",
    "Mal-mukawwinaatul-latii nahtaajuhaa?"
   ],
   [
    "مَا أَوَّلُ خُطْوَةٍ؟",
    "Apa langkah pertama?",
    "Maa awwalu khuthwah?"
   ],
   [
    "كَيْفَ يَكُونُ طَعْمُهُ؟",
    "Bagaimana rasanya?",
    "Kayfa yakuunu tha‘muh?"
   ]
  ],
  "arabPrompt": "مَاذَا سَنَطْبُخُ الْيَوْمَ؟",
  "latinPrompt": "Maadzaa sanathbukhul-yawm?",
  "idPrompt": "Temanmu dari Arab ingin belajar masak. Sebutkan bahan, urutan langkah, dan rasanya.",
  "model": [
   "سَنَطْبُخُ الْأَرُزَّ الْمَقْلِيَّ.",
   "نَحْتَاجُ إِلَى الْأَرُزِّ وَالْبَيْضِ وَالْبَصَلِ.",
   "أَوَّلًا نَقْلِي الْبَصَلَ، ثُمَّ نُضِيفُ الْأَرُزَّ."
  ],
  "short": "الْأَرُزُّ الْمَقْلِيُّ",
  "patterns": [
   [
    "سَنَطْبُخُ الْأَرُزَّ الْمَقْلِيَّ.",
    "Kita akan masak nasi goreng."
   ],
   [
    "نَحْتَاجُ إِلَى الْأَرُزِّ وَالْبَيْضِ وَالْبَصَلِ.",
    "Kita butuh nasi, telur, dan bawang."
   ]
  ],
  "twister": "قَلَبَ الطَّبَّاخُ الْأَرُزَّ الْمَقْلِيَّ فِي الْمِقْلَاةِ"
 },
 {
  "n": 39,
  "title": "Di Tukang Cukur",
  "level": "A2",
  "id": "di-barbershop",
  "hints": [
   {
    "arab": "أُرِيدُ قَصَّ شَعْرِي مِنْ فَضْلِكَ.",
    "latin": "Uriidu qashsha sya‘rii min fadhlik.",
    "arti": "Aku mau potong rambut."
   },
   {
    "arab": "قَلِيلًا مِنَ الْجَانِبَيْنِ فَقَطْ.",
    "latin": "Qaliilan minal-jaanibayni faqath.",
    "arti": "Sedikit saja di kedua sisi."
   },
   {
    "arab": "مُمْتَازٌ، كَمِ الْحِسَابُ؟",
    "latin": "Mumtaaz, kamil-hisaab?",
    "arti": "Bagus sekali, berapa bayarnya?"
   }
  ],
  "questions": [
   [
    "تَفَضَّلْ، مَاذَا تُرِيدُ؟",
    "Silakan, mau apa?",
    "Tafadhdhal, maadzaa turiid?"
   ],
   [
    "قَصِيرًا جِدًّا أَمْ قَلِيلًا فَقَطْ؟",
    "Pendek sekali atau sedikit saja?",
    "Qashiiran jiddan am qaliilan faqath?"
   ],
   [
    "وَمَاذَا عَنِ اللِّحْيَةِ؟",
    "Bagaimana dengan jenggotnya?",
    "Wa maadzaa ‘anil-lihyah?"
   ],
   [
    "اِنْتَهَيْنَا. مَا رَأْيُكَ؟",
    "Sudah selesai. Bagaimana menurutmu?",
    "Intahaynaa. Maa ra’yuk?"
   ]
  ],
  "arabPrompt": "تَفَضَّلْ، مَاذَا تُرِيدُ؟",
  "latinPrompt": "Tafadhdhal, maadzaa turiid?",
  "idPrompt": "Kamu ingin potong rambut sebelum acara. Jelaskan model, panjang, dan tanyakan harga.",
  "model": [
   "أُرِيدُ قَصَّ شَعْرِي مِنْ فَضْلِكَ.",
   "قَلِيلًا مِنَ الْجَانِبَيْنِ فَقَطْ.",
   "مُمْتَازٌ، كَمِ الْحِسَابُ؟"
  ],
  "short": "قُصَّ شَعْرِي قَلِيلًا",
  "patterns": [
   [
    "أُرِيدُ قَصَّ شَعْرِي مِنْ فَضْلِكَ.",
    "Aku mau potong rambut."
   ],
   [
    "قَلِيلًا مِنَ الْجَانِبَيْنِ فَقَطْ.",
    "Sedikit saja di kedua sisi."
   ]
  ],
  "twister": "حَلَقَ الْحَلَّاقُ لِحَسَنٍ قَبْلَ حُسَيْنٍ"
 },
 {
  "n": 40,
  "title": "Membalas Undangan Makan Malam",
  "level": "A2",
  "id": "undangan-makan",
  "hints": [
   {
    "arab": "بِكُلِّ سُرُورٍ، شُكْرًا عَلَى الدَّعْوَةِ.",
    "latin": "Bikulli suruur, syukran ‘alad-da‘wah.",
    "arti": "Dengan senang hati, terima kasih undangannya."
   },
   {
    "arab": "لَا آكُلُ السَّمَكَ.",
    "latin": "Laa aakulus-samak.",
    "arti": "Aku tidak makan ikan."
   },
   {
    "arab": "هَلْ أُحْضِرُ مَعِي حَلْوَى؟",
    "latin": "Hal uhdhiru ma‘ii halwaa?",
    "arti": "Bolehkah kubawa kue manis?"
   }
  ],
  "questions": [
   [
    "نَدْعُوكَ إِلَى الْعَشَاءِ. هَلْ تَأْتِي؟",
    "Kami mengundangmu makan malam. Kamu datang?",
    "Nad‘uuka ilal-‘asyaa’. Hal ta’tii?"
   ],
   [
    "هَلْ يُنَاسِبُكَ يَوْمُ الْخَمِيسِ؟",
    "Apakah hari Kamis cocok?",
    "Hal yunaasibuka yawmul-khamiis?"
   ],
   [
    "هَلْ هُنَاكَ طَعَامٌ لَا تَأْكُلُهُ؟",
    "Ada makanan yang tidak kamu makan?",
    "Hal hunaaka tha‘aamun laa ta’kuluh?"
   ],
   [
    "سَنَنْتَظِرُكَ بَعْدَ الْعِشَاءِ. هَلْ مِنْ شَيْءٍ آخَرَ؟",
    "Kami tunggu setelah Isya. Ada hal lain?",
    "Sanantazhiruka ba‘dal-‘isyaa’. Hal min syay’in aakhar?"
   ]
  ],
  "arabPrompt": "نَدْعُوكَ إِلَى الْعَشَاءِ. هَلْ تَأْتِي؟",
  "latinPrompt": "Nad‘uuka ilal-‘asyaa’. Hal ta’tii?",
  "idPrompt": "Tetanggamu mengundang makan malam. Terima undangan, tanyakan waktu, dan tawarkan membawa sesuatu.",
  "model": [
   "بِكُلِّ سُرُورٍ، شُكْرًا عَلَى الدَّعْوَةِ.",
   "لَا آكُلُ السَّمَكَ.",
   "هَلْ أُحْضِرُ مَعِي حَلْوَى؟"
  ],
  "short": "شُكْرًا لِلدَّعْوَةِ",
  "patterns": [
   [
    "بِكُلِّ سُرُورٍ، شُكْرًا عَلَى الدَّعْوَةِ.",
    "Dengan senang hati, terima kasih undangannya."
   ],
   [
    "لَا آكُلُ السَّمَكَ.",
    "Aku tidak makan ikan."
   ]
  ],
  "twister": "شَكَرَ شَاكِرٌ شَادِيًا عَلَى عَشَاءٍ شَهِيٍّ"
 },
 {
  "n": 41,
  "title": "Memperbaiki Ponsel",
  "level": "A2",
  "id": "servis-ponsel",
  "hints": [
   {
    "arab": "شَاشَةُ هَاتِفِي مَكْسُورَةٌ.",
    "latin": "Syaasyatu haatifii maksuurah.",
    "arti": "Layar ponselku pecah."
   },
   {
    "arab": "سَقَطَ مِنْ يَدِي أَمْسِ.",
    "latin": "Saqatha min yadii ams.",
    "arti": "Jatuh dari tanganku kemarin."
   },
   {
    "arab": "مَتَى أَسْتَطِيعُ أَنْ آخُذَهُ؟",
    "latin": "Mataa astathii‘u an aakhudzah?",
    "arti": "Kapan bisa kuambil?"
   }
  ],
  "questions": [
   [
    "مَا مُشْكِلَةُ هَاتِفِكَ؟",
    "Apa masalah ponselmu?",
    "Maa musykilatu haatifik?"
   ],
   [
    "كَيْفَ حَدَثَ ذَلِكَ؟",
    "Bagaimana itu terjadi?",
    "Kayfa hadatsa dzaalik?"
   ],
   [
    "التَّصْلِيحُ بِمِئَتَيْ رِيَالٍ. هَلْ تُوَافِقُ؟",
    "Perbaikannya dua ratus riyal. Setuju?",
    "At-tashliihu bimi’atay riyaal. Hal tuwaafiq?"
   ],
   [
    "اُتْرُكِ الْهَاتِفَ عِنْدَنَا. هَلْ عِنْدَكَ سُؤَالٌ؟",
    "Tinggalkan ponselnya di sini. Ada pertanyaan?",
    "Utrukil-haatifa ‘indanaa. Hal ‘indaka su’aal?"
   ]
  ],
  "arabPrompt": "مَا مُشْكِلَةُ هَاتِفِكَ؟",
  "latinPrompt": "Maa musykilatu haatifik?",
  "idPrompt": "Layar ponselmu retak. Jelaskan kerusakan, tanyakan biaya, dan kapan bisa diambil.",
  "model": [
   "شَاشَةُ هَاتِفِي مَكْسُورَةٌ.",
   "سَقَطَ مِنْ يَدِي أَمْسِ.",
   "مَتَى أَسْتَطِيعُ أَنْ آخُذَهُ؟"
  ],
  "short": "هَاتِفِي مُعَطَّلٌ",
  "patterns": [
   [
    "شَاشَةُ هَاتِفِي مَكْسُورَةٌ.",
    "Layar ponselku pecah."
   ],
   [
    "سَقَطَ مِنْ يَدِي أَمْسِ.",
    "Jatuh dari tanganku kemarin."
   ]
  ],
  "twister": "صَلَّحَ صَالِحٌ صَوْتَ هَاتِفِ صَدِيقِهِ"
 },
 {
  "n": 42,
  "title": "Apa yang Kamu Lakukan Kemarin?",
  "level": "A2",
  "id": "cerita-kemarin",
  "hints": [
   {
    "arab": "ذَهَبْتُ إِلَى السُّوقِ، ثُمَّ رَجَعْتُ.",
    "latin": "Dzahabtu ilas-suuq, tsumma raja‘t.",
    "arti": "Aku pergi ke pasar, lalu pulang."
   },
   {
    "arab": "قَرَأْتُ كِتَابًا وَنِمْتُ قَلِيلًا.",
    "latin": "Qara’tu kitaaban wa nimtu qaliilaa.",
    "arti": "Aku membaca buku dan tidur sebentar."
   },
   {
    "arab": "كَانَ يَوْمًا جَمِيلًا؛ زُرْتُ جَدَّتِي.",
    "latin": "Kaana yawman jamiilaa; zurtu jaddatii.",
    "arti": "Harinya indah; aku mengunjungi nenekku."
   }
  ],
  "questions": [
   [
    "مَاذَا فَعَلْتَ أَمْسِ فِي الصَّبَاحِ؟",
    "Apa yang kamu lakukan kemarin pagi?",
    "Maadzaa fa‘alta amsi fish-shabaah?"
   ],
   [
    "وَبَعْدَ الظُّهْرِ؟",
    "Lalu setelah Zuhur?",
    "Wa ba‘dazh-zhuhr?"
   ],
   [
    "كَيْفَ كَانَ يَوْمُكَ؟",
    "Bagaimana harimu?",
    "Kayfa kaana yawmuk?"
   ],
   [
    "هَلْ زُرْتَ أَحَدًا؟",
    "Apakah kamu mengunjungi seseorang?",
    "Hal zurta ahadaa?"
   ]
  ],
  "arabPrompt": "مَاذَا فَعَلْتَ أَمْسِ فِي الصَّبَاحِ؟",
  "latinPrompt": "Maadzaa fa‘alta amsi fish-shabaah?",
  "idPrompt": "Ceritakan kegiatan kemarin secara berurutan memakai kata kerja lampau dan kata kemudian.",
  "model": [
   "ذَهَبْتُ إِلَى السُّوقِ، ثُمَّ رَجَعْتُ.",
   "قَرَأْتُ كِتَابًا وَنِمْتُ قَلِيلًا.",
   "كَانَ يَوْمًا جَمِيلًا؛ زُرْتُ جَدَّتِي."
  ],
  "short": "مَاذَا فَعَلْتَ أَمْسِ؟",
  "patterns": [
   [
    "ذَهَبْتُ إِلَى السُّوقِ، ثُمَّ رَجَعْتُ.",
    "Aku pergi ke pasar, lalu pulang."
   ],
   [
    "قَرَأْتُ كِتَابًا وَنِمْتُ قَلِيلًا.",
    "Aku membaca buku dan tidur sebentar."
   ]
  ],
  "twister": "زُرْتُ زَمِيلِي زَيْدًا قَبْلَ زِيَارَةِ زَكَرِيَّا"
 },
 {
  "n": 43,
  "title": "Naik Taksi di Madinah",
  "level": "A2",
  "id": "taksi-kota",
  "hints": [
   {
    "arab": "إِلَى مَسْجِدِ قُبَاءٍ، بِكَمِ الْأُجْرَةُ؟",
    "latin": "Ilaa masjidi Qubaa’, bikamil-ujrah?",
    "arti": "Ke Masjid Quba, berapa tarifnya?"
   },
   {
    "arab": "نَعَمْ، هَذِهِ أَوَّلُ مَرَّةٍ.",
    "latin": "Na‘am, haadzihi awwalu marrah.",
    "arti": "Ya, ini pertama kalinya."
   },
   {
    "arab": "قِفْ هُنَا عِنْدَ الْبَابِ مِنْ فَضْلِكَ.",
    "latin": "Qif hunaa ‘indal-baabi min fadhlik.",
    "arti": "Tolong berhenti di sini dekat pintu."
   }
  ],
  "questions": [
   [
    "إِلَى أَيْنَ يَا أَخِي؟",
    "Mau ke mana, Saudaraku?",
    "Ilaa ayna yaa akhii?"
   ],
   [
    "هَلْ هَذِهِ أَوَّلُ زِيَارَةٍ لَكَ؟",
    "Apakah ini kunjungan pertamamu?",
    "Hal haadzihi awwalu ziyaaratin lak?"
   ],
   [
    "الطَّرِيقُ مُزْدَحِمٌ. هَلْ أَنْتَ مُسْتَعْجِلٌ؟",
    "Jalannya macet. Apakah kamu terburu-buru?",
    "Ath-thariiqu muzdahim. Hal anta musta‘jil?"
   ],
   [
    "وَصَلْنَا تَقْرِيبًا. أَيْنَ أَقِفُ؟",
    "Kita hampir sampai. Berhenti di mana?",
    "Washalnaa taqriibaa. Ayna aqif?"
   ]
  ],
  "arabPrompt": "إِلَى أَيْنَ يَا أَخِي؟",
  "latinPrompt": "Ilaa ayna yaa akhii?",
  "idPrompt": "Kamu naik taksi menuju Masjid Quba. Sebutkan tujuan, tanyakan tarif, dan minta berhenti.",
  "model": [
   "إِلَى مَسْجِدِ قُبَاءٍ، بِكَمِ الْأُجْرَةُ؟",
   "نَعَمْ، هَذِهِ أَوَّلُ مَرَّةٍ.",
   "قِفْ هُنَا عِنْدَ الْبَابِ مِنْ فَضْلِكَ."
  ],
  "short": "إِلَى الْمَدِينَةِ",
  "patterns": [
   [
    "إِلَى مَسْجِدِ قُبَاءٍ، بِكَمِ الْأُجْرَةُ؟",
    "Ke Masjid Quba, berapa tarifnya?"
   ],
   [
    "نَعَمْ، هَذِهِ أَوَّلُ مَرَّةٍ.",
    "Ya, ini pertama kalinya."
   ]
  ],
  "twister": "سَأَلَ سَامِي سَائِقَ السَّيَّارَةِ عَنِ السِّعْرِ"
 },
 {
  "n": 44,
  "title": "Mendaftar Kursus Bahasa",
  "level": "A2",
  "id": "daftar-kursus",
  "hints": [
   {
    "arab": "دَرَسْتُ قَلِيلًا فِي الْمَدْرَسَةِ.",
    "latin": "Darastu qaliilan fil-madrasah.",
    "arti": "Aku pernah belajar sedikit di sekolah."
   },
   {
    "arab": "يُنَاسِبُنِي الْمَسَاءُ بَعْدَ الْعَمَلِ.",
    "latin": "Yunaasibunil-masaa’u ba‘dal-‘amal.",
    "arti": "Sore setelah kerja cocok untukku."
   },
   {
    "arab": "أَتَعَلَّمُهَا لِأَفْهَمَ الْقُرْآنَ.",
    "latin": "Ata‘allamuhaa li’afhamal-qur’aan.",
    "arti": "Aku mempelajarinya agar memahami Al-Qur’an."
   }
  ],
  "questions": [
   [
    "أَهْلًا، هَلْ دَرَسْتَ الْعَرَبِيَّةَ مِنْ قَبْلُ؟",
    "Halo, pernah belajar bahasa Arab sebelumnya?",
    "Ahlan, hal darastal-‘arabiyyata min qabl?"
   ],
   [
    "أَيُّ وَقْتٍ يُنَاسِبُكَ؟",
    "Waktu mana yang cocok untukmu?",
    "Ayyu waqtin yunaasibuk?"
   ],
   [
    "لِمَاذَا تَتَعَلَّمُ الْعَرَبِيَّةَ؟",
    "Mengapa kamu belajar bahasa Arab?",
    "Limaadzaa tata‘allamul-‘arabiyyah?"
   ],
   [
    "الدِّرَاسَةُ تَبْدَأُ الْأُسْبُوعَ الْقَادِمَ. هَلْ مِنْ سُؤَالٍ؟",
    "Kelas mulai pekan depan. Ada pertanyaan?",
    "Ad-diraasatu tabda’ul-usbuu‘al-qaadim. Hal min su’aal?"
   ]
  ],
  "arabPrompt": "أَهْلًا، هَلْ دَرَسْتَ الْعَرَبِيَّةَ مِنْ قَبْلُ؟",
  "latinPrompt": "Ahlan, hal darastal-‘arabiyyata min qabl?",
  "idPrompt": "Kamu mendaftar di pusat bahasa. Jelaskan level, jadwal yang cocok, dan tujuan belajar.",
  "model": [
   "دَرَسْتُ قَلِيلًا فِي الْمَدْرَسَةِ.",
   "يُنَاسِبُنِي الْمَسَاءُ بَعْدَ الْعَمَلِ.",
   "أَتَعَلَّمُهَا لِأَفْهَمَ الْقُرْآنَ."
  ],
  "short": "أُرِيدُ التَّسْجِيلَ",
  "patterns": [
   [
    "دَرَسْتُ قَلِيلًا فِي الْمَدْرَسَةِ.",
    "Aku pernah belajar sedikit di sekolah."
   ],
   [
    "يُنَاسِبُنِي الْمَسَاءُ بَعْدَ الْعَمَلِ.",
    "Sore setelah kerja cocok untukku."
   ]
  ],
  "twister": "سَجَّلَ سَلِيمٌ اسْمَهُ فِي سِجِلِّ الدَّارِسِينَ"
 },
 {
  "n": 45,
  "title": "Perjalanan Umrah ke Makkah & Madinah",
  "level": "B1",
  "id": "umrah-makkah",
  "hints": [
   {
    "arab": "أَتَمَنَّى أَنْ أَزُورَ",
    "latin": "atamannaa an azuura",
    "arti": "berharap mengunjungi"
   },
   {
    "arab": "الْمَسْجِدُ النَّبَوِيُّ",
    "latin": "al-masjidun-nabawiy",
    "arti": "Masjid Nabawi"
   },
   {
    "arab": "أَدْعُو لِوَالِدَيَّ",
    "latin": "ad‘uu liwaalidayya",
    "arti": "berdoa untuk orang tua"
   }
  ],
  "questions": [
   [
    "تَحَدَّثْ عَنْ رِحْلَةِ عُمْرَةٍ تَتَمَنَّاهَا وَمَاذَا تُرِيدُ أَنْ تَفْعَلَ هُنَاكَ.",
    "Bayangkan kamu bersiap berangkat umrah. Ceritakan apa yang paling ingin kamu lakukan.",
    "Tahaddats ‘an rihlati ‘umratin tatamannaahaa wa maadzaa turiidu an taf‘ala hunaaka."
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ],
   [
    "مَا السَّبَبُ؟ هَلْ تَذْكُرُ مِثَالًا؟",
    "Apa alasannya? Bisa berikan contoh?",
    "Mas-sabab? Hal tadzkuru mitsaalan?"
   ],
   [
    "وَمَاذَا تُرِيدُ أَنْ تَسْأَلَنِي عَنْ هَذَا الْمَوْضُوعِ؟",
    "Apa yang ingin kamu tanyakan kepadaku tentang topik ini?",
    "Wa maadzaa turiidu an tas’alanii ‘an haadzal-mawdhuu‘?"
   ]
  ],
  "arabPrompt": "تَحَدَّثْ عَنْ رِحْلَةِ عُمْرَةٍ تَتَمَنَّاهَا وَمَاذَا تُرِيدُ أَنْ تَفْعَلَ هُنَاكَ.",
  "latinPrompt": "Tahaddats ‘an rihlati ‘umratin tatamannaahaa wa maadzaa turiidu an taf‘ala hunaaka.",
  "idPrompt": "Bayangkan kamu bersiap berangkat umrah. Ceritakan apa yang paling ingin kamu lakukan.",
  "model": [
   "أَتَمَنَّى أَنْ أَزُورَ مَكَّةَ وَالْمَدِينَةَ فِي السَّنَةِ الْقَادِمَةِ إِنْ شَاءَ اللَّهُ.",
   "أُرِيدُ أَنْ أُؤَدِّيَ الْعُمْرَةَ وَأُصَلِّيَ فِي الْمَسْجِدِ الْحَرَامِ وَأَتَحَدَّثَ بِالْعَرَبِيَّةِ مَعَ النَّاسِ هُنَاكَ."
  ],
  "short": "رِحْلَةُ الْعُمْرَةِ",
  "patterns": [
   [
    "أَتَمَنَّى أَنْ أَزُورَ",
    "berharap mengunjungi"
   ],
   [
    "الْمَسْجِدُ النَّبَوِيُّ",
    "Masjid Nabawi"
   ]
  ],
  "twister": "عَادَ عُمَرُ مِنَ الْعُمْرَةِ مَعَ عَمِّهِ عَامِرٍ"
 },
 {
  "n": 46,
  "title": "Konsultasi Singkat di Klinik",
  "level": "B1",
  "id": "kesehatan-klinik",
  "hints": [
   {
    "arab": "أَشْعُرُ بِتَعَبٍ",
    "latin": "asy‘uru bita‘abin",
    "arti": "saya merasa lelah"
   },
   {
    "arab": "مُنْذُ يَوْمَيْنِ",
    "latin": "mundzu yawmayn",
    "arti": "sejak dua hari lalu"
   },
   {
    "arab": "مَا الدَّوَاءُ الْمُنَاسِبُ؟",
    "latin": "mad-dawaa’ul-munaasib?",
    "arti": "apa obat yang sesuai?"
   }
  ],
  "questions": [
   [
    "صِفْ لِلطَّبِيبِ مَا تَشْعُرُ بِهِ عِنْدَمَا تُصَابُ بِصُدَاعٍ أَوْ زُكَامٍ.",
    "Jelaskan keluhan kesehatanmu, sudah berapa hari terasa, dan tanyakan saran dokter.",
    "Shif lith-thabiibi maa tasy‘uru bihi ‘indamaa tushaabu bishudaa‘in aw zukaam."
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ],
   [
    "مَا السَّبَبُ؟ هَلْ تَذْكُرُ مِثَالًا؟",
    "Apa alasannya? Bisa berikan contoh?",
    "Mas-sabab? Hal tadzkuru mitsaalan?"
   ],
   [
    "وَمَاذَا تُرِيدُ أَنْ تَسْأَلَنِي عَنْ هَذَا الْمَوْضُوعِ؟",
    "Apa yang ingin kamu tanyakan kepadaku tentang topik ini?",
    "Wa maadzaa turiidu an tas’alanii ‘an haadzal-mawdhuu‘?"
   ]
  ],
  "arabPrompt": "صِفْ لِلطَّبِيبِ مَا تَشْعُرُ بِهِ عِنْدَمَا تُصَابُ بِصُدَاعٍ أَوْ زُكَامٍ.",
  "latinPrompt": "Shif lith-thabiibi maa tasy‘uru bihi ‘indamaa tushaabu bishudaa‘in aw zukaam.",
  "idPrompt": "Jelaskan keluhan kesehatanmu, sudah berapa hari terasa, dan tanyakan saran dokter.",
  "model": [
   "مَرْحَبًا يَا دُكْتُور، أَشْعُرُ بِصُدَاعٍ خَفِيفٍ وَأَلَمٍ فِي الْحَلْقِ مُنْذُ يَوْمَيْنِ.",
   "أَظُنُّ أَنَّنِي لَمْ أَنَمْ جَيِّدًا.",
   "مَا النَّصِيحَةُ وَالدَّوَاءُ الْمُنَاسِبُ لِي؟"
  ],
  "short": "أَشْعُرُ بِتَعَبٍ",
  "patterns": [
   [
    "أَشْعُرُ بِتَعَبٍ",
    "saya merasa lelah"
   ],
   [
    "مُنْذُ يَوْمَيْنِ",
    "sejak dua hari lalu"
   ]
  ],
  "twister": "شَرَحَ شَرِيفٌ لِلطَّبِيبِ مَا يَشْعُرُ بِهِ"
 },
 {
  "n": 47,
  "title": "Mengapa Bahasa Arab Penting?",
  "level": "B1",
  "id": "belajar-arab",
  "hints": [
   {
    "arab": "مِنْ جِهَةٍ أُخْرَى",
    "latin": "min jihatin ukhraa",
    "arti": "di sisi lain"
   },
   {
    "arab": "فَهْمُ الْقُرْآنِ",
    "latin": "fahmul-qur’aan",
    "arti": "memahami Al-Qur’an"
   },
   {
    "arab": "مُسْتَقْبَلِي",
    "latin": "mustaqbalii",
    "arti": "masa depanku"
   }
  ],
  "questions": [
   [
    "لِمَاذَا تَعَلُّمُ اللُّغَةِ الْعَرَبِيَّةِ مُهِمٌّ فِي حَيَاتِكَ؟",
    "Sampaikan 2–3 alasan mengapa bahasa Arab bermanfaat untuk ibadah, ilmu, atau karier.",
    "Limaadzaa ta‘allumul-lughatil-‘arabiyyati muhimmun fii hayaatika?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ],
   [
    "مَا السَّبَبُ؟ هَلْ تَذْكُرُ مِثَالًا؟",
    "Apa alasannya? Bisa berikan contoh?",
    "Mas-sabab? Hal tadzkuru mitsaalan?"
   ],
   [
    "وَمَاذَا تُرِيدُ أَنْ تَسْأَلَنِي عَنْ هَذَا الْمَوْضُوعِ؟",
    "Apa yang ingin kamu tanyakan kepadaku tentang topik ini?",
    "Wa maadzaa turiidu an tas’alanii ‘an haadzal-mawdhuu‘?"
   ]
  ],
  "arabPrompt": "لِمَاذَا تَعَلُّمُ اللُّغَةِ الْعَرَبِيَّةِ مُهِمٌّ فِي حَيَاتِكَ؟",
  "latinPrompt": "Limaadzaa ta‘allumul-lughatil-‘arabiyyati muhimmun fii hayaatika?",
  "idPrompt": "Sampaikan 2–3 alasan mengapa bahasa Arab bermanfaat untuk ibadah, ilmu, atau karier.",
  "model": [
   "تَعَلُّمُ اللُّغَةِ الْعَرَبِيَّةِ مُهِمٌّ جِدًّا لِأَنَّهَا لُغَةُ الْقُرْآنِ.",
   "أَوَّلًا تُسَاعِدُنِي عَلَى فَهْمِ الصَّلَاةِ بِخُشُوعٍ، وَمِنْ جِهَةٍ أُخْرَى تَفْتَحُ لِي فُرَصًا جَدِيدَةً فِي الدِّرَاسَةِ وَالْعَمَلِ."
  ],
  "short": "لِمَاذَا الْعَرَبِيَّةُ؟",
  "patterns": [
   [
    "مِنْ جِهَةٍ أُخْرَى",
    "di sisi lain"
   ],
   [
    "فَهْمُ الْقُرْآنِ",
    "memahami Al-Qur’an"
   ]
  ],
  "twister": "تَعَلَّمَ عَلِيٌّ الْعَرَبِيَّةَ لِيُعَلِّمَهَا لِعَائِلَتِهِ"
 },
 {
  "n": 48,
  "title": "Cerita Pengalaman Masa Lalu",
  "level": "B1",
  "id": "pengalaman-liburan",
  "hints": [
   {
    "arab": "فِي السَّنَةِ الْمَاضِيَةِ",
    "latin": "fis-sanatil-maadhiyah",
    "arti": "tahun lalu"
   },
   {
    "arab": "اِسْتَمْتَعْتُ كَثِيرًا",
    "latin": "istamta‘tu katsiiran",
    "arti": "sangat menikmati"
   },
   {
    "arab": "تَجْرِبَةٌ لَا تُنْسَى",
    "latin": "tajribatun laa tunsaa",
    "arti": "pengalaman tak terlupakan"
   }
  ],
  "questions": [
   [
    "تَحَدَّثْ عَنْ أَجْمَلِ رِحْلَةٍ أَوْ تَجْرِبَةٍ مَرَرْتَ بِهَا فِي الْعَامِ الْمَاضِي.",
    "Gunakan kata kerja lampau (fi’il madhi) untuk menceritakan pengalaman berkesanmu.",
    "Tahaddats ‘an ajmali rihlatin aw tajribatin mararta bihaa fil-‘aamil-maadhiy."
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ],
   [
    "مَا السَّبَبُ؟ هَلْ تَذْكُرُ مِثَالًا؟",
    "Apa alasannya? Bisa berikan contoh?",
    "Mas-sabab? Hal tadzkuru mitsaalan?"
   ],
   [
    "وَمَاذَا تُرِيدُ أَنْ تَسْأَلَنِي عَنْ هَذَا الْمَوْضُوعِ؟",
    "Apa yang ingin kamu tanyakan kepadaku tentang topik ini?",
    "Wa maadzaa turiidu an tas’alanii ‘an haadzal-mawdhuu‘?"
   ]
  ],
  "arabPrompt": "تَحَدَّثْ عَنْ أَجْمَلِ رِحْلَةٍ أَوْ تَجْرِبَةٍ مَرَرْتَ بِهَا فِي الْعَامِ الْمَاضِي.",
  "latinPrompt": "Tahaddats ‘an ajmali rihlatin aw tajribatin mararta bihaa fil-‘aamil-maadhiy.",
  "idPrompt": "Gunakan kata kerja lampau (fi’il madhi) untuk menceritakan pengalaman berkesanmu.",
  "model": [
   "فِي السَّنَةِ الْمَاضِيَةِ سَافَرْتُ مَعَ أُسْرَتِي إِلَى مَدِينَةِ يُوجْيَاكَرْتَا.",
   "زُرْنَا أَمَاكِنَ تَارِيخِيَّةً وَتَنَاوَلْنَا طَعَامًا تَقْلِيدِيًّا، وَكَانَتْ تَجْرِبَةً رَائِعَةً لَا تُنْسَى."
  ],
  "short": "تَجْرِبَةٌ لَا تُنْسَى",
  "patterns": [
   [
    "فِي السَّنَةِ الْمَاضِيَةِ",
    "tahun lalu"
   ],
   [
    "اِسْتَمْتَعْتُ كَثِيرًا",
    "sangat menikmati"
   ]
  ],
  "twister": "رَوَى رَائِدٌ لِرِفَاقِهِ ذِكْرَيَاتِ رِحْلَتِهِ"
 },
 {
  "n": 49,
  "title": "Menceritakan & Mengulas Film",
  "level": "B1",
  "id": "ulasan-film",
  "hints": [
   {
    "arab": "تَدُورُ الْقِصَّةُ حَوْلَ صَدَاقَةٍ بَيْنَ طَالِبَيْنِ.",
    "latin": "Taduurul-qishshatu hawla shadaaqatin bayna thaalibayn.",
    "arti": "Ceritanya tentang persahabatan dua pelajar."
   },
   {
    "arab": "أَعْجَبَنِي الْبَطَلُ لِأَنَّهُ يُسَاعِدُ أَصْدِقَاءَهُ.",
    "latin": "A‘jabanil-bathalu li’annahu yusaa‘idu ashdiqaa’ah.",
    "arti": "Aku suka tokoh utamanya karena membantu teman-temannya."
   },
   {
    "arab": "أَنْصَحُ بِهِ لِأَنَّ رِسَالَتَهُ مُلْهِمَةٌ.",
    "latin": "Anshahu bihi li’anna risaalatahu mulhimah.",
    "arti": "Aku merekomendasikannya karena pesannya menginspirasi."
   }
  ],
  "questions": [
   [
    "شَاهَدْتَ فِلْمًا مُؤَخَّرًا. عَمَّ تَدُورُ قِصَّتُهُ؟",
    "Kamu baru menonton film. Tentang apa ceritanya?",
    "Syaahadta filman mu’akhkharan. ‘Amma taduuru qishshatuh?"
   ],
   [
    "أَيُّ شَخْصِيَّةٍ أَعْجَبَتْكَ وَلِمَاذَا؟",
    "Karakter mana yang kamu suka dan mengapa?",
    "Ayyu syakhshiyyatin a‘jabatka wa limaadzaa?"
   ],
   [
    "مَا الْمَشْهَدُ الَّذِي تَتَذَكَّرُهُ أَكْثَرَ؟",
    "Adegan apa yang paling kamu ingat?",
    "Mal-masyhadul-ladzii tatadzakkaruhu aktsar?"
   ],
   [
    "لِمَنْ تَنْصَحُ بِمُشَاهَدَةِ هَذَا الْفِلْمِ؟",
    "Kepada siapa kamu merekomendasikan film ini?",
    "Liman tanshahu bimusyaahadati haadzal-film?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ]
  ],
  "arabPrompt": "شَاهَدْتَ فِلْمًا مُؤَخَّرًا. عَمَّ تَدُورُ قِصَّتُهُ؟",
  "latinPrompt": "Syaahadta filman mu’akhkharan. ‘Amma taduuru qishshatuh?",
  "idPrompt": "Seusai menonton, tutor ingin mendengar ulasanmu tanpa membocorkan akhir cerita. Ceritakan alur singkat, karakter, dan alasan rekomendasimu.",
  "model": [
   "تَدُورُ الْقِصَّةُ حَوْلَ صَدَاقَةٍ بَيْنَ طَالِبَيْنِ.",
   "أَعْجَبَنِي الْبَطَلُ لِأَنَّهُ يُسَاعِدُ أَصْدِقَاءَهُ.",
   "أَنْصَحُ بِهِ لِأَنَّ رِسَالَتَهُ مُلْهِمَةٌ."
  ],
  "short": "مَا رَأْيُكَ فِي الْفِيلْمِ؟",
  "patterns": [
   [
    "تَدُورُ الْقِصَّةُ حَوْلَ صَدَاقَةٍ بَيْنَ طَالِبَيْنِ.",
    "Ceritanya tentang persahabatan dua pelajar."
   ],
   [
    "أَعْجَبَنِي الْبَطَلُ لِأَنَّهُ يُسَاعِدُ أَصْدِقَاءَهُ.",
    "Aku suka tokoh utamanya karena membantu teman-temannya."
   ]
  ],
  "twister": "نَقَدَ نَاقِدٌ نِهَايَةَ الْفِيلْمِ نَقْدًا دَقِيقًا"
 },
 {
  "n": 50,
  "title": "Melaporkan Tas yang Hilang",
  "level": "B1",
  "id": "barang-hilang",
  "hints": [
   {
    "arab": "فَقَدْتُ حَقِيبَةً سَوْدَاءَ صَغِيرَةً.",
    "latin": "Faqadtu haqiibatan sawdaa’a shaghiirah.",
    "arti": "Saya kehilangan tas hitam kecil."
   },
   {
    "arab": "تَرَكْتُهَا بِجَانِبِ الْمَقْعَدِ قَبْلَ سَاعَةٍ.",
    "latin": "Taraktuhaa bijaanibil-maq‘adi qabla saa‘ah.",
    "arti": "Saya meninggalkannya di sebelah kursi sejam lalu."
   },
   {
    "arab": "سَأَعُودُ غَدًا لِلسُّؤَالِ عَنْهَا.",
    "latin": "Sa‘uudu ghadan lis-su’aali ‘anhaa.",
    "arti": "Saya akan kembali besok untuk menanyakannya."
   }
  ],
  "questions": [
   [
    "أَنَا مُوَظَّفُ الْمَحَطَّةِ. مَاذَا فَقَدْتَ؟",
    "Saya petugas stasiun. Apa yang hilang?",
    "Anaa muwazhzhaful-mahaththah. Maadzaa faqadt?"
   ],
   [
    "كَيْفَ تَصِفُ شَكْلَ الْحَقِيبَةِ؟",
    "Bagaimana ciri tasnya?",
    "Kayfa tashifu syaklal-haqiibah?"
   ],
   [
    "أَيْنَ رَأَيْتَهَا لِآخِرِ مَرَّةٍ؟",
    "Di mana terakhir kali kamu melihatnya?",
    "Ayna ra’aytahaa li’aakhiri marrah?"
   ],
   [
    "مَاذَا سَتَفْعَلُ إِذَا لَمْ نَجِدْهَا الْيَوْمَ؟",
    "Apa yang akan kamu lakukan jika hari ini belum ditemukan?",
    "Maadzaa sataf‘alu idzaa lam najidhal-yawm?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ]
  ],
  "arabPrompt": "أَنَا مُوَظَّفُ الْمَحَطَّةِ. مَاذَا فَقَدْتَ؟",
  "latinPrompt": "Anaa muwazhzhaful-mahaththah. Maadzaa faqadt?",
  "idPrompt": "Tasmu tertinggal di stasiun. Tutor adalah petugas barang hilang. Jelaskan ciri tas, urutan kejadian, dan tindak lanjut tanpa memakai data pribadi asli.",
  "model": [
   "فَقَدْتُ حَقِيبَةً سَوْدَاءَ صَغِيرَةً.",
   "تَرَكْتُهَا بِجَانِبِ الْمَقْعَدِ قَبْلَ سَاعَةٍ.",
   "سَأَعُودُ غَدًا لِلسُّؤَالِ عَنْهَا."
  ],
  "short": "فَقَدْتُ حَقِيبَتِي",
  "patterns": [
   [
    "فَقَدْتُ حَقِيبَةً سَوْدَاءَ صَغِيرَةً.",
    "Saya kehilangan tas hitam kecil."
   ],
   [
    "تَرَكْتُهَا بِجَانِبِ الْمَقْعَدِ قَبْلَ سَاعَةٍ.",
    "Saya meninggalkannya di sebelah kursi sejam lalu."
   ]
  ],
  "twister": "بَحَثَ بَشِيرٌ عَنْ حَقِيبَتِهِ بَيْنَ الْحَقَائِبِ"
 },
 {
  "n": 51,
  "title": "Mengajukan Keluhan dengan Sopan",
  "level": "B1",
  "id": "keluhan-pesanan",
  "hints": [
   {
    "arab": "عَفْوًا، وَصَلَنِي مُنْتَجٌ مُخْتَلِفٌ.",
    "latin": "‘Afwan, washalanii muntajun mukhtalif.",
    "arti": "Maaf, saya menerima produk yang berbeda."
   },
   {
    "arab": "طَلَبْتُ الْأَزْرَقَ وَلَكِنَّنِي اسْتَلَمْتُ الْأَحْمَرَ.",
    "latin": "Thalabtu al-azraqa wa laakinnii istalamtu al-ahmar.",
    "arti": "Saya memesan biru, tetapi menerima merah."
   },
   {
    "arab": "أُفَضِّلُ الِاسْتِبْدَالَ إِنْ أَمْكَنَ.",
    "latin": "Ufadhdhilul-istibdaala in amkan.",
    "arti": "Saya memilih penggantian jika memungkinkan."
   }
  ],
  "questions": [
   [
    "خِدْمَةُ الْعُمَلَاءِ، كَيْفَ أُسَاعِدُكَ؟",
    "Layanan pelanggan, apa yang bisa saya bantu?",
    "Khidmatul-‘umalaa’, kayfa usaa‘iduk?"
   ],
   [
    "مَا الْفَرْقُ بَيْنَ الطَّلَبِ وَالْمُنْتَجِ الَّذِي وَصَلَ؟",
    "Apa perbedaan pesananmu dengan produk yang datang?",
    "Mal-farqu baynath-thalabi wal-muntajil-ladzii washal?"
   ],
   [
    "هَلْ تُفَضِّلُ الِاسْتِبْدَالَ أَمِ اسْتِرْدَادَ الْمَبْلَغِ؟",
    "Kamu memilih penggantian atau pengembalian uang?",
    "Hal tufadhdhilul-istibdaala amistirdaadal-mablagh?"
   ],
   [
    "مَتَى يُنَاسِبُكَ اسْتِلَامُ الْبَدِيلِ؟",
    "Kapan kamu bisa menerima barang pengganti?",
    "Mataa yunaasibukastilaamul-badiil?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ]
  ],
  "arabPrompt": "خِدْمَةُ الْعُمَلَاءِ، كَيْفَ أُسَاعِدُكَ؟",
  "latinPrompt": "Khidmatul-‘umalaa’, kayfa usaa‘iduk?",
  "idPrompt": "Pesanan yang datang berbeda dari yang kamu pilih. Tutor menjadi petugas layanan pelanggan. Jelaskan masalah, berikan alasan, dan minta solusi.",
  "model": [
   "عَفْوًا، وَصَلَنِي مُنْتَجٌ مُخْتَلِفٌ.",
   "طَلَبْتُ الْأَزْرَقَ وَلَكِنَّنِي اسْتَلَمْتُ الْأَحْمَرَ.",
   "أُفَضِّلُ الِاسْتِبْدَالَ إِنْ أَمْكَنَ."
  ],
  "short": "لَدَيَّ شَكْوَى",
  "patterns": [
   [
    "عَفْوًا، وَصَلَنِي مُنْتَجٌ مُخْتَلِفٌ.",
    "Maaf, saya menerima produk yang berbeda."
   ],
   [
    "طَلَبْتُ الْأَزْرَقَ وَلَكِنَّنِي اسْتَلَمْتُ الْأَحْمَرَ.",
    "Saya memesan biru, tetapi menerima merah."
   ]
  ],
  "twister": "شَكَا شَاكِرٌ مِنَ الضَّجِيجِ فِي الشَّارِعِ"
 },
 {
  "n": 52,
  "title": "Menyusun Rencana Liburan",
  "level": "B1",
  "id": "rencana-liburan",
  "hints": [
   {
    "arab": "أَقْتَرِحُ زِيَارَةَ الْجِبَالِ لِأَنَّ الْجَوَّ لَطِيفٌ.",
    "latin": "Aqtarihu ziyaaratal-jibaali li’annal-jawwa lathiif.",
    "arti": "Saya mengusulkan ke pegunungan karena cuacanya nyaman."
   },
   {
    "arab": "نُخَصِّصُ نِصْفَ الْمَبْلَغِ لِلسَّكَنِ.",
    "latin": "Nukhashshishu nishfal-mablaghi lis-sakan.",
    "arti": "Kita alokasikan setengah anggaran untuk penginapan."
   },
   {
    "arab": "إِذَا نَزَلَ الْمَطَرُ نَزُورُ الْمَتْحَفَ.",
    "latin": "Idzaa nazalal-matharu nazuurul-mathaf.",
    "arti": "Jika hujan, kita mengunjungi museum."
   }
  ],
  "questions": [
   [
    "لَدَيْنَا ثَلَاثَةُ أَيَّامٍ لِلْعُطْلَةِ. إِلَى أَيْنَ نَذْهَبُ؟",
    "Kita punya tiga hari libur. Ke mana kita pergi?",
    "Ladaynaa tsalaatsatu ayyaamin lil-‘uthlah. Ilaa ayna nadzhab?"
   ],
   [
    "لِمَاذَا تُفَضِّلُ هَذَا الْمَكَانَ؟",
    "Mengapa kamu memilih tempat itu?",
    "Limaadzaa tufadhdhilu haadzal-makaan?"
   ],
   [
    "كَيْفَ نُوَزِّعُ الْمِيزَانِيَّةَ؟",
    "Bagaimana kita membagi anggaran?",
    "Kayfa nuwazzi‘ul-miizaaniyyah?"
   ],
   [
    "مَا الْخُطَّةُ الْبَدِيلَةُ إِذَا نَزَلَ الْمَطَرُ؟",
    "Apa rencana alternatif jika hujan?",
    "Mal-khuththatul-badiilatu idzaa nazalal-mathar?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ]
  ],
  "arabPrompt": "لَدَيْنَا ثَلَاثَةُ أَيَّامٍ لِلْعُطْلَةِ. إِلَى أَيْنَ نَذْهَبُ؟",
  "latinPrompt": "Ladaynaa tsalaatsatu ayyaamin lil-‘uthlah. Ilaa ayna nadzhab?",
  "idPrompt": "Kamu merencanakan perjalanan bersama tutor. Bandingkan tujuan, atur anggaran imajiner, lalu siapkan alternatif jika hujan.",
  "model": [
   "أَقْتَرِحُ زِيَارَةَ الْجِبَالِ لِأَنَّ الْجَوَّ لَطِيفٌ.",
   "نُخَصِّصُ نِصْفَ الْمَبْلَغِ لِلسَّكَنِ.",
   "إِذَا نَزَلَ الْمَطَرُ نَزُورُ الْمَتْحَفَ."
  ],
  "short": "خُطَّةُ الْعُطْلَةِ",
  "patterns": [
   [
    "أَقْتَرِحُ زِيَارَةَ الْجِبَالِ لِأَنَّ الْجَوَّ لَطِيفٌ.",
    "Saya mengusulkan ke pegunungan karena cuacanya nyaman."
   ],
   [
    "نُخَصِّصُ نِصْفَ الْمَبْلَغِ لِلسَّكَنِ.",
    "Kita alokasikan setengah anggaran untuk penginapan."
   ]
  ],
  "twister": "خَطَّطَ خَالِدٌ لِرِحْلَةٍ خَرِيفِيَّةٍ مَعَ خَالِهِ"
 },
 {
  "n": 53,
  "title": "Diskusi Buku dengan Teman",
  "level": "B1",
  "id": "klub-buku",
  "hints": [
   {
    "arab": "قَرَأْتُ كِتَابًا عَنْ تَنْظِيمِ الْوَقْتِ.",
    "latin": "Qara’tu kitaaban ‘an tanzhiimil-waqt.",
    "arti": "Saya membaca buku tentang pengelolaan waktu."
   },
   {
    "arab": "يُوَضِّحُ أَهَمِّيَّةَ الْعَادَاتِ الصَّغِيرَةِ.",
    "latin": "Yuwadhdhihu ahammiyyatal-‘aadaatish-shaghiirah.",
    "arti": "Buku itu menjelaskan pentingnya kebiasaan kecil."
   },
   {
    "arab": "سَأُخَصِّصُ وَقْتًا لِلْقِرَاءَةِ كُلَّ يَوْمٍ.",
    "latin": "Sa’ukhashshishu waqtan lil-qiraa’ati kulla yawm.",
    "arti": "Saya akan meluangkan waktu membaca setiap hari."
   }
  ],
  "questions": [
   [
    "مَا الْكِتَابُ الَّذِي قَرَأْتَهُ مُؤَخَّرًا؟",
    "Buku apa yang baru kamu baca?",
    "Mal-kitaabul-ladzii qara’tahu mu’akhkharan?"
   ],
   [
    "مَا فِكْرَتُهُ الرَّئِيسِيَّةُ؟",
    "Apa gagasan utamanya?",
    "Maa fikratuhur-ra’iisiyyah?"
   ],
   [
    "هَلْ تَذْكُرُ مِثَالًا مُفِيدًا مِنَ الْكِتَابِ؟",
    "Bisakah kamu memberikan contoh bermanfaat dari buku itu?",
    "Hal tadzkuru mitsaalan mufiidan minal-kitaab?"
   ],
   [
    "كَيْفَ تُطَبِّقُ هَذِهِ الْفِكْرَةَ فِي حَيَاتِكَ؟",
    "Bagaimana kamu menerapkan gagasan itu dalam hidupmu?",
    "Kayfa tuthabbiqu haadzihil-fikrata fii hayaatik?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ]
  ],
  "arabPrompt": "مَا الْكِتَابُ الَّذِي قَرَأْتَهُ مُؤَخَّرًا؟",
  "latinPrompt": "Mal-kitaabul-ladzii qara’tahu mu’akhkharan?",
  "idPrompt": "Kamu menghadiri klub baca. Tutor menanyakan buku yang kamu baca, gagasan utama, dan manfaatnya. Gunakan penghubung alasan dan contoh.",
  "model": [
   "قَرَأْتُ كِتَابًا عَنْ تَنْظِيمِ الْوَقْتِ.",
   "يُوَضِّحُ أَهَمِّيَّةَ الْعَادَاتِ الصَّغِيرَةِ.",
   "سَأُخَصِّصُ وَقْتًا لِلْقِرَاءَةِ كُلَّ يَوْمٍ."
  ],
  "short": "مُنَاقَشَةُ كِتَابٍ",
  "patterns": [
   [
    "قَرَأْتُ كِتَابًا عَنْ تَنْظِيمِ الْوَقْتِ.",
    "Saya membaca buku tentang pengelolaan waktu."
   ],
   [
    "يُوَضِّحُ أَهَمِّيَّةَ الْعَادَاتِ الصَّغِيرَةِ.",
    "Buku itu menjelaskan pentingnya kebiasaan kecil."
   ]
  ],
  "twister": "نَاقَشَ نَبِيلٌ نَصًّا نَادِرًا مَعَ نَادِرٍ"
 },
 {
  "n": 54,
  "title": "Adab Ziarah di Masjid Nabawi",
  "level": "B1",
  "id": "kunjungan-raudhah",
  "hints": [
   {
    "arab": "أَتَوَضَّأُ وَأَلْبَسُ ثِيَابًا نَظِيفَةً.",
    "latin": "Atawadhdha’u wa albasu tsiyaaban nazhiifah.",
    "arti": "Aku berwudu dan memakai pakaian bersih."
   },
   {
    "arab": "أَخْفِضُ صَوْتِي لِأَنَّ الْمَكَانَ لَهُ حُرْمَةٌ.",
    "latin": "Akhfidhu shawtii li’annal-makaana lahu hurmah.",
    "arti": "Aku merendahkan suara karena tempat itu mulia."
   },
   {
    "arab": "أَصْبِرُ وَلَا أُزَاحِمُ الْآخَرِينَ.",
    "latin": "Ashbiru wa laa uzaahimul-aakhariin.",
    "arti": "Aku bersabar dan tidak mendesak orang lain."
   }
  ],
  "questions": [
   [
    "كَيْفَ تَسْتَعِدُّ لِزِيَارَةِ الْمَسْجِدِ النَّبَوِيِّ؟",
    "Bagaimana kamu bersiap mengunjungi Masjid Nabawi?",
    "Kayfa tasta‘iddu liziyaaratil-masjidin-nabawiyy?"
   ],
   [
    "مَا الْآدَابُ الَّتِي تَحْرِصُ عَلَيْهَا؟",
    "Adab apa yang kamu jaga?",
    "Mal-aadaabul-latii tahrishu ‘alayhaa?"
   ],
   [
    "كَيْفَ تَتَصَرَّفُ إِذَا اشْتَدَّ الزِّحَامُ؟",
    "Apa yang kamu lakukan jika sangat padat?",
    "Kayfa tatasharrafu idzasytaddaz-zihaam?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ]
  ],
  "arabPrompt": "كَيْفَ تَسْتَعِدُّ لِزِيَارَةِ الْمَسْجِدِ النَّبَوِيِّ؟",
  "latinPrompt": "Kayfa tasta‘iddu liziyaaratil-masjidin-nabawiyy?",
  "idPrompt": "Pembimbing bertanya tentang rencanamu di Masjid Nabawi. Jelaskan persiapan, adab, dan perasaanmu.",
  "model": [
   "أَتَوَضَّأُ وَأَلْبَسُ ثِيَابًا نَظِيفَةً.",
   "أَخْفِضُ صَوْتِي لِأَنَّ الْمَكَانَ لَهُ حُرْمَةٌ.",
   "أَصْبِرُ وَلَا أُزَاحِمُ الْآخَرِينَ."
  ],
  "short": "آدَابُ الزِّيَارَةِ",
  "patterns": [
   [
    "أَتَوَضَّأُ وَأَلْبَسُ ثِيَابًا نَظِيفَةً.",
    "Aku berwudu dan memakai pakaian bersih."
   ],
   [
    "أَخْفِضُ صَوْتِي لِأَنَّ الْمَكَانَ لَهُ حُرْمَةٌ.",
    "Aku merendahkan suara karena tempat itu mulia."
   ]
  ],
  "twister": "زَارَ زَيْدٌ الْمَسْجِدَ النَّبَوِيَّ وَالْتَزَمَ بِآدَابِ الزِّيَارَةِ"
 },
 {
  "n": 55,
  "title": "Jamaah Terpisah dari Rombongan",
  "level": "B1",
  "id": "jamaah-tersesat",
  "hints": [
   {
    "arab": "خَرَجْتُ مِنَ الْحَرَمِ وَلَمْ أَجِدْ مَجْمُوعَتِي.",
    "latin": "Kharajtu minal-harami wa lam ajid majmuu‘atii.",
    "arti": "Aku keluar dari Haram dan tidak menemukan rombonganku."
   },
   {
    "arab": "فُنْدُقِي قَرِيبٌ مِنْ بُرْجِ السَّاعَةِ.",
    "latin": "Funduqii qariibun min burjis-saa‘ah.",
    "arti": "Hotelku dekat Menara Jam."
   },
   {
    "arab": "رَقْمُ هَاتِفِهِ مَكْتُوبٌ عَلَى بِطَاقَتِي.",
    "latin": "Raqmu haatifihi maktuubun ‘alaa bithaaqatii.",
    "arti": "Nomor teleponnya tertulis di kartuku."
   }
  ],
  "questions": [
   [
    "مَاذَا حَدَثَ لَكَ؟",
    "Apa yang terjadi padamu?",
    "Maadzaa hadatsa lak?"
   ],
   [
    "هَلْ تَتَذَكَّرُ اسْمَ فُنْدُقِكَ أَوْ مَكَانَهُ؟",
    "Ingat nama atau lokasi hotelmu?",
    "Hal tatadzakkarusma funduqika aw makaanah?"
   ],
   [
    "كَيْفَ يُمْكِنُنَا التَّوَاصُلُ مَعَ مُرْشِدِكَ؟",
    "Bagaimana kami menghubungi pembimbingmu?",
    "Kayfa yumkinunat-tawaashulu ma‘a mursyidik?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ]
  ],
  "arabPrompt": "مَاذَا حَدَثَ لَكَ؟",
  "latinPrompt": "Maadzaa hadatsa lak?",
  "idPrompt": "Kamu terpisah dari rombongan di Makkah. Jelaskan kejadian, ciri hotel, dan minta bantuan petugas.",
  "model": [
   "خَرَجْتُ مِنَ الْحَرَمِ وَلَمْ أَجِدْ مَجْمُوعَتِي.",
   "فُنْدُقِي قَرِيبٌ مِنْ بُرْجِ السَّاعَةِ.",
   "رَقْمُ هَاتِفِهِ مَكْتُوبٌ عَلَى بِطَاقَتِي."
  ],
  "short": "أَيْنَ مَجْمُوعَتِي؟",
  "patterns": [
   [
    "خَرَجْتُ مِنَ الْحَرَمِ وَلَمْ أَجِدْ مَجْمُوعَتِي.",
    "Aku keluar dari Haram dan tidak menemukan rombonganku."
   ],
   [
    "فُنْدُقِي قَرِيبٌ مِنْ بُرْجِ السَّاعَةِ.",
    "Hotelku dekat Menara Jam."
   ]
  ],
  "twister": "فَارَقَ فَرِيدٌ رِفَاقَهُ فِي طَرِيقِ الْعَوْدَةِ"
 },
 {
  "n": 56,
  "title": "Menyesuaikan Diri di Kota Baru",
  "level": "B1",
  "id": "pindah-kota",
  "hints": [
   {
    "arab": "انْتَقَلْتُ لِأَنَّنِي حَصَلْتُ عَلَى مِنْحَةٍ دِرَاسِيَّةٍ.",
    "latin": "Intaqaltu li’annanii hashaltu ‘alaa minhatin diraasiyyah.",
    "arti": "Aku pindah karena mendapat beasiswa."
   },
   {
    "arab": "كَانَ فَهْمُ اللَّهْجَةِ الْمَحَلِّيَّةِ صَعْبًا.",
    "latin": "Kaana fahmul-lahjatil-mahalliyyati sha‘baa.",
    "arti": "Memahami dialek setempat itu sulit."
   },
   {
    "arab": "تَعَرَّفْتُ عَلَى جِيرَانِي وَتَدَرَّبْتُ مَعَهُمْ.",
    "latin": "Ta‘arraftu ‘alaa jiiraanii wa tadarrabtu ma‘ahum.",
    "arti": "Aku berkenalan dengan tetangga dan berlatih bersama mereka."
   }
  ],
  "questions": [
   [
    "لِمَاذَا انْتَقَلْتَ إِلَى هَذِهِ الْمَدِينَةِ؟",
    "Mengapa kamu pindah ke kota ini?",
    "Limaadzantaqalta ilaa haadzihil-madiinah?"
   ],
   [
    "مَا أَصْعَبُ شَيْءٍ وَاجَهْتَهُ فِي الْبِدَايَةِ؟",
    "Apa hal tersulit di awal?",
    "Maa ash‘abu syay’in waajahtahu fil-bidaayah?"
   ],
   [
    "كَيْفَ تَغَلَّبْتَ عَلَى ذَلِكَ؟",
    "Bagaimana kamu mengatasinya?",
    "Kayfa taghallabta ‘alaa dzaalik?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ]
  ],
  "arabPrompt": "لِمَاذَا انْتَقَلْتَ إِلَى هَذِهِ الْمَدِينَةِ؟",
  "latinPrompt": "Limaadzantaqalta ilaa haadzihil-madiinah?",
  "idPrompt": "Ceritakan pengalaman pindah kota: alasan, kesulitan awal, dan cara mengatasinya.",
  "model": [
   "انْتَقَلْتُ لِأَنَّنِي حَصَلْتُ عَلَى مِنْحَةٍ دِرَاسِيَّةٍ.",
   "كَانَ فَهْمُ اللَّهْجَةِ الْمَحَلِّيَّةِ صَعْبًا.",
   "تَعَرَّفْتُ عَلَى جِيرَانِي وَتَدَرَّبْتُ مَعَهُمْ."
  ],
  "short": "الْحَيَاةُ فِي الْمَدِينَةِ",
  "patterns": [
   [
    "انْتَقَلْتُ لِأَنَّنِي حَصَلْتُ عَلَى مِنْحَةٍ دِرَاسِيَّةٍ.",
    "Aku pindah karena mendapat beasiswa."
   ],
   [
    "كَانَ فَهْمُ اللَّهْجَةِ الْمَحَلِّيَّةِ صَعْبًا.",
    "Memahami dialek setempat itu sulit."
   ]
  ],
  "twister": "تَعَرَّفَ عَادِلٌ عَلَى عَادَاتِ أَهْلِ الْمَدِينَةِ"
 },
 {
  "n": 57,
  "title": "Membangun Pola Hidup Sehat",
  "level": "B1",
  "id": "pola-hidup-sehat",
  "hints": [
   {
    "arab": "قِلَّةُ النَّوْمِ تُؤَثِّرُ فِي التَّرْكِيزِ.",
    "latin": "Qillatun-nawmi tu’atstsiru fit-tarkiiz.",
    "arti": "Kurang tidur memengaruhi konsentrasi."
   },
   {
    "arab": "أَمْشِي كُلَّ صَبَاحٍ وَأَشْرَبُ مَاءً كَافِيًا.",
    "latin": "Amsyii kulla shabaahin wa asyrabu maa’an kaafiyaa.",
    "arti": "Aku berjalan tiap pagi dan cukup minum."
   },
   {
    "arab": "أَغْلِقْ هَاتِفَكَ قَبْلَ النَّوْمِ بِنِصْفِ سَاعَةٍ.",
    "latin": "Aghliq haatifaka qablan-nawmi binishfi saa‘ah.",
    "arti": "Matikan ponsel setengah jam sebelum tidur."
   }
  ],
  "questions": [
   [
    "أَنَا أَسْهَرُ كَثِيرًا وَأَشْعُرُ بِالتَّعَبِ. مَا رَأْيُكَ؟",
    "Aku sering begadang dan lelah. Menurutmu bagaimana?",
    "Ana asharu katsiiran wa asy‘uru bit-ta‘ab. Maa ra’yuk?"
   ],
   [
    "كَيْفَ تُحَافِظُ أَنْتَ عَلَى صِحَّتِكَ؟",
    "Bagaimana kamu menjaga kesehatan?",
    "Kayfa tuhaafizhu anta ‘alaa shihhatik?"
   ],
   [
    "بِأَيِّ عَادَةٍ صَغِيرَةٍ أَبْدَأُ؟",
    "Kebiasaan kecil apa yang sebaiknya kumulai?",
    "Bi’ayyi ‘aadatin shaghiiratin abda’?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ]
  ],
  "arabPrompt": "أَنَا أَسْهَرُ كَثِيرًا وَأَشْعُرُ بِالتَّعَبِ. مَا رَأْيُكَ؟",
  "latinPrompt": "Ana asharu katsiiran wa asy‘uru bit-ta‘ab. Maa ra’yuk?",
  "idPrompt": "Temanmu sering begadang. Ceritakan kebiasaanmu, beri alasan, dan sarankan perubahan kecil.",
  "model": [
   "قِلَّةُ النَّوْمِ تُؤَثِّرُ فِي التَّرْكِيزِ.",
   "أَمْشِي كُلَّ صَبَاحٍ وَأَشْرَبُ مَاءً كَافِيًا.",
   "أَغْلِقْ هَاتِفَكَ قَبْلَ النَّوْمِ بِنِصْفِ سَاعَةٍ."
  ],
  "short": "عَادَاتٌ صِحِّيَّةٌ",
  "patterns": [
   [
    "قِلَّةُ النَّوْمِ تُؤَثِّرُ فِي التَّرْكِيزِ.",
    "Kurang tidur memengaruhi konsentrasi."
   ],
   [
    "أَمْشِي كُلَّ صَبَاحٍ وَأَشْرَبُ مَاءً كَافِيًا.",
    "Aku berjalan tiap pagi dan cukup minum."
   ]
  ],
  "twister": "اِعْتَادَ عِمَادٌ عَادَةً صِحِّيَّةً جَدِيدَةً"
 },
 {
  "n": 58,
  "title": "Pengalaman Menjadi Relawan",
  "level": "B1",
  "id": "kerja-sukarela",
  "hints": [
   {
    "arab": "شَارَكْتُ فِي تَوْزِيعِ الطَّعَامِ فِي رَمَضَانَ.",
    "latin": "Syaaraktu fii tawzii‘ith-tha‘aami fii Ramadhaan.",
    "arti": "Aku ikut membagikan makanan di Ramadan."
   },
   {
    "arab": "كُنْتُ أُنَظِّمُ الْمُتَطَوِّعِينَ.",
    "latin": "Kuntu unazhzhimul-mutathawwi‘iin.",
    "arti": "Aku bertugas mengatur para relawan."
   },
   {
    "arab": "تَعَلَّمْتُ أَنَّ التَّعَاوُنَ يُسَهِّلُ الْعَمَلَ.",
    "latin": "Ta‘allamtu annat-ta‘aawuna yusahhilul-‘amal.",
    "arti": "Aku belajar bahwa kerja sama mempermudah pekerjaan."
   }
  ],
  "questions": [
   [
    "هَلْ شَارَكْتَ فِي عَمَلٍ تَطَوُّعِيٍّ؟",
    "Pernah ikut kegiatan sukarela?",
    "Hal syaarakta fii ‘amalin tathawwu‘iyy?"
   ],
   [
    "مَا كَانَ دَوْرُكَ فِيهِ؟",
    "Apa peranmu di sana?",
    "Maa kaana dawruka fiih?"
   ],
   [
    "مَاذَا تَعَلَّمْتَ مِنْ هَذِهِ التَّجْرِبَةِ؟",
    "Apa yang kamu pelajari dari pengalaman itu?",
    "Maadzaa ta‘allamta min haadzihit-tajribah?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ]
  ],
  "arabPrompt": "هَلْ شَارَكْتَ فِي عَمَلٍ تَطَوُّعِيٍّ؟",
  "latinPrompt": "Hal syaarakta fii ‘amalin tathawwu‘iyy?",
  "idPrompt": "Ceritakan kegiatan sosial yang pernah atau ingin kamu ikuti, peranmu, dan pelajarannya.",
  "model": [
   "شَارَكْتُ فِي تَوْزِيعِ الطَّعَامِ فِي رَمَضَانَ.",
   "كُنْتُ أُنَظِّمُ الْمُتَطَوِّعِينَ.",
   "تَعَلَّمْتُ أَنَّ التَّعَاوُنَ يُسَهِّلُ الْعَمَلَ."
  ],
  "short": "الْعَمَلُ التَّطَوُّعِيُّ",
  "patterns": [
   [
    "شَارَكْتُ فِي تَوْزِيعِ الطَّعَامِ فِي رَمَضَانَ.",
    "Aku ikut membagikan makanan di Ramadan."
   ],
   [
    "كُنْتُ أُنَظِّمُ الْمُتَطَوِّعِينَ.",
    "Aku bertugas mengatur para relawan."
   ]
  ],
  "twister": "تَطَوَّعَ طَارِقٌ لِتَوْزِيعِ الطَّعَامِ عَلَى الطُّلَّابِ"
 },
 {
  "n": 59,
  "title": "Membagi Tugas Kelompok",
  "level": "B1",
  "id": "tugas-kelompok",
  "hints": [
   {
    "arab": "لِنُقَسِّمِ الْمَوْضُوعَ إِلَى ثَلَاثَةِ أَجْزَاءٍ.",
    "latin": "Linuqassimil-mawdhuu‘a ilaa tsalaatsati ajzaa’.",
    "arti": "Mari bagi topiknya menjadi tiga bagian."
   },
   {
    "arab": "سَأُعِدُّ الْمُقَدِّمَةَ لِأَنَّنِي قَرَأْتُ عَنْهَا.",
    "latin": "Sa’u‘iddul-muqaddimata li’annanii qara’tu ‘anhaa.",
    "arti": "Aku siapkan pendahuluan karena sudah membacanya."
   },
   {
    "arab": "نُسَاعِدُهُ وَنُعَدِّلُ الْجَدْوَلَ.",
    "latin": "Nusaa‘iduhu wa nu‘addilul-jadwal.",
    "arti": "Kita bantu dia dan sesuaikan jadwal."
   }
  ],
  "questions": [
   [
    "عِنْدَنَا عَرْضٌ الْأُسْبُوعَ الْقَادِمَ. كَيْفَ نَبْدَأُ؟",
    "Kita presentasi pekan depan. Mulai bagaimana?",
    "‘Indanaa ‘ardhunil-usbuu‘al-qaadim. Kayfa nabda’?"
   ],
   [
    "أَيَّ جُزْءٍ تُرِيدُ أَنْ تُعِدَّهُ وَلِمَاذَا؟",
    "Bagian mana yang ingin kamu siapkan dan mengapa?",
    "Ayya juz’in turiidu an tu‘iddahu wa limaadzaa?"
   ],
   [
    "مَاذَا نَفْعَلُ إِذَا تَأَخَّرَ أَحَدُنَا؟",
    "Bagaimana jika salah satu dari kita terlambat?",
    "Maadzaa naf‘alu idzaa ta’akhkhara ahadunaa?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ]
  ],
  "arabPrompt": "عِنْدَنَا عَرْضٌ الْأُسْبُوعَ الْقَادِمَ. كَيْفَ نَبْدَأُ؟",
  "latinPrompt": "‘Indanaa ‘ardhunil-usbuu‘al-qaadim. Kayfa nabda’?",
  "idPrompt": "Kelompokmu punya presentasi minggu depan. Usulkan pembagian tugas, alasan, dan jadwal latihan.",
  "model": [
   "لِنُقَسِّمِ الْمَوْضُوعَ إِلَى ثَلَاثَةِ أَجْزَاءٍ.",
   "سَأُعِدُّ الْمُقَدِّمَةَ لِأَنَّنِي قَرَأْتُ عَنْهَا.",
   "نُسَاعِدُهُ وَنُعَدِّلُ الْجَدْوَلَ."
  ],
  "short": "تَوْزِيعُ الْمَهَامِّ",
  "patterns": [
   [
    "لِنُقَسِّمِ الْمَوْضُوعَ إِلَى ثَلَاثَةِ أَجْزَاءٍ.",
    "Mari bagi topiknya menjadi tiga bagian."
   ],
   [
    "سَأُعِدُّ الْمُقَدِّمَةَ لِأَنَّنِي قَرَأْتُ عَنْهَا.",
    "Aku siapkan pendahuluan karena sudah membacanya."
   ]
  ],
  "twister": "قَسَّمَ قَائِدُ الْفَرِيقِ الْمَهَامَّ بَيْنَ أَفْرَادِ الْفَرِيقِ"
 },
 {
  "n": 60,
  "title": "Memperkenalkan Makanan Daerah",
  "level": "B1",
  "id": "masakan-tradisional",
  "hints": [
   {
    "arab": "أَشْهَرُ طَعَامٍ عِنْدَنَا الرَّنْدَانْغُ.",
    "latin": "Asyharu tha‘aamin ‘indanar-Randaangh.",
    "arti": "Makanan paling terkenal di tempat kami rendang."
   },
   {
    "arab": "يُقَدَّمُ فِي الْأَعْيَادِ وَالْأَعْرَاسِ.",
    "latin": "Yuqaddamu fil-a‘yaadi wal-a‘raas.",
    "arti": "Disajikan saat hari raya dan pernikahan."
   },
   {
    "arab": "كَانَتْ أُمِّي تَطْبُخُهُ كُلَّ عِيدٍ.",
    "latin": "Kaanat ummii tathbukhuhu kulla ‘iid.",
    "arti": "Ibuku memasaknya setiap lebaran."
   }
  ],
  "questions": [
   [
    "مَا أَشْهَرُ طَعَامٍ فِي مِنْطَقَتِكَ؟",
    "Apa makanan paling terkenal di daerahmu?",
    "Maa asyharu tha‘aamin fii minthaqatik?"
   ],
   [
    "مَتَى يُقَدَّمُ عَادَةً؟",
    "Kapan biasanya disajikan?",
    "Mataa yuqaddamu ‘aadah?"
   ],
   [
    "مَا الذِّكْرَى الَّتِي تَرْبِطُكَ بِهِ؟",
    "Kenangan apa yang menghubungkanmu dengannya?",
    "Madz-dzikral-latii tarbithuka bih?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ]
  ],
  "arabPrompt": "مَا أَشْهَرُ طَعَامٍ فِي مِنْطَقَتِكَ؟",
  "latinPrompt": "Maa asyharu tha‘aamin fii minthaqatik?",
  "idPrompt": "Teman Arab ingin mengenal makanan daerahmu. Jelaskan nama, cara penyajian, dan kenangan terkait.",
  "model": [
   "أَشْهَرُ طَعَامٍ عِنْدَنَا الرَّنْدَانْغُ.",
   "يُقَدَّمُ فِي الْأَعْيَادِ وَالْأَعْرَاسِ.",
   "كَانَتْ أُمِّي تَطْبُخُهُ كُلَّ عِيدٍ."
  ],
  "short": "طَبَقٌ مَحَلِّيٌّ",
  "patterns": [
   [
    "أَشْهَرُ طَعَامٍ عِنْدَنَا الرَّنْدَانْغُ.",
    "Makanan paling terkenal di tempat kami rendang."
   ],
   [
    "يُقَدَّمُ فِي الْأَعْيَادِ وَالْأَعْرَاسِ.",
    "Disajikan saat hari raya dan pernikahan."
   ]
  ],
  "twister": "طَبَخَ طَاهٍ مَاهِرٌ طَبَقًا مَحَلِّيًّا طَيِّبًا"
 },
 {
  "n": 61,
  "title": "Barang Belanja Online Keliru",
  "level": "B1",
  "id": "salah-kirim",
  "hints": [
   {
    "arab": "طَلَبْتُ حِذَاءً أَسْوَدَ لَكِنْ وَصَلَنِي حِذَاءٌ بُنِّيٌّ.",
    "latin": "Thalabtu hidzaa’an aswada laakin washalanii hidzaa’un bunniyy.",
    "arti": "Aku pesan sepatu hitam tetapi yang datang cokelat."
   },
   {
    "arab": "نَعَمْ، عِنْدِي صُورَةٌ وَرَقْمُ الطَّلَبِ.",
    "latin": "Na‘am, ‘indii shuuratun wa raqmuth-thalab.",
    "arti": "Ya, ada foto dan nomor pesanan."
   },
   {
    "arab": "أُرِيدُ اسْتِبْدَالَهُ دُونَ رُسُومٍ إِضَافِيَّةٍ.",
    "latin": "Uriidustibdaalahu duuna rusuumin idhaafiyyah.",
    "arti": "Aku ingin menukarnya tanpa biaya tambahan."
   }
  ],
  "questions": [
   [
    "خِدْمَةُ الْعُمَلَاءِ، كَيْفَ أُسَاعِدُكَ؟",
    "Layanan pelanggan, ada yang bisa dibantu?",
    "Khidmatul-‘umalaa’, kayfa usaa‘iduk?"
   ],
   [
    "هَلْ عِنْدَكَ مَا يُثْبِتُ ذَلِكَ؟",
    "Punya bukti tentang itu?",
    "Hal ‘indaka maa yutsbitu dzaalik?"
   ],
   [
    "مَا الْحَلُّ الَّذِي تُفَضِّلُهُ؟",
    "Solusi apa yang kamu inginkan?",
    "Mal-hallul-ladzii tufadhdhiluh?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ]
  ],
  "arabPrompt": "خِدْمَةُ الْعُمَلَاءِ، كَيْفَ أُسَاعِدُكَ؟",
  "latinPrompt": "Khidmatul-‘umalaa’, kayfa usaa‘iduk?",
  "idPrompt": "Barang yang datang berbeda dari pesanan. Jelaskan masalah, bukti, dan penyelesaian yang kamu inginkan.",
  "model": [
   "طَلَبْتُ حِذَاءً أَسْوَدَ لَكِنْ وَصَلَنِي حِذَاءٌ بُنِّيٌّ.",
   "نَعَمْ، عِنْدِي صُورَةٌ وَرَقْمُ الطَّلَبِ.",
   "أُرِيدُ اسْتِبْدَالَهُ دُونَ رُسُومٍ إِضَافِيَّةٍ."
  ],
  "short": "خَطَأٌ فِي الطَّلَبِ",
  "patterns": [
   [
    "طَلَبْتُ حِذَاءً أَسْوَدَ لَكِنْ وَصَلَنِي حِذَاءٌ بُنِّيٌّ.",
    "Aku pesan sepatu hitam tetapi yang datang cokelat."
   ],
   [
    "نَعَمْ، عِنْدِي صُورَةٌ وَرَقْمُ الطَّلَبِ.",
    "Ya, ada foto dan nomor pesanan."
   ]
  ],
  "twister": "وَصَلَ طَرْدُ طَارِقٍ إِلَى عُنْوَانٍ خَاطِئٍ"
 },
 {
  "n": 62,
  "title": "Rencana Lima Tahun",
  "level": "B1",
  "id": "cita-cita",
  "hints": [
   {
    "arab": "أَتَمَنَّى أَنْ أَعْمَلَ مُتَرْجِمًا.",
    "latin": "Atamannaa an a‘mala mutarjimaa.",
    "arti": "Aku berharap bekerja sebagai penerjemah."
   },
   {
    "arab": "بَدَأْتُ أَقْرَأُ وَأُتَرْجِمُ نُصُوصًا قَصِيرَةً.",
    "latin": "Bada’tu aqra’u wa utarjimu nushuushan qashiirah.",
    "arti": "Aku mulai membaca dan menerjemahkan teks pendek."
   },
   {
    "arab": "قَدْ يَكُونُ الْوَقْتُ ضَيِّقًا، لِذَلِكَ أُنَظِّمُهُ.",
    "latin": "Qad yakuunul-waqtu dhayyiqaa, lidzaalika unazhzhimuh.",
    "arti": "Waktu mungkin sempit, jadi aku mengaturnya."
   }
  ],
  "questions": [
   [
    "أَيْنَ تَرَى نَفْسَكَ بَعْدَ خَمْسِ سَنَوَاتٍ؟",
    "Kamu melihat dirimu di mana lima tahun lagi?",
    "Ayna taraa nafsaka ba‘da khamsi sanawaat?"
   ],
   [
    "مَاذَا فَعَلْتَ حَتَّى الْآنَ لِتَحْقِيقِ ذَلِكَ؟",
    "Apa yang sudah kamu lakukan untuk mewujudkannya?",
    "Maadzaa fa‘alta hattal-aana litahqiiqi dzaalik?"
   ],
   [
    "مَا الْعَقَبَةُ الَّتِي تَتَوَقَّعُهَا؟",
    "Hambatan apa yang kamu perkirakan?",
    "Mal-‘aqabatul-latii tatawaqqa‘uhaa?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ]
  ],
  "arabPrompt": "أَيْنَ تَرَى نَفْسَكَ بَعْدَ خَمْسِ سَنَوَاتٍ؟",
  "latinPrompt": "Ayna taraa nafsaka ba‘da khamsi sanawaat?",
  "idPrompt": "Ceritakan cita-citamu, langkah yang sudah dilakukan, dan hambatan yang mungkin muncul.",
  "model": [
   "أَتَمَنَّى أَنْ أَعْمَلَ مُتَرْجِمًا.",
   "بَدَأْتُ أَقْرَأُ وَأُتَرْجِمُ نُصُوصًا قَصِيرَةً.",
   "قَدْ يَكُونُ الْوَقْتُ ضَيِّقًا، لِذَلِكَ أُنَظِّمُهُ."
  ],
  "short": "بَعْدَ خَمْسِ سَنَوَاتٍ",
  "patterns": [
   [
    "أَتَمَنَّى أَنْ أَعْمَلَ مُتَرْجِمًا.",
    "Aku berharap bekerja sebagai penerjemah."
   ],
   [
    "بَدَأْتُ أَقْرَأُ وَأُتَرْجِمُ نُصُوصًا قَصِيرَةً.",
    "Aku mulai membaca dan menerjemahkan teks pendek."
   ]
  ],
  "twister": "خَمْسُ خُطُوَاتٍ فِي خُطَّةٍ لِخَمْسِ سَنَوَاتٍ"
 },
 {
  "n": 63,
  "title": "Masalah Sampah di Lingkungan",
  "level": "B1",
  "id": "lingkungan-rumah",
  "hints": [
   {
    "arab": "تَتَرَاكَمُ النُّفَايَاتُ قُرْبَ الْمَدْرَسَةِ.",
    "latin": "Tataraakamun-nufaayaatu qurbal-madrasah.",
    "arti": "Sampah menumpuk di dekat sekolah."
   },
   {
    "arab": "تَنْتَشِرُ الرَّوَائِحُ الْكَرِيهَةُ وَالْحَشَرَاتُ.",
    "latin": "Tantasyirur-rawaa’ihul-kariihatu wal-hasyaraat.",
    "arti": "Bau tak sedap dan serangga menyebar."
   },
   {
    "arab": "يَفْرِزُ كُلُّ بَيْتٍ نُفَايَاتِهِ.",
    "latin": "Yafrizu kullu baytin nufaayaatih.",
    "arti": "Tiap rumah memilah sampahnya."
   }
  ],
  "questions": [
   [
    "مَا الْمُشْكِلَةُ الَّتِي تُلَاحِظُهَا فِي حَيِّنَا؟",
    "Masalah apa yang kamu lihat di lingkungan kita?",
    "Mal-musykilatul-latii tulaahizhuhaa fii hayyinaa?"
   ],
   [
    "كَيْفَ تُؤَثِّرُ فِي السُّكَّانِ؟",
    "Bagaimana dampaknya pada warga?",
    "Kayfa tu’atstsiru fis-sukkaan?"
   ],
   [
    "مَاذَا يُمْكِنُ لِكُلِّ بَيْتٍ أَنْ يَفْعَلَ؟",
    "Apa yang bisa dilakukan tiap rumah?",
    "Maadzaa yumkinu likulli baytin an yaf‘al?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ]
  ],
  "arabPrompt": "مَا الْمُشْكِلَةُ الَّتِي تُلَاحِظُهَا فِي حَيِّنَا؟",
  "latinPrompt": "Mal-musykilatul-latii tulaahizhuhaa fii hayyinaa?",
  "idPrompt": "Kamu berbicara dengan ketua warga. Jelaskan masalah sampah, dampaknya, dan usulan bersama.",
  "model": [
   "تَتَرَاكَمُ النُّفَايَاتُ قُرْبَ الْمَدْرَسَةِ.",
   "تَنْتَشِرُ الرَّوَائِحُ الْكَرِيهَةُ وَالْحَشَرَاتُ.",
   "يَفْرِزُ كُلُّ بَيْتٍ نُفَايَاتِهِ."
  ],
  "short": "فَرْزُ النُّفَايَاتِ",
  "patterns": [
   [
    "تَتَرَاكَمُ النُّفَايَاتُ قُرْبَ الْمَدْرَسَةِ.",
    "Sampah menumpuk di dekat sekolah."
   ],
   [
    "تَنْتَشِرُ الرَّوَائِحُ الْكَرِيهَةُ وَالْحَشَرَاتُ.",
    "Bau tak sedap dan serangga menyebar."
   ]
  ],
  "twister": "جَمَعَ جِيرَانُ جَمِيلٍ النُّفَايَاتِ بِجَانِبِ الْحَدِيقَةِ"
 },
 {
  "n": 64,
  "title": "Cerita Menghadiri Pernikahan",
  "level": "B1",
  "id": "pesta-pernikahan",
  "hints": [
   {
    "arab": "كَانَ الْحَفْلُ بَسِيطًا وَمُبْهِجًا.",
    "latin": "Kaanal-haflu basiithan wa mubhijaa.",
    "arti": "Acaranya sederhana dan meriah."
   },
   {
    "arab": "أَعْجَبَنِي تَقْدِيمُ الْعَرُوسَيْنِ الِاحْتِرَامَ لِوَالِدَيْهِمَا.",
    "latin": "A‘jabanii taqdiimul-‘aruusaynil-ihtiraama liwaalidayhimaa.",
    "arti": "Aku terkesan saat pengantin menghormati orang tua mereka."
   },
   {
    "arab": "قُلْتُ: بَارَكَ اللَّهُ لَكُمَا.",
    "latin": "Qultu: baarakallaahu lakumaa.",
    "arti": "Aku berkata: semoga Allah memberkahi kalian berdua."
   }
  ],
  "questions": [
   [
    "سَمِعْتُ أَنَّكَ حَضَرْتَ حَفْلَ زِفَافٍ. كَيْفَ كَانَ؟",
    "Kudengar kamu menghadiri pernikahan. Bagaimana?",
    "Sami‘tu annaka hadharta hafla zifaaf. Kayfa kaan?"
   ],
   [
    "مَا الْعَادَاتُ الَّتِي لَفَتَتِ انْتِبَاهَكَ؟",
    "Adat apa yang menarik perhatianmu?",
    "Mal-‘aadaatul-latii lafatatintibaahak?"
   ],
   [
    "مَاذَا قُلْتَ لِلْعَرُوسَيْنِ؟",
    "Apa yang kamu ucapkan kepada pengantin?",
    "Maadzaa qulta lil-‘aruusayn?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ]
  ],
  "arabPrompt": "سَمِعْتُ أَنَّكَ حَضَرْتَ حَفْلَ زِفَافٍ. كَيْفَ كَانَ؟",
  "latinPrompt": "Sami‘tu annaka hadharta hafla zifaaf. Kayfa kaan?",
  "idPrompt": "Ceritakan pernikahan yang pernah kamu hadiri: suasana, adat, dan bagian yang berkesan.",
  "model": [
   "كَانَ الْحَفْلُ بَسِيطًا وَمُبْهِجًا.",
   "أَعْجَبَنِي تَقْدِيمُ الْعَرُوسَيْنِ الِاحْتِرَامَ لِوَالِدَيْهِمَا.",
   "قُلْتُ: بَارَكَ اللَّهُ لَكُمَا."
  ],
  "short": "حَفْلُ الزِّفَافِ",
  "patterns": [
   [
    "كَانَ الْحَفْلُ بَسِيطًا وَمُبْهِجًا.",
    "Acaranya sederhana dan meriah."
   ],
   [
    "أَعْجَبَنِي تَقْدِيمُ الْعَرُوسَيْنِ الِاحْتِرَامَ لِوَالِدَيْهِمَا.",
    "Aku terkesan saat pengantin menghormati orang tua mereka."
   ]
  ],
  "twister": "حَضَرَ حَسَنٌ حَفْلَ زِفَافِ حُسَيْنٍ"
 },
 {
  "n": 65,
  "title": "Strategi Menghafal Kosakata",
  "level": "B1",
  "id": "belajar-mandiri",
  "hints": [
   {
    "arab": "اِسْتَعْمِلِ الْكَلِمَةَ فِي جُمْلَةٍ مِنْ حَيَاتِكَ.",
    "latin": "Ista‘milil-kalimata fii jumlatin min hayaatik.",
    "arti": "Pakai kata itu dalam kalimat dari hidupmu."
   },
   {
    "arab": "أُرَاجِعُ بِالْبِطَاقَاتِ عَلَى فَتَرَاتٍ.",
    "latin": "Uraaji‘u bil-bithaaqaati ‘alaa fataraat.",
    "arti": "Aku mengulang dengan kartu secara berjarak."
   },
   {
    "arab": "خَمْسَ عَشْرَةَ دَقِيقَةً يَوْمِيًّا تَكْفِي.",
    "latin": "Khamsa ‘asyrata daqiiqatan yawmiyyan takfii.",
    "arti": "Lima belas menit sehari sudah cukup."
   }
  ],
  "questions": [
   [
    "أَنْسَى الْكَلِمَاتِ بِسُرْعَةٍ. مَاذَا أَفْعَلُ؟",
    "Aku cepat lupa kosakata. Harus bagaimana?",
    "Ansal-kalimaati bisur‘ah. Maadzaa af‘al?"
   ],
   [
    "مَا الطَّرِيقَةُ الَّتِي نَجَحَتْ مَعَكَ؟",
    "Cara apa yang berhasil untukmu?",
    "Math-thariiqatul-latii najahat ma‘ak?"
   ],
   [
    "كَمْ دَقِيقَةً تَنْصَحُنِي أَنْ أُرَاجِعَ؟",
    "Berapa menit kamu sarankan untuk mengulang?",
    "Kam daqiiqatan tanshahunii an uraaji‘?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ]
  ],
  "arabPrompt": "أَنْسَى الْكَلِمَاتِ بِسُرْعَةٍ. مَاذَا أَفْعَلُ؟",
  "latinPrompt": "Ansal-kalimaati bisur‘ah. Maadzaa af‘al?",
  "idPrompt": "Adik kelas kesulitan menghafal. Bagikan cara belajarmu, alasannya, dan contoh jadwal.",
  "model": [
   "اِسْتَعْمِلِ الْكَلِمَةَ فِي جُمْلَةٍ مِنْ حَيَاتِكَ.",
   "أُرَاجِعُ بِالْبِطَاقَاتِ عَلَى فَتَرَاتٍ.",
   "خَمْسَ عَشْرَةَ دَقِيقَةً يَوْمِيًّا تَكْفِي."
  ],
  "short": "حِفْظُ الْمُفْرَدَاتِ",
  "patterns": [
   [
    "اِسْتَعْمِلِ الْكَلِمَةَ فِي جُمْلَةٍ مِنْ حَيَاتِكَ.",
    "Pakai kata itu dalam kalimat dari hidupmu."
   ],
   [
    "أُرَاجِعُ بِالْبِطَاقَاتِ عَلَى فَتَرَاتٍ.",
    "Aku mengulang dengan kartu secara berjarak."
   ]
  ],
  "twister": "كَرَّرَ كَرِيمٌ كُلَّ كَلِمَةٍ كَيْ يَحْفَظَهَا"
 },
 {
  "n": 66,
  "title": "Terlambat karena Macet",
  "level": "B1",
  "id": "kemacetan",
  "hints": [
   {
    "arab": "أَعْتَذِرُ، كَانَ الطَّرِيقُ مُزْدَحِمًا بِسَبَبِ حَادِثٍ.",
    "latin": "A‘tadzir, kaanath-thariiqu muzdahiman bisababi haadits.",
    "arti": "Maaf, jalan macet karena kecelakaan."
   },
   {
    "arab": "نَفِدَتْ بَطَّارِيَّةُ هَاتِفِي.",
    "latin": "Nafidat baththaariyyatu haatifii.",
    "arti": "Baterai ponselku habis."
   },
   {
    "arab": "سَأَخْرُجُ مُبَكِّرًا وَأَشْحَنُ هَاتِفِي.",
    "latin": "Sa’akhruju mubakkiran wa asyhanu haatifii.",
    "arti": "Aku akan berangkat lebih awal dan mengisi daya."
   }
  ],
  "questions": [
   [
    "تَأَخَّرْتَ نِصْفَ سَاعَةٍ. مَا الَّذِي حَدَثَ؟",
    "Kamu terlambat setengah jam. Apa yang terjadi?",
    "Ta’akhkharta nishfa saa‘ah. Mal-ladzii hadats?"
   ],
   [
    "لِمَاذَا لَمْ تُخْبِرْنَا مُبَكِّرًا؟",
    "Mengapa tidak mengabari lebih awal?",
    "Limaadzaa lam tukhbirnaa mubakkiraa?"
   ],
   [
    "كَيْفَ سَتَتَجَنَّبُ ذَلِكَ فِي الْمَرَّةِ الْقَادِمَةِ؟",
    "Bagaimana menghindarinya lain kali?",
    "Kayfa satatajannabu dzaalika fil-marratil-qaadimah?"
   ],
   [
    "هَلْ مَرَرْتَ بِتَجْرِبَةٍ مُشَابِهَةٍ؟ احْكِ لِي عَنْهَا.",
    "Pernah mengalami situasi serupa? Ceritakan pengalamanmu; boleh memakai situasi imajinasi.",
    "Hal mararta bitajribatin musyaabihah? Ihki lii ‘anhaa."
   ],
   [
    "مَا النَّصِيحَةُ الَّتِي تُقَدِّمُهَا لِصَدِيقٍ فِي هَذَا الْمَوْقِفِ؟",
    "Saran apa yang akan kamu berikan kepada teman dalam situasi ini?",
    "Man-nashiihatul-latii tuqaddimuhaa lishadiiqin fii haadzal-mawqif?"
   ]
  ],
  "arabPrompt": "تَأَخَّرْتَ نِصْفَ سَاعَةٍ. مَا الَّذِي حَدَثَ؟",
  "latinPrompt": "Ta’akhkharta nishfa saa‘ah. Mal-ladzii hadats?",
  "idPrompt": "Kamu terlambat ke pertemuan. Minta maaf, jelaskan sebab, dan tawarkan cara mengganti waktu.",
  "model": [
   "أَعْتَذِرُ، كَانَ الطَّرِيقُ مُزْدَحِمًا بِسَبَبِ حَادِثٍ.",
   "نَفِدَتْ بَطَّارِيَّةُ هَاتِفِي.",
   "سَأَخْرُجُ مُبَكِّرًا وَأَشْحَنُ هَاتِفِي."
  ],
  "short": "اِزْدِحَامُ الْمُرُورِ",
  "patterns": [
   [
    "أَعْتَذِرُ، كَانَ الطَّرِيقُ مُزْدَحِمًا بِسَبَبِ حَادِثٍ.",
    "Maaf, jalan macet karena kecelakaan."
   ],
   [
    "نَفِدَتْ بَطَّارِيَّةُ هَاتِفِي.",
    "Baterai ponselku habis."
   ]
  ],
  "twister": "تَأَخَّرَ تَامِرٌ عَنِ الِاجْتِمَاعِ بِسَبَبِ ازْدِحَامِ الطَّرِيقِ"
 },
 {
  "n": 67,
  "title": "Wawancara Kerja & Kekuatan Diri",
  "level": "B2",
  "id": "wawancara-kerja",
  "hints": [
   {
    "arab": "الْعَمَلُ الْجَمَاعِيُّ",
    "latin": "al-‘amalul-jamaa‘iy",
    "arti": "kerja sama tim"
   },
   {
    "arab": "تَنْظِيمُ الْوَقْتِ",
    "latin": "tanzhiimul-waqt",
    "arti": "manajemen waktu"
   },
   {
    "arab": "عَلَى سَبِيلِ الْمِثَالِ",
    "latin": "‘alaa sabiilil-mitsaal",
    "arti": "sebagai contoh"
   }
  ],
  "questions": [
   [
    "مَا هِيَ أَهَمُّ نُقْطَةِ قُوَّةٍ لَدَيْكَ فِي الْعَمَلِ أَوِ الدِّرَاسَةِ؟",
    "Jawab layaknya wawancara profesional: sebutkan kelebihanmu dan satu contoh nyata.",
    "Maa hiya ahammu nuqthati quwwatin ladayka fil-‘amali awid-diraasah?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ],
   [
    "قَارِنْ بَيْنَ بَدِيلَيْنِ فِي هَذَا الْمَوْقِفِ.",
    "Bandingkan dua alternatif dalam situasi ini.",
    "Qaarin bayna badiilayni fii haadzal-mawqif."
   ],
   [
    "لَخِّصْ مَوْقِفَكَ مَعَ ذِكْرِ مِثَالٍ وَتَوْصِيَةٍ.",
    "Rangkum posisi kamu dengan satu contoh dan rekomendasi.",
    "Lakhkhish mawqifaka ma‘a dzikri mitsaalin wa tawshiyah."
   ]
  ],
  "arabPrompt": "مَا هِيَ أَهَمُّ نُقْطَةِ قُوَّةٍ لَدَيْكَ فِي الْعَمَلِ أَوِ الدِّرَاسَةِ؟",
  "latinPrompt": "Maa hiya ahammu nuqthati quwwatin ladayka fil-‘amali awid-diraasah?",
  "idPrompt": "Jawab layaknya wawancara profesional: sebutkan kelebihanmu dan satu contoh nyata.",
  "model": [
   "أَهَمُّ نُقْطَةِ قُوَّةٍ لَدَيَّ هِيَ تَنْظِيمُ الْوَقْتِ وَالْعَمَلُ الْجَمَاعِيُّ.",
   "عَلَى سَبِيلِ الْمِثَالِ، فِي الْمَشْرُوعِ السَّابِقِ قُمْتُ بِتَقْسِيمِ الْمَهَامِّ حَتَّى أَنْجَزْنَا الْعَمَلَ قَبْلَ الْمَوْعِدِ بِنَجَاحٍ."
  ],
  "short": "نِقَاطُ الْقُوَّةِ",
  "patterns": [
   [
    "الْعَمَلُ الْجَمَاعِيُّ",
    "kerja sama tim"
   ],
   [
    "تَنْظِيمُ الْوَقْتِ",
    "manajemen waktu"
   ]
  ],
  "twister": "قَدَّمَ قَاسِمٌ فِي الْمُقَابَلَةِ مِثَالًا عَلَى قُوَّةِ قَرَارِهِ"
 },
 {
  "n": 68,
  "title": "Teknologi AI & Adab Digital",
  "level": "B2",
  "id": "teknologi-adab",
  "hints": [
   {
    "arab": "التِّقْنِيَةُ الْحَدِيثَةُ",
    "latin": "at-tiqniyyatul-hadiitsah",
    "arti": "teknologi modern"
   },
   {
    "arab": "بِشَكْلٍ مُتَوَازِنٍ",
    "latin": "bisyaklin mutawaazin",
    "arti": "secara seimbang"
   },
   {
    "arab": "أَدَاةٌ لِلتَّعَلُّمِ",
    "latin": "adaatun lit-ta‘allum",
    "arti": "sarana belajar"
   }
  ],
  "questions": [
   [
    "كَيْفَ نَسْتَفِيدُ مِنَ التِّقْنِيَةِ الْحَدِيثَةِ دُونَ أَنْ نُضَيِّعَ وَقْتَنَا؟",
    "Uraikan pandanganmu tentang memanfaatkan teknologi secara seimbang dan produktif.",
    "Kayfa nastafiidu minat-tiqniyyatil-hadiitsati duuna an nudhayyi‘a waqtanaa?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ],
   [
    "قَارِنْ بَيْنَ بَدِيلَيْنِ فِي هَذَا الْمَوْقِفِ.",
    "Bandingkan dua alternatif dalam situasi ini.",
    "Qaarin bayna badiilayni fii haadzal-mawqif."
   ],
   [
    "لَخِّصْ مَوْقِفَكَ مَعَ ذِكْرِ مِثَالٍ وَتَوْصِيَةٍ.",
    "Rangkum posisi kamu dengan satu contoh dan rekomendasi.",
    "Lakhkhish mawqifaka ma‘a dzikri mitsaalin wa tawshiyah."
   ]
  ],
  "arabPrompt": "كَيْفَ نَسْتَفِيدُ مِنَ التِّقْنِيَةِ الْحَدِيثَةِ دُونَ أَنْ نُضَيِّعَ وَقْتَنَا؟",
  "latinPrompt": "Kayfa nastafiidu minat-tiqniyyatil-hadiitsati duuna an nudhayyi‘a waqtanaa?",
  "idPrompt": "Uraikan pandanganmu tentang memanfaatkan teknologi secara seimbang dan produktif.",
  "model": [
   "التِّقْنِيَةُ الْحَدِيثَةُ أَدَاةٌ رَائِعَةٌ لِلتَّعَلُّمِ إِذَا اسْتَخْدَمْنَاهَا بِشَكْلٍ مُتَوَازِنٍ.",
   "يَنْبَغِي أَنْ نُحَدِّدَ أَوْقَاتًا لِلْعَمَلِ وَأَوْقَاتًا لِلرَّاحَةِ مَعَ الْأُسْرَةِ."
  ],
  "short": "آدَابُ التَّوَاصُلِ",
  "patterns": [
   [
    "التِّقْنِيَةُ الْحَدِيثَةُ",
    "teknologi modern"
   ],
   [
    "بِشَكْلٍ مُتَوَازِنٍ",
    "secara seimbang"
   ]
  ],
  "twister": "تُقَرِّبُ التِّقْنِيَّةُ الْبَعِيدَ وَقَدْ تُبْعِدُ الْقَرِيبَ"
 },
 {
  "n": 69,
  "title": "Adab Menjamu Tamu & Budaya Arab",
  "level": "B2",
  "id": "budaya-tamu",
  "hints": [
   {
    "arab": "إِكْرَامُ الضَّيْفِ",
    "latin": "ikraamudh-dhayf",
    "arti": "memuliakan tamu"
   },
   {
    "arab": "حُسْنُ الِاسْتِقْبَالِ",
    "latin": "husnul-istiqbaal",
    "arti": "sambutan hangat"
   },
   {
    "arab": "صِلَةُ الرَّحِمِ",
    "latin": "shilatur-rahim",
    "arti": "silaturahmi"
   }
  ],
  "questions": [
   [
    "تَحَدَّثْ عَنْ قِيمَةِ إِكْرَامِ الضَّيْفِ وَكَيْفَ تُقَوِّي الْعَلَاقَاتِ الِاجْتِمَاعِيَّةَ.",
    "Bandingkan adab memuliakan tamu dalam tradisi Arab dan Indonesia.",
    "Tahaddats ‘an qiimati ikraamidh-dhayfi wa kayfa tuqawwil-‘alaaqaatil-ijtimaa‘iyyah."
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ],
   [
    "قَارِنْ بَيْنَ بَدِيلَيْنِ فِي هَذَا الْمَوْقِفِ.",
    "Bandingkan dua alternatif dalam situasi ini.",
    "Qaarin bayna badiilayni fii haadzal-mawqif."
   ],
   [
    "لَخِّصْ مَوْقِفَكَ مَعَ ذِكْرِ مِثَالٍ وَتَوْصِيَةٍ.",
    "Rangkum posisi kamu dengan satu contoh dan rekomendasi.",
    "Lakhkhish mawqifaka ma‘a dzikri mitsaalin wa tawshiyah."
   ]
  ],
  "arabPrompt": "تَحَدَّثْ عَنْ قِيمَةِ إِكْرَامِ الضَّيْفِ وَكَيْفَ تُقَوِّي الْعَلَاقَاتِ الِاجْتِمَاعِيَّةَ.",
  "latinPrompt": "Tahaddats ‘an qiimati ikraamidh-dhayfi wa kayfa tuqawwil-‘alaaqaatil-ijtimaa‘iyyah.",
  "idPrompt": "Bandingkan adab memuliakan tamu dalam tradisi Arab dan Indonesia.",
  "model": [
   "يُعَدُّ إِكْرَامُ الضَّيْفِ مِنْ أَجْمَلِ الْقِيَمِ الْمُشْتَرَكَةِ بَيْنَ الثَّقَافَةِ الْعَرَبِيَّةِ وَالإِنْدُونِيسِيَّةِ.",
   "فَحُسْنُ الِاسْتِقْبَالِ وَالِابْتِسَامَةُ يَزْرَعَانِ الْمَحَبَّةَ فِي الْقُلُوبِ."
  ],
  "short": "إِكْرَامُ الضَّيْفِ",
  "patterns": [
   [
    "إِكْرَامُ الضَّيْفِ",
    "memuliakan tamu"
   ],
   [
    "حُسْنُ الِاسْتِقْبَالِ",
    "sambutan hangat"
   ]
  ],
  "twister": "أَحْسَنَ حَاتِمٌ اسْتِقْبَالَ ضُيُوفِهِ وَأَكْرَمَ ضِيَافَتَهُمْ"
 },
 {
  "n": 70,
  "title": "Menyampaikan Opini & Argumen",
  "level": "B2",
  "id": "opini-pendidikan",
  "hints": [
   {
    "arab": "مِنْ وِجْهَةِ نَظَرِي",
    "latin": "min wijhati nazharii",
    "arti": "dari sudut pandangku"
   },
   {
    "arab": "عَلَى الرَّغْمِ مِنْ",
    "latin": "‘alar-raghmi min",
    "arti": "meskipun"
   },
   {
    "arab": "الْجَمْعُ بَيْنَهُمَا",
    "latin": "al-jam‘u baynahumaa",
    "arti": "menggabungkan keduanya"
   }
  ],
  "questions": [
   [
    "أَيُّهُمَا أَفْضَلُ فِي رَأْيِكَ: التَّعْلِيمُ الْحُضُورِيُّ أَمِ التَّعْلِيمُ عَنْ بُعْدٍ؟",
    "Susun argumen pro-kontra dan berikan kesimpulan yang objektif.",
    "Ayyuhumaa afdhalu fii ra’yika: at-ta‘liimul-hudhuuriyyu amit-ta‘liimu ‘an bu‘d?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ],
   [
    "قَارِنْ بَيْنَ بَدِيلَيْنِ فِي هَذَا الْمَوْقِفِ.",
    "Bandingkan dua alternatif dalam situasi ini.",
    "Qaarin bayna badiilayni fii haadzal-mawqif."
   ],
   [
    "لَخِّصْ مَوْقِفَكَ مَعَ ذِكْرِ مِثَالٍ وَتَوْصِيَةٍ.",
    "Rangkum posisi kamu dengan satu contoh dan rekomendasi.",
    "Lakhkhish mawqifaka ma‘a dzikri mitsaalin wa tawshiyah."
   ]
  ],
  "arabPrompt": "أَيُّهُمَا أَفْضَلُ فِي رَأْيِكَ: التَّعْلِيمُ الْحُضُورِيُّ أَمِ التَّعْلِيمُ عَنْ بُعْدٍ؟",
  "latinPrompt": "Ayyuhumaa afdhalu fii ra’yika: at-ta‘liimul-hudhuuriyyu amit-ta‘liimu ‘an bu‘d?",
  "idPrompt": "Susun argumen pro-kontra dan berikan kesimpulan yang objektif.",
  "model": [
   "مِنْ وِجْهَةِ نَظَرِي، التَّعْلِيمُ عَنْ بُعْدٍ يُوَفِّرُ مَرُونَةً عَالِيَةً، وَلَكِنَّ الْفَصْلَ الْحُضُورِيَّ يَبْقَى أَقْوَى فِي التَّفَاعُلِ.",
   "لِذَلِكَ فَإِنَّ الْجَمْعَ بَيْنَهُمَا هُوَ الْحَلُّ الْأَمْثَلُ."
  ],
  "short": "مِنْ وِجْهَةِ نَظَرِي",
  "patterns": [
   [
    "مِنْ وِجْهَةِ نَظَرِي",
    "dari sudut pandangku"
   ],
   [
    "عَلَى الرَّغْمِ مِنْ",
    "meskipun"
   ]
  ],
  "twister": "حَاوَرَ حَسَنٌ حُسَيْنًا وَحَلَّلَ حُجَجَهُ"
 },
 {
  "n": 71,
  "title": "Film atau Buku: Mana Lebih Kuat?",
  "level": "B2",
  "id": "debat-film",
  "hints": [
   {
    "arab": "أَتَّفِقُ جُزْئِيًّا، لَكِنَّ الرِّوَايَةَ أَعْمَقُ فِي وَصْفِ الْمَشَاعِرِ.",
    "latin": "Attafiqu juz’iyyan, laakinnar-riwaayata a‘maqu fii washfil-masyaa‘ir.",
    "arti": "Saya setuju sebagian, tetapi novel lebih mendalam menggambarkan perasaan."
   },
   {
    "arab": "عَلَى سَبِيلِ الْمِثَالِ، يَكْشِفُ السَّرْدُ أَفْكَارَ الْبَطَلِ.",
    "latin": "‘Alaa sabiilil-mitsaal, yaksyifus-sardu afkaaral-bathal.",
    "arti": "Sebagai contoh, narasi mengungkap pikiran tokoh utama."
   },
   {
    "arab": "مَعَ ذَلِكَ، أَعْتَرِفُ بِقُوَّةِ الصُّورَةِ.",
    "latin": "Ma‘a dzaalika, a‘tarifu biquwwatish-shuurah.",
    "arti": "Meski begitu, saya mengakui kekuatan gambar."
   }
  ],
  "questions": [
   [
    "أَرَى أَنَّ الْفِلْمَ أَقْوَى مِنَ الرِّوَايَةِ. هَلْ تَتَّفِقُ؟",
    "Menurutku film lebih kuat daripada novel. Apakah kamu setuju?",
    "Araa annal-filma aqwaa minar-riwaayah. Hal tattafiq?"
   ],
   [
    "كَيْفَ تَدْعَمُ رَأْيَكَ بِمِثَالٍ؟",
    "Bagaimana kamu mendukung pendapatmu dengan contoh?",
    "Kayfa tad‘amu ra’yaka bimitsaal?"
   ],
   [
    "لَكِنَّ الْفِلْمَ يَصِلُ إِلَى جُمْهُورٍ أَوْسَعَ، أَلَيْسَ كَذَلِكَ؟",
    "Tetapi film menjangkau penonton lebih luas, bukan?",
    "Laakinnal-filma yashilu ilaa jumhuurin awsa‘, alaysa kadzaalik?"
   ],
   [
    "مَتَى يَكُونُ تَغْيِيرُ أَحْدَاثِ الرِّوَايَةِ مَقْبُولًا؟",
    "Kapan perubahan alur novel dalam adaptasi bisa diterima?",
    "Mataa yakuunu taghyiiru ahdaatsir-riwaayati maqbuulan?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ]
  ],
  "arabPrompt": "أَرَى أَنَّ الْفِلْمَ أَقْوَى مِنَ الرِّوَايَةِ. هَلْ تَتَّفِقُ؟",
  "latinPrompt": "Araa annal-filma aqwaa minar-riwaayah. Hal tattafiq?",
  "idPrompt": "Di klub film, tutor berpendapat adaptasi film lebih efektif daripada novel. Tanggapi dengan sopan, bandingkan medium, dan akui satu kelemahan argumenmu.",
  "model": [
   "أَتَّفِقُ جُزْئِيًّا، لَكِنَّ الرِّوَايَةَ أَعْمَقُ فِي وَصْفِ الْمَشَاعِرِ.",
   "عَلَى سَبِيلِ الْمِثَالِ، يَكْشِفُ السَّرْدُ أَفْكَارَ الْبَطَلِ.",
   "مَعَ ذَلِكَ، أَعْتَرِفُ بِقُوَّةِ الصُّورَةِ."
  ],
  "short": "الْفِيلْمُ أَمِ الْكِتَابُ؟",
  "patterns": [
   [
    "أَتَّفِقُ جُزْئِيًّا، لَكِنَّ الرِّوَايَةَ أَعْمَقُ فِي وَصْفِ الْمَشَاعِرِ.",
    "Saya setuju sebagian, tetapi novel lebih mendalam menggambarkan perasaan."
   ],
   [
    "عَلَى سَبِيلِ الْمِثَالِ، يَكْشِفُ السَّرْدُ أَفْكَارَ الْبَطَلِ.",
    "Sebagai contoh, narasi mengungkap pikiran tokoh utama."
   ]
  ],
  "twister": "يَقْرَأُ قَاسِمٌ الْقِصَّةَ قَبْلَ مُشَاهَدَةِ الْفِيلْمِ الْمُقْتَبَسِ مِنْهَا"
 },
 {
  "n": 72,
  "title": "Negosiasi Tenggat Proyek",
  "level": "B2",
  "id": "negosiasi-proyek",
  "hints": [
   {
    "arab": "نَسْتَطِيعُ تَسْلِيمَ نُسْخَةٍ أَوَّلِيَّةٍ فَقَطْ.",
    "latin": "Nastathii‘u tasliima nuskhatin awwaliyyatin faqath.",
    "arti": "Kami hanya bisa menyerahkan versi awal."
   },
   {
    "arab": "نَحْتَاجُ إِلَى وَقْتٍ لِضَمَانِ الْجَوْدَةِ.",
    "latin": "Nahtaaju ilaa waqtin lidhamaanil-jawdah.",
    "arti": "Kami membutuhkan waktu untuk memastikan kualitas."
   },
   {
    "arab": "أَقْتَرِحُ تَقْلِيصَ النِّطَاقِ أَوْ تَأْجِيلَ الْمَوْعِدِ.",
    "latin": "Aqtarihu taqliishan-nithaaqi aw ta’jiilal-maw‘id.",
    "arti": "Saya mengusulkan mengurangi cakupan atau menunda tenggat."
   }
  ],
  "questions": [
   [
    "نَحْتَاجُ إِلَى الْمَشْرُوعِ قَبْلَ الْجُمُعَةِ. هَلْ هَذَا مُمْكِنٌ؟",
    "Kami membutuhkan proyek sebelum Jumat. Apakah memungkinkan?",
    "Nahtaaju ilal-masyruu‘i qablal-jumu‘ah. Hal haadzaa mumkin?"
   ],
   [
    "مَا الْعَقَبَةُ الرَّئِيسِيَّةُ؟",
    "Apa kendala utamanya?",
    "Mal-‘aqabatur-ra’iisiyyah?"
   ],
   [
    "مَا الْبَدَائِلُ الَّتِي تَقْتَرِحُهَا؟",
    "Alternatif apa yang kamu usulkan?",
    "Mal-badaa’ilul-latii taqtarihuhaa?"
   ],
   [
    "كَيْفَ نَتَّفِقُ عَلَى الْخُطْوَةِ التَّالِيَةِ؟",
    "Bagaimana kita menyepakati langkah selanjutnya?",
    "Kayfa nattafiqu ‘alal-khuthwatit-taaliyah?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ]
  ],
  "arabPrompt": "نَحْتَاجُ إِلَى الْمَشْرُوعِ قَبْلَ الْجُمُعَةِ. هَلْ هَذَا مُمْكِنٌ؟",
  "latinPrompt": "Nahtaaju ilal-masyruu‘i qablal-jumu‘ah. Hal haadzaa mumkin?",
  "idPrompt": "Tutor adalah klien yang meminta proyek selesai lebih cepat. Jelaskan kendala, tawarkan dua pilihan, dan sepakati kompromi tanpa menjanjikan hal yang tidak realistis.",
  "model": [
   "نَسْتَطِيعُ تَسْلِيمَ نُسْخَةٍ أَوَّلِيَّةٍ فَقَطْ.",
   "نَحْتَاجُ إِلَى وَقْتٍ لِضَمَانِ الْجَوْدَةِ.",
   "أَقْتَرِحُ تَقْلِيصَ النِّطَاقِ أَوْ تَأْجِيلَ الْمَوْعِدِ."
  ],
  "short": "مَوْعِدُ التَّسْلِيمِ",
  "patterns": [
   [
    "نَسْتَطِيعُ تَسْلِيمَ نُسْخَةٍ أَوَّلِيَّةٍ فَقَطْ.",
    "Kami hanya bisa menyerahkan versi awal."
   ],
   [
    "نَحْتَاجُ إِلَى وَقْتٍ لِضَمَانِ الْجَوْدَةِ.",
    "Kami membutuhkan waktu untuk memastikan kualitas."
   ]
  ],
  "twister": "حَدَّدَ حَامِدٌ مَوْعِدًا جَدِيدًا لِتَسْلِيمِ الْمُسْتَنَدَاتِ"
 },
 {
  "n": 73,
  "title": "Menyelesaikan Perbedaan Pendapat",
  "level": "B2",
  "id": "rapat-tim",
  "hints": [
   {
    "arab": "لِنَسْتَمِعْ إِلَى كُلِّ طَرَفٍ أَوَّلًا.",
    "latin": "Linastami‘ ilaa kulli tharafin awwalan.",
    "arti": "Mari dengarkan setiap pihak terlebih dahulu."
   },
   {
    "arab": "يَجِبُ مُرَاعَاةُ الْخِبْرَةِ وَالْوَقْتِ الْمُتَاحِ.",
    "latin": "Yajibu muraa‘aatul-khibrati wal-waqtil-mutaah.",
    "arti": "Kita perlu mempertimbangkan pengalaman dan waktu yang tersedia."
   },
   {
    "arab": "نُجَرِّبُ الْخُطَّةَ أُسْبُوعًا ثُمَّ نُرَاجِعُهَا.",
    "latin": "Nujarribul-khuththata usbuu‘an tsumma nuraaji‘uhaa.",
    "arti": "Kita coba rencana selama seminggu lalu meninjaunya."
   }
  ],
  "questions": [
   [
    "فَرِيقُنَا مُخْتَلِفٌ حَوْلَ تَوْزِيعِ الْمَهَامِّ. كَيْفَ نَبْدَأُ الْحِوَارَ؟",
    "Tim kita berbeda pendapat tentang pembagian tugas. Bagaimana kita memulai dialog?",
    "Fariiqunaa mukhtalifun hawla tawzii‘il-mahaamm. Kayfa nabda’ul-hiwaar?"
   ],
   [
    "كَيْفَ تُلَخِّصُ وِجْهَتَيِ النَّظَرِ بِإِنْصَافٍ؟",
    "Bagaimana merangkum dua pandangan secara adil?",
    "Kayfa tulakhkhishu wijhatayin-nazhari bi’inshaaf?"
   ],
   [
    "مَا الْمِعْيَارُ الْعَادِلُ لِتَوْزِيعِ الْعَمَلِ؟",
    "Apa kriteria yang adil untuk membagi pekerjaan?",
    "Mal-mi‘yaarul-‘aadilu litawzii‘il-‘amal?"
   ],
   [
    "مَاذَا لَوْ رَفَضَ أَحَدُهُمَا الْحَلَّ؟",
    "Bagaimana jika salah satu menolak solusi?",
    "Maadzaa law rafadha ahaduhumal-hall?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ]
  ],
  "arabPrompt": "فَرِيقُنَا مُخْتَلِفٌ حَوْلَ تَوْزِيعِ الْمَهَامِّ. كَيْفَ نَبْدَأُ الْحِوَارَ؟",
  "latinPrompt": "Fariiqunaa mukhtalifun hawla tawzii‘il-mahaamm. Kayfa nabda’ul-hiwaar?",
  "idPrompt": "Dua anggota tim berbeda pendapat tentang pembagian tugas. Tutor meminta kamu menjadi penengah: rangkum pandangan, usulkan kriteria, dan tentukan keputusan.",
  "model": [
   "لِنَسْتَمِعْ إِلَى كُلِّ طَرَفٍ أَوَّلًا.",
   "يَجِبُ مُرَاعَاةُ الْخِبْرَةِ وَالْوَقْتِ الْمُتَاحِ.",
   "نُجَرِّبُ الْخُطَّةَ أُسْبُوعًا ثُمَّ نُرَاجِعُهَا."
  ],
  "short": "حَلُّ الْخِلَافِ",
  "patterns": [
   [
    "لِنَسْتَمِعْ إِلَى كُلِّ طَرَفٍ أَوَّلًا.",
    "Mari dengarkan setiap pihak terlebih dahulu."
   ],
   [
    "يَجِبُ مُرَاعَاةُ الْخِبْرَةِ وَالْوَقْتِ الْمُتَاحِ.",
    "Kita perlu mempertimbangkan pengalaman dan waktu yang tersedia."
   ]
  ],
  "twister": "اِخْتَلَفَ خَالِدٌ مَعَ خَلِيلٍ ثُمَّ تَخَطَّيَا الْخِلَافَ"
 },
 {
  "n": 74,
  "title": "Wisata & Lingkungan",
  "level": "B2",
  "id": "wisata-berkelanjutan",
  "hints": [
   {
    "arab": "تُوَفِّرُ السِّيَاحَةُ فُرَصَ عَمَلٍ وَلَكِنَّهَا تَزِيدُ الضَّغْطَ عَلَى الْمَوَارِدِ.",
    "latin": "Tuwaffirus-siyaahatu furasha ‘amalin wa laakinnahaa taziidudh-dhaghtha ‘alal-mawaarid.",
    "arti": "Pariwisata membuka pekerjaan tetapi menambah tekanan pada sumber daya."
   },
   {
    "arab": "أَقْتَرِحُ تَحْسِينَ النَّقْلِ الْعَامِّ.",
    "latin": "Aqtarihu tahsiinan-naqlil-‘aamm.",
    "arti": "Saya mengusulkan perbaikan transportasi umum."
   },
   {
    "arab": "عَلَيْنَا إِشْرَاكُ السُّكَّانِ فِي الْقَرَارِ.",
    "latin": "‘Alaynaa isyraakus-sukkaani fil-qaraar.",
    "arti": "Kita perlu melibatkan warga dalam keputusan."
   }
  ],
  "questions": [
   [
    "هَلْ زِيَادَةُ السُّيَّاحِ مُفِيدَةٌ دَائِمًا لِلْمَدِينَةِ؟",
    "Apakah bertambahnya wisatawan selalu baik bagi kota?",
    "Hal ziyaadatus-suyyaahi mufiidatun daa’iman lil-madiinah?"
   ],
   [
    "مَا أَبْرَزُ الْآثَارِ عَلَى السُّكَّانِ؟",
    "Apa dampak paling menonjol bagi warga?",
    "Maa abrazul-aatsaari ‘alas-sukkaan?"
   ],
   [
    "كَيْفَ نُوَازِنُ بَيْنَ الدَّخْلِ وَحِمَايَةِ الطَّبِيعَةِ؟",
    "Bagaimana menyeimbangkan pendapatan dan perlindungan alam?",
    "Kayfa nuwaazinu baynad-dakhli wa himaayatith-thabii‘ah?"
   ],
   [
    "كَيْفَ تَرُدُّ عَلَى مَنْ يَرْفُضُ تَقْيِيدَ أَعْدَادِ الزُّوَّارِ؟",
    "Bagaimana menanggapi pihak yang menolak pembatasan pengunjung?",
    "Kayfa taruddu ‘alaa man yarfudhu taqyiida a‘daadiz-zuwwaar?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ]
  ],
  "arabPrompt": "هَلْ زِيَادَةُ السُّيَّاحِ مُفِيدَةٌ دَائِمًا لِلْمَدِينَةِ؟",
  "latinPrompt": "Hal ziyaadatus-suyyaahi mufiidatun daa’iman lil-madiinah?",
  "idPrompt": "Tutor memimpin forum warga tentang destinasi wisata yang ramai. Timbang manfaat ekonomi dan dampak lingkungan, lalu usulkan kebijakan sederhana.",
  "model": [
   "تُوَفِّرُ السِّيَاحَةُ فُرَصَ عَمَلٍ وَلَكِنَّهَا تَزِيدُ الضَّغْطَ عَلَى الْمَوَارِدِ.",
   "أَقْتَرِحُ تَحْسِينَ النَّقْلِ الْعَامِّ.",
   "عَلَيْنَا إِشْرَاكُ السُّكَّانِ فِي الْقَرَارِ."
  ],
  "short": "السِّيَاحَةُ وَالْبِيئَةُ",
  "patterns": [
   [
    "تُوَفِّرُ السِّيَاحَةُ فُرَصَ عَمَلٍ وَلَكِنَّهَا تَزِيدُ الضَّغْطَ عَلَى الْمَوَارِدِ.",
    "Pariwisata membuka pekerjaan tetapi menambah tekanan pada sumber daya."
   ],
   [
    "أَقْتَرِحُ تَحْسِينَ النَّقْلِ الْعَامِّ.",
    "Saya mengusulkan perbaikan transportasi umum."
   ]
  ],
  "twister": "يَحْرِصُ السَّائِحُ عَلَى سَلَامَةِ السَّاحِلِ مِنَ التَّلَوُّثِ"
 },
 {
  "n": 75,
  "title": "Menilai Informasi di Media Sosial",
  "level": "B2",
  "id": "media-sosial",
  "hints": [
   {
    "arab": "مِنَ الْأَفْضَلِ التَّحَقُّقُ قَبْلَ النَّشْرِ.",
    "latin": "Minal-afdhalit-tahaqququ qablan-nasyr.",
    "arti": "Sebaiknya diperiksa sebelum dibagikan."
   },
   {
    "arab": "نُقَارِنُ بَيْنَ مَصَادِرَ مُسْتَقِلَّةٍ.",
    "latin": "Nuqaarinu bayna mashaadira mustaqillah.",
    "arti": "Kita membandingkan beberapa sumber independen."
   },
   {
    "arab": "أَفْهَمُ قَلَقَكَ، لَكِنَّ الْمَصْدَرَ غَيْرُ وَاضِحٍ.",
    "latin": "Afhamu qalaqaka, laakinnal-mashdara ghayru waadhih.",
    "arti": "Aku memahami kekhawatiranmu, tetapi sumbernya tidak jelas."
   }
  ],
  "questions": [
   [
    "وَصَلَنِي خَبَرٌ بِلَا مَصْدَرٍ. هَلْ أَنْشُرُهُ؟",
    "Aku mendapat berita tanpa sumber. Bolehkah kubagikan?",
    "Washalanii khabarun bilaa mashdar. Hal ansyuruh?"
   ],
   [
    "كَيْفَ تُفَرِّقُ بَيْنَ الْخَبَرِ وَالرَّأْيِ؟",
    "Bagaimana membedakan berita dan opini?",
    "Kayfa tufarriqu baynal-khabari war-ra’y?"
   ],
   [
    "مَا خُطُوَاتُ التَّحَقُّقِ الَّتِي تَقْتَرِحُهَا؟",
    "Langkah pemeriksaan apa yang kamu usulkan?",
    "Maa khuthuwaatut-tahaqquqil-latii taqtarihuhaa?"
   ],
   [
    "كَيْفَ تُصَحِّحُ مَعْلُومَةً خَاطِئَةً دُونَ إِحْرَاجِ صَدِيقِكَ؟",
    "Bagaimana mengoreksi informasi keliru tanpa mempermalukan temanmu?",
    "Kayfa tushahhihu ma‘luumatan khaathi’atan duuna ihraaji shadiiqik?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ]
  ],
  "arabPrompt": "وَصَلَنِي خَبَرٌ بِلَا مَصْدَرٍ. هَلْ أَنْشُرُهُ؟",
  "latinPrompt": "Washalanii khabarun bilaa mashdar. Hal ansyuruh?",
  "idPrompt": "Temanmu membagikan berita yang belum jelas sumbernya. Tutor meminta pendapatmu. Bedakan fakta dan opini serta jelaskan langkah memeriksa informasi.",
  "model": [
   "مِنَ الْأَفْضَلِ التَّحَقُّقُ قَبْلَ النَّشْرِ.",
   "نُقَارِنُ بَيْنَ مَصَادِرَ مُسْتَقِلَّةٍ.",
   "أَفْهَمُ قَلَقَكَ، لَكِنَّ الْمَصْدَرَ غَيْرُ وَاضِحٍ."
  ],
  "short": "مَا مَصْدَرُ الْخَبَرِ؟",
  "patterns": [
   [
    "مِنَ الْأَفْضَلِ التَّحَقُّقُ قَبْلَ النَّشْرِ.",
    "Sebaiknya diperiksa sebelum dibagikan."
   ],
   [
    "نُقَارِنُ بَيْنَ مَصَادِرَ مُسْتَقِلَّةٍ.",
    "Kita membandingkan beberapa sumber independen."
   ]
  ],
  "twister": "تَثَبَّتَ ثَامِرٌ مِنْ مَصْدَرِ الْخَبَرِ قَبْلَ بَثِّهِ"
 },
 {
  "n": 76,
  "title": "Kerja Jarak Jauh atau di Kantor?",
  "level": "B2",
  "id": "kerja-jarak-jauh",
  "hints": [
   {
    "arab": "أُؤَيِّدُ نِظَامًا مُخْتَلِطًا يَجْمَعُ بَيْنَ الْمَرُونَةِ وَالتَّعَاوُنِ.",
    "latin": "U’ayyidu nizhaaman mukhtalithan yajma‘u baynal-maruunati wat-ta‘aawun.",
    "arti": "Aku mendukung sistem campuran yang luwes dan kolaboratif."
   },
   {
    "arab": "نَقِيسُهَا بِالنَّتَائِجِ لَا بِسَاعَاتِ الْجُلُوسِ.",
    "latin": "Naqiisuhaa bin-nataa’iji laa bisaa‘aatil-juluus.",
    "arti": "Kita ukur dari hasil, bukan jam duduk."
   },
   {
    "arab": "يَحْتَاجُونَ إِلَى مُرَافَقَةٍ مُبَاشِرَةٍ فِي الْبِدَايَةِ.",
    "latin": "Yahtaajuuna ilaa muraafaqatin mubaasyiratin fil-bidaayah.",
    "arti": "Mereka perlu pendampingan langsung di awal."
   }
  ],
  "questions": [
   [
    "نُفَكِّرُ فِي الْعَمَلِ عَنْ بُعْدٍ. مَا مَوْقِفُكَ؟",
    "Kami memikirkan kerja jarak jauh. Apa sikapmu?",
    "Nufakkiru fil-‘amali ‘an bu‘d. Maa mawqifuk?"
   ],
   [
    "كَيْفَ نَقِيسُ الْإِنْتَاجِيَّةَ دُونَ مُرَاقَبَةٍ مُفْرِطَةٍ؟",
    "Bagaimana mengukur produktivitas tanpa pengawasan berlebihan?",
    "Kayfa naqiisul-intaajiyyata duuna muraaqabatin mufrithah?"
   ],
   [
    "مَاذَا عَنِ الْمُوَظَّفِينَ الْجُدُدِ؟",
    "Bagaimana dengan karyawan baru?",
    "Maadzaa ‘anil-muwazhzhafiinal-judud?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ]
  ],
  "arabPrompt": "نُفَكِّرُ فِي الْعَمَلِ عَنْ بُعْدٍ. مَا مَوْقِفُكَ؟",
  "latinPrompt": "Nufakkiru fil-‘amali ‘an bu‘d. Maa mawqifuk?",
  "idPrompt": "Atasan meminta pendapat soal kebijakan kerja. Bandingkan dua pilihan dan usulkan aturan yang adil.",
  "model": [
   "أُؤَيِّدُ نِظَامًا مُخْتَلِطًا يَجْمَعُ بَيْنَ الْمَرُونَةِ وَالتَّعَاوُنِ.",
   "نَقِيسُهَا بِالنَّتَائِجِ لَا بِسَاعَاتِ الْجُلُوسِ.",
   "يَحْتَاجُونَ إِلَى مُرَافَقَةٍ مُبَاشِرَةٍ فِي الْبِدَايَةِ."
  ],
  "short": "الْعَمَلُ عَنْ بُعْدٍ",
  "patterns": [
   [
    "أُؤَيِّدُ نِظَامًا مُخْتَلِطًا يَجْمَعُ بَيْنَ الْمَرُونَةِ وَالتَّعَاوُنِ.",
    "Aku mendukung sistem campuran yang luwes dan kolaboratif."
   ],
   [
    "نَقِيسُهَا بِالنَّتَائِجِ لَا بِسَاعَاتِ الْجُلُوسِ.",
    "Kita ukur dari hasil, bukan jam duduk."
   ]
  ],
  "twister": "يُفَضِّلُ فَرِيدٌ فَرِيقًا يَعْمَلُ فِي فَضَاءٍ افْتِرَاضِيٍّ"
 },
 {
  "n": 77,
  "title": "Menawarkan Produk kepada Investor",
  "level": "B2",
  "id": "presentasi-produk",
  "hints": [
   {
    "arab": "يُسَاعِدُ مُنْتَجُنَا الْأُسَرَ عَلَى تَوْفِيرِ الْوَقْتِ.",
    "latin": "Yusaa‘idu muntajunal-usara ‘alaa tawfiiril-waqt.",
    "arti": "Produk kami membantu keluarga menghemat waktu."
   },
   {
    "arab": "يَتَمَيَّزُ بِالْجَوْدَةِ وَشَفَافِيَّةِ الْمَصْدَرِ.",
    "latin": "Yatamayyazu bil-jawdati wa syafaafiyyatil-mashdar.",
    "arti": "Keunggulannya mutu dan asal yang transparan."
   },
   {
    "arab": "نَبْدَأُ بِسُوقٍ صَغِيرَةٍ لِتَقْلِيلِ الْخَسَارَةِ.",
    "latin": "Nabda’u bisuuqin shaghiiratin litaqliilil-khasaarah.",
    "arti": "Kami mulai di pasar kecil untuk menekan kerugian."
   }
  ],
  "questions": [
   [
    "مَا الْمُشْكِلَةُ الَّتِي يَحُلُّهَا مُنْتَجُكَ؟",
    "Masalah apa yang diselesaikan produkmu?",
    "Mal-musykilatul-latii yahulluhaa muntajuk?"
   ],
   [
    "مَا الَّذِي يُمَيِّزُهُ عَنِ الْمُنَافِسِينَ؟",
    "Apa yang membedakannya dari pesaing?",
    "Mal-ladzii yumayyizuhu ‘anil-munaafisiin?"
   ],
   [
    "مَا أَكْبَرُ الْمَخَاطِرِ وَكَيْفَ تُدِيرُهَا؟",
    "Apa risiko terbesar dan bagaimana mengelolanya?",
    "Maa akbarul-makhaathiri wa kayfa tudiiruhaa?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ]
  ],
  "arabPrompt": "مَا الْمُشْكِلَةُ الَّتِي يَحُلُّهَا مُنْتَجُكَ؟",
  "latinPrompt": "Mal-musykilatul-latii yahulluhaa muntajuk?",
  "idPrompt": "Kamu memperkenalkan produk halal kepada calon investor. Jelaskan masalah, keunggulan, dan risikonya.",
  "model": [
   "يُسَاعِدُ مُنْتَجُنَا الْأُسَرَ عَلَى تَوْفِيرِ الْوَقْتِ.",
   "يَتَمَيَّزُ بِالْجَوْدَةِ وَشَفَافِيَّةِ الْمَصْدَرِ.",
   "نَبْدَأُ بِسُوقٍ صَغِيرَةٍ لِتَقْلِيلِ الْخَسَارَةِ."
  ],
  "short": "عَرْضُ الْمُنْتَجِ",
  "patterns": [
   [
    "يُسَاعِدُ مُنْتَجُنَا الْأُسَرَ عَلَى تَوْفِيرِ الْوَقْتِ.",
    "Produk kami membantu keluarga menghemat waktu."
   ],
   [
    "يَتَمَيَّزُ بِالْجَوْدَةِ وَشَفَافِيَّةِ الْمَصْدَرِ.",
    "Keunggulannya mutu dan asal yang transparan."
   ]
  ],
  "twister": "عَرَضَ عُمَرُ عَلَى الْمُسْتَثْمِرِينَ عَيِّنَةً مِنْ مُنْتَجِهِ"
 },
 {
  "n": 78,
  "title": "Melestarikan Bahasa Daerah",
  "level": "B2",
  "id": "bahasa-daerah",
  "hints": [
   {
    "arab": "يَظُنُّ بَعْضُ الشَّبَابِ أَنَّهَا أَقَلُّ نَفْعًا.",
    "latin": "Yazhunnu ba‘dhusy-syabaabi annahaa aqallu naf‘aa.",
    "arti": "Sebagian pemuda mengira bahasa itu kurang bermanfaat."
   },
   {
    "arab": "لَا تَعَارُضَ؛ فَالتَّعَدُّدُ اللُّغَوِيُّ ثَرْوَةٌ.",
    "latin": "Laa ta‘aarudh; fat-ta‘addudul-lughawiyyu tsarwah.",
    "arti": "Tidak bertentangan; keragaman bahasa adalah kekayaan."
   },
   {
    "arab": "تَبْدَأُ الْحِمَايَةُ بِالْحَدِيثِ فِي الْبَيْتِ.",
    "latin": "Tabda’ul-himaayatu bil-hadiitsi fil-bayt.",
    "arti": "Pelestarian dimulai dengan berbicara di rumah."
   }
  ],
  "questions": [
   [
    "لِمَاذَا يَتَرَاجَعُ اسْتِعْمَالُ اللُّغَاتِ الْمَحَلِّيَّةِ؟",
    "Mengapa pemakaian bahasa daerah menurun?",
    "Limaadzaa yataraaja‘usti‘maalul-lughaatil-mahalliyyah?"
   ],
   [
    "هَلْ يَتَعَارَضُ ذَلِكَ مَعَ تَعَلُّمِ اللُّغَاتِ الْعَالَمِيَّةِ؟",
    "Apakah itu bertentangan dengan belajar bahasa dunia?",
    "Hal yata‘aaradhu dzaalika ma‘a ta‘allumil-lughaatil-‘aalamiyyah?"
   ],
   [
    "مَا دَوْرُ الْأُسْرَةِ وَالْمَدْرَسَةِ؟",
    "Apa peran keluarga dan sekolah?",
    "Maa dawrul-usrati wal-madrasah?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ]
  ],
  "arabPrompt": "لِمَاذَا يَتَرَاجَعُ اسْتِعْمَالُ اللُّغَاتِ الْمَحَلِّيَّةِ؟",
  "latinPrompt": "Limaadzaa yataraaja‘usti‘maalul-lughaatil-mahalliyyah?",
  "idPrompt": "Forum pemuda membahas bahasa daerah yang makin jarang dipakai. Sampaikan pandangan dan solusi.",
  "model": [
   "يَظُنُّ بَعْضُ الشَّبَابِ أَنَّهَا أَقَلُّ نَفْعًا.",
   "لَا تَعَارُضَ؛ فَالتَّعَدُّدُ اللُّغَوِيُّ ثَرْوَةٌ.",
   "تَبْدَأُ الْحِمَايَةُ بِالْحَدِيثِ فِي الْبَيْتِ."
  ],
  "short": "لُغَتُنَا الْمَحَلِّيَّةُ",
  "patterns": [
   [
    "يَظُنُّ بَعْضُ الشَّبَابِ أَنَّهَا أَقَلُّ نَفْعًا.",
    "Sebagian pemuda mengira bahasa itu kurang bermanfaat."
   ],
   [
    "لَا تَعَارُضَ؛ فَالتَّعَدُّدُ اللُّغَوِيُّ ثَرْوَةٌ.",
    "Tidak bertentangan; keragaman bahasa adalah kekayaan."
   ]
  ],
  "twister": "حَفِظَ حَفِيدِي حِكَايَاتِ جَدِّهِ بِلَهْجَةِ أَهْلِ الْحَيِّ"
 },
 {
  "n": 79,
  "title": "Literasi Keuangan Anak Muda",
  "level": "B2",
  "id": "belanja-impulsif",
  "hints": [
   {
    "arab": "تُشَجِّعُ الْعُرُوضُ الْمُؤَقَّتَةُ عَلَى قَرَارَاتٍ سَرِيعَةٍ.",
    "latin": "Tusyajji‘ul-‘uruudhul-mu’aqqatatu ‘alaa qaraaraatin sarii‘ah.",
    "arti": "Promo terbatas mendorong keputusan terburu-buru."
   },
   {
    "arab": "لَا، فَلِلْفَرْدِ دَوْرٌ فِي ضَبْطِ رَغَبَاتِهِ.",
    "latin": "Laa, falil-fardi dawrun fii dhabthi raghabaatih.",
    "arti": "Tidak, individu juga berperan mengendalikan keinginannya."
   },
   {
    "arab": "أَقْتَرِحُ ادِّخَارَ جُزْءٍ مِنَ الدَّخْلِ أَوَّلًا.",
    "latin": "Aqtarihud-dikhaara juz’in minad-dakhli awwalaa.",
    "arti": "Aku usulkan menyisihkan tabungan terlebih dahulu."
   }
  ],
  "questions": [
   [
    "لِمَاذَا يَقَعُ الشَّبَابُ فِي الشِّرَاءِ الِانْدِفَاعِيِّ؟",
    "Mengapa anak muda terjebak belanja impulsif?",
    "Limaadzaa yaqa‘usy-syabaabu fisy-syiraa’il-indifaa‘iyy?"
   ],
   [
    "هَلْ تَقَعُ الْمَسْؤُولِيَّةُ عَلَى الْإِعْلَانَاتِ وَحْدَهَا؟",
    "Apakah tanggung jawabnya hanya pada iklan?",
    "Hal taqa‘ul-mas’uuliyyatu ‘alal-i‘laanaati wahdahaa?"
   ],
   [
    "مَا الْخُطَّةُ الَّتِي تَقْتَرِحُهَا لِلِادِّخَارِ؟",
    "Rencana menabung apa yang kamu usulkan?",
    "Mal-khuththatul-latii taqtarihuhaa lil-iddikhaar?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ]
  ],
  "arabPrompt": "لِمَاذَا يَقَعُ الشَّبَابُ فِي الشِّرَاءِ الِانْدِفَاعِيِّ؟",
  "latinPrompt": "Limaadzaa yaqa‘usy-syabaabu fisy-syiraa’il-indifaa‘iyy?",
  "idPrompt": "Tutor memandu siniar tentang keuangan. Bahas kebiasaan belanja, sebabnya, dan cara mengendalikannya.",
  "model": [
   "تُشَجِّعُ الْعُرُوضُ الْمُؤَقَّتَةُ عَلَى قَرَارَاتٍ سَرِيعَةٍ.",
   "لَا، فَلِلْفَرْدِ دَوْرٌ فِي ضَبْطِ رَغَبَاتِهِ.",
   "أَقْتَرِحُ ادِّخَارَ جُزْءٍ مِنَ الدَّخْلِ أَوَّلًا."
  ],
  "short": "الْوَعْيُ الْمَالِيُّ",
  "patterns": [
   [
    "تُشَجِّعُ الْعُرُوضُ الْمُؤَقَّتَةُ عَلَى قَرَارَاتٍ سَرِيعَةٍ.",
    "Promo terbatas mendorong keputusan terburu-buru."
   ],
   [
    "لَا، فَلِلْفَرْدِ دَوْرٌ فِي ضَبْطِ رَغَبَاتِهِ.",
    "Tidak, individu juga berperan mengendalikan keinginannya."
   ]
  ],
  "twister": "يُدَوِّنُ دَاوُدُ دَخْلَهُ وَدُيُونَهُ فِي دَفْتَرٍ"
 },
 {
  "n": 80,
  "title": "Debat Kebijakan Transportasi Kota",
  "level": "B2",
  "id": "transportasi-publik",
  "hints": [
   {
    "arab": "أُؤَيِّدُهُ بِشَرْطِ تَوْفِيرِ بَدِيلٍ مَقْبُولٍ.",
    "latin": "U’ayyiduhu bisyarthi tawfiiri badiilin maqbuul.",
    "arti": "Aku setuju asalkan ada alternatif yang layak."
   },
   {
    "arab": "قَدْ يَتَضَرَّرُ أَصْحَابُ الدَّخْلِ الْمَحْدُودِ.",
    "latin": "Qad yatadharraru ash-haabud-dakhlil-mahduud.",
    "arti": "Warga berpenghasilan terbatas bisa dirugikan."
   },
   {
    "arab": "يَجِبُ تَحْسِينُ الْحَافِلَاتِ وَتَخْفِيضُ الْأُجْرَةِ.",
    "latin": "Yajibu tahsiinul-haafilaati wa takhfiidhul-ujrah.",
    "arti": "Bus harus diperbaiki dan tarifnya diturunkan."
   }
  ],
  "questions": [
   [
    "هَلْ تُؤَيِّدُ تَقْيِيدَ السَّيَّارَاتِ الْخَاصَّةِ فِي وَسَطِ الْمَدِينَةِ؟",
    "Setuju membatasi mobil pribadi di pusat kota?",
    "Hal tu’ayyidu taqyiidas-sayyaaraatil-khaashshati fii wasathil-madiinah?"
   ],
   [
    "مَنْ سَيَتَضَرَّرُ مِنْ هَذَا الْقَرَارِ؟",
    "Siapa yang akan dirugikan keputusan ini?",
    "Man sayatadharraru min haadzal-qaraar?"
   ],
   [
    "مَا الشَّرْطُ الَّذِي يَجِبُ تَوْفِيرُهُ قَبْلَ التَّطْبِيقِ؟",
    "Syarat apa yang harus dipenuhi sebelum diterapkan?",
    "Masy-syarthul-ladzii yajibu tawfiiruhu qablat-tathbiiq?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ]
  ],
  "arabPrompt": "هَلْ تُؤَيِّدُ تَقْيِيدَ السَّيَّارَاتِ الْخَاصَّةِ فِي وَسَطِ الْمَدِينَةِ؟",
  "latinPrompt": "Hal tu’ayyidu taqyiidas-sayyaaraatil-khaashshati fii wasathil-madiinah?",
  "idPrompt": "Kamu diundang ke dengar pendapat publik. Nilai rencana pembatasan kendaraan pribadi.",
  "model": [
   "أُؤَيِّدُهُ بِشَرْطِ تَوْفِيرِ بَدِيلٍ مَقْبُولٍ.",
   "قَدْ يَتَضَرَّرُ أَصْحَابُ الدَّخْلِ الْمَحْدُودِ.",
   "يَجِبُ تَحْسِينُ الْحَافِلَاتِ وَتَخْفِيضُ الْأُجْرَةِ."
  ],
  "short": "وَسَائِلُ النَّقْلِ",
  "patterns": [
   [
    "أُؤَيِّدُهُ بِشَرْطِ تَوْفِيرِ بَدِيلٍ مَقْبُولٍ.",
    "Aku setuju asalkan ada alternatif yang layak."
   ],
   [
    "قَدْ يَتَضَرَّرُ أَصْحَابُ الدَّخْلِ الْمَحْدُودِ.",
    "Warga berpenghasilan terbatas bisa dirugikan."
   ]
  ],
  "twister": "نَاقَشَ نَوَّافٌ نِظَامَ النَّقْلِ بَيْنَ الْمُدُنِ"
 },
 {
  "n": 81,
  "title": "Sesi Evaluasi Kinerja",
  "level": "B2",
  "id": "evaluasi-kinerja",
  "hints": [
   {
    "arab": "أَتَفَهَّمُ الْمُلَاحَظَةَ وَأَتَحَمَّلُ مَسْؤُولِيَّتِي.",
    "latin": "Atafahhamul-mulaahazhata wa atahammalu mas’uuliyyatii.",
    "arti": "Aku memahami masukan itu dan bertanggung jawab."
   },
   {
    "arab": "يُفِيدُنِي تَحْدِيدُ الْأَوْلَوِيَّاتِ كُلَّ أُسْبُوعٍ.",
    "latin": "Yufiidunii tahdiidul-awlawiyyaati kulla usbuu‘.",
    "arti": "Penetapan prioritas mingguan akan membantuku."
   },
   {
    "arab": "لِنُرَاجِعْ مَوَاعِيدَ التَّسْلِيمِ بَعْدَ شَهْرٍ.",
    "latin": "Linuraaji‘ mawaa‘iidat-tasliimi ba‘da syahr.",
    "arti": "Mari tinjau ketepatan pengumpulan sebulan lagi."
   }
  ],
  "questions": [
   [
    "لَاحَظْنَا تَأَخُّرًا فِي تَقَارِيرِكَ. كَيْفَ تَرَى ذَلِكَ؟",
    "Kami melihat laporanmu terlambat. Bagaimana menurutmu?",
    "Laahazhnaa ta’akhkhuran fii taqaariirik. Kayfa taraa dzaalik?"
   ],
   [
    "مَا الدَّعْمُ الَّذِي تَحْتَاجُ إِلَيْهِ؟",
    "Dukungan apa yang kamu butuhkan?",
    "Mad-da‘mul-ladzii tahtaaju ilayh?"
   ],
   [
    "كَيْفَ سَنَعْرِفُ أَنَّ أَدَاءَكَ تَحَسَّنَ؟",
    "Bagaimana kita tahu kinerjamu membaik?",
    "Kayfa sana‘rifu anna adaa’aka tahassan?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ]
  ],
  "arabPrompt": "لَاحَظْنَا تَأَخُّرًا فِي تَقَارِيرِكَ. كَيْفَ تَرَى ذَلِكَ؟",
  "latinPrompt": "Laahazhnaa ta’akhkhuran fii taqaariirik. Kayfa taraa dzaalik?",
  "idPrompt": "Atasan memberi masukan atas pekerjaanmu. Tanggapi kritik dengan profesional dan susun rencana perbaikan.",
  "model": [
   "أَتَفَهَّمُ الْمُلَاحَظَةَ وَأَتَحَمَّلُ مَسْؤُولِيَّتِي.",
   "يُفِيدُنِي تَحْدِيدُ الْأَوْلَوِيَّاتِ كُلَّ أُسْبُوعٍ.",
   "لِنُرَاجِعْ مَوَاعِيدَ التَّسْلِيمِ بَعْدَ شَهْرٍ."
  ],
  "short": "تَقْيِيمُ الْأَدَاءِ",
  "patterns": [
   [
    "أَتَفَهَّمُ الْمُلَاحَظَةَ وَأَتَحَمَّلُ مَسْؤُولِيَّتِي.",
    "Aku memahami masukan itu dan bertanggung jawab."
   ],
   [
    "يُفِيدُنِي تَحْدِيدُ الْأَوْلَوِيَّاتِ كُلَّ أُسْبُوعٍ.",
    "Penetapan prioritas mingguan akan membantuku."
   ]
  ],
  "twister": "قَيَّمَ قَائِدُ الْقِسْمِ جَوْدَةَ الْعَمَلِ قَبْلَ تَقْدِيمِ التَّقْرِيرِ"
 },
 {
  "n": 82,
  "title": "Anak & Penggunaan Gawai",
  "level": "B2",
  "id": "kecanduan-gawai",
  "hints": [
   {
    "arab": "الْمَنْعُ الْمُطْلَقُ قَدْ يَزِيدُ التَّعَلُّقَ.",
    "latin": "Al-man‘ul-muthlaqu qad yaziidut-ta‘alluq.",
    "arti": "Larangan total bisa menambah keterikatan."
   },
   {
    "arab": "نَنْظُرُ إِلَى أَثَرِهِ فِي النَّوْمِ وَالدِّرَاسَةِ.",
    "latin": "Nanzhuru ilaa atsarihi fin-nawmi wad-diraasah.",
    "arti": "Kita lihat dampaknya pada tidur dan belajar."
   },
   {
    "arab": "يَكْفِي الِاتِّفَاقُ عَلَى أَوْقَاتٍ خَالِيَةٍ مِنَ الْأَجْهِزَةِ.",
    "latin": "Yakfil-ittifaaqu ‘alaa awqaatin khaaliyatin minal-ajhizah.",
    "arti": "Cukup sepakati waktu bebas gawai."
   }
  ],
  "questions": [
   [
    "اِبْنِي لَا يَتْرُكُ الْهَاتِفَ. هَلْ أَمْنَعُهُ تَمَامًا؟",
    "Anakku tak lepas dari ponsel. Kularang total saja?",
    "Ibnii laa yatrukul-haatif. Hal amna‘uhu tamaamaa?"
   ],
   [
    "كَيْفَ نُمَيِّزُ الِاسْتِعْمَالَ النَّافِعَ مِنَ الضَّارِّ؟",
    "Bagaimana membedakan pemakaian bermanfaat dan merugikan?",
    "Kayfa numayyizul-isti‘maalan-naafi‘a minadh-dhaarr?"
   ],
   [
    "مَاذَا لَوْ كَانَ الْوَالِدَانِ مَشْغُولَيْنِ؟",
    "Bagaimana jika orang tua sibuk?",
    "Maadzaa law kaanal-waalidaani masyghuulayn?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ]
  ],
  "arabPrompt": "اِبْنِي لَا يَتْرُكُ الْهَاتِفَ. هَلْ أَمْنَعُهُ تَمَامًا؟",
  "latinPrompt": "Ibnii laa yatrukul-haatif. Hal amna‘uhu tamaamaa?",
  "idPrompt": "Orang tua meminta saran tentang anak yang sulit lepas dari gawai. Timbang larangan dan pendampingan.",
  "model": [
   "الْمَنْعُ الْمُطْلَقُ قَدْ يَزِيدُ التَّعَلُّقَ.",
   "نَنْظُرُ إِلَى أَثَرِهِ فِي النَّوْمِ وَالدِّرَاسَةِ.",
   "يَكْفِي الِاتِّفَاقُ عَلَى أَوْقَاتٍ خَالِيَةٍ مِنَ الْأَجْهِزَةِ."
  ],
  "short": "الْأَطْفَالُ وَالْأَجْهِزَةُ",
  "patterns": [
   [
    "الْمَنْعُ الْمُطْلَقُ قَدْ يَزِيدُ التَّعَلُّقَ.",
    "Larangan total bisa menambah keterikatan."
   ],
   [
    "نَنْظُرُ إِلَى أَثَرِهِ فِي النَّوْمِ وَالدِّرَاسَةِ.",
    "Kita lihat dampaknya pada tidur dan belajar."
   ]
  ],
  "twister": "حَدَّدَ حَازِمٌ حُدُودًا لِاسْتِخْدَامِ الْهَاتِفِ فِي الْمَنْزِلِ"
 },
 {
  "n": 83,
  "title": "Layanan Digital untuk Jamaah",
  "level": "B2",
  "id": "haji-umrah-digital",
  "hints": [
   {
    "arab": "خَرِيطَةٌ وَتَنْبِيهَاتٌ بِمَوَاعِيدِ الْمَجْمُوعَةِ.",
    "latin": "Khariithatun wa tanbiihaatun bimawaa‘iidil-majmuu‘ah.",
    "arti": "Peta dan pengingat jadwal rombongan."
   },
   {
    "arab": "نُبَسِّطُ الْوَاجِهَةَ وَنُعَيِّنُ مُرَافِقًا.",
    "latin": "Nubassithul-waajihata wa nu‘ayyinu muraafiqaa.",
    "arti": "Kita sederhanakan tampilan dan tunjuk pendamping."
   },
   {
    "arab": "لَا نَجْمَعُ إِلَّا مَا تَدْعُو إِلَيْهِ الْحَاجَةُ.",
    "latin": "Laa najma‘u illaa maa tad‘uu ilayhil-haajah.",
    "arti": "Kita hanya mengumpulkan yang memang diperlukan."
   }
  ],
  "questions": [
   [
    "مَا الْخِدْمَةُ الَّتِي يَحْتَاجُهَا الْمُعْتَمِرُ فِي التَّطْبِيقِ؟",
    "Layanan apa yang dibutuhkan jamaah di aplikasi?",
    "Mal-khidmatul-latii yahtaajuhal-mu‘tamiru fit-tathbiiq?"
   ],
   [
    "كَيْفَ نُسَاعِدُ كِبَارَ السِّنِّ عَلَى اسْتِعْمَالِهِ؟",
    "Bagaimana membantu lansia memakainya?",
    "Kayfa nusaa‘idu kibaaras-sinni ‘alasti‘maalih?"
   ],
   [
    "مَاذَا عَنْ حِمَايَةِ الْبَيَانَاتِ الشَّخْصِيَّةِ؟",
    "Bagaimana dengan perlindungan data pribadi?",
    "Maadzaa ‘an himaayatil-bayaanaatisy-syakhshiyyah?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ]
  ],
  "arabPrompt": "مَا الْخِدْمَةُ الَّتِي يَحْتَاجُهَا الْمُعْتَمِرُ فِي التَّطْبِيقِ؟",
  "latinPrompt": "Mal-khidmatul-latii yahtaajuhal-mu‘tamiru fit-tathbiiq?",
  "idPrompt": "Penyelenggara perjalanan meminta masukan tentang aplikasi jamaah. Nilai manfaat dan kendalanya.",
  "model": [
   "خَرِيطَةٌ وَتَنْبِيهَاتٌ بِمَوَاعِيدِ الْمَجْمُوعَةِ.",
   "نُبَسِّطُ الْوَاجِهَةَ وَنُعَيِّنُ مُرَافِقًا.",
   "لَا نَجْمَعُ إِلَّا مَا تَدْعُو إِلَيْهِ الْحَاجَةُ."
  ],
  "short": "خِدْمَةُ الْحُجَّاجِ",
  "patterns": [
   [
    "خَرِيطَةٌ وَتَنْبِيهَاتٌ بِمَوَاعِيدِ الْمَجْمُوعَةِ.",
    "Peta dan pengingat jadwal rombongan."
   ],
   [
    "نُبَسِّطُ الْوَاجِهَةَ وَنُعَيِّنُ مُرَافِقًا.",
    "Kita sederhanakan tampilan dan tunjuk pendamping."
   ]
  ],
  "twister": "سَهَّلَ التَّطْبِيقُ تَسْجِيلَ الْحُجَّاجِ وَتَنْظِيمَ سَفَرِهِمْ"
 },
 {
  "n": 84,
  "title": "Masa Depan Membaca Buku",
  "level": "B2",
  "id": "membaca-di-era-digital",
  "hints": [
   {
    "arab": "لَا أَظُنُّ؛ فَلِكُلِّ وَسِيلَةٍ قُرَّاؤُهَا.",
    "latin": "Laa azhunn; falikulli wasiilatin qurraa’uhaa.",
    "arti": "Kurasa tidak; tiap media punya pembacanya."
   },
   {
    "arab": "أُرَكِّزُ أَكْثَرَ فِي الْوَرَقِ لِقِلَّةِ الْمُلْهِيَاتِ.",
    "latin": "Urakkizu aktsara fil-waraqi liqillatil-mulhiyaat.",
    "arti": "Aku lebih fokus di kertas karena minim gangguan."
   },
   {
    "arab": "نَتْرُكُ لَهُمْ حُرِّيَّةَ اخْتِيَارِ مَا يُحِبُّونَ.",
    "latin": "Natruku lahum hurriyyatakhtiyaari maa yuhibbuun.",
    "arti": "Kita beri mereka kebebasan memilih bacaan kesukaan."
   }
  ],
  "questions": [
   [
    "هَلْ سَيَخْتَفِي الْكِتَابُ الْوَرَقِيُّ؟",
    "Apakah buku cetak akan hilang?",
    "Hal sayakhtafil-kitaabul-waraqiyy?"
   ],
   [
    "أَيُّهُمَا يُعِينُكَ عَلَى الْفَهْمِ الْعَمِيقِ؟",
    "Mana yang membantumu memahami lebih dalam?",
    "Ayyuhumaa yu‘iinuka ‘alal-fahmil-‘amiiq?"
   ],
   [
    "كَيْفَ نُحَبِّبُ الْقِرَاءَةَ إِلَى الْجِيلِ الْجَدِيدِ؟",
    "Bagaimana membuat generasi baru suka membaca?",
    "Kayfa nuhabbibul-qiraa’ata ilal-jiilil-jadiid?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ]
  ],
  "arabPrompt": "هَلْ سَيَخْتَفِي الْكِتَابُ الْوَرَقِيُّ؟",
  "latinPrompt": "Hal sayakhtafil-kitaabul-waraqiyy?",
  "idPrompt": "Klub literasi membahas buku cetak dan layar. Sampaikan pendapat beserta bukti dari pengalaman.",
  "model": [
   "لَا أَظُنُّ؛ فَلِكُلِّ وَسِيلَةٍ قُرَّاؤُهَا.",
   "أُرَكِّزُ أَكْثَرَ فِي الْوَرَقِ لِقِلَّةِ الْمُلْهِيَاتِ.",
   "نَتْرُكُ لَهُمْ حُرِّيَّةَ اخْتِيَارِ مَا يُحِبُّونَ."
  ],
  "short": "مُسْتَقْبَلُ الْقِرَاءَةِ",
  "patterns": [
   [
    "لَا أَظُنُّ؛ فَلِكُلِّ وَسِيلَةٍ قُرَّاؤُهَا.",
    "Kurasa tidak; tiap media punya pembacanya."
   ],
   [
    "أُرَكِّزُ أَكْثَرَ فِي الْوَرَقِ لِقِلَّةِ الْمُلْهِيَاتِ.",
    "Aku lebih fokus di kertas karena minim gangguan."
   ]
  ],
  "twister": "تَتَغَيَّرُ طُرُقُ الْقِرَاءَةِ وَتَبْقَى قِيمَةُ الْكِتَابِ"
 },
 {
  "n": 85,
  "title": "Antrean Panjang di Klinik",
  "level": "B2",
  "id": "layanan-kesehatan",
  "hints": [
   {
    "arab": "يَنْتَظِرُ بَعْضُ الْمَرْضَى أَكْثَرَ مِنْ سَاعَتَيْنِ.",
    "latin": "Yantazhiru ba‘dhul-mardhaa aktsara min saa‘atayn.",
    "arti": "Sebagian pasien menunggu lebih dari dua jam."
   },
   {
    "arab": "يُمْكِنُ حَجْزُ الْمَوَاعِيدِ إِلِكْتْرُونِيًّا.",
    "latin": "Yumkinu hajzul-mawaa‘iidi iliktruuniyyaa.",
    "arti": "Janji temu bisa dipesan secara daring."
   },
   {
    "arab": "تُقَدَّمُ الْحَالَاتُ الطَّارِئَةُ وَيُبَلَّغُ الْآخَرُونَ.",
    "latin": "Tuqaddamul-haalaatuth-thaari’atu wa yuballaghul-aakharuun.",
    "arti": "Kasus darurat didahulukan dan yang lain diberi tahu."
   }
  ],
  "questions": [
   [
    "بَلَغَنَا أَنَّ الْمَرْضَى غَيْرُ رَاضِينَ. مَا الَّذِي يَحْدُثُ؟",
    "Kami dengar pasien tidak puas. Apa yang terjadi?",
    "Balaghanaa annal-mardhaa ghayru raadhiin. Mal-ladzii yahduts?"
   ],
   [
    "مَعَ ذَلِكَ، عَدَدُ الْأَطِبَّاءِ مَحْدُودٌ. مَاذَا تَقْتَرِحُ؟",
    "Meski begitu, jumlah dokter terbatas. Apa usulmu?",
    "Ma‘a dzaalik, ‘adadul-athibbaa’i mahduud. Maadzaa taqtarih?"
   ],
   [
    "كَيْفَ نُرَتِّبُ أَوْلَوِيَّةَ الْحَالَاتِ؟",
    "Bagaimana menentukan prioritas kasus?",
    "Kayfa nurattibu awlawiyyatal-haalaat?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ]
  ],
  "arabPrompt": "بَلَغَنَا أَنَّ الْمَرْضَى غَيْرُ رَاضِينَ. مَا الَّذِي يَحْدُثُ؟",
  "latinPrompt": "Balaghanaa annal-mardhaa ghayru raadhiin. Mal-ladzii yahduts?",
  "idPrompt": "Kamu mewakili pasien berbicara dengan manajer klinik. Sampaikan keluhan berbasis fakta dan solusi.",
  "model": [
   "يَنْتَظِرُ بَعْضُ الْمَرْضَى أَكْثَرَ مِنْ سَاعَتَيْنِ.",
   "يُمْكِنُ حَجْزُ الْمَوَاعِيدِ إِلِكْتْرُونِيًّا.",
   "تُقَدَّمُ الْحَالَاتُ الطَّارِئَةُ وَيُبَلَّغُ الْآخَرُونَ."
  ],
  "short": "طُولُ الِانْتِظَارِ",
  "patterns": [
   [
    "يَنْتَظِرُ بَعْضُ الْمَرْضَى أَكْثَرَ مِنْ سَاعَتَيْنِ.",
    "Sebagian pasien menunggu lebih dari dua jam."
   ],
   [
    "يُمْكِنُ حَجْزُ الْمَوَاعِيدِ إِلِكْتْرُونِيًّا.",
    "Janji temu bisa dipesan secara daring."
   ]
  ],
  "twister": "اِنْتَظَرَ نَظِيرٌ دَوْرَهُ فِي طَابُورٍ طَوِيلٍ"
 },
 {
  "n": 86,
  "title": "Memilih Jurusan: Minat atau Peluang?",
  "level": "B2",
  "id": "jurusan-kuliah",
  "hints": [
   {
    "arab": "حَاوِلْ أَنْ تَجْمَعَ بَيْنَ الْمَيْلِ وَالْحَاجَةِ.",
    "latin": "Haawil an tajma‘a baynal-mayli wal-haajah.",
    "arti": "Cobalah memadukan minat dan kebutuhan."
   },
   {
    "arab": "اِعْرِضْ عَلَيْهِمَا خُطَّةً وَاضِحَةً وَاسْتَمِعْ إِلَيْهِمَا.",
    "latin": "I‘ridh ‘alayhimaa khuththatan waadhihatan wastami‘ ilayhimaa.",
    "arti": "Sampaikan rencana yang jelas dan dengarkan mereka."
   },
   {
    "arab": "اُنْظُرْ إِلَى قُدْرَاتِكَ وَمَجَالَاتِ التَّطَوُّرِ.",
    "latin": "Unzhur ilaa qudraatika wa majaalaatit-tathawwur.",
    "arti": "Lihat kemampuanmu dan ruang berkembangnya."
   }
  ],
  "questions": [
   [
    "أَأَخْتَارُ مَا أُحِبُّ أَمْ مَا يَطْلُبُهُ سُوقُ الْعَمَلِ؟",
    "Kupilih yang kusuka atau yang dicari pasar kerja?",
    "A’akhtaaru maa uhibbu am maa yathlubuhu suuqul-‘amal?"
   ],
   [
    "وَالِدَايَ يُرِيدَانِ غَيْرَ مَا أُرِيدُ. كَيْفَ أُحَاوِرُهُمَا؟",
    "Orang tuaku ingin lain. Bagaimana mendialogkannya?",
    "Waalidaaya yuriidaani ghayra maa uriid. Kayfa uhaawiruhumaa?"
   ],
   [
    "مَا الْمَعَايِيرُ الَّتِي أَبْنِي عَلَيْهَا قَرَارِي؟",
    "Kriteria apa untuk dasar keputusanku?",
    "Mal-ma‘aayiirul-latii abnii ‘alayhaa qaraarii?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ]
  ],
  "arabPrompt": "أَأَخْتَارُ مَا أُحِبُّ أَمْ مَا يَطْلُبُهُ سُوقُ الْعَمَلِ؟",
  "latinPrompt": "A’akhtaaru maa uhibbu am maa yathlubuhu suuqul-‘amal?",
  "idPrompt": "Adikmu bingung memilih jurusan. Bandingkan minat dan peluang kerja lalu bantu menyusun kriteria.",
  "model": [
   "حَاوِلْ أَنْ تَجْمَعَ بَيْنَ الْمَيْلِ وَالْحَاجَةِ.",
   "اِعْرِضْ عَلَيْهِمَا خُطَّةً وَاضِحَةً وَاسْتَمِعْ إِلَيْهِمَا.",
   "اُنْظُرْ إِلَى قُدْرَاتِكَ وَمَجَالَاتِ التَّطَوُّرِ."
  ],
  "short": "اِخْتِيَارُ التَّخَصُّصِ",
  "patterns": [
   [
    "حَاوِلْ أَنْ تَجْمَعَ بَيْنَ الْمَيْلِ وَالْحَاجَةِ.",
    "Cobalah memadukan minat dan kebutuhan."
   ],
   [
    "اِعْرِضْ عَلَيْهِمَا خُطَّةً وَاضِحَةً وَاسْتَمِعْ إِلَيْهِمَا.",
    "Sampaikan rencana yang jelas dan dengarkan mereka."
   ]
  ],
  "twister": "فَاضَلَ فَارِسٌ بَيْنَ فُرَصِ الْعَمَلِ وَشَغَفِهِ بِالْفَنِّ"
 },
 {
  "n": 87,
  "title": "Menyampaikan Keberatan pada Tetangga",
  "level": "B2",
  "id": "konflik-tetangga",
  "hints": [
   {
    "arab": "أَعْتَذِرُ عَنِ الْإِزْعَاجِ، لَكِنَّ الضَّجِيجَ يَمْنَعُ أَطْفَالِي مِنَ النَّوْمِ.",
    "latin": "A‘tadziru ‘anil-iz‘aaj, laakinnadh-dhajiija yamna‘u athfaalii minan-nawm.",
    "arti": "Maaf mengganggu, tapi suara bising membuat anakku sulit tidur."
   },
   {
    "arab": "هَلْ يُمْكِنُ إِيقَافُ الْعَمَلِ بَعْدَ الثَّامِنَةِ؟",
    "latin": "Hal yumkinu iiqaaful-‘amali ba‘dats-tsaaminah?",
    "arti": "Bisakah pekerjaan dihentikan setelah pukul delapan?"
   },
   {
    "arab": "لِنَتَبَادَلْ رَقْمَيِ الْهَاتِفِ وَنَتَفَاهَمْ مُبَاشَرَةً.",
    "latin": "Linatabaadal raqmayil-haatifi wa natafaaham mubaasyarah.",
    "arti": "Mari bertukar nomor dan bicara langsung."
   }
  ],
  "questions": [
   [
    "أَهْلًا جَارَنَا، هَلْ هُنَاكَ مُشْكِلَةٌ؟",
    "Halo Tetangga, ada masalah?",
    "Ahlan jaaranaa, hal hunaaka musykilah?"
   ],
   [
    "لَكِنَّنَا مُضْطَرُّونَ إِلَى إِنْهَاءِ الْعَمَلِ قَرِيبًا. مَا الْحَلُّ؟",
    "Tapi kami harus segera selesai. Apa solusinya?",
    "Laakinnanaa mudhtharruuna ilaa inhaa’il-‘amali qariibaa. Mal-hall?"
   ],
   [
    "كَيْفَ نَتَوَاصَلُ إِذَا تَكَرَّرَ الْأَمْرُ؟",
    "Bagaimana kita berkomunikasi jika terulang?",
    "Kayfa natawaashalu idzaa takarraral-amr?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ]
  ],
  "arabPrompt": "أَهْلًا جَارَنَا، هَلْ هُنَاكَ مُشْكِلَةٌ؟",
  "latinPrompt": "Ahlan jaaranaa, hal hunaaka musykilah?",
  "idPrompt": "Renovasi tetangga mengganggu hingga malam. Sampaikan keberatan tanpa merusak hubungan.",
  "model": [
   "أَعْتَذِرُ عَنِ الْإِزْعَاجِ، لَكِنَّ الضَّجِيجَ يَمْنَعُ أَطْفَالِي مِنَ النَّوْمِ.",
   "هَلْ يُمْكِنُ إِيقَافُ الْعَمَلِ بَعْدَ الثَّامِنَةِ؟",
   "لِنَتَبَادَلْ رَقْمَيِ الْهَاتِفِ وَنَتَفَاهَمْ مُبَاشَرَةً."
  ],
  "short": "لَدَيَّ اعْتِرَاضٌ",
  "patterns": [
   [
    "أَعْتَذِرُ عَنِ الْإِزْعَاجِ، لَكِنَّ الضَّجِيجَ يَمْنَعُ أَطْفَالِي مِنَ النَّوْمِ.",
    "Maaf mengganggu, tapi suara bising membuat anakku sulit tidur."
   ],
   [
    "هَلْ يُمْكِنُ إِيقَافُ الْعَمَلِ بَعْدَ الثَّامِنَةِ؟",
    "Bisakah pekerjaan dihentikan setelah pukul delapan?"
   ]
  ],
  "twister": "عَبَّرَ عَبْدُ اللَّهِ عَنْ اعْتِرَاضِهِ بِعِبَارَةٍ مُهَذَّبَةٍ"
 },
 {
  "n": 88,
  "title": "Mengelola Wakaf Produktif",
  "level": "B2",
  "id": "wakaf-produktif",
  "hints": [
   {
    "arab": "أَقْتَرِحُ إِنْشَاءَ مَرْكَزِ تَدْرِيبٍ يَدُرُّ دَخْلًا.",
    "latin": "Aqtarihu insyaa’a markazi tadriibin yadurru dakhlaa.",
    "arti": "Aku usulkan pusat pelatihan yang menghasilkan pemasukan."
   },
   {
    "arab": "نَنْشُرُ تَقْرِيرًا مَالِيًّا دَوْرِيًّا.",
    "latin": "Nansyuru taqriiran maaliyyan dawriyyaa.",
    "arti": "Kita terbitkan laporan keuangan berkala."
   },
   {
    "arab": "بِعَدَدِ الْمُسْتَفِيدِينَ وَاسْتِدَامَةِ الدَّخْلِ.",
    "latin": "Bi‘adadil-mustafiidiina wastidaamatid-dakhl.",
    "arti": "Dari jumlah penerima manfaat dan keberlanjutan pemasukan."
   }
  ],
  "questions": [
   [
    "عِنْدَنَا أَرْضُ وَقْفٍ غَيْرُ مُسْتَغَلَّةٍ. مَاذَا تَقْتَرِحُ؟",
    "Ada tanah wakaf menganggur. Apa usulmu?",
    "‘Indanaa ardhu waqfin ghayru mustaghallah. Maadzaa taqtarih?"
   ],
   [
    "كَيْفَ نَضْمَنُ الشَّفَافِيَّةَ فِي إِدَارَتِهَا؟",
    "Bagaimana menjamin transparansi pengelolaannya?",
    "Kayfa nadhmanusy-syafaafiyyata fii idaaratihaa?"
   ],
   [
    "مَا مِقْيَاسُ نَجَاحِ الْمَشْرُوعِ؟",
    "Apa ukuran keberhasilan proyek?",
    "Maa miqyaasu najaahil-masyruu‘?"
   ],
   [
    "مَا أَقْوَى اِعْتِرَاضٍ عَلَى رَأْيِكَ وَكَيْفَ تَرُدُّ عَلَيْهِ؟",
    "Apa keberatan terkuat terhadap pendapatmu dan bagaimana kamu menanggapinya?",
    "Maa aqwaa i‘tiraadhin ‘alaa ra’yika wa kayfa taruddu ‘alayh?"
   ],
   [
    "اِقْتَرِحْ حَلًّا وَسَطًا يُرَاعِي الْجَانِبَيْنِ.",
    "Usulkan jalan tengah yang mempertimbangkan kedua sisi.",
    "Iqtarih hallan wasathan yuraa‘il-jaanibayn."
   ],
   [
    "مَا الدَّلِيلُ الَّذِي يُمْكِنُ أَنْ يُغَيِّرَ رَأْيَكَ؟",
    "Bukti seperti apa yang bisa mengubah pendapatmu?",
    "Mad-daliilul-ladzii yumkinu an yughayyira ra’yak?"
   ]
  ],
  "arabPrompt": "عِنْدَنَا أَرْضُ وَقْفٍ غَيْرُ مُسْتَغَلَّةٍ. مَاذَا تَقْتَرِحُ؟",
  "latinPrompt": "‘Indanaa ardhu waqfin ghayru mustaghallah. Maadzaa taqtarih?",
  "idPrompt": "Pengurus masjid membahas pemanfaatan tanah wakaf. Usulkan program, pengawasan, dan ukuran manfaat.",
  "model": [
   "أَقْتَرِحُ إِنْشَاءَ مَرْكَزِ تَدْرِيبٍ يَدُرُّ دَخْلًا.",
   "نَنْشُرُ تَقْرِيرًا مَالِيًّا دَوْرِيًّا.",
   "بِعَدَدِ الْمُسْتَفِيدِينَ وَاسْتِدَامَةِ الدَّخْلِ."
  ],
  "short": "إِدَارَةُ الْوَقْفِ",
  "patterns": [
   [
    "أَقْتَرِحُ إِنْشَاءَ مَرْكَزِ تَدْرِيبٍ يَدُرُّ دَخْلًا.",
    "Aku usulkan pusat pelatihan yang menghasilkan pemasukan."
   ],
   [
    "نَنْشُرُ تَقْرِيرًا مَالِيًّا دَوْرِيًّا.",
    "Kita terbitkan laporan keuangan berkala."
   ]
  ],
  "twister": "وَضَعَ وَكِيلُ الْوَقْفِ خُطَّةً لِتَطْوِيرِ مَوَارِدِ الْوَقْفِ"
 },
 {
  "n": 89,
  "title": "Orasi Ilmu & Akhlak Peradaban",
  "level": "C1",
  "id": "retorika-balaghah",
  "hints": [
   {
    "arab": "رَكِيزَةُ النَّهْضَةِ",
    "latin": "rakiizatun-nahdhah",
    "arti": "pilar kebangkitan"
   },
   {
    "arab": "لَا يَنْفَكُّ عَنِ الْأَخْلَاقِ",
    "latin": "laa yanfakku ‘anil-akhlaaq",
    "arti": "tak lepas dari akhlak"
   },
   {
    "arab": "مُجْتَمَعٌ مُزْدَهِرٌ",
    "latin": "mujtama‘un muzdahir",
    "arti": "masyarakat makmur"
   }
  ],
  "questions": [
   [
    "أَلْقِ كَلِمَةً بَلِيغَةً حَوْلَ أَثَرِ الْعِلْمِ وَالْأَخْلَاقِ فِي بِنَاءِ الْحَضَارَةِ.",
    "Sampaikan orasi singkat dengan gaya bahasa Arab tinggi tentang peran ilmu dan akhlak.",
    "Alqi kalimatan baliighatan hawla atsaril-‘ilmi wal-akhlaaqi fii binaa’il-hadhaarah."
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ],
   [
    "مَا الْأَدِلَّةُ الَّتِي تَحْتَاجُ إِلَيْهَا قَبْلَ الْحُكْمِ؟",
    "Bukti apa yang diperlukan sebelum memberikan penilaian?",
    "Mal-adillatul-latii tahtaaju ilayhaa qablal-hukm?"
   ],
   [
    "صُغْ خُلَاصَةً مُتَوَازِنَةً تَعْتَرِفُ بِحُدُودِ الْمَعْرِفَةِ.",
    "Rumuskan kesimpulan seimbang yang mengakui keterbatasan pengetahuan.",
    "Shugh khulaashatan mutawaazinatan ta‘tarifu bihuduudil-ma‘rifah."
   ]
  ],
  "arabPrompt": "أَلْقِ كَلِمَةً بَلِيغَةً حَوْلَ أَثَرِ الْعِلْمِ وَالْأَخْلَاقِ فِي بِنَاءِ الْحَضَارَةِ.",
  "latinPrompt": "Alqi kalimatan baliighatan hawla atsaril-‘ilmi wal-akhlaaqi fii binaa’il-hadhaarah.",
  "idPrompt": "Sampaikan orasi singkat dengan gaya bahasa Arab tinggi tentang peran ilmu dan akhlak.",
  "model": [
   "إِنَّ الْعِلْمَ هُوَ رَكِيزَةُ النَّهْضَةِ وَنُورُ الْعُقُولِ، وَلَكِنَّهُ لَا يَنْفَكُّ عَنِ الْأَخْلَاقِ الْكَرِيمَةِ.",
   "فَالْعِلْمُ الْمَقْرُونُ بِالْحِكْمَةِ يَبْنِي مُجْتَمَعًا عَادِلًا وَمُزْدَهِرًا."
  ],
  "short": "الْعِلْمُ وَالْأَخْلَاقُ",
  "patterns": [
   [
    "رَكِيزَةُ النَّهْضَةِ",
    "pilar kebangkitan"
   ],
   [
    "لَا يَنْفَكُّ عَنِ الْأَخْلَاقِ",
    "tak lepas dari akhlak"
   ]
  ],
  "twister": "يَرْتَقِي الْعِلْمُ بِالْأَخْلَاقِ وَتَرْتَقِي الْأَخْلَاقُ بِالْعِلْمِ"
 },
 {
  "n": 90,
  "title": "Merangkum Buku & Kitab Ilmiah",
  "level": "C1",
  "id": "diskusi-turats",
  "hints": [
   {
    "arab": "يَتَمَحْوَرُ حَوْلَ",
    "latin": "yatamahwaru hawla",
    "arti": "berpusat pada tema"
   },
   {
    "arab": "الْخُلَاصَةُ الْعَمَلِيَّةُ",
    "latin": "al-khulaashatul-‘amaliyyah",
    "arti": "kesimpulan praktis"
   },
   {
    "arab": "يُثْرِي الْفِكْرَ",
    "latin": "yutsriil-fikr",
    "arti": "memperkaya pemikiran"
   }
  ],
  "questions": [
   [
    "لَخِّصْ فِكْرَةَ كِتَابٍ أَوْ مَقَالٍ قَرَأْتَهُ مُؤَخَّرًا وَأَبْرِزْ أَهَمَّ فَوَائِدِهِ.",
    "Rangkum inti buku atau kitab favoritmu secara terstruktur dan sampaikan manfaatnya.",
    "Lakhkhish fikrata kitaabin aw maqaalin qara’tahu mu’akhkharan wa abriz ahammu fawaa’idihi."
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ],
   [
    "مَا الْأَدِلَّةُ الَّتِي تَحْتَاجُ إِلَيْهَا قَبْلَ الْحُكْمِ؟",
    "Bukti apa yang diperlukan sebelum memberikan penilaian?",
    "Mal-adillatul-latii tahtaaju ilayhaa qablal-hukm?"
   ],
   [
    "صُغْ خُلَاصَةً مُتَوَازِنَةً تَعْتَرِفُ بِحُدُودِ الْمَعْرِفَةِ.",
    "Rumuskan kesimpulan seimbang yang mengakui keterbatasan pengetahuan.",
    "Shugh khulaashatan mutawaazinatan ta‘tarifu bihuduudil-ma‘rifah."
   ]
  ],
  "arabPrompt": "لَخِّصْ فِكْرَةَ كِتَابٍ أَوْ مَقَالٍ قَرَأْتَهُ مُؤَخَّرًا وَأَبْرِزْ أَهَمَّ فَوَائِدِهِ.",
  "latinPrompt": "Lakhkhish fikrata kitaabin aw maqaalin qara’tahu mu’akhkharan wa abriz ahammu fawaa’idihi.",
  "idPrompt": "Rangkum inti buku atau kitab favoritmu secara terstruktur dan sampaikan manfaatnya.",
  "model": [
   "قَرَأْتُ مُؤَخَّرًا كِتَابًا يَتَمَحْوَرُ حَوْلَ بِنَاءِ الْعَادَاتِ الْيَوْمِيَّةِ.",
   "وَمِنْ أَهَمِّ فَوَائِدِهِ أَنَّ الِاسْتِمْرَارَ فِي خُطْوَةٍ بَسِيطَةٍ كُلَّ يَوْمٍ يُحْدِثُ تَحَوُّلًا كَبِيرًا."
  ],
  "short": "خُلَاصَةُ الْكِتَابِ",
  "patterns": [
   [
    "يَتَمَحْوَرُ حَوْلَ",
    "berpusat pada tema"
   ],
   [
    "الْخُلَاصَةُ الْعَمَلِيَّةُ",
    "kesimpulan praktis"
   ]
  ],
  "twister": "لَخَّصَ خَلِيلٌ خُلَاصَةَ الْبَحْثِ فِي خَمْسِ جُمَلٍ"
 },
 {
  "n": 91,
  "title": "Etika Kepemimpinan & Amanah",
  "level": "C1",
  "id": "kepemimpinan-amanah",
  "hints": [
   {
    "arab": "الرُّؤْيَةُ الِاسْتِرَاتِيجِيَّةُ",
    "latin": "ar-ru’yatul-istiraatiijiyyah",
    "arti": "visi strategis"
   },
   {
    "arab": "مَبْدَأُ الشُّورَى",
    "latin": "mabda’usy-syuuraa",
    "arti": "prinsip musyawarah"
   },
   {
    "arab": "تَحَمُّلُ الْمَسْؤُولِيَّةِ",
    "latin": "tahammulul-mas’uuliyyah",
    "arti": "tanggung jawab"
   }
  ],
  "questions": [
   [
    "مَا الصِّفَاتُ الْجَوْهَرِيَّةُ لِلْقَائِدِ النَّاجِحِ فِي الْمُؤَسَّسَاتِ الْحَدِيثَةِ؟",
    "Bahas sifat pemimpin berintegritas: visi, musyawarah, keadilan, dan tanggung jawab.",
    "Mash-shifaatul-jawhariyyatu lil-qaa’idin-naajihi fil-mu’assasaatil-hadiitsah?"
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ],
   [
    "مَا الْأَدِلَّةُ الَّتِي تَحْتَاجُ إِلَيْهَا قَبْلَ الْحُكْمِ؟",
    "Bukti apa yang diperlukan sebelum memberikan penilaian?",
    "Mal-adillatul-latii tahtaaju ilayhaa qablal-hukm?"
   ],
   [
    "صُغْ خُلَاصَةً مُتَوَازِنَةً تَعْتَرِفُ بِحُدُودِ الْمَعْرِفَةِ.",
    "Rumuskan kesimpulan seimbang yang mengakui keterbatasan pengetahuan.",
    "Shugh khulaashatan mutawaazinatan ta‘tarifu bihuduudil-ma‘rifah."
   ]
  ],
  "arabPrompt": "مَا الصِّفَاتُ الْجَوْهَرِيَّةُ لِلْقَائِدِ النَّاجِحِ فِي الْمُؤَسَّسَاتِ الْحَدِيثَةِ؟",
  "latinPrompt": "Mash-shifaatul-jawhariyyatu lil-qaa’idin-naajihi fil-mu’assasaatil-hadiitsah?",
  "idPrompt": "Bahas sifat pemimpin berintegritas: visi, musyawarah, keadilan, dan tanggung jawab.",
  "model": [
   "الْقَائِدُ النَّاجِحُ يَجْمَعُ بَيْنَ الرُّؤْيَةِ الْوَاضِحَةِ وَالتَّوَاضُعِ فِي الِاسْتِمَاعِ.",
   "وَعِنْدَمَا يُطَبِّقُ مَبْدَأَ الشُّورَى وَالْعَدْلِ، تَتَعَزَّزُ الثِّقَةُ وَيَتَحَقَّقُ الْإِنْجَازُ الْمُشْتَرَكُ."
  ],
  "short": "أَمَانَةُ الْقِيَادَةِ",
  "patterns": [
   [
    "الرُّؤْيَةُ الِاسْتِرَاتِيجِيَّةُ",
    "visi strategis"
   ],
   [
    "مَبْدَأُ الشُّورَى",
    "prinsip musyawarah"
   ]
  ],
  "twister": "تَتَجَلَّى أَمَانَةُ الْقَائِدِ فِي قَرَارَاتِهِ وَمُعَامَلَاتِهِ"
 },
 {
  "n": 92,
  "title": "Presentasi Forum Ilmiah Internasional",
  "level": "C1",
  "id": "presentasi-konferensi",
  "hints": [
   {
    "arab": "تَنَاوَلَتِ الدِّرَاسَةُ",
    "latin": "tanaawalatid-diraasah",
    "arti": "studi ini membahas"
   },
   {
    "arab": "الْوَعْيُ الصَّوْتِيُّ",
    "latin": "al-wa‘yush-shawtiy",
    "arti": "kesadaran pelafalan"
   },
   {
    "arab": "أُوصِي بِتَطْوِيرِ",
    "latin": "uushii bitathwiiri",
    "arti": "merekomendasikan pengembangan"
   }
  ],
  "questions": [
   [
    "قَدِّمْ خُلَاصَةَ مَشْرُوعٍ أَوْ دِرَاسَةٍ حَوْلَ تَعْلِيمِ اللُّغَاتِ بِالذَّكَاءِ الِاصْطِنَاعِيِّ.",
    "Sampaikan pembukaan, temuan utama, dan rekomendasi layaknya pembicara seminar.",
    "Qaddim khulaashata masyruu‘in aw diraasatin hawla ta‘liimil-lughaat bidz-dzakaa’il-ishthinaa‘iy."
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ],
   [
    "مَا الْأَدِلَّةُ الَّتِي تَحْتَاجُ إِلَيْهَا قَبْلَ الْحُكْمِ؟",
    "Bukti apa yang diperlukan sebelum memberikan penilaian?",
    "Mal-adillatul-latii tahtaaju ilayhaa qablal-hukm?"
   ],
   [
    "صُغْ خُلَاصَةً مُتَوَازِنَةً تَعْتَرِفُ بِحُدُودِ الْمَعْرِفَةِ.",
    "Rumuskan kesimpulan seimbang yang mengakui keterbatasan pengetahuan.",
    "Shugh khulaashatan mutawaazinatan ta‘tarifu bihuduudil-ma‘rifah."
   ]
  ],
  "arabPrompt": "قَدِّمْ خُلَاصَةَ مَشْرُوعٍ أَوْ دِرَاسَةٍ حَوْلَ تَعْلِيمِ اللُّغَاتِ بِالذَّكَاءِ الِاصْطِنَاعِيِّ.",
  "latinPrompt": "Qaddim khulaashata masyruu‘in aw diraasatin hawla ta‘liimil-lughaat bidz-dzakaa’il-ishthinaa‘iy.",
  "idPrompt": "Sampaikan pembukaan, temuan utama, dan rekomendasi layaknya pembicara seminar.",
  "model": [
   "تَنَاوَلَتْ دِرَاسَتُنَا أَثَرَ التَّدْرِيبِ الْيَوْمِيِّ عَبْرَ الذَّكَاءِ الِاصْطِنَاعِيِّ فِي رَفْعِ طَلَاقَةِ الْمُتَعَلِّمِينَ.",
   "وَأَوْصَيْنَا بِدَمْجِ الْمُحَادَثَةِ الصَّوْتِيَّةِ الْمُوَجَّهَةِ ضِمْنَ الْمَنَاهِجِ التَّعْلِيمِيَّةِ."
  ],
  "short": "الْمُؤْتَمَرُ الْعِلْمِيُّ",
  "patterns": [
   [
    "تَنَاوَلَتِ الدِّرَاسَةُ",
    "studi ini membahas"
   ],
   [
    "الْوَعْيُ الصَّوْتِيُّ",
    "kesadaran pelafalan"
   ]
  ],
  "twister": "عَرَضَ الْبَاحِثُ فَرَضِيَّتَهُ وَفَسَّرَ فُرُوقَ النَّتَائِجِ"
 },
 {
  "n": 93,
  "title": "Kritik Sinema & Representasi Budaya",
  "level": "C1",
  "id": "kritik-sinema",
  "hints": [
   {
    "arab": "تُؤَثِّرُ زَاوِيَةُ السَّرْدِ فِي تَوْزِيعِ التَّعَاطُفِ بَيْنَ الشَّخْصِيَّاتِ.",
    "latin": "Tu’atstsiru zaawiyatus-sardi fii tawzii‘it-ta‘aathufi baynasy-syakhshiyyaat.",
    "arti": "Sudut pandang narasi memengaruhi pembagian empati terhadap para tokoh."
   },
   {
    "arab": "لَا يَسْتَلْزِمُ النَّقْدُ تَقْيِيدَ الْحُرِّيَّةِ الْفَنِّيَّةِ.",
    "latin": "Laa yastalzimun-naqdu taqyiidal-hurriyyatil-fanniyyah.",
    "arti": "Kritik tidak mesti berarti membatasi kebebasan artistik."
   },
   {
    "arab": "يَنْبَغِي تَقْيِيمُ الْعَمَلِ فِي سِيَاقِهِ دُونَ إِغْفَالِ أَثَرِهِ.",
    "latin": "Yanbaghii taqyiimul-‘amali fii siyaaqihi duuna ighfaali atsarih.",
    "arti": "Karya perlu dinilai dalam konteksnya tanpa mengabaikan dampaknya."
   }
  ],
  "questions": [
   [
    "كَيْفَ تُسْهِمُ زَاوِيَةُ السَّرْدِ فِي تَشْكِيلِ صُورَةِ الثَّقَافَةِ فِي الْفِلْمِ؟",
    "Bagaimana sudut pandang narasi membentuk gambaran budaya dalam film?",
    "Kayfa tushimu zaawiyatus-sardi fii tasykiili shuuratits-tsaqaafati fil-film?"
   ],
   [
    "مَا الْمِعْيَارُ الَّذِي تَعْتَمِدُهُ لِتَمْيِيزِ التَّمْثِيلِ عَنِ التَّنْمِيطِ؟",
    "Kriteria apa yang kamu gunakan untuk membedakan representasi dan stereotip?",
    "Mal-mi‘yaarul-ladzii ta‘tamiduhu litamyiizit-tamtsiili ‘anit-tanmiith?"
   ],
   [
    "قَدْ يَرَى الْمُخْرِجُ أَنَّ ذَلِكَ حُرِّيَّةٌ فَنِّيَّةٌ. كَيْفَ تُجِيبُ؟",
    "Sutradara mungkin menyebutnya kebebasan artistik. Bagaimana tanggapanmu?",
    "Qad yaral-mukhriju anna dzaalika hurriyyatun fanniyyah. Kayfa tujiib?"
   ],
   [
    "صُغْ خُلَاصَةً تَجْمَعُ بَيْنَ الْقِيمَةِ الْجَمَالِيَّةِ وَالْمَسْؤُولِيَّةِ الثَّقَافِيَّةِ.",
    "Rumuskan simpulan yang menyatukan nilai estetika dan tanggung jawab budaya.",
    "Shugh khulaashatan tajma‘u baynal-qiimatil-jamaaliyyati wal-mas’uuliyyatits-tsaqaafiyyah."
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ]
  ],
  "arabPrompt": "كَيْفَ تُسْهِمُ زَاوِيَةُ السَّرْدِ فِي تَشْكِيلِ صُورَةِ الثَّقَافَةِ فِي الْفِلْمِ؟",
  "latinPrompt": "Kayfa tushimu zaawiyatus-sardi fii tasykiili shuuratits-tsaqaafati fil-film?",
  "idPrompt": "Kamu menjadi panelis festival film. Analisis bagaimana pilihan narasi membentuk representasi budaya, uji sanggahan, lalu rumuskan penilaian yang bernuansa.",
  "model": [
   "تُؤَثِّرُ زَاوِيَةُ السَّرْدِ فِي تَوْزِيعِ التَّعَاطُفِ بَيْنَ الشَّخْصِيَّاتِ.",
   "لَا يَسْتَلْزِمُ النَّقْدُ تَقْيِيدَ الْحُرِّيَّةِ الْفَنِّيَّةِ.",
   "يَنْبَغِي تَقْيِيمُ الْعَمَلِ فِي سِيَاقِهِ دُونَ إِغْفَالِ أَثَرِهِ."
  ],
  "short": "النَّقْدُ السِّينَمَائِيُّ",
  "patterns": [
   [
    "تُؤَثِّرُ زَاوِيَةُ السَّرْدِ فِي تَوْزِيعِ التَّعَاطُفِ بَيْنَ الشَّخْصِيَّاتِ.",
    "Sudut pandang narasi memengaruhi pembagian empati terhadap para tokoh."
   ],
   [
    "لَا يَسْتَلْزِمُ النَّقْدُ تَقْيِيدَ الْحُرِّيَّةِ الْفَنِّيَّةِ.",
    "Kritik tidak mesti berarti membatasi kebebasan artistik."
   ]
  ],
  "twister": "يُفَرِّقُ النَّاقِدُ بَيْنَ تَصْوِيرِ الثَّقَافَةِ وَتَشْوِيهِهَا"
 },
 {
  "n": 94,
  "title": "Forum Etika AI dalam Pendidikan",
  "level": "C1",
  "id": "etika-ai",
  "hints": [
   {
    "arab": "يَنْبَغِي التَّمْيِيزُ بَيْنَ تَحْسِينِ الصِّيَاغَةِ وَإِنْتَاجِ الْحُجَّةِ.",
    "latin": "Yanbaghit-tamyiizu bayna tahsiinish-shiyaaghati wa intaajil-hujjah.",
    "arti": "Perlu dibedakan antara memperbaiki ungkapan dan menghasilkan argumen."
   },
   {
    "arab": "الشَّفَافِيَّةُ شَرْطٌ لِتَقْيِيمٍ مُنْصِفٍ.",
    "latin": "Asy-syafaafiyyatu syarthun litaqyiimin munshif.",
    "arti": "Transparansi merupakan syarat penilaian yang adil."
   },
   {
    "arab": "أَقْتَرِحُ الْإِفْصَاحَ عَنْ نَوْعِ الْمُسَاعَدَةِ الْمُسْتَخْدَمَةِ.",
    "latin": "Aqtarihul-ifshaaha ‘an naw‘il-musaa‘adatil-mustakhdamah.",
    "arti": "Saya mengusulkan pengungkapan jenis bantuan yang digunakan."
   }
  ],
  "questions": [
   [
    "أَيْنَ يَنْتَهِي الدَّعْمُ التَّعْلِيمِيُّ بِالذَّكَاءِ الِاصْطِنَاعِيِّ وَيَبْدَأُ الِاعْتِمَادُ الْمُفْرِطُ؟",
    "Di mana bantuan belajar dengan AI berakhir dan ketergantungan berlebihan dimulai?",
    "Ayna yantahid-da‘mut-ta‘liimiyyu bidz-dzakaa’il-isthinaa‘iyyi wa yabda’ul-i‘timaadul-mufrith?"
   ],
   [
    "كَيْفَ نُحَافِظُ عَلَى عَدَالَةِ التَّقْيِيمِ؟",
    "Bagaimana menjaga keadilan penilaian?",
    "Kayfa nuhaafizhu ‘alaa ‘adaalatit-taqyiim?"
   ],
   [
    "مَاذَا عَنِ الطَّالِبِ الَّذِي يَحْتَاجُ إِلَى دَعْمٍ لُغَوِيٍّ؟",
    "Bagaimana dengan pelajar yang membutuhkan bantuan bahasa?",
    "Maadzaa ‘anith-thaalibil-ladzii yahtaaju ilaa da‘min lughawiyy?"
   ],
   [
    "اِقْتَرِحْ مَبْدَأً عَمَلِيًّا يَصْلُحُ لِسِيَاسَةٍ جَامِعِيَّةٍ.",
    "Usulkan prinsip praktis untuk kebijakan kampus.",
    "Iqtarih mabda’an ‘amaliyyan yashluhu lisiyaasatin jaami‘iyyah."
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ]
  ],
  "arabPrompt": "أَيْنَ يَنْتَهِي الدَّعْمُ التَّعْلِيمِيُّ بِالذَّكَاءِ الِاصْطِنَاعِيِّ وَيَبْدَأُ الِاعْتِمَادُ الْمُفْرِطُ؟",
  "latinPrompt": "Ayna yantahid-da‘mut-ta‘liimiyyu bidz-dzakaa’il-isthinaa‘iyyi wa yabda’ul-i‘timaadul-mufrith?",
  "idPrompt": "Tutor memoderatori forum kampus. Susun posisi tentang penggunaan AI dalam tugas, jelaskan batas bantuan yang wajar, dan jawab kasus tandingan.",
  "model": [
   "يَنْبَغِي التَّمْيِيزُ بَيْنَ تَحْسِينِ الصِّيَاغَةِ وَإِنْتَاجِ الْحُجَّةِ.",
   "الشَّفَافِيَّةُ شَرْطٌ لِتَقْيِيمٍ مُنْصِفٍ.",
   "أَقْتَرِحُ الْإِفْصَاحَ عَنْ نَوْعِ الْمُسَاعَدَةِ الْمُسْتَخْدَمَةِ."
  ],
  "short": "أَخْلَاقِيَّاتُ التِّقْنِيَّةِ",
  "patterns": [
   [
    "يَنْبَغِي التَّمْيِيزُ بَيْنَ تَحْسِينِ الصِّيَاغَةِ وَإِنْتَاجِ الْحُجَّةِ.",
    "Perlu dibedakan antara memperbaiki ungkapan dan menghasilkan argumen."
   ],
   [
    "الشَّفَافِيَّةُ شَرْطٌ لِتَقْيِيمٍ مُنْصِفٍ.",
    "Transparansi merupakan syarat penilaian yang adil."
   ]
  ],
  "twister": "يَتَطَلَّبُ تَوْظِيفُ التِّقْنِيَّةِ فِي التَّعْلِيمِ تَقْيِيمًا دَقِيقًا"
 },
 {
  "n": 95,
  "title": "Mempertahankan Proposal Penelitian",
  "level": "C1",
  "id": "sidang-penelitian",
  "hints": [
   {
    "arab": "يَبْحَثُ الْمُقْتَرَحُ أَثَرَ التَّدْرِيبِ الْحِوَارِيِّ فِي الطَّلَاقَةِ.",
    "latin": "Yabhatsul-muqtarahu atsarat-tadriibil-hiwaariyyi fith-thalaaqah.",
    "arti": "Proposal meneliti pengaruh latihan dialog terhadap kelancaran."
   },
   {
    "arab": "اِخْتَرْتُ مَنْهَجًا مُخْتَلِطًا لِجَمْعِ بَيَانَاتٍ مُتَكَامِلَةٍ.",
    "latin": "Ikhtartu manhajan mukhtalithan li-jam‘i bayanaatin mutakaamilah.",
    "arti": "Saya memilih metode campuran untuk mengumpulkan data yang saling melengkapi."
   },
   {
    "arab": "حَجْمُ الْعَيِّنَةِ يَحُدُّ مِنْ إِمْكَانِ التَّعْمِيمِ.",
    "latin": "Hajmul-‘ayyinati yahuddu min imkaanit-ta‘miim.",
    "arti": "Ukuran sampel membatasi kemungkinan generalisasi."
   }
  ],
  "questions": [
   [
    "مَا الْفَجْوَةُ الْبَحْثِيَّةُ الَّتِي يُعَالِجُهَا مُقْتَرَحُكَ؟",
    "Kesenjangan penelitian apa yang dijawab proposalmu?",
    "Mal-fajwatul-bahtsiyyatul-latii yu‘aalijuhaa muqtarahuk?"
   ],
   [
    "لِمَاذَا اخْتَرْتَ هَذَا الْمَنْهَجَ دُونَ غَيْرِهِ؟",
    "Mengapa kamu memilih metode ini dibandingkan metode lain?",
    "Limaadzakhtarta haadzal-manhaja duuna ghayrih?"
   ],
   [
    "مَا حُدُودُ تَعْمِيمِ النَّتَائِجِ الْمُتَوَقَّعَةِ؟",
    "Apa batas generalisasi hasil yang diharapkan?",
    "Maa huduudu ta‘miimin-nataa’ijil-mutawaqqa‘ah?"
   ],
   [
    "كَيْفَ تُعَدِّلُ الْفَرْضِيَّةَ إِذَا خَالَفَتْهَا الْبَيَانَاتُ؟",
    "Bagaimana kamu menyesuaikan hipotesis jika data tidak mendukungnya?",
    "Kayfa tu‘addilul-fardhiyyata idzaa khaalafathal-bayaanaat?"
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ]
  ],
  "arabPrompt": "مَا الْفَجْوَةُ الْبَحْثِيَّةُ الَّتِي يُعَالِجُهَا مُقْتَرَحُكَ؟",
  "latinPrompt": "Mal-fajwatul-bahtsiyyatul-latii yu‘aalijuhaa muqtarahuk?",
  "idPrompt": "Tutor menjadi penguji proposal penelitian bahasa. Jelaskan pertanyaan, metode, keterbatasan, dan kontribusi penelitian hipotetis tanpa mengarang temuan sebagai fakta.",
  "model": [
   "يَبْحَثُ الْمُقْتَرَحُ أَثَرَ التَّدْرِيبِ الْحِوَارِيِّ فِي الطَّلَاقَةِ.",
   "اِخْتَرْتُ مَنْهَجًا مُخْتَلِطًا لِجَمْعِ بَيَانَاتٍ مُتَكَامِلَةٍ.",
   "حَجْمُ الْعَيِّنَةِ يَحُدُّ مِنْ إِمْكَانِ التَّعْمِيمِ."
  ],
  "short": "مُقْتَرَحُ الْبَحْثِ",
  "patterns": [
   [
    "يَبْحَثُ الْمُقْتَرَحُ أَثَرَ التَّدْرِيبِ الْحِوَارِيِّ فِي الطَّلَاقَةِ.",
    "Proposal meneliti pengaruh latihan dialog terhadap kelancaran."
   ],
   [
    "اِخْتَرْتُ مَنْهَجًا مُخْتَلِطًا لِجَمْعِ بَيَانَاتٍ مُتَكَامِلَةٍ.",
    "Saya memilih metode campuran untuk mengumpulkan data yang saling melengkapi."
   ]
  ],
  "twister": "دَافَعَ الدَّارِسُ عَنْ دِرَاسَتِهِ مُسْتَنِدًا إِلَى أَدِلَّةٍ دَقِيقَةٍ"
 },
 {
  "n": 96,
  "title": "Mediasi Kepentingan di Forum Publik",
  "level": "C1",
  "id": "mediasi-publik",
  "hints": [
   {
    "arab": "تَتَمَثَّلُ الْمَصْلَحَةُ الْمُشْتَرَكَةُ فِي تَحْسِينِ جَوْدَةِ الْحَيَاةِ.",
    "latin": "Tatamatsthalul-mashlahatul-musytarakatu fii tahsiini jawdatil-hayaah.",
    "arti": "Kepentingan bersama terletak pada peningkatan kualitas hidup."
   },
   {
    "arab": "لَا يَكْفِي فَتْحُ الْبَابِ لِلْمُشَارَكَةِ دُونَ ضَمَانِ التَّمْثِيلِ.",
    "latin": "Laa yakfii fathul-baabi lil-musyaarakati duuna dhamaanit-tamtsiil.",
    "arti": "Membuka partisipasi saja belum cukup tanpa menjamin keterwakilan."
   },
   {
    "arab": "اِتَّفَقْنَا عَلَى الْمَبْدَإِ وَبَقِيَتْ آلِيَّةُ التَّنْفِيذِ لِلنِّقَاشِ.",
    "latin": "Ittafaqnaa ‘alal-mabda’i wa baqiyat aaliyyatut-tanfiidzi lin-niqaasy.",
    "arti": "Prinsipnya disepakati, mekanisme pelaksanaannya masih dibahas."
   }
  ],
  "questions": [
   [
    "كَيْفَ نَصُوغُ مَصْلَحَةً مُشْتَرَكَةً بَيْنَ السُّكَّانِ وَالتُّجَّارِ؟",
    "Bagaimana merumuskan kepentingan bersama warga dan pedagang?",
    "Kayfa nashuughu mashlahatan musytarakatan baynas-sukkaani wat-tujjaar?"
   ],
   [
    "مَا الضَّمَانَاتُ الَّتِي تَحْمِي الطَّرَفَ الْأَقَلَّ تَمْثِيلًا؟",
    "Jaminan apa yang melindungi pihak yang kurang terwakili?",
    "Madh-dhamaanaatul-latii tahmith-tharafal-aqalla tamtsiilan?"
   ],
   [
    "كَيْفَ تَتَعَامَلُ مَعَ اِعْتِرَاضٍ عَلَى شَرْعِيَّةِ الْحِوَارِ؟",
    "Bagaimana menanggapi keberatan atas legitimasi dialog?",
    "Kayfa tata‘aamalu ma‘a i‘tiraadhin ‘alaa syar‘iyyatil-hiwaar?"
   ],
   [
    "صُغْ بَيَانًا خِتَامِيًّا يُوَضِّحُ الْمُتَّفَقَ عَلَيْهِ وَمَا بَقِيَ مُعَلَّقًا.",
    "Susun pernyataan penutup tentang kesepakatan dan perkara yang masih tertunda.",
    "Shugh bayaanan khitaamiyyan yuwadhdhihul-muttafaqa ‘alayhi wa maa baqiya mu‘allaqan."
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ]
  ],
  "arabPrompt": "كَيْفَ نَصُوغُ مَصْلَحَةً مُشْتَرَكَةً بَيْنَ السُّكَّانِ وَالتُّجَّارِ؟",
  "latinPrompt": "Kayfa nashuughu mashlahatan musytarakatan baynas-sukkaani wat-tujjaar?",
  "idPrompt": "Kamu menjadi moderator forum pembangunan taman kota. Perwakilan warga dan pedagang berbeda kepentingan. Rumuskan titik temu, jamin keterwakilan, dan simpulkan kesepakatan.",
  "model": [
   "تَتَمَثَّلُ الْمَصْلَحَةُ الْمُشْتَرَكَةُ فِي تَحْسِينِ جَوْدَةِ الْحَيَاةِ.",
   "لَا يَكْفِي فَتْحُ الْبَابِ لِلْمُشَارَكَةِ دُونَ ضَمَانِ التَّمْثِيلِ.",
   "اِتَّفَقْنَا عَلَى الْمَبْدَإِ وَبَقِيَتْ آلِيَّةُ التَّنْفِيذِ لِلنِّقَاشِ."
  ],
  "short": "تَوَازُنُ الْمَصَالِحِ",
  "patterns": [
   [
    "تَتَمَثَّلُ الْمَصْلَحَةُ الْمُشْتَرَكَةُ فِي تَحْسِينِ جَوْدَةِ الْحَيَاةِ.",
    "Kepentingan bersama terletak pada peningkatan kualitas hidup."
   ],
   [
    "لَا يَكْفِي فَتْحُ الْبَابِ لِلْمُشَارَكَةِ دُونَ ضَمَانِ التَّمْثِيلِ.",
    "Membuka partisipasi saja belum cukup tanpa menjamin keterwakilan."
   ]
  ],
  "twister": "سَعَى الْوَسِيطُ إِلَى تَسْوِيَةٍ تَسَعُ مُخْتَلَفَ الْمَصَالِحِ"
 },
 {
  "n": 97,
  "title": "Nuansa Bahasa & Pilihan Terjemahan",
  "level": "C1",
  "id": "terjemahan-nuansa",
  "hints": [
   {
    "arab": "تُصْبِحُ الْحَرْفِيَّةُ مُضَلِّلَةً حِينَ تُهْمِلُ السِّيَاقَ.",
    "latin": "Tushbihul-harfiyyatu mudhallilatan hiina tuhmilus-siyaaq.",
    "arti": "Terjemahan harfiah menyesatkan ketika mengabaikan konteks."
   },
   {
    "arab": "أُفَضِّلُ نَقْلَ الْوَظِيفَةِ التَّوَاصُلِيَّةِ لِلْعِبَارَةِ.",
    "latin": "Ufadhdhilu naqlal-wazhiifatit-tawaashuliyyati lil-‘ibaarah.",
    "arti": "Saya memilih mengalihkan fungsi komunikatif ungkapan."
   },
   {
    "arab": "يَحْفَظُ هَذَا الْخِيَارُ الْمَقْصِدَ وَإِنْ فَقَدَ بَعْضَ الْإِيقَاعِ.",
    "latin": "Yahfazhu haadzal-khiyaarul-maqshida wa in faqada ba‘dhal-iiqaa‘.",
    "arti": "Pilihan ini menjaga maksud meskipun kehilangan sebagian irama."
   }
  ],
  "questions": [
   [
    "مَتَى تَكُونُ التَّرْجَمَةُ الْحَرْفِيَّةُ عَائِقًا أَمَامَ الْمَعْنَى؟",
    "Kapan terjemahan harfiah justru menghalangi makna?",
    "Mataa takuunut-tarjamatul-harfiyyatu ‘aa’iqan amaamal-ma‘naa?"
   ],
   [
    "كَيْفَ تَنْقُلُ عِبَارَةً مَجَازِيَّةً إِلَى قَارِئٍ مِنْ ثَقَافَةٍ أُخْرَى؟",
    "Bagaimana menerjemahkan ungkapan kiasan untuk pembaca budaya lain?",
    "Kayfa tanqulu ‘ibaaratan majaaziyyatan ilaa qaari’in min tsaqaafatin ukhraa?"
   ],
   [
    "مَا أَثَرُ الْمَقَامِ فِي اخْتِيَارِ الْأَلْفَاظِ؟",
    "Apa pengaruh konteks situasi pada pemilihan kata?",
    "Maa atsarul-maqaami fikhtiyaaril-alfaazh?"
   ],
   [
    "دَافِعْ عَنْ خِيَارٍ تَرْجَمِيٍّ مَعَ الِاعْتِرَافِ بِمَا يَفْقِدُهُ.",
    "Pertahankan pilihan terjemahan sambil mengakui nuansa yang hilang.",
    "Daafi‘ ‘an khiyaarin tarjamiyyin ma‘al-i‘tiraafi bimaa yafqiduh."
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ]
  ],
  "arabPrompt": "مَتَى تَكُونُ التَّرْجَمَةُ الْحَرْفِيَّةُ عَائِقًا أَمَامَ الْمَعْنَى؟",
  "latinPrompt": "Mataa takuunut-tarjamatul-harfiyyatu ‘aa’iqan amaamal-ma‘naa?",
  "idPrompt": "Tutor adalah editor terjemahan. Bahas perbedaan makna harfiah dan maksud penutur, pilih register, lalu pertahankan pilihan terjemahanmu.",
  "model": [
   "تُصْبِحُ الْحَرْفِيَّةُ مُضَلِّلَةً حِينَ تُهْمِلُ السِّيَاقَ.",
   "أُفَضِّلُ نَقْلَ الْوَظِيفَةِ التَّوَاصُلِيَّةِ لِلْعِبَارَةِ.",
   "يَحْفَظُ هَذَا الْخِيَارُ الْمَقْصِدَ وَإِنْ فَقَدَ بَعْضَ الْإِيقَاعِ."
  ],
  "short": "دِقَّةُ التَّرْجَمَةِ",
  "patterns": [
   [
    "تُصْبِحُ الْحَرْفِيَّةُ مُضَلِّلَةً حِينَ تُهْمِلُ السِّيَاقَ.",
    "Terjemahan harfiah menyesatkan ketika mengabaikan konteks."
   ],
   [
    "أُفَضِّلُ نَقْلَ الْوَظِيفَةِ التَّوَاصُلِيَّةِ لِلْعِبَارَةِ.",
    "Saya memilih mengalihkan fungsi komunikatif ungkapan."
   ]
  ],
  "twister": "يَخْتَارُ الْمُتَرْجِمُ الْعِبَارَةَ الَّتِي تُعَبِّرُ عَنِ الْمَعْنَى"
 },
 {
  "n": 98,
  "title": "Bahasa, Pikiran & Identitas",
  "level": "C1",
  "id": "bahasa-dan-identitas",
  "hints": [
   {
    "arab": "تُؤَثِّرُ اللُّغَةُ فِي الِانْتِبَاهِ دُونَ أَنْ تَحْبِسَ الْفِكْرَ.",
    "latin": "Tu’atstsirul-lughatu fil-intibaahi duuna an tahbisal-fikr.",
    "arti": "Bahasa memengaruhi perhatian tanpa memenjarakan pikiran."
   },
   {
    "arab": "هِيَ أَدَاةٌ وَوِعَاءٌ لِلذَّاكِرَةِ فِي آنٍ وَاحِدٍ.",
    "latin": "Hiya adaatun wa wi‘aa’un lidz-dzaakirati fii aanin waahid.",
    "arti": "Ia alat sekaligus wadah ingatan."
   },
   {
    "arab": "يَنْبَغِي أَنْ يُبْنَى التَّعَدُّدُ لَا أَنْ يُسْتَبْدَلَ لِسَانٌ بِآخَرَ.",
    "latin": "Yanbaghii an yubnat-ta‘addudu laa an yustabdala lisaanun bi’aakhar.",
    "arti": "Yang dibangun kemajemukan, bukan mengganti satu bahasa dengan lain."
   }
  ],
  "questions": [
   [
    "إِلَى أَيِّ مَدًى تُشَكِّلُ اللُّغَةُ طَرِيقَةَ تَفْكِيرِنَا؟",
    "Sejauh mana bahasa membentuk cara berpikir?",
    "Ilaa ayyi madan tusyakkilul-lughatu thariiqata tafkiirinaa?"
   ],
   [
    "كَيْفَ تَرُدُّ عَلَى مَنْ يَعُدُّ اللُّغَةَ مُجَرَّدَ أَدَاةٍ؟",
    "Bagaimana menanggapi yang menganggap bahasa sekadar alat?",
    "Kayfa taruddu ‘alaa man ya‘uddul-lughata mujarrada adaah?"
   ],
   [
    "مَا أَثَرُ ذَلِكَ فِي سِيَاسَاتِ التَّعْلِيمِ؟",
    "Apa dampaknya bagi kebijakan pendidikan?",
    "Maa atsaru dzaalika fii siyaasaatit-ta‘liim?"
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ]
  ],
  "arabPrompt": "إِلَى أَيِّ مَدًى تُشَكِّلُ اللُّغَةُ طَرِيقَةَ تَفْكِيرِنَا؟",
  "latinPrompt": "Ilaa ayyi madan tusyakkilul-lughatu thariiqata tafkiirinaa?",
  "idPrompt": "Kamu menjadi narasumber seminar. Uji klaim bahwa bahasa menentukan cara berpikir.",
  "model": [
   "تُؤَثِّرُ اللُّغَةُ فِي الِانْتِبَاهِ دُونَ أَنْ تَحْبِسَ الْفِكْرَ.",
   "هِيَ أَدَاةٌ وَوِعَاءٌ لِلذَّاكِرَةِ فِي آنٍ وَاحِدٍ.",
   "يَنْبَغِي أَنْ يُبْنَى التَّعَدُّدُ لَا أَنْ يُسْتَبْدَلَ لِسَانٌ بِآخَرَ."
  ],
  "short": "اللُّغَةُ وَالْهُوِيَّةُ",
  "patterns": [
   [
    "تُؤَثِّرُ اللُّغَةُ فِي الِانْتِبَاهِ دُونَ أَنْ تَحْبِسَ الْفِكْرَ.",
    "Bahasa memengaruhi perhatian tanpa memenjarakan pikiran."
   ],
   [
    "هِيَ أَدَاةٌ وَوِعَاءٌ لِلذَّاكِرَةِ فِي آنٍ وَاحِدٍ.",
    "Ia alat sekaligus wadah ingatan."
   ]
  ],
  "twister": "تُشَكِّلُ اللُّغَةُ طَرِيقَةَ تَفْكِيرِنَا وَيُشَكِّلُ التَّفْكِيرُ لُغَتَنَا"
 },
 {
  "n": 99,
  "title": "Menilai Praktik Ekonomi Syariah",
  "level": "C1",
  "id": "ekonomi-syariah",
  "hints": [
   {
    "arab": "تَحَقَّقَ بَعْضُهَا، غَيْرَ أَنَّ الْأَثَرَ الِاجْتِمَاعِيَّ مَا زَالَ مَحْدُودًا.",
    "latin": "Tahaqqaqa ba‘dhuhaa, ghayra annal-atsaral-ijtimaa‘iyya maa zaala mahduudaa.",
    "arti": "Sebagian tercapai, namun dampak sosialnya masih terbatas."
   },
   {
    "arab": "بِالنَّظَرِ فِي تَوْزِيعِ الْمَخَاطِرِ لَا فِي أَسْمَاءِ الْعُقُودِ.",
    "latin": "Binnazhari fii tawzii‘il-makhaathiri laa fii asmaa’il-‘uquud.",
    "arti": "Dengan melihat pembagian risiko, bukan nama akadnya."
   },
   {
    "arab": "تَوْسِيعُ صِيَغِ الْمُشَارَكَةِ مَعَ رَقَابَةٍ مُسْتَقِلَّةٍ.",
    "latin": "Tawsii‘u shiyaghil-musyaarakati ma‘a raqaabatin mustaqillah.",
    "arti": "Memperluas skema bagi hasil dengan pengawasan independen."
   }
  ],
  "questions": [
   [
    "هَلْ تُحَقِّقُ الْمَصَارِفُ الْإِسْلَامِيَّةُ مَقَاصِدَهَا؟",
    "Apakah bank syariah mencapai tujuannya?",
    "Hal tuhaqqiqul-mashaariful-islaamiyyatu maqaashidahaa?"
   ],
   [
    "كَيْفَ نُمَيِّزُ بَيْنَ الِالْتِزَامِ الشَّكْلِيِّ وَالْجَوْهَرِيِّ؟",
    "Bagaimana membedakan kepatuhan formal dan substansial?",
    "Kayfa numayyizu baynal-iltizaamisy-syakliyyi wal-jawhariyy?"
   ],
   [
    "مَا الْإِصْلَاحُ الَّذِي تَرَاهُ مُمْكِنًا؟",
    "Perbaikan apa yang menurutmu mungkin?",
    "Mal-ishlaahul-ladzii taraahu mumkinaa?"
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ]
  ],
  "arabPrompt": "هَلْ تُحَقِّقُ الْمَصَارِفُ الْإِسْلَامِيَّةُ مَقَاصِدَهَا؟",
  "latinPrompt": "Hal tuhaqqiqul-mashaariful-islaamiyyatu maqaashidahaa?",
  "idPrompt": "Panel ekonomi membahas jarak antara prinsip dan praktik. Berikan analisis kritis yang seimbang.",
  "model": [
   "تَحَقَّقَ بَعْضُهَا، غَيْرَ أَنَّ الْأَثَرَ الِاجْتِمَاعِيَّ مَا زَالَ مَحْدُودًا.",
   "بِالنَّظَرِ فِي تَوْزِيعِ الْمَخَاطِرِ لَا فِي أَسْمَاءِ الْعُقُودِ.",
   "تَوْسِيعُ صِيَغِ الْمُشَارَكَةِ مَعَ رَقَابَةٍ مُسْتَقِلَّةٍ."
  ],
  "short": "الِاقْتِصَادُ الْإِسْلَامِيُّ",
  "patterns": [
   [
    "تَحَقَّقَ بَعْضُهَا، غَيْرَ أَنَّ الْأَثَرَ الِاجْتِمَاعِيَّ مَا زَالَ مَحْدُودًا.",
    "Sebagian tercapai, namun dampak sosialnya masih terbatas."
   ],
   [
    "بِالنَّظَرِ فِي تَوْزِيعِ الْمَخَاطِرِ لَا فِي أَسْمَاءِ الْعُقُودِ.",
    "Dengan melihat pembagian risiko, bukan nama akadnya."
   ]
  ],
  "twister": "يَفْحَصُ الْبَاحِثُ صِيَغَ الْعُقُودِ وَشُرُوطَ صِحَّتِهَا"
 },
 {
  "n": 100,
  "title": "Gerakan Penerjemahan & Peradaban",
  "level": "C1",
  "id": "sejarah-penerjemahan",
  "hints": [
   {
    "arab": "اِجْتَمَعَ لَهَا الدَّعْمُ السِّيَاسِيُّ وَالْفُضُولُ الْعِلْمِيُّ.",
    "latin": "Ijtama‘a lahad-da‘mus-siyaasiyyu wal-fudhuulul-‘ilmiyy.",
    "arti": "Ia didukung politik dan rasa ingin tahu ilmiah."
   },
   {
    "arab": "تَجَاوَزَ الْعُلَمَاءُ النَّقْلَ إِلَى النَّقْدِ وَالْإِضَافَةِ.",
    "latin": "Tajaawazal-‘ulamaa’un-naqla ilan-naqdi wal-idhaafah.",
    "arti": "Para ilmuwan melampaui alih bahasa menuju kritik dan tambahan."
   },
   {
    "arab": "نَدْرُسُ شُرُوطَ نَجَاحِهَا بَدَلَ الِاكْتِفَاءِ بِالْفَخْرِ.",
    "latin": "Nadrusu syuruutha najaahihaa badalal-iktifaa’i bil-fakhr.",
    "arti": "Kita pelajari syarat keberhasilannya, bukan sekadar berbangga."
   }
  ],
  "questions": [
   [
    "مَا الَّذِي جَعَلَ حَرَكَةَ التَّرْجَمَةِ فِي الْعَصْرِ الْعَبَّاسِيِّ مُثْمِرَةً؟",
    "Apa yang membuat penerjemahan era Abbasiyah berbuah?",
    "Mal-ladzii ja‘ala harakatat-tarjamati fil-‘ashril-‘abbaasiyyi mutsmirah?"
   ],
   [
    "هَلْ كَانَتْ نَقْلًا فَحَسْبُ أَمْ إِبْدَاعًا أَيْضًا؟",
    "Hanya pemindahan atau juga kreasi?",
    "Hal kaanat naqlan fahasbu am ibdaa‘an aydhaa?"
   ],
   [
    "كَيْفَ نَسْتَفِيدُ مِنْهَا دُونَ تَمْجِيدٍ أَعْمَى لِلْمَاضِي؟",
    "Bagaimana mengambil pelajaran tanpa mengagungkan masa lalu secara buta?",
    "Kayfa nastafiidu minhaa duuna tamjiidin a‘maa lil-maadhii?"
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ]
  ],
  "arabPrompt": "مَا الَّذِي جَعَلَ حَرَكَةَ التَّرْجَمَةِ فِي الْعَصْرِ الْعَبَّاسِيِّ مُثْمِرَةً؟",
  "latinPrompt": "Mal-ladzii ja‘ala harakatat-tarjamati fil-‘ashril-‘abbaasiyyi mutsmirah?",
  "idPrompt": "Kamu berdiskusi dengan sejarawan tentang gerakan penerjemahan era Abbasiyah dan relevansinya kini.",
  "model": [
   "اِجْتَمَعَ لَهَا الدَّعْمُ السِّيَاسِيُّ وَالْفُضُولُ الْعِلْمِيُّ.",
   "تَجَاوَزَ الْعُلَمَاءُ النَّقْلَ إِلَى النَّقْدِ وَالْإِضَافَةِ.",
   "نَدْرُسُ شُرُوطَ نَجَاحِهَا بَدَلَ الِاكْتِفَاءِ بِالْفَخْرِ."
  ],
  "short": "حَرَكَةُ التَّرْجَمَةِ",
  "patterns": [
   [
    "اِجْتَمَعَ لَهَا الدَّعْمُ السِّيَاسِيُّ وَالْفُضُولُ الْعِلْمِيُّ.",
    "Ia didukung politik dan rasa ingin tahu ilmiah."
   ],
   [
    "تَجَاوَزَ الْعُلَمَاءُ النَّقْلَ إِلَى النَّقْدِ وَالْإِضَافَةِ.",
    "Para ilmuwan melampaui alih bahasa menuju kritik dan tambahan."
   ]
  ],
  "twister": "تَرْجَمَ الْمُتَرْجِمُونَ تُرَاثًا عِلْمِيًّا تَنَاقَلَتْهُ الْأَجْيَالُ"
 },
 {
  "n": 101,
  "title": "Kebebasan Pers & Tanggung Jawab",
  "level": "C1",
  "id": "kebebasan-pers",
  "hints": [
   {
    "arab": "حِينَ تَتَّصِلُ الْمَعْلُومَةُ بِالْمَنْصِبِ لَا بِالشَّخْصِ.",
    "latin": "Hiina tattashilul-ma‘luumatu bil-manshibi laa bisy-syakhsh.",
    "arti": "Ketika info itu terkait jabatan, bukan pribadi."
   },
   {
    "arab": "بِمَعَايِيرَ مُعْلَنَةٍ وَقَضَاءٍ مُسْتَقِلٍّ.",
    "latin": "Bima‘aayiira mu‘lanatin wa qadhaa’in mustaqill.",
    "arti": "Dengan kriteria terbuka dan peradilan independen."
   },
   {
    "arab": "بِتَصْحِيحٍ ظَاهِرٍ يُوَازِي الْخَطَأَ فِي الِانْتِشَارِ.",
    "latin": "Bitashhiihin zhaahirin yuwaazil-khatha’a fil-intisyaar.",
    "arti": "Dengan ralat yang tampak setara jangkauannya."
   }
  ],
  "questions": [
   [
    "مَتَى يُسَوِّغُ الصَّالِحُ الْعَامُّ نَشْرَ مَعْلُومَةٍ خَاصَّةٍ؟",
    "Kapan kepentingan umum membenarkan penerbitan info pribadi?",
    "Mataa yusawwighush-shaalihul-‘aammu nasyra ma‘luumatin khaashshah?"
   ],
   [
    "مَنْ يُحَدِّدُ هَذَا الصَّالِحَ، وَكَيْفَ نَمْنَعُ التَّعَسُّفَ؟",
    "Siapa yang menentukannya, dan bagaimana mencegah penyalahgunaan?",
    "Man yuhaddidu haadzash-shaalih, wa kayfa namna‘ut-ta‘assuf?"
   ],
   [
    "كَيْفَ يَتَحَمَّلُ الْإِعْلَامُ مَسْؤُولِيَّةَ خَطَئِهِ؟",
    "Bagaimana media bertanggung jawab atas kesalahannya?",
    "Kayfa yatahammalul-i‘laamu mas’uuliyyata khatha’ih?"
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ]
  ],
  "arabPrompt": "مَتَى يُسَوِّغُ الصَّالِحُ الْعَامُّ نَشْرَ مَعْلُومَةٍ خَاصَّةٍ؟",
  "latinPrompt": "Mataa yusawwighush-shaalihul-‘aammu nasyra ma‘luumatin khaashshah?",
  "idPrompt": "Dalam debat ilmiah, rumuskan batas antara hak publik untuk tahu dan perlindungan privasi.",
  "model": [
   "حِينَ تَتَّصِلُ الْمَعْلُومَةُ بِالْمَنْصِبِ لَا بِالشَّخْصِ.",
   "بِمَعَايِيرَ مُعْلَنَةٍ وَقَضَاءٍ مُسْتَقِلٍّ.",
   "بِتَصْحِيحٍ ظَاهِرٍ يُوَازِي الْخَطَأَ فِي الِانْتِشَارِ."
  ],
  "short": "حُرِّيَّةُ الصَّحَافَةِ",
  "patterns": [
   [
    "حِينَ تَتَّصِلُ الْمَعْلُومَةُ بِالْمَنْصِبِ لَا بِالشَّخْصِ.",
    "Ketika info itu terkait jabatan, bukan pribadi."
   ],
   [
    "بِمَعَايِيرَ مُعْلَنَةٍ وَقَضَاءٍ مُسْتَقِلٍّ.",
    "Dengan kriteria terbuka dan peradilan independen."
   ]
  ],
  "twister": "حُرِّيَّةُ الصَّحَافَةِ مَسْؤُولِيَّةٌ تَحْمِي حَقَّ الْقَارِئِ فِي الْحَقِيقَةِ"
 },
 {
  "n": 102,
  "title": "Keadilan dalam Krisis Iklim",
  "level": "C1",
  "id": "perubahan-iklim",
  "hints": [
   {
    "arab": "الْمَسْؤُولِيَّةُ مُشْتَرَكَةٌ لَكِنَّهَا مُتَفَاوِتَةٌ.",
    "latin": "Al-mas’uuliyyatu musytarakatun laakinnahaa mutafaawitah.",
    "arti": "Tanggung jawabnya bersama namun berbeda bobot."
   },
   {
    "arab": "التَّفَاوُتُ لَا يُعْفِي أَحَدًا مِنَ الْبَدْءِ الْآنَ.",
    "latin": "At-tafaawutu laa yu‘fii ahadan minal-bad’il-aan.",
    "arti": "Perbedaan itu tidak membebaskan siapa pun dari memulai sekarang."
   },
   {
    "arab": "تَقَارِيرُ قَابِلَةٌ لِلتَّحَقُّقِ وَتَمْوِيلٌ مَشْرُوطٌ.",
    "latin": "Taqaariiru qaabilatun lit-tahaqquqi wa tamwiilun masyruuth.",
    "arti": "Laporan yang dapat diverifikasi dan pendanaan bersyarat."
   }
  ],
  "questions": [
   [
    "هَلْ تَتَحَمَّلُ الدُّوَلُ النَّامِيَةُ الْمَسْؤُولِيَّةَ نَفْسَهَا؟",
    "Apakah negara berkembang menanggung tanggung jawab sama?",
    "Hal tatahammalud-duwalun-naamiyatul-mas’uuliyyata nafsahaa?"
   ],
   [
    "قَدْ يُقَالُ إِنَّ ذَلِكَ ذَرِيعَةٌ لِلتَّأْجِيلِ. مَا جَوَابُكَ؟",
    "Mungkin disebut dalih menunda. Apa jawabmu?",
    "Qad yuqaalu inna dzaalika dzarii‘atun lit-ta’jiil. Maa jawaabuk?"
   ],
   [
    "مَا الْآلِيَّةُ الَّتِي تَجْعَلُ التَّعَهُّدَاتِ مُلْزِمَةً؟",
    "Mekanisme apa agar janji jadi mengikat?",
    "Mal-aaliyyatul-latii taj‘alut-ta‘ahhudaati mulzimah?"
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ]
  ],
  "arabPrompt": "هَلْ تَتَحَمَّلُ الدُّوَلُ النَّامِيَةُ الْمَسْؤُولِيَّةَ نَفْسَهَا؟",
  "latinPrompt": "Hal tatahammalud-duwalun-naamiyatul-mas’uuliyyata nafsahaa?",
  "idPrompt": "Kamu delegasi konferensi iklim. Bela pembagian tanggung jawab yang adil dan jawab keberatan.",
  "model": [
   "الْمَسْؤُولِيَّةُ مُشْتَرَكَةٌ لَكِنَّهَا مُتَفَاوِتَةٌ.",
   "التَّفَاوُتُ لَا يُعْفِي أَحَدًا مِنَ الْبَدْءِ الْآنَ.",
   "تَقَارِيرُ قَابِلَةٌ لِلتَّحَقُّقِ وَتَمْوِيلٌ مَشْرُوطٌ."
  ],
  "short": "الْعَدَالَةُ الْمُنَاخِيَّةُ",
  "patterns": [
   [
    "الْمَسْؤُولِيَّةُ مُشْتَرَكَةٌ لَكِنَّهَا مُتَفَاوِتَةٌ.",
    "Tanggung jawabnya bersama namun berbeda bobot."
   ],
   [
    "التَّفَاوُتُ لَا يُعْفِي أَحَدًا مِنَ الْبَدْءِ الْآنَ.",
    "Perbedaan itu tidak membebaskan siapa pun dari memulai sekarang."
   ]
  ],
  "twister": "تَتَفَاوَتُ آثَارُ التَّغَيُّرِ الْمُنَاخِيِّ بِتَفَاوُتِ قُدْرَةِ الْمُجْتَمَعَاتِ"
 },
 {
  "n": 103,
  "title": "Membaca Puisi Arab secara Kritis",
  "level": "C1",
  "id": "sastra-arab",
  "hints": [
   {
    "arab": "يَفْتَتِحُ الْقَصِيدَةَ بِسُؤَالِ الزَّمَنِ وَالْفَقْدِ.",
    "latin": "Yaftatihul-qashiidata bisu’aaliz-zamani wal-faqd.",
    "arti": "Ia membuka kasidah dengan pertanyaan waktu dan kehilangan."
   },
   {
    "arab": "نَعَمْ، بِشَرْطِ أَلَّا نَفْرِضَ عَلَى النَّصِّ مَا لَيْسَ فِيهِ.",
    "latin": "Na‘am, bisyarthi allaa nafridha ‘alan-nashshi maa laysa fiih.",
    "arti": "Ya, asal tidak memaksakan yang tak ada dalam teks."
   },
   {
    "arab": "يَضِيعُ الْوَزْنُ وَكَثِيرٌ مِنْ ظِلَالِ الْأَلْفَاظِ.",
    "latin": "Yadhii‘ul-waznu wa katsiirun min zhilaalil-alfaazh.",
    "arti": "Irama dan banyak nuansa kata yang hilang."
   }
  ],
  "questions": [
   [
    "مَا وَظِيفَةُ الْوُقُوفِ عَلَى الْأَطْلَالِ فِي الْقَصِيدَةِ الْجَاهِلِيَّةِ؟",
    "Apa fungsi meratapi puing dalam kasidah Jahiliyah?",
    "Maa wazhiifatul-wuquufi ‘alal-athlaali fil-qashiidatil-jaahiliyyah?"
   ],
   [
    "هَلْ يَجُوزُ أَنْ نَقْرَأَهَا بِأَدَوَاتٍ نَقْدِيَّةٍ حَدِيثَةٍ؟",
    "Bolehkah membacanya dengan perangkat kritik modern?",
    "Hal yajuuzu an naqra’ahaa bi’adawaatin naqdiyyatin hadiitsah?"
   ],
   [
    "مَا الَّذِي يَضِيعُ عِنْدَ تَرْجَمَةِ الشِّعْرِ؟",
    "Apa yang hilang saat puisi diterjemahkan?",
    "Mal-ladzii yadhii‘u ‘inda tarjamatisy-syi‘r?"
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ]
  ],
  "arabPrompt": "مَا وَظِيفَةُ الْوُقُوفِ عَلَى الْأَطْلَالِ فِي الْقَصِيدَةِ الْجَاهِلِيَّةِ؟",
  "latinPrompt": "Maa wazhiifatul-wuquufi ‘alal-athlaali fil-qashiidatil-jaahiliyyah?",
  "idPrompt": "Kamu berada di halaqah sastra. Tafsirkan citraan puisi dan pertahankan pembacaanmu.",
  "model": [
   "يَفْتَتِحُ الْقَصِيدَةَ بِسُؤَالِ الزَّمَنِ وَالْفَقْدِ.",
   "نَعَمْ، بِشَرْطِ أَلَّا نَفْرِضَ عَلَى النَّصِّ مَا لَيْسَ فِيهِ.",
   "يَضِيعُ الْوَزْنُ وَكَثِيرٌ مِنْ ظِلَالِ الْأَلْفَاظِ."
  ],
  "short": "قِرَاءَةٌ نَقْدِيَّةٌ",
  "patterns": [
   [
    "يَفْتَتِحُ الْقَصِيدَةَ بِسُؤَالِ الزَّمَنِ وَالْفَقْدِ.",
    "Ia membuka kasidah dengan pertanyaan waktu dan kehilangan."
   ],
   [
    "نَعَمْ، بِشَرْطِ أَلَّا نَفْرِضَ عَلَى النَّصِّ مَا لَيْسَ فِيهِ.",
    "Ya, asal tidak memaksakan yang tak ada dalam teks."
   ]
  ],
  "twister": "حَلَّلَ حَازِمٌ حُرُوفَ الْقَصِيدَةِ وَإِيقَاعَ قَوَافِيهَا"
 },
 {
  "n": 104,
  "title": "Menguji Kebijakan Ujian Nasional",
  "level": "C1",
  "id": "kebijakan-pendidikan",
  "hints": [
   {
    "arab": "يَقِيسُ جَانِبًا مِنْهَا وَيُغْفِلُ جَوَانِبَ أُخْرَى.",
    "latin": "Yaqiisu jaaniban minhaa wa yughfilu jawaaniba ukhraa.",
    "arti": "Ia mengukur satu sisi dan mengabaikan sisi lain."
   },
   {
    "arab": "أَنْ يَنْحَصِرَ التَّدْرِيسُ فِيمَا يُخْتَبَرُ فَقَطْ.",
    "latin": "An yanhashirat-tadriisu fiimaa yukhtabaru faqath.",
    "arti": "Pengajaran menyempit hanya pada yang diujikan."
   },
   {
    "arab": "أُوصِي بِتَجْرِبَةٍ مَحْدُودَةٍ تُقَيَّمُ قَبْلَ التَّعْمِيمِ.",
    "latin": "Uushii bitajribatin mahduudatin tuqayyamu qablat-ta‘miim.",
    "arti": "Aku merekomendasikan uji coba terbatas sebelum diperluas."
   }
  ],
  "questions": [
   [
    "هَلْ يَقِيسُ الِاخْتِبَارُ الْمُوَحَّدُ جَوْدَةَ التَّعْلِيمِ حَقًّا؟",
    "Apakah ujian standar benar mengukur mutu pendidikan?",
    "Hal yaqiisul-ikhtibaarul-muwahhadu jawdatat-ta‘liimi haqqaa?"
   ],
   [
    "مَا الْآثَارُ غَيْرُ الْمَقْصُودَةِ الَّتِي تَخْشَاهَا؟",
    "Dampak tak disengaja apa yang kamu khawatirkan?",
    "Mal-aatsaaru ghayrul-maqshuudatil-latii takhsyaahaa?"
   ],
   [
    "كَيْفَ تَعْرِضُ تَوْصِيَتَكَ عَلَى صَانِعِ الْقَرَارِ؟",
    "Bagaimana kamu menyampaikan rekomendasi pada pengambil keputusan?",
    "Kayfa ta‘ridhu tawshiyataka ‘alaa shaani‘il-qaraar?"
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ]
  ],
  "arabPrompt": "هَلْ يَقِيسُ الِاخْتِبَارُ الْمُوَحَّدُ جَوْدَةَ التَّعْلِيمِ حَقًّا؟",
  "latinPrompt": "Hal yaqiisul-ikhtibaarul-muwahhadu jawdatat-ta‘liimi haqqaa?",
  "idPrompt": "Kamu penasihat kementerian. Evaluasi ujian standar beserta bukti yang dibutuhkan sebelum memutuskan.",
  "model": [
   "يَقِيسُ جَانِبًا مِنْهَا وَيُغْفِلُ جَوَانِبَ أُخْرَى.",
   "أَنْ يَنْحَصِرَ التَّدْرِيسُ فِيمَا يُخْتَبَرُ فَقَطْ.",
   "أُوصِي بِتَجْرِبَةٍ مَحْدُودَةٍ تُقَيَّمُ قَبْلَ التَّعْمِيمِ."
  ],
  "short": "الِامْتِحَانُ الْوَطَنِيُّ",
  "patterns": [
   [
    "يَقِيسُ جَانِبًا مِنْهَا وَيُغْفِلُ جَوَانِبَ أُخْرَى.",
    "Ia mengukur satu sisi dan mengabaikan sisi lain."
   ],
   [
    "أَنْ يَنْحَصِرَ التَّدْرِيسُ فِيمَا يُخْتَبَرُ فَقَطْ.",
    "Pengajaran menyempit hanya pada yang diujikan."
   ]
  ],
  "twister": "يَخْتَبِرُ الْخُبَرَاءُ صَلَاحِيَّةَ الِاخْتِبَارِ قَبْلَ اعْتِمَادِهِ"
 },
 {
  "n": 105,
  "title": "Merundingkan Kemitraan Lintas Negara",
  "level": "C1",
  "id": "negosiasi-kemitraan",
  "hints": [
   {
    "arab": "تَتَمَثَّلُ أَوْلَوِيَّتُنَا فِي تَبَادُلِ الْخِبْرَاتِ لَا فِي الِاسْمِ.",
    "latin": "Tatamatstsalu awlawiyyatunaa fii tabaadulil-khibraati laa fil-ism.",
    "arti": "Prioritas kami pertukaran keahlian, bukan sekadar nama."
   },
   {
    "arab": "نَقْتَرِحُ لَجْنَةً مُشْتَرَكَةً بَدَلًا مِنَ الْإِشْرَافِ الْمُنْفَرِدِ.",
    "latin": "Naqtarihu lajnatan musytarakatan badalan minal-isyraafil-munfarid.",
    "arti": "Kami usulkan komite bersama, bukan kendali sepihak."
   },
   {
    "arab": "يُمْنَحُ مُهْلَةً لِلتَّصْحِيحِ قَبْلَ فَسْخِ الْعَقْدِ.",
    "latin": "Yumnahu muhlatan lit-tashhiihi qabla faskhil-‘aqd.",
    "arti": "Diberi tenggang memperbaiki sebelum kontrak diputus."
   }
  ],
  "questions": [
   [
    "نَرْغَبُ فِي الشَّرَاكَةِ. مَا أَوْلَوِيَّاتُكُمْ؟",
    "Kami ingin bermitra. Apa prioritas Anda?",
    "Narghabu fisy-syaraakah. Maa awlawiyyaatukum?"
   ],
   [
    "نَشْتَرِطُ الْإِشْرَافَ الْكَامِلَ عَلَى الْمَنَاهِجِ. هَلْ تَقْبَلُونَ؟",
    "Kami mensyaratkan kendali penuh kurikulum. Anda terima?",
    "Nasytarithul-isyraafal-kaamila ‘alal-manaahij. Hal taqbaluun?"
   ],
   [
    "مَاذَا يَحْدُثُ لَوْ أَخَلَّ أَحَدُ الطَّرَفَيْنِ بِالْتِزَامِهِ؟",
    "Bagaimana jika salah satu pihak melanggar komitmen?",
    "Maadzaa yahdutsu law akhalla ahaduth-tharafayni biltizaamih?"
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ]
  ],
  "arabPrompt": "نَرْغَبُ فِي الشَّرَاكَةِ. مَا أَوْلَوِيَّاتُكُمْ؟",
  "latinPrompt": "Narghabu fisy-syaraakah. Maa awlawiyyaatukum?",
  "idPrompt": "Kamu memimpin delegasi lembaga pendidikan. Rundingkan hak, kewajiban, dan klausul keluar.",
  "model": [
   "تَتَمَثَّلُ أَوْلَوِيَّتُنَا فِي تَبَادُلِ الْخِبْرَاتِ لَا فِي الِاسْمِ.",
   "نَقْتَرِحُ لَجْنَةً مُشْتَرَكَةً بَدَلًا مِنَ الْإِشْرَافِ الْمُنْفَرِدِ.",
   "يُمْنَحُ مُهْلَةً لِلتَّصْحِيحِ قَبْلَ فَسْخِ الْعَقْدِ."
  ],
  "short": "شَرَاكَةٌ دَوْلِيَّةٌ",
  "patterns": [
   [
    "تَتَمَثَّلُ أَوْلَوِيَّتُنَا فِي تَبَادُلِ الْخِبْرَاتِ لَا فِي الِاسْمِ.",
    "Prioritas kami pertukaran keahlian, bukan sekadar nama."
   ],
   [
    "نَقْتَرِحُ لَجْنَةً مُشْتَرَكَةً بَدَلًا مِنَ الْإِشْرَافِ الْمُنْفَرِدِ.",
    "Kami usulkan komite bersama, bukan kendali sepihak."
   ]
  ],
  "twister": "فَاوَضَ الْوَفْدُ وَفْدًا آخَرَ عَلَى تَفَاصِيلِ الِاتِّفَاقِ"
 },
 {
  "n": 106,
  "title": "Dialog Ilmu Pengetahuan & Iman",
  "level": "C1",
  "id": "sains-dan-agama",
  "hints": [
   {
    "arab": "لَيْسَ بِالضَّرُورَةِ؛ فَلِكُلٍّ سُؤَالُهُ وَمَنْهَجُهُ.",
    "latin": "Laysa bidh-dharuurah; falikullin su’aaluhu wa manhajuh.",
    "arti": "Tidak harus; masing-masing punya pertanyaan dan metode."
   },
   {
    "arab": "يَبْحَثُ الْعِلْمُ فِي الْكَيْفِيَّةِ، وَيُعْنَى الْإِيمَانُ بِالْغَايَةِ.",
    "latin": "Yabhatsul-‘ilmu fil-kayfiyyah, wa yu‘nal-iimaanu bil-ghaayah.",
    "arti": "Sains meneliti bagaimana, iman memperhatikan tujuan."
   },
   {
    "arab": "قَدْ يَبْدُو النَّصُّ خَاطِئًا إِذَا سَقَطَتِ النَّظَرِيَّةُ.",
    "latin": "Qad yabdun-nashshu khaathi’an idzaa saqathatin-nazhariyyah.",
    "arti": "Teks bisa tampak keliru bila teorinya gugur."
   }
  ],
  "questions": [
   [
    "هَلِ الْعَلَاقَةُ بَيْنَ الْعِلْمِ وَالْإِيمَانِ صِرَاعٌ بِالضَّرُورَةِ؟",
    "Apakah sains dan iman pasti berkonflik?",
    "Halil-‘alaaqatu baynal-‘ilmi wal-iimaani shiraa‘un bidh-dharuurah?"
   ],
   [
    "كَيْفَ تُمَيِّزُ بَيْنَ حُدُودِ كُلٍّ مِنْهُمَا؟",
    "Bagaimana membedakan batas masing-masing?",
    "Kayfa tumayyizu bayna huduudi kullin minhumaa?"
   ],
   [
    "مَا خَطَرُ تَحْمِيلِ النُّصُوصِ نَظَرِيَّاتٍ مُتَغَيِّرَةً؟",
    "Apa bahaya membebankan teori yang berubah pada teks suci?",
    "Maa khatharu tahmiilin-nushuushi nazhariyyaatin mutaghayyirah?"
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ]
  ],
  "arabPrompt": "هَلِ الْعَلَاقَةُ بَيْنَ الْعِلْمِ وَالْإِيمَانِ صِرَاعٌ بِالضَّرُورَةِ؟",
  "latinPrompt": "Halil-‘alaaqatu baynal-‘ilmi wal-iimaani shiraa‘un bidh-dharuurah?",
  "idPrompt": "Moderator memintamu menjelaskan hubungan sains dan iman dengan membedakan ranah dan metodenya.",
  "model": [
   "لَيْسَ بِالضَّرُورَةِ؛ فَلِكُلٍّ سُؤَالُهُ وَمَنْهَجُهُ.",
   "يَبْحَثُ الْعِلْمُ فِي الْكَيْفِيَّةِ، وَيُعْنَى الْإِيمَانُ بِالْغَايَةِ.",
   "قَدْ يَبْدُو النَّصُّ خَاطِئًا إِذَا سَقَطَتِ النَّظَرِيَّةُ."
  ],
  "short": "الْعِلْمُ وَالْإِيمَانُ",
  "patterns": [
   [
    "لَيْسَ بِالضَّرُورَةِ؛ فَلِكُلٍّ سُؤَالُهُ وَمَنْهَجُهُ.",
    "Tidak harus; masing-masing punya pertanyaan dan metode."
   ],
   [
    "يَبْحَثُ الْعِلْمُ فِي الْكَيْفِيَّةِ، وَيُعْنَى الْإِيمَانُ بِالْغَايَةِ.",
    "Sains meneliti bagaimana, iman memperhatikan tujuan."
   ]
  ],
  "twister": "يَتَحَاوَرُ عَالِمَانِ حَوْلَ حُدُودِ الْعِلْمِ وَمَعْنَى الْإِيمَانِ"
 },
 {
  "n": 107,
  "title": "Konferensi Pers saat Krisis",
  "level": "C1",
  "id": "krisis-komunikasi",
  "hints": [
   {
    "arab": "نَعَمْ، رَصَدْنَا اخْتِرَاقًا وَمَا زَالَ التَّحْقِيقُ جَارِيًا.",
    "latin": "Na‘am, rashadnakhtiraaqan wa maa zaalat-tahqiiqu jaariyaa.",
    "arti": "Ya, kami mendeteksi peretasan dan penyelidikan berjalan."
   },
   {
    "arab": "أَرَدْنَا التَّثَبُّتَ، وَكَانَ عَلَيْنَا أَنْ نُبَلِّغَ أَسْرَعَ.",
    "latin": "Aradnat-tatsabbut, wa kaana ‘alaynaa an nuballigha asra‘.",
    "arti": "Kami ingin memastikan dulu, dan seharusnya lebih cepat memberi tahu."
   },
   {
    "arab": "سَنُخْطِرُ كُلَّ مُتَضَرِّرٍ وَنُقَدِّمُ لَهُ الْمُسَاعَدَةَ.",
    "latin": "Sanukhthiru kulla mutadharririn wa nuqaddimu lahul-musaa‘adah.",
    "arti": "Kami akan memberi tahu dan membantu setiap yang terdampak."
   }
  ],
  "questions": [
   [
    "هَلْ تَعْتَرِفُونَ بِتَسَرُّبِ بَيَانَاتِ الطُّلَّابِ؟",
    "Apakah Anda mengakui kebocoran data siswa?",
    "Hal ta‘tarifuuna bitasarrubi bayaanaatith-thullaab?"
   ],
   [
    "لِمَاذَا تَأَخَّرْتُمْ فِي الْإِعْلَانِ؟",
    "Mengapa terlambat mengumumkannya?",
    "Limaadzaa ta’akhkhartum fil-i‘laan?"
   ],
   [
    "مَا الَّذِي تَضْمَنُونَهُ لِلْمُتَضَرِّرِينَ؟",
    "Apa jaminan Anda bagi yang terdampak?",
    "Mal-ladzii tadhmanuunahu lil-mutadharririin?"
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ]
  ],
  "arabPrompt": "هَلْ تَعْتَرِفُونَ بِتَسَرُّبِ بَيَانَاتِ الطُّلَّابِ؟",
  "latinPrompt": "Hal ta‘tarifuuna bitasarrubi bayaanaatith-thullaab?",
  "idPrompt": "Kamu juru bicara lembaga setelah kebocoran data hipotetis. Jawab wartawan secara jujur dan terukur.",
  "model": [
   "نَعَمْ، رَصَدْنَا اخْتِرَاقًا وَمَا زَالَ التَّحْقِيقُ جَارِيًا.",
   "أَرَدْنَا التَّثَبُّتَ، وَكَانَ عَلَيْنَا أَنْ نُبَلِّغَ أَسْرَعَ.",
   "سَنُخْطِرُ كُلَّ مُتَضَرِّرٍ وَنُقَدِّمُ لَهُ الْمُسَاعَدَةَ."
  ],
  "short": "مُؤْتَمَرٌ صَحَفِيٌّ",
  "patterns": [
   [
    "نَعَمْ، رَصَدْنَا اخْتِرَاقًا وَمَا زَالَ التَّحْقِيقُ جَارِيًا.",
    "Ya, kami mendeteksi peretasan dan penyelidikan berjalan."
   ],
   [
    "أَرَدْنَا التَّثَبُّتَ، وَكَانَ عَلَيْنَا أَنْ نُبَلِّغَ أَسْرَعَ.",
    "Kami ingin memastikan dulu, dan seharusnya lebih cepat memberi tahu."
   ]
  ],
  "twister": "صَرَّحَ الْمُتَحَدِّثُ بِتَصْرِيحٍ صَرِيحٍ يُصَحِّحُ الشَّائِعَةَ"
 },
 {
  "n": 108,
  "title": "Merancang Kota yang Manusiawi",
  "level": "C1",
  "id": "kota-masa-depan",
  "hints": [
   {
    "arab": "قُدْرَتُهَا عَلَى خِدْمَةِ الْإِنْسَانِ لَا كَثْرَةُ أَجْهِزَتِهَا.",
    "latin": "Qudratuhaa ‘alaa khidmatil-insaani laa katsratu ajhizatihaa.",
    "arti": "Kemampuannya melayani manusia, bukan banyaknya alat."
   },
   {
    "arab": "بَلَى، مَا لَمْ تُقَيَّدْ أَغْرَاضُ الْجَمْعِ وَمُدَّةُ الْحِفْظِ.",
    "latin": "Balaa, maa lam tuqayyad aghraadhul-jam‘i wa muddatul-hifzh.",
    "arti": "Ya, kecuali tujuan pengumpulan dan masa simpan dibatasi."
   },
   {
    "arab": "بِإِبْقَاءِ خِدْمَاتٍ غَيْرِ رَقْمِيَّةٍ وَإِسْكَانٍ مَيْسُورٍ.",
    "latin": "Bi’ibqaa’i khidmaatin ghayri raqmiyyatin wa iskaanin maysuur.",
    "arti": "Dengan mempertahankan layanan nondigital dan hunian terjangkau."
   }
  ],
  "questions": [
   [
    "مَا الَّذِي يَجْعَلُ الْمَدِينَةَ ذَكِيَّةً حَقًّا؟",
    "Apa yang membuat kota sungguh cerdas?",
    "Mal-ladzii yaj‘alul-madiinata dzakiyyatan haqqaa?"
   ],
   [
    "أَلَا تُهَدِّدُ كَثْرَةُ الْمُسْتَشْعِرَاتِ خُصُوصِيَّةَ النَّاسِ؟",
    "Bukankah banyak sensor mengancam privasi?",
    "Alaa tuhaddidu katsratul-mustasy‘iraati khushuushiyyatan-naas?"
   ],
   [
    "كَيْفَ لَا يُقْصَى الْفُقَرَاءُ مِنْ هَذَا التَّحَوُّلِ؟",
    "Bagaimana agar warga miskin tidak tersingkir?",
    "Kayfa laa yuqshal-fuqaraa’u min haadzat-tahawwul?"
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ]
  ],
  "arabPrompt": "مَا الَّذِي يَجْعَلُ الْمَدِينَةَ ذَكِيَّةً حَقًّا؟",
  "latinPrompt": "Mal-ladzii yaj‘alul-madiinata dzakiyyatan haqqaa?",
  "idPrompt": "Forum perencana kota menguji konsep kota pintar. Timbang efisiensi, privasi, dan keterjangkauan.",
  "model": [
   "قُدْرَتُهَا عَلَى خِدْمَةِ الْإِنْسَانِ لَا كَثْرَةُ أَجْهِزَتِهَا.",
   "بَلَى، مَا لَمْ تُقَيَّدْ أَغْرَاضُ الْجَمْعِ وَمُدَّةُ الْحِفْظِ.",
   "بِإِبْقَاءِ خِدْمَاتٍ غَيْرِ رَقْمِيَّةٍ وَإِسْكَانٍ مَيْسُورٍ."
  ],
  "short": "مَدِينَةٌ لِلْجَمِيعِ",
  "patterns": [
   [
    "قُدْرَتُهَا عَلَى خِدْمَةِ الْإِنْسَانِ لَا كَثْرَةُ أَجْهِزَتِهَا.",
    "Kemampuannya melayani manusia, bukan banyaknya alat."
   ],
   [
    "بَلَى، مَا لَمْ تُقَيَّدْ أَغْرَاضُ الْجَمْعِ وَمُدَّةُ الْحِفْظِ.",
    "Ya, kecuali tujuan pengumpulan dan masa simpan dibatasi."
   ]
  ],
  "twister": "تَحْتَاجُ الْمَدِينَةُ إِلَى مَسَاحَاتٍ فَسِيحَةٍ تَسَعُ الْجَمِيعَ"
 },
 {
  "n": 109,
  "title": "Adab Menyikapi Perbedaan Ijtihad",
  "level": "C1",
  "id": "ikhtilaf-fikih",
  "hints": [
   {
    "arab": "لِتَفَاوُتِ الْأَفْهَامِ وَثُبُوتِ الْأَدِلَّةِ وَدَلَالَتِهَا.",
    "latin": "Litafaawutil-afhaami wa tsubuutil-adillati wa dalaalatihaa.",
    "arti": "Karena beda pemahaman, kesahihan, dan petunjuk dalil."
   },
   {
    "arab": "لَا؛ يُعْتَبَرُ مَا قَامَ عَلَى أُصُولٍ مُعْتَمَدَةٍ.",
    "latin": "Laa; yu‘tabaru maa qaama ‘alaa ushuulin mu‘tamadah.",
    "arti": "Tidak; yang diakui ialah yang berdiri di atas kaidah yang sah."
   },
   {
    "arab": "بِإِحْسَانِ الظَّنِّ وَمُنَاقَشَةِ الدَّلِيلِ لَا الْأَشْخَاصِ.",
    "latin": "Bi’ihsaaniz-zhanni wa munaaqasyatid-daliili laal-asykhaash.",
    "arti": "Dengan berbaik sangka dan membahas dalil, bukan orangnya."
   }
  ],
  "questions": [
   [
    "لِمَاذَا يَخْتَلِفُ الْعُلَمَاءُ مَعَ أَنَّ الْمَصْدَرَ وَاحِدٌ؟",
    "Mengapa ulama berbeda padahal sumbernya satu?",
    "Limaadzaa yakhtaliful-‘ulamaa’u ma‘a annal-mashdara waahid?"
   ],
   [
    "هَلْ كُلُّ خِلَافٍ مُعْتَبَرٌ؟",
    "Apakah semua perbedaan bisa diterima?",
    "Hal kullu khilaafin mu‘tabar?"
   ],
   [
    "كَيْفَ نَمْنَعُ الْخِلَافَ مِنْ أَنْ يَصِيرَ خُصُومَةً؟",
    "Bagaimana mencegah perbedaan menjadi permusuhan?",
    "Kayfa namna‘ul-khilaafa min an yashiira khushuumah?"
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ]
  ],
  "arabPrompt": "لِمَاذَا يَخْتَلِفُ الْعُلَمَاءُ مَعَ أَنَّ الْمَصْدَرَ وَاحِدٌ؟",
  "latinPrompt": "Limaadzaa yakhtaliful-‘ulamaa’u ma‘a annal-mashdara waahid?",
  "idPrompt": "Di majelis diskusi, jelaskan cara menyikapi perbedaan pendapat ulama tanpa meremehkan dalil.",
  "model": [
   "لِتَفَاوُتِ الْأَفْهَامِ وَثُبُوتِ الْأَدِلَّةِ وَدَلَالَتِهَا.",
   "لَا؛ يُعْتَبَرُ مَا قَامَ عَلَى أُصُولٍ مُعْتَمَدَةٍ.",
   "بِإِحْسَانِ الظَّنِّ وَمُنَاقَشَةِ الدَّلِيلِ لَا الْأَشْخَاصِ."
  ],
  "short": "أَدَبُ الِاخْتِلَافِ",
  "patterns": [
   [
    "لِتَفَاوُتِ الْأَفْهَامِ وَثُبُوتِ الْأَدِلَّةِ وَدَلَالَتِهَا.",
    "Karena beda pemahaman, kesahihan, dan petunjuk dalil."
   ],
   [
    "لَا؛ يُعْتَبَرُ مَا قَامَ عَلَى أُصُولٍ مُعْتَمَدَةٍ.",
    "Tidak; yang diakui ialah yang berdiri di atas kaidah yang sah."
   ]
  ],
  "twister": "يَحْتَرِمُ الْمُجْتَهِدُ اجْتِهَادَ غَيْرِهِ وَإِنِ اخْتَلَفَ مَعَهُ"
 },
 {
  "n": 110,
  "title": "Wawancara Beasiswa Doktoral",
  "level": "C1",
  "id": "wawancara-beasiswa",
  "hints": [
   {
    "arab": "لَا أَدَّعِي التَّفَرُّدَ، لَكِنَّ خِبْرَتِي تَتَّصِلُ بِالْمَشْرُوعِ مُبَاشَرَةً.",
    "latin": "Laa adda‘it-tafarrud, laakinna khibratii tattashilu bil-masyruu‘i mubaasyarah.",
    "arti": "Aku tak mengaku satu-satunya, tetapi pengalamanku terkait langsung dengan proyek."
   },
   {
    "arab": "وَضَعْتُ خُطَّةً بَدِيلَةً وَمَرَاحِلَ لِلْمُرَاجَعَةِ.",
    "latin": "Wadha‘tu khuththatan badiilatan wa maraahila lil-muraaja‘ah.",
    "arti": "Aku menyiapkan rencana cadangan dan tahap peninjauan."
   },
   {
    "arab": "سَأُحَوِّلُ النَّتَائِجَ إِلَى مَوَادَّ يَنْتَفِعُ بِهَا الْمُعَلِّمُونَ.",
    "latin": "Sa’uhawwilun-nataa’ija ilaa mawaadda yantafi‘u bihal-mu‘allimuun.",
    "arti": "Aku akan mengubah temuan menjadi materi bagi para guru."
   }
  ],
  "questions": [
   [
    "لِمَاذَا تَسْتَحِقُّ هَذِهِ الْمِنْحَةَ دُونَ غَيْرِكَ؟",
    "Mengapa kamu layak mendapat beasiswa ini?",
    "Limaadzaa tastahiqqu haadzihil-minhata duuna ghayrik?"
   ],
   [
    "مَاذَا لَوْ تَعَثَّرَ مَشْرُوعُكَ فِي السَّنَةِ الْأُولَى؟",
    "Bagaimana jika risetmu tersendat di tahun pertama?",
    "Maadzaa law ta‘atstsara masyruu‘uka fis-sanatil-uulaa?"
   ],
   [
    "كَيْفَ سَيَنْتَفِعُ مُجْتَمَعُكَ بِبَحْثِكَ؟",
    "Bagaimana masyarakatmu memperoleh manfaat dari risetmu?",
    "Kayfa sayantafi‘u mujtama‘uka bibahtsik?"
   ],
   [
    "مَا الِافْتِرَاضُ الضِّمْنِيُّ فِي حُجَّتِكَ وَكَيْفَ تَخْتَبِرُهُ؟",
    "Apa asumsi tersirat dalam argumenmu dan bagaimana mengujinya?",
    "Mal-iftiraadhudh-dhimniyyu fii hujjatika wa kayfa takhtabiruh?"
   ],
   [
    "كَيْفَ تَتَغَيَّرُ خُلَاصَتُكَ إِذَا تَغَيَّرَ السِّيَاقُ؟",
    "Bagaimana kesimpulanmu berubah jika konteksnya berubah?",
    "Kayfa tataghayyaru khulaashatuka idzaa taghayyaras-siyaaq?"
   ],
   [
    "قَدِّمْ تَوْصِيَةً نِهَائِيَّةً تُبَيِّنُ شُرُوطَهَا وَحُدُودَهَا.",
    "Berikan rekomendasi akhir beserta syarat dan batas berlakunya.",
    "Qaddim tawshiyatan nihaa’iyyatan tubayyinu syuruuthahaa wa huduudahaa."
   ],
   [
    "مَا أَقْوَى قِرَاءَةٍ مُخَالِفَةٍ لِتَحْلِيلِكَ؟",
    "Apa penafsiran tandingan terkuat terhadap analisismu?",
    "Maa aqwaa qiraa’atin mukhaalifatin litahliilik?"
   ]
  ],
  "arabPrompt": "لِمَاذَا تَسْتَحِقُّ هَذِهِ الْمِنْحَةَ دُونَ غَيْرِكَ؟",
  "latinPrompt": "Limaadzaa tastahiqqu haadzihil-minhata duuna ghayrik?",
  "idPrompt": "Kamu menghadapi panel beasiswa. Jelaskan motivasi, rencana riset, dan dampak bagi masyarakat.",
  "model": [
   "لَا أَدَّعِي التَّفَرُّدَ، لَكِنَّ خِبْرَتِي تَتَّصِلُ بِالْمَشْرُوعِ مُبَاشَرَةً.",
   "وَضَعْتُ خُطَّةً بَدِيلَةً وَمَرَاحِلَ لِلْمُرَاجَعَةِ.",
   "سَأُحَوِّلُ النَّتَائِجَ إِلَى مَوَادَّ يَنْتَفِعُ بِهَا الْمُعَلِّمُونَ."
  ],
  "short": "لِمَاذَا هَذِهِ الْمِنْحَةُ؟",
  "patterns": [
   [
    "لَا أَدَّعِي التَّفَرُّدَ، لَكِنَّ خِبْرَتِي تَتَّصِلُ بِالْمَشْرُوعِ مُبَاشَرَةً.",
    "Aku tak mengaku satu-satunya, tetapi pengalamanku terkait langsung dengan proyek."
   ],
   [
    "وَضَعْتُ خُطَّةً بَدِيلَةً وَمَرَاحِلَ لِلْمُرَاجَعَةِ.",
    "Aku menyiapkan rencana cadangan dan tahap peninjauan."
   ]
  ],
  "twister": "لَخَّصَ الْمُرَشَّحُ خُطَّةَ بَحْثِهِ وَخَطَوَاتِ تَنْفِيذِهَا"
 }
];
