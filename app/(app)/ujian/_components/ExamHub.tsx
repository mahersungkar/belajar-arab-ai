'use client'
import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, ChevronDown, ChevronRight, Mic, Sparkles, Volume2 } from 'lucide-react'
import { EXAM_TRACKS } from '@/lib/arabic/data'
import { loadLocalProgress } from '@/lib/arabic/storage'
import { speakArabic } from '@/lib/arabic/tts'
import { SPEAKING_LEVELS, type ExamTrack, type SavedSession, type SpeakingLevel } from '@/lib/arabic/types'
import AcademyPortrait from '../../_components/AcademyPortrait'

interface ExamHubProps {
  initialLevel?: SpeakingLevel
  onStart: (track: ExamTrack) => void
  onDemo: (track: ExamTrack) => void
}

export default function ExamHub({ initialLevel, onStart, onDemo }: ExamHubProps) {
  const [micStatus, setMicStatus] = useState<'idle' | 'ok' | 'denied'>('idle')
  const [examSessions, setExamSessions] = useState<SavedSession[]>([])
  const [levelFilter, setLevelFilter] = useState<SpeakingLevel | 'semua'>(initialLevel ?? 'semua')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  useEffect(() => {
    const progress = loadLocalProgress()
    setExamSessions(progress.sessions.filter((s) => s.mode === 'ujian'))
  }, [])

  const completedByTitle = useMemo(() => {
    const map = new Map<string, number>()
    for (const session of examSessions) {
      map.set(session.title, (map.get(session.title) ?? 0) + 1)
    }
    return map
  }, [examSessions])

  const filteredTracks = useMemo(() => {
    if (levelFilter === 'semua') return EXAM_TRACKS
    return EXAM_TRACKS.filter((t) => t.levelRange === levelFilter)
  }, [levelFilter])

  async function checkMic() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicStatus('denied')
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      stream.getTracks().forEach((track) => track.stop())
      setMicStatus('ok')
    } catch {
      setMicStatus('denied')
    }
  }

  const featuredTrack = filteredTracks[0] ?? EXAM_TRACKS[0]

  return (
    <div className="min-h-full bg-[radial-gradient(ellipse_at_50%_-8%,rgba(56,189,248,0.12),transparent_48%)] px-4 pb-12 pt-5">
      <header className="flex items-center justify-between gap-3 px-1">
        <h1 className="text-[22px] font-bold tracking-tight text-white">
          Semua tentang TOAFL
        </h1>
        <button
          type="button"
          onClick={() => void checkMic()}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-[#cbd2df] transition hover:bg-white/10"
        >
          {micStatus === 'ok' ? (
            <>
              <CheckCircle2 size={13} className="text-[#34d399]" /> Mic siap
            </>
          ) : (
            <>
              <Mic size={13} /> {micStatus === 'denied' ? 'Cek ulang' : 'Cek mic'}
            </>
          )}
        </button>
      </header>

      <div className="mt-4 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">
        {(['semua', ...SPEAKING_LEVELS] as const).map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setLevelFilter(lvl)}
            className={`min-h-10 shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              levelFilter === lvl
                ? 'bg-white text-[#0b0d12]'
                : 'border border-white/10 bg-white/[0.04] text-[#8d95a5] hover:text-white'
            }`}
          >
            {lvl === 'semua' ? 'Semua Level (A1–C1)' : `Level ${lvl}`}
          </button>
        ))}
      </div>

      <section className="relative mt-4 overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-[#1b202b] via-[#151822] to-[#11141c] p-5 shadow-[0_16px_38px_rgba(0,0,0,0.5)]">
        <div className="relative z-10 max-w-[60%]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8d95a5]">
            TOAFL LISAN · {featuredTrack.levelRange}
          </p>
          <h2 className="mt-2.5 text-[22px] font-extrabold leading-[1.15] text-white">
            Simulasi Soal Tahun Sebelumnya.
          </h2>
          <p className="mt-2 text-[11px] text-[#969eae]">
            {featuredTrack.title} · 3 bagian wawancara + estimasi skor instan.
          </p>
        </div>

        <div className="pointer-events-none absolute right-2 top-12 opacity-95">
          <AcademyPortrait variant="examiner-speak" className="h-32 w-28" />
        </div>

        <div className="relative z-10 mt-6 space-y-2">
          <button
            type="button"
            onClick={() => onStart(featuredTrack)}
            className="flex w-full items-center justify-center rounded-full bg-white py-3.5 text-sm font-bold text-[#0b0d12] shadow-md transition hover:bg-white/90 active:scale-[0.99]"
          >
            Mulai Latihan
          </button>
          <button
            type="button"
            onClick={() => onDemo(featuredTrack)}
            className="flex w-full items-center justify-center gap-1.5 min-h-10 py-1 text-xs font-semibold text-[#969eae] transition hover:text-[#38bdf8]"
          >
            <Sparkles size={12} /> Coba simulasi demo tanpa mikrofon
          </button>
        </div>
      </section>

      <div className="mt-4 space-y-4">
        {filteredTracks.map((track, index) => {
          const runs = completedByTitle.get(track.title) ?? 0
          const totalLessons = track.questions.length * 10
          const completedLessons = Math.min(totalLessons, runs * track.questions.length)
          const pct = Math.max(4, Math.round((completedLessons / totalLessons) * 100))
          const isOpen = expandedId === track.id

          return (
            <article
              key={track.id}
              className="relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-[#191d27] to-[#11141c] p-5 shadow-[0_14px_34px_rgba(0,0,0,0.42)]"
            >
              <div className="relative z-10 flex items-start justify-between gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8d95a5]">
                  LEVEL {track.levelRange} · {track.badge.toUpperCase()}
                </p>
                <button
                  type="button"
                  onClick={() => onStart(track)}
                  aria-label={`Mulai ${track.title}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.08] text-white transition hover:bg-white/15"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="relative z-10 max-w-[63%]">
                <h3 className="mt-1.5 text-[19px] font-extrabold leading-tight text-white">
                  {track.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#8d95a5]">
                  {track.subtitle}
                </p>
              </div>

              <div className="relative z-10 mt-5 max-w-[60%]">
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/75">
                  <div
                    className="h-full rounded-full bg-[#38bdf8] transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <span className="text-xs font-bold text-[#38bdf8]">
                    {completedLessons}/{totalLessons} sesi
                  </span>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : track.id)}
                    className="-my-2 inline-flex items-center gap-1 py-2.5 text-xs font-semibold text-[#cbd2df] hover:text-white"
                  >
                    <ChevronDown
                      size={13}
                      className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                    {isOpen ? 'Tutup kisi-kisi' : '3 bagian soal'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDemo(track)}
                    className="-my-2 px-1 py-2.5 text-xs font-semibold text-[#969eae] transition hover:text-white"
                  >
                    Demo
                  </button>
                </div>
              </div>

              {!isOpen && (
                <AcademyPortrait
                  variant={index % 2 === 0 ? 'examiner-write' : 'examiner-read'}
                  className="pointer-events-none absolute -bottom-1 right-1 h-40 w-36"
                />
              )}

              {isOpen && (
                <div className="relative z-10 mt-4 space-y-2 border-t border-white/10 pt-3">
                  {track.questions.map((q) => (
                    <div
                      key={q.part}
                      className="flex items-start justify-between gap-2 rounded-xl bg-black/30 p-3"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-[#38bdf8]">
                          {q.label} · {q.speakSeconds} dtk
                        </p>
                        <p dir="rtl" lang="ar" className="mt-1 font-arab text-base text-white">
                          {q.arab}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#8d95a5]">{q.indonesian}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakArabic(q.arab)}
                        aria-label={`Dengar ${q.label}`}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white"
                      >
                        <Volume2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
