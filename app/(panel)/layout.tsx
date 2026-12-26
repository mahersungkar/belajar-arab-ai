import Link from 'next/link'
import { LayoutDashboard, ShieldCheck, LogOut, Smartphone } from 'lucide-react'
import { requireRole } from '@/lib/session'
import { logout } from '../actions'

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole('admin', 'pengajar')
  const navLink =
    'flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#cbd2df] transition hover:bg-white/[0.08] hover:text-white'

  return (
    <div className="flex min-h-dvh flex-col bg-[#090a0f] text-[#f4f6fa] md:flex-row">
      <header className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#12151e] px-4 py-3 md:hidden">
        <div>
          <p className="text-sm font-extrabold text-[#e5c158]">KUBA Panel</p>
          <p className="text-[11px] text-[#8d95a5]">
            {user.name} · {user.role}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/pengajar"
            className="rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1.5 text-xs font-semibold text-white"
          >
            Pengajar
          </Link>
          {user.role === 'admin' && (
            <Link
              href="/admin"
              className="rounded-lg bg-[#d4a259] px-2.5 py-1.5 text-xs font-bold text-[#0b0d12]"
            >
              Admin
            </Link>
          )}
          <Link
            href="/"
            className="rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1.5 text-xs font-semibold text-[#cbd2df]"
          >
            App
          </Link>
          <form action={logout}>
            <button
              aria-label="Keluar"
              className="rounded-lg border border-red-400/30 bg-red-400/10 p-1.5 text-red-300"
            >
              <LogOut size={15} />
            </button>
          </form>
        </div>
      </header>

      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-[#10131b] p-4 md:flex">
        <div className="flex items-center gap-3 px-2 py-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d4a259]/40 bg-[#1d170d] font-arab text-xl text-[#e5c158]">
            ك
          </span>
          <div>
            <p className="text-sm font-extrabold text-white">KUBA Academy</p>
            <p className="text-[11px] text-[#8d95a5]">Panel {user.role}</p>
          </div>
        </div>

        <nav className="mt-4 space-y-1">
          <Link href="/pengajar" className={navLink}>
            <LayoutDashboard size={16} className="text-[#e2b46a]" /> Dashboard Pengajar
          </Link>
          {user.role === 'admin' && (
            <Link href="/admin" className={navLink}>
              <ShieldCheck size={16} className="text-[#e2b46a]" /> Kelola Pengajar &amp; Siswa
            </Link>
          )}
          <Link href="/" className={navLink}>
            <Smartphone size={16} className="text-[#34d399]" /> Buka Aplikasi Siswa
          </Link>
        </nav>

        <form action={logout} className="mt-auto border-t border-white/10 pt-4">
          <p className="px-3 text-xs font-semibold text-white">{user.name}</p>
          <p className="mb-2 px-3 text-[11px] text-[#8d95a5]">{user.email}</p>
          <button className={`${navLink} w-full text-red-400 hover:text-red-300`}>
            <LogOut size={16} /> Keluar
          </button>
        </form>
      </aside>

      <main className="min-w-0 flex-1 p-5 md:p-8">{children}</main>
    </div>
  )
}
