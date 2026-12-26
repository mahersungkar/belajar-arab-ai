import { getUser } from '@/lib/session'
import HomeDashboard from './HomeDashboard'

export default async function Home() {
  const user = await getUser()
  const firstName = user?.name.split(' ')[0] ?? 'Penuntut ilmu'
  const serverStats = user
    ? {
        xp: user.xp ?? 0,
        streak: user.streak ?? 0,
        totalSpeakingSeconds: user.totalSpeakingSeconds ?? 0,
        lastPracticeDate: user.lastPracticeDate ?? null,
        recentSessions: user.sessions ?? [],
      }
    : null

  return <HomeDashboard firstName={firstName} serverStats={serverStats} />
}
