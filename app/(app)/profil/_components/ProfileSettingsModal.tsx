'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ShieldCheck, Trash2, X } from 'lucide-react'
import { DEFAULT_PROGRESS, saveLocalProgress } from '@/lib/arabic/storage'

interface ProfileSettingsModalProps {
  currentGoal: number
  isSignedIn: boolean
  onGoalChange: (minutes: number) => void
  onResetLocal: () => void
  onClose: () => void
}

export default function ProfileSettingsModal({
  currentGoal,
  isSignedIn,
  onGoalChange,
  onResetLocal,
  onClose,
}: ProfileSettingsModalProps) {
  const [confirmReset, setConfirmReset] = useState(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  function handleReset() {
    saveLocalProgress(DEFAULT_PROGRESS)
    onResetLocal()
    setConfirmReset(false)
    onClose()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pengaturan profil dan akun"
      className="fixed inset-0 z-40 flex items-end justify-center bg-black/75 p-4 backdrop-blur-sm sm:items-center"
    >
      <div className="w-full max-w-[385px] rounded-3xl border border-white/10 bg-[#151822] p-5 text-white shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white">Pengaturan Akun</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pengaturan"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[#cbd2df] hover:bg-white/20"
          >
            <X size={16} />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="rounded-2xl border border-white/10 bg-[#1a1e2b] p-4">
            <p className="text-xs font-bold text-white">Target Bicara Harian</p>
            <p className="mt-0.5 text-[11px] text-[#8d95a5]">
              Sesuaikan durasi latihan minimal setiap hari.
            </p>
            <div className="mt-3 flex gap-2">
              {[3, 5, 10].map((minutes) => (
                <button
                  key={minutes}
                  type="button"
                  onClick={() => onGoalChange(minutes)}
                  className={`flex-1 rounded-full py-2 text-xs font-bold transition ${
                    currentGoal === minutes
                      ? 'bg-white text-[#0b0d12]'
                      : 'bg-white/[0.06] text-[#cbd2df] hover:bg-white/10'
                  }`}
                >
                  {minutes} mnt
                </button>
              ))}
            </div>
          </div>

          <Link
            href="/masuk?role=admin"
            onClick={onClose}
            className="flex items-center justify-between rounded-2xl border border-[#d4a259]/35 bg-[#1e1810] p-4 transition hover:border-[#d4a259]/70"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck size={18} className="text-[#e5c158]" />
              <div>
                <p className="text-xs font-bold text-white">
                  {isSignedIn ? 'Ganti Akun / Login Admin' : 'Masuk sebagai Admin / Pengajar'}
                </p>
                <p className="text-[11px] text-[#969eae]">
                  Buka portal kelola siswa &amp; pengajar
                </p>
              </div>
            </div>
          </Link>

          <div className="rounded-2xl border border-white/10 bg-[#1a1e2b] p-4">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="flex w-full items-center justify-center gap-2 text-xs font-bold text-red-400 hover:text-red-300"
              >
                <Trash2 size={14} /> Reset Progres Perangkat
              </button>
            ) : (
              <div className="space-y-2.5 text-center">
                <p className="text-xs font-semibold text-red-300">
                  Hapus riwayat sesi &amp; XP lokal di perangkat ini?
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="flex-1 rounded-xl bg-white/10 py-2 text-xs font-semibold text-white"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex-1 rounded-xl bg-red-500 py-2 text-xs font-bold text-white"
                  >
                    Ya, Reset
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
