'use strict'
const el = (id) => document.getElementById(id)
const params = new URLSearchParams(location.search)
const unit = curriculum.find((v) => v.id === params.get('topic')) || curriculum[0]
const integrated = location.pathname.startsWith('/kuba-extra/') && params.get('kuba') === '1'
const answers = Array(unit.questions.length).fill(null)
const synth = window.speechSynthesis
let idx = 0,
  recording = null,
  seq = 0,
  draft = null,
  speaking = null,
  sending = null,
  completed = false
let moving = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
const escapeHTML = (t) =>
  String(t)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const ar = (t, cl = '') => '<p dir="rtl" lang="ar" class="' + cl + '">' + escapeHTML(t) + '</p>'
const note = (t) => {
  el('notice').textContent = t
}
const statusText = (t) => {
  el('status').textContent = t
}
function dispose(row) {
  if (row?.url) URL.revokeObjectURL(row.url)
}
// The app uses only stock voices offered by the device or enabled on KUBA.
const tutors = [
  { id: 'rasyid', name: 'Rasyid', locale: 'ar-SA', match: /hamed|ham(e|i)d|majed|maged/i },
  { id: 'faris', name: 'Faris', locale: 'ar-KW', match: /fahed|fahad|hamdan|abdullah|naayf/i },
  {
    id: 'maryam',
    name: 'Maryam',
    locale: 'ar-SA',
    match:
      /zariyah|zariya|laila|salma|fatima|hoda|mariam|mouna|sana|amira|noura|tarikah|zeina|nayla|female/i,
  },
]
let teacher = tutors[(unit.n - 1) % 3],
  phase = 'rest',
  timer,
  disposed = false
const clips = { ask: el('tutor'), listen: el('listener') }
const audioCache = new Map()
let cloud = integrated
const menu = el('voiceChoice')
function motion(next = phase) {
  phase = next
  el('stage').setAttribute('data-phase', phase)
  el('motion').textContent = moving ? 'Ⅱ' : '▶'
  el('motion').setAttribute('aria-label', moving ? 'Jeda animasi' : 'Putar animasi')
  for (const [mode, clip] of Object.entries(clips)) {
    if (mode !== phase || !moving) {
      clip.pause()
      continue
    }
    clip.play().catch(() => {
      if (phase === mode && moving && clip.error) {
        el('stage').setAttribute('data-phase', 'rest')
        note('Animasi gagal dimuat. Latihan tetap bisa dilanjutkan.')
      }
    })
  }
}
function setTutor(t) {
  teacher = t
  el('stage').setAttribute('data-tutor', t.id)
  el('portrait').src = 'cast/' + t.id + '-rest.jpg'
  el('teacher').textContent = t.name + ' · Tutor 3D'
  for (const [mode, clip] of Object.entries(clips)) {
    clip.src = 'cast/' + t.id + '-' + mode + '.mp4'
    clip.poster = 'cast/' + t.id + (mode === 'ask' ? '-card.jpg' : '-rest.jpg')
    clip.muted = true
    clip.load()
  }
  tutors.forEach((a) => el(a.id).setAttribute('aria-pressed', String(t === a)))
  motion('rest')
}
function lockControls(locked) {
  el('correctLast').disabled = locked || reviewOnly
  for (const id of ['instant', 'liveAI']) el(id).disabled = locked
  for (const t of tutors) el(t.id).disabled = locked
  menu.disabled = locked
  el('pace').disabled = locked
}
function deviceVoices() {
  return (synth?.getVoices() || []).filter(
    (v) => /^ar([-_]|$)/i.test(v.lang) && !/espeak|mbrola|festival/i.test(v.name),
  )
}
function keyFor(v) {
  return v.voiceURI || v.name || v.lang
}
function rank(v) {
  const lang = v.lang.replace('_', '-').toUpperCase(),
    name = v.name || ''
  const suitable = teacher.match.test(name)
  const female = tutors[2].match.test(name)
  const male =
    /hamed|fahed|majed|maged|fahad|hamdan|abdullah|naayf|tarik|omar|shakir|saleh|jabal|bassel|jamal|\bmale\b/i.test(
      name,
    )
  const clash = teacher.id === 'maryam' ? male : female
  return (
    (suitable ? 55 : clash ? -80 : 0) +
    (/natural|neural|premium|enhanced|google|طبيعي/i.test(name) ? 45 : 0) +
    (lang === teacher.locale.toUpperCase() ? 22 : /^AR-(SA|KW|AE|QA|OM|BH)$/.test(lang) ? 12 : 0) +
    (v.localService === false ? 8 : 0)
  )
}
function refreshMenu() {
  const old = menu.value,
    voices = deviceVoices()
  menu.innerHTML =
    '<option value="">Suara tutor KUBA (MP3)</option>' +
    voices
      .map(
        (v) =>
          '<option value="' +
          escapeHTML(keyFor(v)) +
          '">' +
          escapeHTML(v.name || v.lang) +
          ' · ' +
          escapeHTML(v.lang) +
          '</option>',
      )
      .join('')
  menu.value = voices.some((v) => keyFor(v) === old) ? old : ''
}
let words = [],
  activeWord = -1
function renderSubtitle(line) {
  const container = el('arab')
  container.textContent = line
  words = []
  if (!document.createElement) return
  container.textContent = ''
  for (const word of line.split(/\s+/)) {
    if (words.length) container.append(' ')
    const span = document.createElement('span')
    span.textContent = word
    container.append(span)
    words.push(span)
  }
}
function resetWords() {
  if (activeWord >= 0) words[activeWord]?.classList.remove('spoken')
  activeWord = -1
}
function paintWord(times, ms) {
  let n = times.length - 1
  while (n >= 0 && ms < times[n]) n--
  if (n === activeWord) return
  resetWords()
  activeWord = n
  if (n >= 0) words[n]?.classList.add('spoken')
}
function pauseVoice() {
  clearTimeout(handsTimer)
  clearTimeout(timer)
  const prev = speaking
  speaking = null
  prev?.controller?.abort()
  if (prev?.frame) cancelAnimationFrame(prev.frame)
  if (prev?.node) {
    prev.node.onended = null
    try {
      prev.node.stop()
    } catch {}
    prev.node.disconnect()
  }
  resetWords()
  if (prev?.audio) {
    prev.audio.onwaiting = prev.audio.onplaying = prev.audio.onerror = prev.audio.onended = null
    prev.audio.pause()
    prev.audio.removeAttribute('src')
    prev.audio.load()
  }
  if (prev?.msg) synth?.cancel()
  if (prev) statusText(draft ? 'Periksa jawaban' : 'Giliranmu')
  el('listen').textContent = 'Dengarkan'
  el('listen').setAttribute('aria-pressed', 'false')
  motion('rest')
}
function yourTurn(natural = false) {
  pauseVoice()
  motion(draft || (pendingEnd && activePair) ? 'rest' : 'listen')
  statusText(pendingEnd && activePair ? 'Sampai jumpa' : draft ? 'Periksa jawaban' : 'Giliranmu')
  if (
    natural &&
    autoReturn &&
    el('handsFree').checked &&
    !activePair &&
    !draft &&
    !reviewOnly &&
    !recording
  ) {
    const serial = seq
    handsTimer = setTimeout(() => {
      if (
        seq === serial &&
        autoReturn &&
        el('handsFree').checked &&
        !document.hidden &&
        !el('confirm').open &&
        !speaking &&
        !waiting &&
        !recording &&
        !disposed &&
        !draft &&
        !el('session').hidden
      )
        record()
    }, 480)
    return
  }
  autoReturn = false
}
function listen() {
  if (recording || waiting || disposed || el('session').hidden) return
  if (speaking?.silent) pauseVoice()
  if (speaking) return yourTurn()
  el('player').pause()
  note('')
  el('voiceInfo').textContent = ''
  const job = (speaking = {})
  const current = () => job === speaking && !disposed
  const slow = slowOnce || el('pace').value === 'slow'
  slowOnce = false
  el('listen').textContent = 'Hentikan'
  el('listen').setAttribute('aria-pressed', 'true')
  statusText('Menyiapkan suara…')
  motion('rest')
  const started = () => {
    if (!current()) return
    clearTimeout(timer)
    statusText(teacher.name + (pendingEnd && activePair ? ' menanggapi' : ' bertanya'))
    motion('ask')
  }
  const ended = () => {
    if (current()) yourTurn(!job.silent)
  }
  const problem = (text) => {
    if (!current()) return
    pauseVoice()
    statusText('Baca pertanyaan')
    el('voiceInfo').textContent = text
  }
  function local() {
    if (!current()) return
    const voices = deviceVoices().sort((a, b) => rank(b) - rank(a))
    const voice = voices.find((v) => keyFor(v) === menu.value) || voices[0]
    if (!voice || !window.SpeechSynthesisUtterance) {
      if (!job.waited && synth) {
        job.waited = true
        job.ready = local
        timer = setTimeout(local, 1100)
        return
      }
      el('voiceInfo').textContent = 'Audio belum termuat. Periksa koneksi dan ketuk Dengarkan.'
      statusText('Baca pertanyaan')
      motion('ask')
      el('listen').textContent = 'Dengarkan'
      el('listen').setAttribute('aria-pressed', 'false')
      job.silent = true
      timer = setTimeout(ended, Math.max(3600, getPair()[0].split(/\s+/).length * 630))
      return
    }
    clearTimeout(timer)
    job.ready = null
    job.silent = false
    const msg = (job.msg = new SpeechSynthesisUtterance(getPair()[0]))
    msg.lang = voice.lang
    msg.voice = voice
    msg.rate = slow ? 0.82 : unit.level === 'A1' ? 0.94 : 1
    msg.pitch = 1
    el('voiceInfo').textContent = (voice.name || 'Suara perangkat') + ' · ' + voice.lang
    msg.onstart = started
    msg.onend = ended
    msg.onerror = () => problem('Ketuk Dengarkan atau pilih suara Arab lain di pengaturan suara.')
    timer = setTimeout(() => problem('Suara belum diputar. Ketuk Dengarkan untuk mencoba lagi.'), 6000)
    try {
      synth.speak(msg)
    } catch {
      msg.onerror()
    }
  }
  async function server() {
    const key = teacher.id + '-' + idx
    try {
      let url = audioCache.get(key)
      if (!url) {
        job.controller = new AbortController()
        timer = setTimeout(() => job.controller.abort(), 6500)
        const response = await fetch('/api/interview-voice', {
          method: 'POST',
          signal: job.controller.signal,
          headers: { 'X-Kuba-Interview': '1', 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic: unit.id, index: idx, tutor: teacher.id }),
        })
        if (!current()) return
        if (!response.ok || !response.headers.get('content-type')?.startsWith('audio/')) {
          if ([401, 403, 404, 503].includes(response.status)) cloud = false
          throw Error()
        }
        const blob = await response.blob()
        if (!current()) return
        url = URL.createObjectURL(blob)
        audioCache.set(key, url)
      }
      clearTimeout(timer)
      const a = (job.audio = new Audio(url))
      a.playbackRate = slow ? 0.85 : 1
      a.onplaying = started
      a.onended = ended
      a.onerror = () => problem('Audio tidak dapat diputar. Pilih suara perangkat.')
      el('voiceInfo').textContent = 'Suara Arab neural · ' + teacher.locale
      await a.play()
    } catch (err) {
      if (!current()) return
      clearTimeout(timer)
      if (err.name === 'NotAllowedError') return problem('Tekan Dengarkan untuk memutar suara tutor.')
      local()
    }
  }
  // Use the same MP3 and word boundaries on every platform. Only the current question downloads.
  function playPackaged(track) {
    const voice = teacher.id
    const src = track.url || 'speech/' + voice + '/' + track.id + '.mp3'
    const timings = track[voice]
    const audio = (job.audio = new Audio())
    let viaContext = false,
      failed = false
    const tick = () => {
      if (!current() || failed) return
      const seconds = viaContext ? job.ctx.currentTime - job.startTime : audio.currentTime
      paintWord(timings, seconds * 1000)
      job.frame = requestAnimationFrame(tick)
    }
    const begin = () => {
      if (!current() || failed) return
      started()
      if (!job.frame) tick()
    }
    const fail = () => {
      if (!current() || failed) return
      failed = true
      clearTimeout(timer)
      audio.onended = audio.onplaying = audio.onerror = null
      audio.pause()
      if (job.frame) cancelAnimationFrame(job.frame)
      resetWords()
      motion('rest')
      if (cloud && getPair()[0] === unit.questions[idx]?.[0]) server()
      else if (deviceVoices().length) local()
      else problem('Audio belum termuat. Periksa koneksi, lalu tekan Dengarkan.')
    }
    // A same-origin dashboard may activate Web Audio when the student taps Wawancara 3D.
    async function gestureFallback() {
      if (!current() || failed || viaContext) return
      try {
        const ctx = window.frameElement?.kubaContext
        if (!ctx || ctx.state !== 'running' || slow) throw Error()
        viaContext = true
        audio.onended = audio.onplaying = audio.onerror = null
        job.controller = new AbortController()
        const result = await fetch(src, { signal: job.controller.signal })
        if (!result.ok) throw Error()
        const decoded = await ctx.decodeAudioData(await result.arrayBuffer())
        if (!current() || failed || ctx.state !== 'running') throw Error()
        job.ctx = ctx
        const node = (job.node = ctx.createBufferSource())
        node.buffer = decoded
        node.connect(ctx.destination)
        node.onended = ended
        job.startTime = ctx.currentTime
        node.start()
        begin()
      } catch {
        if (current() && !failed) problem('Tekan Dengarkan untuk memulai suara tutor.')
      }
    }
    audio.onended = ended
    audio.onplaying = begin
    audio.onerror = fail
    audio.onwaiting = () => {
      if (current() && !failed) {
        motion('rest')
        statusText('Memuat audio…')
      }
    }
    audio.preload = 'auto'
    audio.src = src
    audio.playbackRate = slow ? 0.82 : 1
    audio.preservesPitch = true
    statusText('Memuat audio…')
    timer = setTimeout(fail, 12000)
    try {
      audio.play()?.catch((err) => {
        if (!current() || failed) return
        if (err.name === 'NotAllowedError') gestureFallback()
        else fail()
      })
    } catch {
      fail()
    }
  }
  const track = typeof KUBA_AUDIO !== 'undefined' ? KUBA_AUDIO[getPair()[0]] : null
  if (!menu.value && track?.[teacher.id] && typeof Audio !== 'undefined') return playPackaged(track)
  if (
    dialogMode &&
    !menu.value &&
    !track?.[teacher.id] &&
    integrated &&
    typeof dynamicSpeech === 'function'
  ) {
    statusText('Menyiapkan suara AI…')
    const line = getPair()[0]
    dynamicSpeech(line, teacher.id)
      .then((generated) => {
        if (current()) playPackaged(generated)
      })
      .catch(() => {
        if (current()) {
          if (deviceVoices().length) local()
          else problem('Suara AI belum dapat dimuat. Tekan Dengarkan untuk mencoba lagi.')
        }
      })
    return
  }
  if (cloud && !menu.value && getPair()[0] === unit.questions[idx]?.[0]) return server()
  local()
}
for (const t of tutors)
  el(t.id).onclick = () => {
    if (waiting || recording || teacher === t) return
    autoReturn = false
    pauseVoice()
    setTutor(t)
    menu.value = ''
    listen()
  }
menu.onchange = el('pace').onchange = () => {
  if (recording || waiting) return
  autoReturn = false
  pauseVoice()
  listen()
}
synth?.addEventListener?.('voiceschanged', () => {
  refreshMenu()
  if (deviceVoices().length) speaking?.ready?.()
})
refreshMenu()
setTutor(teacher)
let handsTimer,
  autoReturn = false
const dialogMode = typeof KUBA_PAIRS !== 'undefined'
const prompts = unit.questions.map((pair) => [...pair])
const target = answers.length
let waiting = false,
  reviewOnly = false,
  pendingEnd = false,
  activePair = null,
  slowOnce = false
const getPair = () => activePair || prompts[idx]
function transcriptTurns() {
  return answers.flatMap((a, i) =>
    a ? [{ question: prompts[i][0], answer: a.text, pair: prompts[i] }] : [],
  )
}
function paintHistory() {
  const list = transcriptTurns()
  el('history').hidden = !list.length
  el('summaryLine').textContent = 'Riwayat obrolan · ' + list.length + ' jawaban'
  el('historyRows').innerHTML = list
    .map(
      (t, i) =>
        '<div class="tutorBubble"><small>' +
        escapeHTML(answers[i].teacher) +
        '</small>' +
        ar(t.question) +
        '<small>' +
        escapeHTML(t.pair[1]) +
        '</small></div><div class="studentBubble"><small>Kamu</small>' +
        ar(t.answer) +
        '</div>',
    )
    .join('')
  el('history').open = false
}
function setBusy(busy) {
  waiting = busy
  lockControls(busy)
  el('listen').disabled = busy
  el('liveAI').disabled = busy
  el('waiting').hidden = !busy
  if (busy) {
    el('editor').hidden = el('recordControls').hidden = true
    statusText(teacher.name + ' menanggapi…')
    scrollTo(0, 0)
  }
}
// Progress survives leaving the page. Text only: recordings are never stored.
const saveKey = 'kuba-interview:' + unit.id
function saveProgress() {
  if (reviewOnly) return
  try {
    if (!answers.some(Boolean)) return localStorage.removeItem(saveKey)
    localStorage.setItem(
      saveKey,
      JSON.stringify({
        v: 1,
        tutor: teacher.id,
        answers: answers.map(
          (a) => a && { text: a.text, teacher: a.teacher, seconds: a.seconds, source: a.source },
        ),
        prompts,
        pending: activePair,
        end: pendingEnd,
      }),
    )
  } catch {}
}
function clearProgress() {
  try {
    localStorage.removeItem(saveKey)
  } catch {}
}
function loadProgress() {
  try {
    const data = JSON.parse(localStorage.getItem(saveKey))
    const isPair = (p) => Array.isArray(p) && p.length >= 2 && p.slice(0, 2).every((v) => typeof v === 'string')
    if (
      data?.v === 1 &&
      data.answers.length >= target &&
      data.answers.length <= 12 &&
      data.answers.some(Boolean) &&
      data.answers.every((a) => !a || typeof a.text === 'string') &&
      data.prompts.every(isPair) &&
      data.answers.every((a, i) => !a || data.prompts[i]) &&
      data.prompts[0][0] === unit.questions[0][0] &&
      (!data.pending || isPair(data.pending))
    )
      return data
  } catch {}
  return null
}
function start() {
  const data = loadProgress()
  if (!data) return showQuestion(0)
  answers.length = data.answers.length
  data.answers.forEach((a, i) => (answers[i] = a))
  prompts.splice(0, prompts.length, ...data.prompts)
  const saved = tutors.find((t) => t.id === data.tutor)
  if (saved) setTutor(saved)
  if (dialogMode) paintHistory()
  const next = answers.findIndex((a) => !a)
  if (data.pending && next < 0) {
    el('session').hidden = false
    el('results').hidden = true
    el('unit').textContent = 'Unit ' + unit.n + ' · ' + unit.level
    el('subject').textContent = unit.title
    el('progress').max = answers.length
    return showResponse(data.pending, data.end)
  }
  if (next >= 0 && prompts[next]) return showQuestion(next)
  report()
}
function showResponse(pair, end = false) {
  activePair = pair
  pendingEnd = end
  el('editor').hidden = true
  el('recordControls').hidden = true
  el('checkpoint').hidden = false
  el('keepGoing').hidden = end
  el('evaluate').textContent = answers.length >= target ? 'Lihat evaluasi' : 'Lihat ringkasan'
  el('progress').value = answers.length
  el('number').textContent = answers.length + ' / ' + answers.length
  renderSubtitle(pair[0])
  el('meaning').textContent = pair[1]
  el('settings').open = false
  scrollTo(0, 0)
  saveProgress()
  listen()
}
function rewind() {
  pauseVoice()
  if (activePair) {
    activePair = null
    el('checkpoint').hidden = true
  }
  const latest = answers.findLastIndex(Boolean)
  if (latest < 0) return
  const row = answers[latest]
  answers[latest] = null
  showQuestion(latest, false)
  paintHistory()
  edit(row)
  el('reply').focus()
}
async function respond() {
  const turns = transcriptTurns()
  const version = ++seq
  el('player').pause()
  pauseVoice()
  note('')
  setBusy(true)
  paintHistory()
  const guided = guidedReply(unit, turns, teacher.id)
  let reply = guided
  const useAI = integrated && el('liveAI').checked && !guided.repeat && (!guided.end || turns.length === 12)
  let fallback = false
  if (useAI) {
    const controller = (sending = new AbortController())
    const timeout = setTimeout(() => controller.abort(), 14000)
    try {
      const response = await fetch('/api/interview-dialogue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Kuba-Interview': '1' },
        signal: controller.signal,
        body: JSON.stringify({
          id: unit.id,
          tutor: teacher.id,
          turns: turns.map(({ question, answer }) => ({ question, answer })),
        }),
      })
      if (!response.ok) throw Error()
      const data = await response.json()
      if (
        !Array.isArray(data.pair) ||
        data.pair.length !== 2 ||
        !data.pair.every((v) => typeof v === 'string' && v.trim())
      )
        throw Error()
      reply = data
    } catch {
      fallback = true
    } finally {
      clearTimeout(timeout)
    }
  }
  if (disposed || version !== seq) return
  if (el('confirm').open || document.hidden) {
    setBusy(false)
    rewind()
    return
  }
  setBusy(false)
  el('dialogMode').textContent = fallback
    ? 'AI tidak tersedia · Respons terpandu'
    : useAI
      ? 'Obrolan AI'
      : 'Obrolan terpandu'
  if (reply.repeat) {
    const row = answers[idx]
    answers[idx] = null
    dispose(row)
    paintHistory()
    slowOnce = true
    showQuestion(idx)
    note('Tutor mengulang pertanyaan lebih pelan. Silakan jawab kembali.')
    return
  }
  if (answers.every(Boolean) || reply.end) {
    if (reply.end) answers.length = turns.length
    showResponse(reply.pair, reply.end || answers.length >= 12)
  } else {
    prompts[idx + 1] = reply.pair
    showQuestion(idx + 1)
  }
}
if (dialogMode) {
  el('handsFree').onchange = () => {
    const active = el('handsFree').checked
    el('freeNote').hidden = !active
    if (active) el('instant').checked = true
    else {
      clearTimeout(handsTimer)
      autoReturn = false
      if (recording) {
        recording.send = false
        stopRecording()
      }
    }
  }
  el('instant').onchange = () => {
    if (!el('instant').checked) {
      el('handsFree').checked = false
      el('freeNote').hidden = true
      autoReturn = false
      clearTimeout(handsTimer)
    }
  }
  el('dialogTools').hidden = false
  el('aiOption').hidden = !integrated
  el('liveAI').onchange = () => {
    el('dialogMode').textContent = el('liveAI').checked ? 'Obrolan AI' : 'Obrolan terpandu'
    if (el('liveAI').checked && typeof warmSpeech === 'function') warmSpeech()
    else if (!speaking && typeof stopDynamicSpeech === 'function') stopDynamicSpeech()
  }
  el('correctLast').onclick = rewind
  el('evaluate').onclick = () => {
    reviewOnly = true
    report()
  }
  el('keepGoing').onclick = () => {
    if (!activePair || pendingEnd || answers.length >= 12) return
    const next = answers.length
    prompts[next] = activePair
    activePair = null
    answers.push(null)
    el('checkpoint').hidden = true
    showQuestion(next, false)
    yourTurn()
  }
}

function showQuestion(n, auto = true) {
  activePair = null
  el('checkpoint').hidden = true
  el('correctLast').disabled = reviewOnly
  seq++
  pauseVoice()
  sending?.abort()
  if (draft && draft !== answers[idx]) dispose(draft)
  draft = null
  idx = n
  el('session').hidden = false
  el('results').hidden = true
  el('unit').textContent = 'Unit ' + unit.n + ' · ' + unit.level
  el('progress').max = answers.length
  el('progress').value = n + 1
  el('number').textContent = n + 1 + ' / ' + answers.length
  el('subject').textContent = unit.title
  renderSubtitle(prompts[n][0])
  el('meaning').textContent = prompts[n][1]
  el('voiceInfo').textContent = ''
  el('settings').open = false
  el('editor').hidden = true
  el('recordControls').hidden = false
  el('player').removeAttribute('src')
  el('player').load()
  el('accept').textContent = reviewOnly
    ? 'Simpan jawaban'
    : dialogMode
      ? 'Kirim jawaban'
      : answers.every((a, k) => k === n || a)
        ? 'Lihat evaluasi'
        : 'Berikutnya'
  el('manual').textContent = answers[n] ? 'Gunakan jawaban sebelumnya' : 'Ketik jawaban'
  el('manual').hidden = false
  note('')
  statusText('Siap bertanya')
  scrollTo(0, 0)
  motion()
  saveProgress()
  if (auto) listen()
}
function edit(row) {
  autoReturn = false
  note('')
  pauseVoice()
  draft = row
  statusText('Periksa jawaban')
  el('editor').hidden = false
  el('recordControls').hidden = true
  el('player').hidden = !row.url
  if (row.url) el('player').src = row.url
  el('reply').value = row.text
  el('source').textContent = row.source
  el('transcribe').hidden = !(integrated && row.blob)
  el('editor').scrollIntoView({ block: 'nearest' })
}
function stopTracks(r) {
  r.stream?.getTracks().forEach((t) => t.stop())
  clearTimeout(r.silence)
  clearInterval(r.clock)
}
function release(r) {
  stopTracks(r)
  clearTimeout(r.timeout)
  try {
    r.recognition?.abort()
  } catch {}
  if (r.mic?.state === 'recording') r.mic.stop()
}
function resetRecord() {
  lockControls(false)
  el('record').disabled = false
  el('recordLabel').textContent = 'Rekam jawaban'
  el('record').classList.remove('live')
  el('manual').hidden = false
  el('listen').disabled = false
}
function finishRecord(r) {
  if (recording !== r || !r.audioDone || !r.textDone) return
  recording = null
  release(r)
  resetRecord()
  const blob = r.parts.length ? new Blob(r.parts, { type: r.mic.mimeType || r.parts[0].type }) : null
  const text = r.text.slice(0, 1200).trim()
  const row = {
    blob,
    url: blob ? URL.createObjectURL(blob) : null,
    seconds: r.seconds,
    text,
    source: text
      ? 'Transkrip otomatis dari browser. Perbaiki jika ada kata yang keliru.'
      : 'Transkrip belum tersedia. Dengarkan rekaman dan ketik jawaban Arab di atas.',
  }
  if (!blob) row.source = 'Rekaman tidak tersedia. Ulangi atau ketik jawaban.'
  edit(row)
  if (
    dialogMode &&
    !reviewOnly &&
    el('instant').checked &&
    arabicWords(text).length &&
    r.send !== false &&
    !document.hidden &&
    !el('confirm').open
  ) {
    autoReturn = el('handsFree').checked
    accept()
  }
}
function stopRecording() {
  const r = recording
  if (!r || r.stopping) return
  r.stopping = true
  motion('rest')
  if (!r.mic) {
    recording = null
    resetRecord()
    statusText('Giliranmu')
    return
  }
  clearTimeout(r.silence)
  clearInterval(r.clock)
  el('record').disabled = true
  el('recordLabel').textContent = 'Menyiapkan transkrip…'
  r.seconds = Math.max(1, Math.round((Date.now() - r.started) / 1000))
  try {
    r.recognition?.stop()
  } catch {
    r.textDone = true
  }
  if (r.mic.state === 'recording') r.mic.stop()
  stopTracks(r)
  r.timeout = setTimeout(() => {
    r.textDone = true
    r.audioDone = true
    finishRecord(r)
  }, 2600)
  finishRecord(r)
}
async function record() {
  if (waiting || activePair) return
  if (recording) return stopRecording()
  pauseVoice()
  statusText('Giliranmu')
  note('')
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    note(
      'Rekaman memerlukan HTTPS atau localhost dan browser yang mendukung mikrofon. Gunakan ketik jawaban.',
    )
    return
  }
  const r = (recording = { parts: [], text: '', textDone: true, audioDone: false })
  lockControls(true)
  el('listen').disabled = true
  el('manual').hidden = true
  el('recordLabel').textContent = 'Batalkan'
  statusText('Menunggu izin mikrofon')
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true },
      video: false,
    })
    if (recording !== r) {
      stream.getTracks().forEach((t) => t.stop())
      return
    }
    r.stream = stream
    const mime = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'].find((t) =>
      MediaRecorder.isTypeSupported?.(t),
    )
    r.mic = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined)
    r.mic.ondataavailable = (e) => {
      if (e.data.size) r.parts.push(e.data)
    }
    r.mic.onstop = () => {
      r.audioDone = true
      if (recording === r && !r.stopping) stopRecording()
      finishRecord(r)
    }
    r.mic.onerror = () => {
      if (recording === r) stopRecording()
    }
    r.mic.start(1000)
    r.started = Date.now()
    const Recognizer = window.SpeechRecognition || window.webkitSpeechRecognition
    if (Recognizer)
      try {
        const rec = (r.recognition = new Recognizer())
        rec.lang = 'ar-SA'
        rec.continuous = true
        rec.interimResults = true
        rec.maxAlternatives = 1
        rec.onresult = (e) => {
          if (recording !== r) return
          r.text = Array.from(e.results)
            .map((a) => a[0].transcript)
            .join(' ')
          note(r.text)
          clearTimeout(r.silence)
          if (dialogMode && el('instant').checked && !r.stopping && r.text.trim() && !reviewOnly) {
            r.silence = setTimeout(
              () => {
                if (recording === r && !r.stopping) stopRecording()
              },
              e.results[e.results.length - 1]?.isFinal ? 1650 : 2650,
            )
          }
        }
        rec.onerror = rec.onend = () => {
          r.textDone = true
          finishRecord(r)
        }
        r.textDone = false
        rec.start()
      } catch {
        r.textDone = true
      }
    motion('listen')
    statusText(teacher.name + ' menyimak')
    el('record').classList.add('live')
    const tick = () => {
      const t = Math.floor((Date.now() - r.started) / 1000)
      el('recordLabel').textContent =
        'Hentikan · ' + Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0')
      if (t >= 90) stopRecording()
    }
    tick()
    r.clock = setInterval(tick, 250)
  } catch {
    if (recording !== r) return
    recording = null
    release(r)
    resetRecord()
    statusText('Mikrofon tidak aktif')
    note('Mikrofon tidak bisa dipakai. Periksa izin dan perangkat, atau pilih Ketik jawaban.')
  }
}
function accept() {
  const text = el('reply').value.trim()
  if (!arabicWords(text).length) {
    note('Masukkan jawaban dalam aksara Arab sebelum melanjutkan.')
    el('reply').focus()
    return
  }
  if (!draft || waiting) return
  el('player').pause()
  if (answers[idx] !== draft) dispose(answers[idx])
  draft.edited = !!draft.url && (draft.edited || draft.text !== text)
  draft.text = text
  draft.teacher = teacher.name
  answers[idx] = draft
  draft = null
  if (dialogMode && !reviewOnly) return respond()
  const next = answers.findIndex((a) => !a)
  if (next < 0) report()
  else showQuestion(next)
}
function report() {
  pauseVoice()
  completed = answers.length >= target
  clearProgress()
  el('session').hidden = true
  el('results').hidden = false
  el('number').textContent = answers.length + ' / ' + answers.length
  el('progress').value = answers.length
  const metrics = answers.map((a, i) => localReview({ ...unit, questions: prompts }, i, a.text))
  const words = metrics.reduce((n, v) => n + v.words, 0),
    seconds = answers.reduce((n, v) => n + (v.seconds || 0), 0)
  el('results').innerHTML =
    '<h2>Evaluasi wawancara</h2><p>' +
    escapeHTML(unit.title) +
    '</p><div class="summary"><b>' +
    answers.length +
    ' jawaban · ' +
    words +
    ' kata Arab · ' +
    seconds +
    ' detik rekaman</b><p>Periksa transkrip dan dengarkan kembali suaramu. Ulasan dasar ini memeriksa teks, bukan pelafalan.</p></div>' +
    (integrated && completed
      ? '<button class="primary" id="advanced">Minta koreksi AI</button><small id="aiNote">Kirim transkrip ke layanan AI KUBA untuk mengecek tata bahasa dan isi. Memerlukan login. Audio tidak ikut dikirim.</small>'
      : '') +
    answers
      .map(
        (a, i) =>
          '<article><h3>Pertanyaan ' +
          (i + 1) +
          '</h3>' +
          ar(prompts[i][0]) +
          '<small>' +
          escapeHTML(prompts[i][1]) +
          '</small><small>Jawabanmu · ' +
          metrics[i].words +
          ' kata' +
          (a.seconds ? ' · ' + a.seconds + ' detik' : ' · ketik') +
          (a.edited ? ' · disunting' : '') +
          '</small>' +
          ar(a.text, 'mine') +
          (a.url ? '<audio controls preload="none" src="' + a.url + '"></audio>' : '') +
          (metrics[i].known
            ? '<p>Ungkapan unit yang digunakan · ' + escapeHTML(metrics[i].known) + '</p>'
            : '') +
          metrics[i].tips.map((t) => '<p class="tip">' + escapeHTML(t) + '</p>').join('') +
          '<div id="review-' +
          i +
          '"></div><button data-again="' +
          i +
          '">Jawab ulang</button></article>',
      )
      .join('') +
    '<details><summary>Contoh jawaban untuk topik ini</summary>' +
    ar(unit.model.join(' ')) +
    '</details><button id="download" class="secondary">Unduh transkrip & evaluasi</button><button id="done" class="primary">Selesai dan kembali</button><small>Unduhan berisi teks. Rekaman hanya tersedia selama sesi ini terbuka.</small>'
  el('results')
    .querySelectorAll('[data-again]')
    .forEach(
      (b) =>
        (b.onclick = () => {
          el('results')
            .querySelectorAll('audio')
            .forEach((a) => a.pause())
          reviewOnly = true
          el('dialogTools').hidden = true
          showQuestion(+b.dataset.again)
        }),
    )
  if (integrated && completed) el('advanced').onclick = analyze
  if (activePair && dialogMode) {
    const tail = document.createElement?.('article')
    if (tail) {
      tail.innerHTML =
        '<h3>Tanggapan terakhir</h3>' +
        ar(activePair[0]) +
        '<small>' +
        escapeHTML(activePair[1]) +
        '</small>'
      el('download').before(tail)
    }
  }
  el('done').onclick = () => leave(true)
  el('download').onclick = () => {
    const text = answers
      .map((a, i) =>
        [prompts[i][0], prompts[i][1], a.text, ...metrics[i].tips, el('review-' + i).innerText].join('\n'),
      )
      .join('\n\n')
    const link = document.createElement('a')
    link.download = 'KUBA-Unit-' + unit.n + '.txt'
    link.href = URL.createObjectURL(
      new Blob(
        ['KUBA · ' + unit.title + '\n\n' + text + (activePair ? '\n\n' + activePair.join('\n') : '')],
        { type: 'text/plain;charset=utf-8' },
      ),
    )
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 5000)
  }
  scrollTo(0, 0)
}
async function request(body) {
  sending = new AbortController()
  const res = await fetch('/api/interview', {
    method: 'POST',
    body,
    signal: sending.signal,
    headers: { 'X-Kuba-Interview': '1' },
  })
  if (!res.ok)
    throw Error(
      res.status === 401
        ? 'Masuk ke akun KUBA terlebih dahulu.'
        : 'Layanan AI belum tersedia. Gunakan ulasan dasar atau coba lagi.',
    )
  return res.json()
}
async function transcribe() {
  const current = seq,
    button = el('transcribe')
  const form = new FormData()
  form.append(
    'audio',
    draft.blob,
    'jawaban.' +
      (draft.blob.type.includes('mp4') ? 'mp4' : draft.blob.type.includes('ogg') ? 'ogg' : 'webm'),
  )
  button.disabled = true
  el('correctLast').disabled = true
  el('accept').disabled = true
  el('retry').disabled = true
  el('reply').readOnly = true
  note('Mentranskripsikan rekaman…')
  try {
    const data = await request(form)
    if (current !== seq) return
    if (!data.text?.trim()) throw Error('Belum ada suara yang terbaca.')
    el('reply').value = draft.text = data.text.slice(0, 1200)
    el('source').textContent = 'Transkripsi AI. Periksa kembali sebelum melanjutkan.'
    note('')
  } catch (e) {
    if (current === seq) note(e.message)
  } finally {
    button.disabled = false
    el('correctLast').disabled = false
    el('accept').disabled = false
    el('retry').disabled = false
    el('reply').readOnly = false
  }
}
async function analyze() {
  const current = seq,
    button = el('advanced')
  button.disabled = true
  el('aiNote').textContent = 'Memeriksa jawaban…'
  try {
    const data = await request(
      JSON.stringify({
        id: unit.id,
        turns: answers.map((a, i) => ({ question: prompts[i][0], answer: a.text })),
      }),
    )
    if (current !== seq) return
    data.feedback.forEach(
      (row, i) =>
        (el('review-' + i).innerHTML =
          '<h3>Ulasan AI</h3><p>' +
          escapeHTML(row.comment) +
          '</p><small>Usulan kalimat</small>' +
          ar(row.better)),
    )
    el('aiNote').textContent = 'Ulasan AI tersedia di setiap jawaban. Verifikasi bersama pengajar.'
    button.hidden = true
  } catch (e) {
    if (current === seq) {
      el('aiNote').textContent = e.message
      button.disabled = false
    }
  }
}
function cleanup() {
  disposed = true
  if (typeof stopDynamicSpeech === 'function') stopDynamicSpeech()
  audioCache.forEach((url) => URL.revokeObjectURL(url))
  audioCache.clear()
  seq++
  sending?.abort()
  pauseVoice()
  if (recording) {
    const r = recording
    recording = null
    release(r)
  }
  answers.forEach(dispose)
  dispose(draft)
}
function leave(success = false) {
  cleanup()
  if (window.parent !== window)
    window.parent.postMessage(
      { type: 'kuba-interview-close', done: success && completed, topic: unit.id },
      location.protocol === 'file:' ? '*' : location.origin,
    )
  else location.replace('./index.html?unit=' + unit.n)
}
function back() {
  autoReturn = false
  pauseVoice()
  if (recording) {
    recording.send = false
    stopRecording()
  }
  if (!draft && !answers.some(Boolean) && !recording) return leave()
  if (!el('confirm').open) el('confirm').showModal()
}
if (integrated)
  el('privacy').textContent += ' Jika memilih transkripsi AI, rekaman dikirim ke penyedia AI KUBA.'
el('back').onclick = back
el('exit').onclick = () => leave()
el('stay').onclick = () => el('confirm').close()
el('motion').onclick = () => {
  moving = !moving
  motion()
}
el('record').onclick = record
el('listen').onclick = listen
el('manual').onclick = () => {
  edit(answers[idx] || { text: '', seconds: 0, source: 'Jawaban ketik. Tidak ada audio untuk dinilai.' })
  el('reply').focus()
}
el('retry').onclick = () => {
  showQuestion(idx, false)
  record()
}
el('accept').onclick = accept
el('transcribe').onclick = transcribe
window.addEventListener('pagehide', cleanup)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    autoReturn = false
    pauseVoice()
    if (recording) {
      recording.send = false
      stopRecording()
    }
  }
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !el('confirm').open) {
    e.preventDefault()
    back()
  }
})
document.addEventListener(
  'play',
  (e) => {
    if (e.target.tagName === 'AUDIO' && e.target !== speaking?.audio) {
      pauseVoice()
      document.querySelectorAll('audio').forEach((a) => {
        if (a !== e.target) a.pause()
      })
    }
  },
  true,
)
start()
window.addEventListener('message', (e) => {
  if (e.source === window.parent && e.origin === location.origin && e.data === 'ask-exit') back()
})
