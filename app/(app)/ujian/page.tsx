import UjianStudio from './UjianStudio'
import { SPEAKING_LEVELS } from '@/lib/arabic/types'

export default async function UjianPage({
  searchParams,
}: {
  searchParams: Promise<{ level?: string }>
}) {
  const { level } = await searchParams
  const initialLevel = SPEAKING_LEVELS.find((item) => item === level)
  return <UjianStudio key={initialLevel ?? 'semua'} initialLevel={initialLevel} />
}
