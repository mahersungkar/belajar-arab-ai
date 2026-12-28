const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const production = fs.existsSync('public/kuba-extra/interview.js')
const root = production ? 'public/kuba-extra/' : 'dist/'
const read = (path) => fs.readFileSync(root + path, 'utf8')
const units = JSON.parse(read('curriculum.js').split(/ = /, 2)[1].trim().slice(0, -1))
const catalog = JSON.parse(
  read('speech/catalog.js')
    .replace(/^const KUBA_AUDIO = /, '')
    .trim()
    .slice(0, -1),
)
const actors = ['rasyid', 'faris', 'maryam']
const script = new vm.Script(read('review.js') + '\n' + read('interview.js'))
const paths = new Set()
const pairs = vm.runInNewContext(read('speech/dialogue.js') + ';KUBA_PAIRS', { KUBA_AUDIO: catalog })
for (const [arab, meaning] of Object.values(pairs)) {
  assert(meaning.trim())
  for (const t of actors) {
    const item = catalog[arab]
    assert(item[t].length === arab.split(/\s+/).length)
    assert(fs.statSync(root + 'speech/' + t + '/' + item.id + '.mp3').size > 1000)
  }
}
const engine = new vm.Script(
  read('review.js') + '\n' + read('conversation.js') + '\n' + read('interview.js'),
)
async function scenario(u, mode = 'guided') {
  const media = [],
    dom = {}
  function get(id) {
    return (dom[id] ??= {
      value: '',
      textContent: '',
      focus() {},
      querySelectorAll() {
        return []
      },
      scrollIntoView() {},
      setAttribute(k, v) {
        this[k] = v
      },
      pause() {},
      load() {},
      play() {
        return Promise.resolve()
      },
      removeAttribute() {},
      classList: { add() {}, remove() {} },
    })
  }
  class Clip {
    constructor() {
      media.push(this)
    }
    play() {
      this.currentTime = 0.5
      this.onplaying()
      return Promise.resolve()
    }
    pause() {
      this.paused = true
    }
    removeAttribute() {}
    load() {}
  }
  const ctx = vm.createContext({
    curriculum: units,
    KUBA_AUDIO: catalog,
    location: { pathname: '/interview.html', search: '?topic=' + u.id },
    window: { matchMedia: () => ({ matches: false }), addEventListener() {} },
    Audio: Clip,
    document: { getElementById: get, addEventListener() {} },
    requestAnimationFrame: () => 1,
    cancelAnimationFrame() {},
    setTimeout() {},
    clearTimeout() {},
    URLSearchParams,
    scrollTo() {},
  })

  ctx.KUBA_PAIRS = pairs
  ctx.AbortController = AbortController
  if (mode !== 'guided' && mode !== 'microphone') {
    ctx.location = { pathname: '/kuba-extra/interview.html', search: '?kuba=1&topic=' + u.id }
    get('liveAI').checked = true
    ctx.fetch = async (url, o) => {
      assert.equal(url, '/api/interview-dialogue')
      assert.equal(JSON.parse(o.body).turns.length, 1)
      return { ok: mode === 'ai', json: async () => ({ pair: pairs.malang }) }
    }
  }
  engine.runInContext(ctx)
  if (u.n === 1) {
    const guided = (answer) =>
      ctx.guidedReply(u, [{ question: u.questions[0][0], answer }], 'maryam').pair[0]
    assert.equal(guided('اسمي ماهر وأسكن في مالانج'), pairs.malang[0])
    assert.equal(guided('ما اسمك؟'), pairs.maryam[0])
    assert.equal(guided('أنا بخير وأنت؟'), pairs.fine[0])
    const tasks = []
    ctx.setTimeout = (fn, ms) => {
      if (ms === 480) tasks.push(fn)
    }
    let opened = 0
    const saved = ctx.record
    ctx.record = () => opened++
    get('handsFree').checked = true
    vm.runInContext('autoReturn=true;yourTurn(true)', ctx)
    tasks.pop()()
    assert.equal(opened, 1)
    vm.runInContext('autoReturn=true;yourTurn(true)', ctx)
    get('handsFree').checked = false
    tasks.pop()()
    assert.equal(opened, 1)
    ctx.record = saved
  }
  if (mode === 'microphone') {
    const timers = new Map()
    ctx.setTimeout = (fn, ms) => {
      timers.set(ms, fn)
      return ms
    }
    ctx.clearTimeout = (ms) => timers.delete(ms)
    ctx.setInterval = () => 1
    ctx.clearInterval = () => {}
    ctx.Blob = Blob
    ctx.URL = URL
    let opened = 0,
      closed = 0
    ctx.navigator = {
      mediaDevices: {
        async getUserMedia() {
          opened++
          return {
            getTracks: () => [
              {
                stop() {
                  closed++
                },
              },
            ],
          }
        },
      },
    }
    ctx.window.MediaRecorder = ctx.MediaRecorder = class {
      start() {
        this.state = 'recording'
      }
      stop() {
        this.state = 'inactive'
        this.ondataavailable({ data: new Blob(['sample'], { type: 'audio/webm' }) })
        this.onstop()
      }
    }
    ctx.window.SpeechRecognition = class {
      start() {
        this.onresult({ results: [Object.assign([{ transcript: 'أنا من مالانج' }], { isFinal: true })] })
      }
      stop() {
        this.onend()
      }
      abort() {}
    }
    get('handsFree').checked = true
    get('handsFree').onchange()
    await get('record').onclick()
    assert.equal(opened, 1)
    timers.get(1650)()
    assert.equal(get('arab').textContent, pairs.malang[0])
    assert.equal(opened, 1)
    assert(closed >= 1)
    media.at(-1).onended()
    timers.get(480)()
    await new Promise((resolve) => setImmediate(resolve))
    assert.equal(opened, 2)
    get('handsFree').checked = false
    get('handsFree').onchange()
    assert(get('editor').hidden === false)
    assert.equal(opened, 2)
    vm.runInContext('cleanup()', ctx)
    return
  }
  async function answer(text) {
    get('manual').onclick()
    get('reply').value = text
    await get('accept').onclick()
    return get('arab').textContent
  }
  if (mode !== 'guided' && mode !== 'microphone') {
    assert.equal(await answer('اسمي ماهر'), mode === 'ai' ? pairs.malang[0] : pairs.maher[0])
    return
  }
  if (u.n === 1) {
    assert.equal(await answer('اسمي ماهر'), pairs.maher[0])
    assert.equal(await answer('أنا أسكن في مالانج'), pairs.malang[0])
    assert.equal(await answer('الجو بارد'), pairs.cold[0])
    assert.equal(get('checkpoint').hidden, false)
    get('keepGoing').onclick()
    const repeat = await answer('لم أفهم')
    assert.equal(repeat, pairs.cold[0])
    assert.equal(media.at(-1).playbackRate, 0.82)
    await answer('أحب القهوة')
    get('correctLast').onclick()
    get('reply').value = 'أحب كرة القدم'
    await get('accept').onclick()
    assert.equal(get('arab').textContent, pairs.football[0])
    get('evaluate').onclick()
    assert(get('results').innerHTML.includes(pairs.malang[0]))
    assert(get('results').innerHTML.includes('أحب كرة القدم'))
    assert(!get('results').innerHTML.includes('أحب القهوة'))
  } else {
    const lines = new Set([get('arab').textContent])
    for (let i = 0; i < u.questions.length; i++) {
      const line = await answer(
        [
          'أنا من إندونيسيا',
          'أحب القراءة',
          'قرأت كتابا',
          'أحب السفر',
          'أعمل طبيبا',
          'لا أحب القهوة',
          'كرة القدم',
        ][i],
      )
      assert(!lines.has(line), line)
      lines.add(line)
      assert(media.at(-1).src.endsWith('.mp3'))
    }
    get('evaluate').onclick()
    assert.equal(get('results').hidden, false)
  }
  vm.runInContext('cleanup()', ctx)
}
;(async () => {
  for (const u of units) await scenario(u)
  await scenario(units[1], 'microphone')
  await scenario(units[0], 'ai')
  await scenario(units[0], 'fallback')
  console.log(
    'PASS 110 conversational units, ' +
      Object.keys(pairs).length +
      ' replies x 3 voices, corrections, repeats, context and simulated AI',
  )
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
