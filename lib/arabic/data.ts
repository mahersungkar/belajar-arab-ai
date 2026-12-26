import { BEGINNER_TOPICS } from './topicsBeginner'
import { ADVANCED_TOPICS } from './topicsAdvanced'
import { PRACTICE_TOPICS } from './practiceCourses'
import { SPEAKING_LEVELS } from './types'
import { CURRICULUM_SESSIONS_PER_TOPIC } from './curriculum'
import type { PracticeCategory, SpeakingTopic } from './types'

export const CATEGORY_LABELS: Record<PracticeCategory, string> = {
  semua: 'Semua',
  taaruf: 'Ta’aruf',
  'sehari-hari': 'Sehari-hari',
  umrah: 'Umrah & Travel',
  akademik: 'Akademik',
  bisnis: 'Wawancara',
}

export const SPEAKING_TOPICS: SpeakingTopic[] = [...BEGINNER_TOPICS, ...ADVANCED_TOPICS, ...PRACTICE_TOPICS]
  .sort((a, b) => SPEAKING_LEVELS.indexOf(a.level) - SPEAKING_LEVELS.indexOf(b.level))
export const CURRICULUM_SESSION_COUNT = SPEAKING_TOPICS.length * CURRICULUM_SESSIONS_PER_TOPIC

export { CALL_SCENARIOS } from './scenarios'
export { EXAM_TRACKS, DAILY_TIPS } from './examData'
