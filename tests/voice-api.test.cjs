const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs'),
  ts = require('typescript'),
  vm = require('node:vm')
const prompts = require('../app/api/interview-voice/prompts.json')
const js = ts.transpileModule(fs.readFileSync('app/api/interview-voice/route.ts', 'utf8'), {
  compilerOptions: {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.CommonJS,
    esModuleInterop: true,
  },
}).outputText
const payload = { topic: 'taaruf-diri', index: 0, tutor: 'rasyid' }
const run = (user = true, enabled = true) => {
  const exports = {},
    calls = []
  const context = {
    exports,
    process: { env: enabled ? { AZURE_SPEECH_KEY: 'test-only', AZURE_SPEECH_REGION: 'example' } : {} },
    URL,
    Response,
    AbortSignal,
    require: (id) =>
      id === '@/lib/session' ? { getUser: async () => (user ? { id: 'example' } : null) } : prompts,
    fetch: async (path, opts) => {
      calls.push({ path, body: opts.body })
      return new Response('fake-audio')
    },
  }
  vm.runInNewContext(js, context)
  return {
    post: async (data, origin = 'https://example.org') => {
      const body = JSON.stringify(data)
      const req = new Request('https://example.org/api/interview-voice', {
        method: 'POST',
        headers: {
          origin,
          'X-Kuba-Interview': '1',
          'content-type': 'application/json',
          'content-length': String(Buffer.byteLength(body)),
        },
        body,
      })
      return exports.POST(req)
    },
    calls,
  }
}
test('suara tutor memerlukan sesi, konfigurasi, origin sama, dan pertanyaan terdaftar', async () => {
  const client = run()
  assert.equal((await run(false).post(payload)).status, 401)
  assert.equal((await run(true, false).post(payload)).status, 503)
  assert.equal((await client.post(payload, 'https://invalid.example')).status, 403)
  for (const bad of [
    { tutor: '__proto__' },
    { topic: 'toString' },
    { index: -1 },
    { index: 7 },
    { index: 0.2 },
    { topic: 'teks bebas' },
  ])
    assert.equal((await client.post({ ...payload, ...bad })).status, 400)
  assert.equal(client.calls.length, 0)
})
test('tiga suara neural memakai teks kurikulum tanpa mengirim jawaban murid', async () => {
  const client = run()
  for (const [tutor, voice] of Object.entries({
    rasyid: 'ar-SA-HamedNeural',
    faris: 'ar-KW-FahedNeural',
    maryam: 'ar-SA-ZariyahNeural',
  })) {
    const response = await client.post({ ...payload, tutor, answer: 'private' })
    assert.equal(response.status, 200)
    assert.equal(response.headers.get('content-type'), 'audio/mpeg')
    const { body } = client.calls.at(-1)
    assert(body.includes(voice) && body.includes(prompts[payload.topic][0]))
    assert(!body.includes('private'))
  }
})
