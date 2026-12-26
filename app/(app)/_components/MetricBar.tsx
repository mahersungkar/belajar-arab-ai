'use client'

interface MetricBarProps {
  label: string
  arabicLabel: string
  value: number
  tone?: 'emerald' | 'gold' | 'teal' | 'sage'
}

const TONE_MAP = {
  emerald: 'bg-[#17694b]',
  gold: 'bg-[#d9a734]',
  teal: 'bg-[#1f8a70]',
  sage: 'bg-[#4f8b67]',
}

export default function MetricBar({ label, arabicLabel, value, tone = 'emerald' }: MetricBarProps) {
  const safeValue = Math.max(0, Math.min(100, Math.round(value)))

  return (
    <div className="rounded-2xl border border-border bg-white p-4">
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-extrabold text-[#16281f]">{label}</p>
          <p dir="rtl" lang="ar" className="font-arab text-sm text-muted-foreground">
            {arabicLabel}
          </p>
        </div>
        <span className="text-lg font-black text-primary">{safeValue}</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#edf1ec]">
        <div
          className={`h-full rounded-full transition-all duration-700 ${TONE_MAP[tone]}`}
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  )
}
