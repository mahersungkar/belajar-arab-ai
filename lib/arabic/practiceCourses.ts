import type { SpeakingLevel, SpeakingTopic, VocabHint } from './types'
import { MORE_COURSES } from './moreCourses'

type Phrase = [arab: string, latin: string, meaning: string]
export interface Course {
  id: string
  level: SpeakingLevel
  title: string
  situation: string
  category?: SpeakingTopic['category']
  questions: Phrase[]
  replies: Phrase[]
}
const hint = ([arab, latin, arti]: Phrase): VocabHint => ({ arab, latin, arti })

// Each case has its own opening, follow-up questions and language scaffolding.
// The same material is available as a conversation and an independent speaking drill.
const COURSES: Course[] = [
  {
    id: 'film-favorit', level: 'A1', title: 'Film Apa yang Kamu Suka?',
    situation: 'Kamu berkenalan dengan teman di klub film. Sebutkan jenis film, satu judul favorit, dan teman menontonmu. Jawab satu kalimat pendek setiap giliran.',
    questions: [
      ['أَهْلًا! أُحِبُّ الْأَفْلَامَ. مَا نَوْعُ الْأَفْلَامِ الَّذِي تُحِبُّهُ؟', 'Ahlan! Uhibbul-aflaam. Maa naw‘ul-aflaamil-ladzii tuhibbuh?', 'Halo! Aku suka film. Jenis film apa yang kamu suka?'],
      ['مَا اسْمُ فِلْمِكَ الْمُفَضَّلِ؟', 'Masmu filmikal-mufadhdhal?', 'Apa judul film favoritmu?'],
      ['مَعَ مَنْ تُشَاهِدُ الْأَفْلَامَ؟', 'Ma‘a man tusyaahidul-aflaam?', 'Dengan siapa kamu menonton film?'],
    ],
    replies: [
      ['أُحِبُّ أَفْلَامَ الْمُغَامَرَاتِ.', 'Uhibbu aflaamal-mughaamaraat.', 'Aku suka film petualangan.'],
      ['فِلْمِي الْمُفَضَّلُ هُوَ الْأَسَدُ الْمَلِكُ.', 'Filmiyal-mufadhdhalu huwal-asadul-malik.', 'Film favoritku The Lion King.'],
      ['أُشَاهِدُ الْأَفْلَامَ مَعَ أُسْرَتِي.', 'Usyaahidul-aflaama ma‘a usratii.', 'Aku menonton film bersama keluarga.'],
    ],
  },
  {
    id: 'sarapan', level: 'A1', title: 'Sarapan Bersama Teman',
    situation: 'Tutor menjadi teman sarapanmu. Sebutkan makanan dan minuman yang disukai, lalu tanyakan kesukaannya.',
    questions: [
      ['صَبَاحُ الْخَيْرِ! مَاذَا تَأْكُلُ فِي الْفَطُورِ؟', 'Shabaahul-khayr! Maadzaa ta’kulu fil-fathuur?', 'Selamat pagi! Apa yang kamu makan untuk sarapan?'],
      ['هَلْ تُحِبُّ الشَّايَ أَمِ الْحَلِيبَ؟', 'Hal tuhibbusy-syaaya amil-haliib?', 'Kamu suka teh atau susu?'],
      ['هَلْ عِنْدَكَ سُؤَالٌ لِي عَنِ الْفَطُورِ؟', 'Hal ‘indaka su’aalun lii ‘anil-fathuur?', 'Ada pertanyaan untukku tentang sarapan?'],
    ],
    replies: [
      ['آكُلُ الْخُبْزَ وَالْبَيْضَ.', 'Aakulul-khubza wal-baydh.', 'Aku makan roti dan telur.'],
      ['أُحِبُّ الْحَلِيبَ.', 'Uhibbul-haliib.', 'Aku suka susu.'],
      ['مَاذَا تُحِبُّ أَنْ تَأْكُلَ؟', 'Maadzaa tuhibbu an ta’kul?', 'Apa yang kamu suka makan?'],
    ],
  },
  {
    id: 'benda-kelas', level: 'A1', title: 'Meminjam Alat Tulis', category: 'akademik',
    situation: 'Kamu lupa membawa alat tulis. Tutor adalah teman sekelas. Minta pena, sebutkan warnanya, lalu ucapkan terima kasih.',
    questions: [
      ['أَهْلًا! هَلْ تَحْتَاجُ إِلَى قَلَمٍ؟', 'Ahlan! Hal tahtaaju ilaa qalam?', 'Halo! Kamu membutuhkan pena?'],
      ['أَتُرِيدُ قَلَمًا أَزْرَقَ أَمْ أَسْوَدَ؟', 'Aturiidu qalaman azraqa am aswad?', 'Mau pena biru atau hitam?'],
      ['تَفَضَّلْ، هَذَا الْقَلَمُ لَكَ. مَاذَا تَقُولُ؟', 'Tafadhdhal, haadzal-qalamu lak. Maadzaa taquul?', 'Silakan, pena ini untukmu. Apa yang kamu ucapkan?'],
    ],
    replies: [
      ['نَعَمْ، أَحْتَاجُ إِلَى قَلَمٍ.', 'Na‘am, ahtaaju ilaa qalam.', 'Ya, aku membutuhkan pena.'],
      ['أُرِيدُ قَلَمًا أَزْرَقَ.', 'Uriidu qalaman azraq.', 'Aku mau pena biru.'],
      ['شُكْرًا جَزِيلًا لَكَ.', 'Syukran jaziilan lak.', 'Terima kasih banyak.'],
    ],
  },
  {
    id: 'hewan-peliharaan', level: 'A1', title: 'Kenalan dengan Hewan Peliharaan',
    situation: 'Tutor mengajak bicara tentang hewan di rumah. Sebutkan jenis hewan, nama, dan warnanya. Boleh memakai hewan imajinasi.',
    questions: [
      ['عِنْدِي قِطَّةٌ. هَلْ عِنْدَكَ حَيَوَانٌ فِي الْبَيْتِ؟', '‘Indii qiththah. Hal ‘indaka hayawaanun fil-bayt?', 'Aku punya kucing. Kamu punya hewan di rumah?'],
      ['مَا اسْمُهُ؟', 'Maa ismuh?', 'Siapa namanya?'],
      ['مَا لَوْنُهُ؟', 'Maa lawnuh?', 'Apa warnanya?'],
    ],
    replies: [
      ['عِنْدِي قِطٌّ.', '‘Indii qithth.', 'Aku punya kucing jantan.'],
      ['اِسْمُهُ مِيمِي.', 'Ismuhu Miimii.', 'Namanya Mimi.'],
      ['لَوْنُهُ أَبْيَضُ.', 'Lawnuhu abyadh.', 'Warnanya putih.'],
    ],
  },
  {
    id: 'cuaca-hari-ini', level: 'A1', title: 'Cuaca & Rencana Sederhana',
    situation: 'Kamu hendak keluar rumah. Bicarakan cuaca, cuaca favorit, dan tujuan hari ini dengan temanmu.',
    questions: [
      ['كَيْفَ الْجَوُّ عِنْدَكَ الْيَوْمَ؟', 'Kayfal-jawwu ‘indakal-yawm?', 'Bagaimana cuaca di tempatmu hari ini?'],
      ['هَلْ تُحِبُّ الْجَوَّ الْبَارِدَ؟', 'Hal tuhibbul-jawwal-baarid?', 'Apakah kamu suka cuaca dingin?'],
      ['إِلَى أَيْنَ تَذْهَبُ الْيَوْمَ؟', 'Ilaa ayna tadzhabul-yawm?', 'Ke mana kamu pergi hari ini?'],
    ],
    replies: [
      ['الْجَوُّ حَارٌّ الْيَوْمَ.', 'Al-jawwu haarrun al-yawm.', 'Hari ini cuacanya panas.'],
      ['نَعَمْ، أُحِبُّ الْجَوَّ الْبَارِدَ.', 'Na‘am, uhibbul-jawwal-baarid.', 'Ya, aku suka cuaca dingin.'],
      ['أَذْهَبُ إِلَى الْحَدِيقَةِ.', 'Adzhabu ilal-hadiiqah.', 'Aku pergi ke taman.'],
    ],
  },
  {
    id: 'ajak-nonton', level: 'A2', title: 'Mengajak Teman Menonton',
    situation: 'Kamu dan tutor ingin menonton akhir pekan ini. Sepakati jenis film, jam, tempat, dan cara membeli tiket.',
    questions: [
      ['هَلْ نُشَاهِدُ فِلْمًا هَذَا الْمَسَاءَ؟ مَاذَا تَقْتَرِحُ؟', 'Hal nusyaahidu filman haadzal-masaa’? Maadzaa taqtarih?', 'Bagaimana kalau menonton malam ini? Apa usulmu?'],
      ['فِي أَيِّ سَاعَةٍ نَلْتَقِي؟', 'Fii ayyi saa‘atin naltaqii?', 'Jam berapa kita bertemu?'],
      ['أَيْنَ نَلْتَقِي قَبْلَ الْفِلْمِ؟', 'Ayna naltaqii qablal-film?', 'Di mana kita bertemu sebelum film dimulai?'],
      ['كَيْفَ نَشْتَرِي التَّذَاكِرَ؟', 'Kayfa nasytarit-tadzaakir?', 'Bagaimana kita membeli tiket?'],
    ],
    replies: [
      ['أَقْتَرِحُ فِلْمًا كُومِيدِيًّا.', 'Aqtarihu filman kuumiidiyyan.', 'Aku mengusulkan film komedi.'],
      ['نَلْتَقِي فِي السَّاعَةِ السَّادِسَةِ أَمَامَ السِّينَمَا.', 'Naltaqii fis-saa‘atis-saadisati amaamas-siinamaa.', 'Kita bertemu pukul enam di depan bioskop.'],
      ['نَشْتَرِي التَّذَاكِرَ عَبْرَ الْإِنْتَرْنِتِ.', 'Nasytarit-tadzaakira ‘abral-intirnit.', 'Kita membeli tiket lewat internet.'],
    ],
  },
  {
    id: 'pesan-makanan', level: 'A2', title: 'Memesan Makan Siang',
    situation: 'Tutor berperan sebagai pelayan restoran. Pilih hidangan, jelaskan permintaan khusus, lalu minta tagihan.',
    questions: [
      ['أَهْلًا بِكَ! مَاذَا تُرِيدُ لِلْغَدَاءِ؟', 'Ahlan bik! Maadzaa turiidu lil-ghadaa’?', 'Selamat datang! Mau makan apa untuk siang ini?'],
      ['هَلْ تُرِيدُ الطَّعَامَ حَارًّا؟', 'Hal turiiduth-tha‘aama haarran?', 'Mau makanannya pedas?'],
      ['مَاذَا تُرِيدُ أَنْ تَشْرَبَ؟', 'Maadzaa turiidu an tasyrab?', 'Mau minum apa?'],
      ['هَلْ تَحْتَاجُ إِلَى شَيْءٍ آخَرَ؟', 'Hal tahtaaju ilaa syay’in aakhar?', 'Apakah kamu membutuhkan yang lain?'],
    ],
    replies: [
      ['أُرِيدُ أَرُزًّا وَدَجَاجًا مِنْ فَضْلِكَ.', 'Uriidu aruzzan wa dajaajan min fadhlik.', 'Saya mau nasi dan ayam.'],
      ['بِدُونِ فُلْفُلٍ، وَمَاءً مِنْ فَضْلِكَ.', 'Biduuni fulful, wa maa’an min fadhlik.', 'Tanpa cabai, dan air putih, tolong.'],
      ['الْحِسَابَ مِنْ فَضْلِكَ.', 'Al-hisaaba min fadhlik.', 'Minta tagihannya, tolong.'],
    ],
  },
  {
    id: 'belanja-pakaian', level: 'A2', title: 'Mencari Baju yang Pas',
    situation: 'Kamu masuk toko pakaian. Tutor menjadi penjual. Tanyakan ukuran dan harga, lalu tentukan pilihan.',
    questions: [
      ['مَرْحَبًا! عَنْ أَيِّ مَلَابِسَ تَبْحَثُ؟', 'Marhaban! ‘An ayyi malaabisa tabhats?', 'Halo! Kamu mencari pakaian apa?'],
      ['مَا الْمَقَاسُ الَّذِي تُرِيدُهُ؟', 'Mal-maqaasul-ladzii turiiduh?', 'Ukuran apa yang kamu inginkan?'],
      ['هَذَا بِخَمْسِينَ رِيَالًا. مَا رَأْيُكَ؟', 'Haadzaa bikhamsiina riyaalan. Maa ra’yuk?', 'Ini harganya lima puluh riyal. Bagaimana menurutmu?'],
      ['أَيَّ لَوْنٍ تَخْتَارُ؟', 'Ayya lawnin takhtaar?', 'Warna apa yang kamu pilih?'],
    ],
    replies: [
      ['أَبْحَثُ عَنْ قَمِيصٍ.', 'Abhatsu ‘an qamiish.', 'Saya mencari kemeja.'],
      ['أُرِيدُ مَقَاسًا مُتَوَسِّطًا.', 'Uriidu maqaasan mutawassithan.', 'Saya mau ukuran sedang.'],
      ['السِّعْرُ مُنَاسِبٌ، أَخْتَارُ الْأَزْرَقَ.', 'As-si‘ru munaasib, akhtaarul-azraq.', 'Harganya cocok, saya pilih yang biru.'],
    ],
  },
  {
    id: 'janji-bertemu', level: 'A2', title: 'Mengatur Janji & Mengubah Jadwal',
    situation: 'Tutor mengajak belajar bersama. Tentukan waktu, jelaskan benturan jadwal, dan usulkan waktu pengganti.',
    questions: [
      ['مَتَى نَدْرُسُ مَعًا هَذَا الْأُسْبُوعَ؟', 'Mataa nadrusu ma‘an haadzal-usbuu‘?', 'Kapan kita belajar bersama minggu ini?'],
      ['هَلْ يُنَاسِبُكَ يَوْمُ السَّبْتِ صَبَاحًا؟', 'Hal yunaasibuka yawmus-sabti shabaahan?', 'Apakah Sabtu pagi cocok untukmu?'],
      ['إِذَنْ مَا الْمَوْعِدُ الْبَدِيلُ؟', 'Idzan mal-maw‘idul-badiil?', 'Kalau begitu, kapan waktu penggantinya?'],
      ['أَيْنَ نَلْتَقِي لِلدِّرَاسَةِ؟', 'Ayna naltaqii lid-diraasah?', 'Di mana kita bertemu untuk belajar?'],
    ],
    replies: [
      ['أَنَا مَشْغُولٌ صَبَاحًا.', 'Anaa masyghuulun shabaahan.', 'Saya sibuk pada pagi hari.'],
      ['مَا رَأْيُكَ فِي السَّبْتِ مَسَاءً؟', 'Maa ra’yuka fis-sabti masaa’an?', 'Bagaimana kalau Sabtu sore?'],
      ['نَلْتَقِي فِي الْمَكْتَبَةِ.', 'Naltaqii fil-maktabah.', 'Kita bertemu di perpustakaan.'],
    ],
  },
  {
    id: 'checkin-hotel', level: 'A2', title: 'Check-in di Hotel', category: 'umrah',
    situation: 'Tutor menjadi resepsionis. Sampaikan reservasi, jumlah malam, kebutuhan kamar, dan tanyakan waktu sarapan.',
    questions: [
      ['أَهْلًا بِكَ فِي الْفُنْدُقِ. هَلْ لَدَيْكَ حَجْزٌ؟', 'Ahlan bika fil-funduq. Hal ladayka hajz?', 'Selamat datang di hotel. Apakah kamu punya reservasi?'],
      ['كَمْ لَيْلَةً سَتَبْقَى؟', 'Kam laylatan satabqaa?', 'Berapa malam kamu akan menginap?'],
      ['مَا نَوْعُ الْغُرْفَةِ الَّذِي تُرِيدُهُ؟', 'Maa naw‘ul-ghurfatil-ladzii turiiduh?', 'Jenis kamar apa yang kamu inginkan?'],
      ['هَلْ عِنْدَكَ سُؤَالٌ عَنْ خَدَمَاتِ الْفُنْدُقِ؟', 'Hal ‘indaka su’aalun ‘an khadamaatil-funduq?', 'Ada pertanyaan tentang layanan hotel?'],
    ],
    replies: [
      ['نَعَمْ، عِنْدِي حَجْزٌ بِاسْمِ أَحْمَدَ.', 'Na‘am, ‘indii hajzun bismi Ahmad.', 'Ya, reservasi atas nama Ahmad.'],
      ['سَأَبْقَى لَيْلَتَيْنِ فِي غُرْفَةٍ مُفْرَدَةٍ.', 'Sa’abqaa laylatayni fii ghurfatin mufradah.', 'Saya menginap dua malam di kamar tunggal.'],
      ['مَتَى يُقَدَّمُ الْفَطُورُ؟', 'Mataa yuqaddamul-fathuur?', 'Kapan sarapan disajikan?'],
    ],
  },
  {
    id: 'ulasan-film', level: 'B1', title: 'Menceritakan & Mengulas Film',
    situation: 'Seusai menonton, tutor ingin mendengar ulasanmu tanpa membocorkan akhir cerita. Ceritakan alur singkat, karakter, dan alasan rekomendasimu.',
    questions: [
      ['شَاهَدْتَ فِلْمًا مُؤَخَّرًا. عَمَّ تَدُورُ قِصَّتُهُ؟', 'Syaahadta filman mu’akhkharan. ‘Amma taduuru qishshatuh?', 'Kamu baru menonton film. Tentang apa ceritanya?'],
      ['أَيُّ شَخْصِيَّةٍ أَعْجَبَتْكَ وَلِمَاذَا؟', 'Ayyu syakhshiyyatin a‘jabatka wa limaadzaa?', 'Karakter mana yang kamu suka dan mengapa?'],
      ['مَا الْمَشْهَدُ الَّذِي تَتَذَكَّرُهُ أَكْثَرَ؟', 'Mal-masyhadul-ladzii tatadzakkaruhu aktsar?', 'Adegan apa yang paling kamu ingat?'],
      ['لِمَنْ تَنْصَحُ بِمُشَاهَدَةِ هَذَا الْفِلْمِ؟', 'Liman tanshahu bimusyaahadati haadzal-film?', 'Kepada siapa kamu merekomendasikan film ini?'],
    ],
    replies: [
      ['تَدُورُ الْقِصَّةُ حَوْلَ صَدَاقَةٍ بَيْنَ طَالِبَيْنِ.', 'Taduurul-qishshatu hawla shadaaqatin bayna thaalibayn.', 'Ceritanya tentang persahabatan dua pelajar.'],
      ['أَعْجَبَنِي الْبَطَلُ لِأَنَّهُ يُسَاعِدُ أَصْدِقَاءَهُ.', 'A‘jabanil-bathalu li’annahu yusaa‘idu ashdiqaa’ah.', 'Aku suka tokoh utamanya karena membantu teman-temannya.'],
      ['أَنْصَحُ بِهِ لِأَنَّ رِسَالَتَهُ مُلْهِمَةٌ.', 'Anshahu bihi li’anna risaalatahu mulhimah.', 'Aku merekomendasikannya karena pesannya menginspirasi.'],
    ],
  },
  {
    id: 'barang-hilang', level: 'B1', title: 'Melaporkan Tas yang Hilang', category: 'umrah',
    situation: 'Tasmu tertinggal di stasiun. Tutor adalah petugas barang hilang. Jelaskan ciri tas, urutan kejadian, dan tindak lanjut tanpa memakai data pribadi asli.',
    questions: [
      ['أَنَا مُوَظَّفُ الْمَحَطَّةِ. مَاذَا فَقَدْتَ؟', 'Anaa muwazhzhaful-mahaththah. Maadzaa faqadt?', 'Saya petugas stasiun. Apa yang hilang?'],
      ['كَيْفَ تَصِفُ شَكْلَ الْحَقِيبَةِ؟', 'Kayfa tashifu syaklal-haqiibah?', 'Bagaimana ciri tasnya?'],
      ['أَيْنَ رَأَيْتَهَا لِآخِرِ مَرَّةٍ؟', 'Ayna ra’aytahaa li’aakhiri marrah?', 'Di mana terakhir kali kamu melihatnya?'],
      ['مَاذَا سَتَفْعَلُ إِذَا لَمْ نَجِدْهَا الْيَوْمَ؟', 'Maadzaa sataf‘alu idzaa lam najidhal-yawm?', 'Apa yang akan kamu lakukan jika hari ini belum ditemukan?'],
    ],
    replies: [
      ['فَقَدْتُ حَقِيبَةً سَوْدَاءَ صَغِيرَةً.', 'Faqadtu haqiibatan sawdaa’a shaghiirah.', 'Saya kehilangan tas hitam kecil.'],
      ['تَرَكْتُهَا بِجَانِبِ الْمَقْعَدِ قَبْلَ سَاعَةٍ.', 'Taraktuhaa bijaanibil-maq‘adi qabla saa‘ah.', 'Saya meninggalkannya di sebelah kursi sejam lalu.'],
      ['سَأَعُودُ غَدًا لِلسُّؤَالِ عَنْهَا.', 'Sa‘uudu ghadan lis-su’aali ‘anhaa.', 'Saya akan kembali besok untuk menanyakannya.'],
    ],
  },
  {
    id: 'keluhan-pesanan', level: 'B1', title: 'Mengajukan Keluhan dengan Sopan',
    situation: 'Pesanan yang datang berbeda dari yang kamu pilih. Tutor menjadi petugas layanan pelanggan. Jelaskan masalah, berikan alasan, dan minta solusi.',
    questions: [
      ['خِدْمَةُ الْعُمَلَاءِ، كَيْفَ أُسَاعِدُكَ؟', 'Khidmatul-‘umalaa’, kayfa usaa‘iduk?', 'Layanan pelanggan, apa yang bisa saya bantu?'],
      ['مَا الْفَرْقُ بَيْنَ الطَّلَبِ وَالْمُنْتَجِ الَّذِي وَصَلَ؟', 'Mal-farqu baynath-thalabi wal-muntajil-ladzii washal?', 'Apa perbedaan pesananmu dengan produk yang datang?'],
      ['هَلْ تُفَضِّلُ الِاسْتِبْدَالَ أَمِ اسْتِرْدَادَ الْمَبْلَغِ؟', 'Hal tufadhdhilul-istibdaala amistirdaadal-mablagh?', 'Kamu memilih penggantian atau pengembalian uang?'],
      ['مَتَى يُنَاسِبُكَ اسْتِلَامُ الْبَدِيلِ؟', 'Mataa yunaasibukastilaamul-badiil?', 'Kapan kamu bisa menerima barang pengganti?'],
    ],
    replies: [
      ['عَفْوًا، وَصَلَنِي مُنْتَجٌ مُخْتَلِفٌ.', '‘Afwan, washalanii muntajun mukhtalif.', 'Maaf, saya menerima produk yang berbeda.'],
      ['طَلَبْتُ الْأَزْرَقَ وَلَكِنَّنِي اسْتَلَمْتُ الْأَحْمَرَ.', 'Thalabtu al-azraqa wa laakinnii istalamtu al-ahmar.', 'Saya memesan biru, tetapi menerima merah.'],
      ['أُفَضِّلُ الِاسْتِبْدَالَ إِنْ أَمْكَنَ.', 'Ufadhdhilul-istibdaala in amkan.', 'Saya memilih penggantian jika memungkinkan.'],
    ],
  },
  {
    id: 'rencana-liburan', level: 'B1', title: 'Menyusun Rencana Liburan', category: 'umrah',
    situation: 'Kamu merencanakan perjalanan bersama tutor. Bandingkan tujuan, atur anggaran imajiner, lalu siapkan alternatif jika hujan.',
    questions: [
      ['لَدَيْنَا ثَلَاثَةُ أَيَّامٍ لِلْعُطْلَةِ. إِلَى أَيْنَ نَذْهَبُ؟', 'Ladaynaa tsalaatsatu ayyaamin lil-‘uthlah. Ilaa ayna nadzhab?', 'Kita punya tiga hari libur. Ke mana kita pergi?'],
      ['لِمَاذَا تُفَضِّلُ هَذَا الْمَكَانَ؟', 'Limaadzaa tufadhdhilu haadzal-makaan?', 'Mengapa kamu memilih tempat itu?'],
      ['كَيْفَ نُوَزِّعُ الْمِيزَانِيَّةَ؟', 'Kayfa nuwazzi‘ul-miizaaniyyah?', 'Bagaimana kita membagi anggaran?'],
      ['مَا الْخُطَّةُ الْبَدِيلَةُ إِذَا نَزَلَ الْمَطَرُ؟', 'Mal-khuththatul-badiilatu idzaa nazalal-mathar?', 'Apa rencana alternatif jika hujan?'],
    ],
    replies: [
      ['أَقْتَرِحُ زِيَارَةَ الْجِبَالِ لِأَنَّ الْجَوَّ لَطِيفٌ.', 'Aqtarihu ziyaaratal-jibaali li’annal-jawwa lathiif.', 'Saya mengusulkan ke pegunungan karena cuacanya nyaman.'],
      ['نُخَصِّصُ نِصْفَ الْمَبْلَغِ لِلسَّكَنِ.', 'Nukhashshishu nishfal-mablaghi lis-sakan.', 'Kita alokasikan setengah anggaran untuk penginapan.'],
      ['إِذَا نَزَلَ الْمَطَرُ نَزُورُ الْمَتْحَفَ.', 'Idzaa nazalal-matharu nazuurul-mathaf.', 'Jika hujan, kita mengunjungi museum.'],
    ],
  },
  {
    id: 'klub-buku', level: 'B1', title: 'Diskusi Buku dengan Teman', category: 'akademik',
    situation: 'Kamu menghadiri klub baca. Tutor menanyakan buku yang kamu baca, gagasan utama, dan manfaatnya. Gunakan penghubung alasan dan contoh.',
    questions: [
      ['مَا الْكِتَابُ الَّذِي قَرَأْتَهُ مُؤَخَّرًا؟', 'Mal-kitaabul-ladzii qara’tahu mu’akhkharan?', 'Buku apa yang baru kamu baca?'],
      ['مَا فِكْرَتُهُ الرَّئِيسِيَّةُ؟', 'Maa fikratuhur-ra’iisiyyah?', 'Apa gagasan utamanya?'],
      ['هَلْ تَذْكُرُ مِثَالًا مُفِيدًا مِنَ الْكِتَابِ؟', 'Hal tadzkuru mitsaalan mufiidan minal-kitaab?', 'Bisakah kamu memberikan contoh bermanfaat dari buku itu?'],
      ['كَيْفَ تُطَبِّقُ هَذِهِ الْفِكْرَةَ فِي حَيَاتِكَ؟', 'Kayfa tuthabbiqu haadzihil-fikrata fii hayaatik?', 'Bagaimana kamu menerapkan gagasan itu dalam hidupmu?'],
    ],
    replies: [
      ['قَرَأْتُ كِتَابًا عَنْ تَنْظِيمِ الْوَقْتِ.', 'Qara’tu kitaaban ‘an tanzhiimil-waqt.', 'Saya membaca buku tentang pengelolaan waktu.'],
      ['يُوَضِّحُ أَهَمِّيَّةَ الْعَادَاتِ الصَّغِيرَةِ.', 'Yuwadhdhihu ahammiyyatal-‘aadaatish-shaghiirah.', 'Buku itu menjelaskan pentingnya kebiasaan kecil.'],
      ['سَأُخَصِّصُ وَقْتًا لِلْقِرَاءَةِ كُلَّ يَوْمٍ.', 'Sa’ukhashshishu waqtan lil-qiraa’ati kulla yawm.', 'Saya akan meluangkan waktu membaca setiap hari.'],
    ],
  },
  {
    id: 'debat-film', level: 'B2', title: 'Film atau Buku: Mana Lebih Kuat?',
    situation: 'Di klub film, tutor berpendapat adaptasi film lebih efektif daripada novel. Tanggapi dengan sopan, bandingkan medium, dan akui satu kelemahan argumenmu.',
    questions: [
      ['أَرَى أَنَّ الْفِلْمَ أَقْوَى مِنَ الرِّوَايَةِ. هَلْ تَتَّفِقُ؟', 'Araa annal-filma aqwaa minar-riwaayah. Hal tattafiq?', 'Menurutku film lebih kuat daripada novel. Apakah kamu setuju?'],
      ['كَيْفَ تَدْعَمُ رَأْيَكَ بِمِثَالٍ؟', 'Kayfa tad‘amu ra’yaka bimitsaal?', 'Bagaimana kamu mendukung pendapatmu dengan contoh?'],
      ['لَكِنَّ الْفِلْمَ يَصِلُ إِلَى جُمْهُورٍ أَوْسَعَ، أَلَيْسَ كَذَلِكَ؟', 'Laakinnal-filma yashilu ilaa jumhuurin awsa‘, alaysa kadzaalik?', 'Tetapi film menjangkau penonton lebih luas, bukan?'],
      ['مَتَى يَكُونُ تَغْيِيرُ أَحْدَاثِ الرِّوَايَةِ مَقْبُولًا؟', 'Mataa yakuunu taghyiiru ahdaatsir-riwaayati maqbuulan?', 'Kapan perubahan alur novel dalam adaptasi bisa diterima?'],
    ],
    replies: [
      ['أَتَّفِقُ جُزْئِيًّا، لَكِنَّ الرِّوَايَةَ أَعْمَقُ فِي وَصْفِ الْمَشَاعِرِ.', 'Attafiqu juz’iyyan, laakinnar-riwaayata a‘maqu fii washfil-masyaa‘ir.', 'Saya setuju sebagian, tetapi novel lebih mendalam menggambarkan perasaan.'],
      ['عَلَى سَبِيلِ الْمِثَالِ، يَكْشِفُ السَّرْدُ أَفْكَارَ الْبَطَلِ.', '‘Alaa sabiilil-mitsaal, yaksyifus-sardu afkaaral-bathal.', 'Sebagai contoh, narasi mengungkap pikiran tokoh utama.'],
      ['مَعَ ذَلِكَ، أَعْتَرِفُ بِقُوَّةِ الصُّورَةِ.', 'Ma‘a dzaalika, a‘tarifu biquwwatish-shuurah.', 'Meski begitu, saya mengakui kekuatan gambar.'],
    ],
  },
  {
    id: 'negosiasi-proyek', level: 'B2', title: 'Negosiasi Tenggat Proyek', category: 'bisnis',
    situation: 'Tutor adalah klien yang meminta proyek selesai lebih cepat. Jelaskan kendala, tawarkan dua pilihan, dan sepakati kompromi tanpa menjanjikan hal yang tidak realistis.',
    questions: [
      ['نَحْتَاجُ إِلَى الْمَشْرُوعِ قَبْلَ الْجُمُعَةِ. هَلْ هَذَا مُمْكِنٌ؟', 'Nahtaaju ilal-masyruu‘i qablal-jumu‘ah. Hal haadzaa mumkin?', 'Kami membutuhkan proyek sebelum Jumat. Apakah memungkinkan?'],
      ['مَا الْعَقَبَةُ الرَّئِيسِيَّةُ؟', 'Mal-‘aqabatur-ra’iisiyyah?', 'Apa kendala utamanya?'],
      ['مَا الْبَدَائِلُ الَّتِي تَقْتَرِحُهَا؟', 'Mal-badaa’ilul-latii taqtarihuhaa?', 'Alternatif apa yang kamu usulkan?'],
      ['كَيْفَ نَتَّفِقُ عَلَى الْخُطْوَةِ التَّالِيَةِ؟', 'Kayfa nattafiqu ‘alal-khuthwatit-taaliyah?', 'Bagaimana kita menyepakati langkah selanjutnya?'],
    ],
    replies: [
      ['نَسْتَطِيعُ تَسْلِيمَ نُسْخَةٍ أَوَّلِيَّةٍ فَقَطْ.', 'Nastathii‘u tasliima nuskhatin awwaliyyatin faqath.', 'Kami hanya bisa menyerahkan versi awal.'],
      ['نَحْتَاجُ إِلَى وَقْتٍ لِضَمَانِ الْجَوْدَةِ.', 'Nahtaaju ilaa waqtin lidhamaanil-jawdah.', 'Kami membutuhkan waktu untuk memastikan kualitas.'],
      ['أَقْتَرِحُ تَقْلِيصَ النِّطَاقِ أَوْ تَأْجِيلَ الْمَوْعِدِ.', 'Aqtarihu taqliishan-nithaaqi aw ta’jiilal-maw‘id.', 'Saya mengusulkan mengurangi cakupan atau menunda tenggat.'],
    ],
  },
  {
    id: 'rapat-tim', level: 'B2', title: 'Menyelesaikan Perbedaan Pendapat', category: 'bisnis',
    situation: 'Dua anggota tim berbeda pendapat tentang pembagian tugas. Tutor meminta kamu menjadi penengah: rangkum pandangan, usulkan kriteria, dan tentukan keputusan.',
    questions: [
      ['فَرِيقُنَا مُخْتَلِفٌ حَوْلَ تَوْزِيعِ الْمَهَامِّ. كَيْفَ نَبْدَأُ الْحِوَارَ؟', 'Fariiqunaa mukhtalifun hawla tawzii‘il-mahaamm. Kayfa nabda’ul-hiwaar?', 'Tim kita berbeda pendapat tentang pembagian tugas. Bagaimana kita memulai dialog?'],
      ['كَيْفَ تُلَخِّصُ وِجْهَتَيِ النَّظَرِ بِإِنْصَافٍ؟', 'Kayfa tulakhkhishu wijhatayin-nazhari bi’inshaaf?', 'Bagaimana merangkum dua pandangan secara adil?'],
      ['مَا الْمِعْيَارُ الْعَادِلُ لِتَوْزِيعِ الْعَمَلِ؟', 'Mal-mi‘yaarul-‘aadilu litawzii‘il-‘amal?', 'Apa kriteria yang adil untuk membagi pekerjaan?'],
      ['مَاذَا لَوْ رَفَضَ أَحَدُهُمَا الْحَلَّ؟', 'Maadzaa law rafadha ahaduhumal-hall?', 'Bagaimana jika salah satu menolak solusi?'],
    ],
    replies: [
      ['لِنَسْتَمِعْ إِلَى كُلِّ طَرَفٍ أَوَّلًا.', 'Linastami‘ ilaa kulli tharafin awwalan.', 'Mari dengarkan setiap pihak terlebih dahulu.'],
      ['يَجِبُ مُرَاعَاةُ الْخِبْرَةِ وَالْوَقْتِ الْمُتَاحِ.', 'Yajibu muraa‘aatul-khibrati wal-waqtil-mutaah.', 'Kita perlu mempertimbangkan pengalaman dan waktu yang tersedia.'],
      ['نُجَرِّبُ الْخُطَّةَ أُسْبُوعًا ثُمَّ نُرَاجِعُهَا.', 'Nujarribul-khuththata usbuu‘an tsumma nuraaji‘uhaa.', 'Kita coba rencana selama seminggu lalu meninjaunya.'],
    ],
  },
  {
    id: 'wisata-berkelanjutan', level: 'B2', title: 'Wisata & Lingkungan', category: 'umrah',
    situation: 'Tutor memimpin forum warga tentang destinasi wisata yang ramai. Timbang manfaat ekonomi dan dampak lingkungan, lalu usulkan kebijakan sederhana.',
    questions: [
      ['هَلْ زِيَادَةُ السُّيَّاحِ مُفِيدَةٌ دَائِمًا لِلْمَدِينَةِ؟', 'Hal ziyaadatus-suyyaahi mufiidatun daa’iman lil-madiinah?', 'Apakah bertambahnya wisatawan selalu baik bagi kota?'],
      ['مَا أَبْرَزُ الْآثَارِ عَلَى السُّكَّانِ؟', 'Maa abrazul-aatsaari ‘alas-sukkaan?', 'Apa dampak paling menonjol bagi warga?'],
      ['كَيْفَ نُوَازِنُ بَيْنَ الدَّخْلِ وَحِمَايَةِ الطَّبِيعَةِ؟', 'Kayfa nuwaazinu baynad-dakhli wa himaayatith-thabii‘ah?', 'Bagaimana menyeimbangkan pendapatan dan perlindungan alam?'],
      ['كَيْفَ تَرُدُّ عَلَى مَنْ يَرْفُضُ تَقْيِيدَ أَعْدَادِ الزُّوَّارِ؟', 'Kayfa taruddu ‘alaa man yarfudhu taqyiida a‘daadiz-zuwwaar?', 'Bagaimana menanggapi pihak yang menolak pembatasan pengunjung?'],
    ],
    replies: [
      ['تُوَفِّرُ السِّيَاحَةُ فُرَصَ عَمَلٍ وَلَكِنَّهَا تَزِيدُ الضَّغْطَ عَلَى الْمَوَارِدِ.', 'Tuwaffirus-siyaahatu furasha ‘amalin wa laakinnahaa taziidudh-dhaghtha ‘alal-mawaarid.', 'Pariwisata membuka pekerjaan tetapi menambah tekanan pada sumber daya.'],
      ['أَقْتَرِحُ تَحْسِينَ النَّقْلِ الْعَامِّ.', 'Aqtarihu tahsiinan-naqlil-‘aamm.', 'Saya mengusulkan perbaikan transportasi umum.'],
      ['عَلَيْنَا إِشْرَاكُ السُّكَّانِ فِي الْقَرَارِ.', '‘Alaynaa isyraakus-sukkaani fil-qaraar.', 'Kita perlu melibatkan warga dalam keputusan.'],
    ],
  },
  {
    id: 'media-sosial', level: 'B2', title: 'Menilai Informasi di Media Sosial', category: 'akademik',
    situation: 'Temanmu membagikan berita yang belum jelas sumbernya. Tutor meminta pendapatmu. Bedakan fakta dan opini serta jelaskan langkah memeriksa informasi.',
    questions: [
      ['وَصَلَنِي خَبَرٌ بِلَا مَصْدَرٍ. هَلْ أَنْشُرُهُ؟', 'Washalanii khabarun bilaa mashdar. Hal ansyuruh?', 'Aku mendapat berita tanpa sumber. Bolehkah kubagikan?'],
      ['كَيْفَ تُفَرِّقُ بَيْنَ الْخَبَرِ وَالرَّأْيِ؟', 'Kayfa tufarriqu baynal-khabari war-ra’y?', 'Bagaimana membedakan berita dan opini?'],
      ['مَا خُطُوَاتُ التَّحَقُّقِ الَّتِي تَقْتَرِحُهَا؟', 'Maa khuthuwaatut-tahaqquqil-latii taqtarihuhaa?', 'Langkah pemeriksaan apa yang kamu usulkan?'],
      ['كَيْفَ تُصَحِّحُ مَعْلُومَةً خَاطِئَةً دُونَ إِحْرَاجِ صَدِيقِكَ؟', 'Kayfa tushahhihu ma‘luumatan khaathi’atan duuna ihraaji shadiiqik?', 'Bagaimana mengoreksi informasi keliru tanpa mempermalukan temanmu?'],
    ],
    replies: [
      ['مِنَ الْأَفْضَلِ التَّحَقُّقُ قَبْلَ النَّشْرِ.', 'Minal-afdhalit-tahaqququ qablan-nasyr.', 'Sebaiknya diperiksa sebelum dibagikan.'],
      ['نُقَارِنُ بَيْنَ مَصَادِرَ مُسْتَقِلَّةٍ.', 'Nuqaarinu bayna mashaadira mustaqillah.', 'Kita membandingkan beberapa sumber independen.'],
      ['أَفْهَمُ قَلَقَكَ، لَكِنَّ الْمَصْدَرَ غَيْرُ وَاضِحٍ.', 'Afhamu qalaqaka, laakinnal-mashdara ghayru waadhih.', 'Aku memahami kekhawatiranmu, tetapi sumbernya tidak jelas.'],
    ],
  },
  {
    id: 'kritik-sinema', level: 'C1', title: 'Kritik Sinema & Representasi Budaya', category: 'akademik',
    situation: 'Kamu menjadi panelis festival film. Analisis bagaimana pilihan narasi membentuk representasi budaya, uji sanggahan, lalu rumuskan penilaian yang bernuansa.',
    questions: [
      ['كَيْفَ تُسْهِمُ زَاوِيَةُ السَّرْدِ فِي تَشْكِيلِ صُورَةِ الثَّقَافَةِ فِي الْفِلْمِ؟', 'Kayfa tushimu zaawiyatus-sardi fii tasykiili shuuratits-tsaqaafati fil-film?', 'Bagaimana sudut pandang narasi membentuk gambaran budaya dalam film?'],
      ['مَا الْمِعْيَارُ الَّذِي تَعْتَمِدُهُ لِتَمْيِيزِ التَّمْثِيلِ عَنِ التَّنْمِيطِ؟', 'Mal-mi‘yaarul-ladzii ta‘tamiduhu litamyiizit-tamtsiili ‘anit-tanmiith?', 'Kriteria apa yang kamu gunakan untuk membedakan representasi dan stereotip?'],
      ['قَدْ يَرَى الْمُخْرِجُ أَنَّ ذَلِكَ حُرِّيَّةٌ فَنِّيَّةٌ. كَيْفَ تُجِيبُ؟', 'Qad yaral-mukhriju anna dzaalika hurriyyatun fanniyyah. Kayfa tujiib?', 'Sutradara mungkin menyebutnya kebebasan artistik. Bagaimana tanggapanmu?'],
      ['صُغْ خُلَاصَةً تَجْمَعُ بَيْنَ الْقِيمَةِ الْجَمَالِيَّةِ وَالْمَسْؤُولِيَّةِ الثَّقَافِيَّةِ.', 'Shugh khulaashatan tajma‘u baynal-qiimatil-jamaaliyyati wal-mas’uuliyyatits-tsaqaafiyyah.', 'Rumuskan simpulan yang menyatukan nilai estetika dan tanggung jawab budaya.'],
    ],
    replies: [
      ['تُؤَثِّرُ زَاوِيَةُ السَّرْدِ فِي تَوْزِيعِ التَّعَاطُفِ بَيْنَ الشَّخْصِيَّاتِ.', 'Tu’atstsiru zaawiyatus-sardi fii tawzii‘it-ta‘aathufi baynasy-syakhshiyyaat.', 'Sudut pandang narasi memengaruhi pembagian empati terhadap para tokoh.'],
      ['لَا يَسْتَلْزِمُ النَّقْدُ تَقْيِيدَ الْحُرِّيَّةِ الْفَنِّيَّةِ.', 'Laa yastalzimun-naqdu taqyiidal-hurriyyatil-fanniyyah.', 'Kritik tidak mesti berarti membatasi kebebasan artistik.'],
      ['يَنْبَغِي تَقْيِيمُ الْعَمَلِ فِي سِيَاقِهِ دُونَ إِغْفَالِ أَثَرِهِ.', 'Yanbaghii taqyiimul-‘amali fii siyaaqihi duuna ighfaali atsarih.', 'Karya perlu dinilai dalam konteksnya tanpa mengabaikan dampaknya.'],
    ],
  },
  {
    id: 'etika-ai', level: 'C1', title: 'Forum Etika AI dalam Pendidikan', category: 'akademik',
    situation: 'Tutor memoderatori forum kampus. Susun posisi tentang penggunaan AI dalam tugas, jelaskan batas bantuan yang wajar, dan jawab kasus tandingan.',
    questions: [
      ['أَيْنَ يَنْتَهِي الدَّعْمُ التَّعْلِيمِيُّ بِالذَّكَاءِ الِاصْطِنَاعِيِّ وَيَبْدَأُ الِاعْتِمَادُ الْمُفْرِطُ؟', 'Ayna yantahid-da‘mut-ta‘liimiyyu bidz-dzakaa’il-isthinaa‘iyyi wa yabda’ul-i‘timaadul-mufrith?', 'Di mana bantuan belajar dengan AI berakhir dan ketergantungan berlebihan dimulai?'],
      ['كَيْفَ نُحَافِظُ عَلَى عَدَالَةِ التَّقْيِيمِ؟', 'Kayfa nuhaafizhu ‘alaa ‘adaalatit-taqyiim?', 'Bagaimana menjaga keadilan penilaian?'],
      ['مَاذَا عَنِ الطَّالِبِ الَّذِي يَحْتَاجُ إِلَى دَعْمٍ لُغَوِيٍّ؟', 'Maadzaa ‘anith-thaalibil-ladzii yahtaaju ilaa da‘min lughawiyy?', 'Bagaimana dengan pelajar yang membutuhkan bantuan bahasa?'],
      ['اِقْتَرِحْ مَبْدَأً عَمَلِيًّا يَصْلُحُ لِسِيَاسَةٍ جَامِعِيَّةٍ.', 'Iqtarih mabda’an ‘amaliyyan yashluhu lisiyaasatin jaami‘iyyah.', 'Usulkan prinsip praktis untuk kebijakan kampus.'],
    ],
    replies: [
      ['يَنْبَغِي التَّمْيِيزُ بَيْنَ تَحْسِينِ الصِّيَاغَةِ وَإِنْتَاجِ الْحُجَّةِ.', 'Yanbaghit-tamyiizu bayna tahsiinish-shiyaaghati wa intaajil-hujjah.', 'Perlu dibedakan antara memperbaiki ungkapan dan menghasilkan argumen.'],
      ['الشَّفَافِيَّةُ شَرْطٌ لِتَقْيِيمٍ مُنْصِفٍ.', 'Asy-syafaafiyyatu syarthun litaqyiimin munshif.', 'Transparansi merupakan syarat penilaian yang adil.'],
      ['أَقْتَرِحُ الْإِفْصَاحَ عَنْ نَوْعِ الْمُسَاعَدَةِ الْمُسْتَخْدَمَةِ.', 'Aqtarihul-ifshaaha ‘an naw‘il-musaa‘adatil-mustakhdamah.', 'Saya mengusulkan pengungkapan jenis bantuan yang digunakan.'],
    ],
  },
  {
    id: 'sidang-penelitian', level: 'C1', title: 'Mempertahankan Proposal Penelitian', category: 'akademik',
    situation: 'Tutor menjadi penguji proposal penelitian bahasa. Jelaskan pertanyaan, metode, keterbatasan, dan kontribusi penelitian hipotetis tanpa mengarang temuan sebagai fakta.',
    questions: [
      ['مَا الْفَجْوَةُ الْبَحْثِيَّةُ الَّتِي يُعَالِجُهَا مُقْتَرَحُكَ؟', 'Mal-fajwatul-bahtsiyyatul-latii yu‘aalijuhaa muqtarahuk?', 'Kesenjangan penelitian apa yang dijawab proposalmu?'],
      ['لِمَاذَا اخْتَرْتَ هَذَا الْمَنْهَجَ دُونَ غَيْرِهِ؟', 'Limaadzakhtarta haadzal-manhaja duuna ghayrih?', 'Mengapa kamu memilih metode ini dibandingkan metode lain?'],
      ['مَا حُدُودُ تَعْمِيمِ النَّتَائِجِ الْمُتَوَقَّعَةِ؟', 'Maa huduudu ta‘miimin-nataa’ijil-mutawaqqa‘ah?', 'Apa batas generalisasi hasil yang diharapkan?'],
      ['كَيْفَ تُعَدِّلُ الْفَرْضِيَّةَ إِذَا خَالَفَتْهَا الْبَيَانَاتُ؟', 'Kayfa tu‘addilul-fardhiyyata idzaa khaalafathal-bayaanaat?', 'Bagaimana kamu menyesuaikan hipotesis jika data tidak mendukungnya?'],
    ],
    replies: [
      ['يَبْحَثُ الْمُقْتَرَحُ أَثَرَ التَّدْرِيبِ الْحِوَارِيِّ فِي الطَّلَاقَةِ.', 'Yabhatsul-muqtarahu atsarat-tadriibil-hiwaariyyi fith-thalaaqah.', 'Proposal meneliti pengaruh latihan dialog terhadap kelancaran.'],
      ['اِخْتَرْتُ مَنْهَجًا مُخْتَلِطًا لِجَمْعِ بَيَانَاتٍ مُتَكَامِلَةٍ.', 'Ikhtartu manhajan mukhtalithan li-jam‘i bayanaatin mutakaamilah.', 'Saya memilih metode campuran untuk mengumpulkan data yang saling melengkapi.'],
      ['حَجْمُ الْعَيِّنَةِ يَحُدُّ مِنْ إِمْكَانِ التَّعْمِيمِ.', 'Hajmul-‘ayyinati yahuddu min imkaanit-ta‘miim.', 'Ukuran sampel membatasi kemungkinan generalisasi.'],
    ],
  },
  {
    id: 'mediasi-publik', level: 'C1', title: 'Mediasi Kepentingan di Forum Publik', category: 'bisnis',
    situation: 'Kamu menjadi moderator forum pembangunan taman kota. Perwakilan warga dan pedagang berbeda kepentingan. Rumuskan titik temu, jamin keterwakilan, dan simpulkan kesepakatan.',
    questions: [
      ['كَيْفَ نَصُوغُ مَصْلَحَةً مُشْتَرَكَةً بَيْنَ السُّكَّانِ وَالتُّجَّارِ؟', 'Kayfa nashuughu mashlahatan musytarakatan baynas-sukkaani wat-tujjaar?', 'Bagaimana merumuskan kepentingan bersama warga dan pedagang?'],
      ['مَا الضَّمَانَاتُ الَّتِي تَحْمِي الطَّرَفَ الْأَقَلَّ تَمْثِيلًا؟', 'Madh-dhamaanaatul-latii tahmith-tharafal-aqalla tamtsiilan?', 'Jaminan apa yang melindungi pihak yang kurang terwakili?'],
      ['كَيْفَ تَتَعَامَلُ مَعَ اِعْتِرَاضٍ عَلَى شَرْعِيَّةِ الْحِوَارِ؟', 'Kayfa tata‘aamalu ma‘a i‘tiraadhin ‘alaa syar‘iyyatil-hiwaar?', 'Bagaimana menanggapi keberatan atas legitimasi dialog?'],
      ['صُغْ بَيَانًا خِتَامِيًّا يُوَضِّحُ الْمُتَّفَقَ عَلَيْهِ وَمَا بَقِيَ مُعَلَّقًا.', 'Shugh bayaanan khitaamiyyan yuwadhdhihul-muttafaqa ‘alayhi wa maa baqiya mu‘allaqan.', 'Susun pernyataan penutup tentang kesepakatan dan perkara yang masih tertunda.'],
    ],
    replies: [
      ['تَتَمَثَّلُ الْمَصْلَحَةُ الْمُشْتَرَكَةُ فِي تَحْسِينِ جَوْدَةِ الْحَيَاةِ.', 'Tatamatsthalul-mashlahatul-musytarakatu fii tahsiini jawdatil-hayaah.', 'Kepentingan bersama terletak pada peningkatan kualitas hidup.'],
      ['لَا يَكْفِي فَتْحُ الْبَابِ لِلْمُشَارَكَةِ دُونَ ضَمَانِ التَّمْثِيلِ.', 'Laa yakfii fathul-baabi lil-musyaarakati duuna dhamaanit-tamtsiil.', 'Membuka partisipasi saja belum cukup tanpa menjamin keterwakilan.'],
      ['اِتَّفَقْنَا عَلَى الْمَبْدَإِ وَبَقِيَتْ آلِيَّةُ التَّنْفِيذِ لِلنِّقَاشِ.', 'Ittafaqnaa ‘alal-mabda’i wa baqiyat aaliyyatut-tanfiidzi lin-niqaasy.', 'Prinsipnya disepakati, mekanisme pelaksanaannya masih dibahas.'],
    ],
  },
  {
    id: 'terjemahan-nuansa', level: 'C1', title: 'Nuansa Bahasa & Pilihan Terjemahan', category: 'akademik',
    situation: 'Tutor adalah editor terjemahan. Bahas perbedaan makna harfiah dan maksud penutur, pilih register, lalu pertahankan pilihan terjemahanmu.',
    questions: [
      ['مَتَى تَكُونُ التَّرْجَمَةُ الْحَرْفِيَّةُ عَائِقًا أَمَامَ الْمَعْنَى؟', 'Mataa takuunut-tarjamatul-harfiyyatu ‘aa’iqan amaamal-ma‘naa?', 'Kapan terjemahan harfiah justru menghalangi makna?'],
      ['كَيْفَ تَنْقُلُ عِبَارَةً مَجَازِيَّةً إِلَى قَارِئٍ مِنْ ثَقَافَةٍ أُخْرَى؟', 'Kayfa tanqulu ‘ibaaratan majaaziyyatan ilaa qaari’in min tsaqaafatin ukhraa?', 'Bagaimana menerjemahkan ungkapan kiasan untuk pembaca budaya lain?'],
      ['مَا أَثَرُ الْمَقَامِ فِي اخْتِيَارِ الْأَلْفَاظِ؟', 'Maa atsarul-maqaami fikhtiyaaril-alfaazh?', 'Apa pengaruh konteks situasi pada pemilihan kata?'],
      ['دَافِعْ عَنْ خِيَارٍ تَرْجَمِيٍّ مَعَ الِاعْتِرَافِ بِمَا يَفْقِدُهُ.', 'Daafi‘ ‘an khiyaarin tarjamiyyin ma‘al-i‘tiraafi bimaa yafqiduh.', 'Pertahankan pilihan terjemahan sambil mengakui nuansa yang hilang.'],
    ],
    replies: [
      ['تُصْبِحُ الْحَرْفِيَّةُ مُضَلِّلَةً حِينَ تُهْمِلُ السِّيَاقَ.', 'Tushbihul-harfiyyatu mudhallilatan hiina tuhmilus-siyaaq.', 'Terjemahan harfiah menyesatkan ketika mengabaikan konteks.'],
      ['أُفَضِّلُ نَقْلَ الْوَظِيفَةِ التَّوَاصُلِيَّةِ لِلْعِبَارَةِ.', 'Ufadhdhilu naqlal-wazhiifatit-tawaashuliyyati lil-‘ibaarah.', 'Saya memilih mengalihkan fungsi komunikatif ungkapan.'],
      ['يَحْفَظُ هَذَا الْخِيَارُ الْمَقْصِدَ وَإِنْ فَقَدَ بَعْضَ الْإِيقَاعِ.', 'Yahfazhu haadzal-khiyaarul-maqshida wa in faqada ba‘dhal-iiqaa‘.', 'Pilihan ini menjaga maksud meskipun kehilangan sebagian irama.'],
    ],
  },
]

export const PRACTICE_TOPICS: SpeakingTopic[] = [...COURSES, ...MORE_COURSES].map((course) => ({
  id: course.id,
  level: course.level,
  category: course.category ?? 'sehari-hari',
  title: course.title,
  arabPrompt: course.questions[0][0],
  latinPrompt: course.questions[0][1],
  idPrompt: course.situation,
  durationSeconds: { A1: 45, A2: 60, B1: 90, B2: 120, C1: 150 }[course.level],
  hints: course.replies.map(hint),
  sampleTranscript: course.replies.map(([arab]) => arab).join(' '),
  conversation: course.questions.map(([arabic, latin, indonesian]) => ({ arabic, latin, indonesian })),
}))
