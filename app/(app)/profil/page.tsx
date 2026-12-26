import Link from 'next/link'
import { LayoutDashboard, LogIn, LogOut, ShieldCheck } from 'lucide-react'
import { getUser } from '@/lib/session'
import { logout } from '../../actions'
import ProgressOverview from './_components/ProgressOverview'

export default async function Profil() {
  const user = await getUser()
  const displayName = user?.name ?? 'Penuntut Ilmu KUBA'
  const initials =
    displayName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'KA'

  const serverStats = user
    ? {
        xp: user.xp ?? 0,
        streak: user.streak ?? 0,
        totalSpeakingSeconds: user.totalSpeakingSeconds ?? 0,
        lastPracticeDate: user.lastPracticeDate ?? null,
        recentSessions: user.sessions ?? [],
      }
    : null

  const badgeLabel = user ? (user.role === 'admin' ? 'ADMIN' : user.role === 'pengajar' ? 'PENGAJAR' : 'PRO') : 'TAMU'
  const subLabel = user ? `${user.email} · KUBA AI` : 'Progres tersimpan di perangkat'

  return (
    <div className="min-h-full bg-[radial-gradient(ellipse_at_50%_-8%,rgba(109,94,209,0.22),transparent_52%)] px-4 pb-12 pt-4">
      <ProgressOverview
        serverStats={serverStats}
        initials={initials}
        isSignedIn={Boolean(user)}
        displayName={displayName}
        badgeLabel={badgeLabel}
        subLabel={subLabel}
      />

      <div id="akun-pengaturan" className="mt-6 space-y-2.5">
        {user && user.role !== 'siswa' && (
          <Link
            href={user.role === 'admin' ? '/admin' : '/pengajar'}
            className="flex items-center justify-center gap-2 rounded-2xl border border-[#d4a259]/40 bg-[#1e1810] py-3.5 text-xs font-bold text-[#e5c158] transition hover:bg-[#271f14]"
          >
            <LayoutDashboard size={15} /> Buka Dashboard {user.role === 'admin' ? 'Admin' : 'Pengajar'}
          </Link>
        )}
        {user ? (
          <form action={logout}>
            <button className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#151822] py-3.5 text-xs font-bold text-red-400 transition hover:bg-[#1c202e]">
              <LogOut size={15} /> Keluar dari akun
            </button>
          </form>
        ) : (
          <div className="space-y-2">
            <Link
              href="/masuk"
              className="flex items-center justify-center gap-2 rounded-full bg-white py-3.5 text-xs font-bold text-[#0b0d12] shadow-md transition hover:bg-white/90"
            >
              <LogIn size={15} /> Masuk atau daftar sebagai siswa
            </Link>
            <Link
              href="/masuk?role=admin"
              className="flex items-center justify-center gap-2 rounded-full border border-[#d4a259]/40 bg-[#1a1610] py-3 text-xs font-bold text-[#e5c158] transition hover:bg-[#241e14]"
            >
              <ShieldCheck size={15} /> Login sebagai Admin / Pengajar
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
