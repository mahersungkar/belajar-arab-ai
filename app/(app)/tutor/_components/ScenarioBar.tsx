'use client'
import { CALL_SCENARIOS } from '@/lib/arabic/data'
import type { CallScenario, ScenarioId } from '@/lib/arabic/types'

interface ScenarioBarProps {
  activeId: ScenarioId
  onSelect: (scenario: CallScenario) => void
}

export default function ScenarioBar({ activeId, onSelect }: ScenarioBarProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
      {CALL_SCENARIOS.map((scenario) => {
        const active = scenario.id === activeId
        return (
          <button
            key={scenario.id}
            type="button"
            onClick={() => onSelect(scenario)}
            className={`shrink-0 rounded-2xl border px-3.5 py-2 text-left transition ${
              active
                ? 'border-primary bg-primary text-white shadow-xs'
                : 'border-border bg-white text-[#1a2c23] hover:border-primary/40'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold">{scenario.title}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[9px] font-black ${
                  active ? 'bg-white/20 text-[#f6d476]' : 'bg-muted text-muted-foreground'
                }`}
              >
                {scenario.level}
              </span>
            </div>
            <p
              dir="rtl"
              className={`font-arab text-sm ${active ? 'text-white/85' : 'text-muted-foreground'}`}
            >
              {scenario.arabTitle}
            </p>
          </button>
        )
      })}
    </div>
  )
}
