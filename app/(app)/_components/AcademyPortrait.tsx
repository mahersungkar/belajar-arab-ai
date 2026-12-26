'use client'
import type { TutorGender } from '@/lib/arabic/types'
import TutorAvatar from '../tutor/_components/TutorAvatar'

interface AcademyPortraitProps {
  variant: 'instructor' | 'reading' | 'tongue' | 'examiner-speak' | 'examiner-write' | 'examiner-read'
  gender?: TutorGender
  className?: string
  speechText?: string
}
export default function AcademyPortrait({ gender = 'male', className = '', speechText }: AcademyPortraitProps) {
  return (
    <span className={`relative inline-flex items-end justify-center overflow-hidden ${className}`}>
      <span className="relative block aspect-square h-full max-w-full">
        <TutorAvatar gender={gender} size="100%" speechText={speechText} />
      </span>
    </span>
  )
}
