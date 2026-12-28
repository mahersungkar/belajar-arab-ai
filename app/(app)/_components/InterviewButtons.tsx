'use client'

import { useSyncExternalStore } from 'react'
import { Play, RotateCcw } from 'lucide-react'

// The interview iframe writes this key; its writes raise "storage" events here.
function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange)
  return () => window.removeEventListener('storage', onChange)
}

export default function InterviewButtons({
  topicId,
  unit,
  onOpen,
}: {
  topicId: string
  unit: number
  onOpen: () => void
}) {
  const key = `kuba-interview:${topicId}`
  const saved = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return localStorage.getItem(key) !== null
      } catch {
        return false
      }
    },
    () => false,
  )
  const restart = () => {
    if (!window.confirm('Mulai dari awal? Jawaban yang tersimpan untuk unit ini akan dihapus.')) return
    localStorage.removeItem(key)
    window.dispatchEvent(new StorageEvent('storage'))
    onOpen()
  }
  return (
    <div className="space-y-1">
      <p className="text-xs font-bold text-[#ffe8be]">Wawancara 3D</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onOpen}
          aria-label={`${saved ? 'Continue' : 'Start'} Wawancara 3D Unit ${unit}`}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-[#f3c475] px-4 py-2 text-sm font-bold text-[#211509] hover:bg-[#ffda96]"
        >
          <Play size={15} /> {saved ? 'Continue' : 'Start'}
        </button>
        {saved && (
          <button
            type="button"
            onClick={restart}
            aria-label={`Start ulang Wawancara 3D Unit ${unit}`}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#f3c475]/60 bg-black/40 px-3 py-2 text-sm font-bold text-[#ffe8be]"
          >
            <RotateCcw size={15} /> Start
          </button>
        )}
      </div>
    </div>
  )
}
