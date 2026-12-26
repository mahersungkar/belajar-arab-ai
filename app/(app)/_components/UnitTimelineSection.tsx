'use client'
import { useState } from 'react'
import Link from 'next/link'
import {
  BookMarked,
  CheckCircle2,
  ChevronsUpDown,
  GraduationCap,
  PhoneCall,
  Play,
  Sparkles,
  Volume2,
} from 'lucide-react'
import { speakArabic } from '@/lib/arabic/tts'
import { lessonHref, LEVEL_PRACTICE } from '@/lib/arabic/lessonScenarios'
import TutorAvatar from '../tutor/_components/TutorAvatar'
import { LEVEL_LABELS, type SpeakingLevel, type SpeakingTopic } from '@/lib/arabic/types'
import AcademyPortrait from './AcademyPortrait'

interface UnitTimelineSectionProps {
  unitNumber: number
  level: SpeakingLevel
  topics: SpeakingTopic[]
  completedScores: Map<string, number>
  completedScenarioIds?: string[]
  onOpenNotes: (topic: SpeakingTopic) => void
}

export default function UnitTimelineSection({
  unitNumber,
  level,
  topics,
  completedScores,
  completedScenarioIds = [],
  onOpenNotes,
}: UnitTimelineSectionProps) {
  const meta = LEVEL_LABELS[level]
  const doneInUnit = topics.filter((t) => completedScores.has(t.title) || completedScenarioIds.includes(`lesson-${t.id}`)).length
  const firstTopic = topics[0]
  const examFilterHref = `/ujian?level=${level}`
  // Setiap unit punya kartu utamanya sendiri: pelajaran pertama yang belum selesai,
  // atau pelajaran yang dipilih lewat tombol ganti.
  const [pickedId, setPickedId] = useState<string | null>(null)
  const nextTopic =
    topics.find((t) => t.id === pickedId) ??
    topics.find((t) => !completedScores.has(t.title) && !completedScenarioIds.includes(`lesson-${t.id}`)) ??
    firstTopic
  // Tiap pelajaran adalah satu unit; `unitNumber` adalah nomor unit pertama di level ini.
  const nextUnit = unitNumber + topics.indexOf(nextTopic)
  const cycleNext = () => setPickedId(topics[(topics.indexOf(nextTopic) + 1) % topics.length].id)
  const practice = LEVEL_PRACTICE[level]

  return (
    <section id={`unit-${level}`} className="scroll-mt-24 space-y-4">
      <div className="flex overflow-hidden rounded-2xl border border-[#8e6e36]/75 bg-gradient-to-r from-[#281e0f] via-[#1c150a] to-[#251c0e] shadow-[0_12px_30px_rgba(0,0,0,0.4)]">
        <Link href={lessonHref(nextTopic.id)} className="min-w-0 flex-1 px-4 py-3.5 transition hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e3b86b]">
          <div className="flex items-center gap-2">
            <p className="text-[11px] font-semibold text-[#cbb07d]">
              Unit {nextUnit} · Level {level} ({meta.name})
            </p>
            <span className="rounded-full bg-[#c99552]/20 px-2 py-0.5 text-[10px] font-bold text-[#e3b86b]">
              {doneInUnit}/{topics.length} unit
            </span>
          </div>
          <h2 className="mt-1 truncate text-sm font-bold text-white">{meta.subtitle}</h2>
          <p className="mt-1 text-[11px] text-[#e3b86b]">Buka unit & mulai percakapan →</p>
        </Link>
        <button
          type="button"
          onClick={() => onOpenNotes(nextTopic)}
          aria-label={`Buka catatan Unit ${nextUnit}`}
          className="flex w-[72px] shrink-0 items-center justify-center border-l border-[#8e6e36]/45 bg-[#22190c]/80 text-[#c99552] transition hover:bg-[#2d2110]"
        >
          <BookMarked size={21} />
        </button>
      </div>

      <Link href={lessonHref(nextTopic.id)} className="flex items-start gap-3 rounded-2xl border border-[#38bdf8]/25 bg-[#121c2c] p-4 transition hover:border-[#38bdf8]/60">
        <div className="shrink-0 rounded-full bg-white/5 p-1"><TutorAvatar gender="male" size={64} speechText={nextTopic.arabPrompt} /></div>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#38bdf8]">Tutor membuka percakapan · {practice.turns} giliran</p>
          <h3 className="mt-1 text-sm font-bold text-white">Ayo ngobrol: {nextTopic.title}</h3>
          <p className="mt-1 text-xs leading-5 text-[#b4c1d2]">{nextTopic.idPrompt}</p>
          <p className="mt-2 text-[11px] text-[#e3b86b]">{practice.goal}</p>
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-white"><PhoneCall size={13} /> Mulai dengan tutor →</span>
        </div>
      </Link>

      <div className="relative space-y-4 pl-8">
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-[13px] top-0 w-[2.5px] rounded-full bg-gradient-to-b from-[#8e6e36] via-[#d2a357] to-[#684f27]"
        />

        {topics.map((topic, idx) => {
          const isFocused = topic.id === nextTopic.id
          const score = completedScores.get(topic.title)
          const isDone = score !== undefined || completedScenarioIds.includes(`lesson-${topic.id}`)

          if (isFocused) {
            return (
              <article key={topic.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[30px] top-7 z-10 flex h-[24px] w-[24px] items-center justify-center rounded-full border-2 border-[#d2a357] bg-[#090a0f] shadow-[0_0_16px_rgba(210,163,87,0.55)]"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e3b86b]" />
                </span>

                <div className="relative overflow-hidden rounded-[26px] border border-[#b78c49] bg-[#21190c] shadow-[0_18px_46px_rgba(0,0,0,0.65)]">
                  <div className="relative flex h-44 items-end justify-center overflow-hidden bg-gradient-to-b from-[#faf8f4] to-[#ede7db]">
                    <span className="absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#362c1e]/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                      <Sparkles size={13} /> {practice.turns} giliran percakapan
                    </span>

                    <button
                      type="button"
                      onClick={() => speakArabic(topic.arabPrompt)}
                      aria-label={`Dengar contoh suara ${topic.title}`}
                      className="absolute right-3.5 top-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#362c1e]/85 text-[#f6d476] shadow transition hover:bg-[#362c1e]"
                    >
                      <Volume2 size={14} />
                    </button>

                    <AcademyPortrait
                      variant="instructor"
                      gender="male"
                      speechText={topic.arabPrompt}
                      className="h-[172px] w-[210px]"
                    />

                    <button
                      type="button"
                      onClick={cycleNext}
                      aria-label="Pilih pelajaran berikutnya"
                      className="absolute -right-1 bottom-2 z-10 flex h-11 w-9 items-center justify-center rounded-l-full bg-[#c99552] text-white shadow-md transition hover:bg-[#d5a25f]"
                    >
                      <ChevronsUpDown size={16} />
                    </button>
                  </div>

                  <div className="bg-gradient-to-b from-[#332613] via-[#251c0e] to-[#1a1309] px-5 pb-5 pt-4 text-center">
                    <p className="inline-flex items-center justify-center gap-2 text-xs font-medium text-[#cbb07d]">
                      <span>
                        Unit {unitNumber + idx}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Play size={11} /> {topic.durationSeconds} dtk
                      </span>
                    </p>

                    <h3 className="mt-2 text-[19px] font-extrabold leading-snug text-white">
                      {topic.title}
                    </h3>
                    <p dir="rtl" lang="ar" className="mt-1.5 font-arab text-lg text-[#e5c158]">
                      {topic.arabPrompt}
                    </p>
                    <p className="mt-1 text-[11px] text-[#cbb07d]/90">{topic.latinPrompt}</p>

                    <Link
                      href={lessonHref(topic.id)}
                      className="mt-4 flex w-full items-center justify-center rounded-xl bg-[#c99552] py-3.5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(201,149,82,0.35)] transition hover:bg-[#d5a25f] active:scale-[0.99]"
                    >
                      {isDone ? 'Ulangi Percakapan' : 'Mulai Percakapan AI'}
                    </Link>
                    <Link href={`/latihan?topic=${topic.id}`} className="mt-3 block text-xs font-semibold text-[#e3b86b] hover:underline">Latihan bicara mandiri · {topic.durationSeconds} detik</Link>
                  </div>
                </div>
              </article>
            )
          }

          return (
            <div key={topic.id} className="relative">
              <svg
                aria-hidden="true"
                viewBox="0 0 28 42"
                className="pointer-events-none absolute -left-[20px] top-1 h-10 w-7"
                fill="none"
              >
                <path d="M1 0 C1 28, 12 34, 24 34" stroke="#725729" strokeWidth="2" />
              </svg>
              <span
                aria-hidden="true"
                className={`absolute -left-[4px] top-[31px] z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                  isDone
                    ? 'border-[#e3b86b] bg-[#c99552]'
                    : 'border-[#8e6e36] bg-[#1a140a]'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
              </span>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#725729]/55 bg-[#20180c]/90 p-3.5 pl-4 transition hover:border-[#c99552]/80">
                <Link
                  href={lessonHref(topic.id)}
                  className="min-w-0 flex-1 text-left"
                >
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#a9936d]">
                    {isDone ? (
                      <>
                        <CheckCircle2 size={12} className="text-[#34d399]" />
                        <span className="text-[#34d399]">{score === undefined ? 'Percakapan selesai' : `Selesai · ${score} poin`}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={11} className="text-[#e3b86b]" />
                        <span>
                          Unit {unitNumber + idx} · {topic.durationSeconds} dtk
                        </span>
                      </>
                    )}
                  </p>
                  <h3 className="mt-1 truncate text-sm font-bold text-white">{topic.title}</h3>
                  <p dir="rtl" lang="ar" className="mt-0.5 truncate font-arab text-sm text-[#c9ae7a]">
                    {topic.arabPrompt}
                  </p>
                  <span className="mt-1 block text-[10px] font-semibold text-[#e3b86b]">Buka percakapan →</span>
                </Link>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakArabic(topic.arabPrompt)}
                    aria-label={`Dengar ${topic.title}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.06] text-[#e3b86b] hover:bg-white/15"
                  >
                    <Volume2 size={13} />
                  </button>
                  <Link
                    href={lessonHref(topic.id)}
                    aria-label={`Percakapan ${topic.title}`}
                    className="block shrink-0"
                  >
                    <AcademyPortrait
                      variant={idx % 2 === 0 ? 'reading' : 'tongue'}
                      speechText={topic.arabPrompt}
                      className="h-12 w-12 rounded-xl"
                    />
                  </Link>
                </div>
              </div>
            </div>
          )
        })}

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <Link
            href={`/tutor?scenario=lesson-${nextTopic.id}`}
            className="flex items-center gap-2 rounded-xl border border-[#725729]/50 bg-[#18140d] px-3 py-2.5 text-xs font-bold text-[#e3b86b] transition hover:border-[#c99552]"
          >
            <PhoneCall size={14} className="shrink-0" />
            <span className="truncate">Panggilan AI {level}</span>
          </Link>
          <Link
            href={examFilterHref}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#151822] px-3 py-2.5 text-xs font-bold text-[#38bdf8] transition hover:border-[#38bdf8]/50"
          >
            <GraduationCap size={14} className="shrink-0" />
            <span className="truncate">Ujian TOAFL {level}</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
