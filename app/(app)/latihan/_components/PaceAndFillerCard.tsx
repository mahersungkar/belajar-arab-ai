'use client'
import { useMemo } from 'react'
import { CheckCircle2, Gauge, Headphones, MessageSquareWarning } from 'lucide-react'
import type { FillerFinding } from '@/lib/arabic/types'

interface PaceAndFillerCardProps {
  wordsPerMinute: number
  fillerCount: number
  fillers: FillerFinding[]
  audioUrl: string | null
}

const MAX_WPM = 180

export default function PaceAndFillerCard({
  wordsPerMinute,
  fillerCount,
  fillers,
  audioUrl,
}: PaceAndFillerCardProps) {
  const markerPercent = useMemo(
    () => Math.max(3, Math.min(97, Math.round((wordsPerMinute / MAX_WPM) * 100))),
    [wordsPerMinute]
  )

  const paceMeta = useMemo(() => {
    if (wordsPerMinute < 60) {
      return {
        label: 'Agak Pelan',
        tone: 'text-amber-700 bg-amber-50',
        hint: 'Targetkan 60–125 kpm agar ritme terasa lebih alami.',
      }
    }
    if (wordsPerMinute <= 125) {
      return {
        label: 'Zona Ideal',
        tone: 'text-primary bg-[#eff5f0]',
        hint: 'Tempo bicaramu pas — jelas didengar dan nyaman diikuti.',
      }
    }
    return {
      label: 'Agak Cepat',
      tone: 'text-amber-700 bg-amber-50',
      hint: 'Beri jeda tipis antar kalimat agar makhraj tetap jernih.',
    }
  }, [wordsPerMinute])

  return (
    <section className="grid grid-cols-1 gap-3">
      <div className="rounded-3xl border border-border bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-xs font-black text-[#16281f]">
            <Gauge size={15} className="text-primary" /> Indikator Tempo Bicara
          </p>
          <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${paceMeta.tone}`}>
            {paceMeta.label}
          </span>
        </div>

        <div className="relative mt-5">
          <div className="flex h-3 overflow-hidden rounded-full">
            <div className="w-[33%] bg-amber-200/80" />
            <div className="w-[36%] bg-[#21936a]" />
            <div className="w-[31%] bg-amber-300/90" />
          </div>
          <span
            aria-label={`Posisi tempo ${wordsPerMinute} kata per menit`}
            className="absolute top-1/2 h-5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#16281f] shadow-sm transition-all duration-500"
            style={{ left: `${markerPercent}%` }}
          />
        </div>

        <div className="mt-2 flex justify-between text-[10px] font-bold text-muted-foreground">
          <span>Pelan</span>
          <span className="text-primary">60–125 kpm</span>
          <span>Cepat</span>
        </div>

        <p className="mt-3 text-xs leading-5 text-muted-foreground">
          <strong className="text-[#16281f]">{wordsPerMinute} kata/menit.</strong> {paceMeta.hint}
        </p>
      </div>

      <div className="flex flex-col justify-between gap-3 rounded-3xl border border-border bg-white p-5 shadow-xs">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-xs font-black text-[#16281f]">
              <MessageSquareWarning size={15} className="text-[#b0831d]" /> Kata Pengisi (Filler Words)
            </p>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                fillerCount === 0
                  ? 'bg-[#eff5f0] text-primary'
                  : 'bg-[#fbf5e1] text-[#8a6a1c]'
              }`}
            >
              {fillerCount}x terdeteksi
            </span>
          </div>

          {fillers.length === 0 ? (
            <div className="mt-3 flex items-center gap-2 rounded-2xl bg-[#eff5f0] px-3.5 py-2.5 text-xs font-bold text-primary">
              <CheckCircle2 size={15} /> Bersih! Tidak ada filler word yang mengganggu alurmu.
            </div>
          ) : (
            <div className="mt-3 flex flex-wrap gap-2">
              {fillers.map((item) => (
                <span
                  key={item.word}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#efe2b9] bg-[#fbf8ef] px-3 py-1 text-xs font-bold text-[#6f5212]"
                >
                  <span dir="auto" className="font-arab text-base">
                    {item.word}
                  </span>
                  <span className="rounded-full bg-[#e7b848]/30 px-1.5 py-0.5 text-[10px] font-extrabold">
                    {item.count}×
                  </span>
                </span>
              ))}
            </div>
          )}
        </div>

        {audioUrl && (
          <div className="rounded-2xl bg-[#f7f8f5] p-3">
            <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[.12em] text-primary">
              <Headphones size={12} /> Putar Rekaman Suaramu
            </p>
            <audio controls src={audioUrl} className="h-9 w-full" preload="metadata" />
          </div>
        )}
      </div>
    </section>
  )
}
