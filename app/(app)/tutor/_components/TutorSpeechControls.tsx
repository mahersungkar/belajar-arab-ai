'use client'
import { LoaderCircle, Square, Volume2 } from 'lucide-react'
import { speakArabic, stopArabicSpeech } from '@/lib/arabic/tts'
import { useArabicSpeech } from '@/lib/arabic/useArabicSpeech'
import type { TutorGender } from '@/lib/arabic/types'

export default function TutorSpeechControls({ text, gender = 'male', rate = 0.85, onRateChange, onSpeak }: {
  text: string
  gender?: TutorGender
  rate?: number
  onRateChange?: (rate: number) => void
  onSpeak?: () => void
}) {
  const speech = useArabicSpeech()
  const active = speech.text === text.trim() && ['loading', 'speaking', 'paused'].includes(speech.status)
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={() => active ? stopArabicSpeech() : onSpeak ? onSpeak() : speakArabic(text, { gender, rate })}
          className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#d4a259] px-4 py-2 text-xs font-bold text-[#11151c] transition hover:brightness-110"
          aria-label={active ? 'Hentikan suara tutor' : 'Bacakan pertanyaan'}>
          {active ? (speech.status === 'loading' ? <LoaderCircle size={15} className="animate-spin" /> : <Square size={13} />) : <Volume2 size={15} />}
          {active ? (speech.status === 'loading' ? 'Menyiapkan suara…' : 'Hentikan suara') : 'Bacakan pertanyaan'}
        </button>
        {onRateChange && <label className="flex items-center gap-1.5 text-[11px] text-[#a9b5c7]">Tempo
          <select aria-label="Kecepatan suara tutor" value={rate} onChange={(event) => { stopArabicSpeech(); onRateChange(Number(event.target.value)) }} className="rounded-lg border border-white/15 px-2 py-2">
            <option value={0.65}>Pelan</option><option value={0.85}>Normal</option><option value={1}>Cepat</option>
          </select>
        </label>}
      </div>
      {speech.status === 'error' && speech.text === text.trim() && <p role="status" className="text-center text-[11px] leading-5 text-[#e3b86b]">{speech.error}</p>}
    </div>
  )
}
