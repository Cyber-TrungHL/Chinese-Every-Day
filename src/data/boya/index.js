import l1 from './l1.js'
import l2 from './l2.js'
import l3 from './l3.js'
import l4 from './l4.js'
import l5 from './l5.js'
import pron from './pron.js'

export { BOOK, UNITS, TOC_LESSONS, VOICES, voiceOf } from './book.js'
export { pron }

// Các bài đã soạn đầy đủ nội dung. Bài khác hiện trong mục lục với nhãn "Sắp có".
export const LESSONS = { 1: l1, 2: l2, 3: l3, 4: l4, 5: l5 }
