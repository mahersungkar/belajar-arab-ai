import type {
  BetterWordSuggestion,
  FillerFinding,
  MetricBreakdown,
  SessionMode,
  SpeakingLevel,
  SpeechCorrection,
  SpeechReport,
} from './types'

const FILLER_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: 'يعني', regex: /ي[ع]ني/g },
  { label: 'امم', regex: /(?:^|\s)(ام+|أم+|مم+)(?=\s|$|[،,.])/g },
  { label: 'آه / اه', regex: /(?:^|\s)(آه|ااه|اَه)(?=\s|$|[،,.])/g },
  { label: 'eh / ehm', regex: /\b(eh+|ehm+|umm+|uh+|anu)\b/gi },
]

const UPGRADE_DICTIONARY: BetterWordSuggestion[] = [
  { basic: 'أحب', upgraded: 'أَسْتَمْتِعُ بِـ', latin: 'astamti‘u bi', meaning: 'sangat menikmati' },
  { basic: 'جيد', upgraded: 'مُمْتَازٌ / رَائِعٌ', latin: 'mumtaaz / raa’i‘', meaning: 'luar biasa / sangat baik' },
  { basic: 'كثير', upgraded: 'عَدَدٌ كَبِيرٌ', latin: '‘adadun kabiir', meaning: 'sangat banyak' },
  { basic: 'أريد', upgraded: 'أَطْمَحُ إِلَى', latin: 'athmahu ilaa', meaning: 'bercita-cita / ingin kuat' },
  { basic: 'ثم', upgraded: 'وَبَعْدَ ذٰلِكَ', latin: 'wa ba‘da dzaalika', meaning: 'dan setelah itu' },
  { basic: 'أذهب', upgraded: 'أَتَوَجَّهُ إِلَى', latin: 'atawajjahu ilaa', meaning: 'menuju ke' },
  { basic: 'صعب', upgraded: 'يُمَثِّلُ تَحَدِّيًا', latin: 'yumatsilu tahaddiyan', meaning: 'merupakan tantangan' },
  { basic: 'جميل', upgraded: 'خَلَّابٌ / بَدِيعٌ', latin: 'khallaab / badii‘', meaning: 'sangat indah' },
]

const CONNECTORS = ['لان', 'ثم', 'بعد ذلك', 'من جهه', 'لذلك', 'اول', 'ايضا', 'لكن', 'حتى', 'بينما']
const STRIP_HARAKAT = /[\u064B-\u065F\u0670]/g
const ARABIC_WORD = /[\u0600-\u06FF]+/

export function normalizeArabic(text: string): string {
  return text.replace(STRIP_HARAKAT, '').replace(/[إأآا]/g, 'ا').replace(/ة/g, 'ه').trim()
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(value)))
}

function hasConnector(normalized: string): boolean {
  return CONNECTORS.some((word) => normalized.includes(word))
}

export function scoreToLevel(score: number): SpeakingLevel {
  if (score >= 88) return 'C1'
  if (score >= 76) return 'B2'
  if (score >= 62) return 'B1'
  if (score >= 46) return 'A2'
  return 'A1'
}

export function scoreToToaflBand(score: number): string {
  if (score >= 88) return '570–620 (Mumtaz)'
  if (score >= 76) return '510–569 (Jayyid Jiddan)'
  if (score >= 62) return '450–509 (Jayyid)'
  if (score >= 46) return '390–449 (Maqbul)'
  return '330–389 (Pemula)'
}

export interface RawSpeechMetrics {
  wordsCount: number
  arabicWordsCount: number
  uniqueWordsCount: number
  wordsPerMinute: number
  fillerCount: number
  fillers: FillerFinding[]
  pausesCount: number
  safeDuration: number
}

export function computeRawMetrics(
  transcript: string,
  durationSeconds: number,
  pausesCount = 0
): RawSpeechMetrics {
  const safeDuration = Math.max(5, Math.round(durationSeconds))
  const tokens = transcript
    .replace(/[،,.!؟?;:()"]/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean)

  const wordsCount = tokens.length
  const arabicWordsCount = tokens.filter((t) => ARABIC_WORD.test(t)).length
  const normalizedUnique = new Set(tokens.map((t) => normalizeArabic(t).toLowerCase()))
  const uniqueWordsCount = normalizedUnique.size
  const wordsPerMinute = Math.round((wordsCount / safeDuration) * 60)

  const fillers: FillerFinding[] = []
  let fillerCount = 0
  for (const pattern of FILLER_PATTERNS) {
    const matches = transcript.match(pattern.regex)
    if (matches && matches.length > 0) {
      fillers.push({ word: pattern.label, count: matches.length })
      fillerCount += matches.length
    }
  }

  return {
    wordsCount,
    arabicWordsCount,
    uniqueWordsCount,
    wordsPerMinute,
    fillerCount,
    fillers,
    pausesCount: Math.max(0, Math.round(pausesCount)),
    safeDuration,
  }
}

export function isFillerToken(token: string): boolean {
  const cleaned = token.replace(/[،,.!؟?;:()"]/g, '').trim()
  if (!cleaned) return false
  const normalized = normalizeArabic(cleaned)
  return (
    normalized === 'يعني' ||
    /^(ام+|مم+)$/.test(normalized) ||
    /^(اه|ااه)$/.test(normalized) ||
    /^(eh+|ehm+|umm+|uh+|anu)$/i.test(cleaned)
  )
}

function buildSummary(score: number, wpm: number, fillers: number): string {
  if (score >= 82) {
    return `Mantap! Kefasihanmu sudah terasa alami (${wpm} kata/menit) dengan hanya ${fillers} kata pengisi. Fokuskan latihan berikutnya pada variasi ungkapan formal.`
  }
  if (score >= 62) {
    return `Progres bagus! Pesanmu tersampaikan jelas (${wpm} kata/menit). Kurangi ${fillers > 0 ? `${fillers} kata pengisi` : 'jeda panjang'} dan tambahkan kata penghubung agar lebih mengalir.`
  }
  return 'Awal yang berani! Terus biasakan telinga dan lidah mengucapkan kalimat pendek berurutan. Ulangi topik yang sama sekali lagi untuk langsung merasakan peningkatan skor.'
}

export function buildLocalSpeechReport(params: {
  transcript: string
  durationSeconds: number
  topicTitle: string
  mode: SessionMode
  pausesCount?: number
}): SpeechReport {
  const raw = computeRawMetrics(params.transcript, params.durationSeconds, params.pausesCount)
  const normalized = normalizeArabic(params.transcript)
  const arabicRatio = raw.wordsCount > 0 ? raw.arabicWordsCount / raw.wordsCount : 0
  const lexicalDiversity = raw.wordsCount > 0 ? raw.uniqueWordsCount / raw.wordsCount : 0
  const usesConnectors = hasConnector(normalized)

  const pacePenalty =
    raw.wordsPerMinute < 45 ? 16 : raw.wordsPerMinute > 150 ? 12 : raw.wordsPerMinute < 65 ? 8 : 0
  const fluency = clamp(
    82 - pacePenalty - raw.fillerCount * 5 - raw.pausesCount * 3 + Math.min(10, raw.wordsCount / 4),
    28,
    96
  )
  const pronunciation = clamp(55 + arabicRatio * 34 - raw.fillerCount * 2, 30, 95)
  const grammarBase = raw.wordsCount >= 22 ? 78 : raw.wordsCount >= 12 ? 68 : 54
  const grammar = clamp(grammarBase + (usesConnectors ? 8 : 0) - raw.fillerCount * 3, 30, 94)
  const vocabulary = clamp(48 + lexicalDiversity * 36 + Math.min(14, raw.uniqueWordsCount * 0.45), 30, 96)

  const metrics: MetricBreakdown = { fluency, pronunciation, grammar, vocabulary }
  const overallScore = clamp(
    fluency * 0.3 + pronunciation * 0.22 + grammar * 0.24 + vocabulary * 0.24,
    30,
    97
  )

  const betterVocabulary = UPGRADE_DICTIONARY.filter((item) =>
    normalized.includes(normalizeArabic(item.basic))
  ).slice(0, 3)

  if (betterVocabulary.length < 2) {
    betterVocabulary.push(
      { basic: 'جيد', upgraded: 'مُمْتَازٌ', latin: 'mumtaaz', meaning: 'sangat baik' },
      { basic: 'لأن', upgraded: 'بِسَبَبِ ذٰلِكَ', latin: 'bisababi dzaalika', meaning: 'oleh karena itu' }
    )
  }

  const corrections: SpeechCorrection[] = []
  if (raw.fillerCount > 0) {
    corrections.push({
      original: raw.fillers.map((f) => f.word).join('، '),
      better: 'صَمْتٌ قَصِيرٌ ثُمَّ «وَبَعْدَ ذٰلِكَ»',
      latin: 'jeda tenang lalu “wa ba‘da dzaalika”',
      explanation: 'Ganti kata pengisi dengan jeda napas 1 detik agar gaya bicaramu terdengar lebih tenang dan meyakinkan.',
    })
  }
  if (!usesConnectors) {
    corrections.push({
      original: params.transcript.slice(0, 48).trim() || 'جملة قصيرة',
      better: 'أَوَّلًا ... ثُمَّ ... لِأَنَّ ...',
      latin: 'awwalan ... tsumma ... li’anna ...',
      explanation: 'Tambahkan kata penghubung agar ide antar kalimat terhubung mulus seperti penutur asli.',
    })
  }
  if (arabicRatio < 0.7 && raw.wordsCount > 0) {
    corrections.push({
      original: 'Campuran non-Arab terdeteksi',
      better: 'عَفْوًا، كَيْفَ أَقُولُ هٰذَا بِالْعَرَبِيَّةِ؟',
      latin: '‘afwan, kayfa aquulu haadzaa bil-‘arabiyyah?',
      explanation: 'Saat lupa satu kata, tetap bertahan dalam bahasa Arab dengan kalimat jembatan sederhana.',
    })
  }
  if (corrections.length === 0) {
    corrections.push({
      original: 'Struktur kalimat sudah cukup mengalir',
      better: 'وَمِنْ جِهَةٍ أُخْرَى، أَرَى أَنَّ ...',
      latin: 'wa min jihatin ukhraa, araa anna ...',
      explanation: 'Coba naikkan level dengan pembuka opini formal agar siap mencapai level B2/C1.',
    })
  }

  const strengths: string[] = []
  if (raw.wordsCount >= 20) {
    strengths.push(`Berhasil mengucapkan ${raw.wordsCount} kata dalam satu sesi tanpa berhenti terlalu awal.`)
  }
  if (raw.fillerCount <= 1) {
    strengths.push('Minim kata pengisi — delivery terdengar jauh lebih percaya diri.')
  }
  if (arabicRatio >= 0.8) {
    strengths.push('Konsistensi penuh berbahasa Arab sangat bagus.')
  }
  if (lexicalDiversity >= 0.65 && raw.wordsCount >= 10) {
    strengths.push('Variasi kosakata (mufradat) cukup beragam dan tidak monoton.')
  }
  if (strengths.length === 0) {
    strengths.push('Langkah awal yang hebat! Kamu berani mulai berbicara dalam bahasa Arab.')
  }

  const improvements: string[] = []
  if (raw.wordsPerMinute < 65) {
    improvements.push(`Tempo bicaramu ${raw.wordsPerMinute} kata/menit — coba tingkatkan bertahap menuju 80–115 kata/menit.`)
  }
  if (raw.wordsPerMinute > 140) {
    improvements.push(`Tempo bicaramu agak cepat (${raw.wordsPerMinute} kata/menit) — beri jeda di akhir kalimat agar makhraj tetap jelas.`)
  }
  if (raw.fillerCount > 1) {
    improvements.push(`Terdeteksi ${raw.fillerCount} kata pengisi. Latih jeda senyap 1 detik saat berpikir.`)
  }
  if (raw.wordsCount < 18) {
    improvements.push('Perpanjang jawabanmu dengan contoh singkat atau alasan menggunakan «لِأَنَّ».')
  }
  if (improvements.length === 0) {
    improvements.push('Tingkatkan penggunaan fi’il mudhari’ dan ungkapan formal untuk menembus skor 90+.')
  }

  const xpEarned = Math.max(15, Math.round(overallScore * 0.45 + Math.min(20, raw.safeDuration / 3)))

  return {
    id: `sr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    mode: params.mode,
    topicTitle: params.topicTitle,
    transcript: params.transcript.trim(),
    durationSeconds: raw.safeDuration,
    overallScore,
    estimatedLevel: scoreToLevel(overallScore),
    toaflBand: scoreToToaflBand(overallScore),
    metrics,
    wordsCount: raw.wordsCount,
    arabicWordsCount: raw.arabicWordsCount,
    uniqueWordsCount: raw.uniqueWordsCount,
    wordsPerMinute: raw.wordsPerMinute,
    pausesCount: raw.pausesCount,
    fillerCount: raw.fillerCount,
    fillers: raw.fillers,
    summary: buildSummary(overallScore, raw.wordsPerMinute, raw.fillerCount),
    strengths,
    improvements,
    corrections,
    betterVocabulary: betterVocabulary.slice(0, 3),
    microDrill: {
      instruction: 'Dengarkan lalu ucapkan ulang kalimat ini 2× dengan tenang dan harakat jelas:',
      arab: 'أَوَّلًا أَتَحَدَّثُ عَنْ تَجْرِبَتِي، وَبَعْدَ ذٰلِكَ أُوَضِّحُ السَّبَبَ بِثِقَةٍ.',
      latin: 'Awwalan atahaddatsu ‘an tajribatii, wa ba‘da dzaalika uwadhdhihus-sababa bitsiqah.',
      meaning: 'Pertama saya bercerita tentang pengalaman saya, lalu saya menjelaskan alasannya dengan percaya diri.',
    },
    xpEarned,
    source: 'local',
  }
}
