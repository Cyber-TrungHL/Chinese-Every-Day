// Tiến độ phần Giáo trình Boya, lưu trong localStorage khóa 'boya':
// { L1: { 'set:neg': '4/4', 'b:一': true, match: true, … }, pron: { drill0: '9/10', … } }
import { useStored } from './storage'

// Một mục bài tập trong sách xong khi: làm hết các bộ câu của mục (nếu có), hoặc đã bấm “Đã làm xong”
export function bookDone(b, mine) {
  return b.sets?.length ? b.sets.every((id) => mine[`set:${id}`]) : !!mine[`b:${b.n}`]
}

// [số mục đã làm, tổng số mục] của phần 课堂练习 trong sách
export function bookProgress(L, mine = {}) {
  const list = L.book || []
  return [list.filter((b) => bookDone(b, mine)).length, list.length]
}

// Các bộ câu trong `sets` không thuộc bài tập của sách → bài tập mở rộng
export function extraSets(L) {
  const used = new Set((L.book || []).flatMap((b) => b.sets || []))
  return L.sets.filter((s) => !used.has(s.id))
}

// Các hoạt động mở rộng (không có trong sách) của một bài
export function extraActs(L) {
  return [
    ...L.dialogs.flatMap((d, k) => (d.questions?.length ? [`dlg${k}`] : [])),
    'vocab',
    // chỉ tính các bài luyện nghe mà bài này thật sự có (giống điều kiện hiển thị ở tab Mở rộng)
    ...(L.sounds?.words?.length ? ['sounds'] : []),
    ...(L.sounds?.table ? ['tones'] : []),
    ...(L.sounds?.words?.some(([py]) => /^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])/i.test(py)) ? ['dict'] : []),
    ...extraSets(L).map((s) => `set:${s.id}`),
    'match',
    'order',
    'ear',
  ]
}

export const PRON_ACTS = ['drill0', 'drill1', 'drill2', 'drill3', 'drill4', 'write', 'fix', 'mark', 'pairs', 'combos', 'tones']

export function useBoyaProgress() {
  const [prog, setProg] = useStored('boya', {})
  const mark = (lesson, id, value = true) => setProg((p) => ({ ...p, [lesson]: { ...(p[lesson] || {}), [id]: value } }))
  return [prog, mark]
}
