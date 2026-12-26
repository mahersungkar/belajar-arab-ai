'use client'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import ExamHub from './_components/ExamHub'
import ExamInterview, { type ExamPartAnswer } from './_components/ExamInterview'
import ExamReport from './_components/ExamReport'
import AnalyzingStage from '../latihan/_components/AnalyzingStage'
import { buildLocalSpeechReport } from '@/lib/arabic/analyzer'
import { recordLocalSession, reportToSavedSession } from '@/lib/arabic/storage'
import type { ExamTrack, SpeakingLevel, SpeechReport } from '@/lib/arabic/types'

export default function UjianStudio({ initialLevel }: { initialLevel?: SpeakingLevel }) {
  const [stage, setStage] = useState<'hub' | 'interview' | 'analyze' | 'report'>('hub')
  const [activeTrack, setActiveTrack] = useState<ExamTrack | null>(null)
  const [parts, setParts] = useState<ExamPartAnswer[]>([])
  const [report, setReport] = useState<SpeechReport | null>(null)
  // Naik setiap kali analisis dimulai atau dibatalkan; hasil lama diabaikan.
  const runRef = useRef(0)
  useEffect(() => () => { runRef.current += 1 }, [])

  async function evaluateExam(track: ExamTrack, collected: ExamPartAnswer[]) {
    const run = ++runRef.current
    setStage('analyze')
    setParts(collected)

    const combinedTranscript = collected.map((p) => p.transcript).join(' ')
    const totalDuration = collected.reduce((sum, p) => sum + p.durationSeconds, 0)
    const totalPauses = collected.reduce((sum, p) => sum + p.pausesCount, 0)
    const delay = new Promise((resolve) => window.setTimeout(resolve, 1400))

    let finalReport: SpeechReport | null = null
    try {
      const response = await fetch('/api/analyze-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: combinedTranscript,
          durationSeconds: totalDuration,
          topicTitle: track.title,
          mode: 'ujian',
          pausesCount: totalPauses,
        }),
      })
      const [data] = await Promise.all([
        response.ok ? (response.json() as Promise<{ report?: SpeechReport }>) : Promise.resolve(null),
        delay,
      ])
      finalReport = data?.report ?? null
    } catch {
      await delay
    }

    if (!finalReport) {
      finalReport = buildLocalSpeechReport({
        transcript: combinedTranscript,
        durationSeconds: totalDuration,
        topicTitle: track.title,
        mode: 'ujian',
        pausesCount: totalPauses,
      })
    }

    if (run !== runRef.current) return

    recordLocalSession(reportToSavedSession(finalReport))
    setReport(finalReport)
    setStage('report')
  }

  return (
    <div className={stage === 'hub' ? '' : 'mx-auto max-w-5xl px-4 pb-10 pt-5'}>
      {stage !== 'hub' && (
        <header className="mb-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              runRef.current += 1
              setStage('hub')
            }}
            aria-label="Kembali ke menu TOAFL"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-muted-foreground transition hover:text-primary"
          >
            <ArrowLeft size={17} />
          </button>
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-primary">
              Simulasi Wawancara &amp; TOAFL
            </p>
            <h1 className="text-lg font-black sm:text-xl">Mock Ujian Lisan</h1>
          </div>
        </header>
      )}

      {stage === 'hub' && (
        <ExamHub
          initialLevel={initialLevel}
          onStart={(track) => {
            setActiveTrack(track)
            setStage('interview')
          }}
          onDemo={(track) => {
            setActiveTrack(track)
            const demoParts: ExamPartAnswer[] = track.questions.map((q) => ({
              part: q.part,
              label: q.label,
              transcript: q.sampleTranscript,
              durationSeconds: Math.round(q.speakSeconds * 0.72),
              pausesCount: 1,
            }))
            void evaluateExam(track, demoParts)
          }}
        />
      )}

      {stage === 'interview' && activeTrack && (
        <ExamInterview
          track={activeTrack}
          onCancel={() => setStage('hub')}
          onComplete={(answers) => void evaluateExam(activeTrack, answers)}
        />
      )}

      {stage === 'analyze' && <AnalyzingStage />}

      {stage === 'report' && activeTrack && report && (
        <ExamReport
          trackTitle={activeTrack.title}
          overallReport={report}
          parts={parts}
          onRestart={() => setStage('hub')}
        />
      )}
    </div>
  )
}
