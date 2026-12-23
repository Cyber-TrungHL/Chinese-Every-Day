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

export { BOOK, UNITS, TOC_LESSONS, VOICES, voiceOf } from './book.js'
export { pron }

// Các bài đã soạn đầy đủ nội dung. Bài khác hiện trong mục lục với nhãn "Sắp có".
// Ghép phần soạn thêm (ext/xN.js) vào bài: ví dụ thêm cho từng điểm ngữ pháp (more, theo tên tiếng Trung),
// ví dụ cho từ mới (vocabEx, theo chữ Hán), bộ bài tập mở rộng (sets)
function withExt(L, X) {
  const more = (g) => (X.more?.[g.zh]?.length ? { ...g, more: X.more[g.zh] } : g)
  return { ...L, notes: L.notes.map(more), grammar: L.grammar.map(more), vocabEx: X.vocabEx || {}, sets: [...L.sets, ...(X.sets || [])] }
}

export const BOOK_LESSONS = { 1: l1, 2: l2, 3: l3, 4: l4, 5: l5, 6: l6, 7: l7, 8: l8, 9: l9, 10: l10 }
const EXT = { 1: x1, 2: x2, 3: x3, 4: x4, 5: x5, 6: x6, 7: x7, 8: x8, 9: x9, 10: x10 }
export const LESSONS = Object.fromEntries(Object.entries(BOOK_LESSONS).map(([n, L]) => [n, withExt(L, EXT[n])]))
