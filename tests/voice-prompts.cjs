const fs = require('node:fs')
const assert = require('node:assert/strict')
const file = 'app/api/interview-voice/prompts.json'
const syllabus = JSON.parse(
  fs
    .readFileSync('public/kuba-extra/curriculum.js', 'utf8')
    .replace(/^const curriculum = /, '')
    .trim()
    .slice(0, -1),
)
const prompts = Object.fromEntries(syllabus.map((t) => [t.id, t.questions.map((q) => q[0])]))
assert.equal(Object.keys(prompts).length, 110)
assert.equal(Object.values(prompts).flat().length, 550)
if (process.argv.includes('--write')) fs.writeFileSync(file, JSON.stringify(prompts, null, 2) + '\n')
assert.deepEqual(JSON.parse(fs.readFileSync(file, 'utf8')), prompts)
console.log('PASS: 550 server prompts match the interview questions')
