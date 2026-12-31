import { useEffect, useRef, useState } from 'react'
import { PHRASES } from '../../data/store/phrases'
import { MAX_WON, wonLabel, wonReading } from '../../lib/won'
import { adultBirthYear, matchItems, matchPhrase } from '../../lib/storeMatch'
import { translate } from '../../lib/translate'
import { stopAudio } from '../../lib/storeAudio'
import { Icon, VoiceNotice } from '../ui'
import { Photo } from './StorePhoto'
import { StorePicker } from './StorePicker'

const MINE = new Map(PHRASES.flatMap((g) => g.items).filter(([who]) => who === 'me').map(([, zh, , vi]) => [zh, vi]))
// Thứ tự một lượt bán: chào, túi, hâm nóng, trả tiền, hóa đơn, tiễn; rồi đến các câu xử lý
const QUICK = [
  '欢迎光临！', '需要袋子吗？', '需要加热吗？', '您刷卡还是付现金？', '请把卡插在这里。', '可以，请出示付款码。', '需要小票吗？', '谢谢，请慢走。',
  '请稍等一下。', '请出示护照或外国人登录证。', '不好意思，已经卖完了。', '不好意思，请您再说一遍。',
].filter((zh) => MINE.has(zh))

// Màn hình dùng ngay lúc đang bán hàng
export function StoreCounter({ play, now, show, favs, zoom }) {
  const [picking, setPicking] = useState(false)
  const mine = favs.filter((zh) => MINE.has(zh))
  const [year] = useState(() => new Date().getFullYear())
  return (
    <div className="stack sv-counter">
      <section>
        <h2 className="h3">Nói nhanh</h2>
        <p className="muted small">Chạm để máy nói giúp. Khách chưa hiểu thì bấm <Icon name="expand" /> để đưa chữ to cho khách đọc. Đánh dấu ★ ở “Câu nói với khách” để câu đó lên đầu.</p>
        <div className="sv-tiles">
          {[...mine, ...QUICK.filter((zh) => !mine.includes(zh))].map((zh) => (
            <div key={zh} className={now === `me|${zh}` ? 'sv-tile on' : 'sv-tile'}>
              <button type="button" className="sv-tile-main" onClick={() => play(zh)}>
                <b>{mine.includes(zh) && <span className="sv-star">★ </span>}{MINE.get(zh)}</b>
                <span className="hz" lang="zh">{zh}</span>
              </button>
              <button type="button" className="sv-tile-show" aria-label={`Đưa khách xem: ${MINE.get(zh)}`} title="Đưa khách xem" onClick={() => show({ zh, vi: MINE.get(zh) })}><Icon name="expand" /></button>
            </div>
          ))}
        </div>
      </section>
      <div className="sv-tools">
        <Checkout play={play} show={show} />
        <Listen zoom={zoom} />
        <Say play={play} show={show} />
        <section className="panel">
          <h2 className="h3">Khách chỉ ảnh</h2>
          <p>Khách không biết gọi tên món? Đưa điện thoại cho khách chạm vào ảnh, bạn sẽ thấy tên tiếng Hàn và tiếng Việt.</p>
          <div className="row"><button type="button" className="btn primary" onClick={() => setPicking(true)}><Icon name="target" /> Mở bảng ảnh cho khách</button></div>
          <h2 className="h3">Kiểm tra tuổi</h2>
          <p>Năm {year}, chỉ bán rượu và thuốc lá cho người <b>sinh từ năm {adultBirthYear(year)} trở về trước</b>. Trên hộ chiếu Trung Quốc, ngày sinh nằm ở dòng <span className="hz" lang="zh">出生日期</span> (Date of birth).</p>
          <div className="row"><button type="button" className="btn" onClick={() => show({ zh: '请出示护照或外国人登录证。', vi: 'Xin cho xem hộ chiếu hoặc thẻ người nước ngoài.' })}><Icon name="expand" /> Xin xem giấy tờ</button></div>
        </section>
      </div>
      <StorePicker open={picking} onClose={() => setPicking(false)} play={play} />
    </div>
  )
}

function Money({ id, label, value, onChange }) {
  return (
    <label className="sv-money" htmlFor={id}>
      <span className="field-lbl">{label}</span>
      <input
        id={id}
        className="input sv-won"
        inputMode="numeric"
        autoComplete="off"
        placeholder="0"
        value={value === null ? '' : value.toLocaleString('en-US')}
        onChange={(e) => {
          const d = e.target.value.replace(/\D/g, '')
          if (d === '') onChange(null)
          else if (Number(d) <= MAX_WON) onChange(Number(d))
        }}
      />
    </label>
  )
}

const say = (n) => `${wonReading(n).zh}韩币`

function Checkout({ play, show }) {
  const [total, setTotal] = useState(null)
  const [given, setGiven] = useState(null)
  const diff = total !== null && given !== null ? given - total : null
  const line = total ? { zh: `一共${say(total)}。`, vi: `Tất cả ${wonLabel(total)}`, big: wonLabel(total) } : null
  const change =
    !total || diff === null ? null
      : diff < 0 ? { zh: `还差${say(-diff)}。`, vi: `Khách còn thiếu ${wonLabel(-diff)}`, big: wonLabel(-diff) }
        : diff === 0 ? { zh: '正好，谢谢。', vi: 'Vừa đủ, không phải thối tiền', big: wonLabel(given) }
          : { zh: `收您${say(given)}，找您${say(diff)}。`, vi: `Thối lại ${wonLabel(diff)}`, big: wonLabel(diff) }
  const speakRow = (x) => (
    <div className="sv-pay">
      <p><b>{x.vi}</b><span className="hz" lang="zh">{x.zh}</span></p>
      <button type="button" className="btn" onClick={() => play(x.zh)}><Icon name="sound" /> Nghe</button>
      <button type="button" className="btn ghost" aria-label={`Đưa khách xem: ${x.vi}`} title="Đưa khách xem" onClick={() => show(x)}><Icon name="expand" /></button>
    </div>
  )
  return (
    <section className="panel">
      <h2 className="h3">Tính tiền</h2>
      <div className="sv-moneys">
        <Money id="sv-total" label="Tổng tiền (원)" value={total} onChange={setTotal} />
        <Money id="sv-given" label="Khách đưa (원)" value={given} onChange={setGiven} />
      </div>
      <div className="chips" role="group" aria-label="Tờ tiền khách đưa">
        {[1000, 5000, 10000, 50000].map((n) => <button key={n} type="button" className="chip" onClick={() => setGiven((g) => Math.min((g || 0) + n, MAX_WON))}>+{n.toLocaleString('en-US')}</button>)}
        <button type="button" className="chip" onClick={() => { setTotal(null); setGiven(null) }}>Khách mới</button>
      </div>
      <div aria-live="polite" className="sv-pays">
        {line ? speakRow(line) : <p className="muted small">Gõ tổng tiền để máy đọc cho khách.</p>}
        {change && speakRow(change)}
      </div>
      <VoiceNotice />
    </section>
  )
}

const Recognition = typeof window === 'undefined' ? null : window.SpeechRecognition || window.webkitSpeechRecognition
const MIC_ERRORS = {
  'not-allowed': 'Trình duyệt chưa được phép dùng micro. Hãy bật quyền micro cho trang này.',
  'no-speech': 'Chưa nghe thấy gì. Đưa điện thoại lại gần khách rồi thử lại.',
  network: 'Nhận giọng nói cần có mạng.',
}

function Listen({ zoom }) {
  const [on, setOn] = useState(false)
  const [text, setText] = useState('')
  const [res, setRes] = useState(null) // { vi, items, busy }
  const [error, setError] = useState('')
  const rec = useRef(null)
  const run = useRef(0)
  useEffect(() => () => { run.current++; rec.current?.abort() }, [])

  const understand = async (zh) => {
    const my = ++run.current
    const items = matchItems(zh)
    const known = matchPhrase(zh)
    setRes({ items, vi: known?.vi || '', busy: !known })
    if (known) return
    try {
      const { text: vi } = await translate(zh, 'zh', 'vi')
      if (my === run.current) setRes({ items, vi, busy: false, machine: true })
    } catch {
      if (my === run.current) setRes({ items, vi: '', busy: false, failed: true })
    }
  }
  const start = () => {
    stopAudio()
    setError('')
    setRes(null)
    setText('')
    const r = new Recognition()
    let last = ''
    rec.current = r
    r.lang = 'zh-CN'
    r.interimResults = true
    r.onresult = (e) => {
      last = [...e.results].map((x) => x[0].transcript).join('')
      setText(last)
    }
    r.onerror = (e) => e.error !== 'aborted' && setError(MIC_ERRORS[e.error] || 'Không nhận được giọng nói. Hãy thử lại.')
    r.onend = () => {
      setOn(false)
      if (last.trim()) understand(last.trim())
    }
    try {
      r.start()
      setOn(true)
    } catch {
      setError('Không bật được micro. Hãy thử lại.')
    }
  }
  return (
    <section className="panel">
      <h2 className="h3">Khách nói, máy nghe</h2>
      {Recognition ? (
        <div className="row">
          <button type="button" className={on ? 'btn sv-mic on' : 'btn primary sv-mic'} onClick={() => (on ? rec.current?.stop() : start())}>
            <Icon name={on ? 'stop' : 'mic'} /> {on ? 'Đang nghe… bấm để dừng' : 'Để khách nói'}
          </button>
        </div>
      ) : (
        <p className="notice">Trình duyệt này chưa nhận được giọng nói. Hãy mở bằng Chrome trên Android, hoặc để khách gõ chữ bên dưới.</p>
      )}
      <form className="sv-ask" onSubmit={(e) => { e.preventDefault(); if (text.trim()) { setError(''); understand(text.trim()) } }}>
        <input className="input" lang="zh" value={text} onChange={(e) => setText(e.target.value)} placeholder="Hoặc khách gõ: 请输入中文" aria-label="Câu tiếng Trung của khách" />
        <button type="submit" className="btn">Hiểu</button>
      </form>
      {error && <p className="notice" role="alert">{error}</p>}
      {res && (
        <div className="sv-heard" aria-live="polite">
          {res.busy && <p className="muted">Đang dịch…</p>}
          {res.vi && <p className="sv-heard-vi">{res.vi} {res.machine && <span className="muted small">(máy dịch)</span>}</p>}
          {res.failed && <p className="muted">Không dịch được, hãy kiểm tra mạng.{res.items.length ? ' Nhưng máy nhận ra món:' : ''}</p>}
          {res.items.map((r) => (
            <button key={r.zh} type="button" className="sv-hit" onClick={() => zoom(r)}>
              <Photo zh={r.zh} />
              <span><b lang="ko">{r.ko}</b><span>{r.vi}</span><span className="muted small">{r.group}</span></span>
            </button>
          ))}
        </div>
      )}
      <p className="muted small">Giọng nói do trình duyệt nhận dạng qua mạng; nhớ nói với khách trước khi bật.</p>
    </section>
  )
}

function Say({ play, show }) {
  const [text, setText] = useState('')
  const [res, setRes] = useState(null)
  const run = useRef(0)
  useEffect(() => () => { run.current++ }, [])
  const go = async (e) => {
    e.preventDefault()
    const vi = text.trim()
    if (!vi) return
    const my = ++run.current
    setRes({ busy: true })
    try {
      const { text: zh } = await translate(vi, 'vi', 'zh')
      if (my === run.current) setRes({ zh, vi })
    } catch {
      if (my === run.current) setRes({ failed: true })
    }
  }
  return (
    <section className="panel">
      <h2 className="h3">Nói câu khác</h2>
      <p>Gõ tiếng Việt, máy dịch rồi đọc cho khách. Câu ngắn thì dịch đúng hơn.</p>
      <form className="sv-ask" onSubmit={go}>
        <input className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ví dụ: Cái này uống lạnh ngon hơn" aria-label="Câu tiếng Việt cần dịch" />
        <button type="submit" className="btn primary">Dịch</button>
      </form>
      <div aria-live="polite">
        {res?.busy && <p className="muted">Đang dịch…</p>}
        {res?.failed && <p className="notice">Không dịch được, hãy kiểm tra mạng.</p>}
        {res?.zh && (
          <div className="sv-pay">
            <p><b className="hz sv-zh" lang="zh">{res.zh}</b><span>{res.vi} (máy dịch)</span></p>
            <button type="button" className="btn" onClick={() => play(res.zh)}><Icon name="sound" /> Nghe</button>
            <button type="button" className="btn ghost" aria-label="Đưa khách xem" title="Đưa khách xem" onClick={() => show(res)}><Icon name="expand" /></button>
          </div>
        )}
      </div>
    </section>
  )
}
