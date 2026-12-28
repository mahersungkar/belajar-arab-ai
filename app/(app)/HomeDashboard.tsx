'use client'
import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { stopCardAudio } from '@/lib/arabic/cardAudio'
import { Flame, Search } from 'lucide-react'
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
import SupplementExercise from './_components/SupplementExercise'

interface HomeDashboardProps {
  firstName: string
  serverStats: PublicUserStats | null
}

// Updating this small indicator does not re-render the 660 exercise buttons.
function ReadingPosition({ onLevel }: { onLevel: (level: SpeakingLevel) => void }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const scroller = document.getElementById('main-scroll')
    if (!scroller) return
    const cards = scroller.querySelectorAll<HTMLElement>('article[data-unit]')
    let frame = 0
    const update = () => {
      frame = 0
      const y = scroller.getBoundingClientRect().top + Math.min(220, scroller.clientHeight * 0.35)
      let lo = 0,
        hi = cards.length
      while (lo < hi) {
        const mid = (lo + hi) >> 1
        if (cards[mid].getBoundingClientRect().top <= y) lo = mid + 1
        else hi = mid
      }
      const next = Math.max(0, lo - 1)
      setIndex(next)
      onLevel(SPEAKING_TOPICS[next].level)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    scroller.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      scroller.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [onLevel])
  return (
    <div className="sticky top-0 z-10 mt-2 flex min-h-11 items-center justify-between border-b border-white/10 bg-[#090a0f]/95 px-1 text-sm font-semibold tabular-nums">
      <span>
        {SPEAKING_TOPICS[index].level} · Unit {index + 1} / {SPEAKING_TOPICS.length}
      </span>
      <button
        type="button"
        className="flex min-h-11 items-center gap-2 text-[#ffcf80]"
        onClick={() => {
          const field = document.getElementById('cari-unit')
          field?.scrollIntoView({ block: 'center' })
          field?.focus({ preventScroll: true })
        }}
      >
        <Search size={16} /> Cari unit
      </button>
    </div>
  )
}

export default function HomeDashboard({ firstName, serverStats }: HomeDashboardProps) {
  const [local, setLocal] = useState<LocalProgress | null>(null)
  const [notesTopic, setNotesTopic] = useState<SpeakingTopic | null>(null)
  const [exercise, setExercise] = useState<{
    topic: SpeakingTopic
    activity: number
    audio?: AudioContext
  } | null>(null)
  const [query, setQuery] = useState('')
  const [searchError, setSearchError] = useState('')
  useEffect(() => () => stopCardAudio(), [])
  const startExercise = (topic: SpeakingTopic, activity: number) => {
    stopCardAudio()
    let audio: AudioContext | undefined
    if (activity === 6) {
      try {
        const Ctx =
          window.AudioContext ||
          (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
        if (Ctx) {
          audio = new Ctx()
          void audio.resume().catch(() => {})
        }
      } catch {
        /* Native MP3 controls remain available. */
      }
    }
    setExercise({ topic, activity, audio })
  }
  const closeExercise = useCallback(() => setExercise(null), [])
  const [activeNavLevel, setActiveNavLevel] = useState<SpeakingLevel>('A1')

  useEffect(() => {
    const progress = loadLocalProgress()
    setLocal(progress)
  }, [])

  const stats = useMemo(() => {
    const streak = Math.max(serverStats?.streak ?? 0, local?.streak ?? 0)
    const totalXp = Math.max(serverStats?.xp ?? 0, local?.totalXp ?? 0)
    const sessions = local?.sessions?.length ? local.sessions : (serverStats?.recentSessions ?? [])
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
    [],
  )

  const jumpTo = useCallback((level: SpeakingLevel, topic?: SpeakingTopic) => {
    setActiveNavLevel(level)
    document.getElementById(`unit-${topic?.id ?? level}`)?.scrollIntoView({
      behavior: 'instant',
      block: 'start',
    })
  }, [])
  const findUnit = () => {
    const value = query
      .trim()
      .toLowerCase()
      .replace(/^unit\s*/, '')
    const number = Number(value)
    const topic =
      Number.isInteger(number) && number >= 1
        ? SPEAKING_TOPICS[number - 1]
        : SPEAKING_TOPICS.find((t) => t.title.toLowerCase().includes(value))
    if (!value || !topic) {
      setSearchError('Unit tidak ditemukan. Cari nomor 1–110 atau judul.')
      return
    }
    document.getElementById('cari-unit')?.blur()
    setSearchError('')
    jumpTo(topic.level, topic)
  }

  const goalProgress = Math.min(
    100,
    Math.round((stats.todayMinutes / Math.max(1, stats.dailyGoalMinutes)) * 100),
  )
  const completedTopicCount = SPEAKING_TOPICS.filter(
    (topic) =>
      stats.completedScores.has(topic.title) ||
      local?.completedTutorScenarioIds.includes(`lesson-${topic.id}`),
  ).length

  return (
    <div className="relative min-h-full bg-[radial-gradient(ellipse_at_50%_-6%,rgba(197,149,82,0.14),transparent_38%)] px-4 pb-14 pt-4">
      <header className="flex items-center justify-between gap-3 px-1">
        <div>
          <h1 className="truncate text-[22px] font-bold tracking-tight text-white">Halo {firstName}!</h1>
          <p className="text-[11px] font-medium text-[#cbb07d]">
            {completedTopicCount}/{SPEAKING_TOPICS.length} unit · {CURRICULUM_SESSION_COUNT} sesi materi ·{' '}
            {stats.totalXp} XP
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

      <nav
        id="pilih-level"
        aria-label="Pilih level belajar"
        className="mt-5 scroll-mt-4 flex gap-2 overflow-x-auto pb-2"
      >
        {SPEAKING_LEVELS.map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => jumpTo(level)}
            aria-pressed={activeNavLevel === level}
            className={`min-h-11 min-w-12 shrink-0 rounded-full border px-4 py-2 text-xs font-bold ${activeNavLevel === level ? 'border-[#c99552] bg-[#c99552] text-white' : 'border-white/15 text-[#cbb07d] hover:bg-white/5'}`}
          >
            {level}
          </button>
        ))}
      </nav>
      <p className="mt-2 hidden text-xs leading-5 text-[#969eae] sm:block">
        Semua unit 1–110 tampil berurutan di halaman ini. Gulir ke bawah atau gunakan pilihan level dan
        pencarian untuk melompat.
      </p>

      <form
        className="mt-3 flex flex-wrap items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          findUnit()
        }}
      >
        <input
          id="cari-unit"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari nomor atau judul unit"
          aria-label="Cari unit"
          className="min-w-0 flex-1 rounded-xl border border-white/15 bg-[#1b1c24] px-3 py-2.5 text-sm text-white"
        />
        <button
          type="submit"
          className="rounded-xl bg-[#c99552] px-4 py-2.5 text-sm font-bold text-[#211509]"
        >
          Cari
        </button>
        {searchError && (
          <p role="status" className="w-full text-xs text-[#ffcf80]">
            {searchError}
          </p>
        )}
      </form>
      <ReadingPosition onLevel={setActiveNavLevel} />
      <div className="mt-5 space-y-10">
        {topicsByLevel.map((group) => (
          <UnitTimelineSection
            key={group.level}
            unitNumber={group.unitNumber}
            level={group.level}
            topics={group.topics}
            completedScores={stats.completedScores}
            completedScenarioIds={local?.completedTutorScenarioIds ?? []}
            onOpenNotes={(topic) => setNotesTopic(topic)}
            onOpenExercise={startExercise}
          />
        ))}
      </div>

      {exercise && (
        <SupplementExercise
          audio={exercise.audio}
          topic={exercise.topic}
          activity={exercise.activity}
          onClose={closeExercise}
        />
      )}
      {notesTopic && <DailyNotesModal topic={notesTopic} onClose={() => setNotesTopic(null)} />}
    </div>
  )
}
