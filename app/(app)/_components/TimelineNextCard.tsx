import Link from 'next/link'
import { Lock, Sparkles } from 'lucide-react'
import type { SpeakingTopic } from '@/lib/arabic/types'
import AcademyPortrait from './AcademyPortrait'

export default function TimelineNextCard({
  topic,
  index,
}: {
  topic: SpeakingTopic
  index: number
}) {
  const isSecond = index > 0
  return (
    <div className="relative">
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
        className="absolute -left-[4px] top-[31px] z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#8e6e36] bg-[#1a140a]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#9d7c47]" />
      </span>

      <Link
        href={`/latihan?topic=${topic.id}`}
        className="flex items-center justify-between gap-3 rounded-2xl border border-[#725729]/55 bg-[#20180c]/90 p-3.5 pl-4 transition hover:border-[#c99552]/70"
      >
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#a9936d]">
            {isSecond ? <Lock size={12} /> : <Sparkles size={12} className="text-[#e3b86b]" />}
            <span>
              {isSecond
                ? `Unit Berikutnya · Level ${topic.level}`
                : `Berikutnya · Level ${topic.level}`}
            </span>
          </p>
          <h3 className="mt-1 truncate text-sm font-bold text-white">{topic.title}</h3>
          <p dir="rtl" lang="ar" className="mt-0.5 truncate font-arab text-sm text-[#c9ae7a]">
            {topic.arabPrompt}
          </p>
        </div>
        <AcademyPortrait
          variant={index === 0 ? 'tongue' : 'reading'}
          className="h-14 w-14 shrink-0 rounded-xl"
        />
      </Link>
    </div>
  )
}
