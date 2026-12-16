// Báo cho hạc giấy linh vật biết người học đang làm gì.
// mood: 'listen' | 'cheer' | 'sad' | 'write' | 'read' | 'idle' | 'wave'
// ms: giữ tư thế trong bao lâu rồi quay về tư thế nền.
export function setMascot(mood, ms = 1800) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent('lthn-mascot', { detail: { mood, ms } }))
}

// Tư thế nền do một màn hình đặt (ví dụ đang làm bài tập thì cầm bút). null để trả lại theo trang.
export function setMascotBase(base) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent('lthn-mascot', { detail: { base } }))
}
