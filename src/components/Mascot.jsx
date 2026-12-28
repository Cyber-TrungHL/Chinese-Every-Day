import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { load, useStored } from '../lib/storage'
import { addInk, DAILY_GOAL, dayKey, streakOf, useProgress } from '../lib/progress'
import { celebrate } from '../lib/celebrate'
import { setMascot } from '../lib/mascot'
import { wordsOf } from '../data/hsk'
import { shuffle } from '../lib/pinyin'
import { speak } from '../lib/speak'
import { sameMeaning } from '../lib/meaning'

// Thành ngữ quen thuộc về việc học (pinyin có biến điệu)
const IDIOMS = [
  ['熟能生巧', 'shú néng shēng qiǎo', 'Quen tay hay việc: làm nhiều thì thành thạo.'],
  ['温故知新', 'wēn gù zhī xīn', 'Ôn cũ để biết mới.'],
  ['滴水穿石', 'dī shuǐ chuān shí', 'Nước chảy đá mòn: kiên trì thì việc khó cũng thành.'],
  ['循序渐进', 'xún xù jiàn jìn', 'Tiến bộ từng bước theo đúng trình tự.'],
  ['学无止境', 'xué wú zhǐ jìng', 'Việc học không có điểm dừng.'],
  ['半途而废', 'bàn tú ér fèi', 'Bỏ dở giữa chừng (điều nên tránh).'],
  ['一举两得', 'yì jǔ liǎng dé', 'Một việc làm mà được hai lợi ích.'],
  ['画蛇添足', 'huà shé tiān zú', 'Vẽ rắn thêm chân: làm thừa nên hỏng việc.'],
  ['守株待兔', 'shǒu zhū dài tù', 'Ôm cây đợi thỏ: trông chờ may mắn, không chịu cố gắng.'],
  ['亡羊补牢', 'wáng yáng bǔ láo', 'Mất dê rồi sửa chuồng: sửa sai kịp thời vẫn chưa muộn.'],
  ['井底之蛙', 'jǐng dǐ zhī wā', 'Ếch ngồi đáy giếng: hiểu biết hạn hẹp.'],
  ['对牛弹琴', 'duì niú tán qín', 'Đàn gảy tai trâu: nói với người không hiểu.'],
]

// Lời hạc giấy nói theo từng tư thế
const LINES = {
  cheer: ['Giỏi quá! 太棒了！', 'Chính xác! 对了！', 'Tuyệt vời!'],
  sad: ['Không sao, thử lại nhé!', 'Sai là để nhớ lâu hơn.', '加油！'],
}
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

function routeMood(path) {
  if (path.startsWith('/kiem-tra')) return 'fight'
  if (path.startsWith('/chu-han')) return 'write'
  if (path.startsWith('/nghe-chep')) return 'listen'
  if (path.startsWith('/hsk') || path.startsWith('/pinyin') || path.startsWith('/flashcard') || path.startsWith('/dich')) return 'read'
  return 'idle'
}

// Hạc giấy linh vật ở góc màn hình, đổi tư thế theo việc người học đang làm
export function Mascot() {
  const { pathname } = useLocation()
  const [off, setOff] = useStored('mascotOff', false)
  const [base, setBase] = useState(null)
  const [temp, setTemp] = useState(null)
  const [sleeping, setSleeping] = useState(false)
  const [line, setLine] = useState(null)
  const tempTimer = useRef()
  const lineTimer = useRef()
  const idleTimer = useRef()

  const mood = sleeping ? 'sleep' : temp || base || routeMood(pathname)

  const say = (text, ms = 2600) => {
    clearTimeout(lineTimer.current)
    setLine(text)
    lineTimer.current = setTimeout(() => setLine(null), ms)
  }

  // Nhận lệnh từ các trang
  useEffect(() => {
    const onMood = (e) => {
      const d = e.detail || {}
      setSleeping(false)
      if ('base' in d) {
        setBase(d.base)
        return
      }
      clearTimeout(tempTimer.current)
      setTemp(d.mood)
      tempTimer.current = setTimeout(() => setTemp(null), d.ms ?? 1800)
      if (d.mood === 'cheer' || d.mood === 'sad') say(pick(LINES[d.mood]), 1800)
    }
    window.addEventListener('lthn-mascot', onMood)
    return () => window.removeEventListener('lthn-mascot', onMood)
  }, [])

  // Đổi trang thì chào câu hợp ngữ cảnh
  useEffect(() => {
    setTemp(null)
    const m = routeMood(pathname)
    const t = setTimeout(() => {
      const { days = [], today } = load('ink', {})
      const streak = streakOf(days)
      const learned = today?.date === dayKey()
      if (m === 'idle' && streak > 0) say(learned ? `Giỏi lắm! ${streak} ngày liên tiếp rồi!` : `Hôm nay bạn học chưa? Đang có chuỗi ${streak} ngày đấy!`, 4200)
    }, 600)
    return () => clearTimeout(t)
  }, [pathname])

  // Để yên 45 giây thì ngủ gật
  useEffect(() => {
    const wake = () => {
      setSleeping(false)
      clearTimeout(idleTimer.current)
      idleTimer.current = setTimeout(() => setSleeping(true), 45000)
    }
    wake()
    const evs = ['pointerdown', 'keydown', 'scroll', 'mousemove']
    evs.forEach((ev) => window.addEventListener(ev, wake, { passive: true }))
    return () => {
      clearTimeout(idleTimer.current)
      evs.forEach((ev) => window.removeEventListener(ev, wake))
    }
  }, [])

  // Được cộng nét mực: hiện "+N", chúc mừng khi lên bậc / đạt mục tiêu / giữ chuỗi ngày
  const [gain, setGain] = useState(null)
  const gainTimer = useRef()
  useEffect(() => {
    const onInk = (e) => {
      const d = e.detail
      clearTimeout(gainTimer.current)
      setGain({ n: d.n, k: Date.now() })
      gainTimer.current = setTimeout(() => setGain(null), 1100)
      if (d.rankUp) {
        say(`Lên bậc ${d.rankUp.zh} ${d.rankUp.vi}! Chúc mừng bạn!`, 4200)
        setMascot('cheer', 3000)
        celebrate('coins')
      } else if (d.goalReached) {
        say(`Đạt mục tiêu ${DAILY_GOAL} nét mực hôm nay! 太棒了！`, 4000)
        setMascot('cheer', 2600)
        celebrate('petals')
      } else if (d.newDay && d.streak > 1) {
        say(`Chuỗi ${d.streak} ngày học liên tiếp! Giữ lửa nhé!`, 3600)
      }
    }
    window.addEventListener('lthn-ink', onInk)
    return () => window.removeEventListener('lthn-ink', onInk)
  }, [])

  const [panel, setPanel] = useState(null) // null | 'menu' | 'idiom' | 'quiz'
  const progress = useProgress()

  useEffect(() => () => {
    clearTimeout(tempTimer.current)
    clearTimeout(lineTimer.current)
    clearTimeout(gainTimer.current)
  }, [])

  if (off) {
    return (
      <button type="button" className="mascot-return" onClick={() => setOff(false)} aria-label="Gọi hạc giấy trở lại" title="Gọi hạc giấy trở lại">
        <CraneIcon />
      </button>
    )
  }

  const poke = () => {
    setSleeping(false)
    clearTimeout(tempTimer.current)
    setTemp('wave')
    tempTimer.current = setTimeout(() => setTemp(null), 1600)
    setLine(null)
    setPanel((p) => (p ? null : 'menu'))
  }

  return (
    <div className={`mascot mood-${mood} ${pathname === '/' ? 'at-home' : ''} ${panel ? 'is-open' : ''}`} aria-live="polite">
      {line && !panel && <p className="mascot-bubble">{line}</p>}
      {gain && <span key={gain.k} className="mascot-gain">+{gain.n} 墨</span>}
      {panel && (
        <div className="mascot-panel" role="dialog" aria-label="Tiểu Hạc">
          <button type="button" className="mp-close" onClick={() => setPanel(null)} aria-label="Đóng">×</button>
          {panel === 'menu' && (
            <>
              <p className="mp-title">你好！Mình là Tiểu Hạc 小鹤.</p>
              <p className="mp-goal">
                Hôm nay: <b className="tabular">{Math.min(progress.today, DAILY_GOAL)}/{DAILY_GOAL}</b> nét mực
                {progress.today >= DAILY_GOAL ? ' · đã đạt mục tiêu!' : ''}
              </p>
              <div className="mp-actions">
                <button type="button" className="btn btn-sm" onClick={() => setPanel('idiom')}>Thành ngữ hôm nay</button>
                <button type="button" className="btn btn-sm primary" onClick={() => setPanel('quiz')}>Đố nhanh 15 giây</button>
              </div>
            </>
          )}
          {panel === 'idiom' && <Idiom onBack={() => setPanel('menu')} />}
          {panel === 'quiz' && <QuickQuiz onBack={() => setPanel('menu')} />}
        </div>
      )}
      <button type="button" className="mascot-btn" onClick={poke} aria-label="Hạc giấy Tiểu Hạc, bấm để mở thành ngữ và câu đố" aria-expanded={!!panel}>
        <Crane />
      </button>
      <button type="button" className="mascot-close" onClick={() => setOff(true)} aria-label="Ẩn hạc giấy" title="Ẩn hạc giấy">×</button>
    </div>
  )
}

function Idiom({ onBack }) {
  const [k, setK] = useState(() => Math.floor(Math.random() * IDIOMS.length))
  const [zh, py, vi] = IDIOMS[k]
  return (
    <div className="mp-idiom">
      <p className="hz mp-idiom-zh" lang="zh">{zh}</p>
      <p className="ex-py">{py}</p>
      <p className="small">{vi}</p>
      <div className="mp-actions">
        <button type="button" className="btn btn-sm" onClick={() => speak(zh)}>Nghe</button>
        <button type="button" className="btn btn-sm" onClick={() => setK((x) => (x + 1) % IDIOMS.length)}>Câu khác</button>
        <button type="button" className="linkish small" onClick={onBack}>Quay lại</button>
      </div>
    </div>
  )
}

// Đố nhanh: chọn nghĩa đúng của một từ HSK 1–2 trong 15 giây
function makeQuestion() {
  const pool = [...wordsOf(1), ...wordsOf(2)]
  const [w, ...rest] = shuffle(pool)
  const others = rest.filter((o) => !sameMeaning(o.vi, w.vi)).slice(0, 2)
  return { w, options: shuffle([w, ...others]) }
}

function QuickQuiz({ onBack }) {
  const [q, setQ] = useState(makeQuestion)
  const [left, setLeft] = useState(15)
  const [picked, setPicked] = useState(null)
  const [streak, setStreak] = useState(0)

  useEffect(() => {
    if (picked) return undefined
    if (left <= 0) {
      setPicked('timeout')
      setStreak(0)
      setMascot('sad', 1500)
      return undefined
    }
    const t = setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [left, picked])

  const choose = (o) => {
    if (picked) return
    const ok = o.hz === q.w.hz
    setPicked(o.hz)
    setMascot(ok ? 'cheer' : 'sad', 1500)
    if (ok) {
      addInk(1, 'mascot-quiz')
      setStreak((s) => s + 1)
    } else setStreak(0)
  }
  const next = () => {
    setQ(makeQuestion())
    setLeft(15)
    setPicked(null)
  }

  return (
    <div className="mp-quiz">
      <div className="mp-quiz-top">
        <span className={`mp-timer ${left <= 5 && !picked ? 'hurry' : ''}`} style={{ '--p': left / 15 }}>{left}s</span>
        {streak > 1 && <span className="small">Đúng liền {streak} câu!</span>}
      </div>
      <p className="hz mp-quiz-hz" lang="zh">{q.w.hz}</p>
      <div className="mp-quiz-opts">
        {q.options.map((o) => (
          <button
            key={o.hz}
            type="button"
            className={`choice ${picked ? (o.hz === q.w.hz ? 'right' : o.hz === picked ? 'wrong' : '') : ''}`}
            disabled={!!picked}
            onClick={() => choose(o)}
          >
            {o.vi}
          </button>
        ))}
      </div>
      {picked && (
        <p className="small">
          {picked === 'timeout' ? 'Hết giờ! ' : ''}
          <span className="hz" lang="zh">{q.w.hz}</span> · {q.w.py} · {q.w.vi}
        </p>
      )}
      <div className="mp-actions">
        {picked && <button type="button" className="btn btn-sm primary" onClick={next} autoFocus>Câu tiếp</button>}
        <button type="button" className="linkish small" onClick={onBack}>Quay lại</button>
      </div>
    </div>
  )
}

function CraneIcon() {
  return (
    <svg viewBox="0 4 146 122" width="28" height="24" aria-hidden="true">
      <path d="M70 95 Q84 52 108 9 Q109 58 98 95Z M64 89 L6 57 L54 103Z M46 99 L100 98 L72 121Z" fill="#a83020" />
      <path d="M83 90 Q104 73 110 50 Q111 43 118 43 Q126 46 142 64 L116 61 Q111 82 96 100Z" fill="#d94a32" />
      <path d="M50 99 Q48 56 27 12 Q76 44 95 98Z" fill="#f2694f" />
    </svg>
  )
}

// Hạc giấy Tiểu Hạc: các mặt gấp phẳng tô đậm nhạt, giấy washi vân sóng. Màu lấy từ biến --cr-*.
function Crane() {
  const heart = 'M0 3 C-1 -1 -7 -1 -6 4 C-5 7 -2 9 0 11 C2 9 5 7 6 4 C7 -1 1 -1 0 3Z'
  return (
    <svg className="crane" viewBox="0 0 140 150" aria-hidden="true">
      <defs>
        <pattern id="cr-wave" width="12" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
          <path d="M0 8 a6 6 0 0 1 12 0 M2.2 8 a3.8 3.8 0 0 1 7.6 0 M4.4 8 a1.6 1.6 0 0 1 3.2 0 M-6 4 a6 6 0 0 1 12 0 M-3.8 4 a3.8 3.8 0 0 1 7.6 0 M6 4 a6 6 0 0 1 12 0 M8.2 4 a3.8 3.8 0 0 1 7.6 0" className="cr-wave-line" />
        </pattern>
        <linearGradient id="cr-g1" x1="0" y1="0" x2=".6" y2="1"><stop className="s0" /><stop offset="1" className="s1" /></linearGradient>
        <linearGradient id="cr-g2" x1="0" y1="0" x2=".8" y2="1"><stop className="s1" /><stop offset="1" className="s2" /></linearGradient>
        <linearGradient id="cr-g3" x1="0" y1="0" x2=".4" y2="1"><stop className="s2" /><stop offset="1" className="s3" /></linearGradient>
        <linearGradient id="cr-fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" /></linearGradient>
        <mask id="cr-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="140" height="150"><rect width="140" height="105" fill="url(#cr-fade)" /></mask>
        <filter id="cr-soft" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="2.6" /></filter>
        <filter id="cr-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="4" /></filter>
      </defs>
      <ellipse className="c-shadow" cx="72" cy="140" rx="34" ry="4.2" filter="url(#cr-soft)" />

      {/* Đèn lồng (khi ngủ) */}
      <g className="prop c-lantern">
        <circle cx="20" cy="118" r="12" className="c-lantern-glow" filter="url(#cr-glow)" />
        <path d="M17 103 h6 M20 103 v4" className="c-lantern-cord" />
        <ellipse cx="20" cy="118" rx="7.5" ry="10" className="c-lantern-body" />
        <path d="M15 110 h10 M15 126 h10" className="c-lantern-rim" />
      </g>

      <g className="c-float">
        {/* Cánh sau */}
        <g className="c-wing c-wing-back">
          <path className="f3" d="M70 95 Q84 52 108 9 Q109 58 98 95 Z" />
          <path className="f4" d="M70 95 Q84 52 108 9 Q93 56 86 95 Z" />
          <path className="c-crease" d="M108 9 Q93 56 86 95" />
        </g>
        {/* Đuôi */}
        <path className="f2" d="M64 89 L6 57 L56 98 Z" />
        <path className="f4" d="M56 98 L6 57 L54 103 Z" />
        <path className="c-crease" d="M6 57 L56 98" />

        {/* Cổ, đầu và mọi thứ đội trên đầu */}
        <g className="c-neck">
          <path className="f1" d="M83 90 Q104 73 113.5 45 Q107 76 92 99 Z" />
          <path className="f3" d="M92 99 Q107 76 113.5 45 Q112.5 80 96 100 Z" />
          <path className="c-crease" d="M92 99 Q107 76 113.5 45" />
          <path className="f1" d="M108.5 53.5 Q110.5 44 118 43 Q125 45.5 142 63.5 L118.5 56.8 Z" />
          <path className="f3" d="M108.5 53.5 L118.5 56.8 L142 63.5 L116 61 Z" />
          <path className="c-beak" d="M129.8 51.8 L142 63.5 L127.5 59.4 Z" />
          <path className="c-crown" d="M112.6 46.6 Q114.6 43.3 118 43 Q121 44 123.6 45.8 Q117.6 44.8 112.6 46.6 Z" />
          <path className="c-crease" d="M108.5 53.5 L118.5 56.8 L142 63.5" />
          <g className="c-eye">
            <circle cx="120.4" cy="51" r="2.6" className="c-pupil" />
            <circle cx="121.3" cy="50.1" r=".9" className="c-glint" />
          </g>
          <path className="c-eye-closed" d="M117.6 51 q2.8 2.2 5.6 0" />
          <path className="c-eye-happy" d="M117.6 52 q2.8 -3 5.6 0" />
          <path className="c-brow-sad" d="M117.4 47.8 L122.6 46.4" />
          <path className="c-brow-fight" d="M117.6 46 L123 48" />
          <ellipse className="c-cheek" cx="115.4" cy="53.6" rx="2.4" ry="1.4" />
          {/* Bút lông ngậm ở mỏ (khi viết) */}
          <g className="prop c-brush" transform="translate(137 61.5) rotate(-32)">
            <rect x="-1.3" y="-19" width="2.6" height="22" rx="1.3" className="c-brush-stick" />
            <path d="M-1.7 3 h3.4 q1 4.5 -1.7 8.5 q-2.7 -4 -1.7 -8.5z" className="c-brush-tip" />
          </g>
          {/* Băng đô cố lên */}
          <path className="prop c-band" d="M113.6 50.4 L121.6 44.6 L123.2 47.4 L116 53 Z M114 51.6 C108 50 104 53 100 51 C103 56 108 56 114.4 53.4 Z" />
          {/* Mũ ngủ */}
          <g className="prop c-nightcap">
            <path d="M113 51 C110 40 120 34 128 38 C134 41 136 47 138 52 C132 48 126 45 121 46 Z" className="c-cap-body" />
            <circle cx="138" cy="53" r="3" className="c-cap-pom" />
          </g>
          {/* Tai nghe */}
          <g className="prop c-phones">
            <path d="M112 54 q6 -16 16 -6" className="c-phones-band" />
            <rect x="109" y="51" width="6" height="9" rx="2.6" className="c-phones-cup" />
          </g>
        </g>

        {/* Thân che chân cổ và chân cánh */}
        <path className="f1" d="M46 99 Q58 86 72 82 Q88 86 100 98 L73 106 Z" />
        <path className="f4" d="M46 99 L73 106 L72 121 Z" />
        <path className="f3" d="M100 98 L73 106 L72 121 Z" />
        <path className="c-crease" d="M46 99 L73 106 L100 98 M73 106 L72 121" />

        {/* Cánh trước: mép lật lộ mặt giấy trắng, vân sóng đậm dần về gốc cánh */}
        <g className="c-wing c-wing-front">
          <path className="c-lining" d="M50 99 Q46 56 27 12 Q33 13 36 20 Q56 60 60 99 Z" />
          <path className="f1" d="M54 99.5 Q52 58 27 12 Q62 52 74 101 Z" />
          <path className="f2" d="M74 101 Q62 52 27 12 Q76 44 95 98 Z" />
          <path className="c-washi" d="M54 99.5 Q52 58 27 12 Q76 44 95 98 L74 101 Z" />
          <path className="c-crease" d="M27 12 Q62 52 74 101" />
        </g>
      </g>

      {/* Bàn viết (khi làm bài) */}
      <g className="prop c-desk" transform="translate(22 0)">
        <rect x="22" y="124" width="6" height="18" rx="1.5" className="c-desk-leg" />
        <rect x="116" y="124" width="6" height="18" rx="1.5" className="c-desk-leg" />
        <path d="M20 112 L124 112 L132 123 L12 123 Z" className="c-desk-top" />
        <rect x="12" y="123" width="120" height="6" rx="1.5" className="c-desk-edge" />
        <path d="M84 113.5 L128 113.5 L131 121 L81 121 Z" className="c-sheet" />
        <ellipse cx="30" cy="117.5" rx="6.5" ry="2.8" className="c-inkstone" />
        <path className="c-ink" d="M92 118 q4 -3 8 0 t8 0" />
        <path className="c-ink c-ink2" d="M112 117.5 h12" />
      </g>
      {/* Cuộn sách mở (khi đọc) */}
      <g className="prop c-scroll">
        <rect x="34" y="116" width="76" height="18" rx="2" className="c-scroll-paper" />
        <rect x="30" y="113" width="6" height="24" rx="3" className="c-scroll-rod" />
        <rect x="108" y="113" width="6" height="24" rx="3" className="c-scroll-rod" />
        <text x="72" y="129" className="c-scroll-text">学而时习之</text>
      </g>
      {/* Cờ cố lên */}
      <g className="prop c-flag">
        <path d="M24 136 V60" className="c-flag-pole" />
        <circle cx="24" cy="59" r="2" className="c-flag-tip" />
        <path d="M23 62 C15 59 7 65 -3 61 L-3 86 C7 90 15 84 23 87 Z" className="c-flag-cloth" />
        <text x="10" y="72" className="c-flag-text">加</text>
        <text x="10" y="82" className="c-flag-text">油</text>
      </g>

      {/* Hiệu ứng quanh hạc */}
      <g className="prop c-hearts">
        <path d={heart} transform="translate(20 30)" />
        <path d={heart} transform="translate(126 26) scale(.8)" />
        <path d={heart} transform="translate(8 80) scale(.6)" />
      </g>
      <g className="prop c-notes">
        <text x="100" y="34">♪</text>
        <text x="126" y="30">♫</text>
        <text x="16" y="36">♪</text>
      </g>
      <g className="prop c-stars">
        <path d="M18 30 l3 7 l7 1 l-5 5 l1 7 l-6 -4 l-6 4 l1 -7 l-5 -5 l7 -1z" />
        <path d="M120 20 l2.4 5 l5.6 .8 l-4 4 l1 5.6 l-5 -2.8 l-5 2.8 l1 -5.6 l-4 -4 l5.6 -.8z" />
        <path d="M128 92 l2 4 l4 .6 l-3 3 l.8 4 l-3.8 -2 l-3.8 2 l.8 -4 l-3 -3 l4 -.6z" />
      </g>
      <g className="prop c-confetti">
        <rect x="8" y="68" width="5" height="2.6" rx="1" transform="rotate(-30 10 69)" className="k1" />
        <rect x="128" y="76" width="5" height="2.6" rx="1" transform="rotate(40 130 77)" className="k2" />
        <rect x="24" y="12" width="5" height="2.6" rx="1" transform="rotate(20 26 13)" className="k3" />
        <rect x="112" y="8" width="5" height="2.6" rx="1" transform="rotate(-50 114 9)" className="k1" />
        <path d="M134 110 q4 -4 0 -8 q-4 -4 0 -8" className="k-curl" />
        <path d="M6 106 q-4 -4 0 -8 q4 -4 0 -8" className="k-curl" />
      </g>
      <g className="prop c-question">
        <text x="126" y="40">?</text>
      </g>
      <path className="prop c-sweat" d="M112 36 q5 8 0 11 q-5 -3 0 -11z" />
      <g className="prop c-zzz">
        <text x="112" y="34">z</text>
        <text x="122" y="24">Z</text>
      </g>
    </svg>
  )
}
