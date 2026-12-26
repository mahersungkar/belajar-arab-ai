'use client'
import { FormEvent, useState } from 'react'
import {
  Keyboard,
  Mic,
  MicOff,
  PhoneOff,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react'
import VoiceWaveform from '../../_components/VoiceWaveform'
import type { CallMessage, CallScenario, TutorGender } from '@/lib/arabic/types'
import TutorAvatar from './TutorAvatar'
import { requiredTurns } from '@/lib/arabic/lessonScenarios'
import TutorSpeechControls from './TutorSpeechControls'

export type CallVisualState = 'idle' | 'speaking' | 'listening' | 'thinking'

interface CallStageProps {
  scenario: CallScenario
  gender: TutorGender
  callState: CallVisualState
  callSeconds: number
  lastAssistant: CallMessage | null
  lastUser: CallMessage | null
  autoSpeak: boolean
  aiLive: boolean
  userTurnCount: number
  onToggleGender: () => void
  onToggleAutoSpeak: () => void
  onToggleMic: () => void
  onSendText: (text: string) => void
  onEndCall: () => void
  speechRate: number
  onRateChange: (rate: number) => void
  onReadAloud: (text: string) => void
}

function formatTimer(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function CallStage({
  scenario,
  gender,
  callState,
  callSeconds,
  lastAssistant,
  lastUser,
  autoSpeak,
  aiLive,
  userTurnCount,
  onToggleGender,
  onToggleAutoSpeak,
  onToggleMic,
  onSendText,
  onEndCall,
  speechRate,
  onRateChange,
  onReadAloud,
}: CallStageProps) {
  const [showKeyboard, setShowKeyboard] = useState(false)
  const [draft, setDraft] = useState('')
  const personaName = gender === 'female' ? 'Salma' : 'Rasyid'

  const stateLabel: Record<CallVisualState, string> = {
    idle: 'Siap mendengarkan giliranmu',
    speaking: `${personaName} sedang berbicara…`,
    listening: 'Giliranmu bicara bahasa Arab…',
    thinking: `${personaName} sedang merangkai jawaban…`,
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft.trim()) return
    onSendText(draft.trim())
    setDraft('')
  }

  return (
    <div className="slide-up overflow-hidden rounded-[2rem] bg-kuba-gradient p-5 text-white shadow-lg sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-[#f6d476]" />
          <span className="text-[11px] font-extrabold uppercase tracking-[.14em] text-white/85">
            {scenario.title}
          </span>
          <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold tabular-nums">
            {formatTimer(callSeconds)}
          </span>
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold tabular-nums text-[#f6d476]">
            Giliran {Math.min(userTurnCount, requiredTurns(scenario))}/{requiredTurns(scenario)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleGender}
            className="rounded-full bg-white/12 px-3 py-1 text-[10px] font-extrabold text-white transition hover:bg-white/20"
          >
            Partner: {personaName}
          </button>
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-[#f6d476]">
            {aiLive ? 'AI Live' : 'Mode Simulasi'}
          </span>
        </div>
      </div>

      <div className="my-7 flex flex-col items-center text-center">
        <div className="relative flex h-52 w-52 items-center justify-center">
          {(callState === 'speaking' || callState === 'listening') && (
            <span
              className={`pulse-ring absolute inset-0 rounded-full ${
                callState === 'listening' ? 'text-[#f6d476]' : 'text-white'
              }`}
            />
          )}
          <div
            className={`relative flex h-48 w-48 items-center justify-center rounded-full border border-[#d4a259]/30 bg-white/5 shadow-xl transition-transform ${
              callState === 'speaking' ? 'orb-breath scale-105' : callState === 'listening' ? 'scale-105' : ''
            }`}
          >
            <TutorAvatar gender={gender} size={192} animated />
          </div>
        </div>

        <h2 className="mt-4 text-lg font-black">{personaName} · Teman Bicara Arab</h2>
        <p className="mt-1 text-xs font-semibold text-white/75">{stateLabel[callState]}</p>

        <VoiceWaveform
          active={callState === 'speaking' || callState === 'listening' || callState === 'thinking'}
          tone={callState === 'listening' ? 'gold' : 'white'}
          barCount={18}
          className="mt-4 h-9"
        />
      </div>

      {lastAssistant && (
        <div className="glass-dark rounded-3xl p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <p
              dir="rtl"
              lang="ar"
              className="flex-1 text-right font-arab text-2xl leading-[1.85] text-white sm:text-3xl"
            >
              {lastAssistant.arabic ?? lastAssistant.content}
            </p>
          </div>
          {lastAssistant.latin && (
            <p className="mt-1.5 text-xs font-semibold text-[#f6d476]">{lastAssistant.latin}</p>
          )}
          {lastAssistant.indonesian && (
            <p className="mt-1 text-xs leading-5 text-white/85">{lastAssistant.indonesian}</p>
          )}
          {lastAssistant.tip && (
            <p className="mt-3 flex items-start gap-1.5 rounded-xl bg-black/20 px-3 py-2 text-[11px] leading-4 text-[#fae6ab]">
              <Sparkles size={13} className="mt-0.5 shrink-0" />
              <span>{lastAssistant.tip}</span>
            </p>
          )}
        </div>
      )}
      <div className="mt-4"><TutorSpeechControls text={lastAssistant?.arabic ?? scenario.starterArabic} gender={gender} rate={speechRate} onRateChange={onRateChange} onSpeak={() => onReadAloud(lastAssistant?.arabic ?? scenario.starterArabic)} /></div>

      {lastUser && (
        <div className="mt-3 rounded-2xl bg-black/20 px-4 py-2.5 text-right">
          <p className="text-[10px] font-bold uppercase tracking-[.12em] text-white/60">Jawaban terakhirmu</p>
          <p dir="auto" className="mt-0.5 font-arab text-lg text-white/95">
            {lastUser.content}
          </p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {scenario.quickReplies.map((reply) => (
          <button
            key={reply.arab}
            type="button"
            disabled={callState === 'thinking'}
            onClick={() => { setDraft(reply.arab); setShowKeyboard(true) }}
            title="Gunakan kosakata ini untuk menyusun jawaban"
            className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-white/20 disabled:opacity-50"
          >
            <span dir="rtl" className="font-arab text-sm">{reply.arab}</span>
            <span className="ml-1.5 text-white/70">· {reply.arti}</span>
          </button>
        ))}
      </div>

      {showKeyboard && (
        <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
          <input
            aria-label="Jawaban untuk tutor"
            maxLength={1200}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ketik balasan Arab atau Indonesia…"
            className="min-w-0 flex-1 rounded-2xl border border-white/20 bg-white/95 px-4 py-3 text-xs font-semibold text-[#16281f] outline-none placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            disabled={!draft.trim() || callState === 'thinking'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f6d476] text-[#1c3f2e] disabled:opacity-50"
          >
            <Send size={17} />
          </button>
        </form>
      )}

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={onToggleAutoSpeak}
          aria-label={autoSpeak ? 'Bisukan suara AI' : 'Aktifkan suara AI'}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
        >
          {autoSpeak ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>

        <button
          type="button"
          onClick={onToggleMic}
          disabled={callState === 'thinking'}
          aria-label={callState === 'listening' ? 'Hentikan mikrofon' : 'Mulai bicara'}
          className={`flex h-16 w-16 items-center justify-center rounded-full shadow-xl transition active:scale-95 disabled:opacity-50 ${
            callState === 'listening'
              ? 'bg-[#f6d476] text-[#1e4230] ring-4 ring-[#f6d476]/40'
              : 'bg-white text-primary hover:scale-105'
          }`}
        >
          {callState === 'listening' ? <MicOff size={24} /> : <Mic size={26} />}
        </button>

        <button
          type="button"
          onClick={() => setShowKeyboard((v) => !v)}
          aria-label="Tampilkan keyboard"
          className={`flex h-12 w-12 items-center justify-center rounded-full transition ${
            showKeyboard ? 'bg-[#f6d476] text-[#1c3f2e]' : 'bg-white/15 text-white hover:bg-white/25'
          }`}
        >
          <Keyboard size={20} />
        </button>

        <button
          type="button"
          onClick={onEndCall}
          disabled={callState === 'thinking'}
          aria-label="Akhiri panggilan"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500 text-white shadow-md transition hover:bg-red-600"
        >
          <PhoneOff size={20} />
        </button>
      </div>
    </div>
  )
}
