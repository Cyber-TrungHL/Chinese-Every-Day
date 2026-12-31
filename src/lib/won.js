// Đọc số tiền won bằng tiếng Trung. Hàm thuần, dùng chung cho giao diện và script tạo âm thanh.
const HZ = '零一二三四五六七八九'
const PY = ['líng', 'yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ']
const UNITS = [['千', 'qiān'], ['百', 'bǎi'], ['十', 'shí'], ['', '']]
export const MAX_WON = 9999999

// Một nhóm 4 chữ số → các cặp [chữ, phiên âm]. first: nhóm đứng đầu số (10–19 đọc là 十…, không phải 一十…)
function group(n, first) {
  const out = []
  const digits = String(n).padStart(4, '0').split('').map(Number)
  let gap = false
  digits.forEach((d, i) => {
    if (!d) {
      gap = out.length > 0
      return
    }
    if (gap) out.push(['零', 'líng'])
    gap = false
    const [u, uPy] = UNITS[i]
    if (d === 1 && u === '十' && first && !out.length) out.push(['十', 'shí'])
    else if (d === 2 && (u === '千' || u === '百')) out.push(['两', 'liǎng'], [u, uPy])
    else {
      // 一 trước 千, 百 đọc thanh 4
      out.push([HZ[d], d === 1 && (u === '千' || u === '百') ? 'yì' : PY[d]])
      if (u) out.push([u, uPy])
    }
  })
  return out
}

const join = (parts) => ({ zh: parts.map((p) => p[0]).join(''), py: parts.map((p) => p[1]).join(' ') })

function parts(n) {
  const wan = Math.floor(n / 10000)
  const rest = n % 10000
  if (!wan) return group(rest, true)
  // 1 vạn đọc yí wàn, 2 vạn đọc 两万; 11, 12 vạn vẫn là 十一万, 十二万
  const head = wan === 1 ? [['一', 'yí']] : wan === 2 ? [['两', 'liǎng']] : group(wan, true)
  const out = [...head, ['万', 'wàn']]
  if (rest) {
    if (rest < 1000) out.push(['零', 'líng'])
    out.push(...group(rest, false))
  }
  return out
}

// 15500 → { zh: '一万五千五百', py: 'yí wàn wǔ qiān wǔ bǎi' }
export function wonReading(n) {
  if (!Number.isInteger(n) || n < 0 || n > MAX_WON) return null
  return n ? join(parts(n)) : { zh: '零', py: 'líng' }
}

// Cách nói gọn: bỏ đơn vị cuối khi nó liền ngay sau đơn vị trước (1500 → 一千五, 12000 → 一万二).
// Trả về null khi không nói gọn được (1005, 20500, 10000…).
export function wonShort(n) {
  if (!wonReading(n)) return null
  const s = String(n)
  const last = s.length - 1 - s.match(/0*$/)[0].length
  const unit = s.length - 1 - last // số chữ số 0 ở cuối = hàng của chữ số cuối khác 0
  if (unit < 1 || unit > 3 || last < 1 || s[last - 1] === '0') return null
  const p = parts(n).slice(0, -1)
  const d = Number(s[last])
  p[p.length - 1] = [HZ[d], PY[d]]
  return join(p)
}

// Ghi như trên bảng giá ở Hàn Quốc: 15,500원
export const wonLabel = (n) => `${n.toLocaleString('en-US')}원`
