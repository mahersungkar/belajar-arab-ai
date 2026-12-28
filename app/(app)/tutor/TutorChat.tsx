'use client'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, History, Layers, MessageCircle, PhoneCall, Volume2, VolumeX } from 'lucide-react'
import LearningPath from './_components/LearningPath'
import CallLobby from './_components/CallLobby'
import CallStage from './_components/CallStage'
import ChatMode from './_components/ChatMode'
import PostCallReport from './_components/PostCallReport'
import { useVoiceCall } from './_hooks/useVoiceCall'
import { CALL_SCENARIOS, SPEAKING_TOPICS } from '@/lib/arabic/data'
import { loadLocalProgress, recordTutorScenarioCompletion } from '@/lib/arabic/storage'
import { SPEAKING_LEVELS, type CallScenario, type ScenarioId } from '@/lib/arabic/types'
import { requiredTurns, lessonHref } from '@/lib/arabic/lessonScenarios'
import TutorAvatar from './_components/TutorAvatar'
import DailyNotesModal from '../_components/DailyNotesModal'
import TutorSpeechControls from './_components/TutorSpeechControls'

function isScenarioUnlocked(scenarioId: ScenarioId, completedIds: ScenarioId[]): boolean {
  const scenario = CALL_SCENARIOS.find((item) => item.id === scenarioId)
  if (!scenario) return false
  const levelIndex = SPEAKING_LEVELS.indexOf(scenario.level)
  return SPEAKING_LEVELS.slice(0, levelIndex).every((level) =>
    CALL_SCENARIOS.filter((item) => item.level === level).every((item) =>
      completedIds.includes(item.id)
    )
  )
}

function getFirstAvailableScenario(completedIds: ScenarioId[]): CallScenario {
  for (const level of SPEAKING_LEVELS) {
    const levelScenarios = CALL_SCENARIOS.filter((scenario) => scenario.level === level)
    const nextScenario = levelScenarios.find((scenario) => !completedIds.includes(scenario.id))
    if (nextScenario) return nextScenario
  }
  return CALL_SCENARIOS[0]
}

export default function TutorChat({
  initialScenarioId,
  initialMode = 'call',
  aiConfigured,
  signedIn,
}: {
  initialScenarioId?: string
  initialMode?: 'call' | 'chat'
  aiConfigured: boolean
  signedIn: boolean
}) {
  const startScenario =
    CALL_SCENARIOS.find((item) => item.id === initialScenarioId) ?? CALL_SCENARIOS[0]
  const [mode, setMode] = useState<'call' | 'chat'>(initialMode)
  const [callActive, setCallActive] = useState(false)
  const [showPath, setShowPath] = useState(false)
  const [exploreAll, setExploreAll] = useState(true)
  const [completedScenarioIds, setCompletedScenarioIds] = useState<ScenarioId[]>([])
  const [progressReady, setProgressReady] = useState(false)
  const [showNotes, setShowNotes] = useState(false)
  const aiLive = aiConfigured && signedIn

  const call = useVoiceCall({ initialScenario: startScenario, aiLive, signedIn, mode, active: !showPath && (callActive || mode === 'chat') })
  const lastAssistant = [...call.messages].reverse().find((m) => m.role === 'assistant') ?? null
  const lastUser = [...call.messages].reverse().find((m) => m.role === 'user') ?? null
  const userTurnCount = call.messages.filter((message) => message.role === 'user').length
  const targetTurns = requiredTurns(call.scenario)
  const lessonTopic = SPEAKING_TOPICS.find((topic) => topic.id === call.scenario.topicId)
  const lessonPath = CALL_SCENARIOS.filter((scenario) => Boolean(scenario.topicId) === Boolean(call.scenario.topicId))
  const nextScenario = lessonPath[lessonPath.findIndex((scenario) => scenario.id === call.scenario.id) + 1]

  const unlockedIds = useMemo(
    () =>
      exploreAll
        ? CALL_SCENARIOS.map((item) => item.id)
        : CALL_SCENARIOS.filter((item) => isScenarioUnlocked(item.id, completedScenarioIds)).map(
            (item) => item.id
          ),
    [completedScenarioIds, exploreAll]
  )

  useEffect(() => {
    const completed = loadLocalProgress().completedTutorScenarioIds
    setCompletedScenarioIds(completed)
    const requestedScenario = CALL_SCENARIOS.find((item) => item.id === initialScenarioId)
    const firstAvailable = getFirstAvailableScenario(completed)
    const nextScenario = requestedScenario ?? firstAvailable
    if (nextScenario.id !== startScenario.id) call.resetWithScenario(nextScenario)
    setProgressReady(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function selectScenario(scenario: CallScenario) {
    if (!progressReady) return
    if (!exploreAll && !isScenarioUnlocked(scenario.id, completedScenarioIds)) return
    call.resetWithScenario(scenario)
    setMode('chat')
    setCallActive(false)
    setShowPath(false)
  }

  function completeCurrentScenario() {
    if (userTurnCount < targetTurns || call.callState === 'thinking') return
    const progress = recordTutorScenarioCompletion(call.scenario.id)
    setCompletedScenarioIds(progress.completedTutorScenarioIds)
  }

  function startLiveCall() {
    setMode('call')
    setShowPath(false)
    setCallActive(true)
    if (call.autoSpeak && lastAssistant?.arabic) {
      call.readAloud(lastAssistant.arabic)
    }
  }

  function endCall() {
    completeCurrentScenario()
    setCallActive(false)
    void call.endCall()
  }

  return (
    <div className="min-h-full bg-[radial-gradient(ellipse_at_50%_-8%,rgba(34,92,148,0.42),transparent_58%)] px-4 pb-12 pt-4">
      <header className="flex items-center justify-between gap-2">
        {callActive || showPath || mode === 'chat' ? (
          <button
            type="button"
            onClick={() => {
              setShowPath(false)
              call.pauseAudio()
              setCallActive(false)
              setMode('call')
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.08] px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
          >
            <ArrowLeft size={14} /> Kembali
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.08] px-3 py-1.5 text-xs font-medium text-[#d1d5db]">
            <MessageCircle size={13} /> Target {targetTurns} giliran
          </span>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => { call.pauseAudio(); setShowPath((v) => !v) }}
            aria-label="Lihat jalur skenario A1 sampai C1"
            className={`inline-flex items-center min-h-11 gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              showPath
                ? 'border-white bg-white text-[#0b0d12]'
                : 'border-white/10 bg-white/[0.08] text-[#d1d5db] hover:bg-white/15'
            }`}
          >
            <Layers size={13} /> Level A1–C1
          </button>

          <button
            type="button"
            onClick={() => {
              call.pauseAudio()
              setShowPath(false)
              setMode((m) => (m === 'call' ? 'chat' : 'call'))
            }}
            aria-label={mode === 'call' ? 'Pindah ke Chat Teks' : 'Pindah ke Panggilan'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.08] text-[#d1d5db] transition hover:bg-white/15"
          >
            {mode === 'call' ? <MessageCircle size={16} /> : <PhoneCall size={16} />}
          </button>

          <Link
            href="/profil"
            aria-label="Riwayat panggilan"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.08] text-[#d1d5db] transition hover:bg-white/15"
          >
            <History size={16} />
          </Link>
        </div>
      </header>

      {!aiLive && (callActive || mode === 'chat') && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#8e6e36]/40 bg-[#1c170f] px-4 py-2.5 text-[11px] font-medium text-[#e2b46a]">
          <span>Latihan terpandu · Pertanyaan mengikuti materi. AI live menyesuaikan balasanmu setelah layanan aktif dan kamu masuk.</span>
          {aiConfigured && !signedIn && (
            <Link href="/masuk" className="font-extrabold text-white underline-offset-2 hover:underline">
              Masuk untuk AI Live
            </Link>
          )}
        </div>
      )}

      {call.error && (
        <p role="alert" className="mt-4 rounded-xl bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800">
          {call.error}
        </p>
      )}

      <div className="mt-4">
        {!showPath && !call.endedSession && mode === 'chat' && (
          <section className="mb-4 overflow-hidden rounded-3xl border border-[#d4a259]/25 bg-gradient-to-b from-[#1b2835] to-[#111923] p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-bold tracking-wider text-[#e3b86b]">LEVEL {call.scenario.level} · {targetTurns} GILIRAN</p>
              <button type="button" onClick={() => call.setAutoSpeak((value) => !value)} aria-label={call.autoSpeak ? 'Matikan pembacaan otomatis' : 'Aktifkan pembacaan otomatis'} aria-pressed={call.autoSpeak} className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1.5 text-[10px] text-white">
                {call.autoSpeak ? <Volume2 size={13} /> : <VolumeX size={13} />} Suara {call.autoSpeak ? 'aktif' : 'nonaktif'}
              </button>
            </div>
            <div className="relative mx-auto mt-3 flex w-fit justify-center rounded-full bg-[radial-gradient(ellipse,rgba(212,162,89,0.18),transparent_70%)]">
              <TutorAvatar gender={call.gender} size={176} animated />
            </div>
            <div className="text-center">
              <h1 className="mt-2 text-base font-bold text-white">{call.scenario.title}</h1>
              <p role="status" className="mb-3 mt-1 text-[11px] text-[#a9b5c7]">{call.gender === 'female' ? 'Salma' : 'Rasyid'} · {call.speech.status === 'speaking' ? 'Sedang membacakan pertanyaan' : call.callState === 'thinking' ? 'Menyiapkan balasan…' : 'Teman latihan bahasa Arabmu'}</p>
            </div>
            <TutorSpeechControls text={lastAssistant?.arabic ?? call.scenario.starterArabic} gender={call.gender} rate={call.speechRate} onRateChange={call.setSpeechRate} onSpeak={() => call.readAloud(lastAssistant?.arabic ?? call.scenario.starterArabic)} />
            <div className="mt-3 flex items-center justify-center gap-3 text-[11px] font-semibold text-[#c4ccda]">
              <button type="button" onClick={startLiveCall} className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-2 py-2 hover:bg-white/10"><PhoneCall size={13} /> Lanjut dengan suara</button>
              <button type="button" onClick={() => call.resetWithScenario(call.scenario, call.gender === 'male' ? 'female' : 'male')} className="rounded-lg bg-white/5 px-2 py-2 hover:bg-white/10">Ganti tutor: {call.gender === 'male' ? 'Salma' : 'Rasyid'}</button>
            </div>
            <details className="mt-3 border-t border-white/10 pt-3 text-xs">
              <summary className="cursor-pointer font-semibold text-[#e3b86b]">Skenario & tujuan latihan</summary>
              <p className="mt-2 leading-5 text-[#c4ccda]">{call.scenario.situation ?? call.scenario.subtitle}</p>
              {call.scenario.goals?.map((goal) => <p key={goal} className="mt-1 text-[11px] leading-5 text-[#e3b86b]">• {goal}</p>)}
            </details>
            {lessonTopic && <div className="mt-3 flex flex-wrap justify-center gap-4 text-[11px] font-semibold text-[#e3b86b]">
              <button type="button" onClick={() => setShowNotes(true)} className="hover:underline">Materi & kosakata</button>
              <Link href={`/latihan?topic=${lessonTopic.id}`} className="hover:underline">Latihan bicara mandiri</Link>
            </div>}
          </section>
        )}
        {showPath ? (
          <LearningPath
            activeId={call.scenario.id}
            completedIds={completedScenarioIds}
            gender={call.gender}
            exploreAll={exploreAll}
            onToggleExploreAll={() => setExploreAll((v) => !v)}
            onSelect={selectScenario}
          />
        ) : call.endedSession ? (
          <PostCallReport
            session={call.endedSession.session}
            turnsCount={call.endedSession.turns}
            wordsSpoken={call.endedSession.words}
            targetTurns={targetTurns}
            practiceHref={lessonTopic ? `/latihan?topic=${lessonTopic.id}` : '/latihan'}
            onRestart={() => {
              call.resetWithScenario(call.scenario)
              setCallActive(false)
            }}
          />
        ) : mode === 'chat' ? (
          <ChatMode
            key={call.scenario.id}
            scenario={call.scenario}
            messages={call.messages}
            pending={call.callState === 'thinking'}
            userTurnCount={userTurnCount}
            isCompleted={completedScenarioIds.includes(call.scenario.id)}
            onComplete={() => { completeCurrentScenario(); void call.endCall() }}
            onSend={(text) => void call.sendUserTurn(text)}
            onReadAloud={call.readAloud}
          />
        ) : callActive ? (
          <CallStage
            scenario={call.scenario}
            gender={call.gender}
            callState={call.callState}
            callSeconds={call.callSeconds}
            lastAssistant={lastAssistant}
            lastUser={lastUser}
            autoSpeak={call.autoSpeak}
            aiLive={aiLive}
            userTurnCount={userTurnCount}
            onToggleGender={() =>
              call.resetWithScenario(call.scenario, call.gender === 'male' ? 'female' : 'male')
            }
            onToggleAutoSpeak={() => call.setAutoSpeak((v) => !v)}
            onToggleMic={call.toggleMic}
            onSendText={(text) => void call.sendUserTurn(text)}
            onEndCall={endCall}
            speechRate={call.speechRate}
            onRateChange={call.setSpeechRate}
            onReadAloud={call.readAloud}
          />
        ) : (
          <CallLobby
            scenario={call.scenario}
            scenarios={CALL_SCENARIOS}
            completedIds={completedScenarioIds}
            unlockedIds={unlockedIds}
            gender={call.gender}
            aiLive={aiLive}
            onSelectScenario={selectScenario}
            onToggleGender={() =>
              call.resetWithScenario(call.scenario, call.gender === 'male' ? 'female' : 'male')
            }
            onStartCall={startLiveCall}
            onOpenChat={() => setMode('chat')}
          />
        )}
      </div>
      {!showPath && call.endedSession && (
        <div className="mt-4 flex flex-wrap gap-3">
          {nextScenario && <Link href={nextScenario.topicId ? lessonHref(nextScenario.topicId) : `/tutor?scenario=${nextScenario.id}&mode=chat`} className="flex-1 rounded-xl bg-[#c99552] px-4 py-3 text-center text-sm font-bold text-white">Lanjut: {nextScenario.title} →</Link>}
          <Link href="/" className="rounded-xl border border-white/20 px-4 py-3 text-sm font-bold text-white">Kembali ke unit</Link>
        </div>
      )}
      {showNotes && lessonTopic && <DailyNotesModal topic={lessonTopic} onClose={() => setShowNotes(false)} />}
    </div>
  )
}
