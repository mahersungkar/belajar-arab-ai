import MasukForm from './_components/MasukForm'

export default async function Masuk({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>
}) {
  const { role } = await searchParams
  const initialTab = role === 'admin' ? 'admin' : 'siswa'
  return <MasukForm initialTab={initialTab} />
}
