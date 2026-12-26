export type SpeakingLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1'

export const SPEAKING_LEVELS: SpeakingLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1']

export const LEVEL_LABELS: Record<SpeakingLevel, { name: string; subtitle: string }> = {
  A1: { name: 'Pemula', subtitle: 'Salam, ta’aruf & kalimat dasar' },
  A2: { name: 'Dasar', subtitle: 'Aktivitas harian, kafe & perjalanan' },
  B1: { name: 'Menengah', subtitle: 'Umrah, nahwu-sharaf & diskusi terarah' },
  B2: { name: 'Lanjutan', subtitle: 'Wawancara kerja, opini & budaya Arab' },
  C1: { name: 'Mahir', subtitle: 'Retorika balaghah & presentasi ilmiah' },
}

export type PracticeCategory =
  | 'semua'
  | 'taaruf'
  | 'sehari-hari'
  | 'umrah'
  | 'akademik'
  | 'bisnis'

export type ScenarioId =
  | `lesson-${string}`
  | 'taaruf'
  | 'kafe'
  | 'umrah'
  | 'wawancara'
  | 'nahwu'
  | 'sharaf'
  | 'quran'
  | 'budaya'
  | 'debat'
  | 'balaghah'
  | 'konferensi'

export type TutorGender = 'male' | 'female'

export type SessionMode = '60detik' | 'panggilan' | 'ujian'

export interface VocabHint {
  arab: string
  latin: string
  arti: string
}

export interface SpeakingTopic {
  id: string
  category: Exclude<PracticeCategory, 'semua'>
  level: SpeakingLevel
  title: string
  arabPrompt: string
  latinPrompt: string
  idPrompt: string
  durationSeconds: number
  hints: VocabHint[]
  sampleTranscript: string
  conversation?: ConversationTurn[]
}

export interface ConversationTurn {
  arabic: string
  latin: string
  indonesian: string
  tip?: string
  replies?: VocabHint[]
}

export interface CallScenario {
  id: ScenarioId
  title: string
  subtitle: string
  arabTitle: string
  level: SpeakingLevel
  focus: string
  starterArabic: string
  starterLatin: string
  starterIndonesian: string
  quickReplies: VocabHint[]
  topicId?: string
  situation?: string
  goals?: string[]
  requiredTurns?: number
  conversation?: ConversationTurn[]
}

export interface ExamQuestion {
  part: 1 | 2 | 3
  label: string
  arab: string
  latin: string
  indonesian: string
  prepSeconds: number
  speakSeconds: number
  sampleTranscript: string
}

export interface ExamTrack {
  id: string
  title: string
  subtitle: string
  levelRange: string
  badge: string
  questions: ExamQuestion[]
}

export interface MetricBreakdown {
  fluency: number
  pronunciation: number
  grammar: number
  vocabulary: number
}

export interface SpeechCorrection {
  original: string
  better: string
  latin: string
  explanation: string
}

export interface BetterWordSuggestion {
  basic: string
  upgraded: string
  latin: string
  meaning: string
}

export interface FillerFinding {
  word: string
  count: number
}

export interface SpeechReport {
  id: string
  createdAt: string
  mode: SessionMode
  topicTitle: string
  transcript: string
  durationSeconds: number
  overallScore: number
  estimatedLevel: SpeakingLevel
  toaflBand: string
  metrics: MetricBreakdown
  wordsCount: number
  arabicWordsCount: number
  uniqueWordsCount: number
  wordsPerMinute: number
  pausesCount: number
  fillerCount: number
  fillers: FillerFinding[]
  summary: string
  strengths: string[]
  improvements: string[]
  corrections: SpeechCorrection[]
  betterVocabulary: BetterWordSuggestion[]
  microDrill: {
    instruction: string
    arab: string
    latin: string
    meaning: string
  }
  xpEarned: number
  source: 'ai' | 'local'
}

export interface CallMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  arabic?: string
  latin?: string
  indonesian?: string
  tip?: string
  timestamp: string
}

export interface SavedSession {
  id: string
  mode: SessionMode
  title: string
  score: number
  level: SpeakingLevel
  durationSeconds: number
  xpEarned: number
  createdAt: string
  metrics: MetricBreakdown
  wordsPerMinute: number
  fillerCount: number
}

export interface LocalProgress {
  streak: number
  lastPracticeDate: string | null
  dailyGoalMinutes: number
  totalXp: number
  totalSpeakingSeconds: number
  sessions: SavedSession[]
  completedTutorScenarioIds: ScenarioId[]
}

export interface PublicUserStats {
  xp: number
  streak: number
  totalSpeakingSeconds: number
  lastPracticeDate: string | null
  recentSessions: SavedSession[]
}
