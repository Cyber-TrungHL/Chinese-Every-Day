// Phát âm thanh cho phần Giáo trình Boya.
// Ưu tiên file mp3 tạo sẵn (scripts/build-boya-audio.mjs): bản ghi người thật cho âm tiết và từ,
// giọng neural theo từng nhân vật cho câu. Không có file thì dùng giọng đọc của trình duyệt.
import manifest from '../data/boya/audio.json'
import { VOICES, voiceOf } from '../data/boya/book'
import { sylFile } from './boya'
import { speak } from './speak'
import { setMascot } from './mascot'

const base = `${import.meta.env.BASE_URL || './'}audio/boya/`
const sylSet = new Set(manifest.s || [])
let audio = null
let token = 0
let rate = 1

export function setPlaybackRate(r) {
  rate = r
  if (audio) audio.playbackRate = r
}

export function stopAudio() {
  token++
  if (audio) {
    audio.pause()
    audio = null
  }
  if (typeof window !== 'undefined') window.speechSynthesis?.cancel()
}

// Phát một file; trả về Promise kết thúc khi phát xong (hoặc bị dừng)
function playFile(path) {
  stopAudio()
  const my = ++token
  return new Promise((resolve, reject) => {
    const a = new Audio(base + path)
    a.playbackRate = rate
    audio = a
    a.onended = () => {
      setMascot('listen', 300)
      resolve(my === token)
    }
    a.onerror = () => reject(new Error('audio'))
    a.onloadedmetadata = () => setMascot('listen', (a.duration / rate) * 1000 + 400)
    a.play().catch(reject)
  })
}

// Giọng trình duyệt: không có sự kiện kết thúc ổn định nên ước lượng theo độ dài câu
function fallback(text) {
  const my = ++token
  speak(text, 0.8 * rate)
  const ms = 700 + [...text].length * 330
  return new Promise((resolve) => setTimeout(() => resolve(my === token), ms / rate))
}

const sentenceFile = (text, who) => manifest.t?.[`${voiceOf(who)}|${text}`] || manifest.t?.[`${VOICES.default}|${text}`]

export const hasFile = (text, who) => !!(sentenceFile(text, who) || manifest.w?.[text])

// Đọc một câu theo giọng nhân vật `who` (tên trong hội thoại, 'A', 'B' hoặc để trống)
export function playText(text, who) {
  const f = sentenceFile(text, who) || manifest.w?.[text]
  return f ? playFile(f).catch(() => fallback(text)) : fallback(text)
}

// Đọc một từ: ưu tiên bản ghi người thật
export function playWord(hz) {
  const f = manifest.w?.[hz] || sentenceFile(hz)
  return f ? playFile(f).catch(() => fallback(hz)) : fallback(hz)
}

export const sylAvailable = (syl, tone) => sylSet.has(sylFile(syl, tone))

// Đọc một âm tiết (pinyin không dấu + thanh 1–4)
export function playSyl(syl, tone = 1) {
  const name = sylFile(syl, tone)
  if (!sylSet.has(name)) return Promise.resolve(false)
  return playFile(`s/${name}.mp3`).catch(() => false)
}

// Đọc lần lượt cả 4 thanh của một âm tiết (mā má mǎ mà)
export async function playFourTones(syl) {
  for (const t of [1, 2, 3, 4]) {
    if (!sylAvailable(syl, t)) continue
    const ok = await playSyl(syl, t)
    if (!ok) return
  }
}

// Đọc nối tiếp nhiều câu; dừng khi stopAudio() được gọi. onLine(i) báo câu đang đọc.
export async function playSequence(lines, onLine, gap = 350) {
  for (let i = 0; i < lines.length; i++) {
    onLine?.(i)
    const ok = await playText(lines[i].text, lines[i].who)
    if (!ok) return false
    const my = token
    await new Promise((r) => setTimeout(r, gap))
    if (my !== token) return false
  }
  onLine?.(-1)
  return true
}
