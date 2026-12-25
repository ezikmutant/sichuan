// node tools/critical.cjs — нужен Playwright. CHROME задаёт путь к браузеру, DIR — к сборке.
const assert = require('node:assert/strict')
const path = require('node:path')
const {chromium} = require('playwright')
const dir = path.resolve(process.env.DIR || path.join(__dirname, '..'))
const home = 'https://atlas.test/sichuan/'
const heavy = /(?:^|\/)(?:terrain-data\.js|three\.min\.js|(?:trees|paint|hidden|landmarks|dragon)-inline\.js|(?:paint|карта-2026-12-09|dreamInk|pines|landmarkSheet|reliefSheet)\.webp)$/

// Сетевых запросов за музыкой нет. Граф эффектов не подключён к динамикам.
function silentTransport(phone) {
  if (phone) localStorage.setItem('sichuan-prologue-2', '1')
  if (phone) {
    // Поздний тап может пройти даже при скачке кнопки. Снимаем геометрию в момент показа.
    const observer = new MutationObserver(records => {
      if (!records.some(r => r.attributeName === 'data-boot' && r.target === document.documentElement)
          || document.documentElement.hasAttribute('data-boot')) return
      observer.disconnect()
      const sheet = document.querySelector('aside')
      window.firstFilmButton = {
        moving:sheet.getAnimations().some(a => a.transitionProperty === 'height' && a.playState !== 'finished'),
        top:document.querySelector('.filmPreview').getBoundingClientRect().top
      }
    })
    observer.observe(document,{subtree:true,attributes:true,attributeFilter:['data-boot']})
  }
  window.Audio = class {
    constructor(src) {
      Object.assign(this, {src, paused:true, muted:false, volume:1, currentTime:0, calls:0})
    }
    play() { this.calls++; this.paused = false; return Promise.resolve() }
    pause() { this.paused = true }
  }
  window.liveEffects = 0
  window.AudioContext = class extends OfflineAudioContext {
    constructor() { super(1, 1, 44100); window.liveEffects++ }
    async resume() {}
    async close() { window.liveEffects-- }
  }
}

async function check(phone) {
  const graphics = process.env.GL
    ? ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-webgl']
    : ['--disable-webgl','--disable-gpu']
  const browser = await chromium.launch({executablePath:process.env.CHROME,
    args:[...graphics,'--single-process','--no-zygote','--in-process-gpu','--mute-audio']})
  const errors = [], held = new Set()
  let release
  const blocked = new Promise(resolve => { release = resolve })
  try {
    const page = await browser.newPage(phone
      ? {viewport:{width:384,height:694},hasTouch:true,isMobile:true}
      : {viewport:{width:1366,height:810}})
    page.setDefaultTimeout(7500)
    page.on('pageerror', e => { errors.push(e.message); console.error(e.stack) })
    await page.addInitScript(silentTransport, phone)
    await page.route('**/*', async route => {
      const url = route.request().url()
      if (!url.startsWith(home)) return route.abort()
      const file = decodeURIComponent(new URL(url).pathname.slice('/sichuan/'.length)) || 'index.html'
      if (/\.m4a$/i.test(file) || file.split('/').includes('..')) return route.abort()
      if (phone && heavy.test(file)) {
        held.add(file)
        await blocked
        return route.abort()
      }
      return route.fulfill({path:path.join(dir,file)})
    })
    const hit = selector => page.locator(selector)[phone ? 'tap' : 'click']()
    const visible = selector => page.locator(selector).first().waitFor({state:'visible'})
    const mode = i => hit('.atlasModes button:nth-of-type(' + i + ')')
    async function silent() {
      await page.locator('#inkFilm').waitFor({state:'hidden'})
      const state = await page.evaluate(() => ({
        modal:!!document.querySelector('dialog[open]'), paused:window.__music.paused,
        silent:window.__music.muted || window.__music.volume === 0, effects:window.liveEffects
      }))
      assert.deepEqual(state, {modal:false,paused:true,silent:true,effects:0}, 'После выхода фильм должен остановиться')
    }
    async function replay(exit) {
      await hit('.filmPreview')
      await visible('#inkFilm[open]')
      const count = await page.evaluate(() => window.__music.calls)
      assert(await page.evaluate(() => window.__music.paused), 'Повтор открылся со звуком')
      await hit('.audioFilm')
      await page.waitForFunction(n => {
        const m = window.__music
        return m.calls > n && !m.paused && !m.muted && m.volume > 0
      }, count)
      await exit()
      await silent()
    }
    // Состояние load недостижимо, пока висят запросы. Ждём работающий интерфейс.
    await page.goto(home, {waitUntil:'commit'})
    if (!phone) {
      await visible('#inkFilm[open]')
      await hit('.exitFilm')
      await silent()
      assert.equal(await page.evaluate(() => window.__music.calls), 0, 'Звук включился сам')
      await page.reload({waitUntil:'commit'})
    } else await visible('#atlasDock')
    await visible('.filmPreview')
    await page.waitForFunction(() => document.querySelectorAll('#marks .spot').length === 15)
    if (phone) {
      const first = await page.evaluate(() => window.firstFilmButton)
      assert(first && !first.moving, 'При первом показе карты шторка движется под пальцем')
      assert(Math.abs(first.top - (await page.locator('.filmPreview').boundingBox()).y) < 1,
        'Кнопка «Смотреть фильм» сместилась до касания')
    }
    await replay(() => hit('.exitFilm'))

    await mode(2)
    await visible('body[data-layout="moon"] .painted-scroll canvas.scene-ready')
    if (!phone) { await hit('#atlasHome'); await visible('.filmPreview') }
    await mode(3)
    await visible('body[data-dream] #dreamMap .dreamPin')
    await mode(1)
    if (phone) {
      await hit('#atlasDock button:nth-child(2)')
      await visible('#panel .portraits a')
      await hit('#atlasDock button:nth-child(3)')
      await page.locator('#atlasQuery').fill('кровь')
      await visible('#atlasResults a[href="#place/zigong"]')
      await hit('#atlasDock button:first-child')
      await visible('body:not([data-page]) #atlasDock')
      assert(held.has('terrain-data.js') && held.has('Арт/карта-2026-12-09.webp'),
        'Условие теста не выполнено. Данные высот и большая карта должны оставаться в загрузке')
    } else {
      await visible('.filmPreview')
      await hit('#people')
      await visible('#panel .portraits a')
      await hit('#atlasHome')
      await visible('.filmPreview')
      await hit('#catalog')
      await visible('#panel a.entry[href="#place/chengdu"]')
      await hit('#atlasHome')
      await replay(() => page.keyboard.press('Escape'))
      await replay(() => page.locator('.filmSeek').press('End'))
    }
    await silent()
    assert.deepEqual(errors, [], 'Ошибки JavaScript')
    console.log(phone ? 'OK 384×694 · запросов на удержании ' + held.size : 'OK 1366×810 · фильм и четыре раздела')
  } finally {
    release()
    await browser.close()
  }
}

;(async () => {
  for (const phone of [false,true]) {
    try { await check(phone) }
    catch (e) { console.error(phone ? '384×694' : '1366×810', e); process.exitCode = 1 }
  }
})()
