'use client'

import Link from 'next/link'
import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Headphones,
  Languages,
  MessageSquare,
  Mic,
  Play,
  Trophy,
  Volume2,
} from 'lucide-react'
import { playCardAudio, stopCardAudio } from '@/lib/arabic/cardAudio'
import { lessonHref, LEVEL_PRACTICE } from '@/lib/arabic/lessonScenarios'
import { LEVEL_LABELS, type SpeakingLevel, type SpeakingTopic } from '@/lib/arabic/types'

interface UnitTimelineSectionProps {
  unitNumber: number
  level: SpeakingLevel
  topics: SpeakingTopic[]
  completedScores: Map<string, number>
  completedScenarioIds?: string[]
  onOpenNotes: (topic: SpeakingTopic) => void
  onOpenExercise: (topic: SpeakingTopic, activity: number) => void
}

const activities = [
  {
    label: 'Kosakata',
    detail: 'Mufradat · 2 menit',
    icon: BookOpen,
    color: '#75dcb0',
    background: '#203e35',
  },
  {
    label: 'Pola Kalimat',
    detail: 'Tarakib · 3 menit',
    icon: Languages,
    color: '#98bcff',
    background: '#25334c',
  },
  {
    label: 'Tongue Twister',
    detail: 'Tantangan lidah · 2 menit',
    icon: Mic,
    color: '#ffc876',
    background: '#563d1e',
  },
  {
    label: 'Dengar & Tirukan',
    detail: 'Shadowing · 3 menit',
    icon: Headphones,
    color: '#baa2ff',
    background: '#342c4d',
  },
  {
    label: 'Ngobrol dengan AI',
    detail: 'Percakapan',
    icon: MessageSquare,
    color: '#73d9e2',
    background: '#1d3b41',
  },
  {
    label: 'Tantangan Unit',
    detail: 'Evaluasi kemampuan',
    icon: Trophy,
    color: '#f1bc62',
    background: '#453621',
  },
]

export default function UnitTimelineSection({
  unitNumber,
  level,
  topics,
  completedScores,
  completedScenarioIds = [],
  onOpenNotes,
  onOpenExercise,
}: UnitTimelineSectionProps) {
  const practice = LEVEL_PRACTICE[level]
  const completed = (topic: SpeakingTopic) =>
    completedScores.has(topic.title) || completedScenarioIds.includes(`lesson-${topic.id}`)
  const doneInLevel = topics.filter(completed).length
  return (
    <section id={`unit-${level}`} className="scroll-mt-24 space-y-8" aria-label={`Level ${level}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#c99552]/30 pb-3">
        <h2 className="text-xl font-extrabold text-[#f3c475]">
          {level} · {LEVEL_LABELS[level].name}
        </h2>
        <p className="text-sm text-[#cbb07d]">
          {doneInLevel}/{topics.length} percakapan selesai
        </p>
      </div>
      {topics.map((topic, idx) => {
        const number = unitNumber + idx
        const isDone = completed(topic)
        const score = completedScores.get(topic.title)
        return (
          <article
            key={topic.id}
            id={`unit-${topic.id}`}
            data-unit={number}
            aria-labelledby={`heading-${topic.id}`}
            className="scroll-mt-24 border-b border-white/10 pb-7 [content-visibility:auto] [contain-intrinsic-size:auto_790px]"
          >
            <div className="relative isolate flex min-h-[230px] items-center overflow-hidden rounded-3xl border border-[#875e31] bg-[#25170b] p-4 sm:min-h-[290px] sm:p-7">
              <img
                loading={number === 1 ? 'eager' : 'lazy'}
                src={`/kuba-extra/cast/${['rasyid', 'faris', 'maryam'][(number - 1) % 3]}-card.jpg`}
                alt=""
                className="pointer-events-none absolute right-0 top-0 -z-20 h-full w-[52%] object-cover sm:w-[56%] object-[50%_24%]"
              />
              <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#1d1008] via-[#25170b] via-[52%] to-transparent to-[80%] sm:via-[45%] sm:to-[73%]" />
              <div className="w-[72%] max-w-[400px] space-y-3 sm:w-[62%]">
                <Link
                  prefetch={false}
                  href={lessonHref(topic.id)}
                  className="block text-xs font-bold uppercase tracking-wide text-[#ffcf80]"
                >
                  Unit {number} · {level}
                </Link>
                <h3
                  id={`heading-${topic.id}`}
                  className="break-words text-[clamp(1.18rem,4.8vw,2.5rem)] font-extrabold leading-tight text-white"
                >
                  {topic.title}
                </h3>
                <div className="flex items-center gap-1.5">
                  <p dir="rtl" lang="ar" className="min-w-0 break-words font-arab text-xl text-[#ffe8be]">
                    {topic.arabPrompt}
                  </p>
                  <button
                    type="button"
                    onClick={() => playCardAudio(topic)}
                    aria-label={`Dengarkan Unit ${number}`}
                    className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 bg-black/30 text-[#ffe8be]"
                  >
                    <Volume2 size={16} />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenExercise(topic, 6)}
                  aria-label={`Wawancara 3D Unit ${number}`}
                  className="inline-flex min-h-11 max-w-full flex-wrap items-center justify-center gap-1.5 rounded-xl bg-[#f3c475] px-3 py-2 text-sm font-bold text-[#211509] hover:bg-[#ffda96]"
                >
                  <Play size={15} /> Wawancara 3D
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  stopCardAudio()
                  onOpenNotes(topic)
                }}
                aria-label={`Catatan Unit ${number}`}
                className="absolute right-3 top-3 grid size-11 place-items-center rounded-xl border border-white/20 bg-[#1d160f]/85 text-[#ffe8be]"
              >
                <BookMarked size={19} />
              </button>
            </div>
            <div className="mb-3 mt-5 flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-base font-bold text-white">Aktivitas Unit {number}</h4>
              <span className="text-xs text-[#cbb07d]">
                {isDone
                  ? score !== undefined
                    ? `Percakapan selesai · ${score} poin`
                    : 'Percakapan selesai'
                  : '5 latihan tambahan + percakapan'}
              </span>
            </div>
            <div className="space-y-2">
              {activities.map((activity, i) => {
                const Icon = activity.icon
                const row = (
                  <>
                    <span
                      className={`grid size-6 shrink-0 place-items-center rounded-full border ${i === 4 && isDone ? 'border-[#60c892] bg-[#60c892] text-[#103224]' : 'border-white/25 bg-[#111216]'}`}
                    >
                      {i === 4 && isDone && <CheckCircle2 size={15} />}
                    </span>
                    <span
                      className="grid size-11 shrink-0 place-items-center rounded-xl"
                      style={{ color: activity.color, backgroundColor: activity.background }}
                    >
                      <Icon size={22} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <strong className="block text-sm text-white sm:text-base">{activity.label}</strong>
                      <span className="block text-xs text-[#acadb7]">
                        {i === 4 ? `${practice.turns} giliran percakapan` : activity.detail}
                      </span>
                    </span>
                    {i === 4 && isDone && <span className="text-xs text-[#60c892]">Selesai</span>}
                    <ChevronRight size={17} className="shrink-0 text-[#cbb07d]" />
                  </>
                )
                const className =
                  'flex min-h-[68px] w-full items-center gap-3 rounded-2xl border border-white/10 bg-[#1b1c21] p-3 text-left transition hover:border-[#c99552] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f3c475]'
                return i === 4 ? (
                  <Link
                    key={i}
                    data-activity={i}
                    prefetch={false}
                    href={lessonHref(topic.id)}
                    className={className}
                  >
                    {row}
                  </Link>
                ) : (
                  <button
                    key={i}
                    data-activity={i}
                    type="button"
                    onClick={() => onOpenExercise(topic, i)}
                    className={className}
                  >
                    {row}
                  </button>
                )
              })}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link
                prefetch={false}
                href={`/latihan?topic=${encodeURIComponent(topic.id)}`}
                className="flex min-h-11 items-center justify-center rounded-xl border border-white/10 p-2 text-center text-xs font-medium text-[#cbb07d]"
              >
                Latihan mandiri
              </Link>
              <Link
                prefetch={false}
                href={`/tutor?scenario=${encodeURIComponent('lesson-' + topic.id)}&mode=call`}
                className="flex min-h-11 items-center justify-center rounded-xl border border-white/10 p-2 text-center text-xs font-medium text-[#cbb07d]"
              >
                Panggilan AI
              </Link>
            </div>
          </article>
        )
      })}
      <Link
        prefetch={false}
        href={`/ujian?level=${level}`}
        className="flex items-center justify-center gap-2 rounded-xl border border-white/10 p-3 font-bold text-[#98bcff]"
      >
        <GraduationCap size={17} /> Latihan TOAFL · {level}
      </Link>
    </section>
  )
}
