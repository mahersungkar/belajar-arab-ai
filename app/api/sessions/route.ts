import { NextResponse } from 'next/server'
import { getUser } from '@/lib/session'
import { appendUserSession } from '@/lib/store'
import type { SavedSession, SessionMode, SpeakingLevel } from '@/lib/arabic/types'

const VALID_MODES = new Set<SessionMode>(['60detik', 'panggilan', 'ujian'])
const VALID_LEVELS = new Set<SpeakingLevel>(['A1', 'A2', 'B1', 'B2', 'C1'])

function isSavedSession(value: unknown): value is SavedSession {
  if (!value || typeof value !== 'object') return false
  const s = value as Record<string, unknown>
  if (typeof s.id !== 'string' || typeof s.title !== 'string') return false
  if (!VALID_MODES.has(s.mode as SessionMode)) return false
  if (!VALID_LEVELS.has(s.level as SpeakingLevel)) return false
  if (typeof s.score !== 'number' || typeof s.durationSeconds !== 'number' || typeof s.xpEarned !== 'number') return false
  if (!s.metrics || typeof s.metrics !== 'object') return false
  return true
}

export async function POST(request: Request) {
  const user = await getUser()
  if (!user) {
    return NextResponse.json({ saved: false, reason: 'guest' })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Payload tidak valid.' }, { status: 400 })
  }

  if (!isSavedSession(body)) {
    return NextResponse.json({ error: 'Format sesi tidak lengkap.' }, { status: 400 })
  }

  const sanitized: SavedSession = {
    id: body.id.slice(0, 80),
    mode: body.mode,
    title: body.title.slice(0, 120),
    score: Math.max(0, Math.min(100, Math.round(body.score))),
    level: body.level,
    durationSeconds: Math.max(1, Math.min(1800, Math.round(body.durationSeconds))),
    xpEarned: Math.max(5, Math.min(150, Math.round(body.xpEarned))),
    createdAt: new Date().toISOString(),
    metrics: {
      fluency: Math.max(0, Math.min(100, Math.round(body.metrics.fluency))),
      pronunciation: Math.max(0, Math.min(100, Math.round(body.metrics.pronunciation))),
      grammar: Math.max(0, Math.min(100, Math.round(body.metrics.grammar))),
      vocabulary: Math.max(0, Math.min(100, Math.round(body.metrics.vocabulary))),
    },
    wordsPerMinute: Math.max(0, Math.min(300, Math.round(body.wordsPerMinute ?? 0))),
    fillerCount: Math.max(0, Math.min(100, Math.round(body.fillerCount ?? 0))),
  }

  const updated = await appendUserSession(user.id, sanitized)
  return NextResponse.json({
    saved: Boolean(updated),
    xp: updated?.xp ?? user.xp,
    streak: updated?.streak ?? user.streak ?? 0,
  })
}
