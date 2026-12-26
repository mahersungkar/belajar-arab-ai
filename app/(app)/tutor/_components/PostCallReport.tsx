'use client'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Mic, PhoneCall, Sparkles } from 'lucide-react'
import ScoreRing from '../../_components/ScoreRing'
import MetricBar from '../../_components/MetricBar'
import type { SavedSession } from '@/lib/arabic/types'

interface PostCallReportProps {
  session: SavedSession
  turnsCount: number
  wordsSpoken: number
  targetTurns: number
  practiceHref: string
  onRestart: () => void
}

export default function PostCallReport({
  session,
  turnsCount,
  wordsSpoken,
  targetTurns,
  practiceHref,
  onRestart,
}: PostCallReportProps) {
  return (
    <div className="slide-up space-y-5 rounded-[2rem] border border-border bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-col items-center gap-6">
        <ScoreRing
          score={session.score}
          size={138}
          label={`Level ${session.level}`}
          sublabel="Estimasi latihan"
        />
        <div className="flex-1 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fbf5e1] px-3 py-1 text-[10px] font-extrabold text-[#8a6a1c]">
            <Sparkles size={12} /> +{session.xpEarned} XP ditambahkan
          </span>
          <h2 className="mt-2.5 text-xl font-black sm:text-2xl">Ringkasan: {session.title}</h2>
          <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
            Kamu menyelesaikan {turnsCount} giliran percakapan ({wordsSpoken} kata dalam jawaban) selama{' '}
            {session.durationSeconds} detik.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#eff5f0] px-3 py-2 text-xs font-bold text-primary">
            <CheckCircle2 size={15} />
            {turnsCount >= targetTurns
              ? 'Latihan tuntas! Progresmu tersimpan. Kamu bisa mengulang atau lanjut ke topik berikutnya.'
              : `Latihan belum tuntas. Target topik ini ${targetTurns} giliran percakapan. Ulangi untuk menyelesaikannya.`}
          </div>
        </div>
      </div>

      <p className="text-xs leading-5 text-muted-foreground">Skor merupakan estimasi lokal dari teks jawaban, bukan penilaian kemampuan resmi. Pelafalan tidak dapat dinilai secara akurat dari transkrip saja.</p>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MetricBar label="Kefasihan" arabicLabel="الطَّلَاقَةُ" value={session.metrics.fluency} tone="emerald" />
        <MetricBar label="Pelafalan" arabicLabel="النُّطْقُ" value={session.metrics.pronunciation} tone="teal" />
        <MetricBar label="Tata Bahasa" arabicLabel="النَّحْوُ" value={session.metrics.grammar} tone="gold" />
        <MetricBar label="Kosakata" arabicLabel="الْمُفْرَدَاتُ" value={session.metrics.vocabulary} tone="sage" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onRestart}
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-primary-dark"
        >
          <PhoneCall size={16} /> Ulangi Percakapan
        </button>
        <Link
          href={practiceHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-border bg-white px-5 py-3.5 text-sm font-extrabold text-primary transition hover:bg-muted"
        >
          <Mic size={16} /> Coba 60 Detik <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  )
}
