import { NextResponse } from 'next/server'
import { getUser } from '@/lib/session'
import { appendUserSession } from '@/lib/store'
import { buildLocalSpeechReport, scoreToLevel, scoreToToaflBand } from '@/lib/arabic/analyzer'
import { reportToSavedSession } from '@/lib/arabic/storage'
import type {
  BetterWordSuggestion,
  SessionMode,
  SpeechCorrection,
  SpeechReport,
} from '@/lib/arabic/types'

interface AnalyzePayload {
  transcript: string
  durationSeconds: number
  topicTitle: string
  mode?: SessionMode
  pausesCount?: number
}

interface AiFeedbackJson {
  overallScore?: number
  fluency?: number
  pronunciation?: number
  grammar?: number
  vocabulary?: number
  summary?: string
  strengths?: string[]
  improvements?: string[]
  corrections?: SpeechCorrection[]
  betterVocabulary?: BetterWordSuggestion[]
  microDrill?: {
    instruction?: string
    arab?: string
    latin?: string
    meaning?: string
  }
}

function isValidMode(value: unknown): value is SessionMode {
  return value === '60detik' || value === 'panggilan' || value === 'ujian'
}

function clampMetric(value: unknown, fallback: number): number {
  if (typeof value !== 'number' || Number.isNaN(value)) return fallback
  return Math.max(25, Math.min(98, Math.round(value)))
}

function parsePayload(raw: unknown): AnalyzePayload | null {
  if (!raw || typeof raw !== 'object') return null
  const body = raw as Record<string, unknown>
  if (typeof body.transcript !== 'string' || body.transcript.trim().length < 2 || body.transcript.length > 4000) {
    return null
  }
  if (typeof body.durationSeconds !== 'number' || Number.isNaN(body.durationSeconds)) return null
  if (typeof body.topicTitle !== 'string' || !body.topicTitle.trim()) return null

  return {
    transcript: body.transcript.trim(),
    durationSeconds: Math.max(5, Math.min(600, Math.round(body.durationSeconds))),
    topicTitle: body.topicTitle.trim().slice(0, 120),
    mode: isValidMode(body.mode) ? body.mode : '60detik',
    pausesCount: typeof body.pausesCount === 'number' ? Math.max(0, Math.min(60, Math.round(body.pausesCount))) : 0,
  }
}

async function fetchAiEnhancement(payload: AnalyzePayload, baseline: SpeechReport): Promise<SpeechReport | null> {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) return null

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
      temperature: 0.4,
      max_tokens: 700,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content:
            'Kamu adalah pelatih kefasihan bahasa Arab ala Stimuler untuk siswa Indonesia. Balas HANYA JSON valid dengan keys: overallScore (30-97), fluency, pronunciation, grammar, vocabulary, summary (bahasa Indonesia singkat hangat), strengths (array string <=3), improvements (array string <=3), corrections (array {original, better (Arab berharakat), latin, explanation}), betterVocabulary (array {basic, upgraded (Arab berharakat), latin, meaning}), microDrill ({instruction, arab, latin, meaning}).',
        },
        {
          role: 'user',
          content: JSON.stringify({
            topic: payload.topicTitle,
            transcript: payload.transcript,
            durationSeconds: payload.durationSeconds,
            wordsPerMinute: baseline.wordsPerMinute,
            fillerCount: baseline.fillerCount,
          }),
        },
      ],
    }),
    signal: AbortSignal.timeout(22_000),
  })

  if (!response.ok) return null
  const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> }
  const content = data.choices?.[0]?.message?.content
  if (!content) return null

  const parsed = JSON.parse(content) as AiFeedbackJson
  const overallScore = clampMetric(parsed.overallScore, baseline.overallScore)

  return {
    ...baseline,
    overallScore,
    estimatedLevel: scoreToLevel(overallScore),
    toaflBand: scoreToToaflBand(overallScore),
    metrics: {
      fluency: clampMetric(parsed.fluency, baseline.metrics.fluency),
      pronunciation: clampMetric(parsed.pronunciation, baseline.metrics.pronunciation),
      grammar: clampMetric(parsed.grammar, baseline.metrics.grammar),
      vocabulary: clampMetric(parsed.vocabulary, baseline.metrics.vocabulary),
    },
    summary: typeof parsed.summary === 'string' && parsed.summary.trim() ? parsed.summary.trim() : baseline.summary,
    strengths:
      Array.isArray(parsed.strengths) && parsed.strengths.length > 0
        ? parsed.strengths.slice(0, 3).map(String)
        : baseline.strengths,
    improvements:
      Array.isArray(parsed.improvements) && parsed.improvements.length > 0
        ? parsed.improvements.slice(0, 3).map(String)
        : baseline.improvements,
    corrections:
      Array.isArray(parsed.corrections) && parsed.corrections.length > 0
        ? parsed.corrections.slice(0, 3)
        : baseline.corrections,
    betterVocabulary:
      Array.isArray(parsed.betterVocabulary) && parsed.betterVocabulary.length > 0
        ? parsed.betterVocabulary.slice(0, 3)
        : baseline.betterVocabulary,
    microDrill:
      parsed.microDrill && parsed.microDrill.arab
        ? {
            instruction: parsed.microDrill.instruction ?? baseline.microDrill.instruction,
            arab: parsed.microDrill.arab,
            latin: parsed.microDrill.latin ?? '',
            meaning: parsed.microDrill.meaning ?? '',
          }
        : baseline.microDrill,
    xpEarned: Math.max(20, Math.round(overallScore * 0.5 + Math.min(20, baseline.durationSeconds / 3))),
    source: 'ai',
  }
}

export async function POST(request: Request) {
  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return NextResponse.json({ error: 'Format data tidak valid.' }, { status: 400 })
  }

  const payload = parsePayload(raw)
  if (!payload) {
    return NextResponse.json({ error: 'Transkrip minimal 2 karakter dan durasi wajib valid.' }, { status: 400 })
  }

  const baseline = buildLocalSpeechReport({
    transcript: payload.transcript,
    durationSeconds: payload.durationSeconds,
    topicTitle: payload.topicTitle,
    mode: payload.mode ?? '60detik',
    pausesCount: payload.pausesCount,
  })

  const user = await getUser()
  let report = baseline

  if (user && process.env.OPENAI_API_KEY) {
    try {
      const enhanced = await fetchAiEnhancement(payload, baseline)
      if (enhanced) report = enhanced
    } catch {
      report = baseline
    }
  }

  if (user) {
    await appendUserSession(user.id, reportToSavedSession(report))
  }

  return NextResponse.json({ report })
}
