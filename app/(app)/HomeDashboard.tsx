'use client'
import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowDown, Flame } from 'lucide-react'
import { CURRICULUM_SESSION_COUNT, SPEAKING_TOPICS } from '@/lib/arabic/data'
import { getTodaySpeakingSeconds, loadLocalProgress } from '@/lib/arabic/storage'
import {
  SPEAKING_LEVELS,
  type LocalProgress,
  type PublicUserStats,
  type SavedSession,
  type SpeakingLevel,
  type SpeakingTopic,
} from '@/lib/arabic/types'
import DailyNotesModal from './_components/DailyNotesModal'
import UnitTimelineSection from './_components/UnitTimelineSection'

interface HomeDashboardProps {
  firstName: string
  serverStats: PublicUserStats | null
}

export default function HomeDashboard({ firstName, serverStats }: HomeDashboardProps) {
  const [local, setLocal] = useState<LocalProgress | null>(null)
  const [notesTopic, setNotesTopic] = useState<SpeakingTopic | null>(null)
  const [activeNavLevel, setActiveNavLevel] = useState<SpeakingLevel>('A1')

  useEffect(() => {
    const progress = loadLocalProgress()
    setLocal(progress)
    const doneTitles = new Set(progress.sessions.map((s) => s.title))
    const nextUnfinished = SPEAKING_TOPICS.find((t) => !doneTitles.has(t.title) && !progress.completedTutorScenarioIds.includes(`lesson-${t.id}`))
    if (nextUnfinished) setActiveNavLevel(nextUnfinished.level)
  }, [])

  const stats = useMemo(() => {
    const streak = Math.max(serverStats?.streak ?? 0, local?.streak ?? 0)
    const totalXp = Math.max(serverStats?.xp ?? 0, local?.totalXp ?? 0)
    const sessions = local?.sessions?.length ? local.sessions : serverStats?.recentSessions ?? []
    const todaySeconds = getTodaySpeakingSeconds(sessions)

    const completedScores = new Map<string, number>()
    for (const s of sessions as SavedSession[]) {
      const prev = completedScores.get(s.title) ?? 0
      if (s.score > prev) completedScores.set(s.title, s.score)
    }

    return {
      streak,
      totalXp,
      completedScores,
      dailyGoalMinutes: local?.dailyGoalMinutes ?? 5,
      todayMinutes: Math.max(0, Math.round((todaySeconds / 60) * 10) / 10),
    }
  }, [local, serverStats])

  const topicsByLevel = useMemo(
    () =>
      SPEAKING_LEVELS.map((level) => ({
        // SPEAKING_TOPICS sudah terurut per level, jadi nomor unit berlanjut antar level.
        unitNumber: SPEAKING_TOPICS.findIndex((topic) => topic.level === level) + 1,
        level,
        topics: SPEAKING_TOPICS.filter((topic) => topic.level === level),
      })),
    []
  )

  const handleScrollNextLevel = useCallback(() => {
    const idx = SPEAKING_LEVELS.indexOf(activeNavLevel)
    const nextLevel = SPEAKING_LEVELS[(idx + 1) % SPEAKING_LEVELS.length]
    setActiveNavLevel(nextLevel)
    document.getElementById('pilih-level')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [activeNavLevel])

  const goalProgress = Math.min(
    100,
    Math.round((stats.todayMinutes / Math.max(1, stats.dailyGoalMinutes)) * 100)
  )
  const completedTopicCount = SPEAKING_TOPICS.filter((topic) =>
    stats.completedScores.has(topic.title) || local?.completedTutorScenarioIds.includes(`lesson-${topic.id}`)
  ).length

  return (
    <div className="relative min-h-full bg-[radial-gradient(ellipse_at_50%_-6%,rgba(197,149,82,0.14),transparent_38%)] px-4 pb-14 pt-4">
      <header className="flex items-center justify-between gap-3 px-1">
        <div>
          <h1 className="truncate text-[22px] font-bold tracking-tight text-white">
            Halo {firstName}!
          </h1>
          <p className="text-[11px] font-medium text-[#cbb07d]">
            {completedTopicCount}/{SPEAKING_TOPICS.length} unit · {CURRICULUM_SESSION_COUNT} sesi materi · {stats.totalXp} XP
          </p>
        </div>
        <Link
          href="/profil"
          aria-label={`Streak ${stats.streak} hari. Buka profil`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/10 bg-[#1b1c24] px-3 py-1.5 text-sm font-bold text-white transition hover:border-[#c99552]/50"
        >
          <Flame size={15} className="text-[#c99552]" fill="currentColor" />
          <span className="tabular-nums">{stats.streak}</span>
        </Link>
      </header>

      <div className="mt-3 rounded-2xl border border-white/10 bg-[#141720] px-4 py-2.5">
        <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
          <span className="text-[#969eae]">Target bicara hari ini</span>
          <span className="text-[#e3b86b]">
            {stats.todayMinutes}/{stats.dailyGoalMinutes} menit
          </span>
        </div>
        <div
          className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10"
          role="progressbar"
          aria-label="Progres target bicara harian"
          aria-valuemin={0}
          aria-valuemax={stats.dailyGoalMinutes}
          aria-valuenow={Math.min(stats.dailyGoalMinutes, stats.todayMinutes)}
        >
          <div
            className="h-full rounded-full bg-[#c99552] transition-all duration-700"
            style={{ width: `${goalProgress}%` }}
          />
        </div>
      </div>

      <nav id="pilih-level" aria-label="Pilih level belajar" className="mt-5 scroll-mt-4 flex gap-2 overflow-x-auto pb-2">
        {SPEAKING_LEVELS.map((level) => <button key={level} type="button" onClick={() => setActiveNavLevel(level)} aria-pressed={activeNavLevel === level}
          className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold ${activeNavLevel === level ? 'border-[#c99552] bg-[#c99552] text-white' : 'border-white/15 text-[#cbb07d] hover:bg-white/5'}`}>{level}</button>)}
      </nav>
      <p className="mt-2 text-xs leading-5 text-[#969eae]">Pilih unit atau topik untuk langsung diajak ngobrol oleh tutor. Semua level bisa dicoba; mulai dari A1 jika baru belajar.</p>

      <div className="mt-5 space-y-10">
        {topicsByLevel.filter((group) => group.level === activeNavLevel).map((group) => (
          <UnitTimelineSection
            key={group.level}
            unitNumber={group.unitNumber}
            level={group.level}
            topics={group.topics}
            completedScores={stats.completedScores}
            completedScenarioIds={local?.completedTutorScenarioIds ?? []}
            onOpenNotes={(topic) => setNotesTopic(topic)}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={handleScrollNextLevel}
        aria-label="Buka level berikutnya"
        className="fixed bottom-24 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-[#1a1d26]/90 text-white shadow-lg backdrop-blur-md transition hover:bg-[#242834] sm:absolute"
      >
        <ArrowDown size={18} />
      </button>

      {notesTopic && (
        <DailyNotesModal topic={notesTopic} onClose={() => setNotesTopic(null)} />
      )}
    </div>
  )
}
