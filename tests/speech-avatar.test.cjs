require('./register.cjs')
const { test } = require('node:test')
const assert = require('node:assert/strict')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const tts = require('../lib/arabic/tts.ts')

function fakeSpeech() {
  const spoken = []
  const listeners = new Map()
  const synth = {
    getVoices: () => [{ lang: 'ar-SA', name: 'Arabic test voice', voiceURI: 'test-ar' }],
    speak: utterance => spoken.push(utterance), cancel() {},
    addEventListener: (name, cb) => listeners.set(name, cb),
    removeEventListener: name => listeners.delete(name),
  }
  global.window = { speechSynthesis: synth, setTimeout, clearTimeout }
  global.SpeechSynthesisUtterance = class { constructor(text) { this.text = text } }
  return { spoken, synth, listeners }
}

test('the tutor uses the generated 3D avatar asset', () => {
  const Avatar = require('../app/(app)/tutor/_components/TutorAvatar.tsx').default
  const html = renderToStaticMarkup(React.createElement(Avatar, { gender: 'male', size: 96 }))
  assert.ok(html.includes('/avatars/tutors-3d-sprite.png'), 'Tutor must render the generated 3D artwork')
})

test('mouth state follows actual speech start, pause, resume, end and cancellation', () => {
  const { spoken } = fakeSpeech()
  try {
    assert.equal(typeof tts.getArabicSpeechSnapshot, 'function', 'Avatar needs an observable speech lifecycle')
    tts.speakArabic('مَرْحَبًا بِكَ', { gender: 'female' })
    assert.equal(tts.getArabicSpeechSnapshot().status, 'loading')
    spoken[0].onstart()
    assert.equal(tts.getArabicSpeechSnapshot().status, 'speaking')
    assert.equal(tts.getArabicSpeechSnapshot().gender, 'female')
    spoken[0].onpause()
    assert.equal(tts.getArabicSpeechSnapshot().status, 'paused')
    spoken[0].onresume()
    assert.equal(tts.getArabicSpeechSnapshot().status, 'speaking')
    spoken[0].onend()
    assert.equal(tts.getArabicSpeechSnapshot().status, 'idle')
    tts.speakArabic('مَا اسْمُكَ؟')
    spoken[1].onstart()
    tts.stopArabicSpeech()
    assert.equal(tts.getArabicSpeechSnapshot().status, 'idle')
  } finally { tts.stopArabicSpeech(); delete global.window; delete global.SpeechSynthesisUtterance }
})

test('old speech events cannot stop a newer question', () => {
  const { spoken } = fakeSpeech()
  try {
    let cancelled = 0
    tts.speakArabic('السُّؤَالُ الْأَوَّلُ', { onCancel: () => cancelled++ })
    tts.speakArabic('السُّؤَالُ الثَّانِي')
    assert.equal(cancelled, 1, 'Replacing speech must notify its previous caller')
    spoken[1].onstart()
    spoken[0].onend?.()
    spoken[0].onerror?.({ error: 'interrupted' })
    assert.equal(tts.getArabicSpeechSnapshot().status, 'speaking')
    assert.equal(tts.getArabicSpeechSnapshot().text, 'السُّؤَالُ الثَّانِي')
  } finally { tts.stopArabicSpeech(); delete global.window; delete global.SpeechSynthesisUtterance }
})

test('unsupported and blocked speech leaves a visible, stopped state', () => {
  const { spoken } = fakeSpeech()
  try {
    tts.speakArabic('مَرْحَبًا')
    spoken[0].onerror?.({ error: 'not-allowed' })
    assert.equal(typeof tts.getArabicSpeechSnapshot, 'function')
    assert.equal(tts.getArabicSpeechSnapshot().status, 'error')
    assert.ok(tts.getArabicSpeechSnapshot().error.includes('Ketuk'))
    global.window = {}
    assert.equal(tts.speakArabic('مَرْحَبًا'), false)
    assert.equal(tts.getArabicSpeechSnapshot().status, 'error')
  } finally { tts.stopArabicSpeech(); delete global.window; delete global.SpeechSynthesisUtterance }
})
