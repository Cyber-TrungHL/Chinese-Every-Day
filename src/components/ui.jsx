import { Fragment, useEffect, useRef, useState } from 'react'
import { speak, canSpeak, hasChineseVoice } from '../lib/speak'
import { syllables, toneOf } from '../lib/pinyin'
import { useTheme } from '../lib/theme'
import { UNLOCKS, useProgress } from '../lib/progress'
import { CONTACT_URL, CONTACT_LABEL } from '../config'

// Biểu tượng nét thống nhất (24×24, nét 2) thay cho emoji
const ICONS = {
  lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  play: <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />,
  headphones: <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4.5" height="6" rx="1.6" /><rect x="16.5" y="14" width="4.5" height="6" rx="1.6" /></>,
  pencil: <path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.8 4 20z" />,
  bulb: <><path d="M9 18h6M10 21h4" /><path d="M8.5 15a6 6 0 1 1 7 0c-.6.5-.9 1.2-.9 2h-5.2c0-.8-.3-1.5-.9-2z" /></>,
  slow: <><circle cx="12" cy="13" r="8" /><path d="M12 13l-3-3M9.5 2.5h5" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
  stop: <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />,
  undo: <path d="M9 6L4.5 10.5 9 15M5 10.5h8.5a5 5 0 0 1 0 10H9" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  sound: <><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" fill="currentColor" /><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" /></>,
  letters: <path d="M3.5 18L8 6l4.5 12M5 14.500h6M20.5 11v7M20.5 14.500a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />,
  music: <><path d="M9 17.500V5.500l10-2v12" /><circle cx="6.5" cy="17.5" r="2.5" /><circle cx="16.5" cy="15.5" r="2.5" /></>,
  swap: <path d="M4 8.500h15M15.5 5L19 8.5 15.5 12M20 15.500H5M8.5 12L5 15.5 8.5 19" />,
  list: <path d="M9 6.500h11M9 12h11M9 17.500h11M4.5 6.500h.01M4.5 12h.01M4.5 17.500h.01" />,
  ear: <path d="M7 9a5.5 5.5 0 1 1 11 0c0 4-4 4.5-4 8a3.2 3.2 0 0 1-6 1.500M10 9.500a2.5 2.5 0 1 1 4 2" />,
  target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></>,
  tick: <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 12.500l3 3 5-6" /></>,
  chat: <path d="M4 5.500h16v11H10L5.5 20v-3.500H4z" />,
  star: <path d="M12 4l2.5 5.200 5.700.800-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.800z" />,
  expand: <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3" /></>,
  flip: <path d="M7 4v13M3.500 13.500L7 17l3.500-3.500M17 20V7M13.500 10.500L17 7l3.500 3.500" />,
  book: <path d="M12 6.500C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.500V5C17 4.5 14 5 12 6.500zM12 6.500v13" />,
}
// Tên không có trong bảng (ví dụ chữ Hán 文, 词) thì hiện nguyên chữ
export function Icon({ name }) {
  if (!ICONS[name]) return name
  return (
    <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  )
}

// Pinyin tô màu theo thanh điệu
export function Py({ text, className = '' }) {
  return (
    <span className={`py ${className}`}>
      {/* <wbr> giữa các từ để câu phiên âm dài được xuống dòng (các span liền nhau không có chỗ ngắt) */}
      {syllables(text).map((s, i) => (
        <Fragment key={i}>
          {i > 0 && <wbr />}
          <span className={`t${toneOf(s)}`}>{s}</span>
        </Fragment>
      ))}
    </span>
  )
}

export function SpeakBtn({ text, label = 'Nghe', small = false }) {
  const [on, setOn] = useState(false)
  return (
    <button
      type="button"
      className={`speak ${small ? 'speak-sm' : ''} ${on ? 'on' : ''}`}
      aria-label={`${label}: ${text}`}
      title={label}
      onClick={(e) => {
        e.stopPropagation()
        speak(text)
        setOn(true)
        setTimeout(() => setOn(false), 700)
      }}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
        <path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      {!small && <span>{label}</span>}
    </button>
  )
}

export function VoiceNotice() {
  const [state, setState] = useState('checking')
  useEffect(() => {
    if (!canSpeak()) {
      setState('none')
      return undefined
    }
    const t = setTimeout(() => setState(hasChineseVoice() ? 'ok' : 'novoice'), 900)
    return () => clearTimeout(t)
  }, [])
  if (state === 'ok' || state === 'checking') return null
  return (
    <p className="notice">
      {state === 'none'
        ? 'Trình duyệt này không hỗ trợ đọc thành tiếng. Hãy thử Chrome, Edge hoặc Safari bản mới.'
        : 'Chưa tìm thấy giọng đọc tiếng Trung trên máy. Trên Windows: Cài đặt → Thời gian & ngôn ngữ → Giọng nói → thêm "Chinese (Simplified)". Trên điện thoại, Chrome/Safari thường có sẵn.'}
    </p>
  )
}

// Đường nét thanh điệu theo thang 5 bậc của Triệu Nguyên Nhiệm
export function ToneContour({ contour, tone, size = 120 }) {
  const w = size
  const h = size * 0.75
  const pad = 14
  const y = (lvl) => pad + ((5 - lvl) / 4) * (h - pad * 2)
  const pts = contour.map((lvl, i) => [pad + (i / (contour.length - 1)) * (w - pad * 2), y(lvl)])
  const d = pts.length === 3
    ? `M${pts[0]} Q${pts[1][0]},${pts[1][1] + 10} ${pts[2]}`
    : `M${pts[0]} L${pts[1]}`
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="contour" role="img" aria-label={`Đường nét thanh ${tone}`}>
      {[1, 2, 3, 4, 5].map((l) => (
        <g key={l}>
          <line x1={pad} x2={w - pad} y1={y(l)} y2={y(l)} className="contour-grid" />
          <text x={4} y={y(l) + 3} className="contour-lbl">{l}</text>
        </g>
      ))}
      <path d={d} className={`contour-line s${tone}`} fill="none" />
      {tone !== 5 && <circle cx={pts.at(-1)[0]} cy={pts.at(-1)[1]} r="4" className={`contour-dot f${tone}`} />}
    </svg>
  )
}

// Ô luyện viết 米字格
export function MiGrid({ char, size = 260 }) {
  const ref = useRef(null)
  const drawing = useRef(false)
  const [guide, setGuide] = useState(true)

  const ctx = () => ref.current?.getContext('2d')
  const clear = () => {
    const c = ref.current
    if (c) ctx().clearRect(0, 0, c.width, c.height)
    return undefined
  }
  useEffect(() => {
    clear()
  }, [char])

  const pos = (e) => {
    const r = ref.current.getBoundingClientRect()
    return [((e.clientX - r.left) / r.width) * ref.current.width, ((e.clientY - r.top) / r.height) * ref.current.height]
  }
  const down = (e) => {
    e.preventDefault()
    ref.current.setPointerCapture(e.pointerId)
    drawing.current = true
    const c = ctx()
    const ink = getComputedStyle(ref.current).color
    c.strokeStyle = ink
    c.lineWidth = 14
    c.lineCap = 'round'
    c.lineJoin = 'round'
    c.beginPath()
    c.moveTo(...pos(e))
  }
  const move = (e) => {
    if (!drawing.current) return
    const c = ctx()
    c.lineTo(...pos(e))
    c.stroke()
  }
  const up = () => (drawing.current = false)

  return (
    <div className="migrid-wrap">
      <div className="migrid" style={{ width: size, maxWidth: '100%' }}>
        <svg viewBox="0 0 100 100" className="migrid-lines" aria-hidden="true">
          <rect x="0.5" y="0.5" width="99" height="99" />
          <line x1="0" y1="0" x2="100" y2="100" />
          <line x1="100" y1="0" x2="0" y2="100" />
          <line x1="50" y1="0" x2="50" y2="100" />
          <line x1="0" y1="50" x2="100" y2="50" />
        </svg>
        {guide && <span className="migrid-guide hz" aria-hidden="true">{char}</span>}
        <canvas
          ref={ref}
          width={500}
          height={500}
          className="migrid-canvas"
          aria-label={`Ô luyện viết chữ ${char}`}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        />
      </div>
      <div className="row">
        <button type="button" className="btn" onClick={clear}>Xóa nét</button>
        <button type="button" className="btn ghost" onClick={() => setGuide((g) => !g)}>
          {guide ? 'Ẩn chữ mờ' : 'Hiện chữ mờ'}
        </button>
        <SpeakBtn text={char} />
      </div>
    </div>
  )
}

// Thanh tab cuộn ngang: tự đưa tab đang chọn vào tầm nhìn và hiện mũi tên khi còn tab bị khuất
export function TabBar({ value, id, label, className = '', children }) {
  const ref = useRef(null)
  const [edges, setEdges] = useState({ left: false, right: false })

  useEffect(() => {
    const bar = ref.current
    if (!bar) return undefined
    const update = () => {
      const max = bar.scrollWidth - bar.clientWidth
      setEdges({ left: bar.scrollLeft > 4, right: bar.scrollLeft < max - 4 })
    }
    update()
    bar.addEventListener('scroll', update, { passive: true })
    const ro = new ResizeObserver(update)
    ro.observe(bar)
    return () => {
      bar.removeEventListener('scroll', update)
      ro.disconnect()
    }
  }, [])

  useEffect(() => {
    const bar = ref.current
    const el = bar?.querySelector('.mode-btn.active')
    if (!bar || !el || bar.scrollWidth <= bar.clientWidth) return
    const left = el.offsetLeft - (bar.clientWidth - el.offsetWidth) / 2
    bar.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
  }, [value])

  const nudge = (dir) => {
    const bar = ref.current
    if (bar) bar.scrollBy({ left: dir * bar.clientWidth * 0.7, behavior: 'smooth' })
  }
  const arrow = (dir) => (
    <button
      type="button"
      className={`tabs-arrow ${dir < 0 ? 'left' : 'right'}`}
      aria-label={dir < 0 ? 'Xem các tab phía trước' : 'Xem thêm tab'}
      tabIndex={-1}
      onClick={() => nudge(dir)}
    >
      <span>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={dir < 0 ? 'M14.5 6l-6 6 6 6' : 'M9.5 6l6 6-6 6'} />
        </svg>
      </span>
    </button>
  )

  return (
    <div className="tabs-wrap" data-left={edges.left || undefined} data-right={edges.right || undefined}>
      <div ref={ref} className={`guide-modes ${className}`} role="tablist" id={id} aria-label={label}>
        {children}
      </div>
      {edges.left && arrow(-1)}
      {edges.right && arrow(1)}
    </div>
  )
}

// Thanh tab dạng khối (cùng kiểu với thanh chọn chế độ luyện viết)
export function Tabs({ tabs, value, onChange, id }) {
  return (
    <TabBar value={value} id={id} className="page-tabs">
      {tabs.map((t) => (
        <button
          key={t.value}
          type="button"
          role="tab"
          aria-selected={value === t.value}
          className={value === t.value ? 'mode-btn active' : 'mode-btn'}
          onClick={() => onChange(t.value)}
        >
          {t.label}
        </button>
      ))}
    </TabBar>
  )
}

const THEMES = [
  { value: 'light', label: 'Sáng', icon: <><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></> },
  { value: 'dark', label: 'Tối', icon: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /> },
  { value: 'system', label: 'Theo hệ thống', icon: <><rect x="3" y="4.5" width="18" height="12" rx="1.5" /><path d="M8.5 20h7M12 16.5V20" /></> },
]

const SPECIAL_THEMES = [
  { value: 'thanhhoa', label: 'Thanh Hoa', mark: '青' },
  { value: 'lantern', label: 'Đèn Lồng', mark: '灯' },
]

export function ThemeToggle({ compact = false }) {
  const [mode, setMode] = useTheme()
  const { total } = useProgress()
  return (
    <div className={`theme-toggle ${compact ? 'compact' : ''}`} role="radiogroup" aria-label="Giao diện">
      {THEMES.map((t) => (
        <button
          key={t.value}
          type="button"
          role="radio"
          aria-checked={mode === t.value}
          aria-label={t.label}
          title={t.label}
          className={mode === t.value ? 'active' : ''}
          onClick={() => setMode(t.value)}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {t.icon}
          </svg>
          <span className="theme-label">{t.label}</span>
        </button>
      ))}
      {SPECIAL_THEMES.map((t) => {
        const locked = total < UNLOCKS[t.value]
        const label = locked ? `${t.label} · mở khóa khi đạt ${UNLOCKS[t.value]} nét mực` : t.label
        return (
          <button
            key={t.value}
            type="button"
            role="radio"
            aria-checked={mode === t.value}
            aria-disabled={locked}
            aria-label={label}
            title={label}
            className={`special ${t.value} ${mode === t.value ? 'active' : ''} ${locked ? 'locked' : ''}`}
            onClick={() => !locked && setMode(t.value)}
          >
            <span className="theme-swatch" aria-hidden="true">{t.mark}{locked && <span className="theme-lock"><Icon name="lock" /></span>}</span>
            <span className="theme-label">{t.label}</span>
            {locked && <span className="theme-need">cần {UNLOCKS[t.value]} nét mực</span>}
          </button>
        )
      })}
      {SPECIAL_THEMES.some((t) => total < UNLOCKS[t.value]) && (
        <p className="theme-hint">
          {compact
            ? <>Mở thêm ở {UNLOCKS.thanhhoa} và {UNLOCKS.lantern} nét mực</>
            : <>Theme đặc biệt mở khóa bằng nét mực: học, ôn, làm bài đúng là tích được (bạn đang có {total}).</>}
        </p>
      )}
    </div>
  )
}

// Liên hệ: một dòng trong menu, không nổi che nội dung
export function ContactButton({ href = CONTACT_URL, label = CONTACT_LABEL }) {
  if (!href) return null
  return (
    <a className="contact-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (mở tab mới)`} title={label}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 5.5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9.5L5 20v-3.5H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z" />
        <path d="M7.5 10h9M7.5 13h5.5" />
      </svg>
      <span>{label}</span>
    </a>
  )
}
