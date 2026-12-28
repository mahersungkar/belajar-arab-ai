require('./register.cjs')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const { test } = require('node:test')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { SPEAKING_TOPICS } = require('../lib/arabic/data.ts')
const { lessonHref } = require('../lib/arabic/lessonScenarios.ts')
const Dashboard = require('../app/(app)/HomeDashboard.tsx').default
const Section = require('../app/(app)/_components/UnitTimelineSection.tsx').default
test('all 110 units and 660 entry points render on dashboard without selecting a level', () => {
  const html = renderToStaticMarkup(React.createElement(Dashboard, { firstName: 'Uji', serverStats: null }))
  assert.equal([...html.matchAll(/data-unit="(\d+)"/g)].length, 110)
  assert.deepEqual(
    [...html.matchAll(/data-unit="(\d+)"/g)].map((m) => Number(m[1])),
    Array.from({ length: 110 }, (_, i) => i + 1),
  )
  assert.equal([...html.matchAll(/data-activity="\d"/g)].length, 660)
  assert.equal(html.split('Wawancara 3D Unit ').length-1,110)
  const ids = [...html.matchAll(/id="heading-([a-z0-9-]+)"/g)].map((m) => m[1])
  assert.deepEqual(
    ids,
    SPEAKING_TOPICS.map((t) => t.id),
  )
  assert.ok(html.includes('Film Apa yang Kamu Suka?'))
  assert.ok(html.includes('Wawancara Beasiswa Doktoral'))
  for (const topic of SPEAKING_TOPICS)
    assert.ok(html.includes(lessonHref(topic.id).replaceAll('&', '&amp;')), topic.id)
})
test('supplement data matches every production topic by stable id', () => {
  const data = JSON.parse(
    fs
      .readFileSync('public/kuba-extra/curriculum.js', 'utf8')
      .replace(/^const curriculum = /, '')
      .trim()
      .slice(0, -1),
  )
  assert.deepEqual(
    data.map((t) => [t.id, t.title, t.level]),
    SPEAKING_TOPICS.map((t) => [t.id, t.title, t.level]),
  )
})
test('existing scenario and score history still appears as completed', () => {
  const topics = SPEAKING_TOPICS.slice(0, 2)
  const html = renderToStaticMarkup(
    React.createElement(Section, {
      unitNumber: 1,
      level: 'A1',
      topics,
      completedScores: new Map([[topics[0].title, 82]]),
      completedScenarioIds: ['lesson-' + topics[1].id],
      onOpenNotes() {},
      onOpenExercise() {},
    }),
  )
  assert.ok(html.includes('Percakapan selesai · 82 poin'))
  assert.ok(html.includes('2/2 percakapan selesai'))
})
