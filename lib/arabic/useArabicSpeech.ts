'use client'
import { useSyncExternalStore } from 'react'
import { getArabicSpeechSnapshot, getServerSpeechSnapshot, subscribeArabicSpeech } from './tts'

export function useArabicSpeech() {
  return useSyncExternalStore(subscribeArabicSpeech, getArabicSpeechSnapshot, getServerSpeechSnapshot)
}
