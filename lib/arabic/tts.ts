'use client'
import type { TutorGender } from './types'

export interface SpeakOptions {
  rate?: number
  pitch?: number
  gender?: TutorGender
  onStart?: () => void
  onEnd?: () => void
  onError?: () => void
  onCancel?: () => void
}

export interface ArabicSpeechSnapshot {
  status: 'idle' | 'loading' | 'speaking' | 'paused' | 'error'
  text: string
  gender: TutorGender
  charIndex: number
  error: string
}

const INITIAL: ArabicSpeechSnapshot = { status: 'idle', text: '', gender: 'male', charIndex: 0, error: '' }
let snapshot = INITIAL
const listeners = new Set<() => void>()
let generation = 0
// Keep a strong reference until completion; some engines otherwise drop callbacks.
let active: { utterance: SpeechSynthesisUtterance; options: SpeakOptions; cleanup: () => void } | null = null

function publish(next: ArabicSpeechSnapshot) {
  snapshot = next
  listeners.forEach((listener) => listener())
}

export function subscribeArabicSpeech(listener: () => void): () => void {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function getArabicSpeechSnapshot(): ArabicSpeechSnapshot { return snapshot }
export function getServerSpeechSnapshot(): ArabicSpeechSnapshot { return INITIAL }

export function stopArabicSpeech(): void {
  generation += 1
  const previous = active
  active = null
  previous?.cleanup()
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel()
  if (snapshot !== INITIAL) publish(INITIAL)
  previous?.options.onCancel?.()
}

export function extractArabicLine(text: string): string {
  const lines = text.split('\n').map((line) => line.trim()).filter(Boolean)
  const arabicLine = lines.find((line) => /[\u0600-\u06FF]/.test(line))
  return arabicLine ?? ''
}

export function speakArabic(text: string, options: SpeakOptions = {}): boolean {
  stopArabicSpeech()
  const clean = text.trim()
  if (!clean) { options.onEnd?.(); return false }
  const base: ArabicSpeechSnapshot = { ...INITIAL, text: clean, gender: options.gender ?? 'male' }
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    publish({ ...base, status: 'error', error: 'Browser ini belum mendukung pembacaan suara. Teks Arab dan transliterasi tetap bisa digunakan.' })
    options.onError?.()
    return false
  }

  const token = generation
  const synth = window.speechSynthesis
  const utterance = new SpeechSynthesisUtterance(clean)
  utterance.lang = 'ar-SA'
  utterance.rate = Math.max(0.5, Math.min(1.3, options.rate ?? 0.95))
  utterance.pitch = options.pitch ?? 1
  let voiceTimer: ReturnType<typeof setTimeout> | undefined
  let startTimer: ReturnType<typeof setTimeout> | undefined
  let submitted = false
  let settled = false
  const cleanup = () => {
    clearTimeout(voiceTimer)
    clearTimeout(startTimer)
    synth.removeEventListener?.('voiceschanged', submit)
  }
  const finish = (error?: string) => {
    if (token !== generation || settled) return
    settled = true
    cleanup()
    active = null
    publish(error ? { ...base, status: 'error', error } : INITIAL)
    if (error) options.onError?.()
    else options.onEnd?.()
  }

  function submit() {
    if (token !== generation || submitted || settled) return
    submitted = true
    clearTimeout(voiceTimer)
    synth.removeEventListener?.('voiceschanged', submit)
    const voices = synth.getVoices()
    const arabicVoices = voices.filter((voice) => /^ar([-_]|$)/i.test(voice.lang) && !/espeak|mbrola|festival/i.test(voice.name))
    const voiceNames = options.gender === 'female' ? /zariyah|salma|hoda|laila|zeina|fatima|mariam/i : /hamed|fahed|maged|tarik|naayf|majed/i
    const score = (v: SpeechSynthesisVoice) => (voiceNames.test(v.name) ? 50 : 0) +
      (/natural|neural|premium|enhanced|google/i.test(v.name) ? 40 : 0) +
      (/^ar[-_]sa/i.test(v.lang) ? 20 : 0)
    const voice = arabicVoices.sort((a, b) => score(b) - score(a))[0]
    if (voice) {
      utterance.voice = voice
      utterance.lang = voice.lang
    }
    // An empty list can still support lang-based synthesis; never force an English voice.
    if (voices.length && !voice) {
      finish('Suara bahasa Arab belum tersedia di perangkat ini. Tambahkan suara Arab di pengaturan perangkat atau gunakan browser dengan suara Arab.')
      return
    }
    startTimer = setTimeout(() => {
      if (token !== generation || settled) return
      finish('Suara belum dapat dimulai. Ketuk “Bacakan pertanyaan” untuk mencoba lagi.')
      synth.cancel()
    }, 12_000)
    try { synth.speak(utterance) }
    catch { finish('Suara tidak dapat diputar. Ketuk “Bacakan pertanyaan” untuk mencoba lagi.') }
  }

  utterance.onstart = () => {
    if (token !== generation || settled) return
    clearTimeout(startTimer)
    publish({ ...base, status: 'speaking' })
    options.onStart?.()
  }
  utterance.onboundary = (event) => {
    if (token === generation && !settled) publish({ ...snapshot, charIndex: event.charIndex })
  }
  utterance.onpause = () => {
    if (token === generation && !settled) publish({ ...snapshot, status: 'paused' })
  }
  utterance.onresume = () => {
    if (token === generation && !settled) publish({ ...snapshot, status: 'speaking' })
  }
  utterance.onend = () => finish()
  utterance.onerror = (event) => finish(
    event.error === 'not-allowed'
      ? 'Ketuk “Bacakan pertanyaan” untuk mengizinkan suara di browser ini.'
      : 'Suara terhenti atau tidak tersedia. Coba putar ulang pertanyaan.'
  )
  active = { utterance, options, cleanup }
  publish({ ...base, status: 'loading' })
  if (synth.getVoices().length) submit()
  else {
    synth.addEventListener?.('voiceschanged', submit)
    voiceTimer = setTimeout(submit, 500)
  }
  return true
}
