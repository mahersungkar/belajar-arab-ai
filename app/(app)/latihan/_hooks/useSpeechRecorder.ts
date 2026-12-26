'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { stopArabicSpeech } from '@/lib/arabic/tts'
import {
  getSpeechRecognitionCtor,
  pickAudioMimeType,
  type SpeechRecognitionLike,
} from '@/lib/arabic/speechRecognition'

export interface RecorderOptions {
  onTimeUp?: () => void
  onAudioReady?: (url: string) => void
}

export interface RecorderState {
  isRecording: boolean
  elapsedSeconds: number
  remainingSeconds: number
  transcript: string
  interimTranscript: string
  levels: number[]
  pausesCount: number
  audioUrl: string | null
  error: string
  micSupported: boolean
  start: () => Promise<boolean>
  stop: () => { transcript: string; elapsedSeconds: number; pausesCount: number }
  reset: () => void
  setTranscript: (text: string) => void
}

export function useSpeechRecorder(
  targetSeconds: number,
  optionsOrTimeUp?: RecorderOptions | (() => void)
): RecorderState {
  const options: RecorderOptions =
    typeof optionsOrTimeUp === 'function' ? { onTimeUp: optionsOrTimeUp } : (optionsOrTimeUp ?? {})

  const [isRecording, setIsRecording] = useState(false)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [transcript, setTranscript] = useState('')
  const [interimTranscript, setInterimTranscript] = useState('')
  const [levels, setLevels] = useState<number[]>(() => Array(20).fill(0.2))
  const [pausesCount, setPausesCount] = useState(0)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [micSupported, setMicSupported] = useState(true)

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const timerRef = useRef<number | null>(null)
  const rafRef = useRef<number | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const finalTextRef = useRef('')
  const interimTextRef = useRef('')
  const elapsedRef = useRef(0)
  const pausesRef = useRef(0)
  const lastSpeechAtRef = useRef<number>(Date.now())
  const activeRef = useRef(false)
  const generationRef = useRef(0)
  const captureVersionRef = useRef(0)
  const mountedRef = useRef(true)
  const onTimeUpRef = useRef(options.onTimeUp)
  const onAudioReadyRef = useRef(options.onAudioReady)

  useEffect(() => {
    onTimeUpRef.current = options.onTimeUp
    onAudioReadyRef.current = options.onAudioReady
  }, [options.onAudioReady, options.onTimeUp])

  const cleanupMedia = useCallback(() => {
    generationRef.current += 1
    activeRef.current = false
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    try {
      recognitionRef.current?.stop()
    } catch {
      /* already stopped */
    }
    recognitionRef.current = null
    const recorder = mediaRecorderRef.current
    const stream = streamRef.current
    mediaRecorderRef.current = null
    streamRef.current = null
    if (recorder && recorder.state !== 'inactive') {
      const stopTracks = () => stream?.getTracks().forEach((track) => track.stop())
      const prevOnStop = recorder.onstop
      recorder.onstop = (event) => {
        prevOnStop?.call(recorder, event)
        stopTracks()
      }
      try {
        recorder.stop()
      } catch {
        stopTracks()
      }
    } else {
      stream?.getTracks().forEach((track) => track.stop())
    }
    if (audioCtxRef.current) {
      void audioCtxRef.current.close()
      audioCtxRef.current = null
    }
  }, [])

  useEffect(() => {
    mountedRef.current = true
    setMicSupported(Boolean(getSpeechRecognitionCtor()))
    return () => { mountedRef.current = false; captureVersionRef.current += 1; cleanupMedia() }
  }, [cleanupMedia])

  const stop = useCallback(() => {
    cleanupMedia()
    setIsRecording(false)
    setInterimTranscript('')
    const combined = `${finalTextRef.current} ${interimTextRef.current}`.trim()
    finalTextRef.current = combined
    interimTextRef.current = ''
    setTranscript(combined)
    return {
      transcript: combined,
      elapsedSeconds: Math.max(1, elapsedRef.current),
      pausesCount: pausesRef.current,
    }
  }, [cleanupMedia])

  const reset = useCallback(() => {
    captureVersionRef.current += 1
    cleanupMedia()
    chunksRef.current = []
    setIsRecording(false)
    setElapsedSeconds(0)
    setTranscript('')
    setInterimTranscript('')
    setPausesCount(0)
    setAudioUrl(null)
    setError('')
    setLevels(Array(20).fill(0.2))
    finalTextRef.current = ''
    interimTextRef.current = ''
    elapsedRef.current = 0
    pausesRef.current = 0
  }, [cleanupMedia])

  const start = useCallback(async () => {
    reset()
    stopArabicSpeech()
    const generation = generationRef.current
    const captureVersion = captureVersionRef.current
    setError('')
    activeRef.current = true
    lastSpeechAtRef.current = Date.now()

    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
        if (!activeRef.current || generation !== generationRef.current || !mountedRef.current) {
          stream.getTracks().forEach((track) => track.stop())
          return false
        }
        streamRef.current = stream
        const ctx = new AudioContext()
        audioCtxRef.current = ctx
        const source = ctx.createMediaStreamSource(stream)
        const analyser = ctx.createAnalyser()
        analyser.fftSize = 64
        source.connect(analyser)
        const dataArray = new Uint8Array(analyser.frequencyBinCount)

        const tick = () => {
          if (!activeRef.current) return
          analyser.getByteFrequencyData(dataArray)
          const bars = Array.from({ length: 20 }, (_, i) => {
            const value = dataArray[i % dataArray.length] ?? 0
            return Math.max(0.18, Math.min(1, value / 185))
          })
          setLevels(bars)
          rafRef.current = window.requestAnimationFrame(tick)
        }
        tick()

        if (typeof MediaRecorder !== 'undefined') {
          try {
            const mimeType = pickAudioMimeType()
            const recorder = mimeType
              ? new MediaRecorder(stream, { mimeType })
              : new MediaRecorder(stream)
            const chunks: Blob[] = []
            chunksRef.current = chunks
            recorder.ondataavailable = (event) => {
              if (event.data.size > 0) chunks.push(event.data)
            }
            recorder.onstop = () => {
              if (!mountedRef.current || captureVersion !== captureVersionRef.current || chunks.length === 0) return
              const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' })
              const url = URL.createObjectURL(blob)
              setAudioUrl(url)
              onAudioReadyRef.current?.(url)
            }
            mediaRecorderRef.current = recorder
            recorder.start(250)
          } catch {
            /* playback optional if MediaRecorder unavailable */
          }
        }
      } catch {
        if (generation !== generationRef.current || !mountedRef.current) return false
        cleanupMedia()
        setIsRecording(false)
        setError('Akses mikrofon belum diizinkan. Kamu bisa mengetik transkrip atau mencoba Mode Demo.')
        return false
      }
    }

    const Recognition = getSpeechRecognitionCtor()
    if (Recognition) {
      try {
        const recognition = new Recognition()
        recognition.lang = 'ar-SA'
        recognition.continuous = true
        recognition.interimResults = true
        recognition.maxAlternatives = 1

        recognition.onresult = (event) => {
          if (!activeRef.current || generation !== generationRef.current) return
          let addedFinal = ''
          let currentInterim = ''
          for (let i = event.resultIndex; i < event.results.length; i += 1) {
            const item = event.results[i]
            const chunk = item[0]?.transcript ?? ''
            if (item.isFinal) addedFinal += `${chunk} `
            else currentInterim += chunk
          }
          const now = Date.now()
          if (now - lastSpeechAtRef.current > 2800 && (addedFinal || currentInterim)) {
            pausesRef.current += 1
            setPausesCount(pausesRef.current)
          }
          lastSpeechAtRef.current = now
          if (addedFinal) {
            finalTextRef.current = `${finalTextRef.current} ${addedFinal}`.trim()
            setTranscript(finalTextRef.current)
          }
          interimTextRef.current = currentInterim.trim()
          setInterimTranscript(interimTextRef.current)
        }

        recognition.onerror = (event) => {
          if (!activeRef.current || generation !== generationRef.current) return
          if (event.error === 'not-allowed') {
            cleanupMedia()
            setIsRecording(false)
            setError('Izinkan mikrofon di browser untuk menangkap suara otomatis.')
          }
        }

        recognition.onend = () => {
          if (activeRef.current && generation === generationRef.current) {
            try {
              recognition.start()
            } catch {
              /* ignore restart race */
            }
          }
        }

        recognitionRef.current = recognition
        recognition.start()
      } catch {
        setError('Transkripsi otomatis tidak tersedia di browser ini. Coba Mode Demo atau ketik manual.')
      }
    } else {
      setMicSupported(false)
      if (!streamRef.current) {
        cleanupMedia()
        setError('Mikrofon tidak tersedia. Ketik jawabanmu untuk melanjutkan latihan.')
        return false
      }
    }

    setIsRecording(true)
    timerRef.current = window.setInterval(() => {
      elapsedRef.current += 1
      setElapsedSeconds(elapsedRef.current)
      if (elapsedRef.current >= targetSeconds) onTimeUpRef.current?.()
    }, 1000)

    return true
  }, [reset, targetSeconds, cleanupMedia])

  return {
    isRecording,
    elapsedSeconds,
    remainingSeconds: Math.max(0, targetSeconds - elapsedSeconds),
    transcript,
    interimTranscript,
    levels,
    pausesCount,
    audioUrl,
    error,
    micSupported,
    start,
    stop,
    reset,
    setTranscript: (text: string) => {
      finalTextRef.current = text
      setTranscript(text)
    },
  }
}
