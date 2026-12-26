'use client'
import { useEffect, useState } from 'react'
import { CheckCircle2, Mic, RotateCcw, Sparkles, Square, Volume2 } from 'lucide-react'
import VoiceWaveform from '../../_components/VoiceWaveform'
import { speakArabic, stopArabicSpeech } from '@/lib/arabic/tts'
import TutorAvatar from '../../tutor/_components/TutorAvatar'
import TutorSpeechControls from '../../tutor/_components/TutorSpeechControls'
import type { SpeakingTopic } from '@/lib/arabic/types'
import { useSpeechRecorder } from '../_hooks/useSpeechRecorder'

interface RecorderStageProps {
  topic: SpeakingTopic
  onFinish: (result: { transcript: string; durationSeconds: number; pausesCount: number }) => void
  onAudioReady?: (url: string) => void
  onCancel: () => void
}

export default function RecorderStage({
  topic,
  onFinish,
  onAudioReady,
  onCancel,
}: RecorderStageProps) {
  const [countdown, setCountdown] = useState<number>(0)
  const [manualMode, setManualMode] = useState(false)

  const handleComplete = () => {
    const data = recorder.stop()
    const finalTranscript = data.transcript.trim()
    if (!finalTranscript) {
      setManualMode(true)
      return
    }
    onFinish({
      transcript: finalTranscript,
      durationSeconds: data.elapsedSeconds,
      pausesCount: data.pausesCount,
    })
  }

  const recorder = useSpeechRecorder(topic.durationSeconds, {
    onTimeUp: handleComplete,
    onAudioReady,
  })
  useEffect(() => () => stopArabicSpeech(), [])

  useEffect(() => {
    if (countdown <= 0) return
    const id = window.setTimeout(() => {
      if (countdown === 1) {
        setCountdown(0)
        void recorder.start()
      } else {
        setCountdown((value) => value - 1)
      }
    }, 850)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countdown])

  const progress = Math.min(1, recorder.elapsedSeconds / topic.durationSeconds)
  const circumference = 2 * Math.PI * 52

  return (
    <div className="slide-up mx-auto max-w-2xl space-y-5">
      <div className="rounded-3xl border border-border bg-white p-5 text-center shadow-sm sm:p-7">
        <div className="flex items-center justify-between gap-2 text-left">
          <span className="rounded-full bg-[#eff5f0] px-3 py-1 text-[10px] font-extrabold text-primary">
            {topic.level} · {topic.durationSeconds} detik
          </span>
          <button
            type="button"
            onClick={() => { recorder.stop(); speakArabic(topic.arabPrompt) }}
            className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-[11px] font-bold text-primary transition hover:bg-muted"
          >
            <Volume2 size={13} /> Dengar soal
          </button>
        </div>

        <div className="mt-3 flex justify-center"><TutorAvatar gender="male" size={132} speechText={topic.arabPrompt} /></div>

        <p dir="rtl" lang="ar" className="mt-5 font-arab text-2xl leading-[1.85] text-[#173628] sm:text-3xl">
          {topic.arabPrompt}
        </p>
        <p className="mt-1 text-xs font-semibold text-primary">{topic.latinPrompt}</p>
        <p className="mt-1 text-xs text-muted-foreground">{topic.idPrompt}</p>
        <div className="mt-3"><TutorSpeechControls text={topic.arabPrompt} onSpeak={() => { recorder.stop(); speakArabic(topic.arabPrompt) }} /></div>
        {!recorder.isRecording && countdown === 0 && <button type="button" onClick={() => { stopArabicSpeech(); setCountdown(3) }} className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#d4a259] px-5 py-3 text-sm font-bold text-[#11151c]"><Mic size={16} /> Mulai merekam jawaban</button>}

        <div className="mt-7 flex flex-col items-center">
          <div className="relative flex h-32 w-32 items-center justify-center">
            <svg width="132" height="132" className="-rotate-90">
              <circle cx="66" cy="66" r="52" fill="none" stroke="#ebf0ea" strokeWidth="9" />
              <circle
                cx="66"
                cy="66"
                r="52"
                fill="none"
                stroke={recorder.remainingSeconds <= 10 ? '#d98a2b' : '#17694b'}
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - progress)}
                style={{ transition: 'stroke-dashoffset 0.9s linear' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {countdown > 0 ? (
                <>
                  <span className="text-4xl font-black text-primary">{countdown}</span>
                  <span className="text-[10px] font-bold uppercase tracking-[.12em] text-muted-foreground">
                    Bersiap
                  </span>
                </>
              ) : (
                <>
                  <span className="text-3xl font-black tabular-nums text-[#16281f]">
                    {String(recorder.remainingSeconds).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-bold text-muted-foreground">detik tersisa</span>
                </>
              )}
            </div>
          </div>

          <div className="mt-5 w-full max-w-sm rounded-2xl bg-[#f3f6f2] px-4 py-3">
            <VoiceWaveform
              active={recorder.isRecording}
              levels={recorder.isRecording ? recorder.levels : undefined}
              tone="emerald"
              className="h-10"
            />
            <p className="mt-2 text-[11px] font-bold text-muted-foreground">
              {countdown > 0
                ? 'Tarik napas tenang, mikrofon aktif otomatis...'
                : recorder.isRecording
                ? 'Mendengarkan bahasa Arabmu secara langsung...'
                : 'Dengarkan pertanyaan, lalu mulai merekam saat siap.'}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {topic.hints.map((hint) => (
            <span
              key={hint.arab}
              className="rounded-full bg-[#fbf8ef] px-3 py-1 text-[11px] font-bold text-[#6c5722]"
            >
              <span dir="rtl" className="font-arab text-sm">{hint.arab}</span> · {hint.arti}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-border bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-extrabold uppercase tracking-[.14em] text-primary">
            Transkrip langsung
          </p>
          <button
            type="button"
            onClick={() => recorder.setTranscript(topic.sampleTranscript)}
            className="inline-flex items-center gap-1 rounded-full bg-[#fbf8ef] px-2.5 py-1 text-[10px] font-extrabold text-[#8a6a1c] transition hover:bg-[#f6ebcb]"
          >
            <Sparkles size={11} /> Isi contoh demo
          </button>
        </div>

        {manualMode || !recorder.micSupported || recorder.error ? (
          <textarea
            aria-label="Transkrip jawaban latihan"
            dir="rtl"
            value={recorder.transcript}
            onChange={(event) => recorder.setTranscript(event.target.value)}
            rows={4}
            placeholder="اكتب ما قلته هنا أو اضغط «Isi contoh demo»..."
            className="mt-3 w-full rounded-2xl border border-border bg-muted/50 p-3.5 font-arab text-lg leading-8 outline-none focus:border-primary"
          />
        ) : (
          <div
            dir="auto"
            className="mt-3 min-h-[84px] rounded-2xl bg-[#f7f8f5] p-4 font-arab text-xl leading-[1.9] text-[#1c3227]"
          >
            {recorder.transcript || recorder.interimTranscript ? (
              <>
                <span>{recorder.transcript} </span>
                <span className="text-muted-foreground">{recorder.interimTranscript}</span>
              </>
            ) : (
              <span className="font-sans text-xs text-muted-foreground">
                Mulai berbicara dalam bahasa Arab — kata-katamu akan muncul di sini. Kamu juga bisa menekan
                &ldquo;Isi contoh demo&rdquo; di atas bila sedang tanpa mikrofon.
              </span>
            )}
          </div>
        )}

        {recorder.error && (
          <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">
            {recorder.error}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleComplete}
            disabled={countdown > 0}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-primary-dark disabled:opacity-50"
          >
            {recorder.transcript.trim() ? <CheckCircle2 size={17} /> : <Square size={15} fill="currentColor" />}
            Selesai &amp; Analisis
          </button>
          <button
            type="button"
            onClick={() => { recorder.stop(); setCountdown(0); setManualMode((v) => !v) }}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-border bg-white px-4 py-3.5 text-xs font-extrabold text-muted-foreground transition hover:text-primary"
          >
            <Mic size={14} /> {manualMode ? 'Live Teks' : 'Edit Manual'}
          </button>
          <button
            type="button"
            onClick={() => {
              recorder.reset()
              onCancel()
            }}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-border bg-white px-4 py-3.5 text-xs font-extrabold text-muted-foreground transition hover:text-red-700"
          >
            <RotateCcw size={14} /> Batal
          </button>
        </div>
      </div>
    </div>
  )
}
