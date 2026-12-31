// Bộ phát âm thanh dùng chung: mỗi lúc chỉ phát một file, phát cái mới thì dừng cái cũ.
// Trang Giáo trình Boya và trang Cửa hàng tiện lợi đều dùng bộ này.
import { speak } from './speak'
import { setMascot } from './mascot'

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
export function playFile(url) {
  stopAudio()
  const my = ++token
  return new Promise((resolve, reject) => {
    const a = new Audio(url)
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
export function fallback(text) {
  const my = ++token
  speak(text, 0.8 * rate)
  const ms = 700 + [...text].length * 330
  return new Promise((resolve) => setTimeout(() => resolve(my === token), ms / rate))
}

// Đọc nối tiếp nhiều câu bằng play(line); dừng khi stopAudio() được gọi. onLine(i) báo câu đang đọc.
export async function playSequence(lines, play, onLine, gap = 350) {
  for (let i = 0; i < lines.length; i++) {
    onLine?.(i)
    const ok = await play(lines[i])
    if (!ok) return false
    const my = token
    await new Promise((r) => setTimeout(r, gap))
    if (my !== token) return false
  }
  onLine?.(-1)
  return true
}
