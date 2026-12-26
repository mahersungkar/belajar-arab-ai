import type { Course } from './practiceCourses'

// Unit tambahan. A1 & B1–C1: tiga pertanyaan; A2: empat (sesuai target giliran).
export const MORE_COURSES: Course[] = [
  // ───────────── A1 ─────────────
  {
    id: 'warna-favorit', level: 'A1', title: 'Warna Kesukaan',
    situation: 'Teman barumu ingin memilihkan hadiah. Sebutkan warna kesukaanmu dan warna bajumu.',
    questions: [
      ['مَا لَوْنُكَ الْمُفَضَّلُ؟', 'Maa lawnukal-mufadhdhal?', 'Apa warna favoritmu?'],
      ['مَا لَوْنُ قَمِيصِكَ الْيَوْمَ؟', 'Maa lawnu qamiishikal-yawm?', 'Apa warna kemejamu hari ini?'],
      ['هَلْ تُحِبُّ اللَّوْنَ الْأَحْمَرَ؟', 'Hal tuhibbul-lawnal-ahmar?', 'Apakah kamu suka warna merah?'],
    ],
    replies: [
      ['لَوْنِي الْمُفَضَّلُ أَخْضَرُ.', 'Lawniyal-mufadhdhalu akhdhar.', 'Warna favoritku hijau.'],
      ['قَمِيصِي أَبْيَضُ.', 'Qamiishii abyadh.', 'Kemejaku putih.'],
      ['لَا، أُحِبُّ الْأَزْرَقَ.', 'Laa, uhibbul-azraq.', 'Tidak, aku suka biru.'],
    ],
  },
  {
    id: 'anggota-badan', level: 'A1', title: 'Aku Sakit Kepala',
    situation: 'Temanmu melihat kamu lesu. Katakan bagian tubuh yang sakit dan apa yang kamu butuhkan.',
    questions: [
      ['مَا بِكَ؟ هَلْ أَنْتَ مَرِيضٌ؟', 'Maa bik? Hal anta mariidh?', 'Ada apa? Apakah kamu sakit?'],
      ['أَيْنَ الْأَلَمُ؟', 'Aynal-alam?', 'Di mana sakitnya?'],
      ['مَاذَا تَحْتَاجُ الْآنَ؟', 'Maadzaa tahtaajul-aan?', 'Apa yang kamu butuhkan sekarang?'],
    ],
    replies: [
      ['نَعَمْ، أَنَا مَرِيضٌ قَلِيلًا.', 'Na‘am, ana mariidhun qaliilaa.', 'Ya, aku agak sakit.'],
      ['رَأْسِي يُؤْلِمُنِي.', 'Ra’sii yu’limunii.', 'Kepalaku sakit.'],
      ['أَحْتَاجُ إِلَى الْمَاءِ وَالرَّاحَةِ.', 'Ahtaaju ilal-maa’i war-raahah.', 'Aku butuh air dan istirahat.'],
    ],
  },
  {
    id: 'di-kamar', level: 'A1', title: 'Di Mana Kunciku?',
    situation: 'Kamu dan temanmu mencari barang di kamar. Sebutkan posisi benda dengan kata di, di atas, dan di bawah.',
    questions: [
      ['أَيْنَ الْمِفْتَاحُ؟', 'Aynal-miftaah?', 'Di mana kuncinya?'],
      ['وَأَيْنَ الْحَقِيبَةُ؟', 'Wa aynal-haqiibah?', 'Lalu di mana tasnya?'],
      ['مَاذَا يُوجَدُ فِي غُرْفَتِكَ؟', 'Maadzaa yuujadu fii ghurfatik?', 'Apa saja yang ada di kamarmu?'],
    ],
    replies: [
      ['الْمِفْتَاحُ عَلَى الْمَكْتَبِ.', 'Al-miftaahu ‘alal-maktab.', 'Kuncinya di atas meja.'],
      ['الْحَقِيبَةُ تَحْتَ السَّرِيرِ.', 'Al-haqiibatu tahtas-sariir.', 'Tasnya di bawah tempat tidur.'],
      ['فِي غُرْفَتِي سَرِيرٌ وَمَكْتَبٌ.', 'Fii ghurfatii sariirun wa maktab.', 'Di kamarku ada tempat tidur dan meja.'],
    ],
  },
  {
    id: 'pekerjaan-ayah', level: 'A1', title: 'Apa Pekerjaan Keluargamu?',
    situation: 'Teman sekelas bertanya tentang pekerjaan. Sebutkan pekerjaan ayah, ibu, dan cita-citamu.',
    category: 'taaruf',
    questions: [
      ['مَا عَمَلُ أَبِيكَ؟', 'Maa ‘amalu abiik?', 'Apa pekerjaan ayahmu?'],
      ['وَمَاذَا تَعْمَلُ أُمُّكَ؟', 'Wa maadzaa ta‘malu ummuk?', 'Lalu apa pekerjaan ibumu?'],
      ['مَاذَا تُرِيدُ أَنْ تَكُونَ؟', 'Maadzaa turiidu an takuun?', 'Kamu ingin menjadi apa?'],
    ],
    replies: [
      ['أَبِي تَاجِرٌ.', 'Abii taajir.', 'Ayahku pedagang.'],
      ['أُمِّي مُعَلِّمَةٌ.', 'Ummii mu‘allimah.', 'Ibuku guru.'],
      ['أُرِيدُ أَنْ أَكُونَ طَبِيبًا.', 'Uriidu an akuuna thabiibaa.', 'Aku ingin menjadi dokter.'],
    ],
  },
  {
    id: 'buah-buahan', level: 'A1', title: 'Buah di Meja Makan',
    situation: 'Tuan rumah menawarkan buah. Pilih buah, sebutkan rasanya, dan ucapkan terima kasih.',
    questions: [
      ['أَيَّ فَاكِهَةٍ تُحِبُّ؟', 'Ayya faakihatin tuhibb?', 'Buah apa yang kamu suka?'],
      ['كَيْفَ طَعْمُ الْمَوْزِ؟', 'Kayfa tha‘mul-mawz?', 'Bagaimana rasa pisang?'],
      ['تَفَضَّلْ هَذِهِ التُّفَّاحَةَ.', 'Tafadhdhal haadzihit-tuffaahah.', 'Silakan ambil apel ini.'],
    ],
    replies: [
      ['أُحِبُّ الْمَوْزَ.', 'Uhibbul-mawz.', 'Aku suka pisang.'],
      ['الْمَوْزُ حُلْوٌ وَلَذِيذٌ.', 'Al-mawzu hulwun wa ladziidz.', 'Pisang itu manis dan enak.'],
      ['شُكْرًا، هَذَا لَطِيفٌ مِنْكَ.', 'Syukran, haadzaa lathiifun mink.', 'Terima kasih, kamu baik sekali.'],
    ],
  },
  {
    id: 'umur-kelahiran', level: 'A1', title: 'Umur & Kota Kelahiran',
    situation: 'Kamu mengisi data di kursus bahasa. Sebutkan umur, kota lahir, dan tempat tinggalmu.',
    category: 'taaruf',
    questions: [
      ['كَمْ عُمْرُكَ؟', 'Kam ‘umruk?', 'Berapa umurmu?'],
      ['أَيْنَ وُلِدْتَ؟', 'Ayna wulidt?', 'Di mana kamu lahir?'],
      ['وَأَيْنَ تَسْكُنُ الْآنَ؟', 'Wa ayna taskunul-aan?', 'Lalu di mana kamu tinggal sekarang?'],
    ],
    replies: [
      ['عُمْرِي عِشْرُونَ سَنَةً.', '‘Umrii ‘isyruuna sanah.', 'Umurku dua puluh tahun.'],
      ['وُلِدْتُ فِي سُورَابَايَا.', 'Wulidtu fii Suurabaayaa.', 'Aku lahir di Surabaya.'],
      ['أَسْكُنُ فِي جَاكَرْتَا.', 'Askunu fii Jaakartaa.', 'Aku tinggal di Jakarta.'],
    ],
  },
  {
    id: 'di-sekolah', level: 'A1', title: 'Pelajaran Kesukaan di Sekolah',
    situation: 'Tutor adalah teman sekolah. Bicarakan pelajaran kesukaan, guru, dan jadwal hari ini.',
    category: 'akademik',
    questions: [
      ['مَا دَرْسُكَ الْمُفَضَّلُ؟', 'Maa darsukal-mufadhdhal?', 'Apa pelajaran favoritmu?'],
      ['مَنْ مُعَلِّمُكَ؟', 'Man mu‘allimuk?', 'Siapa gurumu?'],
      ['مَتَى الدَّرْسُ الْيَوْمَ؟', 'Matad-darsul-yawm?', 'Kapan pelajaran hari ini?'],
    ],
    replies: [
      ['دَرْسِي الْمُفَضَّلُ اللُّغَةُ الْعَرَبِيَّةُ.', 'Darsiyal-mufadhdhalul-lughatul-‘arabiyyah.', 'Pelajaran favoritku bahasa Arab.'],
      ['مُعَلِّمِي الْأُسْتَاذُ أَحْمَدُ.', 'Mu‘allimiyal-ustaadzu Ahmad.', 'Guruku Ustadz Ahmad.'],
      ['الدَّرْسُ فِي السَّاعَةِ الثَّامِنَةِ.', 'Ad-darsu fis-saa‘atits-tsaaminah.', 'Pelajarannya pukul delapan.'],
    ],
  },
  {
    id: 'akhir-pekan', level: 'A1', title: 'Hari Liburku',
    situation: 'Teman bertanya tentang hari libur. Sebutkan harinya, kegiatanmu, dan teman kegiatanmu.',
    questions: [
      ['مَتَى عُطْلَتُكَ؟', 'Mataa ‘uthlatuk?', 'Kapan hari liburmu?'],
      ['مَاذَا تَفْعَلُ فِي الْعُطْلَةِ؟', 'Maadzaa taf‘alu fil-‘uthlah?', 'Apa yang kamu lakukan saat libur?'],
      ['مَعَ مَنْ تَلْعَبُ؟', 'Ma‘a man tal‘ab?', 'Dengan siapa kamu bermain?'],
    ],
    replies: [
      ['عُطْلَتِي يَوْمُ الْأَحَدِ.', '‘Uthlatii yawmul-ahad.', 'Liburku hari Ahad.'],
      ['أَلْعَبُ كُرَةَ الْقَدَمِ.', 'Al‘abu kuratal-qadam.', 'Aku bermain sepak bola.'],
      ['أَلْعَبُ مَعَ أَصْدِقَائِي.', 'Al‘abu ma‘a ashdiqaa’ii.', 'Aku bermain bersama teman-temanku.'],
    ],
  },
  {
    id: 'di-masjid', level: 'A1', title: 'Bertemu di Masjid',
    situation: 'Kamu bertemu kenalan di masjid. Jawab salamnya, sebutkan waktu salat, dan ajak duduk bersama.',
    category: 'umrah',
    questions: [
      ['السَّلَامُ عَلَيْكُمْ، كَيْفَ حَالُكَ؟', 'As-salaamu ‘alaykum, kayfa haaluk?', 'Assalamualaikum, apa kabar?'],
      ['مَتَى صَلَاةُ الْعَصْرِ؟', 'Mataa shalaatul-‘ashr?', 'Kapan salat Asar?'],
      ['أَيْنَ تُرِيدُ أَنْ تَجْلِسَ؟', 'Ayna turiidu an tajlis?', 'Kamu ingin duduk di mana?'],
    ],
    replies: [
      ['وَعَلَيْكُمُ السَّلَامُ، أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.', 'Wa ‘alaykumus-salaam, ana bikhayrin wal-hamdu lillaah.', 'Waalaikumsalam, aku baik, alhamdulillah.'],
      ['بَعْدَ قَلِيلٍ، إِنْ شَاءَ اللَّهُ.', 'Ba‘da qaliil, in syaa’allaah.', 'Sebentar lagi, insya Allah.'],
      ['لِنَجْلِسْ هُنَا.', 'Linajlis hunaa.', 'Mari duduk di sini.'],
    ],
  },
  {
    id: 'alat-transportasi', level: 'A1', title: 'Naik Apa ke Sekolah?',
    situation: 'Ceritakan cara pergi ke sekolah atau kantor, jaraknya, dan lama perjalanannya.',
    questions: [
      ['كَيْفَ تَذْهَبُ إِلَى الْمَدْرَسَةِ؟', 'Kayfa tadzhabu ilal-madrasah?', 'Bagaimana kamu pergi ke sekolah?'],
      ['هَلِ الْمَدْرَسَةُ قَرِيبَةٌ؟', 'Halil-madrasatu qariibah?', 'Apakah sekolahnya dekat?'],
      ['كَمْ دَقِيقَةً تَسْتَغْرِقُ الرِّحْلَةُ؟', 'Kam daqiiqatan tastaghriqur-rihlah?', 'Berapa menit perjalanannya?'],
    ],
    replies: [
      ['أَذْهَبُ بِالْحَافِلَةِ.', 'Adzhabu bil-haafilah.', 'Aku pergi naik bus.'],
      ['لَا، هِيَ بَعِيدَةٌ قَلِيلًا.', 'Laa, hiya ba‘iidatun qaliilaa.', 'Tidak, agak jauh.'],
      ['عِشْرُونَ دَقِيقَةً تَقْرِيبًا.', '‘Isyruuna daqiiqatan taqriibaa.', 'Sekitar dua puluh menit.'],
    ],
  },
  {
    id: 'menelepon-ibu', level: 'A1', title: 'Menelepon Ibu',
    situation: 'Ibu meneleponmu. Katakan posisimu, apakah sudah makan, dan kapan pulang.',
    questions: [
      ['أَلُو، أَيْنَ أَنْتَ يَا بُنَيَّ؟', 'Aluu, ayna anta yaa bunayy?', 'Halo, kamu di mana, Nak?'],
      ['هَلْ أَكَلْتَ؟', 'Hal akalt?', 'Sudah makan?'],
      ['مَتَى تَرْجِعُ إِلَى الْبَيْتِ؟', 'Mataa tarji‘u ilal-bayt?', 'Kapan kamu pulang?'],
    ],
    replies: [
      ['أَنَا فِي الْمَكْتَبَةِ يَا أُمِّي.', 'Ana fil-maktabati yaa ummii.', 'Aku di perpustakaan, Bu.'],
      ['نَعَمْ، أَكَلْتُ الْأَرُزَّ.', 'Na‘am, akaltul-aruzz.', 'Sudah, aku makan nasi.'],
      ['أَرْجِعُ بَعْدَ الْمَغْرِبِ.', 'Arji‘u ba‘dal-maghrib.', 'Aku pulang setelah Magrib.'],
    ],
  },
  {
    id: 'di-kebun-binatang', level: 'A1', title: 'Jalan ke Kebun Binatang',
    situation: 'Kamu berjalan bersama adik di kebun binatang. Sebutkan hewan, ukurannya, dan yang paling disukai.',
    questions: [
      ['مَاذَا تَرَى هُنَاكَ؟', 'Maadzaa taraa hunaak?', 'Apa yang kamu lihat di sana?'],
      ['هَلِ الْفِيلُ صَغِيرٌ؟', 'Halil-fiilu shaghiir?', 'Apakah gajah itu kecil?'],
      ['أَيَّ حَيَوَانٍ تُحِبُّ؟', 'Ayya hayawaanin tuhibb?', 'Hewan apa yang kamu suka?'],
    ],
    replies: [
      ['أَرَى فِيلًا وَأَسَدًا.', 'Araa fiilan wa asadaa.', 'Aku melihat gajah dan singa.'],
      ['لَا، الْفِيلُ كَبِيرٌ جِدًّا.', 'Laa, al-fiilu kabiirun jiddaa.', 'Tidak, gajah sangat besar.'],
      ['أُحِبُّ الزَّرَافَةَ.', 'Uhibbuz-zaraafah.', 'Aku suka jerapah.'],
    ],
  },
  {
    id: 'olahraga-ringan', level: 'A1', title: 'Olahraga Kesukaan',
    situation: 'Teman mengajak bicara soal olahraga. Sebutkan olahraga, waktunya, dan manfaat sederhananya.',
    questions: [
      ['أَيَّ رِيَاضَةٍ تُمَارِسُ؟', 'Ayya riyaadhatin tumaaris?', 'Olahraga apa yang kamu lakukan?'],
      ['مَتَى تُمَارِسُهَا؟', 'Mataa tumaarisuhaa?', 'Kapan kamu melakukannya?'],
      ['لِمَاذَا تُحِبُّهَا؟', 'Limaadzaa tuhibbuhaa?', 'Mengapa kamu menyukainya?'],
    ],
    replies: [
      ['أُمَارِسُ السِّبَاحَةَ.', 'Umaarisus-sibaahah.', 'Aku berenang.'],
      ['فِي صَبَاحِ السَّبْتِ.', 'Fii shabaahis-sabt.', 'Pada Sabtu pagi.'],
      ['لِأَنَّهَا مُفِيدَةٌ لِلصِّحَّةِ.', 'Li’annahaa mufiidatun lish-shihhah.', 'Karena bermanfaat untuk kesehatan.'],
    ],
  },

  // ───────────── A2 ─────────────
  {
    id: 'di-apotek', level: 'A2', title: 'Membeli Obat di Apotek',
    situation: 'Kamu pergi ke apotek karena batuk. Jelaskan keluhan, lama sakit, dan tanyakan cara minum obat.',
    questions: [
      ['أَهْلًا، كَيْفَ أُسَاعِدُكَ؟', 'Ahlan, kayfa usaa‘iduk?', 'Halo, ada yang bisa dibantu?'],
      ['مُنْذُ مَتَى تَشْعُرُ بِهَذَا؟', 'Mundzu mataa tasy‘uru bihaadzaa?', 'Sejak kapan kamu merasakannya?'],
      ['هَلْ عِنْدَكَ حَسَاسِيَّةٌ مِنْ دَوَاءٍ؟', 'Hal ‘indaka hasaasiyyatun min dawaa’?', 'Apakah kamu alergi obat tertentu?'],
      ['خُذْ هَذَا الشَّرَابَ. هَلْ فَهِمْتَ الطَّرِيقَةَ؟', 'Khudz haadzasy-syaraab. Hal fahimtath-thariiqah?', 'Ambil sirup ini. Sudah paham caranya?'],
    ],
    replies: [
      ['عِنْدِي سُعَالٌ وَأُرِيدُ دَوَاءً.', '‘Indii su‘aalun wa uriidu dawaa’aa.', 'Aku batuk dan mau obat.'],
      ['مُنْذُ يَوْمَيْنِ.', 'Mundzu yawmayn.', 'Sejak dua hari.'],
      ['كَمْ مَرَّةً أَشْرَبُهُ فِي الْيَوْمِ؟', 'Kam marratan asyrabuhu fil-yawm?', 'Berapa kali sehari kuminum?'],
    ],
  },
  {
    id: 'di-bank', level: 'A2', title: 'Membuka Rekening Bank',
    situation: 'Kamu pelajar asing yang membuka rekening. Sampaikan keperluan, dokumen, dan setoran awal.',
    questions: [
      ['صَبَاحُ الْخَيْرِ، مَاذَا تُرِيدُ؟', 'Shabaahul-khayr, maadzaa turiid?', 'Selamat pagi, ada keperluan apa?'],
      ['هَلْ مَعَكَ جَوَازُ السَّفَرِ؟', 'Hal ma‘aka jawaazus-safar?', 'Apakah kamu membawa paspor?'],
      ['كَمْ تُرِيدُ أَنْ تُودِعَ؟', 'Kam turiidu an tuudi‘?', 'Berapa yang ingin kamu setor?'],
      ['هَلْ تَحْتَاجُ إِلَى بِطَاقَةٍ مَصْرِفِيَّةٍ؟', 'Hal tahtaaju ilaa bithaaqatin mashrafiyyah?', 'Apakah kamu butuh kartu bank?'],
    ],
    replies: [
      ['أُرِيدُ أَنْ أَفْتَحَ حِسَابًا.', 'Uriidu an aftaha hisaabaa.', 'Aku ingin membuka rekening.'],
      ['نَعَمْ، هَذَا جَوَازِي وَبِطَاقَةُ الطَّالِبِ.', 'Na‘am, haadzaa jawaazii wa bithaaqatuth-thaalib.', 'Ya, ini pasporku dan kartu pelajar.'],
      ['سَأُودِعُ مِئَةَ رِيَالٍ.', 'Sa’uudi‘u mi’ata riyaal.', 'Aku akan setor seratus riyal.'],
    ],
  },
  {
    id: 'di-bandara', level: 'A2', title: 'Check-in di Bandara',
    situation: 'Kamu akan terbang ke Jeddah. Tunjukkan dokumen, timbang koper, pilih kursi, dan tanyakan gerbang.',
    category: 'umrah',
    questions: [
      ['جَوَازُكَ مِنْ فَضْلِكَ. إِلَى أَيْنَ تُسَافِرُ؟', 'Jawaazuka min fadhlik. Ilaa ayna tusaafir?', 'Paspornya, silakan. Mau terbang ke mana?'],
      ['كَمْ حَقِيبَةً عِنْدَكَ؟', 'Kam haqiibatan ‘indak?', 'Berapa koper yang kamu bawa?'],
      ['هَلْ تُفَضِّلُ مَقْعَدًا بِجَانِبِ النَّافِذَةِ؟', 'Hal tufadhdhilu maq‘adan bijaanibin-naafidzah?', 'Mau kursi di dekat jendela?'],
      ['هَذِهِ بِطَاقَةُ الصُّعُودِ. هَلْ عِنْدَكَ سُؤَالٌ؟', 'Haadzihi bithaaqatush-shu‘uud. Hal ‘indaka su’aal?', 'Ini boarding pass. Ada pertanyaan?'],
    ],
    replies: [
      ['أُسَافِرُ إِلَى جُدَّةَ.', 'Usaafiru ilaa Juddah.', 'Aku terbang ke Jeddah.'],
      ['عِنْدِي حَقِيبَةٌ وَاحِدَةٌ كَبِيرَةٌ.', '‘Indii haqiibatun waahidatun kabiirah.', 'Aku punya satu koper besar.'],
      ['أَيْنَ بَوَّابَةُ الرِّحْلَةِ؟', 'Ayna bawwaabatur-rihlah?', 'Di mana gerbang penerbangannya?'],
    ],
  },
  {
    id: 'sewa-kamar', level: 'A2', title: 'Mencari Kamar Sewa',
    situation: 'Kamu mencari kamar dekat kampus. Tanyakan harga, fasilitas, dan jadwal melihat kamar.',
    questions: [
      ['أَهْلًا، هَلْ تَبْحَثُ عَنْ غُرْفَةٍ؟', 'Ahlan, hal tabhatsu ‘an ghurfah?', 'Halo, sedang mencari kamar?'],
      ['كَمْ تَسْتَطِيعُ أَنْ تَدْفَعَ شَهْرِيًّا؟', 'Kam tastathii‘u an tadfa‘a syahriyyaa?', 'Berapa yang sanggup kamu bayar per bulan?'],
      ['مَا الَّذِي تَحْتَاجُهُ فِي الْغُرْفَةِ؟', 'Mal-ladzii tahtaajuhu fil-ghurfah?', 'Apa yang kamu butuhkan di kamar?'],
      ['مَتَى تُرِيدُ أَنْ تَرَاهَا؟', 'Mataa turiidu an taraahaa?', 'Kapan ingin melihatnya?'],
    ],
    replies: [
      ['نَعَمْ، أُرِيدُ غُرْفَةً قَرِيبَةً مِنَ الْجَامِعَةِ.', 'Na‘am, uriidu ghurfatan qariibatan minal-jaami‘ah.', 'Ya, aku mau kamar dekat kampus.'],
      ['أَحْتَاجُ إِلَى سَرِيرٍ وَمُكَيِّفٍ وَإِنْتَرْنِتْ.', 'Ahtaaju ilaa sariirin wa mukayyifin wa intarnit.', 'Aku butuh tempat tidur, AC, dan internet.'],
      ['هَلْ يُمْكِنُ غَدًا بَعْدَ الظُّهْرِ؟', 'Hal yumkinu ghadan ba‘dazh-zhuhr?', 'Bisakah besok setelah Zuhur?'],
    ],
  },
  {
    id: 'di-perpustakaan', level: 'A2', title: 'Meminjam Buku di Perpustakaan',
    situation: 'Kamu ingin meminjam buku nahwu. Sebutkan bukunya, tanyakan batas pinjam, dan minta perpanjangan.',
    category: 'akademik',
    questions: [
      ['أَهْلًا، عَنْ أَيِّ كِتَابٍ تَبْحَثُ؟', 'Ahlan, ‘an ayyi kitaabin tabhats?', 'Halo, buku apa yang kamu cari?'],
      ['هَلْ عِنْدَكَ بِطَاقَةُ الْمَكْتَبَةِ؟', 'Hal ‘indaka bithaaqatul-maktabah?', 'Punya kartu perpustakaan?'],
      ['مُدَّةُ الِاسْتِعَارَةِ أُسْبُوعَانِ. هَلْ تَكْفِيكَ؟', 'Muddatul-isti‘aarati usbuu‘aan. Hal takfiik?', 'Masa pinjam dua minggu. Cukup?'],
      ['مَتَى سَتَقْرَأُ الْكِتَابَ؟', 'Mataa sataqra’ul-kitaab?', 'Kapan kamu akan membaca bukunya?'],
    ],
    replies: [
      ['أَبْحَثُ عَنْ كِتَابٍ فِي النَّحْوِ.', 'Abhatsu ‘an kitaabin fin-nahw.', 'Aku mencari buku nahwu.'],
      ['نَعَمْ، هَذِهِ بِطَاقَتِي.', 'Na‘am, haadzihi bithaaqatii.', 'Ya, ini kartuku.'],
      ['هَلْ يُمْكِنُ تَمْدِيدُ الْمُدَّةِ؟', 'Hal yumkinu tamdiidul-muddah?', 'Bisakah masa pinjam diperpanjang?'],
    ],
  },
  {
    id: 'kirim-paket', level: 'A2', title: 'Mengirim Paket di Kantor Pos',
    situation: 'Kamu mengirim hadiah ke keluarga. Sebutkan isi paket, tujuan, dan tanyakan biaya serta lama pengiriman.',
    questions: [
      ['مَاذَا تُرِيدُ أَنْ تُرْسِلَ؟', 'Maadzaa turiidu an tursil?', 'Apa yang ingin kamu kirim?'],
      ['إِلَى أَيِّ بَلَدٍ؟', 'Ilaa ayyi balad?', 'Ke negara mana?'],
      ['تُرِيدُ الْبَرِيدَ السَّرِيعَ أَمِ الْعَادِيَّ؟', 'Turiidul-bariidas-sarii‘a amil-‘aadiyy?', 'Mau pos kilat atau biasa?'],
      ['اُكْتُبِ الْعُنْوَانَ هُنَا. هَلْ مِنْ سُؤَالٍ؟', 'Uktubil-‘unwaana hunaa. Hal min su’aal?', 'Tulis alamatnya di sini. Ada pertanyaan?'],
    ],
    replies: [
      ['أُرِيدُ أَنْ أُرْسِلَ هَدِيَّةً لِأُسْرَتِي.', 'Uriidu an ursila hadiyyatan li’usratii.', 'Aku ingin mengirim hadiah untuk keluargaku.'],
      ['إِلَى إِنْدُونِيسِيَا بِالْبَرِيدِ السَّرِيعِ.', 'Ilaa Induuniisiyaa bil-bariidis-sarii‘.', 'Ke Indonesia dengan pos kilat.'],
      ['كَمِ التَّكْلِفَةُ وَمَتَى يَصِلُ؟', 'Kamit-taklifatu wa mataa yashil?', 'Berapa biayanya dan kapan sampai?'],
    ],
  },
  {
    id: 'resep-masakan', level: 'A2', title: 'Memasak Nasi Goreng',
    situation: 'Temanmu dari Arab ingin belajar masak. Sebutkan bahan, urutan langkah, dan rasanya.',
    questions: [
      ['مَاذَا سَنَطْبُخُ الْيَوْمَ؟', 'Maadzaa sanathbukhul-yawm?', 'Apa yang akan kita masak hari ini?'],
      ['مَا الْمُكَوِّنَاتُ الَّتِي نَحْتَاجُهَا؟', 'Mal-mukawwinaatul-latii nahtaajuhaa?', 'Bahan apa yang kita butuhkan?'],
      ['مَا أَوَّلُ خُطْوَةٍ؟', 'Maa awwalu khuthwah?', 'Apa langkah pertama?'],
      ['كَيْفَ يَكُونُ طَعْمُهُ؟', 'Kayfa yakuunu tha‘muh?', 'Bagaimana rasanya?'],
    ],
    replies: [
      ['سَنَطْبُخُ الْأَرُزَّ الْمَقْلِيَّ.', 'Sanathbukhul-aruzzal-maqliyy.', 'Kita akan masak nasi goreng.'],
      ['نَحْتَاجُ إِلَى الْأَرُزِّ وَالْبَيْضِ وَالْبَصَلِ.', 'Nahtaaju ilal-aruzzi wal-baydhi wal-bashal.', 'Kita butuh nasi, telur, dan bawang.'],
      ['أَوَّلًا نَقْلِي الْبَصَلَ، ثُمَّ نُضِيفُ الْأَرُزَّ.', 'Awwalan naqlil-bashal, tsumma nudhiiful-aruzz.', 'Pertama kita tumis bawang, lalu tambahkan nasi.'],
    ],
  },
  {
    id: 'di-barbershop', level: 'A2', title: 'Di Tukang Cukur',
    situation: 'Kamu ingin potong rambut sebelum acara. Jelaskan model, panjang, dan tanyakan harga.',
    questions: [
      ['تَفَضَّلْ، مَاذَا تُرِيدُ؟', 'Tafadhdhal, maadzaa turiid?', 'Silakan, mau apa?'],
      ['قَصِيرًا جِدًّا أَمْ قَلِيلًا فَقَطْ؟', 'Qashiiran jiddan am qaliilan faqath?', 'Pendek sekali atau sedikit saja?'],
      ['وَمَاذَا عَنِ اللِّحْيَةِ؟', 'Wa maadzaa ‘anil-lihyah?', 'Bagaimana dengan jenggotnya?'],
      ['اِنْتَهَيْنَا. مَا رَأْيُكَ؟', 'Intahaynaa. Maa ra’yuk?', 'Sudah selesai. Bagaimana menurutmu?'],
    ],
    replies: [
      ['أُرِيدُ قَصَّ شَعْرِي مِنْ فَضْلِكَ.', 'Uriidu qashsha sya‘rii min fadhlik.', 'Aku mau potong rambut.'],
      ['قَلِيلًا مِنَ الْجَانِبَيْنِ فَقَطْ.', 'Qaliilan minal-jaanibayni faqath.', 'Sedikit saja di kedua sisi.'],
      ['مُمْتَازٌ، كَمِ الْحِسَابُ؟', 'Mumtaaz, kamil-hisaab?', 'Bagus sekali, berapa bayarnya?'],
    ],
  },
  {
    id: 'undangan-makan', level: 'A2', title: 'Membalas Undangan Makan Malam',
    situation: 'Tetanggamu mengundang makan malam. Terima undangan, tanyakan waktu, dan tawarkan membawa sesuatu.',
    questions: [
      ['نَدْعُوكَ إِلَى الْعَشَاءِ. هَلْ تَأْتِي؟', 'Nad‘uuka ilal-‘asyaa’. Hal ta’tii?', 'Kami mengundangmu makan malam. Kamu datang?'],
      ['هَلْ يُنَاسِبُكَ يَوْمُ الْخَمِيسِ؟', 'Hal yunaasibuka yawmul-khamiis?', 'Apakah hari Kamis cocok?'],
      ['هَلْ هُنَاكَ طَعَامٌ لَا تَأْكُلُهُ؟', 'Hal hunaaka tha‘aamun laa ta’kuluh?', 'Ada makanan yang tidak kamu makan?'],
      ['سَنَنْتَظِرُكَ بَعْدَ الْعِشَاءِ. هَلْ مِنْ شَيْءٍ آخَرَ؟', 'Sanantazhiruka ba‘dal-‘isyaa’. Hal min syay’in aakhar?', 'Kami tunggu setelah Isya. Ada hal lain?'],
    ],
    replies: [
      ['بِكُلِّ سُرُورٍ، شُكْرًا عَلَى الدَّعْوَةِ.', 'Bikulli suruur, syukran ‘alad-da‘wah.', 'Dengan senang hati, terima kasih undangannya.'],
      ['لَا آكُلُ السَّمَكَ.', 'Laa aakulus-samak.', 'Aku tidak makan ikan.'],
      ['هَلْ أُحْضِرُ مَعِي حَلْوَى؟', 'Hal uhdhiru ma‘ii halwaa?', 'Bolehkah kubawa kue manis?'],
    ],
  },
  {
    id: 'servis-ponsel', level: 'A2', title: 'Memperbaiki Ponsel',
    situation: 'Layar ponselmu retak. Jelaskan kerusakan, tanyakan biaya, dan kapan bisa diambil.',
    questions: [
      ['مَا مُشْكِلَةُ هَاتِفِكَ؟', 'Maa musykilatu haatifik?', 'Apa masalah ponselmu?'],
      ['كَيْفَ حَدَثَ ذَلِكَ؟', 'Kayfa hadatsa dzaalik?', 'Bagaimana itu terjadi?'],
      ['التَّصْلِيحُ بِمِئَتَيْ رِيَالٍ. هَلْ تُوَافِقُ؟', 'At-tashliihu bimi’atay riyaal. Hal tuwaafiq?', 'Perbaikannya dua ratus riyal. Setuju?'],
      ['اُتْرُكِ الْهَاتِفَ عِنْدَنَا. هَلْ عِنْدَكَ سُؤَالٌ؟', 'Utrukil-haatifa ‘indanaa. Hal ‘indaka su’aal?', 'Tinggalkan ponselnya di sini. Ada pertanyaan?'],
    ],
    replies: [
      ['شَاشَةُ هَاتِفِي مَكْسُورَةٌ.', 'Syaasyatu haatifii maksuurah.', 'Layar ponselku pecah.'],
      ['سَقَطَ مِنْ يَدِي أَمْسِ.', 'Saqatha min yadii ams.', 'Jatuh dari tanganku kemarin.'],
      ['مَتَى أَسْتَطِيعُ أَنْ آخُذَهُ؟', 'Mataa astathii‘u an aakhudzah?', 'Kapan bisa kuambil?'],
    ],
  },
  {
    id: 'cerita-kemarin', level: 'A2', title: 'Apa yang Kamu Lakukan Kemarin?',
    situation: 'Ceritakan kegiatan kemarin secara berurutan memakai kata kerja lampau dan kata kemudian.',
    questions: [
      ['مَاذَا فَعَلْتَ أَمْسِ فِي الصَّبَاحِ؟', 'Maadzaa fa‘alta amsi fish-shabaah?', 'Apa yang kamu lakukan kemarin pagi?'],
      ['وَبَعْدَ الظُّهْرِ؟', 'Wa ba‘dazh-zhuhr?', 'Lalu setelah Zuhur?'],
      ['كَيْفَ كَانَ يَوْمُكَ؟', 'Kayfa kaana yawmuk?', 'Bagaimana harimu?'],
      ['هَلْ زُرْتَ أَحَدًا؟', 'Hal zurta ahadaa?', 'Apakah kamu mengunjungi seseorang?'],
    ],
    replies: [
      ['ذَهَبْتُ إِلَى السُّوقِ، ثُمَّ رَجَعْتُ.', 'Dzahabtu ilas-suuq, tsumma raja‘t.', 'Aku pergi ke pasar, lalu pulang.'],
      ['قَرَأْتُ كِتَابًا وَنِمْتُ قَلِيلًا.', 'Qara’tu kitaaban wa nimtu qaliilaa.', 'Aku membaca buku dan tidur sebentar.'],
      ['كَانَ يَوْمًا جَمِيلًا؛ زُرْتُ جَدَّتِي.', 'Kaana yawman jamiilaa; zurtu jaddatii.', 'Harinya indah; aku mengunjungi nenekku.'],
    ],
  },
  {
    id: 'taksi-kota', level: 'A2', title: 'Naik Taksi di Madinah',
    situation: 'Kamu naik taksi menuju Masjid Quba. Sebutkan tujuan, tanyakan tarif, dan minta berhenti.',
    category: 'umrah',
    questions: [
      ['إِلَى أَيْنَ يَا أَخِي؟', 'Ilaa ayna yaa akhii?', 'Mau ke mana, Saudaraku?'],
      ['هَلْ هَذِهِ أَوَّلُ زِيَارَةٍ لَكَ؟', 'Hal haadzihi awwalu ziyaaratin lak?', 'Apakah ini kunjungan pertamamu?'],
      ['الطَّرِيقُ مُزْدَحِمٌ. هَلْ أَنْتَ مُسْتَعْجِلٌ؟', 'Ath-thariiqu muzdahim. Hal anta musta‘jil?', 'Jalannya macet. Apakah kamu terburu-buru?'],
      ['وَصَلْنَا تَقْرِيبًا. أَيْنَ أَقِفُ؟', 'Washalnaa taqriibaa. Ayna aqif?', 'Kita hampir sampai. Berhenti di mana?'],
    ],
    replies: [
      ['إِلَى مَسْجِدِ قُبَاءٍ، بِكَمِ الْأُجْرَةُ؟', 'Ilaa masjidi Qubaa’, bikamil-ujrah?', 'Ke Masjid Quba, berapa tarifnya?'],
      ['نَعَمْ، هَذِهِ أَوَّلُ مَرَّةٍ.', 'Na‘am, haadzihi awwalu marrah.', 'Ya, ini pertama kalinya.'],
      ['قِفْ هُنَا عِنْدَ الْبَابِ مِنْ فَضْلِكَ.', 'Qif hunaa ‘indal-baabi min fadhlik.', 'Tolong berhenti di sini dekat pintu.'],
    ],
  },
  {
    id: 'daftar-kursus', level: 'A2', title: 'Mendaftar Kursus Bahasa',
    situation: 'Kamu mendaftar di pusat bahasa. Jelaskan level, jadwal yang cocok, dan tujuan belajar.',
    category: 'akademik',
    questions: [
      ['أَهْلًا، هَلْ دَرَسْتَ الْعَرَبِيَّةَ مِنْ قَبْلُ؟', 'Ahlan, hal darastal-‘arabiyyata min qabl?', 'Halo, pernah belajar bahasa Arab sebelumnya?'],
      ['أَيُّ وَقْتٍ يُنَاسِبُكَ؟', 'Ayyu waqtin yunaasibuk?', 'Waktu mana yang cocok untukmu?'],
      ['لِمَاذَا تَتَعَلَّمُ الْعَرَبِيَّةَ؟', 'Limaadzaa tata‘allamul-‘arabiyyah?', 'Mengapa kamu belajar bahasa Arab?'],
      ['الدِّرَاسَةُ تَبْدَأُ الْأُسْبُوعَ الْقَادِمَ. هَلْ مِنْ سُؤَالٍ؟', 'Ad-diraasatu tabda’ul-usbuu‘al-qaadim. Hal min su’aal?', 'Kelas mulai pekan depan. Ada pertanyaan?'],
    ],
    replies: [
      ['دَرَسْتُ قَلِيلًا فِي الْمَدْرَسَةِ.', 'Darastu qaliilan fil-madrasah.', 'Aku pernah belajar sedikit di sekolah.'],
      ['يُنَاسِبُنِي الْمَسَاءُ بَعْدَ الْعَمَلِ.', 'Yunaasibunil-masaa’u ba‘dal-‘amal.', 'Sore setelah kerja cocok untukku.'],
      ['أَتَعَلَّمُهَا لِأَفْهَمَ الْقُرْآنَ.', 'Ata‘allamuhaa li’afhamal-qur’aan.', 'Aku mempelajarinya agar memahami Al-Qur’an.'],
    ],
  },

  // ───────────── B1 ─────────────
  {
    id: 'kunjungan-raudhah', level: 'B1', title: 'Adab Ziarah di Masjid Nabawi',
    situation: 'Pembimbing bertanya tentang rencanamu di Masjid Nabawi. Jelaskan persiapan, adab, dan perasaanmu.',
    category: 'umrah',
    questions: [
      ['كَيْفَ تَسْتَعِدُّ لِزِيَارَةِ الْمَسْجِدِ النَّبَوِيِّ؟', 'Kayfa tasta‘iddu liziyaaratil-masjidin-nabawiyy?', 'Bagaimana kamu bersiap mengunjungi Masjid Nabawi?'],
      ['مَا الْآدَابُ الَّتِي تَحْرِصُ عَلَيْهَا؟', 'Mal-aadaabul-latii tahrishu ‘alayhaa?', 'Adab apa yang kamu jaga?'],
      ['كَيْفَ تَتَصَرَّفُ إِذَا اشْتَدَّ الزِّحَامُ؟', 'Kayfa tatasharrafu idzasytaddaz-zihaam?', 'Apa yang kamu lakukan jika sangat padat?'],
    ],
    replies: [
      ['أَتَوَضَّأُ وَأَلْبَسُ ثِيَابًا نَظِيفَةً.', 'Atawadhdha’u wa albasu tsiyaaban nazhiifah.', 'Aku berwudu dan memakai pakaian bersih.'],
      ['أَخْفِضُ صَوْتِي لِأَنَّ الْمَكَانَ لَهُ حُرْمَةٌ.', 'Akhfidhu shawtii li’annal-makaana lahu hurmah.', 'Aku merendahkan suara karena tempat itu mulia.'],
      ['أَصْبِرُ وَلَا أُزَاحِمُ الْآخَرِينَ.', 'Ashbiru wa laa uzaahimul-aakhariin.', 'Aku bersabar dan tidak mendesak orang lain.'],
    ],
  },
  {
    id: 'jamaah-tersesat', level: 'B1', title: 'Jamaah Terpisah dari Rombongan',
    situation: 'Kamu terpisah dari rombongan di Makkah. Jelaskan kejadian, ciri hotel, dan minta bantuan petugas.',
    category: 'umrah',
    questions: [
      ['مَاذَا حَدَثَ لَكَ؟', 'Maadzaa hadatsa lak?', 'Apa yang terjadi padamu?'],
      ['هَلْ تَتَذَكَّرُ اسْمَ فُنْدُقِكَ أَوْ مَكَانَهُ؟', 'Hal tatadzakkarusma funduqika aw makaanah?', 'Ingat nama atau lokasi hotelmu?'],
      ['كَيْفَ يُمْكِنُنَا التَّوَاصُلُ مَعَ مُرْشِدِكَ؟', 'Kayfa yumkinunat-tawaashulu ma‘a mursyidik?', 'Bagaimana kami menghubungi pembimbingmu?'],
    ],
    replies: [
      ['خَرَجْتُ مِنَ الْحَرَمِ وَلَمْ أَجِدْ مَجْمُوعَتِي.', 'Kharajtu minal-harami wa lam ajid majmuu‘atii.', 'Aku keluar dari Haram dan tidak menemukan rombonganku.'],
      ['فُنْدُقِي قَرِيبٌ مِنْ بُرْجِ السَّاعَةِ.', 'Funduqii qariibun min burjis-saa‘ah.', 'Hotelku dekat Menara Jam.'],
      ['رَقْمُ هَاتِفِهِ مَكْتُوبٌ عَلَى بِطَاقَتِي.', 'Raqmu haatifihi maktuubun ‘alaa bithaaqatii.', 'Nomor teleponnya tertulis di kartuku.'],
    ],
  },
  {
    id: 'pindah-kota', level: 'B1', title: 'Menyesuaikan Diri di Kota Baru',
    situation: 'Ceritakan pengalaman pindah kota: alasan, kesulitan awal, dan cara mengatasinya.',
    questions: [
      ['لِمَاذَا انْتَقَلْتَ إِلَى هَذِهِ الْمَدِينَةِ؟', 'Limaadzantaqalta ilaa haadzihil-madiinah?', 'Mengapa kamu pindah ke kota ini?'],
      ['مَا أَصْعَبُ شَيْءٍ وَاجَهْتَهُ فِي الْبِدَايَةِ؟', 'Maa ash‘abu syay’in waajahtahu fil-bidaayah?', 'Apa hal tersulit di awal?'],
      ['كَيْفَ تَغَلَّبْتَ عَلَى ذَلِكَ؟', 'Kayfa taghallabta ‘alaa dzaalik?', 'Bagaimana kamu mengatasinya?'],
    ],
    replies: [
      ['انْتَقَلْتُ لِأَنَّنِي حَصَلْتُ عَلَى مِنْحَةٍ دِرَاسِيَّةٍ.', 'Intaqaltu li’annanii hashaltu ‘alaa minhatin diraasiyyah.', 'Aku pindah karena mendapat beasiswa.'],
      ['كَانَ فَهْمُ اللَّهْجَةِ الْمَحَلِّيَّةِ صَعْبًا.', 'Kaana fahmul-lahjatil-mahalliyyati sha‘baa.', 'Memahami dialek setempat itu sulit.'],
      ['تَعَرَّفْتُ عَلَى جِيرَانِي وَتَدَرَّبْتُ مَعَهُمْ.', 'Ta‘arraftu ‘alaa jiiraanii wa tadarrabtu ma‘ahum.', 'Aku berkenalan dengan tetangga dan berlatih bersama mereka.'],
    ],
  },
  {
    id: 'pola-hidup-sehat', level: 'B1', title: 'Membangun Pola Hidup Sehat',
    situation: 'Temanmu sering begadang. Ceritakan kebiasaanmu, beri alasan, dan sarankan perubahan kecil.',
    questions: [
      ['أَنَا أَسْهَرُ كَثِيرًا وَأَشْعُرُ بِالتَّعَبِ. مَا رَأْيُكَ؟', 'Ana asharu katsiiran wa asy‘uru bit-ta‘ab. Maa ra’yuk?', 'Aku sering begadang dan lelah. Menurutmu bagaimana?'],
      ['كَيْفَ تُحَافِظُ أَنْتَ عَلَى صِحَّتِكَ؟', 'Kayfa tuhaafizhu anta ‘alaa shihhatik?', 'Bagaimana kamu menjaga kesehatan?'],
      ['بِأَيِّ عَادَةٍ صَغِيرَةٍ أَبْدَأُ؟', 'Bi’ayyi ‘aadatin shaghiiratin abda’?', 'Kebiasaan kecil apa yang sebaiknya kumulai?'],
    ],
    replies: [
      ['قِلَّةُ النَّوْمِ تُؤَثِّرُ فِي التَّرْكِيزِ.', 'Qillatun-nawmi tu’atstsiru fit-tarkiiz.', 'Kurang tidur memengaruhi konsentrasi.'],
      ['أَمْشِي كُلَّ صَبَاحٍ وَأَشْرَبُ مَاءً كَافِيًا.', 'Amsyii kulla shabaahin wa asyrabu maa’an kaafiyaa.', 'Aku berjalan tiap pagi dan cukup minum.'],
      ['أَغْلِقْ هَاتِفَكَ قَبْلَ النَّوْمِ بِنِصْفِ سَاعَةٍ.', 'Aghliq haatifaka qablan-nawmi binishfi saa‘ah.', 'Matikan ponsel setengah jam sebelum tidur.'],
    ],
  },
  {
    id: 'kerja-sukarela', level: 'B1', title: 'Pengalaman Menjadi Relawan',
    situation: 'Ceritakan kegiatan sosial yang pernah atau ingin kamu ikuti, peranmu, dan pelajarannya.',
    questions: [
      ['هَلْ شَارَكْتَ فِي عَمَلٍ تَطَوُّعِيٍّ؟', 'Hal syaarakta fii ‘amalin tathawwu‘iyy?', 'Pernah ikut kegiatan sukarela?'],
      ['مَا كَانَ دَوْرُكَ فِيهِ؟', 'Maa kaana dawruka fiih?', 'Apa peranmu di sana?'],
      ['مَاذَا تَعَلَّمْتَ مِنْ هَذِهِ التَّجْرِبَةِ؟', 'Maadzaa ta‘allamta min haadzihit-tajribah?', 'Apa yang kamu pelajari dari pengalaman itu?'],
    ],
    replies: [
      ['شَارَكْتُ فِي تَوْزِيعِ الطَّعَامِ فِي رَمَضَانَ.', 'Syaaraktu fii tawzii‘ith-tha‘aami fii Ramadhaan.', 'Aku ikut membagikan makanan di Ramadan.'],
      ['كُنْتُ أُنَظِّمُ الْمُتَطَوِّعِينَ.', 'Kuntu unazhzhimul-mutathawwi‘iin.', 'Aku bertugas mengatur para relawan.'],
      ['تَعَلَّمْتُ أَنَّ التَّعَاوُنَ يُسَهِّلُ الْعَمَلَ.', 'Ta‘allamtu annat-ta‘aawuna yusahhilul-‘amal.', 'Aku belajar bahwa kerja sama mempermudah pekerjaan.'],
    ],
  },
  {
    id: 'tugas-kelompok', level: 'B1', title: 'Membagi Tugas Kelompok',
    situation: 'Kelompokmu punya presentasi minggu depan. Usulkan pembagian tugas, alasan, dan jadwal latihan.',
    category: 'akademik',
    questions: [
      ['عِنْدَنَا عَرْضٌ الْأُسْبُوعَ الْقَادِمَ. كَيْفَ نَبْدَأُ؟', '‘Indanaa ‘ardhunil-usbuu‘al-qaadim. Kayfa nabda’?', 'Kita presentasi pekan depan. Mulai bagaimana?'],
      ['أَيَّ جُزْءٍ تُرِيدُ أَنْ تُعِدَّهُ وَلِمَاذَا؟', 'Ayya juz’in turiidu an tu‘iddahu wa limaadzaa?', 'Bagian mana yang ingin kamu siapkan dan mengapa?'],
      ['مَاذَا نَفْعَلُ إِذَا تَأَخَّرَ أَحَدُنَا؟', 'Maadzaa naf‘alu idzaa ta’akhkhara ahadunaa?', 'Bagaimana jika salah satu dari kita terlambat?'],
    ],
    replies: [
      ['لِنُقَسِّمِ الْمَوْضُوعَ إِلَى ثَلَاثَةِ أَجْزَاءٍ.', 'Linuqassimil-mawdhuu‘a ilaa tsalaatsati ajzaa’.', 'Mari bagi topiknya menjadi tiga bagian.'],
      ['سَأُعِدُّ الْمُقَدِّمَةَ لِأَنَّنِي قَرَأْتُ عَنْهَا.', 'Sa’u‘iddul-muqaddimata li’annanii qara’tu ‘anhaa.', 'Aku siapkan pendahuluan karena sudah membacanya.'],
      ['نُسَاعِدُهُ وَنُعَدِّلُ الْجَدْوَلَ.', 'Nusaa‘iduhu wa nu‘addilul-jadwal.', 'Kita bantu dia dan sesuaikan jadwal.'],
    ],
  },
  {
    id: 'masakan-tradisional', level: 'B1', title: 'Memperkenalkan Makanan Daerah',
    situation: 'Teman Arab ingin mengenal makanan daerahmu. Jelaskan nama, cara penyajian, dan kenangan terkait.',
    questions: [
      ['مَا أَشْهَرُ طَعَامٍ فِي مِنْطَقَتِكَ؟', 'Maa asyharu tha‘aamin fii minthaqatik?', 'Apa makanan paling terkenal di daerahmu?'],
      ['مَتَى يُقَدَّمُ عَادَةً؟', 'Mataa yuqaddamu ‘aadah?', 'Kapan biasanya disajikan?'],
      ['مَا الذِّكْرَى الَّتِي تَرْبِطُكَ بِهِ؟', 'Madz-dzikral-latii tarbithuka bih?', 'Kenangan apa yang menghubungkanmu dengannya?'],
    ],
    replies: [
      ['أَشْهَرُ طَعَامٍ عِنْدَنَا الرَّنْدَانْغُ.', 'Asyharu tha‘aamin ‘indanar-Randaangh.', 'Makanan paling terkenal di tempat kami rendang.'],
      ['يُقَدَّمُ فِي الْأَعْيَادِ وَالْأَعْرَاسِ.', 'Yuqaddamu fil-a‘yaadi wal-a‘raas.', 'Disajikan saat hari raya dan pernikahan.'],
      ['كَانَتْ أُمِّي تَطْبُخُهُ كُلَّ عِيدٍ.', 'Kaanat ummii tathbukhuhu kulla ‘iid.', 'Ibuku memasaknya setiap lebaran.'],
    ],
  },
  {
    id: 'salah-kirim', level: 'B1', title: 'Barang Belanja Online Keliru',
    situation: 'Barang yang datang berbeda dari pesanan. Jelaskan masalah, bukti, dan penyelesaian yang kamu inginkan.',
    questions: [
      ['خِدْمَةُ الْعُمَلَاءِ، كَيْفَ أُسَاعِدُكَ؟', 'Khidmatul-‘umalaa’, kayfa usaa‘iduk?', 'Layanan pelanggan, ada yang bisa dibantu?'],
      ['هَلْ عِنْدَكَ مَا يُثْبِتُ ذَلِكَ؟', 'Hal ‘indaka maa yutsbitu dzaalik?', 'Punya bukti tentang itu?'],
      ['مَا الْحَلُّ الَّذِي تُفَضِّلُهُ؟', 'Mal-hallul-ladzii tufadhdhiluh?', 'Solusi apa yang kamu inginkan?'],
    ],
    replies: [
      ['طَلَبْتُ حِذَاءً أَسْوَدَ لَكِنْ وَصَلَنِي حِذَاءٌ بُنِّيٌّ.', 'Thalabtu hidzaa’an aswada laakin washalanii hidzaa’un bunniyy.', 'Aku pesan sepatu hitam tetapi yang datang cokelat.'],
      ['نَعَمْ، عِنْدِي صُورَةٌ وَرَقْمُ الطَّلَبِ.', 'Na‘am, ‘indii shuuratun wa raqmuth-thalab.', 'Ya, ada foto dan nomor pesanan.'],
      ['أُرِيدُ اسْتِبْدَالَهُ دُونَ رُسُومٍ إِضَافِيَّةٍ.', 'Uriidustibdaalahu duuna rusuumin idhaafiyyah.', 'Aku ingin menukarnya tanpa biaya tambahan.'],
    ],
  },
  {
    id: 'cita-cita', level: 'B1', title: 'Rencana Lima Tahun',
    situation: 'Ceritakan cita-citamu, langkah yang sudah dilakukan, dan hambatan yang mungkin muncul.',
    category: 'bisnis',
    questions: [
      ['أَيْنَ تَرَى نَفْسَكَ بَعْدَ خَمْسِ سَنَوَاتٍ؟', 'Ayna taraa nafsaka ba‘da khamsi sanawaat?', 'Kamu melihat dirimu di mana lima tahun lagi?'],
      ['مَاذَا فَعَلْتَ حَتَّى الْآنَ لِتَحْقِيقِ ذَلِكَ؟', 'Maadzaa fa‘alta hattal-aana litahqiiqi dzaalik?', 'Apa yang sudah kamu lakukan untuk mewujudkannya?'],
      ['مَا الْعَقَبَةُ الَّتِي تَتَوَقَّعُهَا؟', 'Mal-‘aqabatul-latii tatawaqqa‘uhaa?', 'Hambatan apa yang kamu perkirakan?'],
    ],
    replies: [
      ['أَتَمَنَّى أَنْ أَعْمَلَ مُتَرْجِمًا.', 'Atamannaa an a‘mala mutarjimaa.', 'Aku berharap bekerja sebagai penerjemah.'],
      ['بَدَأْتُ أَقْرَأُ وَأُتَرْجِمُ نُصُوصًا قَصِيرَةً.', 'Bada’tu aqra’u wa utarjimu nushuushan qashiirah.', 'Aku mulai membaca dan menerjemahkan teks pendek.'],
      ['قَدْ يَكُونُ الْوَقْتُ ضَيِّقًا، لِذَلِكَ أُنَظِّمُهُ.', 'Qad yakuunul-waqtu dhayyiqaa, lidzaalika unazhzhimuh.', 'Waktu mungkin sempit, jadi aku mengaturnya.'],
    ],
  },
  {
    id: 'lingkungan-rumah', level: 'B1', title: 'Masalah Sampah di Lingkungan',
    situation: 'Kamu berbicara dengan ketua warga. Jelaskan masalah sampah, dampaknya, dan usulan bersama.',
    questions: [
      ['مَا الْمُشْكِلَةُ الَّتِي تُلَاحِظُهَا فِي حَيِّنَا؟', 'Mal-musykilatul-latii tulaahizhuhaa fii hayyinaa?', 'Masalah apa yang kamu lihat di lingkungan kita?'],
      ['كَيْفَ تُؤَثِّرُ فِي السُّكَّانِ؟', 'Kayfa tu’atstsiru fis-sukkaan?', 'Bagaimana dampaknya pada warga?'],
      ['مَاذَا يُمْكِنُ لِكُلِّ بَيْتٍ أَنْ يَفْعَلَ؟', 'Maadzaa yumkinu likulli baytin an yaf‘al?', 'Apa yang bisa dilakukan tiap rumah?'],
    ],
    replies: [
      ['تَتَرَاكَمُ النُّفَايَاتُ قُرْبَ الْمَدْرَسَةِ.', 'Tataraakamun-nufaayaatu qurbal-madrasah.', 'Sampah menumpuk di dekat sekolah.'],
      ['تَنْتَشِرُ الرَّوَائِحُ الْكَرِيهَةُ وَالْحَشَرَاتُ.', 'Tantasyirur-rawaa’ihul-kariihatu wal-hasyaraat.', 'Bau tak sedap dan serangga menyebar.'],
      ['يَفْرِزُ كُلُّ بَيْتٍ نُفَايَاتِهِ.', 'Yafrizu kullu baytin nufaayaatih.', 'Tiap rumah memilah sampahnya.'],
    ],
  },
  {
    id: 'pesta-pernikahan', level: 'B1', title: 'Cerita Menghadiri Pernikahan',
    situation: 'Ceritakan pernikahan yang pernah kamu hadiri: suasana, adat, dan bagian yang berkesan.',
    questions: [
      ['سَمِعْتُ أَنَّكَ حَضَرْتَ حَفْلَ زِفَافٍ. كَيْفَ كَانَ؟', 'Sami‘tu annaka hadharta hafla zifaaf. Kayfa kaan?', 'Kudengar kamu menghadiri pernikahan. Bagaimana?'],
      ['مَا الْعَادَاتُ الَّتِي لَفَتَتِ انْتِبَاهَكَ؟', 'Mal-‘aadaatul-latii lafatatintibaahak?', 'Adat apa yang menarik perhatianmu?'],
      ['مَاذَا قُلْتَ لِلْعَرُوسَيْنِ؟', 'Maadzaa qulta lil-‘aruusayn?', 'Apa yang kamu ucapkan kepada pengantin?'],
    ],
    replies: [
      ['كَانَ الْحَفْلُ بَسِيطًا وَمُبْهِجًا.', 'Kaanal-haflu basiithan wa mubhijaa.', 'Acaranya sederhana dan meriah.'],
      ['أَعْجَبَنِي تَقْدِيمُ الْعَرُوسَيْنِ الِاحْتِرَامَ لِوَالِدَيْهِمَا.', 'A‘jabanii taqdiimul-‘aruusaynil-ihtiraama liwaalidayhimaa.', 'Aku terkesan saat pengantin menghormati orang tua mereka.'],
      ['قُلْتُ: بَارَكَ اللَّهُ لَكُمَا.', 'Qultu: baarakallaahu lakumaa.', 'Aku berkata: semoga Allah memberkahi kalian berdua.'],
    ],
  },
  {
    id: 'belajar-mandiri', level: 'B1', title: 'Strategi Menghafal Kosakata',
    situation: 'Adik kelas kesulitan menghafal. Bagikan cara belajarmu, alasannya, dan contoh jadwal.',
    category: 'akademik',
    questions: [
      ['أَنْسَى الْكَلِمَاتِ بِسُرْعَةٍ. مَاذَا أَفْعَلُ؟', 'Ansal-kalimaati bisur‘ah. Maadzaa af‘al?', 'Aku cepat lupa kosakata. Harus bagaimana?'],
      ['مَا الطَّرِيقَةُ الَّتِي نَجَحَتْ مَعَكَ؟', 'Math-thariiqatul-latii najahat ma‘ak?', 'Cara apa yang berhasil untukmu?'],
      ['كَمْ دَقِيقَةً تَنْصَحُنِي أَنْ أُرَاجِعَ؟', 'Kam daqiiqatan tanshahunii an uraaji‘?', 'Berapa menit kamu sarankan untuk mengulang?'],
    ],
    replies: [
      ['اِسْتَعْمِلِ الْكَلِمَةَ فِي جُمْلَةٍ مِنْ حَيَاتِكَ.', 'Ista‘milil-kalimata fii jumlatin min hayaatik.', 'Pakai kata itu dalam kalimat dari hidupmu.'],
      ['أُرَاجِعُ بِالْبِطَاقَاتِ عَلَى فَتَرَاتٍ.', 'Uraaji‘u bil-bithaaqaati ‘alaa fataraat.', 'Aku mengulang dengan kartu secara berjarak.'],
      ['خَمْسَ عَشْرَةَ دَقِيقَةً يَوْمِيًّا تَكْفِي.', 'Khamsa ‘asyrata daqiiqatan yawmiyyan takfii.', 'Lima belas menit sehari sudah cukup.'],
    ],
  },
  {
    id: 'kemacetan', level: 'B1', title: 'Terlambat karena Macet',
    situation: 'Kamu terlambat ke pertemuan. Minta maaf, jelaskan sebab, dan tawarkan cara mengganti waktu.',
    category: 'bisnis',
    questions: [
      ['تَأَخَّرْتَ نِصْفَ سَاعَةٍ. مَا الَّذِي حَدَثَ؟', 'Ta’akhkharta nishfa saa‘ah. Mal-ladzii hadats?', 'Kamu terlambat setengah jam. Apa yang terjadi?'],
      ['لِمَاذَا لَمْ تُخْبِرْنَا مُبَكِّرًا؟', 'Limaadzaa lam tukhbirnaa mubakkiraa?', 'Mengapa tidak mengabari lebih awal?'],
      ['كَيْفَ سَتَتَجَنَّبُ ذَلِكَ فِي الْمَرَّةِ الْقَادِمَةِ؟', 'Kayfa satatajannabu dzaalika fil-marratil-qaadimah?', 'Bagaimana menghindarinya lain kali?'],
    ],
    replies: [
      ['أَعْتَذِرُ، كَانَ الطَّرِيقُ مُزْدَحِمًا بِسَبَبِ حَادِثٍ.', 'A‘tadzir, kaanath-thariiqu muzdahiman bisababi haadits.', 'Maaf, jalan macet karena kecelakaan.'],
      ['نَفِدَتْ بَطَّارِيَّةُ هَاتِفِي.', 'Nafidat baththaariyyatu haatifii.', 'Baterai ponselku habis.'],
      ['سَأَخْرُجُ مُبَكِّرًا وَأَشْحَنُ هَاتِفِي.', 'Sa’akhruju mubakkiran wa asyhanu haatifii.', 'Aku akan berangkat lebih awal dan mengisi daya.'],
    ],
  },

  // ───────────── B2 ─────────────
  {
    id: 'kerja-jarak-jauh', level: 'B2', title: 'Kerja Jarak Jauh atau di Kantor?',
    situation: 'Atasan meminta pendapat soal kebijakan kerja. Bandingkan dua pilihan dan usulkan aturan yang adil.',
    category: 'bisnis',
    questions: [
      ['نُفَكِّرُ فِي الْعَمَلِ عَنْ بُعْدٍ. مَا مَوْقِفُكَ؟', 'Nufakkiru fil-‘amali ‘an bu‘d. Maa mawqifuk?', 'Kami memikirkan kerja jarak jauh. Apa sikapmu?'],
      ['كَيْفَ نَقِيسُ الْإِنْتَاجِيَّةَ دُونَ مُرَاقَبَةٍ مُفْرِطَةٍ؟', 'Kayfa naqiisul-intaajiyyata duuna muraaqabatin mufrithah?', 'Bagaimana mengukur produktivitas tanpa pengawasan berlebihan?'],
      ['مَاذَا عَنِ الْمُوَظَّفِينَ الْجُدُدِ؟', 'Maadzaa ‘anil-muwazhzhafiinal-judud?', 'Bagaimana dengan karyawan baru?'],
    ],
    replies: [
      ['أُؤَيِّدُ نِظَامًا مُخْتَلِطًا يَجْمَعُ بَيْنَ الْمَرُونَةِ وَالتَّعَاوُنِ.', 'U’ayyidu nizhaaman mukhtalithan yajma‘u baynal-maruunati wat-ta‘aawun.', 'Aku mendukung sistem campuran yang luwes dan kolaboratif.'],
      ['نَقِيسُهَا بِالنَّتَائِجِ لَا بِسَاعَاتِ الْجُلُوسِ.', 'Naqiisuhaa bin-nataa’iji laa bisaa‘aatil-juluus.', 'Kita ukur dari hasil, bukan jam duduk.'],
      ['يَحْتَاجُونَ إِلَى مُرَافَقَةٍ مُبَاشِرَةٍ فِي الْبِدَايَةِ.', 'Yahtaajuuna ilaa muraafaqatin mubaasyiratin fil-bidaayah.', 'Mereka perlu pendampingan langsung di awal.'],
    ],
  },
  {
    id: 'presentasi-produk', level: 'B2', title: 'Menawarkan Produk kepada Investor',
    situation: 'Kamu memperkenalkan produk halal kepada calon investor. Jelaskan masalah, keunggulan, dan risikonya.',
    category: 'bisnis',
    questions: [
      ['مَا الْمُشْكِلَةُ الَّتِي يَحُلُّهَا مُنْتَجُكَ؟', 'Mal-musykilatul-latii yahulluhaa muntajuk?', 'Masalah apa yang diselesaikan produkmu?'],
      ['مَا الَّذِي يُمَيِّزُهُ عَنِ الْمُنَافِسِينَ؟', 'Mal-ladzii yumayyizuhu ‘anil-munaafisiin?', 'Apa yang membedakannya dari pesaing?'],
      ['مَا أَكْبَرُ الْمَخَاطِرِ وَكَيْفَ تُدِيرُهَا؟', 'Maa akbarul-makhaathiri wa kayfa tudiiruhaa?', 'Apa risiko terbesar dan bagaimana mengelolanya?'],
    ],
    replies: [
      ['يُسَاعِدُ مُنْتَجُنَا الْأُسَرَ عَلَى تَوْفِيرِ الْوَقْتِ.', 'Yusaa‘idu muntajunal-usara ‘alaa tawfiiril-waqt.', 'Produk kami membantu keluarga menghemat waktu.'],
      ['يَتَمَيَّزُ بِالْجَوْدَةِ وَشَفَافِيَّةِ الْمَصْدَرِ.', 'Yatamayyazu bil-jawdati wa syafaafiyyatil-mashdar.', 'Keunggulannya mutu dan asal yang transparan.'],
      ['نَبْدَأُ بِسُوقٍ صَغِيرَةٍ لِتَقْلِيلِ الْخَسَارَةِ.', 'Nabda’u bisuuqin shaghiiratin litaqliilil-khasaarah.', 'Kami mulai di pasar kecil untuk menekan kerugian.'],
    ],
  },
  {
    id: 'bahasa-daerah', level: 'B2', title: 'Melestarikan Bahasa Daerah',
    situation: 'Forum pemuda membahas bahasa daerah yang makin jarang dipakai. Sampaikan pandangan dan solusi.',
    category: 'akademik',
    questions: [
      ['لِمَاذَا يَتَرَاجَعُ اسْتِعْمَالُ اللُّغَاتِ الْمَحَلِّيَّةِ؟', 'Limaadzaa yataraaja‘usti‘maalul-lughaatil-mahalliyyah?', 'Mengapa pemakaian bahasa daerah menurun?'],
      ['هَلْ يَتَعَارَضُ ذَلِكَ مَعَ تَعَلُّمِ اللُّغَاتِ الْعَالَمِيَّةِ؟', 'Hal yata‘aaradhu dzaalika ma‘a ta‘allumil-lughaatil-‘aalamiyyah?', 'Apakah itu bertentangan dengan belajar bahasa dunia?'],
      ['مَا دَوْرُ الْأُسْرَةِ وَالْمَدْرَسَةِ؟', 'Maa dawrul-usrati wal-madrasah?', 'Apa peran keluarga dan sekolah?'],
    ],
    replies: [
      ['يَظُنُّ بَعْضُ الشَّبَابِ أَنَّهَا أَقَلُّ نَفْعًا.', 'Yazhunnu ba‘dhusy-syabaabi annahaa aqallu naf‘aa.', 'Sebagian pemuda mengira bahasa itu kurang bermanfaat.'],
      ['لَا تَعَارُضَ؛ فَالتَّعَدُّدُ اللُّغَوِيُّ ثَرْوَةٌ.', 'Laa ta‘aarudh; fat-ta‘addudul-lughawiyyu tsarwah.', 'Tidak bertentangan; keragaman bahasa adalah kekayaan.'],
      ['تَبْدَأُ الْحِمَايَةُ بِالْحَدِيثِ فِي الْبَيْتِ.', 'Tabda’ul-himaayatu bil-hadiitsi fil-bayt.', 'Pelestarian dimulai dengan berbicara di rumah.'],
    ],
  },
  {
    id: 'belanja-impulsif', level: 'B2', title: 'Literasi Keuangan Anak Muda',
    situation: 'Tutor memandu siniar tentang keuangan. Bahas kebiasaan belanja, sebabnya, dan cara mengendalikannya.',
    questions: [
      ['لِمَاذَا يَقَعُ الشَّبَابُ فِي الشِّرَاءِ الِانْدِفَاعِيِّ؟', 'Limaadzaa yaqa‘usy-syabaabu fisy-syiraa’il-indifaa‘iyy?', 'Mengapa anak muda terjebak belanja impulsif?'],
      ['هَلْ تَقَعُ الْمَسْؤُولِيَّةُ عَلَى الْإِعْلَانَاتِ وَحْدَهَا؟', 'Hal taqa‘ul-mas’uuliyyatu ‘alal-i‘laanaati wahdahaa?', 'Apakah tanggung jawabnya hanya pada iklan?'],
      ['مَا الْخُطَّةُ الَّتِي تَقْتَرِحُهَا لِلِادِّخَارِ؟', 'Mal-khuththatul-latii taqtarihuhaa lil-iddikhaar?', 'Rencana menabung apa yang kamu usulkan?'],
    ],
    replies: [
      ['تُشَجِّعُ الْعُرُوضُ الْمُؤَقَّتَةُ عَلَى قَرَارَاتٍ سَرِيعَةٍ.', 'Tusyajji‘ul-‘uruudhul-mu’aqqatatu ‘alaa qaraaraatin sarii‘ah.', 'Promo terbatas mendorong keputusan terburu-buru.'],
      ['لَا، فَلِلْفَرْدِ دَوْرٌ فِي ضَبْطِ رَغَبَاتِهِ.', 'Laa, falil-fardi dawrun fii dhabthi raghabaatih.', 'Tidak, individu juga berperan mengendalikan keinginannya.'],
      ['أَقْتَرِحُ ادِّخَارَ جُزْءٍ مِنَ الدَّخْلِ أَوَّلًا.', 'Aqtarihud-dikhaara juz’in minad-dakhli awwalaa.', 'Aku usulkan menyisihkan tabungan terlebih dahulu.'],
    ],
  },
  {
    id: 'transportasi-publik', level: 'B2', title: 'Debat Kebijakan Transportasi Kota',
    situation: 'Kamu diundang ke dengar pendapat publik. Nilai rencana pembatasan kendaraan pribadi.',
    questions: [
      ['هَلْ تُؤَيِّدُ تَقْيِيدَ السَّيَّارَاتِ الْخَاصَّةِ فِي وَسَطِ الْمَدِينَةِ؟', 'Hal tu’ayyidu taqyiidas-sayyaaraatil-khaashshati fii wasathil-madiinah?', 'Setuju membatasi mobil pribadi di pusat kota?'],
      ['مَنْ سَيَتَضَرَّرُ مِنْ هَذَا الْقَرَارِ؟', 'Man sayatadharraru min haadzal-qaraar?', 'Siapa yang akan dirugikan keputusan ini?'],
      ['مَا الشَّرْطُ الَّذِي يَجِبُ تَوْفِيرُهُ قَبْلَ التَّطْبِيقِ؟', 'Masy-syarthul-ladzii yajibu tawfiiruhu qablat-tathbiiq?', 'Syarat apa yang harus dipenuhi sebelum diterapkan?'],
    ],
    replies: [
      ['أُؤَيِّدُهُ بِشَرْطِ تَوْفِيرِ بَدِيلٍ مَقْبُولٍ.', 'U’ayyiduhu bisyarthi tawfiiri badiilin maqbuul.', 'Aku setuju asalkan ada alternatif yang layak.'],
      ['قَدْ يَتَضَرَّرُ أَصْحَابُ الدَّخْلِ الْمَحْدُودِ.', 'Qad yatadharraru ash-haabud-dakhlil-mahduud.', 'Warga berpenghasilan terbatas bisa dirugikan.'],
      ['يَجِبُ تَحْسِينُ الْحَافِلَاتِ وَتَخْفِيضُ الْأُجْرَةِ.', 'Yajibu tahsiinul-haafilaati wa takhfiidhul-ujrah.', 'Bus harus diperbaiki dan tarifnya diturunkan.'],
    ],
  },
  {
    id: 'evaluasi-kinerja', level: 'B2', title: 'Sesi Evaluasi Kinerja',
    situation: 'Atasan memberi masukan atas pekerjaanmu. Tanggapi kritik dengan profesional dan susun rencana perbaikan.',
    category: 'bisnis',
    questions: [
      ['لَاحَظْنَا تَأَخُّرًا فِي تَقَارِيرِكَ. كَيْفَ تَرَى ذَلِكَ؟', 'Laahazhnaa ta’akhkhuran fii taqaariirik. Kayfa taraa dzaalik?', 'Kami melihat laporanmu terlambat. Bagaimana menurutmu?'],
      ['مَا الدَّعْمُ الَّذِي تَحْتَاجُ إِلَيْهِ؟', 'Mad-da‘mul-ladzii tahtaaju ilayh?', 'Dukungan apa yang kamu butuhkan?'],
      ['كَيْفَ سَنَعْرِفُ أَنَّ أَدَاءَكَ تَحَسَّنَ؟', 'Kayfa sana‘rifu anna adaa’aka tahassan?', 'Bagaimana kita tahu kinerjamu membaik?'],
    ],
    replies: [
      ['أَتَفَهَّمُ الْمُلَاحَظَةَ وَأَتَحَمَّلُ مَسْؤُولِيَّتِي.', 'Atafahhamul-mulaahazhata wa atahammalu mas’uuliyyatii.', 'Aku memahami masukan itu dan bertanggung jawab.'],
      ['يُفِيدُنِي تَحْدِيدُ الْأَوْلَوِيَّاتِ كُلَّ أُسْبُوعٍ.', 'Yufiidunii tahdiidul-awlawiyyaati kulla usbuu‘.', 'Penetapan prioritas mingguan akan membantuku.'],
      ['لِنُرَاجِعْ مَوَاعِيدَ التَّسْلِيمِ بَعْدَ شَهْرٍ.', 'Linuraaji‘ mawaa‘iidat-tasliimi ba‘da syahr.', 'Mari tinjau ketepatan pengumpulan sebulan lagi.'],
    ],
  },
  {
    id: 'kecanduan-gawai', level: 'B2', title: 'Anak & Penggunaan Gawai',
    situation: 'Orang tua meminta saran tentang anak yang sulit lepas dari gawai. Timbang larangan dan pendampingan.',
    questions: [
      ['اِبْنِي لَا يَتْرُكُ الْهَاتِفَ. هَلْ أَمْنَعُهُ تَمَامًا؟', 'Ibnii laa yatrukul-haatif. Hal amna‘uhu tamaamaa?', 'Anakku tak lepas dari ponsel. Kularang total saja?'],
      ['كَيْفَ نُمَيِّزُ الِاسْتِعْمَالَ النَّافِعَ مِنَ الضَّارِّ؟', 'Kayfa numayyizul-isti‘maalan-naafi‘a minadh-dhaarr?', 'Bagaimana membedakan pemakaian bermanfaat dan merugikan?'],
      ['مَاذَا لَوْ كَانَ الْوَالِدَانِ مَشْغُولَيْنِ؟', 'Maadzaa law kaanal-waalidaani masyghuulayn?', 'Bagaimana jika orang tua sibuk?'],
    ],
    replies: [
      ['الْمَنْعُ الْمُطْلَقُ قَدْ يَزِيدُ التَّعَلُّقَ.', 'Al-man‘ul-muthlaqu qad yaziidut-ta‘alluq.', 'Larangan total bisa menambah keterikatan.'],
      ['نَنْظُرُ إِلَى أَثَرِهِ فِي النَّوْمِ وَالدِّرَاسَةِ.', 'Nanzhuru ilaa atsarihi fin-nawmi wad-diraasah.', 'Kita lihat dampaknya pada tidur dan belajar.'],
      ['يَكْفِي الِاتِّفَاقُ عَلَى أَوْقَاتٍ خَالِيَةٍ مِنَ الْأَجْهِزَةِ.', 'Yakfil-ittifaaqu ‘alaa awqaatin khaaliyatin minal-ajhizah.', 'Cukup sepakati waktu bebas gawai.'],
    ],
  },
  {
    id: 'haji-umrah-digital', level: 'B2', title: 'Layanan Digital untuk Jamaah',
    situation: 'Penyelenggara perjalanan meminta masukan tentang aplikasi jamaah. Nilai manfaat dan kendalanya.',
    category: 'umrah',
    questions: [
      ['مَا الْخِدْمَةُ الَّتِي يَحْتَاجُهَا الْمُعْتَمِرُ فِي التَّطْبِيقِ؟', 'Mal-khidmatul-latii yahtaajuhal-mu‘tamiru fit-tathbiiq?', 'Layanan apa yang dibutuhkan jamaah di aplikasi?'],
      ['كَيْفَ نُسَاعِدُ كِبَارَ السِّنِّ عَلَى اسْتِعْمَالِهِ؟', 'Kayfa nusaa‘idu kibaaras-sinni ‘alasti‘maalih?', 'Bagaimana membantu lansia memakainya?'],
      ['مَاذَا عَنْ حِمَايَةِ الْبَيَانَاتِ الشَّخْصِيَّةِ؟', 'Maadzaa ‘an himaayatil-bayaanaatisy-syakhshiyyah?', 'Bagaimana dengan perlindungan data pribadi?'],
    ],
    replies: [
      ['خَرِيطَةٌ وَتَنْبِيهَاتٌ بِمَوَاعِيدِ الْمَجْمُوعَةِ.', 'Khariithatun wa tanbiihaatun bimawaa‘iidil-majmuu‘ah.', 'Peta dan pengingat jadwal rombongan.'],
      ['نُبَسِّطُ الْوَاجِهَةَ وَنُعَيِّنُ مُرَافِقًا.', 'Nubassithul-waajihata wa nu‘ayyinu muraafiqaa.', 'Kita sederhanakan tampilan dan tunjuk pendamping.'],
      ['لَا نَجْمَعُ إِلَّا مَا تَدْعُو إِلَيْهِ الْحَاجَةُ.', 'Laa najma‘u illaa maa tad‘uu ilayhil-haajah.', 'Kita hanya mengumpulkan yang memang diperlukan.'],
    ],
  },
  {
    id: 'membaca-di-era-digital', level: 'B2', title: 'Masa Depan Membaca Buku',
    situation: 'Klub literasi membahas buku cetak dan layar. Sampaikan pendapat beserta bukti dari pengalaman.',
    category: 'akademik',
    questions: [
      ['هَلْ سَيَخْتَفِي الْكِتَابُ الْوَرَقِيُّ؟', 'Hal sayakhtafil-kitaabul-waraqiyy?', 'Apakah buku cetak akan hilang?'],
      ['أَيُّهُمَا يُعِينُكَ عَلَى الْفَهْمِ الْعَمِيقِ؟', 'Ayyuhumaa yu‘iinuka ‘alal-fahmil-‘amiiq?', 'Mana yang membantumu memahami lebih dalam?'],
      ['كَيْفَ نُحَبِّبُ الْقِرَاءَةَ إِلَى الْجِيلِ الْجَدِيدِ؟', 'Kayfa nuhabbibul-qiraa’ata ilal-jiilil-jadiid?', 'Bagaimana membuat generasi baru suka membaca?'],
    ],
    replies: [
      ['لَا أَظُنُّ؛ فَلِكُلِّ وَسِيلَةٍ قُرَّاؤُهَا.', 'Laa azhunn; falikulli wasiilatin qurraa’uhaa.', 'Kurasa tidak; tiap media punya pembacanya.'],
      ['أُرَكِّزُ أَكْثَرَ فِي الْوَرَقِ لِقِلَّةِ الْمُلْهِيَاتِ.', 'Urakkizu aktsara fil-waraqi liqillatil-mulhiyaat.', 'Aku lebih fokus di kertas karena minim gangguan.'],
      ['نَتْرُكُ لَهُمْ حُرِّيَّةَ اخْتِيَارِ مَا يُحِبُّونَ.', 'Natruku lahum hurriyyatakhtiyaari maa yuhibbuun.', 'Kita beri mereka kebebasan memilih bacaan kesukaan.'],
    ],
  },
  {
    id: 'layanan-kesehatan', level: 'B2', title: 'Antrean Panjang di Klinik',
    situation: 'Kamu mewakili pasien berbicara dengan manajer klinik. Sampaikan keluhan berbasis fakta dan solusi.',
    questions: [
      ['بَلَغَنَا أَنَّ الْمَرْضَى غَيْرُ رَاضِينَ. مَا الَّذِي يَحْدُثُ؟', 'Balaghanaa annal-mardhaa ghayru raadhiin. Mal-ladzii yahduts?', 'Kami dengar pasien tidak puas. Apa yang terjadi?'],
      ['مَعَ ذَلِكَ، عَدَدُ الْأَطِبَّاءِ مَحْدُودٌ. مَاذَا تَقْتَرِحُ؟', 'Ma‘a dzaalik, ‘adadul-athibbaa’i mahduud. Maadzaa taqtarih?', 'Meski begitu, jumlah dokter terbatas. Apa usulmu?'],
      ['كَيْفَ نُرَتِّبُ أَوْلَوِيَّةَ الْحَالَاتِ؟', 'Kayfa nurattibu awlawiyyatal-haalaat?', 'Bagaimana menentukan prioritas kasus?'],
    ],
    replies: [
      ['يَنْتَظِرُ بَعْضُ الْمَرْضَى أَكْثَرَ مِنْ سَاعَتَيْنِ.', 'Yantazhiru ba‘dhul-mardhaa aktsara min saa‘atayn.', 'Sebagian pasien menunggu lebih dari dua jam.'],
      ['يُمْكِنُ حَجْزُ الْمَوَاعِيدِ إِلِكْتْرُونِيًّا.', 'Yumkinu hajzul-mawaa‘iidi iliktruuniyyaa.', 'Janji temu bisa dipesan secara daring.'],
      ['تُقَدَّمُ الْحَالَاتُ الطَّارِئَةُ وَيُبَلَّغُ الْآخَرُونَ.', 'Tuqaddamul-haalaatuth-thaari’atu wa yuballaghul-aakharuun.', 'Kasus darurat didahulukan dan yang lain diberi tahu.'],
    ],
  },
  {
    id: 'jurusan-kuliah', level: 'B2', title: 'Memilih Jurusan: Minat atau Peluang?',
    situation: 'Adikmu bingung memilih jurusan. Bandingkan minat dan peluang kerja lalu bantu menyusun kriteria.',
    category: 'akademik',
    questions: [
      ['أَأَخْتَارُ مَا أُحِبُّ أَمْ مَا يَطْلُبُهُ سُوقُ الْعَمَلِ؟', 'A’akhtaaru maa uhibbu am maa yathlubuhu suuqul-‘amal?', 'Kupilih yang kusuka atau yang dicari pasar kerja?'],
      ['وَالِدَايَ يُرِيدَانِ غَيْرَ مَا أُرِيدُ. كَيْفَ أُحَاوِرُهُمَا؟', 'Waalidaaya yuriidaani ghayra maa uriid. Kayfa uhaawiruhumaa?', 'Orang tuaku ingin lain. Bagaimana mendialogkannya?'],
      ['مَا الْمَعَايِيرُ الَّتِي أَبْنِي عَلَيْهَا قَرَارِي؟', 'Mal-ma‘aayiirul-latii abnii ‘alayhaa qaraarii?', 'Kriteria apa untuk dasar keputusanku?'],
    ],
    replies: [
      ['حَاوِلْ أَنْ تَجْمَعَ بَيْنَ الْمَيْلِ وَالْحَاجَةِ.', 'Haawil an tajma‘a baynal-mayli wal-haajah.', 'Cobalah memadukan minat dan kebutuhan.'],
      ['اِعْرِضْ عَلَيْهِمَا خُطَّةً وَاضِحَةً وَاسْتَمِعْ إِلَيْهِمَا.', 'I‘ridh ‘alayhimaa khuththatan waadhihatan wastami‘ ilayhimaa.', 'Sampaikan rencana yang jelas dan dengarkan mereka.'],
      ['اُنْظُرْ إِلَى قُدْرَاتِكَ وَمَجَالَاتِ التَّطَوُّرِ.', 'Unzhur ilaa qudraatika wa majaalaatit-tathawwur.', 'Lihat kemampuanmu dan ruang berkembangnya.'],
    ],
  },
  {
    id: 'konflik-tetangga', level: 'B2', title: 'Menyampaikan Keberatan pada Tetangga',
    situation: 'Renovasi tetangga mengganggu hingga malam. Sampaikan keberatan tanpa merusak hubungan.',
    questions: [
      ['أَهْلًا جَارَنَا، هَلْ هُنَاكَ مُشْكِلَةٌ؟', 'Ahlan jaaranaa, hal hunaaka musykilah?', 'Halo Tetangga, ada masalah?'],
      ['لَكِنَّنَا مُضْطَرُّونَ إِلَى إِنْهَاءِ الْعَمَلِ قَرِيبًا. مَا الْحَلُّ؟', 'Laakinnanaa mudhtharruuna ilaa inhaa’il-‘amali qariibaa. Mal-hall?', 'Tapi kami harus segera selesai. Apa solusinya?'],
      ['كَيْفَ نَتَوَاصَلُ إِذَا تَكَرَّرَ الْأَمْرُ؟', 'Kayfa natawaashalu idzaa takarraral-amr?', 'Bagaimana kita berkomunikasi jika terulang?'],
    ],
    replies: [
      ['أَعْتَذِرُ عَنِ الْإِزْعَاجِ، لَكِنَّ الضَّجِيجَ يَمْنَعُ أَطْفَالِي مِنَ النَّوْمِ.', 'A‘tadziru ‘anil-iz‘aaj, laakinnadh-dhajiija yamna‘u athfaalii minan-nawm.', 'Maaf mengganggu, tapi suara bising membuat anakku sulit tidur.'],
      ['هَلْ يُمْكِنُ إِيقَافُ الْعَمَلِ بَعْدَ الثَّامِنَةِ؟', 'Hal yumkinu iiqaaful-‘amali ba‘dats-tsaaminah?', 'Bisakah pekerjaan dihentikan setelah pukul delapan?'],
      ['لِنَتَبَادَلْ رَقْمَيِ الْهَاتِفِ وَنَتَفَاهَمْ مُبَاشَرَةً.', 'Linatabaadal raqmayil-haatifi wa natafaaham mubaasyarah.', 'Mari bertukar nomor dan bicara langsung.'],
    ],
  },
  {
    id: 'wakaf-produktif', level: 'B2', title: 'Mengelola Wakaf Produktif',
    situation: 'Pengurus masjid membahas pemanfaatan tanah wakaf. Usulkan program, pengawasan, dan ukuran manfaat.',
    category: 'bisnis',
    questions: [
      ['عِنْدَنَا أَرْضُ وَقْفٍ غَيْرُ مُسْتَغَلَّةٍ. مَاذَا تَقْتَرِحُ؟', '‘Indanaa ardhu waqfin ghayru mustaghallah. Maadzaa taqtarih?', 'Ada tanah wakaf menganggur. Apa usulmu?'],
      ['كَيْفَ نَضْمَنُ الشَّفَافِيَّةَ فِي إِدَارَتِهَا؟', 'Kayfa nadhmanusy-syafaafiyyata fii idaaratihaa?', 'Bagaimana menjamin transparansi pengelolaannya?'],
      ['مَا مِقْيَاسُ نَجَاحِ الْمَشْرُوعِ؟', 'Maa miqyaasu najaahil-masyruu‘?', 'Apa ukuran keberhasilan proyek?'],
    ],
    replies: [
      ['أَقْتَرِحُ إِنْشَاءَ مَرْكَزِ تَدْرِيبٍ يَدُرُّ دَخْلًا.', 'Aqtarihu insyaa’a markazi tadriibin yadurru dakhlaa.', 'Aku usulkan pusat pelatihan yang menghasilkan pemasukan.'],
      ['نَنْشُرُ تَقْرِيرًا مَالِيًّا دَوْرِيًّا.', 'Nansyuru taqriiran maaliyyan dawriyyaa.', 'Kita terbitkan laporan keuangan berkala.'],
      ['بِعَدَدِ الْمُسْتَفِيدِينَ وَاسْتِدَامَةِ الدَّخْلِ.', 'Bi‘adadil-mustafiidiina wastidaamatid-dakhl.', 'Dari jumlah penerima manfaat dan keberlanjutan pemasukan.'],
    ],
  },

  // ───────────── C1 ─────────────
  {
    id: 'bahasa-dan-identitas', level: 'C1', title: 'Bahasa, Pikiran & Identitas',
    situation: 'Kamu menjadi narasumber seminar. Uji klaim bahwa bahasa menentukan cara berpikir.',
    category: 'akademik',
    questions: [
      ['إِلَى أَيِّ مَدًى تُشَكِّلُ اللُّغَةُ طَرِيقَةَ تَفْكِيرِنَا؟', 'Ilaa ayyi madan tusyakkilul-lughatu thariiqata tafkiirinaa?', 'Sejauh mana bahasa membentuk cara berpikir?'],
      ['كَيْفَ تَرُدُّ عَلَى مَنْ يَعُدُّ اللُّغَةَ مُجَرَّدَ أَدَاةٍ؟', 'Kayfa taruddu ‘alaa man ya‘uddul-lughata mujarrada adaah?', 'Bagaimana menanggapi yang menganggap bahasa sekadar alat?'],
      ['مَا أَثَرُ ذَلِكَ فِي سِيَاسَاتِ التَّعْلِيمِ؟', 'Maa atsaru dzaalika fii siyaasaatit-ta‘liim?', 'Apa dampaknya bagi kebijakan pendidikan?'],
    ],
    replies: [
      ['تُؤَثِّرُ اللُّغَةُ فِي الِانْتِبَاهِ دُونَ أَنْ تَحْبِسَ الْفِكْرَ.', 'Tu’atstsirul-lughatu fil-intibaahi duuna an tahbisal-fikr.', 'Bahasa memengaruhi perhatian tanpa memenjarakan pikiran.'],
      ['هِيَ أَدَاةٌ وَوِعَاءٌ لِلذَّاكِرَةِ فِي آنٍ وَاحِدٍ.', 'Hiya adaatun wa wi‘aa’un lidz-dzaakirati fii aanin waahid.', 'Ia alat sekaligus wadah ingatan.'],
      ['يَنْبَغِي أَنْ يُبْنَى التَّعَدُّدُ لَا أَنْ يُسْتَبْدَلَ لِسَانٌ بِآخَرَ.', 'Yanbaghii an yubnat-ta‘addudu laa an yustabdala lisaanun bi’aakhar.', 'Yang dibangun kemajemukan, bukan mengganti satu bahasa dengan lain.'],
    ],
  },
  {
    id: 'ekonomi-syariah', level: 'C1', title: 'Menilai Praktik Ekonomi Syariah',
    situation: 'Panel ekonomi membahas jarak antara prinsip dan praktik. Berikan analisis kritis yang seimbang.',
    category: 'bisnis',
    questions: [
      ['هَلْ تُحَقِّقُ الْمَصَارِفُ الْإِسْلَامِيَّةُ مَقَاصِدَهَا؟', 'Hal tuhaqqiqul-mashaariful-islaamiyyatu maqaashidahaa?', 'Apakah bank syariah mencapai tujuannya?'],
      ['كَيْفَ نُمَيِّزُ بَيْنَ الِالْتِزَامِ الشَّكْلِيِّ وَالْجَوْهَرِيِّ؟', 'Kayfa numayyizu baynal-iltizaamisy-syakliyyi wal-jawhariyy?', 'Bagaimana membedakan kepatuhan formal dan substansial?'],
      ['مَا الْإِصْلَاحُ الَّذِي تَرَاهُ مُمْكِنًا؟', 'Mal-ishlaahul-ladzii taraahu mumkinaa?', 'Perbaikan apa yang menurutmu mungkin?'],
    ],
    replies: [
      ['تَحَقَّقَ بَعْضُهَا، غَيْرَ أَنَّ الْأَثَرَ الِاجْتِمَاعِيَّ مَا زَالَ مَحْدُودًا.', 'Tahaqqaqa ba‘dhuhaa, ghayra annal-atsaral-ijtimaa‘iyya maa zaala mahduudaa.', 'Sebagian tercapai, namun dampak sosialnya masih terbatas.'],
      ['بِالنَّظَرِ فِي تَوْزِيعِ الْمَخَاطِرِ لَا فِي أَسْمَاءِ الْعُقُودِ.', 'Binnazhari fii tawzii‘il-makhaathiri laa fii asmaa’il-‘uquud.', 'Dengan melihat pembagian risiko, bukan nama akadnya.'],
      ['تَوْسِيعُ صِيَغِ الْمُشَارَكَةِ مَعَ رَقَابَةٍ مُسْتَقِلَّةٍ.', 'Tawsii‘u shiyaghil-musyaarakati ma‘a raqaabatin mustaqillah.', 'Memperluas skema bagi hasil dengan pengawasan independen.'],
    ],
  },
  {
    id: 'sejarah-penerjemahan', level: 'C1', title: 'Gerakan Penerjemahan & Peradaban',
    situation: 'Kamu berdiskusi dengan sejarawan tentang gerakan penerjemahan era Abbasiyah dan relevansinya kini.',
    category: 'akademik',
    questions: [
      ['مَا الَّذِي جَعَلَ حَرَكَةَ التَّرْجَمَةِ فِي الْعَصْرِ الْعَبَّاسِيِّ مُثْمِرَةً؟', 'Mal-ladzii ja‘ala harakatat-tarjamati fil-‘ashril-‘abbaasiyyi mutsmirah?', 'Apa yang membuat penerjemahan era Abbasiyah berbuah?'],
      ['هَلْ كَانَتْ نَقْلًا فَحَسْبُ أَمْ إِبْدَاعًا أَيْضًا؟', 'Hal kaanat naqlan fahasbu am ibdaa‘an aydhaa?', 'Hanya pemindahan atau juga kreasi?'],
      ['كَيْفَ نَسْتَفِيدُ مِنْهَا دُونَ تَمْجِيدٍ أَعْمَى لِلْمَاضِي؟', 'Kayfa nastafiidu minhaa duuna tamjiidin a‘maa lil-maadhii?', 'Bagaimana mengambil pelajaran tanpa mengagungkan masa lalu secara buta?'],
    ],
    replies: [
      ['اِجْتَمَعَ لَهَا الدَّعْمُ السِّيَاسِيُّ وَالْفُضُولُ الْعِلْمِيُّ.', 'Ijtama‘a lahad-da‘mus-siyaasiyyu wal-fudhuulul-‘ilmiyy.', 'Ia didukung politik dan rasa ingin tahu ilmiah.'],
      ['تَجَاوَزَ الْعُلَمَاءُ النَّقْلَ إِلَى النَّقْدِ وَالْإِضَافَةِ.', 'Tajaawazal-‘ulamaa’un-naqla ilan-naqdi wal-idhaafah.', 'Para ilmuwan melampaui alih bahasa menuju kritik dan tambahan.'],
      ['نَدْرُسُ شُرُوطَ نَجَاحِهَا بَدَلَ الِاكْتِفَاءِ بِالْفَخْرِ.', 'Nadrusu syuruutha najaahihaa badalal-iktifaa’i bil-fakhr.', 'Kita pelajari syarat keberhasilannya, bukan sekadar berbangga.'],
    ],
  },
  {
    id: 'kebebasan-pers', level: 'C1', title: 'Kebebasan Pers & Tanggung Jawab',
    situation: 'Dalam debat ilmiah, rumuskan batas antara hak publik untuk tahu dan perlindungan privasi.',
    category: 'akademik',
    questions: [
      ['مَتَى يُسَوِّغُ الصَّالِحُ الْعَامُّ نَشْرَ مَعْلُومَةٍ خَاصَّةٍ؟', 'Mataa yusawwighush-shaalihul-‘aammu nasyra ma‘luumatin khaashshah?', 'Kapan kepentingan umum membenarkan penerbitan info pribadi?'],
      ['مَنْ يُحَدِّدُ هَذَا الصَّالِحَ، وَكَيْفَ نَمْنَعُ التَّعَسُّفَ؟', 'Man yuhaddidu haadzash-shaalih, wa kayfa namna‘ut-ta‘assuf?', 'Siapa yang menentukannya, dan bagaimana mencegah penyalahgunaan?'],
      ['كَيْفَ يَتَحَمَّلُ الْإِعْلَامُ مَسْؤُولِيَّةَ خَطَئِهِ؟', 'Kayfa yatahammalul-i‘laamu mas’uuliyyata khatha’ih?', 'Bagaimana media bertanggung jawab atas kesalahannya?'],
    ],
    replies: [
      ['حِينَ تَتَّصِلُ الْمَعْلُومَةُ بِالْمَنْصِبِ لَا بِالشَّخْصِ.', 'Hiina tattashilul-ma‘luumatu bil-manshibi laa bisy-syakhsh.', 'Ketika info itu terkait jabatan, bukan pribadi.'],
      ['بِمَعَايِيرَ مُعْلَنَةٍ وَقَضَاءٍ مُسْتَقِلٍّ.', 'Bima‘aayiira mu‘lanatin wa qadhaa’in mustaqill.', 'Dengan kriteria terbuka dan peradilan independen.'],
      ['بِتَصْحِيحٍ ظَاهِرٍ يُوَازِي الْخَطَأَ فِي الِانْتِشَارِ.', 'Bitashhiihin zhaahirin yuwaazil-khatha’a fil-intisyaar.', 'Dengan ralat yang tampak setara jangkauannya.'],
    ],
  },
  {
    id: 'perubahan-iklim', level: 'C1', title: 'Keadilan dalam Krisis Iklim',
    situation: 'Kamu delegasi konferensi iklim. Bela pembagian tanggung jawab yang adil dan jawab keberatan.',
    category: 'akademik',
    questions: [
      ['هَلْ تَتَحَمَّلُ الدُّوَلُ النَّامِيَةُ الْمَسْؤُولِيَّةَ نَفْسَهَا؟', 'Hal tatahammalud-duwalun-naamiyatul-mas’uuliyyata nafsahaa?', 'Apakah negara berkembang menanggung tanggung jawab sama?'],
      ['قَدْ يُقَالُ إِنَّ ذَلِكَ ذَرِيعَةٌ لِلتَّأْجِيلِ. مَا جَوَابُكَ؟', 'Qad yuqaalu inna dzaalika dzarii‘atun lit-ta’jiil. Maa jawaabuk?', 'Mungkin disebut dalih menunda. Apa jawabmu?'],
      ['مَا الْآلِيَّةُ الَّتِي تَجْعَلُ التَّعَهُّدَاتِ مُلْزِمَةً؟', 'Mal-aaliyyatul-latii taj‘alut-ta‘ahhudaati mulzimah?', 'Mekanisme apa agar janji jadi mengikat?'],
    ],
    replies: [
      ['الْمَسْؤُولِيَّةُ مُشْتَرَكَةٌ لَكِنَّهَا مُتَفَاوِتَةٌ.', 'Al-mas’uuliyyatu musytarakatun laakinnahaa mutafaawitah.', 'Tanggung jawabnya bersama namun berbeda bobot.'],
      ['التَّفَاوُتُ لَا يُعْفِي أَحَدًا مِنَ الْبَدْءِ الْآنَ.', 'At-tafaawutu laa yu‘fii ahadan minal-bad’il-aan.', 'Perbedaan itu tidak membebaskan siapa pun dari memulai sekarang.'],
      ['تَقَارِيرُ قَابِلَةٌ لِلتَّحَقُّقِ وَتَمْوِيلٌ مَشْرُوطٌ.', 'Taqaariiru qaabilatun lit-tahaqquqi wa tamwiilun masyruuth.', 'Laporan yang dapat diverifikasi dan pendanaan bersyarat.'],
    ],
  },
  {
    id: 'sastra-arab', level: 'C1', title: 'Membaca Puisi Arab secara Kritis',
    situation: 'Kamu berada di halaqah sastra. Tafsirkan citraan puisi dan pertahankan pembacaanmu.',
    category: 'akademik',
    questions: [
      ['مَا وَظِيفَةُ الْوُقُوفِ عَلَى الْأَطْلَالِ فِي الْقَصِيدَةِ الْجَاهِلِيَّةِ؟', 'Maa wazhiifatul-wuquufi ‘alal-athlaali fil-qashiidatil-jaahiliyyah?', 'Apa fungsi meratapi puing dalam kasidah Jahiliyah?'],
      ['هَلْ يَجُوزُ أَنْ نَقْرَأَهَا بِأَدَوَاتٍ نَقْدِيَّةٍ حَدِيثَةٍ؟', 'Hal yajuuzu an naqra’ahaa bi’adawaatin naqdiyyatin hadiitsah?', 'Bolehkah membacanya dengan perangkat kritik modern?'],
      ['مَا الَّذِي يَضِيعُ عِنْدَ تَرْجَمَةِ الشِّعْرِ؟', 'Mal-ladzii yadhii‘u ‘inda tarjamatisy-syi‘r?', 'Apa yang hilang saat puisi diterjemahkan?'],
    ],
    replies: [
      ['يَفْتَتِحُ الْقَصِيدَةَ بِسُؤَالِ الزَّمَنِ وَالْفَقْدِ.', 'Yaftatihul-qashiidata bisu’aaliz-zamani wal-faqd.', 'Ia membuka kasidah dengan pertanyaan waktu dan kehilangan.'],
      ['نَعَمْ، بِشَرْطِ أَلَّا نَفْرِضَ عَلَى النَّصِّ مَا لَيْسَ فِيهِ.', 'Na‘am, bisyarthi allaa nafridha ‘alan-nashshi maa laysa fiih.', 'Ya, asal tidak memaksakan yang tak ada dalam teks.'],
      ['يَضِيعُ الْوَزْنُ وَكَثِيرٌ مِنْ ظِلَالِ الْأَلْفَاظِ.', 'Yadhii‘ul-waznu wa katsiirun min zhilaalil-alfaazh.', 'Irama dan banyak nuansa kata yang hilang.'],
    ],
  },
  {
    id: 'kebijakan-pendidikan', level: 'C1', title: 'Menguji Kebijakan Ujian Nasional',
    situation: 'Kamu penasihat kementerian. Evaluasi ujian standar beserta bukti yang dibutuhkan sebelum memutuskan.',
    category: 'akademik',
    questions: [
      ['هَلْ يَقِيسُ الِاخْتِبَارُ الْمُوَحَّدُ جَوْدَةَ التَّعْلِيمِ حَقًّا؟', 'Hal yaqiisul-ikhtibaarul-muwahhadu jawdatat-ta‘liimi haqqaa?', 'Apakah ujian standar benar mengukur mutu pendidikan?'],
      ['مَا الْآثَارُ غَيْرُ الْمَقْصُودَةِ الَّتِي تَخْشَاهَا؟', 'Mal-aatsaaru ghayrul-maqshuudatil-latii takhsyaahaa?', 'Dampak tak disengaja apa yang kamu khawatirkan?'],
      ['كَيْفَ تَعْرِضُ تَوْصِيَتَكَ عَلَى صَانِعِ الْقَرَارِ؟', 'Kayfa ta‘ridhu tawshiyataka ‘alaa shaani‘il-qaraar?', 'Bagaimana kamu menyampaikan rekomendasi pada pengambil keputusan?'],
    ],
    replies: [
      ['يَقِيسُ جَانِبًا مِنْهَا وَيُغْفِلُ جَوَانِبَ أُخْرَى.', 'Yaqiisu jaaniban minhaa wa yughfilu jawaaniba ukhraa.', 'Ia mengukur satu sisi dan mengabaikan sisi lain.'],
      ['أَنْ يَنْحَصِرَ التَّدْرِيسُ فِيمَا يُخْتَبَرُ فَقَطْ.', 'An yanhashirat-tadriisu fiimaa yukhtabaru faqath.', 'Pengajaran menyempit hanya pada yang diujikan.'],
      ['أُوصِي بِتَجْرِبَةٍ مَحْدُودَةٍ تُقَيَّمُ قَبْلَ التَّعْمِيمِ.', 'Uushii bitajribatin mahduudatin tuqayyamu qablat-ta‘miim.', 'Aku merekomendasikan uji coba terbatas sebelum diperluas.'],
    ],
  },
  {
    id: 'negosiasi-kemitraan', level: 'C1', title: 'Merundingkan Kemitraan Lintas Negara',
    situation: 'Kamu memimpin delegasi lembaga pendidikan. Rundingkan hak, kewajiban, dan klausul keluar.',
    category: 'bisnis',
    questions: [
      ['نَرْغَبُ فِي الشَّرَاكَةِ. مَا أَوْلَوِيَّاتُكُمْ؟', 'Narghabu fisy-syaraakah. Maa awlawiyyaatukum?', 'Kami ingin bermitra. Apa prioritas Anda?'],
      ['نَشْتَرِطُ الْإِشْرَافَ الْكَامِلَ عَلَى الْمَنَاهِجِ. هَلْ تَقْبَلُونَ؟', 'Nasytarithul-isyraafal-kaamila ‘alal-manaahij. Hal taqbaluun?', 'Kami mensyaratkan kendali penuh kurikulum. Anda terima?'],
      ['مَاذَا يَحْدُثُ لَوْ أَخَلَّ أَحَدُ الطَّرَفَيْنِ بِالْتِزَامِهِ؟', 'Maadzaa yahdutsu law akhalla ahaduth-tharafayni biltizaamih?', 'Bagaimana jika salah satu pihak melanggar komitmen?'],
    ],
    replies: [
      ['تَتَمَثَّلُ أَوْلَوِيَّتُنَا فِي تَبَادُلِ الْخِبْرَاتِ لَا فِي الِاسْمِ.', 'Tatamatstsalu awlawiyyatunaa fii tabaadulil-khibraati laa fil-ism.', 'Prioritas kami pertukaran keahlian, bukan sekadar nama.'],
      ['نَقْتَرِحُ لَجْنَةً مُشْتَرَكَةً بَدَلًا مِنَ الْإِشْرَافِ الْمُنْفَرِدِ.', 'Naqtarihu lajnatan musytarakatan badalan minal-isyraafil-munfarid.', 'Kami usulkan komite bersama, bukan kendali sepihak.'],
      ['يُمْنَحُ مُهْلَةً لِلتَّصْحِيحِ قَبْلَ فَسْخِ الْعَقْدِ.', 'Yumnahu muhlatan lit-tashhiihi qabla faskhil-‘aqd.', 'Diberi tenggang memperbaiki sebelum kontrak diputus.'],
    ],
  },
  {
    id: 'sains-dan-agama', level: 'C1', title: 'Dialog Ilmu Pengetahuan & Iman',
    situation: 'Moderator memintamu menjelaskan hubungan sains dan iman dengan membedakan ranah dan metodenya.',
    category: 'akademik',
    questions: [
      ['هَلِ الْعَلَاقَةُ بَيْنَ الْعِلْمِ وَالْإِيمَانِ صِرَاعٌ بِالضَّرُورَةِ؟', 'Halil-‘alaaqatu baynal-‘ilmi wal-iimaani shiraa‘un bidh-dharuurah?', 'Apakah sains dan iman pasti berkonflik?'],
      ['كَيْفَ تُمَيِّزُ بَيْنَ حُدُودِ كُلٍّ مِنْهُمَا؟', 'Kayfa tumayyizu bayna huduudi kullin minhumaa?', 'Bagaimana membedakan batas masing-masing?'],
      ['مَا خَطَرُ تَحْمِيلِ النُّصُوصِ نَظَرِيَّاتٍ مُتَغَيِّرَةً؟', 'Maa khatharu tahmiilin-nushuushi nazhariyyaatin mutaghayyirah?', 'Apa bahaya membebankan teori yang berubah pada teks suci?'],
    ],
    replies: [
      ['لَيْسَ بِالضَّرُورَةِ؛ فَلِكُلٍّ سُؤَالُهُ وَمَنْهَجُهُ.', 'Laysa bidh-dharuurah; falikullin su’aaluhu wa manhajuh.', 'Tidak harus; masing-masing punya pertanyaan dan metode.'],
      ['يَبْحَثُ الْعِلْمُ فِي الْكَيْفِيَّةِ، وَيُعْنَى الْإِيمَانُ بِالْغَايَةِ.', 'Yabhatsul-‘ilmu fil-kayfiyyah, wa yu‘nal-iimaanu bil-ghaayah.', 'Sains meneliti bagaimana, iman memperhatikan tujuan.'],
      ['قَدْ يَبْدُو النَّصُّ خَاطِئًا إِذَا سَقَطَتِ النَّظَرِيَّةُ.', 'Qad yabdun-nashshu khaathi’an idzaa saqathatin-nazhariyyah.', 'Teks bisa tampak keliru bila teorinya gugur.'],
    ],
  },
  {
    id: 'krisis-komunikasi', level: 'C1', title: 'Konferensi Pers saat Krisis',
    situation: 'Kamu juru bicara lembaga setelah kebocoran data hipotetis. Jawab wartawan secara jujur dan terukur.',
    category: 'bisnis',
    questions: [
      ['هَلْ تَعْتَرِفُونَ بِتَسَرُّبِ بَيَانَاتِ الطُّلَّابِ؟', 'Hal ta‘tarifuuna bitasarrubi bayaanaatith-thullaab?', 'Apakah Anda mengakui kebocoran data siswa?'],
      ['لِمَاذَا تَأَخَّرْتُمْ فِي الْإِعْلَانِ؟', 'Limaadzaa ta’akhkhartum fil-i‘laan?', 'Mengapa terlambat mengumumkannya?'],
      ['مَا الَّذِي تَضْمَنُونَهُ لِلْمُتَضَرِّرِينَ؟', 'Mal-ladzii tadhmanuunahu lil-mutadharririin?', 'Apa jaminan Anda bagi yang terdampak?'],
    ],
    replies: [
      ['نَعَمْ، رَصَدْنَا اخْتِرَاقًا وَمَا زَالَ التَّحْقِيقُ جَارِيًا.', 'Na‘am, rashadnakhtiraaqan wa maa zaalat-tahqiiqu jaariyaa.', 'Ya, kami mendeteksi peretasan dan penyelidikan berjalan.'],
      ['أَرَدْنَا التَّثَبُّتَ، وَكَانَ عَلَيْنَا أَنْ نُبَلِّغَ أَسْرَعَ.', 'Aradnat-tatsabbut, wa kaana ‘alaynaa an nuballigha asra‘.', 'Kami ingin memastikan dulu, dan seharusnya lebih cepat memberi tahu.'],
      ['سَنُخْطِرُ كُلَّ مُتَضَرِّرٍ وَنُقَدِّمُ لَهُ الْمُسَاعَدَةَ.', 'Sanukhthiru kulla mutadharririn wa nuqaddimu lahul-musaa‘adah.', 'Kami akan memberi tahu dan membantu setiap yang terdampak.'],
    ],
  },
  {
    id: 'kota-masa-depan', level: 'C1', title: 'Merancang Kota yang Manusiawi',
    situation: 'Forum perencana kota menguji konsep kota pintar. Timbang efisiensi, privasi, dan keterjangkauan.',
    category: 'bisnis',
    questions: [
      ['مَا الَّذِي يَجْعَلُ الْمَدِينَةَ ذَكِيَّةً حَقًّا؟', 'Mal-ladzii yaj‘alul-madiinata dzakiyyatan haqqaa?', 'Apa yang membuat kota sungguh cerdas?'],
      ['أَلَا تُهَدِّدُ كَثْرَةُ الْمُسْتَشْعِرَاتِ خُصُوصِيَّةَ النَّاسِ؟', 'Alaa tuhaddidu katsratul-mustasy‘iraati khushuushiyyatan-naas?', 'Bukankah banyak sensor mengancam privasi?'],
      ['كَيْفَ لَا يُقْصَى الْفُقَرَاءُ مِنْ هَذَا التَّحَوُّلِ؟', 'Kayfa laa yuqshal-fuqaraa’u min haadzat-tahawwul?', 'Bagaimana agar warga miskin tidak tersingkir?'],
    ],
    replies: [
      ['قُدْرَتُهَا عَلَى خِدْمَةِ الْإِنْسَانِ لَا كَثْرَةُ أَجْهِزَتِهَا.', 'Qudratuhaa ‘alaa khidmatil-insaani laa katsratu ajhizatihaa.', 'Kemampuannya melayani manusia, bukan banyaknya alat.'],
      ['بَلَى، مَا لَمْ تُقَيَّدْ أَغْرَاضُ الْجَمْعِ وَمُدَّةُ الْحِفْظِ.', 'Balaa, maa lam tuqayyad aghraadhul-jam‘i wa muddatul-hifzh.', 'Ya, kecuali tujuan pengumpulan dan masa simpan dibatasi.'],
      ['بِإِبْقَاءِ خِدْمَاتٍ غَيْرِ رَقْمِيَّةٍ وَإِسْكَانٍ مَيْسُورٍ.', 'Bi’ibqaa’i khidmaatin ghayri raqmiyyatin wa iskaanin maysuur.', 'Dengan mempertahankan layanan nondigital dan hunian terjangkau.'],
    ],
  },
  {
    id: 'ikhtilaf-fikih', level: 'C1', title: 'Adab Menyikapi Perbedaan Ijtihad',
    situation: 'Di majelis diskusi, jelaskan cara menyikapi perbedaan pendapat ulama tanpa meremehkan dalil.',
    category: 'akademik',
    questions: [
      ['لِمَاذَا يَخْتَلِفُ الْعُلَمَاءُ مَعَ أَنَّ الْمَصْدَرَ وَاحِدٌ؟', 'Limaadzaa yakhtaliful-‘ulamaa’u ma‘a annal-mashdara waahid?', 'Mengapa ulama berbeda padahal sumbernya satu?'],
      ['هَلْ كُلُّ خِلَافٍ مُعْتَبَرٌ؟', 'Hal kullu khilaafin mu‘tabar?', 'Apakah semua perbedaan bisa diterima?'],
      ['كَيْفَ نَمْنَعُ الْخِلَافَ مِنْ أَنْ يَصِيرَ خُصُومَةً؟', 'Kayfa namna‘ul-khilaafa min an yashiira khushuumah?', 'Bagaimana mencegah perbedaan menjadi permusuhan?'],
    ],
    replies: [
      ['لِتَفَاوُتِ الْأَفْهَامِ وَثُبُوتِ الْأَدِلَّةِ وَدَلَالَتِهَا.', 'Litafaawutil-afhaami wa tsubuutil-adillati wa dalaalatihaa.', 'Karena beda pemahaman, kesahihan, dan petunjuk dalil.'],
      ['لَا؛ يُعْتَبَرُ مَا قَامَ عَلَى أُصُولٍ مُعْتَمَدَةٍ.', 'Laa; yu‘tabaru maa qaama ‘alaa ushuulin mu‘tamadah.', 'Tidak; yang diakui ialah yang berdiri di atas kaidah yang sah.'],
      ['بِإِحْسَانِ الظَّنِّ وَمُنَاقَشَةِ الدَّلِيلِ لَا الْأَشْخَاصِ.', 'Bi’ihsaaniz-zhanni wa munaaqasyatid-daliili laal-asykhaash.', 'Dengan berbaik sangka dan membahas dalil, bukan orangnya.'],
    ],
  },
  {
    id: 'wawancara-beasiswa', level: 'C1', title: 'Wawancara Beasiswa Doktoral',
    situation: 'Kamu menghadapi panel beasiswa. Jelaskan motivasi, rencana riset, dan dampak bagi masyarakat.',
    category: 'bisnis',
    questions: [
      ['لِمَاذَا تَسْتَحِقُّ هَذِهِ الْمِنْحَةَ دُونَ غَيْرِكَ؟', 'Limaadzaa tastahiqqu haadzihil-minhata duuna ghayrik?', 'Mengapa kamu layak mendapat beasiswa ini?'],
      ['مَاذَا لَوْ تَعَثَّرَ مَشْرُوعُكَ فِي السَّنَةِ الْأُولَى؟', 'Maadzaa law ta‘atstsara masyruu‘uka fis-sanatil-uulaa?', 'Bagaimana jika risetmu tersendat di tahun pertama?'],
      ['كَيْفَ سَيَنْتَفِعُ مُجْتَمَعُكَ بِبَحْثِكَ؟', 'Kayfa sayantafi‘u mujtama‘uka bibahtsik?', 'Bagaimana masyarakatmu memperoleh manfaat dari risetmu?'],
    ],
    replies: [
      ['لَا أَدَّعِي التَّفَرُّدَ، لَكِنَّ خِبْرَتِي تَتَّصِلُ بِالْمَشْرُوعِ مُبَاشَرَةً.', 'Laa adda‘it-tafarrud, laakinna khibratii tattashilu bil-masyruu‘i mubaasyarah.', 'Aku tak mengaku satu-satunya, tetapi pengalamanku terkait langsung dengan proyek.'],
      ['وَضَعْتُ خُطَّةً بَدِيلَةً وَمَرَاحِلَ لِلْمُرَاجَعَةِ.', 'Wadha‘tu khuththatan badiilatan wa maraahila lil-muraaja‘ah.', 'Aku menyiapkan rencana cadangan dan tahap peninjauan.'],
      ['سَأُحَوِّلُ النَّتَائِجَ إِلَى مَوَادَّ يَنْتَفِعُ بِهَا الْمُعَلِّمُونَ.', 'Sa’uhawwilun-nataa’ija ilaa mawaadda yantafi‘u bihal-mu‘allimuun.', 'Aku akan mengubah temuan menjadi materi bagi para guru.'],
    ],
  },
]
