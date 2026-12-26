'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { CheckCircle2, Mic, Square } from 'lucide-react'
import { evaluateRespeak, type RespeakEvaluation } from '@/lib/arabic/pronunciation'
import {
  getSpeechRecognitionCtor,
  type SpeechRecognitionLike,
} from '@/lib/arabic/speechRecognition'
import { stopArabicSpeech } from '@/lib/arabic/tts'

interface RespeakButtonProps {
  targetArabic: string
  tone?: 'light' | 'dark'
  label?: string
}

export default function RespeakButton({
  targetArabic,
  tone = 'light',
  label = 'Ucapkan Ulang',
}: RespeakButtonProps) {
  const [listening, setListening] = useState(false)
  const [result, setResult] = useState<RespeakEvaluation | null>(null)
  const [error, setError] = useState('')
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop()
      } catch {
        /* ignore cleanup */
      }
    }
  }, [])

  const toggle = useCallback(() => {
    if (listening) {
      try {
        recognitionRef.current?.stop()
      } catch {
        /* already stopped */
      }
      setListening(false)
      return
    }

    const Recognition = getSpeechRecognitionCtor()
    if (!Recognition) {
      setError('Fitur ucap ulang butuh Chrome/Edge dengan izin mikrofon.')
      return
    }

    stopArabicSpeech()
    setError('')
    setResult(null)

    const recognition = new Recognition()
    recognition.lang = 'ar-SA'
    recognition.continuous = false
    recognition.interimResults = false
    recognition.maxAlternatives = 1
    recognition.onresult = (event) => {
      const spoken = event.results[0]?.[0]?.transcript?.trim() ?? ''
      if (spoken) setResult(evaluateRespeak(targetArabic, spoken))
      setListening(false)
    }
    recognition.onerror = (event) => {
      setError(
        event.error === 'not-allowed'
          ? 'Izinkan mikrofon di browser untuk menilai pelafalan.'
          : 'Suara belum tertangkap jelas, coba sekali lagi.'
      )
      setListening(false)
    }
    recognition.onend = () => setListening(false)

    recognitionRef.current = recognition
    try {
      recognition.start()
      setListening(true)
    } catch {
      setError('Mikrofon belum siap. Coba lagi sebentar.')
      setListening(false)
    }
  }, [listening, targetArabic])

  const buttonClass =
    tone === 'dark'
      ? listening
        ? 'bg-[#f6d476] text-[#1c3f2e] ring-2 ring-white/50'
        : 'bg-white/15 text-white hover:bg-white/25'
      : listening
      ? 'bg-[#f6d476] text-[#1c3f2e] ring-2 ring-[#f6d476]/50'
      : 'bg-[#fbf8ef] text-[#7d5f19] border border-[#efe2b9] hover:bg-[#f4ecd3]'

  return (
    <div className={tone === 'dark' ? 'mt-3' : 'mt-2'}>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={toggle}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold transition ${buttonClass}`}
        >
          {listening ? <Square size={11} fill="currentColor" /> : <Mic size={13} />}
          {listening ? 'Mendengarkan… Ketuk selesai' : label}
        </button>

        {result && (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold ${
              tone === 'dark'
                ? 'bg-white/20 text-[#f6d476]'
                : result.accuracy >= 80
                ? 'bg-[#eff5f0] text-primary'
                : 'bg-amber-50 text-amber-800'
            }`}
          >
            <CheckCircle2 size={11} /> Akurasi {result.accuracy}% ({result.matchedCount}/{result.totalCount})
          </span>
        )}
      </div>

      {error && (
        <p className={`mt-1.5 text-[11px] font-semibold ${tone === 'dark' ? 'text-[#f6d476]' : 'text-amber-700'}`}>
          {error}
        </p>
      )}

      {result && (
        <div
          className={`mt-2.5 rounded-2xl p-3 text-xs ${
            tone === 'dark' ? 'bg-black/25 text-white' : 'bg-[#f7f8f5] text-[#193025]'
          }`}
        >
          <p dir="rtl" className="flex flex-wrap gap-1.5 font-arab text-lg leading-8">
            {result.words.map((item, idx) => (
              <span
                key={`${item.word}-${idx}`}
                className={`rounded-lg px-1.5 py-0.5 ${
                  item.matched
                    ? tone === 'dark'
                      ? 'bg-[#21936a]/55 text-white'
                      : 'bg-[#dff1e6] text-primary'
                    : tone === 'dark'
                    ? 'bg-white/10 text-white/70 line-through'
                    : 'bg-amber-100/80 text-amber-900'
                }`}
              >
                {item.word}
              </span>
            ))}
          </p>
          <p className={`mt-1.5 text-[11px] ${tone === 'dark' ? 'text-white/80' : 'text-muted-foreground'}`}>
            {result.feedback}
          </p>
        </div>
      )}
    </div>
  )
}
