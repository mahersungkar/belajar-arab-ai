'use client'
import Link from 'next/link'
import { Award, CheckCircle2, Mic, RotateCcw, Sparkles } from 'lucide-react'
import ScoreRing from '../../_components/ScoreRing'
import MetricBar from '../../_components/MetricBar'
import type { SpeechReport } from '@/lib/arabic/types'
import type { ExamPartAnswer } from './ExamInterview'

interface ExamReportProps {
  trackTitle: string
  overallReport: SpeechReport
  parts: ExamPartAnswer[]
  onRestart: () => void
}

export default function ExamReport({
  trackTitle,
  overallReport,
  parts,
  onRestart,
}: ExamReportProps) {
  return (
    <div className="slide-up space-y-5">
      <section className="rounded-[2rem] border border-border bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col items-center gap-6">
          <ScoreRing
            score={overallReport.overallScore}
            size={150}
            strokeWidth={12}
            label={`Level ${overallReport.estimatedLevel}`}
            sublabel="Prediksi Lisan"
          />
          <div className="flex-1 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#eff5f0] px-3 py-1 text-[10px] font-extrabold text-primary">
                <Award size={12} /> Laporan Mock TOAFL Lisan
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#fbf5e1] px-3 py-1 text-[10px] font-extrabold text-[#8a6a1c]">
                <Sparkles size={11} /> +{overallReport.xpEarned} XP
              </span>
            </div>
            <h2 className="mt-3 text-xl font-black sm:text-2xl">{trackTitle}</h2>
            <p className="mt-1 text-sm font-extrabold text-primary">
              Estimasi Band: {overallReport.toaflBand}
            </p>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">{overallReport.summary}</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MetricBar label="Kefasihan" arabicLabel="الطَّلَاقَةُ" value={overallReport.metrics.fluency} tone="emerald" />
        <MetricBar label="Pelafalan" arabicLabel="النُّطْقُ" value={overallReport.metrics.pronunciation} tone="teal" />
        <MetricBar label="Tata Bahasa" arabicLabel="النَّحْوُ" value={overallReport.metrics.grammar} tone="gold" />
        <MetricBar label="Kosakata" arabicLabel="الْمُفْرَدَاتُ" value={overallReport.metrics.vocabulary} tone="sage" />
      </div>

      <section className="rounded-3xl border border-border bg-white p-5 shadow-sm sm:p-6">
        <h3 className="text-sm font-black text-[#16281f]">Transkrip Per Bagian</h3>
        <div className="mt-4 space-y-3">
          {parts.map((part) => (
            <div key={part.part} className="rounded-2xl bg-[#f7f8f5] p-4">
              <div className="flex items-center justify-between text-xs font-extrabold text-primary">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} /> {part.label}
                </span>
                <span className="text-[11px] text-muted-foreground">{part.durationSeconds} dtk</span>
              </div>
              <p dir="rtl" className="mt-2 font-arab text-xl leading-[1.9] text-[#1c3528]">
                {part.transcript}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onRestart}
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-primary-dark"
        >
          <RotateCcw size={16} /> Ulangi Simulasi Lain
        </button>
        <Link
          href="/latihan"
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-border bg-white px-5 py-3.5 text-sm font-extrabold text-primary transition hover:bg-muted"
        >
          <Mic size={16} /> Latihan Kelemahan 60 Detik
        </Link>
      </div>
    </div>
  )
}
