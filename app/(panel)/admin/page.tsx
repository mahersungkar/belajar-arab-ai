import { requireRole } from '@/lib/session'
import { readUsers } from '@/lib/store'
import { createUserByAdmin, deleteUser, setRole } from '../../actions'

const STATUS: Record<string, { ok: boolean; text: string }> = {
  ditambahkan: { ok: true, text: 'Akun baru berhasil ditambahkan.' },
  dihapus: { ok: true, text: 'Akun berhasil dihapus.' },
  'email-terpakai': { ok: false, text: 'Email sudah terdaftar. Gunakan email lain.' },
  'tidak-valid': { ok: false, text: 'Periksa nama, email, dan password (minimal 8 karakter).' },
}

export default async function Admin({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>
}) {
  await requireRole('admin')
  const { status } = await searchParams
  const notice = status ? STATUS[status] : undefined
  const users = await readUsers()
  const badge: Record<string, string> = {
    admin: 'bg-[#d4a259] text-[#0b0d12]',
    pengajar: 'bg-[#10b981]/20 text-[#34d399] border border-[#10b981]/30',
    siswa: 'bg-white/10 text-[#cbd2df]',
  }
  const counts = {
    total: users.length,
    pengajar: users.filter((u) => u.role === 'pengajar').length,
    siswa: users.filter((u) => u.role === 'siswa').length,
  }

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#e2b46a]">
          Administrasi KUBA
        </p>
        <h1 className="mt-1 text-2xl font-bold text-white">Kelola Pengajar &amp; Akun</h1>
        <p className="mt-1 text-sm text-[#8d95a5]">
          Tambah akun baru atau ubah peran pengguna antara Siswa dan Pengajar.
        </p>
      </div>

      {notice && (
        <p
          role={notice.ok ? 'status' : 'alert'}
          className={`rounded-xl border px-4 py-3 text-xs font-semibold ${
            notice.ok
              ? 'border-[#10b981]/30 bg-[#10b981]/10 text-[#34d399]'
              : 'border-red-400/30 bg-red-400/10 text-red-200'
          }`}
        >
          {notice.text}
        </p>
      )}

      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl border border-white/10 bg-[#151822] p-4">
          <p className="text-2xl font-bold text-white">{counts.total}</p>
          <p className="text-xs text-[#8d95a5]">Total Akun</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#151822] p-4">
          <p className="text-2xl font-bold text-[#34d399]">{counts.pengajar}</p>
          <p className="text-xs text-[#8d95a5]">Pengajar Aktif</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#151822] p-4">
          <p className="text-2xl font-bold text-[#e2b46a]">{counts.siswa}</p>
          <p className="text-xs text-[#8d95a5]">Siswa Terdaftar</p>
        </div>
      </div>

      <section className="rounded-2xl border border-white/10 bg-[#151822] p-5">
        <h2 className="text-sm font-bold text-white">Tambah Pengguna Baru</h2>
        <form action={createUserByAdmin} className="mt-3 grid gap-3 sm:grid-cols-4">
          <input
            name="name"
            placeholder="Nama lengkap"
            required
            className="rounded-xl border border-white/10 bg-[#0d0f16] px-3 py-2.5 text-xs text-white outline-none focus:border-[#d4a259]"
          />
          <input
            name="email"
            type="email"
            placeholder="email@domain.com"
            required
            className="rounded-xl border border-white/10 bg-[#0d0f16] px-3 py-2.5 text-xs text-white outline-none focus:border-[#d4a259]"
          />
          <input
            name="password"
            type="password"
            minLength={8}
            placeholder="Password (min. 8)"
            required
            className="rounded-xl border border-white/10 bg-[#0d0f16] px-3 py-2.5 text-xs text-white outline-none focus:border-[#d4a259]"
          />
          <div className="flex gap-2">
            <select
              name="role"
              defaultValue="siswa"
              className="rounded-xl border border-white/10 bg-[#0d0f16] px-3 py-2.5 text-xs text-white outline-none"
            >
              <option value="siswa">Siswa</option>
              <option value="pengajar">Pengajar</option>
            </select>
            <button
              type="submit"
              className="flex-1 rounded-xl bg-[#d4a259] px-4 py-2.5 text-xs font-bold text-[#0b0d12] transition hover:bg-[#e5c158]"
            >
              Tambah
            </button>
          </div>
        </form>
      </section>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#151822]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 text-xs uppercase text-[#8d95a5]">
            <tr>
              <th className="p-4">Nama</th>
              <th className="p-4">Email</th>
              <th className="p-4">XP</th>
              <th className="p-4">Role</th>
              <th className="p-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-white/[0.06] last:border-0">
                <td className="p-4 font-bold text-white">{u.name}</td>
                <td className="p-4 text-[#969eae]">{u.email}</td>
                <td className="p-4 tabular-nums text-[#e2b46a]">{u.xp}</td>
                <td className="p-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${badge[u.role]}`}>
                    {u.role}
                  </span>
                </td>
                <td className="p-4 text-right">
                  {u.role !== 'admin' && (
                    <div className="flex flex-wrap items-start justify-end gap-2">
                    <form action={setRole}>
                      <input type="hidden" name="id" value={u.id} />
                      <input
                        type="hidden"
                        name="role"
                        value={u.role === 'pengajar' ? 'siswa' : 'pengajar'}
                      />
                      <button
                        className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                          u.role === 'pengajar'
                            ? 'border border-red-400/30 bg-red-400/10 text-red-300 hover:bg-red-400/20'
                            : 'bg-white text-[#0b0d12] hover:bg-white/90'
                        }`}
                      >
                        {u.role === 'pengajar' ? 'Cabut pengajar' : 'Jadikan pengajar'}
                      </button>
                    </form>
                    <details className="text-right">
                      <summary className="cursor-pointer list-none rounded-xl border border-white/10 px-3 py-1.5 text-xs font-bold text-red-300 hover:bg-red-400/10">
                        Hapus
                      </summary>
                      <form action={deleteUser} className="mt-2">
                        <input type="hidden" name="id" value={u.id} />
                        <button className="whitespace-nowrap rounded-xl bg-red-500 px-3 py-1.5 text-xs font-bold text-white">
                          Ya, hapus permanen
                        </button>
                      </form>
                    </details>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
