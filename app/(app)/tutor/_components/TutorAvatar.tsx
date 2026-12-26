'use client'
import type { CSSProperties } from 'react'
import type { TutorGender } from '@/lib/arabic/types'
import { useArabicSpeech } from '@/lib/arabic/useArabicSpeech'

export default function TutorAvatar({
  gender, size = 72, animated = false, speechText, className = '',
}: {
  gender: TutorGender
  size?: number | string
  animated?: boolean
  speechText?: string
  className?: string
}) {
  const speech = useArabicSpeech()
  const speaking = speech.status === 'speaking' && (
    speechText ? speech.text === speechText.trim() : animated && speech.gender === gender
  )
  const tutorName = gender === 'female' ? 'Salma' : 'Rasyid'
  return (
    <span
      role="img"
      aria-label={`Avatar 3D ${tutorName}${speaking ? ' sedang berbicara' : ''}`}
      data-tutor-avatar={gender}
      data-speaking={speaking ? 'true' : 'false'}
      className={`tutor-avatar shrink-0 ${className}`}
      style={{ width: size, height: size, '--avatar-row': gender === 'female' ? '100%' : '0%' } as CSSProperties}
    >
      <span aria-hidden="true" className="tutor-avatar__sprite" style={{ backgroundImage: 'url("/avatars/tutors-3d-sprite.png")' }} />
    </span>
  )
}
