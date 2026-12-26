import { normalizeArabic } from './analyzer'

export interface WordMatchResult {
  word: string
  matched: boolean
}

export interface RespeakEvaluation {
  accuracy: number
  spoken: string
  matchedCount: number
  totalCount: number
  words: WordMatchResult[]
  feedback: string
}

const PUNCTUATION = /[،,.!؟?;:()«»"'ـ…]/g

function tokenizeTarget(text: string): string[] {
  return text
    .replace(PUNCTUATION, ' ')
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((token) => /[\u0600-\u06FF]/.test(token))
}

function normalizeWord(word: string): string {
  return normalizeArabic(word)
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[^\u0600-\u06FF]/g, '')
    .trim()
}

function levenshtein(a: string, b: string): number {
  const m = a.length
  const n = b.length
  if (m === 0) return n
  if (n === 0) return m

  const prev = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = 1; i <= m; i += 1) {
    let corner = prev[0]
    prev[0] = i
    for (let j = 1; j <= n; j += 1) {
      const temp = prev[j]
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, corner + cost)
      corner = temp
    }
  }
  return prev[n]
}

function isFuzzyMatch(targetNorm: string, spokenNorms: string[]): boolean {
  if (!targetNorm) return false
  for (const candidate of spokenNorms) {
    if (!candidate) continue
    if (candidate === targetNorm) return true
    if (targetNorm.length >= 3 && Math.abs(candidate.length - targetNorm.length) <= 1) {
      if (levenshtein(targetNorm, candidate) <= 1) return true
    }
    if (targetNorm.length >= 5 && levenshtein(targetNorm, candidate) <= 2) {
      return true
    }
  }
  return false
}

export function evaluateRespeak(targetArabic: string, spokenText: string): RespeakEvaluation {
  const targetTokens = tokenizeTarget(targetArabic)
  const spokenNorms = tokenizeTarget(spokenText).map(normalizeWord).filter(Boolean)

  if (targetTokens.length === 0) {
    return {
      accuracy: 0,
      spoken: spokenText.trim(),
      matchedCount: 0,
      totalCount: 0,
      words: [],
      feedback: 'Belum ada target kalimat Arab yang bisa dinilai.',
    }
  }

  const words: WordMatchResult[] = targetTokens.map((word) => {
    const norm = normalizeWord(word)
    return { word, matched: isFuzzyMatch(norm, spokenNorms) }
  })

  const matchedCount = words.filter((item) => item.matched).length
  const accuracy = Math.round((matchedCount / targetTokens.length) * 100)

  let feedback = 'Ucapkan perlahan dan ulangi lagi agar semua kata tertangkap jelas.'
  if (accuracy >= 85) {
    feedback = 'Mumtaz! Pelafalan dan urutan katamu sudah sangat tepat.'
  } else if (accuracy >= 60) {
    feedback = 'Bagus! Coba perhatikan kata yang belum menyala hijau lalu ulangi sekali lagi.'
  }

  return {
    accuracy,
    spoken: spokenText.trim(),
    matchedCount,
    totalCount: targetTokens.length,
    words,
    feedback,
  }
}
