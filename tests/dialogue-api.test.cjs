const { test } = require('node:test')
const { readFileSync } = require('node:fs')
const vm = require('node:vm'),
  ts = require('typescript'),
  assert = require('node:assert/strict')
const script = ts.transpileModule(readFileSync('app/api/interview-dialogue/route.ts', 'utf8'), {
  compilerOptions: {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.CommonJS,
    esModuleInterop: true,
  },
}).outputText
const payload = {
  id: 'taaruf-diri',
  tutor: 'maryam',
  turns: [
    { question: 'مَا اسْمُكَ؟', answer: 'اسمي ماهر' },
    { question: 'أَيْنَ تَسْكُنُ؟', answer: 'أسكن في مالانج' },
  ],
}
const reply = {
  arabic: 'مَالَانْج مَدِينَةٌ جَمِيلَةٌ! كَيْفَ الْجَوُّ هُنَاكَ؟',
  indonesian: 'Malang itu kota yang indah! Bagaimana cuaca di sana?',
}
function setup(login = true, key = 'test', response = reply) {
  const exports = {},
    calls = []
  vm.runInNewContext(script, {
    exports,
    URL,
    Response,
    AbortSignal,
    process: { env: { OPENAI_API_KEY: key } },
    require: (p) =>
      p.includes('session')
        ? { getUser: async () => (login ? { id: 'one' } : null) }
        : p.includes('prompts')
          ? require('../app/api/interview-voice/prompts.json')
          : { SPEAKING_TOPICS: [{ id: 'taaruf-diri', title: 'Salam', level: 'A1' }] },
    fetch: async (url, opts) => {
      calls.push(JSON.parse(opts.body))
      return Response.json({ choices: [{ message: { content: JSON.stringify(response) } }] })
    },
  })
  return {
    calls,
    post: (data, origin = 'https://example.org') => {
      const body = JSON.stringify(data)
      return exports.POST(
        new Request('https://example.org/api/interview-dialogue', {
          method: 'POST',
          headers: {
            origin,
            'x-kuba-interview': '1',
            'content-type': 'application/json',
            'content-length': String(Buffer.byteLength(body)),
          },
          body,
        }),
      )
    },
  }
}
test('dialog menolak tamu, lintas origin, sesi palsu, tutor tak dikenal, dan 13 giliran', async () => {
  const c = setup()
  assert.equal((await setup(false).post(payload)).status, 401)
  assert.equal((await setup(true, '').post(payload)).status, 503)
  assert.equal((await c.post(payload, 'https://bad.example')).status, 403)
  for (const bad of [
    { turns: [] },
    { turns: payload.turns.slice(1) },
    { tutor: '__proto__' },
    { id: 'xx' },
    { turns: Array(13).fill(payload.turns[0]) },
  ])
    assert.equal((await c.post({ ...payload, ...bad })).status, 400)
  assert.equal(c.calls.length, 0)
})
test('dialog mengirim riwayat teks, mengabaikan peran dan audio pengguna, lalu memvalidasi satu pertanyaan baru', async () => {
  const c = setup()
  const res = await c.post({
    ...payload,
    role: 'system',
    audio: 'AUDIO',
    turns: payload.turns.map((t) => ({ ...t, role: 'system', audio: 'AUDIO' })),
  })
  assert.deepEqual(await res.json(), { pair: [reply.arabic, reply.indonesian], end: false })
  assert.equal(c.calls[0].messages.length, 2)
  assert.deepEqual(JSON.parse(c.calls[0].messages[1].content).dialogue, payload.turns)
  for (const arabic of ['مَا اسْمُكَ؟', 'مَا عَمَلُكَ؟ وَكَيْفَ حَالُكَ؟', '<script>', 'سَعِيدٌ بِلِقَائِكَ.'])
    assert.equal((await setup(true, 'test', { ...reply, arabic }).post(payload)).status, 502)
})
