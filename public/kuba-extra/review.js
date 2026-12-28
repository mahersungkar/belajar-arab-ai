// Local feedback describes visible words only. No guessed speech or pronunciation scores.
function arabicWords(text) {
  return (
    text
      .normalize('NFKC')
      .replace(/[\u0640\u064b-\u065f\u0670]/g, '')
      .replace(/[إأآٱ]/g, 'ا')
      .match(/[ء-غف-ي]+/g) || []
  )
}
function localReview(unit, index, text) {
  const words = arabicWords(text),
    q = arabicWords(unit.questions[index][0]).join(' '),
    sentence = words.join(' ')
  const tips = []
  const repeats = words.filter((w, i) => w === words[i - 1])
  if (!words.length)
    tips.push(
      'Belum ada kata Arab yang terbaca. Periksa bahasa mikrofon atau tulis ulang dalam aksara Arab.',
    )
  else if (sentence === q)
    tips.push(
      'Transkrip sama dengan pertanyaan. Coba jawab dengan informasi tentang dirimu atau pendapatmu.',
    )
  else {
    if (repeats.length)
      tips.push(
        'Periksa pengulangan “' +
          repeats[0] +
          '”. Putar ulang untuk memastikan pengulangan ini memang disengaja.',
      )
    if (unit.id === 'taaruf-diri' && index === 0 && !words.includes('اسمي'))
      tips.push('Untuk menyebutkan nama, coba awali dengan اِسْمِي lalu sebutkan namamu.')
    else if (q.includes('لماذا') && !words.some((w) => /^لان|^لكي|^بسبب|^كي$|^حتي$/.test(w)))
      tips.push(
        'Pertanyaan ini meminta alasan. Beri satu alasan dengan لِأَنَّ atau jelaskan tujuanmu dengan لِكَيْ.',
      )
    else if (q.includes('من اين') && !words.includes('من'))
      tips.push('Coba sebutkan asal secara lengkap, misalnya أَنَا مِنْ مَالَانْجَ.')
    else if (words.length < 2 + ['A1', 'A2', 'B1', 'B2', 'C1'].indexOf(unit.level))
      tips.push('Kembangkan jawaban singkat ini menjadi satu kalimat dengan satu detail yang relevan.')
    if (
      ['B1', 'B2', 'C1'].includes(unit.level) &&
      !words.some((w) => /^(ثم|ولكن|لكن|لان|ايضا|لذلك|مثلا|بينما|بالتالي)/.test(w))
    )
      tips.push('Latih hubungan antargagasan. Tambahkan contoh dengan مَثَلًا atau kesimpulan dengan لِذَلِكَ.')
  }
  const known = unit.hints.find((h) =>
    (' ' + sentence + ' ').includes(' ' + arabicWords(h.arab).join(' ') + ' '),
  )
  if (!tips.length)
    tips.push(
      'Bandingkan jawaban dengan arti pertanyaan. Coba sampaikan sekali lagi dengan susunan berbeda tanpa membaca.',
    )
  return { words: words.length, tips, known: known?.arab || '' }
}
