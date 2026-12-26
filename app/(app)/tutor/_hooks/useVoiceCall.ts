'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { buildLocalTutorReply } from '@/lib/arabic/localTutor'
import { buildLocalSpeechReport } from '@/lib/arabic/analyzer'
import { recordLocalSession, reportToSavedSession } from '@/lib/arabic/storage'
import { speakArabic, stopArabicSpeech } from '@/lib/arabic/tts'
import { useArabicSpeech } from '@/lib/arabic/useArabicSpeech'
import type { CallMessage, CallScenario, SavedSession, ScenarioId, TutorGender } from '@/lib/arabic/types'
import type { CallVisualState } from '../_components/CallStage'

interface SpeechResultEvent extends Event {
  results: ArrayLike<{ 0: { transcript: string } }>
}

interface SpeechRecognitionLike {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: ((event: SpeechResultEvent) => void) | null
  onerror: ((event: Event & { error?: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

type BrowserWithSpeech = Window & {
  SpeechRecognition?: new () => SpeechRecognitionLike
  webkitSpeechRecognition?: new () => SpeechRecognitionLike
}

export function makeStarterMessage(scenario: CallScenario, gender: TutorGender): CallMessage {
  const isFemale = gender === 'female' && scenario.id === 'taaruf'
  const arabic = isFemale ? 'أَهْلًا وَسَهْلًا! اِسْمِي سَلْمَى. مَا اسْمُكَ؟' : scenario.starterArabic
  const indonesian = isFemale ? 'Selamat datang! Namaku Salma. Siapa namamu?' : scenario.starterIndonesian
  return {
    id: `m_start_${scenario.id}_${gender}`,
    role: 'assistant',
    content: `${arabic}\n${indonesian}`,
    arabic,
    latin: isFemale ? 'Ahlan wa sahlan! Ismii Salmaa. Masmuka?' : scenario.starterLatin,
    indonesian,
    tip: scenario.conversation?.[0]?.tip ?? 'Tulis jawabanmu atau gunakan mikrofon dalam mode suara.',
    timestamp: new Date().toISOString(),
  }
}

export function useVoiceCall(params: {
  initialScenario: CallScenario
  aiLive: boolean
  signedIn: boolean
  mode: 'call' | 'chat'
  active: boolean
}) {
  const [scenario, setScenario] = useState<CallScenario>(params.initialScenario)
  const [gender, setGender] = useState<TutorGender>('male')
  const [messages, setMessages] = useState<CallMessage[]>(() => [
    makeStarterMessage(params.initialScenario, 'male'),
  ])
  const [callState, setCallState] = useState<CallVisualState>('idle')
  const [callSeconds, setCallSeconds] = useState(0)
  const [autoSpeak, setAutoSpeak] = useState(true)
  const [speechRate, setSpeechRate] = useState(0.85)
  const speech = useArabicSpeech()
  const [error, setError] = useState('')
  const [endedSession, setEndedSession] = useState<{
    session: SavedSession
    turns: number
    words: number
  } | null>(null)

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)
  const generationRef = useRef(0)
  const busyRef = useRef(false)
  const endedRef = useRef(false)
  const requestRef = useRef<AbortController | null>(null)
  const openingReadRef = useRef('')
  const [settingsReady, setSettingsReady] = useState(false)
  const playbackRef = useRef({ mode: params.mode, active: params.active, autoSpeak })
  playbackRef.current = { mode: params.mode, active: params.active, autoSpeak }

  useEffect(() => {
    if (!params.active || endedSession) return
    const timer = window.setInterval(() => setCallSeconds((value) => value + 1), 1000)
    return () => window.clearInterval(timer)
  }, [params.active, endedSession])

  const pauseAudio = useCallback(() => {
    stopArabicSpeech()
    if (recognitionRef.current) {
      recognitionRef.current.onresult = null
      recognitionRef.current.onend = null
      recognitionRef.current.onerror = null
      recognitionRef.current.stop()
      recognitionRef.current = null
    }
    setCallState((current) => current === 'thinking' ? current : 'idle')
  }, [])

  useEffect(() => {
    if (!params.active || !autoSpeak) pauseAudio()
  }, [params.active, autoSpeak, pauseAudio])

  useEffect(() => {
    try {
      const settings = JSON.parse(localStorage.getItem('kuba_tutor_preferences') ?? '{}')
      if (typeof settings.autoSpeak === 'boolean') setAutoSpeak(settings.autoSpeak)
      if ([0.65, 0.85, 1].includes(settings.rate)) setSpeechRate(settings.rate)
      if (settings.gender === 'male' || settings.gender === 'female') {
        setGender(settings.gender)
        setMessages([makeStarterMessage(params.initialScenario, settings.gender)])
      }
    } catch { /* defaults also work with unavailable storage */ }
    setSettingsReady(true)
  }, [])

  useEffect(() => {
    if (!settingsReady) return
    try { localStorage.setItem('kuba_tutor_preferences', JSON.stringify({ gender, rate: speechRate, autoSpeak })) }
    catch { /* preferences are optional */ }
  }, [gender, speechRate, autoSpeak, settingsReady])

  const readAloud = useCallback((text: string) => {
    pauseAudio()
    openingReadRef.current = `${scenario.id}:${gender}`
    speakArabic(text, { gender, rate: speechRate })
  }, [gender, pauseAudio, scenario.id, speechRate])

  useEffect(() => {
    if (!settingsReady || !params.active || !autoSpeak || endedSession || messages.length !== 1) return
    const key = `${scenario.id}:${gender}`
    if (openingReadRef.current === key) return
    const timer = window.setTimeout(() => readAloud(messages[0].arabic ?? scenario.starterArabic), 180)
    return () => window.clearTimeout(timer)
  }, [autoSpeak, endedSession, gender, messages, params.active, readAloud, scenario.id, scenario.starterArabic, settingsReady])

  useEffect(() => {
    const onVisibility = () => { if (document.hidden) pauseAudio() }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [pauseAudio])

  useEffect(() => {
    return () => {
      stopArabicSpeech()
      generationRef.current += 1
      requestRef.current?.abort()
      if (recognitionRef.current) {
        recognitionRef.current.onresult = null
        recognitionRef.current.onend = null
        recognitionRef.current.onerror = null
        recognitionRef.current.stop()
      }
    }
  }, [])

  const resetWithScenario = useCallback(
    (nextScenario: CallScenario, nextGender: TutorGender = gender) => {
      pauseAudio()
      generationRef.current += 1
      requestRef.current?.abort()
      busyRef.current = false
      endedRef.current = false
      openingReadRef.current = ''
      setScenario(nextScenario)
      setGender(nextGender)
      setMessages([makeStarterMessage(nextScenario, nextGender)])
      setCallState('idle')
      setCallSeconds(0)
      setError('')
      setEndedSession(null)
    },
    [gender, pauseAudio]
  )

  const sendUserTurn = useCallback(
    async (rawText: string) => {
      const text = rawText.trim()
      if (!text || busyRef.current || endedRef.current) return
      if (text.length > 1200) { setError('Batasi jawaban hingga 1.200 karakter per giliran.'); return }
      busyRef.current = true
      const generation = ++generationRef.current
      pauseAudio()
      setError('')

      const userMessage: CallMessage = {
        id: `u_${Date.now()}`,
        role: 'user',
        content: text,
        timestamp: new Date().toISOString(),
      }
      const nextHistory = [...messages, userMessage]
      setMessages(nextHistory)
      setCallState('thinking')

      const userTurnCount = nextHistory.filter((item) => item.role === 'user').length
      let replyMessage: CallMessage | null = null

      if (params.aiLive) {
        try {
          const controller = new AbortController()
          requestRef.current = controller
          const response = await fetch('/api/tutor', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({
              focus: scenario.id,
              gender,
              structured: true,
              messages: nextHistory.slice(-12).map((item) => ({
                role: item.role,
                content: item.content,
              })),
            }),
          })
          if (generation !== generationRef.current) return
          if (response.ok) {
            const data = (await response.json()) as {
              arabic?: string
              latin?: string
              indonesian?: string
              tip?: string
              message?: string
            }
            replyMessage = {
              id: `a_${Date.now()}`,
              role: 'assistant',
              content: data.message ?? data.arabic ?? '',
              arabic: data.arabic,
              latin: data.latin,
              indonesian: data.indonesian,
              tip: data.tip,
              timestamp: new Date().toISOString(),
            }
          } else {
            setError('AI live sedang tidak tersedia. Giliran ini memakai pertanyaan latihan terpandu.')
          }
        } catch {
          if (generation !== generationRef.current) return
          setError('Koneksi AI sibuk — dialihkan sementara ke mode simulasi cepat.')
        }
      }

      if (!replyMessage) {
        await new Promise((resolve) => window.setTimeout(resolve, 650))
        if (generation !== generationRef.current) return
        const simulated = buildLocalTutorReply(scenario.id as ScenarioId, userTurnCount - 1, gender)
        replyMessage = {
          id: `a_${Date.now()}`,
          role: 'assistant',
          content: simulated.fullText,
          arabic: simulated.arabic,
          latin: simulated.latin,
          indonesian: simulated.indonesian,
          tip: simulated.tip,
          timestamp: new Date().toISOString(),
        }
      }

      if (generation !== generationRef.current) return
      setMessages((current) => [...current, replyMessage])
      busyRef.current = false
      setCallState('idle')
      if (playbackRef.current.autoSpeak && playbackRef.current.active && replyMessage.arabic) {
        speakArabic(replyMessage.arabic, { gender, rate: speechRate })
      }
    },
    [gender, messages, params.aiLive, scenario.id, pauseAudio, speechRate]
  )

  const toggleMic = useCallback(() => {
    if (busyRef.current || endedRef.current) return
    if (callState === 'listening') {
      recognitionRef.current?.stop()
      setCallState('idle')
      return
    }
    const win = window as BrowserWithSpeech
    const Recognition = win.SpeechRecognition ?? win.webkitSpeechRecognition
    if (!Recognition) {
      setError('Input suara belum didukung browser ini. Gunakan balasan cepat atau tombol keyboard.')
      return
    }

    pauseAudio()
    setError('')
    const recognition = new Recognition()
    recognition.lang = 'ar-SA'
    recognition.interimResults = false
    recognition.maxAlternatives = 1
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript?.trim()
      if (transcript) void sendUserTurn(transcript)
    }
    recognition.onerror = (event) => {
      setError(
        event.error === 'not-allowed'
          ? 'Izinkan mikrofon di browser untuk bicara langsung.'
          : 'Suara belum tertangkap jelas. Coba lagi atau pakai tombol keyboard.'
      )
      setCallState('idle')
    }
    recognition.onend = () => {
      setCallState((current) => (current === 'listening' ? 'idle' : current))
    }

    recognitionRef.current = recognition
    try {
      recognition.start()
      setCallState('listening')
    } catch {
      setError('Mikrofon tidak dapat dimulai saat ini.')
      setCallState('idle')
    }
  }, [callState, sendUserTurn, pauseAudio])

  const endCall = useCallback(async () => {
    if (endedRef.current || busyRef.current) return
    pauseAudio()
    const userMessages = messages.filter((m) => m.role === 'user')
    if (userMessages.length === 0) return
    endedRef.current = true
    generationRef.current += 1
    requestRef.current?.abort()
    const combinedTranscript = userMessages.map((m) => m.content).join(' ').trim()
    const report = buildLocalSpeechReport({
      transcript: combinedTranscript,
      durationSeconds: Math.max(1, callSeconds),
      topicTitle: `Percakapan · ${scenario.title}`,
      mode: 'panggilan',
    })
    const saved = reportToSavedSession(report)
    recordLocalSession(saved)
    setEndedSession({ session: saved, turns: userMessages.length, words: report.wordsCount })

    if (params.signedIn) {
      try {
        await fetch('/api/sessions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(saved),
        })
      } catch {
        /* local progress already saved */
      }
    }

  }, [callSeconds, messages, params.signedIn, scenario.title, pauseAudio])

  return {
    scenario,
    gender,
    messages,
    callState: callState === 'idle' && speech.status === 'speaking' ? 'speaking' as const : callState,
    callSeconds,
    autoSpeak,
    error,
    endedSession,
    setAutoSpeak,
    resetWithScenario,
    sendUserTurn,
    toggleMic,
    endCall,
    pauseAudio,
    readAloud,
    speechRate,
    setSpeechRate,
    speech,
  }
}
