import { useEffect, useRef, useState } from 'react'
import { PRODUCTS } from '../data/store/products'
import { WORDS } from '../data/store/words'
import { PHRASES } from '../data/store/phrases'
import { DIALOGS } from '../data/store/dialogs'
import { PRICES } from '../data/store/prices'
import { MAX_WON, wonLabel, wonReading, wonShort } from '../lib/won'
import { playStore, setPlaybackRate, stopAudio } from '../lib/storeAudio'
import { useStored } from '../lib/storage'
import { HeadArt } from '../components/HeadArt'
import { Icon, Py, Tabs, VoiceNotice } from '../components/ui'
import { StoreCounter } from '../components/store/StoreCounter'
import { StoreShow } from '../components/store/StoreShow'
import { StoreDialog } from '../components/store/StoreDialog'
import { StoreEar } from '../components/store/StoreEar'
import { Photo, PhotoCredits, PhotoDialog } from '../components/store/StorePhoto'
import { StoreRoad } from '../components/store/StoreRoad'

const TABS = [
  { value: 'road', label: 'Lộ trình' },
  { value: 'counter', label: 'Tại quầy' },
  { value: 'shelf', label: 'Đồ trên kệ' },
  { value: 'word', label: 'Từ bán hàng' },
  { value: 'talk', label: 'Câu nói với khách' },
  { value: 'price', label: 'Đọc giá tiền' },
  { value: 'dialog', label: 'Hội thoại' },
  { value: 'ear', label: 'Luyện nghe' },
]

export default function Store() {
  const [stored, setTab] = useStored('storeTab', 'road')
  const tab = TABS.some((t) => t.value === stored) ? stored : 'road'
  const [zoom, setZoom] = useState(null) // món đang xem ảnh lớn
  const [show, setShow] = useState(null) // câu đang phóng to cho khách đọc
  const [favs, setFavs] = useStored('storeFavs', [])
  const [picks, setPicks] = useState({}) // nhóm đang lọc của từng tab
  const [slow, setSlow] = useStored('storeSlow', false)
  const [now, setNow] = useState(null) // hàng đang phát

  useEffect(() => setPlaybackRate(slow ? 0.75 : 1), [slow])
  useEffect(() => () => { stopAudio(); setPlaybackRate(1) }, [])

  const play = async (text, who = 'me') => {
    const key = `${who}|${text}`
    setNow(key)
    await playStore(text, who)
    setNow((k) => (k === key ? null : k))
  }
  const change = (v) => {
    stopAudio()
    setNow(null)
    setTab(v)
  }

  // Lộ trình mở thẳng một nhóm của tab khác
  const open = (v, id) => {
    setPicks((p) => ({ ...p, [v]: id }))
    change(v)
    window.scrollTo(0, 0)
  }
  const browse = (v) => ({ pick: picks[v] || null, setPick: (id) => setPicks((p) => ({ ...p, [v]: id })), now, play, zoom: setZoom, show: setShow, favs, setFavs })

  return (
    <div className="page">
      <header className="page-head">
        <HeadArt hz="店" />
        <p className="eyebrow">Đi làm thêm ở Hàn Quốc</p>
        <h1>Tiếng Trung ở cửa hàng tiện lợi</h1>
        <p className="lede">
          Bấm vào hàng bất kỳ hoặc nút loa để nghe, rồi nhại theo. Chữ Hàn bên cạnh là tên món ở Hàn Quốc,
          giúp bạn nối với những gì đang bày trên kệ.
        </p>
      </header>
      <div className="toolbar">
        <Tabs tabs={TABS} value={tab} onChange={change} id="store-tabs" />
        <label className="check">
          <input type="checkbox" checked={slow} onChange={(e) => setSlow(e.target.checked)} />
          <span>Đọc chậm</span>
        </label>
      </div>
      {tab === 'road' && <StoreRoad open={open} />}
      {tab === 'counter' && <StoreCounter play={play} now={now} show={setShow} favs={favs} zoom={setZoom} />}
      {tab === 'shelf' && (
        <Browse key="shelf" groups={PRODUCTS} rowOf={itemRow} {...browse('shelf')} placeholder="Tìm món: sữa chuối, 우유, niu nai…" />
      )}
      {tab === 'shelf' && <PhotoCredits groups={PRODUCTS} />}
      {tab === 'word' && (
        <Browse key="word" groups={WORDS} rowOf={itemRow} {...browse('word')} placeholder="Tìm từ: tiền mặt, 할인, tui kuan…" />
      )}
      {tab === 'word' && <PhotoCredits groups={WORDS} />}
      {tab === 'talk' && (
        <Browse key="talk" groups={PHRASES} rowOf={phraseRow} {...browse('talk')} wide placeholder="Tìm câu: túi, hâm nóng, 영수증…" />
      )}
      {tab === 'price' && <Prices now={now} play={play} />}
      {tab === 'dialog' && (
        <div className="stack">
          <p className="muted">Nghe cả đoạn vài lần, rồi bấm “Tập nói vai nhân viên”: đến câu của bạn máy sẽ dừng lại chờ bạn nói.</p>
          {DIALOGS.map((d, i) => <StoreDialog key={d.title} d={d} n={i + 1} />)}
        </div>
      )}
      {tab === 'ear' && <StoreEar start={picks.ear} />}
      <StoreShow item={show} onClose={() => { setShow(null); stopAudio(); setNow(null) }} play={play} />
      <PhotoDialog r={zoom} onClose={() => setZoom(null)} play={play} />
    </div>
  )
}

const itemRow = ([zh, py, vi, ko]) => ({ zh, py, vi, ko, who: 'me', photo: true })
const phraseRow = ([who, zh, py, vi, ko]) => ({ zh, py, vi, ko, who, tag: true })

// Bỏ dấu để tìm được cả khi gõ không dấu: "sua chuoi", "niu nai", "niunai"
const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').replace(/đ/gi, 'd').toLowerCase()
function matches(r, q) {
  const key = plain(q.trim())
  const py = plain(r.py)
  return [r.zh, r.ko, r.vi, r.py].some((s) => plain(s).includes(key)) || py.replace(/[^a-z]/g, '').includes(key.replace(/\s/g, '') || key)
}

// Danh sách theo nhóm, có ô tìm và nút lọc nhóm
function Browse({ groups, rowOf, pick, setPick, now, play, zoom, show, favs, setFavs, placeholder, wide = false }) {
  const [q, setQ] = useState('')
  const searching = q.trim() !== ''
  const shown = groups
    .filter((g) => searching || !pick || g.id === pick)
    .map((g) => ({ ...g, rows: g.items.map(rowOf).filter((r) => !searching || matches(r, q)) }))
    .filter((g) => g.rows.length)
  return (
    <div className="stack">
      <input
        type="search"
        className="input sv-search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={placeholder}
        aria-label="Tìm bằng tiếng Việt, tiếng Hàn, pinyin hoặc chữ Hán"
      />
      {!searching && (
        <div className="chips sv-chips" role="group" aria-label="Lọc theo nhóm">
          <button type="button" className={pick ? 'chip' : 'chip active'} aria-pressed={!pick} onClick={() => setPick(null)}>Tất cả</button>
          {groups.map((g) => (
            <button key={g.id} type="button" className={pick === g.id ? 'chip active' : 'chip'} aria-pressed={pick === g.id} onClick={() => setPick(g.id)}>
              {g.title}
            </button>
          ))}
        </div>
      )}
      {!shown.length && <p className="muted" role="status">Không tìm thấy “{q.trim()}”. Thử gõ ngắn hơn hoặc gõ bằng tiếng Việt không dấu.</p>}
      {shown.map((g) => (
        <section key={g.id}>
          <h2 className="h3">{g.title} {g.ko && <span className="muted sv-ko-head" lang="ko">{g.ko}</span>}</h2>
          {g.note && !searching && <p className="muted small">{g.note}</p>}
          <div className={wide ? 'sv-list wide' : 'sv-list'}>
            {g.rows.map((r) => <Row key={`${r.who}|${r.zh}`} r={r} on={now === `${r.who}|${r.zh}`} play={play} zoom={zoom} show={show} fav={favs.includes(r.zh)} setFavs={setFavs} />)}
          </div>
        </section>
      ))}
    </div>
  )
}

function Row({ r, on, play, zoom, show, fav, setFavs }) {
  const row = (
    <button type="button" className={on ? 'sv-row on' : 'sv-row'} onClick={() => play(r.zh, r.who)}>
      <span className="sv-main">
        {r.tag && <span className={`sv-who ${r.who}`}>{r.who === 'me' ? 'Bạn nói' : 'Khách nói'}</span>}
        <span className="hz sv-zh" lang="zh">{r.zh}</span>
        <Py text={r.py} />
      </span>
      <span className="sv-vi">{r.vi}</span>
      <span className="sv-ko" lang="ko">{r.ko}</span>
      <Sound on={on} />
    </button>
  )
  if (r.tag && r.who === 'me')
    return (
      <div className="sv-side-row">
        {row}
        <div className="sv-side">
          <button type="button" className={fav ? 'on' : ''} aria-pressed={fav} aria-label={`Câu hay dùng: ${r.vi}`} title={fav ? 'Bỏ đánh dấu' : 'Đánh dấu hay dùng'} onClick={() => setFavs((l) => (fav ? l.filter((x) => x !== r.zh) : [...l, r.zh]))}><Icon name="star" /></button>
          <button type="button" aria-label={`Đưa khách xem: ${r.vi}`} title="Đưa khách xem" onClick={() => show({ zh: r.zh, vi: r.vi })}><Icon name="expand" /></button>
        </div>
      </div>
    )
  if (r.tag) return <div className="sv-side-row">{row}<div className="sv-side" /></div>
  if (!r.photo) return row
  return (
    <div className="sv-photo-row">
      <button type="button" className="sv-thumb" onClick={() => zoom(r)} aria-label={`Xem ảnh lớn: ${r.vi}`}><Photo zh={r.zh} /></button>
      {row}
    </div>
  )
}

// Cả hàng đã là nút bấm nên loa chỉ là hình
const Sound = ({ on }) => <span className={on ? 'speak speak-sm on' : 'speak speak-sm'} aria-hidden="true"><Icon name="sound" /></span>

function Prices({ now, play }) {
  const [raw, setRaw] = useState('15500')
  const inputRef = useRef(null)
  const n = raw === '' ? null : Number(raw)
  const full = n === null ? null : wonReading(n)
  const short = n === null ? null : wonShort(n)
  return (
    <div className="stack">
      <section className="panel">
        <h2 className="h3">Gõ số tiền, nghe cách đọc</h2>
        <div className="row">
          <input
            ref={inputRef}
            id="won"
            className="input sv-won"
            inputMode="numeric"
            autoComplete="off"
            aria-label="Số tiền won"
            value={n === null ? '' : n.toLocaleString('en-US')}
            onChange={(e) => {
              const d = e.target.value.replace(/\D/g, '')
              if (d === '' || Number(d) <= MAX_WON) setRaw(d)
            }}
          />
          <span className="sv-won-unit" lang="ko">원</span>
          <button type="button" className="btn primary" disabled={!full} onClick={() => play(`${full.zh}韩币`)}><Icon name="sound" /> Nghe</button>
          <button type="button" className="btn ghost" onClick={() => { setRaw(''); inputRef.current?.focus() }}>Xóa</button>
        </div>
        {full && (
          <div className="sv-read" aria-live="polite">
            <span className="hz sv-read-zh" lang="zh">{full.zh}韩币</span>
            <Py text={`${full.py} hán bì`} className="lg" />
            {short && <span>Nói gọn: <span className="hz" lang="zh">{short.zh}</span> <Py text={short.py} /></span>}
          </div>
        )}
        <VoiceNotice />
      </section>
      <section>
        <h2 className="h3">Mẹo đọc giá</h2>
        <ul className="plain-list">
          <li>Tiếng Trung đếm theo <b>vạn</b> giống tiếng Hàn: 10,000원 là <span className="hz" lang="zh">一万</span> <Py text="yí wàn" />, giống <span lang="ko">만</span>. Đừng nói “mười nghìn” kiểu Việt (<span className="hz" lang="zh">十千</span>).</li>
          <li>Số 2 đứng trước <span className="hz" lang="zh">百, 千, 万</span> thường đọc là <span className="hz" lang="zh">两</span> <Py text="liǎng" />: 2,000원 là <span className="hz" lang="zh">两千</span>.</li>
          <li>Khách hay bỏ đơn vị cuối: <span className="hz" lang="zh">一千五</span> là 1,500원, không phải 1,005원.</li>
          <li>Ở giữa có số 0 thì thêm <span className="hz" lang="zh">零</span> <Py text="líng" />: 20,500원 là <span className="hz" lang="zh">两万零五百</span>.</li>
        </ul>
      </section>
      <section>
        <h2 className="h3">Giá hay gặp ở quầy</h2>
        <div className="sv-list prices">
          {PRICES.map((p) => {
            const r = wonReading(p)
            const s = wonShort(p)
            const text = `${r.zh}韩币`
            const on = now === `me|${text}`
            return (
              <button key={p} type="button" className={on ? 'sv-row on' : 'sv-row'} onClick={() => play(text)}>
                <span className="sv-price" lang="ko">{wonLabel(p)}</span>
                <span className="sv-main">
                  <span className="hz sv-zh" lang="zh">{r.zh}</span>
                  <Py text={r.py} />
                </span>
                <span className="sv-vi">{s && <>gọn: <span className="hz" lang="zh">{s.zh}</span></>}</span>
                <Sound on={on} />
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
