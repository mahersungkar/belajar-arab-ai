'use client'
import { useActionState, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, KeyRound, ShieldCheck, UserRound } from 'lucide-react'
import { login, loginQuickAdmin, register } from '@/app/actions'

interface MasukFormProps {
  initialTab?: 'siswa' | 'admin'
}

export default function MasukForm({ initialTab = 'siswa' }: MasukFormProps) {
  const [portal, setPortal] = useState<'siswa' | 'admin'>(initialTab)
  const [mode, setMode] = useState<'masuk' | 'daftar'>('masuk')
  const [email, setEmail] = useState(initialTab === 'admin' ? 'admin@kursuskuba.local' : '')
  const [password, setPassword] = useState('')
  const [err, action, pending] = useActionState(mode === 'masuk' ? login : register, null)
  const [adminErr, quickAdminAction, quickPending] = useActionState(loginQuickAdmin, null)

  function switchPortal(next: 'siswa' | 'admin') {
    setPortal(next)
    setMode('masuk')
    if (next === 'admin') {
      setEmail('admin@kursuskuba.local')
      setPassword('')
    } else {
      setEmail('')
      setPassword('')
    }
  }

  function fillAccount(targetEmail: string, targetPassword: string) {
    setMode('masuk')
    setEmail(targetEmail)
    setPassword(targetPassword)
  }

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-[#171a24] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#7b8293] focus:border-[#d4a259] focus:ring-2 focus:ring-[#d4a259]/20'

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#050609] sm:p-4">
      <div className="kuba-phone flex min-h-dvh w-full max-w-[410px] flex-col overflow-y-auto bg-[radial-gradient(ellipse_at_50%_-8%,rgba(201,149,82,0.16),transparent_48%)] px-6 pb-10 pt-[max(1.25rem,env(safe-area-inset-top))] sm:min-h-0 sm:h-[min(860px,calc(100dvh-2rem))] sm:rounded-[44px] sm:border-[8px] sm:border-[#1c202c] sm:shadow-[0_28px_80px_rgba(0,0,0,0.85)]">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-[#cbd2df] transition hover:text-white"
          >
            <ArrowLeft size={14} /> Beranda
          </Link>
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e2b46a]">
            KUBA Academy
          </span>
        </div>

        <div className="mt-6 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d4a259]/40 bg-gradient-to-br from-[#2a2010] to-[#171a24] font-arab text-3xl text-[#e5c158] shadow-lg">
            ك
          </span>
          <h1 className="mt-3 text-xl font-bold tracking-tight text-white">
            {portal === 'admin'
              ? 'Login Admin & Pengajar'
              : mode === 'masuk'
                ? 'Masuk ke Ruang Belajar'
                : 'Buat Akun Siswa'}
          </h1>
          <p className="mt-1 text-xs text-[#969eae]">
            {portal === 'admin'
              ? 'Kelola siswa, pengajar, dan pantau aktivitas KUBA AI.'
              : 'Simpan progres A1–C1 dan lanjutkan latihan harianmu.'}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-[#141720] p-1">
          <button
            type="button"
            onClick={() => switchPortal('siswa')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
              portal === 'siswa' ? 'bg-white text-[#0b0d12]' : 'text-[#8d95a5] hover:text-white'
            }`}
          >
            <UserRound size={14} /> Siswa
          </button>
          <button
            type="button"
            onClick={() => switchPortal('admin')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
              portal === 'admin' ? 'bg-[#d4a259] text-[#0b0d12]' : 'text-[#8d95a5] hover:text-white'
            }`}
          >
            <ShieldCheck size={14} /> Admin
          </button>
        </div>

        <form key={`${portal}-${mode}`} action={action} className="mt-5 space-y-3.5">
          {portal === 'siswa' && mode === 'daftar' && (
            <label className="block space-y-1.5 text-xs font-semibold text-[#cbd2df]" htmlFor="name">
              Nama lengkap
              <input
                id="name"
                name="name"
                autoComplete="name"
                placeholder="Nama lengkap"
                required
                className={inputClass}
              />
            </label>
          )}

          <label className="block space-y-1.5 text-xs font-semibold text-[#cbd2df]" htmlFor="email">
            Email
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={portal === 'admin' ? 'admin@kursuskuba.local' : 'nama@email.com'}
              required
              className={inputClass}
            />
          </label>

          <label className="block space-y-1.5 text-xs font-semibold text-[#cbd2df]" htmlFor="password">
            Password
            <input
              id="password"
              name="password"
              type="password"
              autoComplete={mode === 'masuk' ? 'current-password' : 'new-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              required
              minLength={mode === 'daftar' ? 8 : undefined}
              className={inputClass}
            />
          </label>

          {(err || adminErr) && (
            <p
              role="alert"
              className="rounded-xl border border-red-400/30 bg-red-400/10 px-3 py-2.5 text-xs font-semibold text-red-200"
            >
              {err ?? adminErr}
            </p>
          )}

          <button
            disabled={pending}
            className="mt-2 w-full rounded-full bg-white py-3.5 text-sm font-bold text-[#0b0d12] shadow-md transition hover:bg-white/90 disabled:opacity-60"
          >
            {pending
              ? 'Memproses…'
              : portal === 'admin'
                ? 'Masuk ke Panel Admin'
                : mode === 'masuk'
                  ? 'Masuk ke Akun'
                  : 'Buat Akun Siswa'}
          </button>
        </form>

        {portal === 'admin' ? (
          process.env.NODE_ENV !== 'production' && <div className="mt-5 rounded-2xl border border-[#d4a259]/35 bg-[#1a1610] p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#e5c158]">
              <KeyRound size={14} /> Akses Cepat Demo Admin &amp; Pengajar
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#b5becd]">
              Admin: <code className="text-white">admin@kursuskuba.local</code> ·{' '}
              <code className="text-white">admin12345</code>
              <br />
              Pengajar: <code className="text-white">ustadz@kursuskuba.local</code> ·{' '}
              <code className="text-white">pengajar12345</code>
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <form action={quickAdminAction}>
                <button
                  type="submit"
                  disabled={quickPending}
                  className="w-full rounded-xl bg-[#d4a259] py-2.5 text-xs font-extrabold text-[#0b0d12] transition hover:bg-[#e5c158] disabled:opacity-60"
                >
                  {quickPending ? 'Masuk sebagai Admin…' : 'Login Cepat sebagai Admin'}
                </button>
              </form>
              <button
                type="button"
                onClick={() => fillAccount('ustadz@kursuskuba.local', 'pengajar12345')}
                className="w-full rounded-xl border border-white/10 bg-white/[0.05] py-2 text-[11px] font-semibold text-[#cbd2df] transition hover:bg-white/10"
              >
                Isi Kredensial Pengajar
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            <button
              type="button"
              onClick={() => setMode(mode === 'masuk' ? 'daftar' : 'masuk')}
              className="w-full rounded-full border border-white/10 bg-[#151822] py-3 text-xs font-bold text-[#e2b46a] transition hover:bg-[#1c202e]"
            >
              {mode === 'masuk' ? 'Belum punya akun? Daftar Siswa' : 'Sudah punya akun? Masuk'}
            </button>
            {process.env.NODE_ENV !== 'production' && <button
              type="button"
              onClick={() => fillAccount('maher@kursuskuba.local', 'siswa12345')}
              className="w-full text-center text-[11px] font-medium text-[#8d95a5] underline-offset-4 hover:text-white hover:underline"
            >
              Isi akun demo siswa (maher@kursuskuba.local)
            </button>}
          </div>
        )}
      </div>
    </div>
  )
}
