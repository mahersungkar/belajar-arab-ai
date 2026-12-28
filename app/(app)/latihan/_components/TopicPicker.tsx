'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { History, Play, Sparkles, Volume2 } from 'lucide-react'
import { CATEGORY_LABELS, SPEAKING_TOPICS } from '@/lib/arabic/data'
import { speakArabic } from '@/lib/arabic/tts'
import {
  SPEAKING_LEVELS,
  type PracticeCategory,
  type SpeakingLevel,
  type SpeakingTopic,
} from '@/lib/arabic/types'
import PracticeAvatar from './PracticeAvatar'

interface TopicPickerProps {
  onSelect: (topic: SpeakingTopic) => void
  onQuickDemo: (topic: SpeakingTopic) => void
}

const CATEGORIES = Object.keys(CATEGORY_LABELS) as PracticeCategory[]

export default function TopicPicker({ onSelect, onQuickDemo }: TopicPickerProps) {
  const [category, setCategory] = useState<PracticeCategory>('semua')
  const [levelFilter, setLevelFilter] = useState<SpeakingLevel | 'semua'>('semua')
  const [previewId, setPreviewId] = useState<string | null>(null)
  const introTopic = SPEAKING_TOPICS[0]

  const freeTopics = useMemo(() => {
    return SPEAKING_TOPICS.filter((topic) => {
      const matchCategory = category === 'semua' || topic.category === category
      const matchLevel = levelFilter === 'semua' || topic.level === levelFilter
      if (category === 'semua' && levelFilter === 'semua' && topic.id === introTopic.id) {
        return false
      }
      return matchCategory && matchLevel
    })
  }, [category, introTopic.id, levelFilter])

  return (
    <div className="min-h-full bg-[radial-gradient(ellipse_at_50%_-6%,rgba(16,158,95,0.42),transparent_52%)] px-5 pb-12 pt-4">
      <header className="relative flex items-center justify-center py-1">
        <h1 className="text-base font-bold tracking-tight text-white">Latihan</h1>
        <Link
          href="/profil"
          aria-label="Riwayat latihan"
          className="absolute right-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/85 backdrop-blur-md transition hover:bg-white/15"
        >
          <History size={18} />
        </Link>
      </header>

      <section className="mt-7">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Pengenalan</h2>
          <span className="rounded-full bg-[#16c465]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#34d399]">
            Level {introTopic.level}
          </span>
        </div>
        <div className="mt-4 flex items-center gap-5">
          <button
            type="button"
            onClick={() => onSelect(introTopic)}
            className="group relative shrink-0 rounded-full p-[3px] ring-[3.5px] ring-[#16c465] shadow-[0_0_24px_rgba(22,196,101,0.3)] transition hover:scale-[1.03] active:scale-[0.98]"
          >
            <PracticeAvatar topicId={introTopic.id} size={84} />
          </button>
          <div className="min-w-0 flex-1">
            <button
              type="button"
              onClick={() => onSelect(introTopic)}
              className="text-left text-[15px] font-semibold leading-snug text-[#1ad16e] transition hover:brightness-110"
            >
              Ta’aruf — kenali dirimu dalam bahasa Arab
            </button>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onSelect(introTopic)}
                className="inline-flex items-center gap-1 rounded-full bg-[#16c465]/15 px-3 py-1 text-[11px] font-bold text-[#34d399] transition hover:bg-[#16c465]/25"
              >
                <Play size={11} fill="currentColor" /> 60 Detik
              </button>
              <button
                type="button"
                onClick={() => onQuickDemo(introTopic)}
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-[#b4bccb] transition hover:text-white"
              >
                <Sparkles size={11} /> Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-white">Topik Bebas (A1–C1)</h2>
          <span className="text-[11px] font-semibold text-[#7e8596]">
            {freeTopics.length} topik
          </span>
        </div>

        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">
          {(['semua', ...SPEAKING_LEVELS] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`min-h-10 shrink-0 rounded-full px-3.5 py-1 text-xs font-bold transition ${
                levelFilter === lvl
                  ? 'bg-[#19c463] text-[#090a0f]'
                  : 'border border-white/10 bg-white/[0.05] text-[#cbd2df] hover:text-white'
              }`}
            >
              {lvl === 'semua' ? 'Semua Level' : `Level ${lvl}`}
            </button>
          ))}
        </div>

        <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`min-h-10 shrink-0 rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                category === item
                  ? 'bg-white text-[#0b0d12]'
                  : 'border border-white/10 bg-white/[0.03] text-[#8e95a5] hover:text-white'
              }`}
            >
              {CATEGORY_LABELS[item]}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-5">
          {freeTopics.length === 0 && (
            <p className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center text-xs text-[#8d95a5]">
              Tidak ada topik untuk kombinasi level &amp; kategori ini.
            </p>
          )}
          {freeTopics.map((topic) => {
            const isExpanded = previewId === topic.id
            return (
              <div key={topic.id} className="space-y-2.5">
                <div className="flex items-center gap-5">
                  <button
                    type="button"
                    onClick={() => onSelect(topic)}
                    aria-label={`Mulai latihan ${topic.title}`}
                    className="group relative shrink-0 rounded-full border-[3px] border-[#5b4728] bg-[#161922] p-0.5 transition hover:border-[#c99552] active:scale-[0.98]"
                  >
                    <PracticeAvatar topicId={topic.id} size={78} />
                    <span className="absolute -bottom-2.5 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-white/15 bg-[#1b1f29] text-[#a7b0c0] shadow-md transition group-hover:border-[#c99552] group-hover:text-[#e3b86b]">
                      <Play size={11} fill="currentColor" />
                    </span>
                  </button>

                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => onSelect(topic)}
                      className="block w-full text-left text-[15px] font-semibold leading-snug text-[#cbd2df] transition hover:text-white"
                    >
                      {topic.title}
                    </button>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                      <span className="text-[11px] font-medium text-[#7e8596]">
                        Level {topic.level} · {topic.durationSeconds} dtk
                      </span>
                      <button
                        type="button"
                        onClick={() => setPreviewId(isExpanded ? null : topic.id)}
                        className="-my-2 py-2.5 text-xs font-semibold text-[#34d399] hover:underline"
                      >
                        {isExpanded ? 'Tutup soal' : 'Lihat soal'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickDemo(topic)}
                        className="-my-2 px-1 py-2.5 text-xs font-semibold text-[#c99552] transition hover:text-[#e5c158]"
                      >
                        Demo
                      </button>
                    </div>
                  </div>
                </div>

                {isExpanded && (
                  <div className="rounded-2xl border border-white/10 bg-[#151822] p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <p dir="rtl" lang="ar" className="font-arab text-lg leading-relaxed text-[#e5c158]">
                        {topic.arabPrompt}
                      </p>
                      <button
                        type="button"
                        onClick={() => speakArabic(topic.arabPrompt)}
                        aria-label="Putar soal"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white"
                      >
                        <Volume2 size={14} />
                      </button>
                    </div>
                    <p className="mt-1 text-[11px] text-[#8d95a5]">{topic.idPrompt}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
