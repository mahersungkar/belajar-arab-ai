// Download only after the learner opts in. Nothing is stored on the server.
let voiceWorker,
  serial = 0
const dynamicCache = new Map(),
  jobs = new Map()
function stopDynamicSpeech() {
  voiceWorker?.terminate()
  voiceWorker = null
  for (const { reject, timer } of jobs.values()) {
    clearTimeout(timer)
    reject(Error('stopped'))
  }
  jobs.clear()
  for (const entry of dynamicCache.values()) URL.revokeObjectURL(entry.url)
  dynamicCache.clear()
}
function warmSpeech() {
  if (voiceWorker) return
  try {
    voiceWorker = new Worker('voice-engine/worker.mjs', { type: 'module' })
    voiceWorker.onerror = () => stopDynamicSpeech()
    voiceWorker.onmessage = ({ data }) => {
      if (data.error === 'init') {
        stopDynamicSpeech()
        return
      }
      const job = jobs.get(data.id)
      if (!job) return
      clearTimeout(job.timer)
      jobs.delete(data.id)
      if (data.error) {
        job.reject(Error('speech'))
        return
      }
      const track = {
        url: URL.createObjectURL(new Blob([data.pcm], { type: 'audio/wav' })),
        [job.name]: data.times,
      }
      dynamicCache.set(job.key, track)
      job.resolve(track)
    }
  } catch {
    voiceWorker = null
  }
}
function dynamicSpeech(line, name) {
  const key = name + '|' + line
  if (dynamicCache.has(key)) return Promise.resolve(dynamicCache.get(key))
  warmSpeech()
  if (!voiceWorker) return Promise.reject(Error('unavailable'))
  for (const job of jobs.values()) if (job.key === key) return job.promise
  const id = ++serial
  let resolve, reject
  const promise = new Promise((a, b) => {
    resolve = a
    reject = b
  })
  const timer = setTimeout(() => {
    jobs.delete(id)
    reject(Error('timeout'))
  }, 24000)
  jobs.set(id, { key, name, resolve, reject, timer, promise })
  voiceWorker.postMessage({ id, line, name })
  return promise
}
