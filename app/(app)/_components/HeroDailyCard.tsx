'use client'
import Link from 'next/link'
import { ArrowRight, Mic, Sparkles, Volume2 } from 'lucide-react'
import { speakArabic } from '@/lib/arabic/tts'
import type { SpeakingTopic } from '@/lib/arabic/types'

interface HeroDailyCardProps {
  topic: SpeakingTopic
  todayMinutes: number
  dailyGoalMinutes: number
  onNextTopic: () => void
}

export default function HeroDailyCard({
  topic,
  todayMinutes,
  dailyGoalMinutes,
  onNextTopic,
}: HeroDailyCardProps) {
  const goalProgress = Math.min(100, Math.round((todayMinutes / dailyGoalMinutes) * 100))

  return (
    <section className="bg-kuba-gradient relative overflow-hidden rounded-[2rem] p-5 text-white shadow-[0_20px_55px_-30px_rgba(16,76,56,.7)] sm:p-8 lg:p-9">
      <div className="bg-gold-glow pointer-events-none absolute inset-0" />
      <div className="relative grid items-center gap-7 md:grid-cols-[1.25fr_.75fr] lg:gap-9">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.13em] text-[#f6d476]">
              <Sparkles size={12} /> Keajaiban 60 Detik · Tantangan Hari Ini
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1.5 text-[10px] font-bold">
              Level {topic.level}
            </span>
          </div>

          <h1 className="mt-5 max-w-2xl text-[1.75rem] font-black leading-[1.12] tracking-[-.035em] sm:text-4xl">
            Bicara Arab lebih lancar, <span className="text-[#f6d476]">tanpa ragu.</span>
          </h1>

          <div className="glass-dark mt-5 rounded-3xl p-4 sm:mt-6 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <p dir="rtl" lang="ar" className="font-arab text-[1.4rem] leading-[1.85] sm:text-3xl">
                {topic.arabPrompt}
              </p>
              <button
                type="button"
                onClick={() => speakArabic(topic.arabPrompt)}
                aria-label="Putar soal Arab"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-[#f6d476] hover:bg-white/25"
              >
                <Volume2 size={16} />
              </button>
            </div>
            <p className="mt-1 text-xs font-semibold text-[#f6d476]">{topic.latinPrompt}</p>
            <p className="mt-1 text-xs text-white/80">{topic.idPrompt}</p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={`/latihan?topic=${topic.id}`}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#f6d476] px-5 py-3.5 text-sm font-black text-[#1d3f2d] shadow-md transition hover:scale-[1.02] hover:bg-white"
            >
              <Mic size={17} /> Mulai Bicara 60 Detik <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              onClick={onNextTopic}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-3.5 text-xs font-extrabold text-white transition hover:bg-white/20"
            >
              Ganti topik
            </button>
          </div>

          <div className="mt-5 rounded-2xl border border-white/15 bg-black/10 px-4 py-3 md:hidden">
            <div className="flex items-center justify-between gap-3 text-[11px] font-bold">
              <span className="text-white/85">Target bicara hari ini</span>
              <span className="text-[#f6d476]">
                {todayMinutes}/{dailyGoalMinutes} menit
              </span>
            </div>
            <div
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15"
              role="progressbar"
              aria-label="Progres target bicara harian"
              aria-valuemin={0}
              aria-valuemax={dailyGoalMinutes}
              aria-valuenow={Math.min(dailyGoalMinutes, todayMinutes)}
            >
              <div
                className="h-full rounded-full bg-[#f6d476] transition-all duration-700"
                style={{ width: `${goalProgress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="hidden flex-col items-center justify-center md:flex">
          <Link
            href={`/latihan?topic=${topic.id}`}
            className="group relative flex h-44 w-44 items-center justify-center"
          >
            <span className="pulse-ring absolute inset-0 rounded-full text-[#f6d476]" />
            <span className="orb-breath relative flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white text-primary shadow-2xl transition group-hover:scale-105">
              <Mic size={40} strokeWidth={2.4} />
              <span className="mt-2 text-xs font-black">60 DETIK</span>
            </span>
          </Link>
          <div className="mt-6 w-full max-w-[230px] rounded-2xl bg-black/20 px-4 py-3">
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span>Target harian</span>
              <span className="text-[#f6d476]">
                {todayMinutes}/{dailyGoalMinutes} mnt
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-[#f6d476] transition-all duration-700"
                style={{ width: `${goalProgress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
