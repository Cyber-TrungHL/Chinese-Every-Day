import { useEffect, useRef, useState } from 'react'
import { Icon } from '../ui'

// Màn hình chữ thật to để đưa khách đọc. item: { zh, big?, vi }, null là đóng
export function StoreShow({ item, onClose, play }) {
  const ref = useRef(null)
  const [flip, setFlip] = useState(false)
  useEffect(() => {
    if (item && !ref.current?.open) ref.current?.showModal()
  }, [item])
  if (!item) return null
  const n = [...item.zh].length
  const perLine = n <= 5 ? n : n <= 12 ? Math.ceil(n / 2) : Math.ceil(n / 3)
  return (
    <dialog ref={ref} className="sv-show" aria-label={`Đưa khách xem: ${item.vi}`} onClose={onClose}>
      <div className={flip ? 'sv-show-text flip' : 'sv-show-text'}>
        {item.big && <p className="sv-show-big" lang="ko">{item.big}</p>}
        <p className="hz" lang="zh" style={{ fontSize: `min(8rem, ${(82 / perLine).toFixed(1)}vw)` }}>{item.zh}</p>
      </div>
      <div className="sv-show-bar">
        <p>{item.vi}</p>
        <div className="row">
          <button type="button" className="btn primary" autoFocus onClick={() => play(item.zh)}><Icon name="sound" /> Nghe</button>
          <button type="button" className="btn ghost" aria-pressed={flip} onClick={() => setFlip((f) => !f)}><Icon name="flip" /> Xoay về phía khách</button>
          <button type="button" className="btn ghost" onClick={() => ref.current?.close()}>Đóng</button>
        </div>
      </div>
    </dialog>
  )
}
