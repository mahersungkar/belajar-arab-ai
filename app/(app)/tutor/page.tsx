import TutorChat from './TutorChat'
import { getUser } from '@/lib/session'
import { CALL_SCENARIOS } from '@/lib/arabic/data'

const FOCUS_TO_SCENARIO: Record<string, string> = {
  speaking: 'taaruf',
  taaruf: 'taaruf',
  kafe: 'kafe',
  umrah: 'umrah',
  wawancara: 'wawancara',
  nahwu: 'nahwu',
  sharaf: 'sharaf',
  quran: 'quran',
}

export default async function TutorPage({
  searchParams,
}: {
  searchParams: Promise<{ focus?: string; scenario?: string; mode?: string }>
}) {
  const { focus, scenario, mode } = await searchParams
  const key = scenario ?? focus ?? 'taaruf'
  const initialScenarioId = CALL_SCENARIOS.find((item) => item.id === key)?.id ?? FOCUS_TO_SCENARIO[key] ?? 'taaruf'
  const user = await getUser()

  return (
    <TutorChat
      key={`${initialScenarioId}-${mode ?? 'call'}`}
      initialScenarioId={initialScenarioId}
      initialMode={mode === 'chat' ? 'chat' : 'call'}
      aiConfigured={Boolean(process.env.OPENAI_API_KEY)}
      signedIn={Boolean(user)}
    />
  )
}
