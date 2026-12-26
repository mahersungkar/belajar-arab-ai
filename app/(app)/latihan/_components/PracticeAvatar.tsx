'use client'
import TutorAvatar from '../../tutor/_components/TutorAvatar'
import { SPEAKING_TOPICS } from '@/lib/arabic/data'

export default function PracticeAvatar({ topicId, size = 76 }: { topicId: string; size?: number }) {
  const topic = SPEAKING_TOPICS.find((item) => item.id === topicId)
  return <TutorAvatar gender="male" size={size} speechText={topic?.arabPrompt} className="rounded-full bg-[#1b2835]" />
}
