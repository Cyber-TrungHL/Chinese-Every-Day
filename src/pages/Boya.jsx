import { Link, Route, Routes, useParams } from 'react-router-dom'
import { BOOK, UNITS, TOC_LESSONS, LESSONS, pron } from '../data/boya'
import { HeadArt } from '../components/HeadArt'
import Lesson from '../components/boya/Lesson'
import Pron from '../components/boya/Pron'
import LessonJump from '../components/boya/LessonJump'
import { bookProgress, PRON_ACTS, useBoyaProgress } from '../lib/boyaProgress'

export default function Boya() {
  return (
    <Routes>
      <Route index element={<BoyaHome />} />
      <Route path="ngu-am" element={<Pron P={pron} />} />
      <Route path="bai/:n" element={<LessonRoute />} />
      <Route path="*" element={<BoyaHome />} />
    </Routes>
  )
}

function LessonRoute() {
  const n = Number(useParams().n)
  const L = LESSONS[n]
  const meta = TOC_LESSONS.find((x) => x.n === n)
  if (!meta) return <BoyaHome />
  if (!L) return <ComingSoon meta={meta} />
  const prev = n === 1 ? { to: '/giao-trinh/ngu-am', label: 'Ngữ âm' } : { to: `/giao-trinh/bai/${n - 1}`, label: `Bài ${n - 1}` }
  const next = LESSONS[n + 1] ? { to: `/giao-trinh/bai/${n + 1}`, label: `Bài ${n + 1}` } : null
  return <Lesson key={n} L={L} meta={meta} prev={prev} next={next} />
}

// "1–17, 19": the lessons that are ready, as ranges (they may not be finished in order).
function readyRanges() {
  const ns = Object.keys(LESSONS).map(Number).sort((a, b) => a - b)
  const out = []
  for (const n of ns) {
    const last = out[out.length - 1]
    if (last && n === last[1] + 1) last[1] = n
    else out.push([n, n])
  }
  return out.map(([a, b]) => (a === b ? `${a}` : `${a}–${b}`)).join(', ')
}

function ComingSoon({ meta }) {
  return (
    <div className="page">
      <LessonJump cur={meta.n} />
      <header className="page-head">
        <p className="eyebrow"><Link to="/giao-trinh" className="linkish">Giáo trình Boya</Link> · Bài {meta.n}</p>
        <h1 className="hz by-title" lang="zh">{meta.zh}</h1>
        <p className="lede">{meta.vi}</p>
      </header>
      <div className="panel">
        <p><strong>Bài này đang được soạn.</strong> Hiện đã có Ngữ âm và Bài {readyRanges()}.</p>
        <p>Điểm ngữ pháp của bài: <span lang="zh">{meta.points.join(' · ')}</span></p>
        <Link to="/giao-trinh" className="btn primary">← Về mục lục</Link>
      </div>
    </div>
  )
}

function BoyaHome() {
  const [prog] = useBoyaProgress()
  const pct = (key, acts) => {
    const mine = prog[key] || {}
    return acts.length ? acts.filter((a) => mine[a]).length / acts.length : 0
  }
  const ready = Object.keys(LESSONS).length
  return (
    <div className="page by-home">
      <header className="page-head level-head">
        <HeadArt hz="博" />
        <div>
          <p className="eyebrow">Giáo trình · Sơ cấp tập 1 · {BOOK.edition}</p>
          <h1>Giáo trình Boya</h1>
          <p className="hz muted" lang="zh">{BOOK.zh}</p>
          <p className="lede">
            Học theo đúng từng bài của sách: bài khóa nghe theo vai, từ mới, ngữ pháp và bài tập giữ đúng số mục, số trang như
            trong sách để bạn biết mình đang học tới đâu. Phần luyện thêm do trang web soạn được ghi rõ là bài tập mở rộng.
          </p>
          <p className="muted small">Đã soạn: Ngữ âm và {ready}/30 bài.{ready < 30 ? ' Các bài còn lại đang được bổ sung.' : ''}</p>
        </div>
      </header>

      <Link to="/giao-trinh/ngu-am" className="by-unit-card by-pron-card">
        <span className="by-num hz" lang="zh">音</span>
        <span className="by-lesson-text">
          <span className="by-lesson-zh"><span className="hz" lang="zh">语音</span> · Ngữ âm</span>
          <span className="small muted">Thanh mẫu, vận mẫu, thanh điệu, biến âm, quy tắc phiên âm · trang 23</span>
        </span>
        <Ring value={pct('pron', PRON_ACTS)} />
      </Link>

      {UNITS.map((u) => (
        <section key={u.n} className="by-unit">
          <h2 className="by-unit-head">
            <span className="hz" lang="zh">{u.zh}</span> <span className="muted">Đơn nguyên {u.n}</span>
          </h2>
          <div className="by-unit-grid">
            {u.lessons.map((m) => {
              const L = LESSONS[m.n]
              const inner = (
                <>
                  <span className="by-num">{m.n}</span>
                  <span className="by-lesson-text">
                    <span className="by-lesson-zh hz" lang="zh">{m.zh}</span>
                    <span className="by-lesson-vi">{m.vi}</span>
                    <span className="by-points small" lang="zh">{m.points.join(' · ')}</span>
                  </span>
                  {L ? <BookRing L={L} mine={prog[`L${m.n}`]} /> : <span className="by-soon">Sắp có</span>}
                </>
              )
              return L ? (
                <Link key={m.n} to={`/giao-trinh/bai/${m.n}`} className="by-unit-card">{inner}</Link>
              ) : (
                <div key={m.n} className="by-unit-card locked" aria-disabled="true">{inner}</div>
              )
            })}
          </div>
        </section>
      ))}
      <p className="muted small by-credit">
        Nội dung soạn theo sách “Giáo trình Hán ngữ Boya · Sơ cấp tập 1” (bản thứ ba). Âm thanh: bản ghi giọng người thật của
        dự án <a href="https://github.com/hugolpz/audio-cmn" target="_blank" rel="noopener noreferrer">Audio-CMN</a> (CC BY-SA 4.0, Chen Wang, Yue Tan)
        cho âm tiết và từ vựng; hội thoại và câu dùng giọng đọc tổng hợp, không phải file nghe gốc của sách.
      </p>
    </div>
  )
}

// Tiến độ một bài = số mục bài tập trong sách (课堂练习) đã làm
function BookRing({ L, mine }) {
  const [done, total] = bookProgress(L, mine)
  return <Ring value={total ? done / total : 0} label={`Bài tập trong sách: ${done}/${total} mục`} />
}

function Ring({ value, label }) {
  const p = Math.round(value * 100)
  return (
    <span className="by-ring" style={{ '--p': p }} aria-label={label || `Hoàn thành ${p}%`} title={label || `Hoàn thành ${p}%`}>
      <span>{p}%</span>
    </span>
  )
}
