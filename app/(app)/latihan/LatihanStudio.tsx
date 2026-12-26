'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, Flame } from 'lucide-react'
import TopicPicker from './_components/TopicPicker'
import RecorderStage from './_components/RecorderStage'
import AnalyzingStage from './_components/AnalyzingStage'
import SpeechReportView from './_components/SpeechReport'
import { SPEAKING_TOPICS } from '@/lib/arabic/data'
import { lessonHref } from '@/lib/arabic/lessonScenarios'
import { buildLocalSpeechReport } from '@/lib/arabic/analyzer'
import { recordLocalSession, reportToSavedSession } from '@/lib/arabic/storage'
import type { SpeechReport, SpeakingTopic } from '@/lib/arabic/types'

type Stage = 'pick' | 'record' | 'analyze' | 'report'

export default function LatihanStudio({ initialTopicId }: { initialTopicId?: string }) {
  const matched = SPEAKING_TOPICS.find((item) => item.id === initialTopicId)
  const [stage, setStage] = useState<Stage>(matched ? 'record' : 'pick')
  const [activeTopic, setActiveTopic] = useState<SpeakingTopic>(matched ?? SPEAKING_TOPICS[0])
  const [report, setReport] = useState<SpeechReport | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [error, setError] = useState('')
  // Naik setiap kali analisis dimulai atau dibatalkan; hasil lama diabaikan.
  const runRef = useRef(0)
  useEffect(() => () => { runRef.current += 1 }, [])

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl)
    }
  }, [audioUrl])

  const clearAudio = useCallback(() => {
    setAudioUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return null
    })
  }, [])

  const handleAudioReady = useCallback((url: string) => {
    setAudioUrl((prev) => {
      if (prev && prev !== url) URL.revokeObjectURL(prev)
      return url
    })
  }, [])

  async function runAnalysis(params: {
    topic: SpeakingTopic
    transcript: string
    durationSeconds: number
    pausesCount: number
  }) {
    const run = ++runRef.current
    setStage('analyze')
    setError('')
    const minDelay = new Promise((resolve) => window.setTimeout(resolve, 1600))

    try {
      const response = await fetch('/api/analyze-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: params.transcript,
          durationSeconds: params.durationSeconds,
          topicTitle: params.topic.title,
          mode: '60detik',
          pausesCount: params.pausesCount,
        }),
      })
      const [data] = await Promise.all([
        response.ok ? (response.json() as Promise<{ report?: SpeechReport }>) : Promise.resolve(null),
        minDelay,
      ])

      const finalReport =
        data?.report ??
        buildLocalSpeechReport({
          transcript: params.transcript,
          durationSeconds: params.durationSeconds,
          topicTitle: params.topic.title,
          mode: '60detik',
          pausesCount: params.pausesCount,
        })

      if (run !== runRef.current) return
      recordLocalSession(reportToSavedSession(finalReport))
      setReport(finalReport)
      setStage('report')
    } catch {
      await minDelay
      if (run !== runRef.current) return
      const fallback = buildLocalSpeechReport({
        transcript: params.transcript,
        durationSeconds: params.durationSeconds,
        topicTitle: params.topic.title,
        mode: '60detik',
        pausesCount: params.pausesCount,
      })
      recordLocalSession(reportToSavedSession(fallback))
      setReport(fallback)
      setError('Analisis dijalankan dalam mode lokal cepat.')
      setStage('report')
    }
  }

  return (
    <div className={stage === 'pick' ? '' : 'mx-auto max-w-5xl px-4 pb-10 pt-5'}>
      {stage !== 'pick' && (
        <header className="mb-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                runRef.current += 1
                clearAudio()
                setStage('pick')
              }}
              aria-label="Kembali ke daftar topik"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-muted-foreground transition hover:text-primary"
            >
              <ArrowLeft size={17} />
            </button>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-primary">
                Mode Bicara · Bahasa Arab
              </p>
              <h1 className="text-lg font-black sm:text-xl">Keajaiban 60 Detik</h1>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fbf5e1] px-3 py-1.5 text-[11px] font-extrabold text-[#8a6a1c]">
            <Flame size={14} /> +XP Otomatis
          </span>
        </header>
      )}

      {error && (
        <p className="mx-4 mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800">
          {error}
        </p>
      )}

      {stage === 'pick' && (
        <TopicPicker
          onSelect={(topic) => {
            setActiveTopic(topic)
            setStage('record')
          }}
          onQuickDemo={(topic) => {
            clearAudio()
            setActiveTopic(topic)
            void runAnalysis({
              topic,
              transcript: topic.sampleTranscript,
              durationSeconds: 42,
              pausesCount: 1,
            })
          }}
        />
      )}

      {stage === 'record' && (
        <RecorderStage
          topic={activeTopic}
          onCancel={() => {
            clearAudio()
            setStage('pick')
          }}
          onAudioReady={handleAudioReady}
          onFinish={(result) =>
            void runAnalysis({
              topic: activeTopic,
              transcript: result.transcript,
              durationSeconds: result.durationSeconds,
              pausesCount: result.pausesCount,
            })
          }
        />
      )}

      {stage === 'analyze' && <AnalyzingStage />}

      {stage === 'report' && report && (
        <SpeechReportView
          report={report}
          callHref={lessonHref(activeTopic.id)}
          audioUrl={audioUrl}
          onRetry={() => {
            clearAudio()
            setStage('record')
          }}
          onChooseTopic={() => {
            clearAudio()
            setStage('pick')
          }}
        />
      )}
    </div>
  )
}
