export type Lesson = { id: number; title: string; arab: string; status: 'done' | 'current' | 'locked' }

export const lessons: Lesson[] = [
  { id: 1, title: 'Salam dan ta’aruf', arab: 'السَّلَامُ وَالتَّعَارُفُ', status: 'current' },
  { id: 2, title: 'Keluarga dan keseharian', arab: 'الْأُسْرَةُ وَالْحَيَاةُ الْيَوْمِيَّةُ', status: 'locked' },
  { id: 3, title: 'Kosakata di kelas', arab: 'مُفْرَدَاتُ الْفَصْلِ', status: 'locked' },
  { id: 4, title: 'Menyusun kalimat sederhana', arab: 'تَرْكِيبُ الْجُمْلَةِ', status: 'locked' },
]

export const phrase = {
  arab: 'مَرْحَبًا، اِسْمِي أَحْمَدُ',
  latin: 'Marhaban, ismii Ahmad.',
  arti: 'Halo, nama saya Ahmad.',
}

export const programs = [
  { title: 'Kelas Dewasa', description: 'Bangun fondasi bahasa Arab dengan materi bertahap dan pendampingan pengajar.', href: 'https://kursuskuba.com/program/reguler-dewasa', tag: 'Terstruktur', icon: 'book' },
  { title: 'Kelas Anak', description: 'Aktivitas dan materi yang dirancang agar anak belajar dengan menyenangkan.', href: 'https://kursuskuba.com/program/bahasa-arab-anak', tag: 'Belajar seru', icon: 'sparkles' },
  { title: 'Kelas Express', description: 'Fokus pada keterampilan bahasa Arab pilihan dalam program yang ringkas.', href: 'https://kursuskuba.com/program/kelas-express', tag: 'Fokus tujuan', icon: 'zap' },
  { title: 'Privat Eksklusif', description: 'Belajar personal dengan jadwal dan fokus materi yang lebih fleksibel.', href: 'https://kursuskuba.com/program/kelas-privat', tag: 'Personal', icon: 'user' },
  { title: 'E-Learning', description: 'Akses materi secara fleksibel untuk belajar kapan saja dan di mana saja.', href: 'https://kursuskuba.com/e-learning', tag: 'Fleksibel', icon: 'play' },
  { title: 'Webinar', description: 'Perluas wawasan bahasa Arab melalui sesi tematik bersama pengajar.', href: 'https://kursuskuba.com/program/webinar', tag: 'Tematik', icon: 'video' },
]
