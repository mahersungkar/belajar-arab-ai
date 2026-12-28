'use client'
import { Lock, MessageSquare, Phone, Sparkles } from 'lucide-react'
import type { CallScenario, ScenarioId, TutorGender } from '@/lib/arabic/types'
import TutorAvatar from './TutorAvatar'

interface CallLobbyProps {
  scenario: CallScenario
  scenarios: CallScenario[]
  completedIds: ScenarioId[]
  unlockedIds: ScenarioId[]
  gender: TutorGender
  aiLive: boolean
  onSelectScenario: (scenario: CallScenario) => void
  onToggleGender: () => void
  onStartCall: () => void
  onOpenChat: () => void
}

export default function CallLobby({
  scenario,
  scenarios,
  completedIds,
  unlockedIds,
  gender,
  aiLive,
  onSelectScenario,
  onToggleGender,
  onStartCall,
  onOpenChat,
}: CallLobbyProps) {
  const personaName = gender === 'female' ? 'Salma' : 'Rasyid'

  return (
    <div className="flex flex-col items-center pt-3 text-center">
      <h1 className="text-[26px] font-bold tracking-tight text-white">
        Bicara dengan {personaName}
      </h1>

      <button
        type="button"
        onClick={onToggleGender}
        aria-label={`Ganti tutor. Saat ini ${personaName}`}
        className="group relative mt-6 flex h-44 w-44 items-center justify-center rounded-full border-2 border-white/25 bg-[#121c2c] p-1 shadow-[0_0_50px_rgba(56,189,248,0.18)] transition hover:border-white/45"
      >
        <TutorAvatar gender={gender} size={160} animated />
        <span className="absolute -bottom-2.5 rounded-full border border-white/15 bg-[#161e2e] px-3 py-0.5 text-[10px] font-bold text-[#cbd2df] shadow-md transition group-hover:text-white">
          Ganti: {gender === 'female' ? 'Rasyid' : 'Salma'}
        </span>
      </button>

      <h2 className="mt-6 text-[22px] font-bold text-white">{personaName}</h2>
      <p className="mt-0.5 text-sm text-[#9ca3af]">
        Tutor AI Bahasa Arabmu · {aiLive ? 'AI Live' : 'Simulasi'}
      </p>

      <div className="relative mx-auto mt-6 w-full max-w-[330px] rounded-2xl border border-white/10 bg-[#151e2e]/90 px-5 py-4 text-center shadow-lg">
        <span
          aria-hidden="true"
          className="absolute -top-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-l border-t border-white/10 bg-[#151e2e]"
        />
        <p className="relative text-[13.5px] leading-relaxed text-[#e2e8f0]">
          Assalamu’alaikum! Aku {personaName}, tutor AI bahasa Arabmu. Kamu bisa bicara bebas denganku
          dalam topik <span className="font-semibold text-white">{scenario.title}</span>. Aku akan
          membantumu jika kesulitan.
        </p>
      </div>

      <div className="mt-5 w-full">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7e8596]">
          Pilih Topik Percakapan
        </p>
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {scenarios.map((item) => {
            const unlocked = unlockedIds.includes(item.id)
            const active = item.id === scenario.id
            const done = completedIds.includes(item.id)
            return (
              <button
                key={item.id}
                type="button"
                disabled={!unlocked}
                onClick={() => onSelectScenario(item)}
                className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition disabled:opacity-40 ${
                  active
                    ? 'bg-white text-[#0b0d12]'
                    : 'border border-white/10 bg-white/[0.05] text-[#cbd2df] hover:bg-white/10'
                }`}
              >
                {!unlocked ? (
                  <Lock size={11} />
                ) : done ? (
                  <Sparkles size={11} className="text-[#34d399]" />
                ) : null}
                <span>{item.title}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-6 w-full space-y-2.5">
        <button
          type="button"
          onClick={onStartCall}
          className="flex w-full items-center justify-center gap-2.5 rounded-full bg-white py-4 text-sm font-bold text-[#0b0d12] shadow-[0_10px_28px_rgba(255,255,255,0.14)] transition hover:bg-white/90 active:scale-[0.99]"
        >
          <Phone size={17} fill="currentColor" /> Mulai Panggilan
        </button>

        <button
          type="button"
          onClick={onOpenChat}
          className="inline-flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold text-[#9ca3af] transition hover:text-white"
        >
          <MessageSquare size={13} /> Atau lanjut lewat Chat Teks
        </button>
      </div>
    </div>
  )
}
