const vm = require('node:vm'),
  fs = require('node:fs'),
  assert = require('node:assert/strict')
const base = fs.existsSync('public/kuba-extra/interview.js') ? 'public/kuba-extra/' : 'dist/'
const read = (file) => fs.readFileSync(base + file, 'utf8')
const curriculum = JSON.parse(
  read('curriculum.js')
    .replace(/^const curriculum = /, '')
    .trim()
    .slice(0, -1),
)
const code = new vm.Script(read('review.js') + '\n' + read('interview.js'))
async function run(unit, store = new Map(), resume = false) {
  let el = {},
    stopped = false
  const get = (id) =>
    (el[id] ??= {
      id,
      value: '',
      hidden: false,
      innerHTML: '',
      textContent: '',
      classList: { add() {}, remove() {} },
      setAttribute(k, v) {
        this[k] = v
      },
      pause() {
        this.paused = true
      },
      play() {
        this.paused = false
        return Promise.resolve()
      },
      load() {},
      removeAttribute() {},
      scrollIntoView() {},
      focus() {},
      querySelectorAll() {
        return []
      },
    })
  class MockRecorder {
    start() {
      this.state = 'recording'
    }
    stop() {
      this.state = 'inactive'
      this.ondataavailable({ data: new Blob(['sample'], { type: 'audio/webm' }) })
      this.onstop()
    }
    get mimeType() {
      return 'audio/webm'
    }
  }
  class MockRecognition {
    start() {
      this.onresult({ results: [[{ transcript: 'اسمي حسن' }]] })
    }
    abort() {}
    stop() {
      this.onend()
    }
  }
  const stock = ['Hamed', 'Fahed', 'Zariyah'].map((name, i) => ({
    name: 'Microsoft ' + name + ' Neural',
    lang: i === 1 ? 'ar-KW' : 'ar-SA',
  }))
  let latest
  const speechSynthesis = {
    getVoices: () => [{ name: 'eSpeak', lang: 'ar-SA' }, { name: 'English', lang: 'en-US' }, ...stock],
    cancel() {},
    speak: (msg) => {
      latest = msg
      msg.onstart()
    },
  }
  const ctx = vm.createContext({
    curriculum,
    localStorage: {
      getItem: (k) => store.get(k) ?? null,
      setItem: (k, v) => store.set(k, v),
      removeItem: (k) => store.delete(k),
    },
    location: { search: '?topic=' + unit.id, pathname: '/interview.html' },
    document: { getElementById: get, addEventListener() {} },
    window: {
      speechSynthesis,
      SpeechSynthesisUtterance: class {},
      MediaRecorder: MockRecorder,
      SpeechRecognition: MockRecognition,
      matchMedia: () => ({ matches: false }),
      addEventListener() {},
    },
    SpeechSynthesisUtterance: class {},
    navigator: {
      mediaDevices: {
        getUserMedia: async () => ({
          getTracks: () => [
            {
              stop() {
                stopped = true
              },
            },
          ],
        }),
      },
    },
    MediaRecorder: MockRecorder,
    URL,
    Blob,
    URLSearchParams,
    setTimeout() {},
    clearTimeout() {},
    setInterval() {},
    clearInterval() {},
    scrollTo() {},
  })
  code.runInContext(ctx)
  if (resume) {
    assert.equal(get('arab').textContent, unit.questions[1][0])
    assert.equal(get('number').textContent, '2 / ' + unit.questions.length)
    return
  }
  const cast = ['rasyid', 'faris', 'maryam']
  const initial = (unit.n - 1) % 3
  assert.equal(get('teacher').textContent.toLowerCase().split(' ')[0], cast[initial])
  assert.equal(latest.voice, stock[initial])
  for (const n of [1, 2, 3]) {
    let old = latest
    const i = (initial + n) % 3
    get(cast[i]).onclick()
    old.onend()
    assert.equal(latest.voice, stock[i])
    assert.equal(latest.pitch, 1)
    assert.equal(get('stage')['data-phase'], 'ask')
    assert.equal(get('tutor').src, 'cast/' + cast[i] + '-ask.mp4')
    assert.equal(get('tutor').paused, false)
    assert.equal(get('listener').paused, true)
  }
  latest.onend()
  assert.equal(get('stage')['data-phase'], 'listen')
  assert.equal(get('listener').paused, false)
  get('motion').onclick()
  assert.equal(get('listener').paused, true)
  get('motion').onclick()
  get('pace').value = 'slow'
  get('pace').onchange()
  assert.equal(latest.rate, 0.82)
  for (const [i, [arab]] of unit.questions.entries()) {
    assert.equal(get('arab').textContent, arab)
    if (i === 0) {
      await get('record').onclick()
      assert(get('maryam').disabled)
      assert.equal(get('stage')['data-phase'], 'listen')
      latest.onstart()
      assert.equal(get('stage')['data-phase'], 'listen')
      await get('record').onclick()
      assert.equal(get('stage')['data-phase'], 'rest')
      assert(!get('maryam').disabled)
      assert.equal(get('reply').value, 'اسمي حسن')
      assert(get('player').src.startsWith('blob:'))
      assert(stopped)
    } else get('manual').onclick()
    get('reply').value = 'أنا من إندونيسيا <script>'
    get('accept').onclick()
    if (i === 0) await run(unit, new Map(store), true)
  }
  assert.equal(store.size, 0, 'finished interview clears saved progress')
  assert.equal(get('results').hidden, false)
  assert(!get('results').innerHTML.includes('<script>'))
  assert.equal(get('results').innerHTML.split('<article>').length - 1, unit.questions.length)
  vm.runInContext('cleanup()', ctx)
}
;(async () => {
  for (const u of curriculum) await run(u)
  console.log(
    'PASS: 110 interviews, 550 prompts, 3 tutors, gesture states, stock voice selection, simulated recording, recognition, editing and review',
  )
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
