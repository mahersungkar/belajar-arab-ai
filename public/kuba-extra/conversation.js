// Responses with pre-rendered speech for the public demo and offline fallback.
function guidedReply(session, turns, tutor = 'rasyid') {
  const bank = KUBA_PAIRS
  const normalize = (value) => arabicWords(value).join(' ')
  const history = turns.map((t) => normalize(t.answer))
  const last = history.at(-1)
  const current = turns.at(-1).question
  const prior = new Set(turns.map((t) => t.question))
  const q = normalize(current)
  const previous = history.slice(0, -1).join(' ')
  const is = (rx) => rx.test(last)
  const options = []
  const add = (...ids) => options.push(...ids)
  const ask = (regex, ...ids) => {
    if (is(regex)) add(...ids)
  }
  const oneWord = last.split(' ').length === 1
  if (turns.length >= 12 || is(/مع السلامه|مع السلامة|الي اللقاء|وداعا/))
    return { pair: bank[session.n > 66 ? 'close' : 'bye'], end: true }
  if (is(/لم افهم|لا افهم|لم اسمع|اعد السؤال|مره اخري|مرة اخري|كرر السؤال|تكلم ببطء/)) {
    return { pair: [...turns.at(-1).pair], slow: true, repeat: true }
  }
  const returned = is(/(^| )وانت( |$)/)
  if (is(/كيف حالك|كيف انت|كيف الحال/) || (returned && is(/بخير|بافضل حال/))) add('fine')
  if (is(/ما اسمك|من انت|ما هو اسمك|شو اسمك/) || (returned && /ما اسمك/.test(q))) add(tutor)
  if (is(/من اين انت|اين تسكن|اين تعيش/) || (returned && /من اين|اين تسكن/.test(q))) add('home')
  if (is(/ماذا تعمل|ما عملك|ما وظيفتك/) || returned) add('tutor')
  ask(/عليكم السلام|السلام عليكم/, 'salute')
  ask(/بخير|بافضل حال|الحمد لله/, 'well')
  if (is(/^(مرحبا|اهلا|صباح الخير|مساء الخير)$/)) add('hello')
  ask(/لا احب|لا افضل|اكره|لا اريد/, 'dislike')
  ask(/لا اتفق|لا اوافق|اعترض|اخالف/, 'disagree')
  ask(/لا اعرف|لا ادري|لست متاكدا|لست متاكدة/, 'help')
  if (current === bank.help[0] && is(/نعم|اجل/)) add('example')
  if (
    !is(/مالان|مالنج|مالنغ|جاكرت|سوراب|باندون|اندونيس|اسكن في|اعيش في|انا من |احب |هوايتي /) &&
    (is(/(^| )اسمي |^انا اسمي /) || (/ما اسمك/.test(q) && last.split(' ').length <= 2))
  ) {
    for (const [name, key] of [
      ['ماهر', 'maher'],
      ['محمد', 'muhammad'],
      ['احمد', 'ahmad'],
      ['علي', 'ali'],
      ['فاطمة', 'fatima'],
    ]) {
      if ((' ' + last + ' ').includes(' ' + name + ' ')) add(key)
    }
    if (
      is(/اسمي /) ||
      (!is(/من |اعمل|طالب|معلم|مدرس|احب|اسكن|اقرا|ادرس|طبيب|مهندس|اندونيس|مالان|جاكرت|سوراب/) && oneWord)
    )
      add('intro')
  }
  ask(/مالانج|مالانغ|مالانق|مالنج|مالنغ/, 'malang', 'city', 'city2')
  ask(/جاكرتا|جاكرتة/, 'jakarta', 'city', 'city2')
  ask(/سورابايا|سوربايا/, 'surabaya', 'city', 'city2')
  ask(/باندونج|باندونغ/, 'bandung', 'city2')
  ask(/اندونيس|اندنيس/, 'indonesia', 'city', 'city2')
  ask(/امطار|تمطر|مطر|ممطر/, 'rain')
  ask(/الجو حار|حرارة|^حار/, 'hot')
  ask(/بارد|برد شديد/, 'cold')
  if (/الجو|الطقس/.test(q)) ask(/مشمس|جميل|لطيف|معتدل/, 'weather')
  ask(/قران|كتاب الله/, 'quran', 'recite', 'memorize')
  ask(/حفظ|احفظ/, 'memorize')
  ask(/عمرة|العمرة/, 'umrah', 'mecca')
  ask(/مكة/, 'mecca')
  ask(/المدينة المنورة|النبوي/, 'madinah')
  ask(/مسجد|صلاة|اصلي/, 'mosque')
  ask(/كرة القدم|كره القدم|كرة قدم|كره قدم|القدم/, 'football', 'team')
  ask(/مسبح|سباحة|اسبح/, 'swim', 'sport')
  ask(/رياضة|رياضي|الجري|سلة|تنس|الركض/, 'sport', 'when')
  ask(/كوميد|مضحك/, 'comedy', 'movies')
  ask(/افلام|فيلم|فلم|سينما/, 'movies', 'film2')
  ask(/القصص|رواية|روايات/, 'stories', 'reading')
  ask(/قهوة|قهوه/, 'coffee', 'when')
  ask(/شاي/, 'tea', 'when')
  ask(/الارز|^ارز| ارز |الرز/, 'rice', 'meal')
  ask(/طعام|بيتزا|فاكهة|تفاح|دجاج|خبز|لحم|اطبخ|طبخ|سمك|اكل |فطور|بيض/, 'food', 'meal')
  ask(/الهندسة|مهندس/, 'engineer')
  ask(/طبيب|الطب /, 'doctor')
  if (session.n >= 45) {
    ask(/دراسة علمية|البحث|ابحاث|بحثي|اطروحة|رسالة الدكتوراه|المنحة/, 'research', 'method', 'impact')
    ask(/الذكاء الاصطناعي|تكنولوج|تقنية|تقنيات|الانترنت|الحاسوب|الاجهزة/, 'tech', 'impact')
    ask(/التعليم|التدريس|في الصف/, 'education', 'impact')
    ask(/البيئة|التلوث|المناخ|النفايات/, 'environment', 'impact')
    ask(/المجتمع|مستقبل|الناس/, 'impact', 'compare')
    ask(/رايي|اعتقد|اري ان|اوافق|اتفق/, 'agree', 'opposite')
    ask(/مشكلة|صعب|تحدي|صعوبة|عقبة/, 'challenge')
    ask(/خطتي|اخطط|سوف|انوي/, 'plan')
  }
  const teacher = /معلم|مدرس(?:ة | |$)|ادرس الطلاب|استاذ/.test(last) && !is(/المدرسة|في مدرسة|الي مدرسة/)
  if (is(/العربية/) && (teacher || current === bank.teacher[0] || is(/ادرس لل|اعلم /))) add('teacherAr')
  if (teacher) add('teacher', 'work')
  ask(/طالب|تلميذ|جامعة|المدرسة/, 'student', 'when')
  ask(/العربي|لغة|لغات/, 'arabic', 'practice')
  ask(/عمل|وظيفة|تاجر|شركة|مكتب/, 'work', 'job')
  ask(/اسافر|السفر|رحلة|زيارة/, 'travel', 'when')
  ask(/سيارة|حافلة|قطار|تاكسي|دراجة|باص|طائرة/, 'transport')
  ask(/غالي|مرتفع|باهظ/, 'expensive')
  ask(/سعر|ريال|روبية|دولار/, 'price')
  ask(/قميص|ثوب|ملابس|فستان/, 'shop')
  ask(/احمر|اخضر|ابيض|ازرق|اسود|اصفر|وردي/, 'colour')
  ask(/قطتي|قطة|كلب|عصفور|ارنب/, 'pet')
  ask(/الم في|اشعر بالم|يوجعني|يؤلمني|مريض|صداع/, 'sick')
  ask(/فقدت|ضاعت|اضعت|ضاع مني/, 'lost')
  if (is(/مع (اصدقائي|صديق|اصحاب|زملائي)/)) add('friends')
  ask(/اخوتي|اخوان|اخواني|اختي|اخوات|اخي/, 'siblings', 'family')
  ask(/اطفال|اولادي|ابنائي|ابني|بنتي/, 'children', 'family')
  ask(/عائل|اسرت|والد|امي|ابي |اخوات|ابوي|زوجتي|زوجي/, 'family', 'parent')
  if (current === bank.reading[0] || is(/قرات كتاب/)) add('reading2')
  if (current === bank.movies[0]) add('film2')
  ask(/كتب|قراءة|كتاب|اقرا|مطالعة/, 'reading', 'reading2')
  ask(/اسكن|اقيم|اعيش|مدينتي|^انا من |^من /, 'city', 'city2')
  if (/مدينة|من اين|اين تسكن/.test(q) && !is(/^نعم|^لا /)) add('city', 'city2')
  if (/كرة القدم/.test(previous) && is(/العب|النادي|الفريق|مع /)) add('team')
  ask(/الساعة|صباحا|مساء|يوم|الجمعة|السبت|الاثنين|الثلاثاء|الاربعاء|الخميس|الاحد/, 'time')
  ask(/لان|بسبب|لكي/, 'because', 'detail')
  ask(/احب|افضل|يعجبني/, 'like', 'when')
  ask(/^(لا|كلا)$/, 'no')
  ask(/^(نعم|اجل|صحيح|طبعا)$/, 'yes')
  const key = options.find((k) => !prior.has(bank[k][0]))
  if (key) return { pair: bank[key] }
  // Stay in the unit for unknown replies. Never infer that an unmatched reply was correct.
  const unused = session.questions.find(([arab]) => !prior.has(arab))
  const general =
    session.n <= 44
      ? ['more', 'reason', 'when', 'where', 'detail', 'like']
      : ['reason', 'detail', 'compare', 'opposite', 'more']
  const fallback = general.find((k) => !prior.has(bank[k][0]))
  const pair =
    (turns.length % 2 === 1 && fallback ? bank[fallback] : unused || bank[fallback]) || bank.thanks
  return { pair, end: pair === bank.thanks }
}
