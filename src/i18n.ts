// Interface language: a string dictionary and a DOM applier. No framework:
// static markup declares keys with data-i18n* attributes, dynamic messages
// call t() at the moment they are built. Adding a language is one entry in
// STRINGS plus a test assertion in tests/i18n.test.ts.

export type Lang = 'en' | 'ru';

export const LANGS: Lang[] = ['en', 'ru'];

const EN = {
  'loader.loading': 'Loading…',
  'loader.engine': 'Loading engine…',
  'loader.starting': 'Starting engine…',
  'loader.failed': 'Could not load the engine. Check your connection and reload the page.',

  'help.control.label': 'Control',
  'help.control.short': 'Control',
  'help.control.tip':
    'Square control: green squares are safe for your pieces, red ones would lose material, yellow ones mean an even trade.',
  'help.hanging.label': 'Hanging',
  'help.hanging.short': 'Hanging',
  'help.hanging.tip':
    'Hanging pieces. Red ring: your piece can be won. Green ring: you can win theirs.',
  'help.threats.label': 'Threats',
  'help.threats.short': 'Threats',
  'help.threats.tip':
    "Threat detector: shows what your opponent would play if it were their move again.",
  'help.safeMoves.label': 'Safe moves',
  'help.safeMoves.short': 'Safe',
  'help.safeMoves.tip':
    'Safe-move colors: when you pick up a piece, its target squares turn green (safe), yellow (even trade) or red (loses material).',
  'help.antiBlunder.label': 'Anti-blunder',
  'help.antiBlunder.short': 'Blunder',
  'help.antiBlunder.tip': 'Anti-blunder: checks every move with the engine and stops blunders.',
  'help.feedback.label': 'Feedback',
  'help.feedback.short': 'Feedback',
  'help.feedback.tip': 'Move feedback: rates each of your moves and names the best one.',
  'help.evalBar.label': 'Eval bar',
  'help.evalBar.short': 'Eval',
  'help.evalBar.tip': 'Evaluation bar: who is better, according to the engine.',
  'options.control': 'Control options',
  'options.antiBlunder': 'Anti-blunder options',

  'pop.new.title': 'New game',
  'pop.playAs': 'Play as',
  'pop.white': 'White',
  'pop.random': 'Random',
  'pop.black': 'Black',
  'pop.level': 'Level',
  'pop.start': 'Start game',

  'pop.control.desc':
    "Green: a piece of yours can stand there safely, or your opponent's cannot. Red: yours would be lost. Yellow: an even trade.",
  'pop.counts': 'Show counts',
  'pop.counts.hint': 'How many of your pieces and theirs attack each square.',
  'pop.anti.desc': 'Checks every move with the engine and does not let you play a blunder.',
  'pop.strict': 'Catch mistakes too',
  'pop.strict.hint': 'Not only blunders.',

  'mat.top': 'Material: top side',
  'mat.bottom': 'Material: bottom side',
  'btn.hint': 'Hint',
  'btn.hint.tip': 'First shows which piece to move, then the move',
  'btn.takeback': 'Takeback',
  'btn.flip': 'Flip',
  'btn.flip.tip': 'Flip the board',
  'btn.resign': 'Resign',
  'btn.pgn': 'Copy PGN',
  'nav.first': 'First move',
  'nav.first.tip': 'First move (↑ / Home)',
  'nav.prev': 'Previous move',
  'nav.prev.tip': 'Previous move (←)',
  'nav.next': 'Next move',
  'nav.next.tip': 'Next move (→)',
  'nav.last': 'Current position',
  'nav.last.tip': 'Current position (↓ / End)',
  'sound.tip': 'Sound effects',
  'logo.tip': 'chess with training wheels',
  'lang.tip': 'Language / Язык',
  'footer':
    'Free software under the GPL-3.0. Engine: Stockfish 19 (stockfish.js). Rules: chess.js. Pieces: Colin M.L. Burnett. Everything runs in your browser.',
  'moves.empty': 'No moves yet',

  'status.you': 'Your move',
  'status.youCheck': 'Your move: you are in check!',
  'status.them': 'Engine is thinking…',
  'status.checking': 'Checking your move…',
  'result.mateLost': 'Checkmate. You lost.',
  'result.mateWon': 'Checkmate. You won!',
  'result.stalemate': 'Draw by stalemate.',
  'result.repetition': 'Draw by threefold repetition.',
  'result.material': 'Draw by insufficient material.',
  'result.fifty': 'Draw by the fifty-move rule.',
  'result.resigned': 'You resigned.',
  'new.white': 'You play White. Good luck!',
  'new.black': 'You play Black. Good luck!',
  'new.restored': 'Welcome back. Your game was restored.',
  'takeback.done': 'Move taken back.',
  'pgn.copied': 'PGN copied to the clipboard.',

  'verdict.best': 'Best move!',
  'verdict.good': 'Good move.',
  'verdict.inaccuracy': 'Inaccuracy.',
  'verdict.mistake': 'Mistake.',
  'verdict.blunder': 'Blunder!',
  'feedback.bestWas': 'Best was <b>{move}</b>.',
  'blocked.blunder': '<b>{san}</b> would be a blunder.',
  'blocked.mistake': '<b>{san}</b> would be a mistake.',
  'blocked.tryAgain': ' Try another move. ',
  'why.title': 'Why?',
  'why.mateIn': 'it allows mate in {n}',
  'why.missedMate': 'it misses a forced mate',
  'why.evalDrop': 'the evaluation goes from {a} to {b}',
  'why.watchOut': '. Watch out for <b>{move}</b>',
  'threat.note': '⚠ Threat: your opponent wants to play <b>{san}</b>{mate}.',
  'threat.mate': ' (mate in {n})',
  'hint.piece':
    'Hint: look at your <b>{piece}</b> on <b>{from}</b>. Press Hint again to see the move.',
  'hint.move': "Hint: the engine's best move is <b>{san}</b>.",
  'assists': 'Hints {h} · Takebacks {t} · Blunders stopped {s}',

  'exp.intro': 'The engine suggests <b>{san}</b>.',
  'exp.mate': 'It delivers mate.',
  'exp.check': 'It gives check.',
  'exp.captures': 'It wins the {piece}.',
  'exp.defends': 'It covers your {piece} on {sq}.',
  'exp.attacks': 'It threatens to win their {piece} on {sq}.',
  'exp.stops': 'It defuses the opponent’s {threat}.',
  'exp.remains': 'Careful: {threat} still works for the opponent.',
  'ai.eval': 'Eval: {a} → {b}.',
  'ai.label': 'AI',
  'ai.apiFailed': 'AI request failed: {err}',
  'settings.tip': 'Settings',
  'settings.lang': 'Language',
  'ai.desc': 'Hints are explained by the engine facts. Optionally, an OpenAI-compatible chat API (for example Groq) can rephrase them; the key is stored only in this browser.',
  'ai.apiToggle': 'Explain hints with an online AI',
  'ai.endpoint': 'Endpoint',
  'ai.model': 'Model',
  'ai.key': 'API key',
  'ai.endpointDefault': 'https://api.groq.com/openai/v1/chat/completions',
  'ai.modelDefault': 'openai/gpt-oss-20b',

  'piece.p': 'pawn',
  'piece.n': 'knight',
  'piece.b': 'bishop',
  'piece.r': 'rook',
  'piece.q': 'queen',
  'piece.k': 'king',
  'piece.acc.p': 'pawn',
  'piece.acc.n': 'knight',
  'piece.acc.b': 'bishop',
  'piece.acc.r': 'rook',
  'piece.acc.q': 'queen',
  'piece.acc.k': 'king',
  'promo.q': 'Queen',
  'promo.n': 'Knight',
  'promo.r': 'Rook',
  'promo.b': 'Bishop',
};

const RU: Record<keyof typeof EN, string> = {
  'loader.loading': 'Загрузка…',
  'loader.engine': 'Загружаю движок…',
  'loader.starting': 'Запускаю движок…',
  'loader.failed': 'Не удалось загрузить движок. Проверьте соединение и обновите страницу.',

  'help.control.label': 'Контроль',
  'help.control.short': 'Контроль',
  'help.control.tip':
    'Контроль клеток: зелёные клетки безопасны для ваших фигур, на красных вы потеряете материал, жёлтые — размен.',
  'help.hanging.label': 'Висячие',
  'help.hanging.short': 'Висячие',
  'help.hanging.tip':
    'Висячие фигуры. Красное кольцо: вашу фигуру можно выиграть. Зелёное: вы можете выиграть чужую.',
  'help.threats.label': 'Угрозы',
  'help.threats.short': 'Угрозы',
  'help.threats.tip':
    'Детектор угроз: показывает, что сыграл бы соперник, если бы ход снова был у него.',
  'help.safeMoves.label': 'Безопасность',
  'help.safeMoves.short': 'Безопасн.',
  'help.safeMoves.tip':
    'Цвета безопасности: когда вы берёте фигуру, её клетки-цели окрашиваются: зелёный (безопасно), жёлтый (размен) или красный (потеря материала).',
  'help.antiBlunder.label': 'Анти-зевок',
  'help.antiBlunder.short': 'Зевок',
  'help.antiBlunder.tip': 'Анти-зевок: проверяет каждый ход движком и не даёт сыграть зевок.',
  'help.feedback.label': 'Разбор ходов',
  'help.feedback.short': 'Разбор',
  'help.feedback.tip': 'Разбор ходов: оценивает каждый ваш ход и называет лучший.',
  'help.evalBar.label': 'Оценка',
  'help.evalBar.short': 'Оценка',
  'help.evalBar.tip': 'Шкала оценки: кто лучше, по мнению движка.',
  'options.control': 'Настройки контроля',
  'options.antiBlunder': 'Настройки анти-зевка',

  'pop.new.title': 'Новая партия',
  'pop.playAs': 'Играете за',
  'pop.white': 'Белых',
  'pop.random': 'Случайно',
  'pop.black': 'Чёрных',
  'pop.level': 'Уровень',
  'pop.start': 'Начать партию',

  'pop.control.desc':
    'Зелёный: ваша фигура может встать здесь безопасно, или чужая не может. Красный: ваша потеряется. Жёлтый: размен.',
  'pop.counts': 'Показывать счёт',
  'pop.counts.hint': 'Сколько ваших и чужих фигур атакует каждую клетку.',
  'pop.anti.desc': 'Проверяет каждый ход движком и не даёт сыграть зевок.',
  'pop.strict': 'Ловить и ошибки',
  'pop.strict.hint': 'Не только зевки.',

  'mat.top': 'Материал: верхняя сторона',
  'mat.bottom': 'Материал: нижняя сторона',
  'btn.hint': 'Подсказка',
  'btn.hint.tip': 'Сначала показывает фигуру, потом ход',
  'btn.takeback': 'Ход назад',
  'btn.flip': 'Перевернуть',
  'btn.flip.tip': 'Перевернуть доску',
  'btn.resign': 'Сдаться',
  'btn.pgn': 'Скопировать PGN',
  'nav.first': 'Начало',
  'nav.first.tip': 'Начало партии (↑ / Home)',
  'nav.prev': 'Предыдущий ход',
  'nav.prev.tip': 'Предыдущий ход (←)',
  'nav.next': 'Следующий ход',
  'nav.next.tip': 'Следующий ход (→)',
  'nav.last': 'Текущая позиция',
  'nav.last.tip': 'Текущая позиция (↓ / End)',
  'sound.tip': 'Звуки',
  'logo.tip': 'шахматы с тренировочными колёсиками',
  'lang.tip': 'Language / Язык',
  'footer':
    'Свободное ПО под лицензией GPL-3.0. Движок: Stockfish 19 (stockfish.js). Правила: chess.js. Фигуры: Colin M.L. Burnett. Всё работает в вашем браузере.',
  'moves.empty': 'Ходов ещё нет',

  'status.you': 'Ваш ход',
  'status.youCheck': 'Ваш ход: вам шах!',
  'status.them': 'Движок думает…',
  'status.checking': 'Проверяю ход…',
  'result.mateLost': 'Мат. Вы проиграли.',
  'result.mateWon': 'Мат. Вы победили!',
  'result.stalemate': 'Ничья: пат.',
  'result.repetition': 'Ничья: троекратное повторение.',
  'result.material': 'Ничья: недостаточно материала.',
  'result.fifty': 'Ничья: правило 50 ходов.',
  'result.resigned': 'Вы сдались.',
  'new.white': 'Вы играете белыми. Удачи!',
  'new.black': 'Вы играете чёрными. Удачи!',
  'new.restored': 'С возвращением. Партия восстановлена.',
  'takeback.done': 'Ход взят назад.',
  'pgn.copied': 'PGN скопирован в буфер обмена.',

  'verdict.best': 'Лучший ход!',
  'verdict.good': 'Хороший ход.',
  'verdict.inaccuracy': 'Неточность.',
  'verdict.mistake': 'Ошибка.',
  'verdict.blunder': 'Зевок!',
  'feedback.bestWas': 'Лучше было <b>{move}</b>.',
  'blocked.blunder': '<b>{san}</b> — зевок.',
  'blocked.mistake': '<b>{san}</b> — ошибка.',
  'blocked.tryAgain': ' Попробуйте другой ход. ',
  'why.title': 'Почему?',
  'why.mateIn': 'это позволяет мат в {n}',
  'why.missedMate': 'упущен форсированный мат',
  'why.evalDrop': 'оценка меняется с {a} на {b}',
  'why.watchOut': '. Остерегайтесь <b>{move}</b>',
  'threat.note': '⚠ Угроза: соперник хочет сыграть <b>{san}</b>{mate}.',
  'threat.mate': ' (мат в {n})',
  'hint.piece':
    'Подсказка: посмотрите на вашу <b>{piece}</b> на <b>{from}</b>. Нажмите «Подсказка» ещё раз, чтобы увидеть ход.',
  'hint.move': 'Подсказка: лучший ход движка — <b>{san}</b>.',
  'assists': 'Подсказки {h} · Откаты {t} · Зевков остановлено {s}',

  'exp.intro': 'Движок предлагает <b>{san}</b>.',
  'exp.mate': 'Это мат.',
  'exp.check': 'Это шах.',
  'exp.captures': 'Забирает {piece}.',
  'exp.defends': 'Прикрывает вашу {piece} на {sq}.',
  'exp.attacks': 'Угрожает забрать {piece} соперника на {sq}.',
  'exp.stops': 'Нейтрализует угрозу соперника {threat}.',
  'exp.remains': 'Осторожно: {threat} всё ещё работает у соперника.',
  'ai.eval': 'Оценка: {a} → {b}.',
  'ai.label': 'ИИ',
  'ai.apiFailed': 'Ошибка запроса к ИИ: {err}',
  'settings.tip': 'Настройки',
  'settings.lang': 'Язык',
  'ai.desc': 'Подсказку объясняют факты, которые уже посчитал движок. Дополнительно можно подключить OpenAI-совместимый чат-API (например, Groq), чтобы переписать разбор живым языком; ключ хранится только в этом браузере.',
  'ai.apiToggle': 'Объяснять подсказку через онлайн-ИИ',
  'ai.endpoint': 'Адрес API',
  'ai.model': 'Модель',
  'ai.key': 'Ключ API',
  'ai.endpointDefault': 'https://api.groq.com/openai/v1/chat/completions',
  'ai.modelDefault': 'openai/gpt-oss-20b',

  'piece.p': 'пешка',
  'piece.n': 'конь',
  'piece.b': 'слон',
  'piece.r': 'ладья',
  'piece.q': 'ферзь',
  'piece.k': 'король',
  'piece.acc.p': 'пешку',
  'piece.acc.n': 'коня',
  'piece.acc.b': 'слона',
  'piece.acc.r': 'ладью',
  'piece.acc.q': 'ферзя',
  'piece.acc.k': 'короля',
  'promo.q': 'Ферзь',
  'promo.n': 'Конь',
  'promo.r': 'Ладья',
  'promo.b': 'Слон',
};

export const STRINGS: Record<Lang, Record<string, string>> = { en: EN, ru: RU };

let lang: Lang = 'en';

export function getLang(): Lang {
  return lang;
}

export function setLang(l: Lang) {
  lang = l;
}

export function detectLang(): Lang {
  return (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('ru')
    ? 'ru'
    : 'en');
}

/** Other language in LANGS, for a toggle button. */
export function otherLang(): Lang {
  return LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
}

/** Translate `key` with `{name}` interpolation, falling back to English. */
export function t(key: string, params?: Record<string, string | number>): string {
  let s = STRINGS[lang][key] ?? STRINGS.en[key] ?? key;
  if (params)
    for (const [k, v] of Object.entries(params)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

/** Piece name for alt texts and hint messages. */
export function pieceName(type: string): string {
  return t(`piece.${type}`);
}

/** Swap the text of every element carrying a data-i18n* attribute. */
export function applyTranslations(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n!);
  });
  root.querySelectorAll<HTMLElement>('[data-i18n-title]').forEach((el) => {
    el.title = t(el.dataset.i18nTitle!);
  });
  root.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria!));
  });
  root.querySelectorAll<HTMLElement>('[data-i18n-short]').forEach((el) => {
    el.dataset.short = t(el.dataset.i18nShort!);
  });
  root.querySelectorAll<HTMLElement>('[data-i18n-empty]').forEach((el) => {
    el.dataset.empty = t(el.dataset.i18nEmpty!);
  });
}
