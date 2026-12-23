import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { UNITS, LESSONS } from '../../data/boya'

// Thanh chọn nhanh ở đầu trang: Mục lục · Ngữ âm · Bài 1–30 (chia theo đơn nguyên).
// `cur` là số bài đang mở, hoặc 'pron' cho phần Ngữ âm.
export default function LessonJump({ cur }) {
  const bar = useRef(null)
  // Trên màn hình hẹp thanh trượt ngang: cuộn để bài đang mở nằm trong tầm nhìn
  useEffect(() => {
    const el = bar.current?.querySelector('[aria-current="page"]')
    if (el && bar.current.scrollWidth > bar.current.clientWidth) {
      bar.current.scrollLeft = el.offsetLeft - bar.current.clientWidth / 2 + el.offsetWidth / 2
    }
  }, [cur])
  return (
    <nav className="by-jump" aria-label="Chọn bài" ref={bar}>
      <Link to="/giao-trinh" className="by-jump-link">Mục lục</Link>
      <Link to="/giao-trinh/ngu-am" className="by-jump-link" aria-current={cur === 'pron' ? 'page' : undefined}>Ngữ âm</Link>
      {UNITS.map((u, i) => (
        <span key={i} className="by-jump-unit" role="group" aria-label={`Đơn nguyên ${i + 1}`}>
          {u.lessons.map((m) => {
            const ready = !!LESSONS[m.n]
            return (
              <Link
                key={m.n}
                to={`/giao-trinh/bai/${m.n}`}
                className={`by-jump-n${ready ? '' : ' soon'}`}
                aria-current={cur === m.n ? 'page' : undefined}
                title={`Bài ${m.n} · ${m.zh} · ${m.vi}${ready ? '' : ' (đang soạn)'}`}
              >
                {m.n}
              </Link>
            )
          })}
        </span>
      ))}
    </nav>
  )
}
