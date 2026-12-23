import l1 from './l1.js'
import l2 from './l2.js'
import l3 from './l3.js'
import l4 from './l4.js'
import l5 from './l5.js'
import l6 from './l6.js'
import l7 from './l7.js'
import l8 from './l8.js'
import l9 from './l9.js'
import l10 from './l10.js'
import l11 from './l11.js'
import l12 from './l12.js'
import l13 from './l13.js'
import l14 from './l14.js'
import l15 from './l15.js'
import l16 from './l16.js'
import l17 from './l17.js'
import l18 from './l18.js'
import l19 from './l19.js'
import l20 from './l20.js'
import l21 from './l21.js'
import l22 from './l22.js'
import l23 from './l23.js'
import l24 from './l24.js'
import pron from './pron.js'
import x1 from './ext/x1.js'
import x2 from './ext/x2.js'
import x3 from './ext/x3.js'
import x4 from './ext/x4.js'
import x5 from './ext/x5.js'
import x6 from './ext/x6.js'
import x7 from './ext/x7.js'
import x8 from './ext/x8.js'
import x9 from './ext/x9.js'
import x10 from './ext/x10.js'
import x11 from './ext/x11.js'
import x12 from './ext/x12.js'
import x13 from './ext/x13.js'
import x14 from './ext/x14.js'
import x15 from './ext/x15.js'
import x16 from './ext/x16.js'
import x17 from './ext/x17.js'
import x18 from './ext/x18.js'
import x19 from './ext/x19.js'
import x20 from './ext/x20.js'
import x21 from './ext/x21.js'
import x22 from './ext/x22.js'
import x23 from './ext/x23.js'
import x24 from './ext/x24.js'

export { BOOK, UNITS, TOC_LESSONS, VOICES, voiceOf } from './book.js'
export { pron }

// Các bài đã soạn đầy đủ nội dung. Bài khác hiện trong mục lục với nhãn "Sắp có".
// Ghép phần soạn thêm (ext/xN.js) vào bài: ví dụ thêm cho từng điểm ngữ pháp (more, theo tên tiếng Trung),
// ví dụ cho từ mới (vocabEx, theo chữ Hán), bộ bài tập mở rộng (sets)
function withExt(L, X) {
  const more = (g) => (X.more?.[g.zh]?.length ? { ...g, more: X.more[g.zh] } : g)
  return { ...L, notes: L.notes.map(more), grammar: L.grammar.map(more), vocabEx: X.vocabEx || {}, sets: [...L.sets, ...(X.sets || [])] }
}

export const BOOK_LESSONS = { 1: l1, 2: l2, 3: l3, 4: l4, 5: l5, 6: l6, 7: l7, 8: l8, 9: l9, 10: l10, 11: l11, 12: l12, 13: l13, 14: l14, 15: l15, 16: l16, 17: l17, 18: l18, 19: l19, 20: l20, 21: l21, 22: l22, 23: l23, 24: l24 }
const EXT = { 1: x1, 2: x2, 3: x3, 4: x4, 5: x5, 6: x6, 7: x7, 8: x8, 9: x9, 10: x10, 11: x11, 12: x12, 13: x13, 14: x14, 15: x15, 16: x16, 17: x17, 18: x18, 19: x19, 20: x20, 21: x21, 22: x22, 23: x23, 24: x24 }
export const LESSONS = Object.fromEntries(Object.entries(BOOK_LESSONS).map(([n, L]) => [n, withExt(L, EXT[n])]))
