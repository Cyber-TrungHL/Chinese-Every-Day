// Tạo file âm thanh cho phần Giáo trình Boya (chạy tay khi thêm / sửa bài, rồi commit kết quả):
//   node scripts/build-boya-audio.mjs
// Cần mạng và Python có gói edge-tts (pip install edge-tts).
//
// Nguồn âm thanh:
//  - Âm tiết và từ vựng: bản ghi giọng người thật của Audio-CMN
//    (https://github.com/hugolpz/audio-cmn, CC BY-SA 4.0: Chen Wang, Yue Tan, Hugo Lopez, Nicolas Vion)
//  - Hội thoại, câu ví dụ, câu bài tập và từ không có trong Audio-CMN: giọng đọc neural zh-CN của
//    Microsoft Edge (edge-tts), mỗi nhân vật một giọng.
// Kết quả: public/audio/boya/{s,w,t}/*.mp3 và src/data/boya/audio.json (bảng tra cứu).
// Chạy lại chỉ tạo file còn thiếu.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { LESSONS, pron, voiceOf, VOICES } from '../src/data/boya/index.js'
import { lessonTexts, hasHan, plainSyllable, sylFile, choicePair, isChoiceDictation } from '../src/lib/boya.js'

const root = fileURLToPath(new URL('..', import.meta.url))
const outDir = join(root, 'public', 'audio', 'boya')
const manifestPath = join(root, 'src', 'data', 'boya', 'audio.json')
const CMN = 'https://raw.githubusercontent.com/hugolpz/audio-cmn/master/64k'
const RATE = '-10%'
for (const d of ['s', 'w', 't']) mkdirSync(join(outDir, d), { recursive: true })

const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 10)
const old = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {}
const manifest = { s: [], w: {}, t: {} }

// Đọc chữ số theo cách sách dạy (Bài 8, 9): giá tiền “元” đọc thành 元/角/分, giờ “8：00” → 八点,
// số có từ 3 chữ số trở lên (phòng, điện thoại, tuyến xe) đọc từng chữ số với 1 = 幺 (yāo), số nhỏ đọc bình thường.
const DIG = '零一二三四五六七八九'
const cardinal = (n) => {
  n = Number(n)
  if (n < 10) return DIG[n]
  if (n < 20) return '十' + (n % 10 ? DIG[n % 10] : '')
  if (n < 100) return DIG[Math.floor(n / 10)] + '十' + (n % 10 ? DIG[n % 10] : '')
  if (n < 1000) {
    const r = n % 100
    return DIG[Math.floor(n / 100)] + '百' + (r === 0 ? '' : r < 10 ? '零' + DIG[r] : r < 20 ? '一' + cardinal(r) : cardinal(r))
  }
  return String(n).split('').map((d) => DIG[d]).join('')
}
const sayNumbers = (s) =>
  s
    .replace(/(\d+)(?:\.(\d)(\d)?)?元/g, (_, y, j, f) => cardinal(y) + '元' + (j && j !== '0' ? DIG[j] + '角' : '') + (f && f !== '0' ? DIG[f] + '分' : ''))
    .replace(/(\d{1,2})[：:](\d\d)/g, (_, h, m) => cardinal(h) + '点' + (m === '00' ? '' : m[0] === '0' ? '零' + DIG[m[1]] : cardinal(m)))
    // Năm đọc từng chữ số nhưng 1 = 一 (一九一九年); số dài khác (số phòng, điện thoại) đọc 1 = 幺
    .replace(/(\d{4})年/g, (_, d) => d.split('').map((c) => DIG[c]).join('') + '年')
    .replace(/\d{3,}/g, (d) => d.split('').map((c) => (c === '1' ? '幺' : DIG[c])).join(''))
    .replace(/\d{1,2}/g, cardinal)

// Bỏ phần giải thích tiếng Việt trong ngoặc, dấu gạch chân, nhãn vai “A：” và số thứ tự đầu dòng trước khi đọc
const ttsText = (s) =>
  sayNumbers(
    s
      .replace(/（[^）]*[A-Za-zÀ-ỹ][^）]*）/g, '')
      .replace(/[【】]/g, '')
      .replace(/——/g, '，')
      .replace(/\s*\/\s*/g, '，')
      .replace(/(^|\n)\s*(\d+\.(?!\d)\s*)?([A-Z]：)?/g, '$1')
      .replace(/\n/g, ' '),
  )

async function fetchTo(url, file) {
  if (existsSync(file) && statSync(file).size > 500) return true
  for (let attempt = 1; ; attempt++) {
    try {
      const r = await fetch(url)
      if (r.status === 404) return false
      if (!r.ok) throw new Error(`HTTP ${r.status}`)
      writeFileSync(file, Buffer.from(await r.arrayBuffer()))
      return true
    } catch (e) {
      if (attempt >= 4) {
        console.error(`  không tải được ${url}: ${e.message}`)
        return false
      }
      await new Promise((r) => setTimeout(r, 800 * attempt))
    }
  }
}

function tts(text, voice, file) {
  if (existsSync(file) && statSync(file).size > 500) return Promise.resolve(true)
  return new Promise((resolve) => {
    const p = spawn('python', ['-m', 'edge_tts', '--voice', voice, `--rate=${RATE}`, '--text', ttsText(text), '--write-media', file], { stdio: ['ignore', 'ignore', 'pipe'] })
    let err = ''
    p.stderr.on('data', (d) => (err += d))
    p.on('close', (code) => {
      if (code !== 0) console.error(`  lỗi TTS "${text}": ${err.trim().split('\n').pop()}`)
      resolve(code === 0)
    })
  })
}

async function pool(jobs, n) {
  let i = 0
  let done = 0
  const worker = async () => {
    while (i < jobs.length) {
      const job = jobs[i++]
      await job()
      if (++done % 50 === 0) console.log(`  … ${done}/${jobs.length}`)
    }
  }
  await Promise.all(Array.from({ length: n }, worker))
}

// ---------- Thu thập nội dung ----------
const sentences = new Map() // key "voice|text" → { text, voice }
const words = new Set()
const syllables = new Set() // không dấu, ví dụ "ba"

const addSentence = (text, who) => {
  if (!text || !(hasHan(text) || /\d{3,}/.test(text))) return
  const voice = voiceOf(who)
  sentences.set(`${voice}|${text}`, { text, voice })
}
const addWord = (hz) => hz && hasHan(hz) && words.add(hz)

for (const L of Object.values(LESSONS)) {
  for (const { text, who } of lessonTexts(L)) addSentence(text, who)
  for (const [hz] of L.vocab) addWord(hz)
  for (const [hz] of L.names) addWord(hz)
  for (const [, hz] of L.sounds?.words || []) addWord(hz)
  for (const row of L.sounds?.table?.cells || []) row.forEach((s) => s && syllables.add(s))
  for (const b of L.book || []) for (const p of b.parts || []) {
    for (const [, hz] of p.words || []) addWord(hz)
    for (const row of p.table?.cells || []) row.forEach((s) => s && syllables.add(s))
    // 听后选择: các âm tiết trong từng cặp, để bấm nghe so sánh
    if (p.kind === 'dictation' && isChoiceDictation(p.lines)) {
      for (const l of p.lines) for (const item of l.split('　')) choicePair(item).forEach((s) => syllables.add(plainSyllable(s)))
    }
  }
}
for (const [zh] of [...pron.daily, ...pron.classroom]) addSentence(zh)
for (const c of pron.changes) for (const [hz] of c.ex) hz.split(' → ').forEach(addWord)
for (const g of pron.review) for (const pair of g.pairs) for (const [, hz] of pair) addWord(hz)
for (const [hz] of pron.combos) addWord(hz)
for (const [hz] of pron.markWords) addWord(hz)
for (const [, , hz] of pron.tones) addWord(hz)
for (const row of pron.initials) for (const c of row[3].split(' ')) addWord(c)
for (const d of pron.drills) for (const p of d.pairs) p.split('-').forEach((s) => syllables.add(s))
pron.toneSyllables.forEach((s) => syllables.add(s))
for (const t of pron.tones) syllables.add(plainSyllable(t[1]))
Object.values(pron.initialSyl).forEach((s) => syllables.add(s))
Object.values(pron.finalSyl).forEach((s) => syllables.add(s))

// ---------- Âm tiết (Audio-CMN) ----------
console.log(`Âm tiết: ${syllables.size}`)
const sylJobs = []
for (const syl of syllables) {
  for (const tone of [1, 2, 3, 4]) {
    const name = sylFile(syl, tone)
    sylJobs.push(async () => {
      if (await fetchTo(`${CMN}/syllabs/cmn-${name}.mp3`, join(outDir, 's', `${name}.mp3`))) manifest.s.push(name)
    })
  }
}
await pool(sylJobs, 8)
manifest.s.sort()

// ---------- Từ vựng: ưu tiên giọng người thật, thiếu thì dùng TTS ----------
console.log(`Từ vựng: ${words.size}`)
const wordJobs = [...words].map((hz) => async () => {
  const file = `${hash('w|' + hz)}.mp3`
  const dest = join(outDir, 'w', file)
  if (await fetchTo(`${CMN}/hsk/cmn-${encodeURIComponent(hz)}.mp3`, dest)) manifest.w[hz] = `w/${file}`
  else if (await tts(hz, VOICES.default, dest)) manifest.w[hz] = `w/${file}`
})
await pool(wordJobs, 6)

// ---------- Câu (TTS) ----------
console.log(`Câu: ${sentences.size}`)
const sentJobs = [...sentences].map(([key, { text, voice }]) => async () => {
  const file = `${hash(key)}.mp3`
  if (await tts(text, voice, join(outDir, 't', file))) manifest.t[key] = `t/${file}`
})
await pool(sentJobs, 6)

const sortObj = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)))
manifest.w = sortObj(manifest.w)
manifest.t = sortObj(manifest.t)
writeFileSync(manifestPath, JSON.stringify(manifest, null, 0) + '\n')
const human = Object.values(manifest.w).length
console.log(`Xong: ${manifest.s.length} file âm tiết, ${human} từ, ${Object.keys(manifest.t).length} câu.` + (old.t ? ` (trước: ${Object.keys(old.t).length} câu)` : ''))
