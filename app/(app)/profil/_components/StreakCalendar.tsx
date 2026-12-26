'use client'
import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react'
import type { SavedSession } from '@/lib/arabic/types'

const MONTH_NAMES = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
]

const WEEKDAYS = ['M', 'S', 'S', 'R', 'K', 'J', 'S']

interface StreakCalendarProps {
  streak: number
  sessions: SavedSession[]
}

export default function StreakCalendar({ streak, sessions }: StreakCalendarProps) {
  const today = useMemo(() => new Date(), [])
  const [cursor, setCursor] = useState(() => ({
    year: today.getFullYear(),
    month: today.getMonth(),
  }))

  const activeDayKeys = useMemo(() => {
    const keys = new Set<string>()
    for (const session of sessions) {
      const d = new Date(session.createdAt)
      if (!Number.isNaN(d.getTime())) {
        keys.add(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`)
      }
    }
    return keys
  }, [sessions])

  const cells = useMemo(() => {
    const firstWeekday = new Date(cursor.year, cursor.month, 1).getDay()
    const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate()
    const result: Array<number | null> = []
    for (let i = 0; i < firstWeekday; i += 1) result.push(null)
    for (let day = 1; day <= daysInMonth; day += 1) result.push(day)
    return result
  }, [cursor.month, cursor.year])

  function shiftMonth(delta: number) {
    setCursor((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1)
      return { year: next.getFullYear(), month: next.getMonth() }
    })
  }

  return (
    <section aria-label="Kalender streak">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-white">Kalender Streak</h2>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1a1d26] px-3 py-1 text-xs font-bold text-white">
          <Flame size={13} className="text-[#9ca3af]" />
          <span className="tabular-nums">{streak}</span>
        </span>
      </div>

      <div className="mt-3 rounded-2xl border border-white/10 bg-[#151822] p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-base font-bold text-white">
            {MONTH_NAMES[cursor.month]} {cursor.year}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              aria-label="Bulan sebelumnya"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.07] text-[#cbd2df] transition hover:bg-white/15"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Bulan berikutnya"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.07] text-[#cbd2df] transition hover:bg-white/15"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-y-2 text-center">
          {WEEKDAYS.map((day, idx) => (
            <span key={`${day}-${idx}`} className="text-[11px] font-semibold text-[#7e8596]">
              {day}
            </span>
          ))}

          {cells.map((day, idx) => {
            if (day === null) return <span key={`empty-${idx}`} />
            const key = `${cursor.year}-${cursor.month}-${day}`
            const isPracticed = activeDayKeys.has(key)
            const isToday =
              cursor.year === today.getFullYear() &&
              cursor.month === today.getMonth() &&
              day === today.getDate()

            return (
              <span
                key={key}
                className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition ${
                  isPracticed
                    ? 'bg-[#c99552] font-bold text-[#0b0d12] shadow-[0_0_12px_rgba(201,149,82,0.45)]'
                    : isToday
                      ? 'border border-white/30 bg-white/[0.08] text-white'
                      : 'text-[#8e95a5]'
                }`}
              >
                {day}
              </span>
            )
          })}
        </div>
      </div>
    </section>
  )
}
