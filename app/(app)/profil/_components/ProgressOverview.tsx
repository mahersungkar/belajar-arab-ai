'use client'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { Award, Bookmark, Flame, Mic, PhoneCall, Plus, RotateCcw, Settings } from 'lucide-react'
import { loadLocalProgress, updateDailyGoal } from '@/lib/arabic/storage'
import type { LocalProgress, PublicUserStats, SavedSession } from '@/lib/arabic/types'
import StreakCalendar from './StreakCalendar'
import ProfileSettingsModal from './ProfileSettingsModal'

const MODE_LABELS: Record<SavedSession['mode'], string> = {
  '60detik': '60 Detik',
  panggilan: 'Panggilan AI',
  ujian: 'Mock TOAFL',
}

const MODE_ICONS = {
  '60detik': Mic,
  panggilan: PhoneCall,
  ujian: Award,
}

export default function ProgressOverview({
  serverStats,
  initials = 'KA',
  isSignedIn = false,
  displayName = 'Penuntut Ilmu KUBA',
  badgeLabel = 'TAMU',
  subLabel = 'Progres tersimpan di perangkat',
}: {
  serverStats: PublicUserStats | null
  initials?: string
  isSignedIn?: boolean
  displayName?: string
  badgeLabel?: string
  subLabel?: string
}) {
  const [local, setLocal] = useState<LocalProgress | null>(null)
  const [showSettings, setShowSettings] = useState(false)

  useEffect(() => {
    setLocal(loadLocalProgress())
  }, [])

  const merged = useMemo(() => {
    const sessions = local?.sessions?.length ? local.sessions : serverStats?.recentSessions ?? []
    const streak = Math.max(serverStats?.streak ?? 0, local?.streak ?? 0)
    const xp = Math.max(serverStats?.xp ?? 0, local?.totalXp ?? 0)
    const totalSeconds = Math.max(
      serverStats?.totalSpeakingSeconds ?? 0,
      local?.totalSpeakingSeconds ?? 0
    )
    return {
      streak,
      xp,
      totalMinutes: Math.round((totalSeconds / 60) * 10) / 10,
      goal: local?.dailyGoalMinutes ?? 5,
      sessions,
    }
  }, [local, serverStats])

  function handleGoalChange(minutes: number) {
    setLocal(updateDailyGoal(minutes))
  }

  const firstLetter = displayName.trim()[0]?.toLowerCase() ?? 'k'

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowSettings(true)}
          aria-label="Pengaturan akun dan target"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.08] text-white/85 transition hover:bg-white/15"
        >
          <Settings size={18} />
        </button>
      </div>

      <section className="!mt-1 flex items-center gap-4 px-1">
        <span className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-full bg-[#e66820] text-[30px] font-bold text-white shadow-[0_8px_24px_rgba(230,104,32,0.3)]">
          {firstLetter}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[22px] font-bold tracking-tight text-white">
            {displayName}
          </h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[#d89c3a] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#0b0d12]">
              {badgeLabel}
            </span>
            <span className="text-xs text-[#9ca3af]">{subLabel}</span>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <div className="relative rounded-2xl border border-white/10 bg-[#151822] p-4">
          <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#261f1b] text-[#f97316]">
            <Flame size={17} fill="currentColor" />
          </span>
          <p className="mt-1 text-[28px] font-bold leading-none text-white tabular-nums">
            {merged.streak}
          </p>
          <p className="mt-2.5 text-xs font-medium text-[#8d95a5]">Hari Streak</p>
        </div>

        <div className="relative rounded-2xl border border-white/10 bg-[#151822] p-4">
          <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#152522] text-[#10b981]">
            <Bookmark size={16} fill="currentColor" />
          </span>
          <p className="mt-1 text-[28px] font-bold leading-none text-white tabular-nums">
            {merged.xp}
          </p>
          <p className="mt-2.5 text-xs font-medium text-[#8d95a5]">Total XP</p>
        </div>
      </div>

      <section className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#151822] px-4 py-3.5">
        <div className="min-w-0">
          <p className="text-sm font-bold text-white">Butuh bimbingan kelas?</p>
          <p className="mt-0.5 truncate text-xs text-[#8d95a5]">
            Hubungi pengajar KUBA untuk program intensif
          </p>
        </div>
        <a
          href="https://kursuskuba.com/#program"
          target="_blank"
          rel="noreferrer"
          className="shrink-0 rounded-full bg-[#252a38] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#31384b]"
        >
          Hubungi Kami
        </a>
      </section>

      <section aria-label="Target latihan harian">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-white">Target Harian</h2>
          <button
            type="button"
            onClick={() => handleGoalChange(5)}
            aria-label="Reset target harian ke 5 menit"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.08] text-[#9ca3af] transition hover:text-white"
          >
            <RotateCcw size={13} />
          </button>
        </div>

        <div className="mt-3 rounded-2xl border border-white/10 bg-[#151822] px-5 py-6 text-center">
          <div className="flex items-center justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#818cf8] text-sm font-bold text-white shadow-md">
              {initials}
            </span>
            <span className="-ml-3 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#1d2230] text-white/75 backdrop-blur-sm">
              <Plus size={18} />
            </span>
          </div>

          <h3 className="mt-3.5 text-base font-bold text-white">Jaga konsistensi bicaramu</h3>
          <p className="mt-1 text-xs text-[#8d95a5]">
            Target bicara {merged.goal} menit per hari · Total {merged.totalMinutes} mnt
          </p>

          <div className="mt-4 inline-flex items-center gap-2">
            {[3, 5, 10].map((minutes) => (
              <button
                key={minutes}
                type="button"
                onClick={() => handleGoalChange(minutes)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  merged.goal === minutes
                    ? 'bg-white text-[#0b0d12]'
                    : 'bg-[#252a38] text-[#cbd2df] hover:bg-[#31384b]'
                }`}
              >
                {minutes} mnt
              </button>
            ))}
          </div>
        </div>
      </section>

      <StreakCalendar streak={merged.streak} sessions={merged.sessions} />

      <section className="rounded-2xl border border-white/10 bg-[#151822] p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-white">Riwayat Latihan Terakhir</h2>
          <Link href="/latihan" className="text-xs font-semibold text-[#e2b46a] hover:underline">
            + Latihan baru
          </Link>
        </div>

        {merged.sessions.length === 0 ? (
          <div className="mt-3 rounded-xl bg-white/[0.03] p-4 text-center">
            <p className="text-xs font-semibold text-[#cbd2df]">Belum ada sesi tercatat.</p>
            <Link
              href="/latihan"
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0b0d12]"
            >
              <Mic size={13} /> Mulai 60 Detik
            </Link>
          </div>
        ) : (
          <ul className="mt-3 space-y-2">
            {merged.sessions.slice(0, 6).map((session) => {
              const Icon = MODE_ICONS[session.mode]
              return (
                <li
                  key={session.id}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#e2b46a]">
                    <Icon size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-white">{session.title}</p>
                    <p className="mt-0.5 text-[11px] text-[#8d95a5]">
                      {MODE_LABELS[session.mode]} · {session.durationSeconds} dtk ·{' '}
                      {session.wordsPerMinute} kpm
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-white">{session.score}</p>
                    <p className="text-[10px] font-semibold text-[#e2b46a]">
                      Lv.{session.level} · +{session.xpEarned} XP
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      {showSettings && (
        <ProfileSettingsModal
          currentGoal={merged.goal}
          isSignedIn={isSignedIn}
          onGoalChange={handleGoalChange}
          onResetLocal={() => setLocal(loadLocalProgress())}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  )
}
