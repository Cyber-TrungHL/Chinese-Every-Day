// Hàm thuần (không dùng DOM) cho phần Giáo trình Boya.
// Dùng chung cho giao diện và cho script tạo file âm thanh (scripts/build-boya-audio.mjs).

const ROLE = /^([A-Z])：/

// Tách "A：câu" thành { who: 'A', text: 'câu' }
export function splitRole(line) {
  const m = line.match(ROLE)
  return m ? { who: m[1], text: line.slice(m[0].length) } : { who: null, text: line }
}

// Câu trong bài đọc dạng hội thoại: "大卫：你好！" → { who: '大卫', text: '你好！' }
export function splitSpeaker(line) {
  const m = line.match(/^([\p{Script=Han}A-Z]{1,4})：(.+)$/su)
  return m ? { who: m[1], text: m[2] } : { who: null, text: line }
}

// Bài luyện thay thế: điền giá trị của mỗi hàng vào {0}, {1}…
export function expandSub(sub) {
  return sub.rows.map((row) => sub.lines.map((l) => splitRole(l.replace(/\{(\d)\}/g, (_, k) => row[+k] ?? ''))))
}

// "A我B是C…" → các đoạn chữ và nhãn vị trí
export function parsePlace(q) {
  const parts = q.split(/([A-D])/)
  const out = []
  for (const p of parts) {
    if (/^[A-D]$/.test(p)) out.push({ slot: p })
    else if (p) out.push({ text: p })
  }
  return out
}

// Câu đúng (chữ Hán) của một câu hỏi, để hiển thị và đọc khi chấm
export function solution(item, type) {
  if (type === 'fill') return item.q.replace('___', item.answer)
  if (type === 'order') return (item.prefix || '') + item.answers[0] + (item.end || '')
  if (type === 'place') {
    return parsePlace(item.q)
      .map((p) => (p.slot ? (p.slot === item.answer ? item.word : '') : p.text))
      .join('')
  }
  return item.say || ''
}

const HAN = /\p{Script=Han}/u
export const hasHan = (s) => HAN.test(s || '')

// Âm tiết pinyin không dấu → bỏ dấu, ü giữ nguyên
export function plainSyllable(s) {
  return s
    .normalize('NFD')
    .replace(/[̀́̌̄]/g, '')
    .normalize('NFC')
    .toLowerCase()
}

const MARK = { 1: '̄', 2: '́', 3: '̌', 4: '̀' }

// Thanh điệu (1–4; 0 = thanh nhẹ / không dấu) của một âm tiết có dấu
export function toneOf(s) {
  const d = s.normalize('NFD')
  for (const [t, m] of Object.entries(MARK)) if (d.includes(m)) return +t
  return 0
}

// Bài 听后选择: mục "1. tiān—diàn" → ['tiān', 'diàn']
export const choicePair = (item) =>
  item
    .replace(/^\s*\d+\.\s*/, '')
    .split('—')
    .map((x) => x.trim())
    .filter(Boolean)

// Dòng bài nghe không có chỗ trống "__" là bài nghe – chọn (听后选择)
export const isChoiceDictation = (lines) => !lines.some((l) => l.includes('__'))

// Đặt dấu thanh cho âm tiết không dấu theo quy tắc: a, e trước; "ou" đặt trên o; còn lại đặt trên nguyên âm cuối
export function markTone(syl, tone) {
  if (!MARK[tone]) return syl
  const s = syl.normalize('NFC')
  let k = s.search(/[ae]/)
  if (k < 0) k = s.indexOf('ou')
  if (k < 0) {
    for (let j = s.length - 1; j >= 0; j--) if ('iouü'.includes(s[j])) { k = j; break }
  }
  if (k < 0) return s
  return (s.slice(0, k + 1) + MARK[tone]).normalize('NFC') + s.slice(k + 1)
}

// Đổi ngẫu nhiên thanh điệu của các âm tiết có dấu (tạo phương án nhiễu)
export function retone(py) {
  return py
    .normalize('NFD')
    .replace(/[̄́̌̀]/g, (m) => {
      const others = Object.values(MARK).filter((x) => x !== m)
      return others[Math.floor(Math.random() * others.length)]
    })
    .normalize('NFC')
}

// Ngẫu nhiên: 0 hoặc 1; thanh 1–4
export const coin = () => (Math.random() < 0.5 ? 0 : 1)
export const randTone = () => 1 + Math.floor(Math.random() * 4)

// Tên file âm tiết trong bộ Audio-CMN: ü viết là v (lü → lv)
export const sylFile = (syl, tone) => `${syl.replace(/ü/g, 'v')}${tone}`

// Mọi câu trong một mục chú thích / ngữ pháp: câu trích bài khóa (key), ví dụ theo từng thể (parts), ví dụ (ex).
// Một ví dụ là [zh, py, vi] · { ab: [[vai, zh, py, vi, câu tương đương?], …] } · { from: [zh, py, vi], to: [zh, py, vi] }
export function exampleTexts(g) {
  const out = []
  const one = (e) => {
    if (Array.isArray(e)) out.push({ text: e[0], who: null })
    else if (e.ab) for (const [who, zh, , , eq] of e.ab) {
      out.push({ text: zh, who })
      if (eq) out.push({ text: eq, who: null })
    }
    else if (e.from) out.push({ text: e.from[0], who: null }, { text: e.to[0], who: null })
  }
  for (const e of g.key || []) one(e)
  for (const p of g.parts || []) p.ex.forEach(one)
  for (const e of g.ex || []) one(e)
  for (const e of g.more || []) one(e)
  return out
}

// Danh sách mọi đoạn văn cần âm thanh của một bài: [{ text, who }]
export function lessonTexts(L) {
  const out = []
  // câu toàn chữ số (số điện thoại…) cũng cần file đọc, vì giọng trình duyệt đọc thành một số lớn
  const add = (text, who = null) => text && (hasHan(text) || /\d{3,}/.test(text)) && out.push({ text, who })
  for (const d of L.dialogs) {
    for (const [who, zh] of d.lines) add(zh, who)
    for (const q of d.questions || []) {
      add(q.q)
      q.options.forEach((o) => add(o))
    }
  }
  for (const g of [...L.notes, ...L.grammar]) for (const { text, who } of exampleTexts(g)) add(text, who)
  for (const [, , zh] of L.summary || []) add(zh)
  for (const b of L.book || []) {
    for (const x of [b, ...(b.parts || [])]) for (const [zh] of [...(x.prompts || []), ...(x.model || []), ...(x.sentences || [])]) add(zh)
  }
  for (const s of L.subs) for (const lines of expandSub(s)) for (const l of lines) add(l.text, l.who)
  for (const ex of Object.values(L.vocabEx || {})) for (const [zh] of ex) add(zh)
  for (const set of L.sets) {
    for (const [zh] of set.passage?.lines || []) {
      const { who, text } = splitSpeaker(zh)
      add(text, who)
    }
    for (const it of set.items) {
      const type = it.type || set.type
      add(solution(it, type))
      if (type === 'mcq' && it.q && hasHan(it.q) && !it.q.includes('_') && !set.passage) add(it.q.replace(/[【】]/g, ''))
    }
  }
  return out
}
