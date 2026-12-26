import type { LocalProgress, SavedSession, SpeechReport } from './types'
import { CALL_SCENARIOS } from './data'

const STORAGE_KEY = 'kuba_stimuler_progress_v1'

export const DEFAULT_PROGRESS: LocalProgress = {
  streak: 0,
  lastPracticeDate: null,
  dailyGoalMinutes: 5,
  totalXp: 0,
  totalSpeakingSeconds: 0,
  sessions: [],
  completedTutorScenarioIds: [],
}

function getLocalDateKey(now = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

function getTodayKey(): string { return getLocalDateKey() }

function isYesterday(dateKey: string): boolean {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  const yesterdayKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  return dateKey === yesterdayKey
}

export function loadLocalProgress(): LocalProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROGRESS
    const parsed = JSON.parse(raw) as Partial<LocalProgress>
    return {
      streak: typeof parsed.streak === 'number' ? parsed.streak : 0,
      lastPracticeDate: typeof parsed.lastPracticeDate === 'string' ? parsed.lastPracticeDate : null,
      dailyGoalMinutes: typeof parsed.dailyGoalMinutes === 'number' ? parsed.dailyGoalMinutes : 5,
      totalXp: typeof parsed.totalXp === 'number' ? parsed.totalXp : 0,
      totalSpeakingSeconds: typeof parsed.totalSpeakingSeconds === 'number' ? parsed.totalSpeakingSeconds : 0,
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions.slice(0, 30) : [],
      completedTutorScenarioIds: Array.isArray(parsed.completedTutorScenarioIds)
        ? parsed.completedTutorScenarioIds.filter(
            (id): id is LocalProgress['completedTutorScenarioIds'][number] =>
              typeof id === 'string' && CALL_SCENARIOS.some((scenario) => scenario.id === id)
          )
        : [],
    }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function saveLocalProgress(progress: LocalProgress): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    return
  }
}

export function computeNextStreak(currentStreak: number, lastPracticeDate: string | null): number {
  const today = getTodayKey()
  if (lastPracticeDate === today) return Math.max(1, currentStreak)
  if (lastPracticeDate && isYesterday(lastPracticeDate)) return Math.max(1, currentStreak) + 1
  return 1
}

export function recordLocalSession(session: SavedSession): LocalProgress {
  const current = loadLocalProgress()
  if (current.sessions.some((item) => item.id === session.id)) return current
  const today = getTodayKey()
  const updated: LocalProgress = {
    ...current,
    streak: computeNextStreak(current.streak, current.lastPracticeDate),
    lastPracticeDate: today,
    totalXp: current.totalXp + session.xpEarned,
    totalSpeakingSeconds: current.totalSpeakingSeconds + session.durationSeconds,
    sessions: [session, ...current.sessions.filter((item) => item.id !== session.id)].slice(0, 30),
  }
  saveLocalProgress(updated)
  return updated
}

export function updateDailyGoal(minutes: number): LocalProgress {
  const current = loadLocalProgress()
  const updated: LocalProgress = { ...current, dailyGoalMinutes: minutes }
  saveLocalProgress(updated)
  return updated
}

export function recordTutorScenarioCompletion(
  scenarioId: LocalProgress['completedTutorScenarioIds'][number]
): LocalProgress {
  const current = loadLocalProgress()
  if (current.completedTutorScenarioIds.includes(scenarioId)) return current

  const updated: LocalProgress = {
    ...current,
    completedTutorScenarioIds: [...current.completedTutorScenarioIds, scenarioId],
  }
  saveLocalProgress(updated)
  return updated
}

export function reportToSavedSession(report: SpeechReport): SavedSession {
  return {
    id: report.id,
    mode: report.mode,
    title: report.topicTitle,
    score: report.overallScore,
    level: report.estimatedLevel,
    durationSeconds: report.durationSeconds,
    xpEarned: report.xpEarned,
    createdAt: report.createdAt,
    metrics: report.metrics,
    wordsPerMinute: report.wordsPerMinute,
    fillerCount: report.fillerCount,
  }
}

export function getTodaySpeakingSeconds(sessions: SavedSession[]): number {
  const today = getTodayKey()
  return sessions
    .filter((s) => getLocalDateKey(new Date(s.createdAt)) === today)
    .reduce((sum, s) => sum + s.durationSeconds, 0)
}
