'use client'
import { useEffect } from 'react'
import { BookOpen, CheckCircle2, Headphones, Sparkles, Target, Volume2, X } from 'lucide-react'
import { CURRICULUM_SESSION_COUNT, DAILY_TIPS } from '@/lib/arabic/data'
import { getCurriculumSessions } from '@/lib/arabic/curriculum'
import { speakArabic } from '@/lib/arabic/tts'
import { playCardAudio, stopCardAudio } from '@/lib/arabic/cardAudio'
import { LEVEL_LABELS, type SpeakingTopic } from '@/lib/arabic/types'

interface DailyNotesModalProps {
  topic: SpeakingTopic
  onClose: () => void
}

export default function DailyNotesModal({ topic, onClose }: DailyNotesModalProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); stopCardAudio() }
  }, [onClose])
  const levelInfo = LEVEL_LABELS[topic.level]
  const sessions = getCurriculumSessions(topic)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Materi belajar ${topic.title}`}
      className="fixed inset-0 z-40 flex items-end justify-center bg-black/75 p-4 backdrop-blur-sm sm:items-center"
    >
      <div className="max-h-[90dvh] w-full max-w-[430px] overflow-y-auto rounded-3xl border border-[#8e6e36]/60 bg-[#141720] p-5 text-white shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#e3b86b]">
              Materi Belajar · Level {topic.level} ({levelInfo.name})
            </p>
            <h3 className="mt-1 text-base font-bold text-white">{topic.title}</h3>
            <p className="mt-1 text-[11px] text-[#aeb6c5]">
              5 sesi terarah · bagian dari {CURRICULUM_SESSION_COUNT} sesi kurikulum
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup catatan"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[#cbd2df] hover:bg-white/20"
          >
            <X size={16} />
          </button>
        </div>

        <div className="mt-4 rounded-2xl border border-[#8e6e36]/40 bg-[#20180c] p-3.5">
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#e3b86b]">
            <Target size={13} /> Tujuan belajar
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#e2e5eb]">{topic.idPrompt}</p>
        </div>

        <div className="mt-4 rounded-2xl border border-white/10 bg-[#1b1f2b] p-3.5">
          <div className="flex items-start justify-between gap-2">
            <p dir="rtl" lang="ar" className="font-arab text-xl leading-relaxed text-[#e5c158]">
              {topic.arabPrompt}
            </p>
            <button
              type="button"
              onClick={() => playCardAudio(topic)}
              aria-label="Dengar kalimat Arab"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#c99552]/20 text-[#e3b86b]"
            >
              <Volume2 size={15} />
            </button>
          </div>
          <p className="mt-1 text-xs font-semibold text-[#cbd2df]">{topic.latinPrompt}</p>
          <p className="mt-1 text-[11px] leading-relaxed text-[#8d95a5]">{topic.idPrompt}</p>
        </div>

        <div className="mt-4">
          <p className="flex items-center gap-1.5 text-xs font-bold text-white">
            <BookOpen size={13} className="text-[#e3b86b]" /> Mufradat kunci · ketuk untuk dengar
          </p>
          <div className="mt-2 space-y-2">
            {topic.hints.map((hint) => (
              <button
                key={hint.arab}
                type="button"
                onClick={() => {stopCardAudio();speakArabic(hint.arab)}}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-left transition hover:border-[#c99552]/50"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">{hint.arti}</p>
                  <p className="text-[11px] text-[#8d95a5]">{hint.latin}</p>
                </div>
                <span dir="rtl" className="shrink-0 font-arab text-lg text-[#e5c158]">
                  {hint.arab}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-white/10 bg-[#1b1f2b] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-xs font-bold text-white">
              <Headphones size={13} className="text-[#e3b86b]" /> Jawaban model
            </p>
            <button
              type="button"
              onClick={() => speakArabic(topic.sampleTranscript)}
              aria-label="Dengarkan jawaban model"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#c99552]/20 text-[#e3b86b]"
            >
              <Volume2 size={15} />
            </button>
          </div>
          <p dir="rtl" lang="ar" className="mt-2 text-right font-arab text-lg leading-relaxed text-[#e5c158]">
            {topic.sampleTranscript}
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-[#8d95a5]">
            Gunakan sebagai model susunan dan pelafalan, bukan untuk dihafalkan kata demi kata.
          </p>
        </div>

        <div className="mt-4">
          <h4 className="flex items-center gap-1.5 text-xs font-bold text-white">
            <Sparkles size={13} className="text-[#e3b86b]" /> Alur belajar
          </h4>
          <ol className="mt-2 space-y-2">
            {sessions.map((session, index) => (
              <li
                key={session.title}
                className="rounded-2xl border border-white/10 bg-[#1b1f2b] p-3"
              >
                <p className="text-[10px] font-bold uppercase tracking-wide text-[#e3b86b]">
                  Sesi {index + 1} dari {sessions.length}
                </p>
                <h5 className="mt-1 text-xs font-bold text-white">{session.title}</h5>
                <p className="mt-1 text-[11px] leading-relaxed text-[#aeb6c5]">{session.goal}</p>
                <p className="mt-2 text-[11px] leading-relaxed text-[#e2e5eb]">{session.activity}</p>
                <p className="mt-2 flex items-start gap-1.5 text-[10px] leading-relaxed text-[#8d95a5]">
                  <CheckCircle2 size={12} className="mt-0.5 shrink-0 text-emerald-400" />
                  <span>{session.checkpoint}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-4 rounded-2xl border border-[#8e6e36]/40 bg-[#20180c] p-3">
          <p className="flex items-center gap-1.5 text-[11px] font-bold text-[#e3b86b]">
            <Sparkles size={12} /> Tips KUBA Hari Ini
          </p>
          <ul className="mt-1.5 space-y-1 text-[11px] leading-relaxed text-[#cbd2df]">
            {DAILY_TIPS.slice(0, 2).map((tip) => (
              <li key={tip}>• {tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
