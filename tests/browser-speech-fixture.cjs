// Deterministic browser audio events; does not require OS voices or real microphone access.
module.exports = function installFakeSpeech({ duration = 80 } = {}) {
  window.testSpoken = []
  const test = window.testSpeech = { utterances: [], current: null, duration, failNext: false, voiceList: [{ lang: 'ar-SA', name: 'Arabic Salma', voiceURI: 'test-ar' }] }
  window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text } }
  const timers = new Set()
  const synth = {
    getVoices: () => test.voiceList,
    addEventListener() {}, removeEventListener() {},
    speak(utterance) {
      window.testSpoken.push(utterance.text)
      test.utterances.push(utterance)
      test.current = utterance
      if (test.failNext) {
        test.failNext = false
        timers.add(setTimeout(() => utterance.onerror?.({ error: 'not-allowed' }), 10))
        return
      }
      timers.add(setTimeout(() => utterance.onstart?.(), 15))
      if (test.duration > 0) timers.add(setTimeout(() => { utterance.onend?.(); if (test.current === utterance) test.current = null }, test.duration))
    },
    cancel() { for (const timer of timers) clearTimeout(timer); timers.clear(); test.current = null },
  }
  Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: synth })
}
