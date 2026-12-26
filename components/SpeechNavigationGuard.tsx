'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { stopArabicSpeech } from '@/lib/arabic/tts'

export default function SpeechNavigationGuard() {
  const pathname = usePathname()
  useEffect(() => {
    const onVisibility = () => { if (document.hidden) stopArabicSpeech() }
    document.addEventListener('visibilitychange', onVisibility)
    return () => { document.removeEventListener('visibilitychange', onVisibility); stopArabicSpeech() }
  }, [pathname])
  return null
}
