'use client'

interface VoiceWaveformProps {
  active: boolean
  levels?: number[]
  tone?: 'emerald' | 'gold' | 'white'
  barCount?: number
  className?: string
}

const BAR_COLORS = {
  emerald: 'bg-primary',
  gold: 'bg-[#f6d476]',
  white: 'bg-white',
}

export default function VoiceWaveform({
  active,
  levels,
  tone = 'emerald',
  barCount = 20,
  className = 'h-12',
}: VoiceWaveformProps) {
  const bars = Array.from({ length: barCount }, (_, i) => i)

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-1 ${className}`}
    >
      {bars.map((index) => {
        const externalLevel = levels && levels.length > 0 ? levels[index % levels.length] : null
        const heightPercent = externalLevel !== null ? Math.max(18, Math.min(100, externalLevel * 100)) : 28
        return (
          <span
            key={index}
            className={`w-1.5 rounded-full transition-all duration-100 ${BAR_COLORS[tone]} ${
              active && externalLevel === null ? 'wave-bar' : ''
            }`}
            style={{
              height: active ? `${heightPercent}%` : '22%',
              opacity: active ? 0.92 : 0.35,
              animationDelay: `${(index % 7) * 0.11}s`,
            }}
          />
        )
      })}
    </div>
  )
}
