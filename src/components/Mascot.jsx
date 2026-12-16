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

// Lời gấu trúc nói theo từng tư thế
const LINES = {
  write: ['Cùng làm bài nào!', 'Viết chậm mà chắc nhé.', '一笔一画，慢慢来。'],
  listen: ['Nghe kỹ thanh điệu nhé!', 'Đọc theo cùng mình nào.'],
  cheer: ['Giỏi quá! 太棒了！', 'Chính xác! 对了！', 'Tuyệt vời!'],
  sad: ['Không sao, thử lại nhé!', 'Sai là để nhớ lâu hơn.', '加油！'],
  read: ['Đọc to thành tiếng sẽ nhớ lâu hơn.', 'Mỗi ngày một chút thôi.'],
  idle: ['Chào bạn! 你好！', 'Hôm nay học gì nhỉ?'],
  wave: ['你好！Mình là Tiểu Trúc.', '加油！Cố lên nào!', 'Bấm nghe phát âm, mình sẽ nghe cùng.'],
  sleep: ['Zzz… bấm để gọi mình dậy.'],
}
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

function routeMood(path) {
  if (path.startsWith('/kiem-tra')) return 'write'
  if (path.startsWith('/chu-han')) return 'write'
  if (path.startsWith('/hsk') || path.startsWith('/pinyin') || path.startsWith('/flashcard') || path.startsWith('/dich')) return 'read'
  return 'idle'
}

// Gấu trúc linh vật ở góc màn hình, đổi tư thế theo việc người học đang làm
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
      if (m === 'idle' && streak > 0) say(learned ? `Giỏi lắm! 🔥 ${streak} ngày liên tiếp rồi!` : `Hôm nay bạn học chưa? 🔥 ${streak} ngày liên tiếp!`, 4200)
      else say(pick(LINES[m]))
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
      <button type="button" className="mascot-return" onClick={() => setOff(false)} aria-label="Gọi gấu trúc trở lại" title="Gọi gấu trúc trở lại">
        <PawIcon />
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
    <div className={`mascot mood-${mood}`} aria-live="polite">
      {line && !panel && <p className="mascot-bubble">{line}</p>}
      {gain && <span key={gain.k} className="mascot-gain">+{gain.n} 墨</span>}
      {panel && (
        <div className="mascot-panel" role="dialog" aria-label="Tiểu Trúc">
          <button type="button" className="mp-close" onClick={() => setPanel(null)} aria-label="Đóng">×</button>
          {panel === 'menu' && (
            <>
              <p className="mp-title">你好！Mình là Tiểu Trúc 小竹.</p>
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
      <button type="button" className="mascot-btn" onClick={poke} aria-label="Gấu trúc Tiểu Trúc, bấm để mở thành ngữ và câu đố" aria-expanded={!!panel}>
        <Panda />
      </button>
      <button type="button" className="mascot-close" onClick={() => setOff(true)} aria-label="Ẩn gấu trúc" title="Ẩn gấu trúc">×</button>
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

function PawIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
      <ellipse cx="12" cy="15.5" rx="5" ry="4.2" />
      <circle cx="6" cy="10" r="2.2" /><circle cx="9.5" cy="6.5" r="2.2" /><circle cx="14.5" cy="6.5" r="2.2" /><circle cx="18" cy="10" r="2.2" />
    </svg>
  )
}

function Panda() {
  return (
    <svg className="panda" viewBox="0 0 140 150" aria-hidden="true">
      <defs>
        <radialGradient id="pd-fur" cx=".38" cy=".3" r=".85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".62" stopColor="#f7f2ea" />
          <stop offset="1" stopColor="#dcd2c3" />
        </radialGradient>
        <radialGradient id="pd-black" cx=".35" cy=".28" r=".9">
          <stop offset="0" stopColor="#4a443e" />
          <stop offset=".55" stopColor="#25211d" />
          <stop offset="1" stopColor="#141210" />
        </radialGradient>
        <radialGradient id="pd-iris" cx=".45" cy=".4" r=".7">
          <stop offset="0" stopColor="#5b4030" />
          <stop offset=".6" stopColor="#22170f" />
          <stop offset="1" stopColor="#0b0806" />
        </radialGradient>
        <linearGradient id="pd-hat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4d5c8a" />
          <stop offset="1" stopColor="#222a45" />
        </linearGradient>
        <linearGradient id="pd-scarf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8573c" />
          <stop offset="1" stopColor="#a92e1d" />
        </linearGradient>
        <linearGradient id="pd-bag" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8a065" />
          <stop offset="1" stopColor="#a36a35" />
        </linearGradient>
        <filter id="pd-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6" /></filter>
        <filter id="pd-shadow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4" /></filter>
      </defs>
      <ellipse className="p-shadow" cx="70" cy="143" rx="38" ry="5" filter="url(#pd-shadow)" />

      {/* Giấy viết (khi làm bài) */}
      <g className="prop p-paper">
        <rect x="74" y="112" width="58" height="30" rx="3" />
        <path className="p-ink" d="M82 128 q6 -8 12 0 t12 0 t12 0" />
        <path className="p-ink p-ink2" d="M84 135 h30" />
      </g>

      <g className="p-bob">
        {/* Vạt khăn bay phía sau */}
        <g className="p-cape">
          <path d="M50 90 C34 96 20 106 10 104 C16 115 29 118 37 112 C29 122 21 125 14 133 C31 136 45 121 53 104z" />
          <path className="p-fold" d="M44 98 C34 104 26 109 18 110 M46 106 C38 116 30 123 22 129" />
        </g>
        {/* Chân */}
        <ellipse className="p-leg" cx="52" cy="134" rx="13.5" ry="9" />
        <ellipse className="p-leg" cx="88" cy="134" rx="13.5" ry="9" />
        <ellipse className="p-pad" cx="52" cy="137" rx="6" ry="3.2" />
        <ellipse className="p-pad" cx="88" cy="137" rx="6" ry="3.2" />
        {/* Thân */}
        <path className="p-white" d="M70 82 C94 82 105 102 104 119 C103 134 88 139 70 139 C52 139 37 134 36 119 C35 102 46 82 70 82 Z" />
        <ellipse className="p-belly" cx="70" cy="120" rx="18" ry="14" />
        <path className="p-black" d="M38 102 q32 -18 64 0 l-1 9 q-31 -13 -62 0z" />
        {/* Quai và túi da */}
        <path className="p-strap" d="M45 94 L101 121" />
        <path className="p-strap-hi" d="M46 93 L101 119.5" />
        <g className="p-bag">
          <rect x="91" y="112" width="25" height="20" rx="4.5" className="p-bag-body" />
          <rect x="93.5" y="114.5" width="20" height="15" rx="3" className="p-stitch" />
          <path d="M91 117.5 q12.5 8 25 0 v-3 a3 3 0 0 0 -3 -3 h-19 a3 3 0 0 0 -3 3z" className="p-bag-flap" />
          <circle cx="103.5" cy="121.5" r="2.3" className="p-clasp" />
        </g>
        {/* Khăn quàng */}
        <g className="p-scarf">
          <path d="M42 84 q28 14 56 0 l1.5 8.5 q-29.5 15 -59 0z" />
          <path d="M55 95 l-9 19 l7 -2.5 l3.5 5 z" />
          <path d="M60 95 l3 20 l5 -5 l4.5 3 z" />
          <ellipse cx="57.5" cy="95" rx="5.5" ry="4.8" />
          <path className="p-scarf-line" d="M45 88.5 q25 12 50 0" />
        </g>

        {/* Sách (khi đọc) */}
        <g className="prop p-book">
          <path d="M44 104 l26 6 l26 -6 v24 l-26 6 l-26 -6z" className="p-book-cover" />
          <path d="M47 106 l23 5 v20 l-23 -5z M93 106 l-23 5 v20 l23 -5z" className="p-book-page" />
          <path d="M51 112 l14 3 M51 117 l14 3 M89 112 l-14 3 M89 117 l-14 3" className="p-book-line" />
        </g>

        {/* Tay */}
        <g className="p-arm p-arm-l">
          <ellipse className="p-black" cx="40" cy="106" rx="10" ry="16" transform="rotate(20 40 106)" />
        </g>
        <g className="p-arm p-arm-r">
          <ellipse className="p-black" cx="100" cy="106" rx="10" ry="16" transform="rotate(-20 100 106)" />
          <ellipse className="p-pad" cx="104" cy="116" rx="4.8" ry="3.8" transform="rotate(-20 104 116)" />
          <circle className="p-pad" cx="99.5" cy="119.5" r="1.4" />
          <circle className="p-pad" cx="103" cy="121.8" r="1.4" />
          <circle className="p-pad" cx="107" cy="121.4" r="1.4" />
          <g className="prop p-brush">
            <rect x="103" y="92" width="4" height="26" rx="2" transform="rotate(25 105 105)" className="p-brush-stick" />
            <path d="M110 117 q4 6 1 11 q-5 -3 -4 -10z" className="p-brush-tip" />
          </g>
        </g>

        {/* Đầu */}
        <g className="p-head">
          <circle className="p-black" cx="35" cy="26" r="15" />
          <circle className="p-black" cx="105" cy="26" r="15" />
          <circle className="p-ear-in" cx="36.5" cy="27.5" r="7.5" />
          <circle className="p-ear-in" cx="103.5" cy="27.5" r="7.5" />
          <ellipse className="p-white" cx="70" cy="55" rx="43" ry="36" />
          <ellipse className="p-head-hi" cx="56" cy="36" rx="16" ry="8" filter="url(#pd-blur)" />
          <ellipse className="p-black" cx="52" cy="58" rx="12" ry="14.5" transform="rotate(-32 52 58)" />
          <ellipse className="p-black" cx="88" cy="58" rx="12" ry="14.5" transform="rotate(32 88 58)" />
          <g className="p-eyes">
            <circle className="p-eye" cx="54.5" cy="57" r="7.2" />
            <circle className="p-eye" cx="85.5" cy="57" r="7.2" />
            <circle className="p-pupil" cx="55.2" cy="57.6" r="5.6" />
            <circle className="p-pupil" cx="84.8" cy="57.6" r="5.6" />
            <circle className="p-shine" cx="57.2" cy="55.2" r="2.4" />
            <circle className="p-shine" cx="86.8" cy="55.2" r="2.4" />
            <circle className="p-shine" cx="53.2" cy="60.4" r="1.1" />
            <circle className="p-shine" cx="82.8" cy="60.4" r="1.1" />
          </g>
          <path className="p-closed" d="M48 58 q6.5 4.5 13 0 M79 58 q6.5 4.5 13 0" />
          <ellipse className="p-cheek" cx="42" cy="73" rx="7.5" ry="5" filter="url(#pd-blur)" />
          <ellipse className="p-cheek" cx="98" cy="73" rx="7.5" ry="5" filter="url(#pd-blur)" />
          <path className="p-nose" d="M64 66.5 q6 -3.2 12 0 q-1 5 -6 6 q-5 -1 -6 -6z" />
          <ellipse className="p-nose-shine" cx="67.8" cy="67" rx="1.8" ry="1" />
          <g className="p-mouth-wrap">
            <g className="p-smile">
              <path className="p-mouth-in" d="M63.5 75 q6.5 9 13 0 q-6.5 2.4 -13 0z" />
              <path className="p-tongue" d="M66.6 79.4 q3.4 -2.6 6.8 0 q-3.4 2.4 -6.8 0z" />
            </g>
            <g className="p-open">
              <path className="p-mouth-in" d="M62 75 q8 14 16 0 q-8 2.6 -16 0z" />
              <path className="p-tongue" d="M65.5 81.5 q4.5 -3.4 9 0 q-4.5 3.6 -9 0z" />
            </g>
            <path className="p-mouth p-frown" d="M63 80 q7 -6 14 0" />
          </g>

          {/* Mũ thư sinh */}
          <g className="p-hat" transform="rotate(-8 70 18)">
            <path className="p-hat-band" d="M48 25 q22 -8 44 0 l-1.6 10 q-20.4 -6.5 -40.8 0z" />
            <path className="p-hat-edge" d="M27 16 L70 30 L113 16 L113 19 L70 33 L27 19 Z" />
            <path className="p-hat-top" d="M27 16 L70 2 L113 16 L70 30 Z" />
            <path className="p-hat-sheen" d="M40 15 L70 5.5 L84 10 L52 19.5 Z" />
            <circle className="p-tassel-knot" cx="70" cy="16" r="2.6" />
            <path className="p-tassel" d="M70 16 q25 1 34 5 v13" />
            <path className="p-tassel-end" d="M101.5 33 h5 l1.2 8 h-7.4z" />
          </g>

          {/* Tai nghe (khi nghe) */}
          <g className="prop p-phones">
            <path d="M32 50 q38 -54 76 0" className="p-phones-band" />
            <rect x="24" y="44" width="14" height="22" rx="6" className="p-phones-cup" />
            <rect x="102" y="44" width="14" height="22" rx="6" className="p-phones-cup" />
          </g>
        </g>
      </g>

      {/* Hiệu ứng quanh gấu */}
      <g className="prop p-notes">
        <text x="112" y="40">♪</text>
        <text x="122" y="22">♫</text>
        <text x="14" y="30">♪</text>
      </g>
      <g className="prop p-stars">
        <path d="M18 40 l3 7 l7 1 l-5 5 l1 7 l-6 -4 l-6 4 l1 -7 l-5 -5 l7 -1z" />
        <path d="M118 30 l2.4 5 l5.6 .8 l-4 4 l1 5.6 l-5 -2.8 l-5 2.8 l1 -5.6 l-4 -4 l5.6 -.8z" />
        <path d="M124 80 l2 4 l4 .6 l-3 3 l.8 4 l-3.8 -2 l-3.8 2 l.8 -4 l-3 -3 l4 -.6z" />
      </g>
      <path className="prop p-sweat" d="M112 34 q6 9 0 13 q-6 -4 0 -13z" />
      <g className="prop p-zzz">
        <text x="104" y="30">z</text>
        <text x="114" y="18">Z</text>
      </g>
    </svg>
  )
}
