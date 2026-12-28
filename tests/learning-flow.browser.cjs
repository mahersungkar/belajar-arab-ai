// Optional browser regression: set PLAYWRIGHT_MODULE to an installed playwright-core.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright-core')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const installFakeSpeech = require('./browser-speech-fixture.cjs')

async function main() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true })
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } })
    await context.addInitScript(installFakeSpeech)
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:3000'
    const goto = url => page.goto(base + url, { waitUntil: 'networkidle' })
    await goto('/')
    assert.equal(await page.locator('article[data-unit]').count(),110)
    assert.equal(await page.locator('article [data-activity]').count(),660)
    await page.locator('#unit-A1 article [data-activity="4"]').first().click()
    await page.getByRole('log').waitFor()
    assert.ok(page.url().includes('lesson-taaruf-diri'))
    assert.ok((await page.getByRole('log').innerText()).includes('مَا اسْمُكَ'))
    console.log('PASS: Unit 1 click opens the tutor and its opening question')

    await goto('/')
    await page.locator('#unit-A1 article').filter({ hasText: 'Film Apa yang Kamu Suka?' }).locator('[data-activity="4"]').click()
    await page.getByRole('heading', { name: 'Film Apa yang Kamu Suka?', exact: true }).waitFor()
    assert.ok((await page.getByRole('log').innerText()).includes('Jenis film apa yang kamu suka?'))
    const answers = ['أُحِبُّ أَفْلَامَ الْمُغَامَرَاتِ.', 'فِلْمِي الْمُفَضَّلُ هُوَ الْأَسَدُ الْمَلِكُ.', 'أُشَاهِدُ الْأَفْلَامَ مَعَ أُسْرَتِي.']
    for (let i = 0; i < answers.length; i++) {
      assert.ok(await page.getByRole('button', { name: 'Selesaikan latihan', exact: true }).isDisabled())
      await page.getByRole('textbox', { name: 'Jawaban untuk tutor' }).fill(answers[i])
      await page.getByRole('button', { name: 'Kirim jawaban', exact: true }).click()
      await page.waitForFunction(count => document.querySelectorAll('[role="log"] button').length === count, i + 2)
    }
    await page.getByRole('button', { name: 'Selesaikan latihan', exact: true }).click()
    await page.getByRole('heading', { name: /Ringkasan:/ }).waitFor()
    let progress = await page.evaluate(() => JSON.parse(localStorage.getItem('kuba_stimuler_progress_v1')))
    assert.ok(progress.completedTutorScenarioIds.includes('lesson-film-favorit'))
    assert.equal(progress.sessions.length, 1)
    await page.getByRole('link', { name: /Lanjut: Sarapan/ }).click()
    await page.getByRole('heading', { name: 'Sarapan Bersama Teman', exact: true }).waitFor()
    assert.ok((await page.getByRole('log').innerText()).includes('sarapan'))
    console.log('PASS: Film lesson, three replies, saved completion and next lesson')

    await goto('/')
    await page.locator('#unit-A1 article').filter({hasText:'Film Apa yang Kamu Suka?'}).getByText(/^Percakapan selesai/).waitFor()
    for (const level of ['A2', 'B1', 'B2', 'C1']) {
      await goto('/')
      await page.getByRole('button', { name: level, exact: true }).click()
      await page.locator(`#unit-${level} article [data-activity="4"]`).first().click()
      await page.getByRole('log').waitFor()
      assert.ok((await page.locator('main').innerText()).includes(`LEVEL ${level}`))
    }
    console.log('PASS: Every level heading opens its own conversation')

    await goto('/tutor?scenario=lesson-kritik-sinema&mode=chat')
    for (let i = 0; i < 7; i++) {
      assert.ok(await page.getByRole('button', { name: 'Selesaikan latihan', exact: true }).isDisabled())
      await page.getByRole('textbox', { name: 'Jawaban untuk tutor' }).fill('يَنْبَغِي تَقْيِيمُ الْعَمَلِ فِي سِيَاقِهِ مَعَ مُرَاعَاةِ أَثَرِهِ عَلَى الْجُمْهُورِ.')
      await page.getByRole('button', { name: 'Kirim jawaban', exact: true }).click()
      await page.waitForFunction(count => document.querySelectorAll('[role="log"] button').length === count, i + 2)
    }
    assert.ok(await page.getByRole('button', { name: 'Selesaikan latihan', exact: true }).isEnabled())
    await page.getByRole('button', { name: 'Selesaikan latihan', exact: true }).click()
    await page.getByRole('heading', { name: /Ringkasan:/ }).waitFor()
    progress = await page.evaluate(() => JSON.parse(localStorage.getItem('kuba_stimuler_progress_v1')))
    assert.ok(progress.completedTutorScenarioIds.includes('lesson-kritik-sinema'))
    console.log('PASS: C1 requires seven replies and saves completion')

    await goto('/tutor?scenario=lesson-film-favorit&mode=chat')
    await page.getByRole('textbox', { name: 'Jawaban untuk tutor' }).fill('أُحِبُّ الْأَفْلَامَ.')
    await page.getByRole('button', { name: 'Kirim jawaban', exact: true }).click()
    await page.getByRole('button', { name: 'Lihat jalur skenario A1 sampai C1' }).click()
    await page.getByRole('button', { name: /Sarapan Bersama Teman/ }).click()
    await page.getByRole('heading', { name: 'Sarapan Bersama Teman', exact: true }).waitFor()
    await page.waitForTimeout(800)
    assert.equal(await page.getByRole('log').getByRole('button').count(), 1)
    console.log('PASS: Switching scenarios does not append a stale tutor reply')

    const sessionsBefore = (await page.evaluate(() => JSON.parse(localStorage.getItem('kuba_stimuler_progress_v1')))).sessions.length
    await page.getByRole('button', { name: 'Lanjut dengan suara' }).click()
    await page.getByRole('button', { name: 'Akhiri panggilan' }).waitFor()
    assert.ok((await page.evaluate(() => window.testSpoken)).length > 0)
    await page.getByRole('button', { name: 'Akhiri panggilan' }).click()
    progress = await page.evaluate(() => JSON.parse(localStorage.getItem('kuba_stimuler_progress_v1')))
    assert.equal(progress.sessions.length, sessionsBefore)
    console.log('PASS: Voice mode speaks the opening; empty calls earn no session or XP')

    await goto('/latihan?topic=film-favorit')
    await page.getByRole('button', { name: 'Kembali ke daftar topik' }).waitFor()
    assert.ok((await page.locator('main').innerText()).includes('Jenis film') || (await page.locator('main').innerText()).includes('klub film'))
    console.log('PASS: Independent practice opens the requested topic directly')

    await goto('/tutor?scenario=lesson-film-favorit&mode=chat')
    fs.mkdirSync('artifacts', { recursive: true })
    await page.screenshot({ path: 'artifacts/conversation-mobile.png' })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth), false)
    await page.setViewportSize({ width: 1280, height: 900 })
    await goto('/')
    await page.getByText(/2\/110 unit/).waitFor()
    await page.screenshot({ path: 'artifacts/learning-desktop.png' })
    assert.deepEqual(errors, [])
    console.log('PASS: Mobile/desktop screenshots saved; no page errors or horizontal overflow')
  } finally { await browser.close() }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
