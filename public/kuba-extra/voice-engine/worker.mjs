import * as ort from './ort.wasm.min.mjs'
import { phonemes } from './arabic.mjs'
ort.env.wasm.numThreads = 1
ort.env.wasm.wasmPaths = new URL('./', import.meta.url).href
const ready = Promise.all([
  ort.InferenceSession.create(new URL('model.onnx', import.meta.url).href, {
    executionProviders: ['wasm'],
  }),
  fetch(new URL('model.json', import.meta.url)).then((r) => r.json()),
])
ready.catch(() => self.postMessage({ error: 'init' }))
const actor = { rasyid: 1, faris: 5, maryam: 0 }
const integral = (arr, shape) => new ort.Tensor('int64', BigInt64Array.from(arr, BigInt), shape)
const decimal = (x) => new ort.Tensor('float32', new Float32Array([x]), [1])
let queue = Promise.resolve()
self.onmessage = ({ data: { id, line, name } }) => {
  queue = queue
    .then(async () => {
      const [net, meta] = await ready
      const { tokens, stress, offsets } = phonemes(line, meta.symbols)
      const { audio, durations } = await net.run({
        tokens: integral(tokens, [1, tokens.length]),
        stress: integral(stress, [1, stress.length]),
        voice: integral([actor[name]], [1]),
        speed: decimal(0.96),
        pitch_range: decimal(1.04),
        pitch_shift: decimal(0),
      })
      const values = audio.data,
        d = Array.from(durations.data, Number)
      const times = offsets.map((i) => Math.round((d.slice(0, i).reduce((a, b) => a + b, 0) * 256) / 24))
      let peak = 0
      for (const v of values) peak = Math.max(peak, Math.abs(v))
      if (!Number.isFinite(peak) || peak < 0.001) throw Error()
      const pcm = new ArrayBuffer(44 + values.length * 2),
        w = new DataView(pcm)
      const tag = (i, t) => [...t].forEach((c, n) => w.setUint8(i + n, c.charCodeAt(0)))
      const u32 = (i, n) => w.setUint32(i, n, true),
        u16 = (i, n) => w.setUint16(i, n, true)
      tag(0, 'RIFF')
      u32(4, pcm.byteLength - 8)
      tag(8, 'WAVEfmt ')
      u32(16, 16)
      u16(20, 1)
      u16(22, 1)
      u32(24, 24000)
      u32(28, 48000)
      u16(32, 2)
      u16(34, 16)
      tag(36, 'data')
      u32(40, pcm.byteLength - 44)
      for (let i = 0; i < values.length; i++)
        w.setInt16(44 + 2 * i, Math.round((values[i] * 27852) / peak), true)
      self.postMessage({ id, pcm, times }, [pcm])
    })
    .catch(() => self.postMessage({ id, error: 'inference' }))
}
