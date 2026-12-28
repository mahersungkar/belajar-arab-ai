// MSA grapheme-to-phoneme adapter for fully vocalized classroom text.
// Based on oddadmix/tiny-voca-arabic-v2.1 (Apache 2.0). See speech/NOTICE.txt.
const sounds = {
  ء: 'ʔ',
  أ: 'ʔ',
  إ: 'ʔ',
  ؤ: 'ʔ',
  ئ: 'ʔ',
  ب: 'b',
  ت: 't',
  ث: 'θ',
  ج: 'dʒ',
  ح: 'ħ',
  خ: 'x',
  د: 'd',
  ذ: 'ð',
  ر: 'r',
  ز: 'z',
  س: 's',
  ش: 'ʃ',
  ص: 'sˤ',
  ض: 'dˤ',
  ط: 'tˤ',
  ظ: 'ðˤ',
  ع: 'ʕ',
  غ: 'ɣ',
  ف: 'f',
  ق: 'q',
  ك: 'k',
  ل: 'l',
  م: 'm',
  ن: 'n',
  ه: 'h',
  و: 'w',
  ي: 'j',
  ة: 't',
}
const marks = { 'َ': 'a', 'ُ': 'u', 'ِ': 'i', 'ً': 'a', 'ٌ': 'u', 'ٍ': 'i', 'ٰ': 'aː' }
const punctuation = { '،': ',', ',': ',', '؛': ';', ':': ':', '!': '!', '؟': '?', '.': '.', '?': '?' }
const emphatic = new Set(['sˤ', 'dˤ', 'tˤ', 'ðˤ', 'q', 'lˤ'])
const isVowel = (s) => /^[aiuɑ]ː?$/.test(s)
const long = (s) => s.endsWith('ː')
function stressAt(a) {
  const vowels = a.map((s, i) => (isVowel(s) ? i : -1)).filter((i) => i >= 0)
  if (vowels.length < 2) return vowels[0]
  const weight = (i) => {
    const k = vowels.at(i)
    return Number(long(a[k])) + Math.max(0, (i === -1 ? a.length : vowels.at(i + 1) - 1) - k - 1)
  }
  return weight(-1) > 1
    ? vowels.at(-1)
    : weight(-2) > 0 || vowels.length === 2
      ? vowels.at(-2)
      : vowels.at(-3)
}
function parseWord(raw, first, pause, previous) {
  const letters =
    raw
      .replace(/ٱ/g, 'ا')
      .replace(/هَذ([َِ])/g, 'هَٰذ$1')
      .replace(/ذَلِك/g, 'ذَٰلِك')
      .replace(/لَكِن/g, 'لَٰكِن')
      .match(/[ء-غف-ي][ً-ْٰ]*/gu) || []
  const key = letters.map((x) => x[0]).join('')
  if (!key) return []
  const vowel = (ch) => (ch.includes('ْ') ? '' : ch.includes('ٰ') ? 'aː' : marks[ch.match(/[ً-ِ]/u)?.[0]] || '')
  let out = [],
    i = 0
  const wasl = () => {
    if (first) return
    let last = previous.at(-1)
    if (!last) return
    if (long(last)) previous[previous.length - 1] = last.slice(0, -1)
    else if (!isVowel(last)) previous.push('i')
  }
  if (['التي', 'الذي', 'الذين'].includes(key)) {
    wasl()
    return [
      ...(first ? ['ʔ', 'a'] : []),
      'l',
      'l',
      'a',
      key === 'التي' ? 't' : 'ð',
      'iː',
      ...(key === 'الذين' ? (pause ? ['n'] : ['n', 'a']) : []),
    ]
  }
  if (key === 'الله') {
    wasl()
    return [
      ...(first ? ['ʔ', 'a'] : []),
      'l',
      'lˤ',
      'ɑː',
      'h',
      ...(!pause && vowel(letters.at(-1)) ? [vowel(letters.at(-1))] : []),
    ]
  }
  const prefix = key.match(/^([وف]?[بك]?)(ال|لل)(?=.)/u)
  if (prefix) {
    for (const c of prefix[1]) {
      out.push(sounds[c], vowel(letters[i++]) || (c === 'ب' ? 'i' : 'a'))
    }
    if (prefix[2] === 'لل') out.push('l', 'i')
    else if (!i) {
      wasl()
      if (first) out.push('ʔ', 'a')
    }
    i += 2
    const base = letters[i][0]
    if ('تثدذرزسشصضطظلن'.includes(base)) {
      if (!letters[i].includes('ّ')) out.push(sounds[base])
    } else out.push('l')
    if (base === 'ا') {
      out.push('i')
      i++
    }
  } else if (key.startsWith('ا')) {
    wasl()
    if (first) out.push('ʔ', vowel(letters[0]) || (letters[2]?.includes('ُ') ? 'u' : 'i'))
    i++
  }
  for (; i < letters.length; i++) {
    const ch = letters[i],
      c = ch[0],
      last = i === letters.length - 1,
      v = vowel(ch)
    if ((c === 'ا' || c === 'ى') && i > 0 && letters[i - 1].includes('ً')) continue
    if (c === 'ا' || c === 'ى') {
      if (last && key[i - 1] === 'و' && out.at(-1) === 'uː') continue
      if (out.at(-1) === 'a') out[out.length - 1] = 'aː'
      else if (out.at(-1) !== 'aː') out.push('aː')
      continue
    }
    if (c === 'آ') {
      out.push('ʔ', 'aː')
      continue
    }
    if (ch.length === 1 && ((c === 'و' && out.at(-1) === 'u') || (c === 'ي' && out.at(-1) === 'i'))) {
      out[out.length - 1] += 'ː'
      continue
    }
    if (last && pause && c === 'ة') {
      if (!isVowel(out.at(-1))) out.push('a')
      continue
    }
    if (!sounds[c]) continue
    out.push(sounds[c])
    if (ch.includes('ّ')) out.push(sounds[c])
    const end = last || (i === letters.length - 2 && key.endsWith('ا') && ch.includes('ً'))
    if (/[ًٌٍ]/.test(ch)) {
      if (pause && end) {
        if (v === 'a') out.push('aː')
      } else out.push(v, 'n')
    } else if (v && !(pause && last && !long(v))) out.push(v)
  }
  return out
}
export function phonemes(line, symbols) {
  const parts = line.normalize('NFC').replace(/ـ/g, '').trim().split(/\s+/)
  const runs = []
  for (const [n, word] of parts.entries()) {
    const prev = runs.at(-1)
    const stop = punctuation[word.at(-1)]
    const phones = parseWord(word, !prev || !!prev.stop, !!stop || n === parts.length - 1, prev?.phones)
    if (!phones.length) throw Error('Invalid Arabic word')
    runs.push({ phones, stop })
  }
  const tokens = [1],
    stress = [0],
    offsets = []
  const push = (symbol, heavy = false) => {
    const id = symbols.indexOf(symbol)
    if (id < 0) throw Error('Unknown sound')
    tokens.push(id)
    stress.push(+heavy)
  }
  for (const [n, { phones, stop }] of runs.entries()) {
    offsets.push(tokens.length)
    const index = stressAt(phones)
    for (let i = 0; i < phones.length; i++) {
      let s = phones[i]
      if (
        (s === 'a' || s === 'aː') &&
        (emphatic.has(phones[i - 1]) ||
          emphatic.has(phones[i + 1]) ||
          ['r', 'ɣ', 'x'].includes(phones[i - 1]))
      )
        s = s.replace('a', 'ɑ')
      push(s, i === index)
    }
    if (stop) push(stop)
    else if (n < runs.length - 1) push('<sp>')
  }
  push('<eos>')
  if (tokens.length > 500) throw Error('Reply too long')
  return { tokens, stress, offsets }
}
