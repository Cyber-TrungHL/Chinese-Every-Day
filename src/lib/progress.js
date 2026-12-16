// "Nét mực" (EXP) và chuỗi ngày học liên tiếp.
// Lưu trong localStorage khóa 'ink': { total, days: ['YYYY-MM-DD', ...], today: { date, n } }
import { load, save, useStored } from './storage'

export const DAILY_GOAL = 20

// Cấp bậc theo khoa cử xưa: tích đủ nét mực thì lên bậc
export const RANKS = [
  { min: 0, zh: '学童', vi: 'Học đồng' },
  { min: 50, zh: '秀才', vi: 'Tú tài' },
  { min: 200, zh: '举人', vi: 'Cử nhân' },
  { min: 500, zh: '进士', vi: 'Tiến sĩ' },
  { min: 1000, zh: '翰林', vi: 'Hàn lâm' },
  { min: 2000, zh: '状元', vi: 'Trạng nguyên' },
]

// Theme đặc biệt mở khóa bằng nét mực
export const UNLOCKS = { thanhhoa: 50, lantern: 200 }

const EMPTY = { total: 0, days: [], today: { date: '', n: 0 } }

export function dayKey(d = new Date()) {
  const p = (x) => String(x).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

function prevDay(key) {
  const [y, m, d] = key.split('-').map(Number)
  return dayKey(new Date(y, m - 1, d - 1))
}

export function streakOf(days) {
  if (!days.length) return 0
  const set = new Set(days)
  let cur = dayKey()
  if (!set.has(cur)) cur = prevDay(cur) // hôm nay chưa học thì chuỗi vẫn giữ tới hết ngày
  let n = 0
  while (set.has(cur)) {
    n++
    cur = prevDay(cur)
  }
  return n
}

export function rankOf(total) {
  let i = 0
  while (i + 1 < RANKS.length && total >= RANKS[i + 1].min) i++
  return { ...RANKS[i], index: i, next: RANKS[i + 1] || null }
}

// Cộng nét mực. Trả về thông tin để hiển thị chúc mừng (lên bậc, chuỗi ngày mới).
export function addInk(n, reason = '') {
  const before = { ...EMPTY, ...load('ink', EMPTY) }
  const today = dayKey()
  const firstToday = !before.days.includes(today)
  const days = firstToday ? [...before.days, today].slice(-400) : before.days
  const todayN = (before.today?.date === today ? before.today.n : 0) + n
  const after = { total: before.total + n, days, today: { date: today, n: todayN } }
  save('ink', after)
  queueMicrotask(() => window.dispatchEvent(new CustomEvent('lthn-store', { detail: 'ink' })))
  const info = {
    n,
    reason,
    total: after.total,
    streak: streakOf(days),
    newDay: firstToday,
    rankUp: rankOf(after.total).index > rankOf(before.total).index ? rankOf(after.total) : null,
    goalReached: before.today?.date === today ? before.today.n < DAILY_GOAL && todayN >= DAILY_GOAL : todayN >= DAILY_GOAL,
  }
  window.dispatchEvent(new CustomEvent('lthn-ink', { detail: info }))
  return info
}

export function useProgress() {
  const [ink] = useStored('ink', EMPTY)
  const v = { ...EMPTY, ...ink }
  const today = v.today?.date === dayKey() ? v.today.n : 0
  return { total: v.total, streak: streakOf(v.days), today, rank: rankOf(v.total) }
}
