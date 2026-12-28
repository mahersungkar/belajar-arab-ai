'use client'
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { SpeakingTopic } from '@/lib/arabic/types'

export default function SupplementExercise({
  audio,
  topic,
  activity,
  onClose,
}: {
  audio?: AudioContext
  topic: SpeakingTopic
  activity: number
  onClose: () => void
}) {
  const interview = activity === 6
  const dialog = useRef<HTMLDialogElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  useEffect(() => {
    return () => {
      void audio?.close().catch(() => {})
    }
  }, [audio])
  useEffect(() => {
    const node = dialog.current
    node?.showModal()
    const handle = (event: MessageEvent) => {
      if (
        event.origin === window.location.origin &&
        event.source === frame.current?.contentWindow &&
        (interview
          ? event.data?.type === 'kuba-interview-close' && event.data?.topic === topic.id
          : event.data?.type === 'kuba-supplement-close')
      )
        onClose()
    }
    window.addEventListener('message', handle)
    return () => {
      window.removeEventListener('message', handle)
      if (node?.open) node.close()
    }
  }, [onClose, interview, topic.id])
  return (
    <dialog
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault()
        if (interview) frame.current?.contentWindow?.postMessage('ask-exit', window.location.origin)
        else onClose()
      }}
      aria-label={(interview ? 'Wawancara 3D · ' : 'Latihan tambahan · ') + topic.title}
      className={
        interview
          ? 'fixed inset-0 m-auto h-dvh max-h-none w-[min(100vw,540px)] max-w-none overflow-hidden border-0 bg-[#0c0e13] p-0 backdrop:bg-black/80 sm:h-[94dvh] sm:rounded-3xl'
          : 'fixed inset-0 m-auto h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 border-white/15 sm:h-[90dvh] sm:w-[min(95vw,600px)] sm:rounded-2xl sm:border bg-[#1b1c21] p-0 text-white backdrop:bg-black/70'
      }
    >
      <div className="flex h-full flex-col">
        {!interview && (
          <header className="flex items-center justify-between gap-2 border-b border-white/10 px-4 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))]">
            <div className="min-w-0">
              <p className="truncate font-bold">{topic.title}</p>
              <p className="text-xs text-[#cbb07d]">Latihan tambahan · tidak menambah XP akun</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup latihan"
              className="grid size-11 shrink-0 place-items-center rounded-xl hover:bg-white/10"
            >
              <X size={22} />
            </button>
          </header>
        )}
        <iframe
          ref={(node) => {
            frame.current = node
            if (node && audio) Object.assign(node, { kubaContext: audio })
          }}
          title="Latihan bahasa Arab"
          src={
            interview
              ? `/kuba-extra/interview.html?kuba=1&topic=${encodeURIComponent(topic.id)}`
              : `/kuba-extra/index.html?embed=1&topic=${encodeURIComponent(topic.id)}&activity=${activity}`
          }
          allow="microphone; autoplay"
          className="min-h-0 w-full flex-1 border-0"
        />
      </div>
    </dialog>
  )
}
