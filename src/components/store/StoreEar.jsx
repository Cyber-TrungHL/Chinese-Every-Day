import { useEffect, useState } from 'react'
import { PRODUCTS } from '../../data/store/products'
import { WORDS } from '../../data/store/words'
import { PHRASES } from '../../data/store/phrases'
import { PRICES } from '../../data/store/prices'
import { wonLabel, wonReading } from '../../lib/won'
import { sample, shuffle } from '../../lib/pinyin'
import { playStore, stopAudio } from '../../lib/storeAudio'
import { setMascot } from '../../lib/mascot'
import { addInk } from '../../lib/progress'
import { Icon, Py } from '../ui'
import IMAGES from '../../data/store/images.json'
import { Photo } from './StorePhoto'

const SIZE = 10
const itemPool = (groups) => groups.flatMap((g) => g.items).map(([zh, py, vi, ko]) => ({ who: 'me', zh, py, show: vi, vi, ko }))
const MODES = {
  guest: {
    label: 'Khách nói gì?',
    ask: 'Khách vừa nói gì?',
    pool: PHRASES.flatMap((g) => g.items).filter(([who]) => who === 'guest').map(([who, zh, py, vi]) => ({ who, zh, py, show: vi })),
  },
  item: {
    label: 'Khách tìm món nào?',
    ask: 'Đây là món nào?',
    pool: itemPool(PRODUCTS),
    photos: true,
  },
  photo: {
    label: 'Nhìn ảnh, chọn tên',
    ask: 'Món này tiếng Trung là gì?',
    pool: itemPool(PRODUCTS).filter((o) => IMAGES[o.zh]).map((o) => ({ ...o, show: o.zh, look: true })),
  },
  word: {
    label: 'Từ bán hàng',
    ask: 'Từ này nghĩa là gì?',
    pool: itemPool(WORDS),
  },
  price: {
    label: 'Bao nhiêu tiền?',
    ask: 'Giá bao nhiêu?',
    pool: PRICES.map((n) => {
      const r = wonReading(n)
      return { who: 'me', zh: `${r.zh}韩币`, py: `${r.py} hán bì`, show: wonLabel(n) }
    }),
  },
}

// 10 câu, mỗi câu 4 đáp án khác nhau về nghĩa
function makeRound(mode) {
  const { pool } = MODES[mode]
  return sample(pool, SIZE).map((it) => {
    const others = []
    for (const o of shuffle(pool)) {
      if (others.length === 3) break
      if (o.show !== it.show && !others.some((x) => x.show === o.show)) others.push(o)
    }
    return { ...it, options: shuffle([it, ...others]) }
  })
}

export function StoreEar({ start }) {
  const [mode, setMode] = useState(MODES[start]?.pool.length >= SIZE ? start : 'guest')
  const [turn, setTurn] = useState(0)
  return (
    <div className="stack">
      <div className="chips" role="group" aria-label="Chọn bài nghe">
        {Object.entries(MODES).filter(([, m]) => m.pool.length >= SIZE).map(([id, m]) => (
          <button key={id} type="button" className={mode === id ? 'chip active' : 'chip'} aria-pressed={mode === id} onClick={() => { stopAudio(); setMode(id) }}>
            {m.label}
          </button>
        ))}
      </div>
      <Round key={`${mode}-${turn}`} mode={mode} onAgain={() => setTurn((t) => t + 1)} />
    </div>
  )
}

function Round({ mode, onAgain }) {
  const [set] = useState(() => makeRound(mode))
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const cur = set[i]

  useEffect(() => () => stopAudio(), [])

  const pick = (o) => {
    if (picked) return
    const ok = o.show === cur.show
    setPicked(o.show)
    if (cur.look) playStore(cur.zh, cur.who)
    setMascot(ok ? 'cheer' : 'sad', 1600)
    if (ok) {
      setScore((s) => s + 1)
      addInk(1, 'store')
    }
  }
  const next = () => {
    setPicked(null)
    setI(i + 1)
    if (set[i + 1] && !cur.look) playStore(set[i + 1].zh, set[i + 1].who)
  }

  if (!cur)
    return (
      <div className="panel center">
        <p className="score">{score}/{set.length}</p>
        <p>{score >= set.length * 0.8 ? 'Tốt lắm, ra quầy là nghe được rồi.' : 'Nghe lại phần danh sách rồi thử lần nữa.'}</p>
        <button type="button" className="btn primary" onClick={onAgain}>Làm lượt mới</button>
      </div>
    )

  return (
    <div className="panel drill">
      <p className="muted">Câu {i + 1}/{set.length} · Đúng {score}</p>
      {cur.look ? (
        <Photo zh={cur.zh} alt="Ảnh món cần đoán tên" className="sv-photo quiz" />
      ) : (
        <button type="button" className="btn primary big-btn" onClick={() => playStore(cur.zh, cur.who)}>
          <Icon name="play" /> {picked ? 'Nghe lại' : 'Nghe'}
        </button>
      )}
      <p>{MODES[mode].ask}</p>
      <div className={MODES[mode].photos ? 'sv-picks photos' : 'sv-picks'}>
        {cur.options.map((o) => (
          <button
            key={o.show}
            type="button"
            disabled={!!picked}
            className={`choice ${picked ? (o.show === cur.show ? 'right' : o.show === picked ? 'wrong' : '') : ''}`}
            onClick={() => pick(o)}
          >
            {MODES[mode].photos && <Photo zh={o.zh} />}
            {o.look ? <><span className="hz sv-zh" lang="zh">{o.zh}</span><Py text={o.py} /></> : o.show}
            {o.ko && !o.look && <span className="sv-pick-ko" lang="ko">{o.ko}</span>}
          </button>
        ))}
      </div>
      {picked && (
        <div className="reveal" role="status">
          <span className="hz lg" lang="zh">{cur.zh}</span> <Py text={cur.py} />
          {cur.look && <span>{cur.vi} · <span lang="ko">{cur.ko}</span></span>}
          {cur.look && <button type="button" className="btn ghost" onClick={() => playStore(cur.zh, cur.who)}><Icon name="sound" /> Nghe lại</button>}
          <button type="button" className="btn" onClick={next}>{i + 1 === set.length ? 'Xem kết quả' : 'Câu tiếp'}</button>
        </div>
      )}
    </div>
  )
}
