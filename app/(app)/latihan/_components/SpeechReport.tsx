'use client'
import { useState } from 'react'
import Link from 'next/link'
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Gauge,
  MessageSquareWarning,
  PhoneCall,
  RotateCcw,
  Sparkles,
  Volume2,
  Zap,
} from 'lucide-react'
import ScoreRing from '../../_components/ScoreRing'
import MetricBar from '../../_components/MetricBar'
import PaceAndFillerCard from './PaceAndFillerCard'
import RespeakButton from './RespeakButton'
import { isFillerToken } from '@/lib/arabic/analyzer'
import { speakArabic } from '@/lib/arabic/tts'
import type { SpeechReport } from '@/lib/arabic/types'

interface SpeechReportProps {
  report: SpeechReport
  audioUrl?: string | null
  callHref: string
  onRetry: () => void
  onChooseTopic: () => void
}

type ReportTab = 'ringkasan' | 'koreksi' | 'kosakata'

export default function SpeechReportView({
  report,
  audioUrl = null,
  callHref,
  onRetry,
  onChooseTopic,
}: SpeechReportProps) {
  const [tab, setTab] = useState<ReportTab>('ringkasan')

  const tokens = report.transcript.split(/\s+/).filter(Boolean)
  const paceLabel =
    report.wordsPerMinute < 60 ? 'Pelan' : report.wordsPerMinute <= 125 ? 'Ideal' : 'Agak Cepat'

  return (
    <div className="slide-up space-y-5">
      <section className="rounded-[2rem] border border-border bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
          <div className="shrink-0">
            <ScoreRing
              score={report.overallScore}
              size={146}
              strokeWidth={12}
              label={`Level ${report.estimatedLevel}`}
              sublabel="Estimasi"
            />
          </div>

          <div className="min-w-0 flex-1 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#eff5f0] px-3 py-1 text-[10px] font-extrabold text-primary">
                <Sparkles size={11} />
                {report.source === 'ai' ? 'Analisis AI Live' : 'Diagnostik Cepat KUBA'}
              </span>
              <span className="rounded-full bg-[#fbf5e1] px-3 py-1 text-[10px] font-extrabold text-[#8a6a1c]">
                +{report.xpEarned} XP
              </span>
              <span className="rounded-full border border-border px-3 py-1 text-[10px] font-bold text-muted-foreground">
                TOAFL Est. {report.toaflBand}
              </span>
            </div>

            <h2 className="mt-3 text-xl font-black text-[#16281f] sm:text-2xl">{report.topicTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{report.summary}</p>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <InsightTile icon={Gauge} label="Tempo" value={`${report.wordsPerMinute} kpm`} hint={paceLabel} />
              <InsightTile
                icon={MessageSquareWarning}
                label="Filler"
                value={`${report.fillerCount}x`}
                hint={report.fillerCount === 0 ? 'Bersih!' : 'Perlu dikurangi'}
              />
              <InsightTile icon={Clock} label="Durasi" value={`${report.durationSeconds} dtk`} hint={`${report.pausesCount} jeda`} />
              <InsightTile icon={Zap} label="Kosakata" value={`${report.uniqueWordsCount}`} hint={`dari ${report.wordsCount} kata`} />
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <MetricBar label="Kefasihan" arabicLabel="الطَّلَاقَةُ" value={report.metrics.fluency} tone="emerald" />
        <MetricBar label="Pelafalan" arabicLabel="النُّطْقُ" value={report.metrics.pronunciation} tone="teal" />
        <MetricBar label="Tata Bahasa" arabicLabel="النَّحْوُ" value={report.metrics.grammar} tone="gold" />
        <MetricBar label="Kosakata" arabicLabel="الْمُفْرَدَاتُ" value={report.metrics.vocabulary} tone="sage" />
      </div>

      <PaceAndFillerCard
        wordsPerMinute={report.wordsPerMinute}
        fillerCount={report.fillerCount}
        fillers={report.fillers}
        audioUrl={audioUrl}
      />

      <section className="rounded-3xl border border-border bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap gap-2 border-b border-border pb-4">
          {([
            ['ringkasan', 'Transkrip & Sorotan'],
            ['koreksi', `Koreksi (${report.corrections.length})`],
            ['kosakata', 'Upgrade Kosakata'],
          ] as Array<[ReportTab, string]>).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition ${
                tab === id ? 'bg-primary text-white' : 'bg-muted text-muted-foreground hover:text-primary'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'ringkasan' && (
          <div className="mt-5 space-y-5">
            <div className="rounded-2xl bg-[#f7f8f5] p-4">
              <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[.14em] text-muted-foreground">
                Transkrip (kata pengisi ditandai kuning)
              </p>
              <p dir="auto" className="font-arab text-2xl leading-[2] text-[#193025]">
                {tokens.map((token, index) =>
                  isFillerToken(token) ? (
                    <mark
                      key={`${token}-${index}`}
                      className="mx-0.5 rounded-lg bg-[#fbe7a2] px-1.5 py-0.5 text-[#6b4f0b]"
                    >
                      {token}
                    </mark>
                  ) : (
                    <span key={`${token}-${index}`}>{token} </span>
                  )
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="rounded-2xl bg-[#eff5f0] p-4">
                <p className="flex items-center gap-1.5 text-xs font-black text-primary">
                  <CheckCircle2 size={15} /> Kekuatanmu
                </p>
                <ul className="mt-2.5 space-y-2 text-xs leading-5 text-[#224535]">
                  {report.strengths.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-[#fbf8ef] p-4">
                <p className="flex items-center gap-1.5 text-xs font-black text-[#8a6a1c]">
                  <AlertCircle size={15} /> Fokus Berikutnya
                </p>
                <ul className="mt-2.5 space-y-2 text-xs leading-5 text-[#5b481b]">
                  {report.improvements.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {tab === 'koreksi' && (
          <div className="mt-5 space-y-3">
            {report.corrections.map((item, idx) => (
              <div key={`${item.original}-${idx}`} className="rounded-2xl border border-border p-4">
                <p className="text-[11px] font-bold text-red-700/80 line-through">{item.original}</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p dir="rtl" lang="ar" className="font-arab text-2xl text-primary">
                      {item.better}
                    </p>
                    <p className="text-xs font-semibold text-[#2e634c]">{item.latin}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakArabic(item.better)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#eff5f0] px-3 py-1.5 text-[11px] font-extrabold text-primary"
                  >
                    <Volume2 size={13} /> Dengar
                  </button>
                </div>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{item.explanation}</p>
                <RespeakButton targetArabic={item.better} label="Coba ucapkan kalimat ini" />
              </div>
            ))}
          </div>
        )}

        {tab === 'kosakata' && (
          <div className="mt-5 grid grid-cols-1 gap-3">
            {report.betterVocabulary.map((item) => (
              <div key={item.upgraded} className="rounded-2xl border border-border bg-[#fafbf9] p-4">
                <span className="rounded-full bg-muted px-2.5 py-0.5 text-[10px] font-bold text-muted-foreground">
                  Ganti: <span dir="rtl" className="font-arab text-sm">{item.basic}</span>
                </span>
                <p dir="rtl" lang="ar" className="mt-3 font-arab text-2xl text-primary">
                  {item.upgraded}
                </p>
                <p className="mt-0.5 text-xs font-bold text-[#1c382a]">{item.latin}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.meaning}</p>
                <button
                  type="button"
                  onClick={() => speakArabic(item.upgraded)}
                  className="mt-3 inline-flex items-center gap-1 text-[11px] font-extrabold text-primary"
                >
                  <Volume2 size={13} /> Ucapkan
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="bg-kuba-gradient rounded-3xl p-5 text-white sm:p-6">
        <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[#f6d476]">
          Latihan mikro 10 detik
        </p>
        <p className="mt-1 text-xs text-white/85">{report.microDrill.instruction}</p>
        <p dir="rtl" lang="ar" className="mt-3 font-arab text-2xl leading-[1.85] sm:text-3xl">
          {report.microDrill.arab}
        </p>
        <p className="mt-1 text-xs font-semibold text-[#f6d476]">{report.microDrill.latin}</p>
        <p className="mt-1 text-xs text-white/80">{report.microDrill.meaning}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => speakArabic(report.microDrill.arab)}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-primary transition hover:bg-[#f6d476]"
          >
            <Volume2 size={15} /> Putar contoh suara
          </button>
        </div>
        <RespeakButton targetArabic={report.microDrill.arab} tone="dark" label="Ucapkan ulang 1× & cek akurasi" />
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onRetry}
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-primary-dark"
        >
          <RotateCcw size={16} /> Ulangi &amp; Naikkan Skor
        </button>
        <button
          type="button"
          onClick={onChooseTopic}
          className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-white px-5 py-3.5 text-sm font-extrabold text-primary transition hover:bg-muted"
        >
          Topik Lain <ArrowRight size={15} />
        </button>
        <Link
          href={callHref}
          className="flex items-center justify-center gap-2 rounded-2xl bg-[#fbf8ef] px-5 py-3.5 text-sm font-extrabold text-[#7d5f19] transition hover:bg-[#f4ecd3]"
        >
          <PhoneCall size={15} /> Lanjut Ngobrol dengan Tutor
        </Link>
      </div>
    </div>
  )
}

function InsightTile({ icon: Icon, label, value, hint }: {
  icon: typeof Gauge
  label: string
  value: string
  hint: string
}) {
  return (
    <div className="rounded-2xl border border-border bg-[#fafbf9] p-3 text-left">
      <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground">
        <Icon size={12} className="text-primary" /> {label}
      </div>
      <p className="mt-1 text-base font-black text-[#16281f]">{value}</p>
      <p className="text-[10px] font-semibold text-primary">{hint}</p>
    </div>
  )
}
