'use client'
import { Check, Lock, MessageCircle, Unlock, Volume2 } from 'lucide-react'
import { CALL_SCENARIOS } from '@/lib/arabic/data'
import {
  LEVEL_LABELS,
  SPEAKING_LEVELS,
  type CallScenario,
  type ScenarioId,
  type TutorGender,
} from '@/lib/arabic/types'
import { speakArabic } from '@/lib/arabic/tts'
import TutorAvatar from './TutorAvatar'

interface LearningPathProps {
  activeId: ScenarioId
  completedIds: ScenarioId[]
  gender: TutorGender
  exploreAll: boolean
  onToggleExploreAll: () => void
  onSelect: (scenario: CallScenario) => void
}

export default function LearningPath({
  activeId,
  completedIds,
  gender,
  exploreAll,
  onToggleExploreAll,
  onSelect,
}: LearningPathProps) {
  const firstIncompleteLevel = SPEAKING_LEVELS.findIndex((level) =>
    CALL_SCENARIOS.filter((scenario) => scenario.level === level).some(
      (scenario) => !completedIds.includes(scenario.id)
    )
  )
  const highestUnlockedLevel =
    firstIncompleteLevel === -1 ? SPEAKING_LEVELS.length - 1 : firstIncompleteLevel
  const tutorName = gender === 'female' ? 'Salma' : 'Rasyid'

  return (
    <section aria-label="Jalur belajar percakapan A1 hingga C1" className="space-y-4">
      <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-[#151822] p-4">
        <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#121c2c]">
          <TutorAvatar gender={gender} size={60} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#38bdf8]">
            Jalur Lengkap A1–C1
          </p>
          <h2 className="mt-0.5 text-base font-bold text-white">
            {tutorName} siap menemani semua level
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                speakArabic(
                  CALL_SCENARIOS.find((scenario) => scenario.id === activeId)?.starterArabic ?? ''
                )
              }
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/15"
            >
              <Volume2 size={13} /> Dengar sapaan
            </button>
            <button
              type="button"
              onClick={onToggleExploreAll}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                exploreAll
                  ? 'bg-[#34d399]/20 text-[#34d399]'
                  : 'border border-white/10 bg-white/[0.04] text-[#cbd2df]'
              }`}
            >
              <Unlock size={12} /> {exploreAll ? 'Semua Level Terbuka' : 'Buka Semua Level'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {SPEAKING_LEVELS.map((level, levelIndex) => {
          const scenarios = CALL_SCENARIOS.filter((scenario) => scenario.level === level)
          const isLocked = !exploreAll && levelIndex > highestUnlockedLevel
          const completedCount = scenarios.filter((scenario) =>
            completedIds.includes(scenario.id)
          ).length
          const meta = LEVEL_LABELS[level]

          return (
            <section
              key={level}
              aria-label={`Level ${level} ${meta.name}${isLocked ? ', terkunci' : ''}`}
              className={`rounded-3xl border p-4 transition ${
                isLocked
                  ? 'border-white/[0.06] bg-[#12141c] opacity-65'
                  : 'border-white/10 bg-[#151822]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                        isLocked
                          ? 'bg-white/[0.06] text-[#8d95a5]'
                          : 'bg-[#38bdf8]/15 text-[#38bdf8]'
                      }`}
                    >
                      LEVEL {level}
                    </span>
                    <span className="text-xs font-bold text-white">{meta.name}</span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#8d95a5]">{meta.subtitle}</p>
                </div>
                {isLocked ? (
                  <Lock size={15} className="mt-1 shrink-0 text-[#7e8596]" aria-hidden="true" />
                ) : completedCount === scenarios.length ? (
                  <Check size={16} className="mt-1 shrink-0 text-[#34d399]" aria-label="Level selesai" />
                ) : (
                  <span className="mt-1 shrink-0 text-[10px] font-bold text-[#8d95a5]">
                    {completedCount}/{scenarios.length}
                  </span>
                )}
              </div>

              <div className="mt-3 space-y-2">
                {scenarios.map((scenario) => {
                  const isComplete = completedIds.includes(scenario.id)
                  const isActive = scenario.id === activeId
                  return (
                    <button
                      key={scenario.id}
                      type="button"
                      disabled={isLocked}
                      onClick={() => onSelect(scenario)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`flex w-full items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition disabled:cursor-not-allowed ${
                        isActive
                          ? 'border-white bg-white text-[#0b0d12]'
                          : isLocked
                            ? 'border-white/[0.06] bg-white/[0.02] text-[#7e8596]'
                            : 'border-white/10 bg-white/[0.03] text-white hover:border-white/25'
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                          isActive
                            ? 'bg-[#0b0d12] text-white'
                            : isComplete
                              ? 'bg-[#34d399]/20 text-[#34d399]'
                              : 'bg-white/10 text-[#969eae]'
                        }`}
                      >
                        {isLocked ? (
                          <Lock size={12} />
                        ) : isComplete ? (
                          <Check size={13} />
                        ) : (
                          <MessageCircle size={12} />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[12px] font-bold">{scenario.title}</span>
                        <span
                          dir="rtl"
                          className={`block truncate font-arab text-sm ${
                            isActive ? 'text-[#374151]' : 'text-[#8d95a5]'
                          }`}
                        >
                          {scenario.arabTitle}
                        </span>
                      </span>
                      {isComplete && (
                        <span
                          className={`shrink-0 text-[9px] font-extrabold ${
                            isActive ? 'text-[#059669]' : 'text-[#34d399]'
                          }`}
                        >
                          SELESAI
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
              {isLocked && (
                <p className="mt-2.5 text-[10px] font-medium text-[#7e8596]">
                  Tuntaskan misi level sebelumnya atau aktifkan &ldquo;Buka Semua Level&rdquo; di atas.
                </p>
              )}
            </section>
          )
        })}
      </div>
    </section>
  )
}
