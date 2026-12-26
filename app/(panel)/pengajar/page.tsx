import Link from 'next/link'
import { lessonHref } from '@/lib/arabic/lessonScenarios'
import { requireRole } from '@/lib/session'
import { readUsers } from '@/lib/store'
import { SPEAKING_TOPICS } from '@/lib/arabic/data'

export default async function Pengajar() {
  const me = await requireRole('pengajar', 'admin')
  const users = await readUsers()
  const siswa = users.filter((u) => u.role === 'siswa')
  const stats = [
    { label: 'Total siswa', value: siswa.length },
    { label: 'Total XP siswa', value: siswa.reduce((s, u) => s + u.xp, 0) },
    { label: 'Topik A1–C1 aktif', value: SPEAKING_TOPICS.length },
  ]

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#34d399]">
          Ruang Pengajar
        </p>
        <h1 className="mt-1 text-2xl font-bold text-white">Dashboard Pengajar</h1>
        <p className="mt-1 text-sm text-[#8d95a5]">Ahlan wa sahlan, {me.name}.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-white/10 bg-[#151822] p-4">
            <p className="text-2xl font-bold text-[#e2b46a] tabular-nums">{s.value}</p>
            <p className="mt-1 text-xs text-[#8d95a5]">{s.label}</p>
          </div>
        ))}
      </div>

      <section>
        <h2 className="mb-3 text-base font-bold text-white">Daftar Siswa</h2>
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#151822]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 text-xs uppercase text-[#8d95a5]">
              <tr>
                <th className="p-4">Nama</th>
                <th className="p-4">Email</th>
                <th className="p-4">XP</th>
                <th className="p-4">Bergabung</th>
              </tr>
            </thead>
            <tbody>
              {siswa.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-6 text-center text-[#8d95a5]">
                    Belum ada siswa terdaftar.
                  </td>
                </tr>
              )}
              {siswa.map((u) => (
                <tr key={u.id} className="border-b border-white/[0.06] last:border-0">
                  <td className="p-4 font-bold text-white">{u.name}</td>
                  <td className="p-4 text-[#969eae]">{u.email}</td>
                  <td className="p-4 tabular-nums text-[#e2b46a]">{u.xp}</td>
                  <td className="p-4 text-[#8d95a5]">
                    {new Date(u.createdAt).toLocaleDateString('id-ID')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-base font-bold text-white">Kurikulum Bicara (A1–C1)</h2>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {SPEAKING_TOPICS.map((topic) => (
            <li key={topic.id}>
              <Link
                href={lessonHref(topic.id)}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#151822] p-4 transition hover:border-[#34d399]/50"
              >
              <div className="min-w-0">
                <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#e2b46a]">
                  Level {topic.level}
                </span>
                <p className="mt-1.5 truncate text-sm font-bold text-white">{topic.title}</p>
              </div>
              <span dir="rtl" className="shrink-0 font-arab text-lg text-[#969eae]">
                {topic.hints[0]?.arab}
              </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
