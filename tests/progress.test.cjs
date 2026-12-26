require('./register.cjs')
const { test } = require('node:test')
const assert = require('node:assert/strict')
const storage = require('../lib/arabic/storage.ts')
const saved = { id: 'session-1', mode: 'panggilan', title: 'Test', score: 60, level: 'A1', durationSeconds: 30, xpEarned: 20,
  createdAt: new Date().toISOString(), metrics: { fluency: 50, pronunciation: 50, grammar: 50, vocabulary: 50 }, wordsPerMinute: 30, fillerCount: 0 }

test('saving the same session twice does not double XP or time', () => {
  const data = new Map()
  global.window = { localStorage: { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) } }
  try {
    storage.recordLocalSession(saved)
    const result = storage.recordLocalSession(saved)
    assert.equal(result.totalXp, 20)
    assert.equal(result.totalSpeakingSeconds, 30)
    assert.equal(result.sessions.length, 1)
  } finally { delete global.window }
})

test('the daily target uses the learner local date, including midnight sessions', () => {
  const OriginalDate = Date
  const now = new OriginalDate(2026, 11, 22, 0, 30)
  global.Date = class extends OriginalDate { constructor(...args) { super(...(args.length ? args : [now.getTime()])) } }
  try {
    const sameLocalDay = new OriginalDate(2026, 11, 22, 0, 10).toISOString()
    const previousLocalDay = new OriginalDate(2026, 11, 21, 23, 50).toISOString()
    assert.equal(storage.getTodaySpeakingSeconds([{ ...saved, createdAt: sameLocalDay }, { ...saved, id: 'yesterday', createdAt: previousLocalDay }]), 30)
  } finally { global.Date = OriginalDate }
})
