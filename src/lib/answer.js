// Chấm câu trả lời nghe chép: chấp nhận chữ Hán, pinyin có dấu (nǐhǎo), pinyin số (ni3hao3)
// hoặc pinyin không dấu (nihao). ü gõ được bằng v, u: hoặc ü.
import { syllables, toneOf } from './pinyin'

const HAN = /\p{Script=Han}/u
const UMLAUT = /[üǖǘǚǜÜǕǗǙǛ]|u:/g

// Bỏ dấu thanh, chỉ giữ chữ cái a-z (ü thành v)
function letters(s) {
  return s
    .toLowerCase()
    .replace(UMLAUT, 'v')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z]/g, '')
}

// Dãy thanh điệu (bỏ thanh nhẹ) mà người học đã gõ; rỗng nếu không gõ thanh nào
function typedTones(s) {
  if (/[1-5]/.test(s)) return [...s.matchAll(/[1-5]/g)].map((m) => +m[0]).filter((t) => t !== 5)
  const out = []
  for (const ch of s) {
    const t = toneOf(ch)
    if (t !== 5) out.push(t)
  }
  return out
}

// Thanh điệu chấp nhận cho từng âm tiết (bỏ thanh nhẹ). Ngoài thanh gốc còn nhận cách đọc biến điệu
// người học nghe được: 3+3 → 2+3, 不 trước thanh 4 → bú, 一 trước thanh 4 → yí, trước 1/2/3 → yì.
function acceptedTones(word) {
  const tones = syllables(word.py).map(toneOf)
  const chars = [...word.hz]
  const sameLength = chars.length === tones.length
  return tones
    .map((t, i) => {
      const next = tones[i + 1]
      const ok = [t]
      if (t === 3 && next === 3) ok.push(2)
      if (sameLength && chars[i] === '不' && next === 4) ok.push(2)
      if (sameLength && chars[i] === '一' && next) ok.push(next === 4 ? 2 : 4)
      return { t, ok }
    })
    .filter((x) => x.t !== 5)
    .map((x) => x.ok)
}

/**
 * @returns {{ ok: boolean, kind: 'hanzi' | 'exact' | 'notone' | 'tone' | 'wrong' }}
 *  - hanzi: gõ đúng chữ Hán
 *  - exact: pinyin đúng cả thanh điệu
 *  - notone: pinyin đúng âm nhưng không gõ thanh (vẫn tính đúng, trừ khi bắt buộc thanh)
 *  - tone: đúng âm nhưng sai thanh
 *  - wrong: sai
 */
export function checkDictation(input, word, { strictTone = false } = {}) {
  const raw = input.trim()
  if (!raw) return { ok: false, kind: 'wrong' }
  if (HAN.test(raw)) {
    const ok = raw.replace(/\s+/g, '') === word.hz
    return { ok, kind: ok ? 'hanzi' : 'wrong' }
  }
  if (letters(raw) !== letters(word.py)) return { ok: false, kind: 'wrong' }
  const want = acceptedTones(word)
  const got = typedTones(raw)
  if (got.length === 0) return { ok: !strictTone || want.length === 0, kind: 'notone' }
  const same = got.length === want.length && got.every((t, i) => want[i].includes(t))
  return same ? { ok: true, kind: 'exact' } : { ok: false, kind: 'tone' }
}

