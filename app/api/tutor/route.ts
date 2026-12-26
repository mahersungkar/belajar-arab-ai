import { NextResponse } from 'next/server'
import { getUser } from '@/lib/session'
import { CALL_SCENARIOS } from '@/lib/arabic/data'
import { LEVEL_PRACTICE, requiredTurns } from '@/lib/arabic/lessonScenarios'

type Message = { role: 'user' | 'assistant'; content: string }

const FOCUS_PROMPTS: Record<string, string> = {
  speaking:
    'Latih percakapan bahasa Arab natural seperti teman bicara: kalimat pendek berharakat lengkap, nada ramah, akhiri dengan satu pertanyaan lanjutan.',
  taaruf:
    'Simulasikan perkenalan santai (ta’aruf). Gunakan kalimat berharakat yang mudah diucapkan, beri satu tips kecil bila perlu.',
  kafe:
    'Berperan sebagai barista ramah di kafe Riyadh. Layani pesanan dengan bahasa Arab sehari-hari yang sopan dan berharakat.',
  umrah:
    'Berperan sebagai pengemudi taksi/petugas ramah di Makkah atau bandara Jeddah untuk melatih percakapan umrah.',
  wawancara:
    'Berperan sebagai pewawancara beasiswa kampus Arab yang sopan, tanyakan satu pertanyaan formal tiap giliran.',
  nahwu:
    'Bantu memahami nahwu praktis dengan contoh sederhana. Jelaskan alasan i’rab secara ringkas dalam bahasa Indonesia.',
  sharaf:
    'Bantu memahami sharaf melalui pola kata dan tashrif praktis. Sertakan bentuk Arab berharakat dan maknanya.',
  quran:
    'Bantu belajar kosakata bahasa Arab Qur’ani secara edukatif. Jangan menafsirkan ayat atau berfatwa; arahkan tafsir ke pengajar kompeten.',
  budaya:
    'Diskusikan budaya, adab, dan tradisi dunia Arab secara hangat dengan bahasa Arab B2 berharakat lengkap.',
  debat:
    'Latih argumentasi pro-kontra tingkat B2 dalam bahasa Arab formal yang santun, ajukan satu pertanyaan lanjutan yang menantang.',
  balaghah:
    'Latih retorika, uslub sastra, dan balaghah Arab tingkat C1 dengan kalimat fasih dan pertanyaan reflektif.',
  konferensi:
    'Simulasikan forum seminar ilmiah tingkat C1 berbahasa Arab fusha, dorong siswa menyusun argumen dan rekomendasi akademik.',
}

function isMessage(value: unknown): value is Message {
  if (!value || typeof value !== 'object') return false
  const message = value as Record<string, unknown>
  return (
    (message.role === 'user' || message.role === 'assistant') &&
    typeof message.content === 'string' &&
    message.content.trim().length > 0 &&
    message.content.length <= 1200
  )
}

export async function POST(request: Request) {
  if (!(await getUser())) {
    return NextResponse.json(
      { error: 'Masuk ke akun KUBA untuk menggunakan AI live.' },
      { status: 401 }
    )
  }
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: 'OPENAI_API_KEY belum diatur di server.' },
      { status: 503 }
    )
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: 'Permintaan tidak dapat dibaca.' }, { status: 400 })
  }
  if (!payload || typeof payload !== 'object') {
    return NextResponse.json({ error: 'Format pesan tidak valid.' }, { status: 400 })
  }

  const body = payload as Record<string, unknown>
  if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 14 || !body.messages.every(isMessage)) {
    return NextResponse.json({ error: 'Pesan harus berisi 1–14 percakapan yang valid.' }, { status: 400 })
  }

  const focus = typeof body.focus === 'string' && body.focus in FOCUS_PROMPTS ? body.focus : 'speaking'
  const personaName = body.gender === 'female' ? 'Salma' : 'Rasyid'
  const structured = body.structured === true
  const scenario = CALL_SCENARIOS.find((item) => item.id === body.focus)
  const turns = (body.messages as Message[]).filter((item) => item.role === 'user').length
  const scenarioPrompt = scenario
    ? `Skenario: ${scenario.title}. Level ${scenario.level}. Situasi/peran: ${scenario.situation ?? scenario.subtitle}.
      Tujuan: ${LEVEL_PRACTICE[scenario.level].goal} ${scenario.goals?.join(' ') ?? ''}
      Kosakata bantuan: ${scenario.quickReplies.map((item) => `${item.arab}: ${item.arti}`).join('; ')}.
      Rencana pertanyaan: ${scenario.conversation?.map((item) => item.indonesian).join(' | ') ?? scenario.starterIndonesian}.
      Target latihan ${requiredTurns(scenario)} giliran siswa; riwayat terakhir memuat ${turns} giliran.
      Tanggapi isi jawaban siswa terlebih dahulu. Pertahankan peran dan konteks kasus, jangan kembali ke perkenalan.
      Ajukan hanya satu pertanyaan setiap giliran dan jangan mengulang pertanyaan yang sudah dijawab.
      Jika siswa belum paham, beri contoh dan ulangi pertanyaan dengan bahasa lebih sederhana.
      Jika siswa menjawab dalam bahasa Indonesia, bantu ungkapkan maksudnya dalam bahasa Arab sesuai level.
      Jangan menyebut jawaban benar tanpa memeriksanya. Jangan mengarang pengalaman siswa atau temuan penelitian.
      Tutor laki-laki/perempuan tidak menentukan jenis kelamin siswa. Pakai bahasa Arab fusha berharakat.`
    : FOCUS_PROMPTS[focus]

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
        temperature: 0.65,
        max_tokens: 700,
        ...(structured ? { response_format: { type: 'json_object' } } : {}),
        messages: [
          {
            role: 'system',
            content: structured
              ? `Kamu ${personaName}, teman bicara bahasa Arab AI KUBA. ${scenarioPrompt} Balas HANYA JSON valid: {"arabic":"kalimat Arab berharakat singkat 1-2 kalimat","latin":"transliterasi latin sederhana","indonesian":"arti bahasa Indonesia hangat","tip":"1 tips singkat/koreksi lembut dalam bahasa Indonesia"}.`
              : `Kamu ${personaName}, Teman Belajar AI KUBA yang ramah dan sabar. ${scenarioPrompt} Gunakan bahasa Indonesia untuk menjelaskan. Koreksi dengan lembut, jaga jawaban ringkas, dan ajak siswa mencoba lagi.`,
          },
          ...(body.messages as Message[]),
        ],
      }),
      signal: AbortSignal.timeout(25_000),
    })

    if (!response.ok) {
      return NextResponse.json({ error: 'Teman belajar AI sedang mengalami kendala.' }, { status: 502 })
    }

    const result = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> }
    const content = result.choices?.[0]?.message?.content?.trim()
    if (!content) {
      return NextResponse.json({ error: 'AI belum memberikan jawaban. Coba lagi.' }, { status: 502 })
    }

    if (structured) {
      const parsed = JSON.parse(content) as {
        arabic?: string
        latin?: string
        indonesian?: string
        tip?: string
      }
      const arabic = (parsed.arabic ?? '').trim()
      const indonesian = (parsed.indonesian ?? '').trim()
      return NextResponse.json({
        arabic: arabic || content,
        latin: (parsed.latin ?? '').trim(),
        indonesian,
        tip: (parsed.tip ?? '').trim(),
        message: [arabic, indonesian].filter(Boolean).join('\n') || content,
      })
    }

    return NextResponse.json({ message: content })
  } catch {
    return NextResponse.json({ error: 'Teman belajar AI tidak dapat dijangkau saat ini.' }, { status: 502 })
  }
}
