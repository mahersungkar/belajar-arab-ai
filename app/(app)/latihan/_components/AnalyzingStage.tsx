'use client'
import { useEffect, useState } from 'react'
import { Check, LoaderCircle, Sparkles } from 'lucide-react'

const STEPS = [
  'Menganalisis tempo & kelancaran berbicara…',
  'Mendeteksi kata pengisi (filler words) & jeda…',
  'Menilai kekayaan kosakata (mufradat)…',
  'Menyusun rekomendasi perbaikan personal…',
]

export default function AnalyzingStage() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStep((current) => Math.min(STEPS.length - 1, current + 1))
    }, 450)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <div className="slide-up mx-auto flex min-h-[420px] max-w-lg flex-col items-center justify-center rounded-3xl border border-border bg-white p-8 text-center shadow-sm">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span className="pulse-ring absolute inset-0 rounded-full text-primary" />
        <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-kuba-gradient text-[#f6d476] shadow-lg">
          <Sparkles size={32} className="soft-spin" />
        </span>
      </div>

      <h2 className="mt-7 text-xl font-black text-[#16281f]">Menganalisis suaramu…</h2>
      <p className="mt-1 text-xs text-muted-foreground">
        Hasil diagnostik lengkap selesai dalam sekejap.
      </p>

      <ul className="mt-7 w-full space-y-2.5 text-left">
        {STEPS.map((label, index) => {
          const done = index < step
          const active = index === step
          return (
            <li
              key={label}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
                active
                  ? 'bg-primary/[.07] text-primary'
                  : done
                  ? 'bg-[#f4f7f4] text-[#28543d]'
                  : 'text-muted-foreground/60'
              }`}
            >
              {done ? (
                <Check size={15} className="shrink-0 text-primary" />
              ) : active ? (
                <LoaderCircle size={15} className="shrink-0 animate-spin text-primary" />
              ) : (
                <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-border" />
              )}
              <span>{label}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
