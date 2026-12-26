import LatihanStudio from './LatihanStudio'

export default async function LatihanPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>
}) {
  const { topic } = await searchParams
  return <LatihanStudio key={topic ?? 'all'} initialTopicId={topic} />
}
