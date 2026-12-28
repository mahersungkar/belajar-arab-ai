import { getUser } from '@/lib/session'
import prompts from './prompts.json'

const cast = {
  rasyid: 'ar-SA-HamedNeural',
  faris: 'ar-KW-FahedNeural',
  maryam: 'ar-SA-ZariyahNeural',
} as const
const fail = (status: number) => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } })
const questions: Record<string, string[]> = prompts
const escapeXML = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

// Only allow the pre-written curriculum questions. No user audio, names or transcripts.
export async function POST(request: Request) {
  if (
    request.headers.get('origin') !== new URL(request.url).origin ||
    request.headers.get('x-kuba-interview') !== '1'
  )
    return fail(403)
  if (!(await getUser())) return fail(401)
  const key = process.env.AZURE_SPEECH_KEY
  const region = process.env.AZURE_SPEECH_REGION
  if (!key || !region || !/^[a-z0-9-]{2,40}$/.test(region)) return fail(503)
  const size = Number(request.headers.get('content-length'))
  if (!size || size > 512 || !request.headers.get('content-type')?.startsWith('application/json'))
    return fail(400)
  const body = (await request.json().catch(() => null)) as {
    topic?: string
    index?: number
    tutor?: string
  } | null
  const { topic, index, tutor } = body || {}
  if (
    typeof topic !== 'string' ||
    !Object.hasOwn(questions, topic) ||
    typeof index !== 'number' ||
    !Number.isInteger(index) ||
    typeof tutor !== 'string' ||
    !Object.hasOwn(cast, tutor)
  )
    return fail(400)
  const line = questions[topic][index]
  if (!line) return fail(400)
  const voice = cast[tutor as keyof typeof cast]
  const rate = questions[topic].length === 3 ? '-6%' : '0%'
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${voice.slice(0, 5)}"><voice name="${voice}"><prosody rate="${rate}">${escapeXML(line)}</prosody></voice></speak>`
  try {
    const result = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
        'User-Agent': 'KUBA-Tutor',
      },
      body: ssml,
      signal: AbortSignal.timeout(5500),
      redirect: 'error',
    })
    if (!result.ok || !result.body) return fail(502)
    return new Response(result.body, {
      headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'private, no-store' },
    })
  } catch {
    return fail(502)
  }
}
