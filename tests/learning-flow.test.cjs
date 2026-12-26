// Run with: npm test (no network, browser, or additional test dependency required).
require('./register.cjs')
const assert = require('node:assert/strict')
const { test } = require('node:test')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
// Authentication is unrelated to navigation; keep this test independent of request cookies.
require.cache[require.resolve('../lib/session.ts')] = { exports: { getUser: async () => null } }
const { SPEAKING_TOPICS } = require('../lib/arabic/data.ts')

test('unit heading links directly to a tutor conversation', () => {
  const Unit = require('../app/(app)/_components/UnitTimelineSection.tsx').default
  const html = renderToStaticMarkup(React.createElement(Unit, {
    unitNumber: 1, level: 'A1', topics: SPEAKING_TOPICS.filter(t => t.level === 'A1'),
    completedScores: new Map(),
    onOpenNotes() {},
  }))
  assert.ok(/<a[^>]+href="\/tutor\?[^" ]+"[^>]*>(?:(?!<\/a>)[\s\S])*Unit 1/.test(html),
    'Clicking Unit 1 must open its conversation, not an inert heading')
})

test('every lesson link resolves to its own topic, level and opening', async () => {
  const { CALL_SCENARIOS } = require('../lib/arabic/data.ts')
  const { lessonHref } = require('../lib/arabic/lessonScenarios.ts')
  const page = require('../app/(app)/tutor/page.tsx').default
  const { makeStarterMessage } = require('../app/(app)/tutor/_hooks/useVoiceCall.ts')
  assert.equal(new Set(CALL_SCENARIOS.map(s => s.id)).size, CALL_SCENARIOS.length)
  assert.equal(SPEAKING_TOPICS.length, 110)
  // Progres dicocokkan lewat id dan judul, jadi keduanya harus unik.
  assert.equal(new Set(SPEAKING_TOPICS.map(t => t.id)).size, 110)
  assert.equal(new Set(SPEAKING_TOPICS.map(t => t.title)).size, 110)
  for (const topic of SPEAKING_TOPICS) {
    const params = Object.fromEntries(new URL(lessonHref(topic.id), 'http://localhost').searchParams)
    const element = await page({ searchParams: Promise.resolve(params) })
    const scenario = CALL_SCENARIOS.find(s => s.id === element.props.initialScenarioId)
    assert.equal(scenario.topicId, topic.id)
    assert.equal(scenario.level, topic.level)
    assert.equal(element.props.initialMode, 'chat')
    assert.equal(makeStarterMessage(scenario, 'male').arabic, topic.arabPrompt)
  }
})

test('guided conversations have distinct questions through the full level target', () => {
  const { CALL_SCENARIOS } = require('../lib/arabic/data.ts')
  const { requiredTurns } = require('../lib/arabic/lessonScenarios.ts')
  const { buildLocalTutorReply } = require('../lib/arabic/localTutor.ts')
  for (const scenario of CALL_SCENARIOS.filter(s => s.topicId)) {
    const target = requiredTurns(scenario)
    assert.equal(scenario.conversation.length, target, scenario.id)
    const questions = [scenario.starterArabic]
    for (let turn = 0; turn < target - 1; turn++) {
      const reply = buildLocalTutorReply(scenario.id, turn, 'male')
      assert.ok(reply.arabic && reply.indonesian && reply.latin, scenario.id)
      questions.push(reply.arabic)
    }
    assert.equal(new Set(questions).size, target, `Repeated question in ${scenario.id}`)
    const ending = buildLocalTutorReply(scenario.id, target - 1, 'male')
    assert.match(ending.indonesian, /Terima kasih sudah berlatih/)
  }
})

test('chat completion is gated by the level target, not a fixed three turns', () => {
  const { CALL_SCENARIOS } = require('../lib/arabic/data.ts')
  const Chat = require('../app/(app)/tutor/_components/ChatMode.tsx').default
  const scenario = CALL_SCENARIOS.find(s => s.id === 'lesson-kritik-sinema')
  const render = turns => renderToStaticMarkup(React.createElement(Chat, {
    scenario, messages: [], pending: false, userTurnCount: turns, isCompleted: false, onComplete() {}, onSend() {},
  }))
  assert.ok(/<button[^>]*disabled=""[^>]*>Selesaikan latihan<\/button>/.test(render(3)))
  assert.ok(!/<button[^>]*disabled=""[^>]*>Selesaikan latihan<\/button>/.test(render(7)))
})

test('a direct independent practice link opens the selected exercise', () => {
  const Studio = require('../app/(app)/latihan/LatihanStudio.tsx').default
  const topic = SPEAKING_TOPICS.find(t => t.id === 'film-favorit')
  const html = renderToStaticMarkup(React.createElement(Studio, { initialTopicId: topic.id }))
  assert.ok(html.includes(topic.arabPrompt))
  assert.ok(html.includes('Kembali ke daftar topik'))
})

test('advanced scenario URL preserves the selected lesson', async () => {
  const page = require('../app/(app)/tutor/page.tsx').default
  const element = await page({ searchParams: Promise.resolve({ scenario: 'balaghah' }) })
  assert.equal(element.props.initialScenarioId, 'balaghah')
})

test('AI route receives the canonical case and difficulty for a lesson', async () => {
  const session = require('../lib/session.ts')
  const originalUser = session.getUser
  const originalFetch = global.fetch
  const originalKey = process.env.OPENAI_API_KEY
  let sent
  try {
    session.getUser = async () => ({ id: 'test-student', role: 'siswa' })
    process.env.OPENAI_API_KEY = 'test-only-placeholder'
    global.fetch = async (_url, options) => {
      sent = JSON.parse(options.body)
      return Response.json({ choices: [{ message: { content: JSON.stringify({
        arabic: 'مَا الدَّلِيلُ؟', latin: 'Mad-daliil?', indonesian: 'Apa buktinya?', tip: 'Berikan satu contoh.'
      }) } }] })
    }
    const { POST } = require('../app/api/tutor/route.ts')
    const response = await POST(new Request('http://localhost/api/tutor', {
      method: 'POST', body: JSON.stringify({ focus: 'lesson-kritik-sinema', structured: true,
        messages: [{ role: 'user', content: 'يَجِبُ مُرَاعَاةُ السِّيَاقِ.' }] }),
    }))
    assert.equal(response.status, 200)
    assert.match(sent.messages[0].content, /Level C1/)
    assert.match(sent.messages[0].content, /panelis festival film/)
    assert.match(sent.messages[0].content, /7 giliran/)
    assert.equal((await response.json()).indonesian, 'Apa buktinya?')
  } finally {
    session.getUser = originalUser
    global.fetch = originalFetch
    if (originalKey === undefined) delete process.env.OPENAI_API_KEY
    else process.env.OPENAI_API_KEY = originalKey
  }
})
