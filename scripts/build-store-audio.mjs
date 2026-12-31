// Tạo file âm thanh cho trang Cửa hàng tiện lợi (chạy tay khi thêm / sửa câu, rồi commit kết quả):
//   node scripts/build-store-audio.mjs
// Cần mạng và Python có gói edge-tts (pip install edge-tts).
//
// Giọng đọc neural zh-CN của Microsoft Edge: nhân viên ('me') giọng nữ, khách ('guest') giọng nam.
// Kết quả: public/audio/store/*.mp3 và src/data/store/audio.json (bảng tra cứu).
// Chạy lại chỉ tạo file còn thiếu; file không còn dùng thì báo tên chứ không tự xóa.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PRODUCTS } from '../src/data/store/products.js'
import { WORDS } from '../src/data/store/words.js'
import { PHRASES } from '../src/data/store/phrases.js'
import { DIALOGS } from '../src/data/store/dialogs.js'
import { PRICES } from '../src/data/store/prices.js'
import { wonReading } from '../src/lib/won.js'

const root = fileURLToPath(new URL('..', import.meta.url))
const outDir = join(root, 'public', 'audio', 'store')
const manifestPath = join(root, 'src', 'data', 'store', 'audio.json')
const VOICES = { me: 'zh-CN-XiaoxiaoNeural', guest: 'zh-CN-YunxiNeural' }
const RATE = '-10%'
mkdirSync(outDir, { recursive: true })

const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 10)
const ready = (file) => existsSync(file) && statSync(file).size > 500

// ---------- Thu thập nội dung ----------
const jobs = new Map() // "giọng|câu" → { who, text, voice, name, file }
const add = (text, who) => {
  if (!VOICES[who]) throw new Error(`Không rõ ai nói (“${who}”): ${text}`)
  if (!/\p{Script=Han}/u.test(text || '')) throw new Error(`Mục không có chữ Hán: ${JSON.stringify(text)}`)
  const key = `${VOICES[who]}|${text}`
  const name = `${hash(key)}.mp3`
  jobs.set(key, { who, text, voice: VOICES[who], name, file: join(outDir, name) })
}

// Một mục là { zh, who? }, [zh, …] hoặc ['me' | 'guest', zh, …]; còn lại là nhóm chứa danh sách mục
const isList = (v) => Array.isArray(v) && v.some((x) => x && typeof x === 'object')
const collect = (node, who) => {
  if (Array.isArray(node) && typeof node[0] === 'string') {
    if (node[0] in VOICES) add(node[1], node[0])
    else add(node[0], who)
  } else if (Array.isArray(node)) node.forEach((x) => collect(x, who))
  else {
    const lists = Object.values(node).filter(isList)
    if (lists.length) lists.forEach((l) => collect(l, who))
    else add(node.zh, node.who ?? who)
  }
}
collect(PRODUCTS, 'me')
collect(WORDS, 'me')
collect(PHRASES)
collect(DIALOGS)
for (const n of PRICES) add(`${wonReading(n).zh}韩币`, 'me')

// ---------- Đọc bằng một tiến trình Python duy nhất ----------
const todo = [...jobs.values()].filter((j) => !ready(j.file))
console.log(`Cửa hàng: ${jobs.size} câu, cần tạo ${todo.length} file`)

function speakAll(list) {
  return new Promise((resolve, reject) => {
    const p = spawn('python', [join(root, 'scripts', 'edge_tts_batch.py')], { stdio: ['pipe', 'pipe', 'inherit'] })
    const out = []
    p.stdout.on('data', (d) => out.push(d))
    p.on('error', reject)
    p.on('close', (code) => {
      if (code !== 0) reject(new Error(`edge_tts_batch.py dừng với mã ${code}`))
      else resolve(JSON.parse(Buffer.concat(out).toString('utf8')).failed)
    })
    p.stdin.on('error', () => {}) // Python dừng sớm: lỗi đã được báo ở 'close'
    p.stdin.end(JSON.stringify({ rate: RATE, jobs: list.map(({ text, voice, file }) => ({ text, voice, file })) }))
  })
}
const failed = todo.length ? await speakAll(todo) : []
for (const f of failed) console.error(`  lỗi TTS "${f.text}": ${f.error}`)

// ---------- Bảng tra cứu: chỉ ghi file đã có ----------
const manifest = { me: {}, guest: {} }
const made = [...jobs.values()].filter((j) => ready(j.file))
for (const j of made.sort((a, b) => (a.text < b.text ? -1 : a.text > b.text ? 1 : 0))) manifest[j.who][j.text] = j.name
writeFileSync(manifestPath, JSON.stringify(manifest) + '\n')

const used = new Set([...jobs.values()].map((j) => j.name))
const unused = readdirSync(outDir).filter((f) => f.endsWith('.mp3') && !used.has(f))
if (unused.length) console.log(`Không còn dùng (${unused.length}): ${unused.join(', ')}`)
console.log(`Xong: ${made.length}/${jobs.size} câu có file.`)
if (made.length < jobs.size) process.exit(1)
