'use client'

interface ScoreRingProps {
  score: number
  size?: number
  strokeWidth?: number
  label?: string
  sublabel?: string
}

export default function ScoreRing({
  score,
  size = 132,
  strokeWidth = 11,
  label,
  sublabel,
}: ScoreRingProps) {
  const safeScore = Math.max(0, Math.min(100, Math.round(score)))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (safeScore / 100) * circumference

  const strokeColor =
    safeScore >= 78 ? '#17694b' : safeScore >= 58 ? '#d6a432' : '#c9624b'

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e8ede8"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 0.9s cubic-bezier(0.16, 1, 0.3, 1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-3xl font-black leading-none text-[#16281f]">{safeScore}</span>
        <span className="mt-1 text-[10px] font-extrabold uppercase tracking-[.12em] text-primary">
          {label ?? '/ 100'}
        </span>
        {sublabel && <span className="mt-0.5 text-[9px] font-bold text-muted-foreground">{sublabel}</span>}
      </div>
    </div>
  )
}
