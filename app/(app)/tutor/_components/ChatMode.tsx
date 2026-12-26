'use client'
import { FormEvent, useEffect, useRef, useState } from 'react'
import { LoaderCircle, Send, Volume2 } from 'lucide-react'
import { extractArabicLine, speakArabic } from '@/lib/arabic/tts'
import type { CallMessage, CallScenario } from '@/lib/arabic/types'
import { requiredTurns } from '@/lib/arabic/lessonScenarios'

interface ChatModeProps {
  scenario: CallScenario
  messages: CallMessage[]
  pending: boolean
  userTurnCount: number
  isCompleted: boolean
  onComplete: () => void
  onSend: (text: string) => void
  onReadAloud?: (text: string) => void
}

export default function ChatMode({
  scenario,
  messages,
  pending,
  userTurnCount,
  isCompleted,
  onComplete,
  onSend,
  onReadAloud,
}: ChatModeProps) {
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const targetTurns = requiredTurns(scenario)
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }) }, [messages.length, pending])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!input.trim() || pending) return
    onSend(input.trim())
    setInput('')
    requestAnimationFrame(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }))
  }

  return (
    <div className="flex min-h-[460px] flex-col rounded-3xl border border-border bg-white p-4 text-[#173527] shadow-sm sm:p-6">
      <div role="log" aria-live="polite" aria-label="Percakapan dengan tutor" className="max-h-[55vh] flex-1 space-y-4 overflow-y-auto pb-4">
        {messages.map((message) => {
          const isAssistant = message.role === 'assistant'
          return (
            <div
              key={message.id}
              className={`slide-up flex ${isAssistant ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 sm:max-w-[74%] ${
                  isAssistant
                    ? 'rounded-bl-sm border border-border bg-[#fafbf9]'
                    : 'rounded-br-sm bg-primary text-white'
                }`}
              >
                {isAssistant && message.arabic ? (
                  <>
                    <p dir="rtl" lang="ar" className="font-arab text-2xl leading-[1.8] text-[#173527]">
                      {message.arabic}
                    </p>
                    {message.latin && (
                      <p className="mt-1 text-xs font-semibold text-primary">{message.latin}</p>
                    )}
                    {message.indonesian && (
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">{message.indonesian}</p>
                    )}
                    {message.tip && (
                      <p className="mt-2 rounded-xl bg-[#fbf8ef] px-3 py-1.5 text-[11px] font-medium text-[#7b601e]">
                        Tips: {message.tip}
                      </p>
                    )}
                  </>
                ) : (
                  <p dir="auto" className="whitespace-pre-wrap text-sm leading-7">
                    {message.content}
                  </p>
                )}

                {isAssistant && (
                  <button
                    type="button"
                    onClick={() => (onReadAloud ?? speakArabic)(message.arabic ?? extractArabicLine(message.content))}
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-primary"
                  >
                    <Volume2 size={13} /> Dengar Arab
                  </button>
                )}
              </div>
            </div>
          )
        })}
        {pending && (
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
            <LoaderCircle size={14} className="animate-spin" /> Menyiapkan balasan…
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5 border-t border-border pt-3">
        <p className="w-full text-[11px] text-muted-foreground">Kosakata bantuan — ketuk untuk menyusun jawaban, lalu sesuaikan dengan pertanyaan.</p>
        {scenario.quickReplies.map((reply) => (
          <button
            key={reply.arab}
            type="button"
            disabled={pending}
            onClick={() => setInput(reply.arab)}
            className="rounded-full border border-border bg-muted/60 px-3 py-1.5 text-[11px] font-bold text-muted-foreground transition hover:border-primary/40 hover:text-primary"
          >
            <span dir="rtl" className="font-arab text-sm">{reply.arab}</span>
            <span className="ml-1">· {reply.arti}</span>
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2 rounded-2xl border border-border bg-muted/40 p-1.5">
        <input
          aria-label="Jawaban untuk tutor"
          maxLength={1200}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Tulis dalam bahasa Arab atau Indonesia…"
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-xs outline-none"
        />
        <button
          type="submit"
          aria-label="Kirim jawaban"
          disabled={!input.trim() || pending}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white disabled:opacity-40"
        >
          <Send size={16} />
        </button>
      </form>

      <div
        aria-live="polite"
        className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#f7faf6] px-3.5 py-3"
      >
        <p className="text-[11px] font-semibold text-muted-foreground">
          {isCompleted
            ? 'Misi ini sudah selesai. Kamu tetap boleh berlatih lagi.'
            : `Giliran percakapan: ${Math.min(userTurnCount, targetTurns)}/${targetTurns} untuk menuntaskan latihan.`}
        </p>
        <button
          type="button"
          disabled={pending || userTurnCount < targetTurns}
          onClick={onComplete}
          className="rounded-xl bg-primary px-3.5 py-2 text-[11px] font-extrabold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isCompleted ? 'Simpan latihan ulang' : 'Selesaikan latihan'}
        </button>
      </div>
    </div>
  )
}
