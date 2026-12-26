'use client'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Sparkles, Volume2 } from 'lucide-react'
import VoiceWaveform from '../../_components/VoiceWaveform'
import { useSpeechRecorder } from '../../latihan/_hooks/useSpeechRecorder'
import { speakArabic, stopArabicSpeech } from '@/lib/arabic/tts'
import type { ExamTrack } from '@/lib/arabic/types'
import TutorAvatar from '../../tutor/_components/TutorAvatar'
import { useArabicSpeech } from '@/lib/arabic/useArabicSpeech'

export interface ExamPartAnswer {
  part: 1 | 2 | 3
  label: string
  transcript: string
  durationSeconds: number
  pausesCount: number
}

interface ExamInterviewProps {
  track: ExamTrack
  onComplete: (answers: ExamPartAnswer[]) => void
  onCancel: () => void
}

export default function ExamInterview({ track, onComplete, onCancel }: ExamInterviewProps) {
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<'prep' | 'speak'>('prep')
  const [prepLeft, setPrepLeft] = useState(track.questions[0].prepSeconds)
  const [answers, setAnswers] = useState<ExamPartAnswer[]>([])
  const [answerError, setAnswerError] = useState('')
  const finishingRef = useRef(false)
  const speech = useArabicSpeech()

  const question = track.questions[index]

  const finishPart = () => {
    if (finishingRef.current) return
    const data = recorder.stop()
    if (!data.transcript.trim()) {
      setAnswerError('Jawaban masih kosong. Isi transkrip jawabanmu atau rekam ulang sebelum melanjutkan.')
      return
    }
    finishingRef.current = true
    setAnswerError('')
    const entry: ExamPartAnswer = {
      part: question.part,
      label: question.label,
      transcript: data.transcript.trim(),
      durationSeconds: data.elapsedSeconds,
      pausesCount: data.pausesCount,
    }
    const updated = [...answers, entry]
    if (index + 1 >= track.questions.length) {
      stopArabicSpeech()
      onComplete(updated)
      return
    }
    const nextQuestion = track.questions[index + 1]
    setAnswers(updated)
    setIndex(index + 1)
    setPhase('prep')
    setPrepLeft(nextQuestion.prepSeconds)
    recorder.reset()
  }

  const recorder = useSpeechRecorder(question.speakSeconds, finishPart)

  useEffect(() => {
    finishingRef.current = false
    speakArabic(question.arab)
    return stopArabicSpeech
  }, [question.arab])

  useEffect(() => {
    if (phase !== 'prep') return
    if (speech.status === 'speaking' || speech.status === 'loading') return
    if (prepLeft <= 0) {
      setPhase('speak')
      void recorder.start()
      return
    }
    const id = window.setTimeout(() => setPrepLeft((v) => v - 1), 1000)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, prepLeft, speech.status])

  return (
    <div className="slide-up mx-auto max-w-2xl space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex gap-1.5">
          {track.questions.map((item, i) => (
            <span
              key={item.part}
              className={`h-2 w-12 rounded-full transition ${
                i < index ? 'bg-primary' : i === index ? 'bg-[#e7b848]' : 'bg-border'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            recorder.reset()
            stopArabicSpeech()
            onCancel()
          }}
          className="text-xs font-bold text-muted-foreground hover:text-red-700"
        >
          Batalkan ujian
        </button>
      </div>

      <section className="rounded-[2rem] bg-kuba-gradient p-6 text-white shadow-lg sm:p-8">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[.14em] text-[#f6d476]">
            {question.label}
          </span>
          <button
            type="button"
            disabled={phase === 'speak' && recorder.isRecording}
            onClick={() => speakArabic(question.arab)}
            className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold hover:bg-white/25"
          >
            <Volume2 size={13} /> Ulangi Soal
          </button>
        </div>

        <div className="mt-4 flex justify-center"><TutorAvatar gender="male" size={140} speechText={question.arab} /></div>
        {speech.status === 'error' && <p role="status" className="mt-2 text-xs text-[#e3b86b]">{speech.error}</p>}

        <p dir="rtl" lang="ar" className="mt-5 font-arab text-2xl leading-[1.9] sm:text-3xl">
          {question.arab}
        </p>
        <p className="mt-1 text-xs font-semibold text-[#f6d476]">{question.latin}</p>
        <p className="mt-1 text-xs text-white/80">{question.indonesian}</p>

        <div className="mt-7 flex flex-col items-center rounded-3xl bg-black/20 p-5 text-center">
          <span className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[#f6d476]">
            {phase === 'prep' ? 'Waktu Persiapan' : 'Sedang Merekam Jawaban'}
          </span>
          <span className="mt-1 text-4xl font-black tabular-nums">
            {phase === 'prep' ? `${prepLeft} dtk` : `${recorder.remainingSeconds} dtk`}
          </span>
          <VoiceWaveform
            active={phase === 'speak' && recorder.isRecording}
            levels={phase === 'speak' ? recorder.levels : undefined}
            tone="gold"
            className="mt-3 h-10"
          />
        </div>
      </section>

      <section className="rounded-3xl border border-border bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-extrabold uppercase tracking-[.14em] text-primary">
            Transkrip Jawaban
          </p>
          <button
            type="button"
            onClick={() => recorder.setTranscript(question.sampleTranscript)}
            className="inline-flex items-center gap-1 rounded-full bg-[#fbf8ef] px-2.5 py-1 text-[10px] font-extrabold text-[#8a6a1c]"
          >
            <Sparkles size={11} /> Isi contoh demo
          </button>
        </div>
        <textarea
          aria-label="Transkrip jawaban ujian"
          dir="auto"
          value={recorder.transcript}
          onChange={(event) => recorder.setTranscript(event.target.value)}
          placeholder="Jawab dengan suara atau ketik jawaban Arabmu di sini…"
          className="mt-3 min-h-[100px] w-full rounded-2xl bg-[#f7f8f5] p-3.5 font-arab text-xl leading-[1.9] text-[#193025]"
        />
        {recorder.interimTranscript && <p dir="rtl" className="mt-1 font-arab text-lg text-muted-foreground">{recorder.interimTranscript}</p>}
        {(answerError || recorder.error) && <p role="alert" className="mt-2 text-xs text-[#e3b86b]">{answerError || recorder.error}</p>}
        {phase === 'speak' && !recorder.isRecording && <button type="button" onClick={() => { setAnswerError(''); void recorder.start() }} className="mt-2 rounded-xl border border-white/15 px-3 py-2 text-xs font-bold">Rekam ulang jawaban</button>}

        <button
          type="button"
          onClick={finishPart}
          disabled={phase === 'prep'}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-primary-dark disabled:opacity-50"
        >
          {index + 1 >= track.questions.length ? 'Selesai & Lihat Nilai' : 'Lanjut Bagian Berikutnya'}
          <ArrowRight size={16} />
        </button>
      </section>
    </div>
  )
}
