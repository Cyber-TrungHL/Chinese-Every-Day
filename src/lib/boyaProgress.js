// Tiến độ phần Giáo trình Boya, lưu trong localStorage khóa 'boya':
// { L1: { dlg0: '2/2', 'set:neg': '4/4', match: true, … }, pron: { drill0: '9/10', … } }
import { useStored } from './storage'

// Các hoạt động tính vào tiến độ của một bài
export function activitiesOf(L) {
  return [...L.dialogs.map((_, k) => `dlg${k}`), 'vocab', 'sounds', ...L.sets.map((s) => `set:${s.id}`), 'match', 'order', 'ear']
}

export const PRON_ACTS = ['drill0', 'drill1', 'drill2', 'drill3', 'drill4', 'write', 'fix', 'mark', 'pairs', 'combos', 'tones']

export function useBoyaProgress() {
  const [prog, setProg] = useStored('boya', {})
  const mark = (lesson, id, value = true) => setProg((p) => ({ ...p, [lesson]: { ...(p[lesson] || {}), [id]: value } }))
  return [prog, mark]
}
