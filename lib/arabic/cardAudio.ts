'use client'
import { speakArabic, stopArabicSpeech } from './tts'
import manifest from './voiceCards.json'

let clip: HTMLAudioElement | null = null
export function stopCardAudio() {
  if (clip) {
    clip.onerror = null
    clip.onended = null
    clip.pause()
    clip = null
  }
  stopArabicSpeech()
}
export function playCardAudio(topic: { id: string; arabPrompt: string }) {
  stopCardAudio()
  const entry: string[] | undefined = (manifest as Record<string, string[]>)[topic.id]
  if (!entry || entry[2] !== topic.arabPrompt || typeof Audio === 'undefined')
    return speakArabic(topic.arabPrompt)
  const audio = (clip = new Audio('/kuba-extra/speech/' + entry[0] + '/' + entry[1] + '.mp3'))
  const fallback = () => {
    if (clip === audio) {
      stopCardAudio()
      speakArabic(topic.arabPrompt)
    }
  }
  audio.onended = () => {
    if (clip === audio) stopCardAudio()
  }
  audio.onerror = fallback
  audio.play().catch(fallback)
}
