import { useEffect, useRef } from 'react'
import IMAGES from '../../data/store/images.json'
import { Icon, Py } from '../ui'

// Ảnh chụp thật của từng món: { chữ Hán: { f: tên file, by: tác giả, lic: giấy phép, src: trang gốc } }
const base = `${import.meta.env.BASE_URL || './'}img/store/`
const has = (zh) => !!IMAGES[zh]

export function Photo({ zh, alt = '', className = 'sv-photo' }) {
  return has(zh)
    ? <img className={className} src={base + IMAGES[zh].f} alt={alt} width="400" height="400" loading="lazy" decoding="async" />
    : <span className={`${className} none hz`} lang="zh" aria-hidden="true">{[...zh][0]}</span>
}

// Xem ảnh lớn. r: hàng đang mở, null là đóng
export function PhotoDialog({ r, onClose, play }) {
  const ref = useRef(null)
  useEffect(() => {
    if (r && !ref.current?.open) ref.current?.showModal()
  }, [r])
  if (!r) return null
  const img = IMAGES[r.zh]
  return (
    <dialog
      ref={ref}
      className="sv-dialog"
      aria-label={r.vi}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <div className="sv-dialog-body">
        <Photo zh={r.zh} alt={r.vi} />
        <p className="hz sv-read-zh" lang="zh">{r.zh}</p>
        <Py text={r.py} className="lg" />
        <p><b>{r.vi}</b> · <span lang="ko">{r.ko}</span></p>
        <div className="row">
          <button type="button" className="btn primary" autoFocus onClick={() => play(r.zh, r.who)}><Icon name="sound" /> Nghe</button>
          <button type="button" className="btn ghost" onClick={() => ref.current?.close()}>Đóng</button>
        </div>
        {img && <p className="muted small">Ảnh: <a href={img.src} target="_blank" rel="noopener noreferrer">{img.by}</a> · {img.lic}</p>}
      </div>
    </dialog>
  )
}

// Ghi nguồn cho mọi ảnh (điều kiện của giấy phép Creative Commons)
export function PhotoCredits({ groups }) {
  const rows = groups.flatMap((g) => g.items).filter(([zh]) => has(zh))
  if (!rows.length) return null
  return (
    <details className="sv-credits">
      <summary>Nguồn ảnh ({rows.length})</summary>
      <p className="muted small">Ảnh từ Wikimedia Commons, Open Food Facts và các trang cùng nhóm (Open Beauty Facts, Open Products Facts, Open Pet Food Facts), đã cắt vuông và thu nhỏ. Ảnh minh họa loại hàng; nhãn hiệu trên kệ của bạn có thể khác.</p>
      <ul>
        {rows.map(([zh, , vi]) => (
          <li key={zh}>
            {vi}: <a href={IMAGES[zh].src} target="_blank" rel="noopener noreferrer">{IMAGES[zh].by}</a>, {IMAGES[zh].lic}
          </li>
        ))}
      </ul>
    </details>
  )
}
