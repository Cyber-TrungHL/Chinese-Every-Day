// Phát âm thanh cho trang Cửa hàng tiện lợi: file mp3 tạo sẵn (scripts/build-store-audio.mjs),
// câu của nhân viên ('me') và của khách ('guest') đọc bằng hai giọng khác nhau.
// Không có file thì dùng giọng đọc của trình duyệt.
import manifest from '../data/store/audio.json'
import { fallback, playFile, playSequence, setPlaybackRate, stopAudio } from './player'

export { setPlaybackRate, stopAudio }

const base = `${import.meta.env.BASE_URL || './'}audio/store/`

// Trả về Promise: true khi đọc hết, false khi bị câu khác chen vào lúc chưa kịp phát
export function playStore(text, who = 'me') {
  const f = manifest[who]?.[text] || manifest.me?.[text] || manifest.guest?.[text]
  if (!f) {
    stopAudio()
    return fallback(text)
  }
  // AbortError: bấm sang câu khác khi file này chưa tải xong, không đọc lại bằng giọng trình duyệt
  return playFile(base + f).catch((e) => (e?.name === 'AbortError' ? false : fallback(text)))
}

// Đọc nối tiếp nhiều câu [{ who, text }]; dừng khi stopAudio() được gọi. onLine(i) báo câu đang đọc, xong thì -1.
export const playStoreSequence = (lines, onLine) => playSequence(lines, (l) => playStore(l.text, l.who), onLine)
