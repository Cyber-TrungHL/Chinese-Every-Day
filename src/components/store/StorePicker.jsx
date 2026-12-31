import { useEffect, useRef, useState } from 'react'
import { PRODUCTS } from '../../data/store/products'
import { Icon } from '../ui'
import { Photo } from './StorePhoto'

// Tên nhóm bằng tiếng Trung, vì màn hình này đưa cho khách cầm
const ZH = {
  com: '熟食·饭团', mi: '泡面·调料', 'do-uong': '饮料', 'ruou-thuoc-la': '烟酒', 'banh-keo': '零食·冰淇淋', 'trai-cay': '水果',
  'ca-nhan': '日用品', 'gia-dung': '电子·家居', thuoc: '药品', 'dich-vu': '服务',
}
const REPLIES = [['有，在那边。', 'Có, ở đằng kia'], ['我带您去。', 'Để tôi dẫn đi'], ['不好意思，已经卖完了。', 'Bán hết rồi']]

// Khách tự chỉ vào ảnh món cần mua; chọn xong thì hiện tên Hàn, tên Việt cho nhân viên
export function StorePicker({ open, onClose, play }) {
  const ref = useRef(null)
  const [group, setGroup] = useState(PRODUCTS[0].id)
  const [pick, setPick] = useState(null)
  useEffect(() => {
    if (open && !ref.current?.open) ref.current?.showModal()
  }, [open])
  if (!open) return null
  const g = PRODUCTS.find((x) => x.id === group)
  return (
    <dialog ref={ref} className="sv-picker" aria-label="Khách chọn món bằng ảnh" onClose={() => { setPick(null); onClose() }}>
      <header>
        <p className="hz" lang="zh">{pick ? pick.zh : '您要找什么？请点图片。'}</p>
        <button type="button" className="btn ghost" onClick={() => ref.current?.close()}>Đóng</button>
      </header>
      {pick ? (
        <div className="sv-picked">
          <Photo zh={pick.zh} alt={pick.vi} />
          <div>
            <p className="sv-picked-ko" lang="ko">{pick.ko}</p>
            <p><b>{pick.vi}</b> · nhóm {g.title}</p>
            <p className="muted small">Trả lời khách:</p>
            <div className="row">
              {REPLIES.map(([zh, vi]) => <button key={zh} type="button" className="btn" onClick={() => play(zh)}><Icon name="sound" /> {vi}</button>)}
            </div>
            <button type="button" className="btn primary" onClick={() => setPick(null)}><Icon name="undo" /> <span className="hz" lang="zh">返回</span> · Chọn món khác</button>
          </div>
        </div>
      ) : (
        <>
          <div className="chips sv-picker-tabs">
            {PRODUCTS.map((x) => (
              <button key={x.id} type="button" className={x.id === group ? 'chip active' : 'chip'} aria-pressed={x.id === group} onClick={() => setGroup(x.id)}>
                <span className="hz" lang="zh">{ZH[x.id]}</span>
              </button>
            ))}
          </div>
          <div className="sv-picker-grid">
            {g.items.map(([zh, , vi, ko]) => (
              <button key={zh} type="button" onClick={() => setPick({ zh, vi, ko })}>
                <Photo zh={zh} />
                <span className="hz" lang="zh">{zh}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </dialog>
  )
}
