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
  sleep: ['Zzz… bấm để gọi mình dậy.', 'Đừng quên học mỗi ngày nhé!'],
  fight: ['Cố lên! 加油！', 'Bình tĩnh, đọc kỹ từng câu nhé!', 'Mình tin bạn làm được!'],
}
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

function routeMood(path) {
  if (path.startsWith('/kiem-tra')) return 'fight'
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
  const heart = 'M0 3 C-1 -1 -7 -1 -6 4 C-5 7 -2 9 0 11 C2 9 5 7 6 4 C7 -1 1 -1 0 3Z'
  return (
    <svg className="panda" viewBox="0 0 140 150" aria-hidden="true">
      <defs>
        <radialGradient id="pd-fur" cx=".38" cy=".3" r=".85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".65" stopColor="#fbf7f0" />
          <stop offset="1" stopColor="#e6dccd" />
        </radialGradient>
        <radialGradient id="pd-black" cx=".35" cy=".28" r=".9">
          <stop offset="0" stopColor="#4d4038" />
          <stop offset=".6" stopColor="#2b221d" />
          <stop offset="1" stopColor="#1a1411" />
        </radialGradient>
        <radialGradient id="pd-iris" cx=".42" cy=".38" r=".7">
          <stop offset="0" stopColor="#6a4a34" />
          <stop offset=".55" stopColor="#2a1b12" />
          <stop offset="1" stopColor="#0d0907" />
        </radialGradient>
        <linearGradient id="pd-hat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a4f63" />
          <stop offset="1" stopColor="#1f222d" />
        </linearGradient>
        <linearGradient id="pd-bag" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e0563d" />
          <stop offset="1" stopColor="#a82f1f" />
        </linearGradient>
        <linearGradient id="pd-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c98f57" />
          <stop offset="1" stopColor="#94602f" />
        </linearGradient>
        <filter id="pd-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6" /></filter>
        <filter id="pd-shadow" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="2.4" /></filter>
        <filter id="pd-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="4" /></filter>
      </defs>
      <ellipse className="p-shadow" cx="70" cy="144" rx="36" ry="4.6" filter="url(#pd-shadow)" />

      {/* Gối bánh bao và đèn lồng (khi ngủ) */}
      <g className="prop p-bao">
        <ellipse cx="22" cy="132" rx="19" ry="14" className="p-bun" />
        <path d="M10 126 q6 -7 12 -9 M22 117 q2 6 0 12 M34 126 q-6 -7 -12 -9" className="p-bun-pleat" />
        <circle cx="124" cy="128" r="12" className="p-lantern-glow" filter="url(#pd-glow)" />
        <path d="M121 113 h6 M124 113 v4" className="p-lantern-cord" />
        <ellipse cx="124" cy="128" rx="7.5" ry="10" className="p-lantern" />
        <path d="M119 120 h10 M119 136 h10" className="p-lantern-rim" />
      </g>

      <g className="p-bob">
        {/* Chân, lòng bàn chân có đệm thịt */}
        <ellipse className="p-leg" cx="53" cy="135" rx="13.5" ry="10" />
        <ellipse className="p-leg" cx="87" cy="135" rx="13.5" ry="10" />
        <ellipse className="p-pad" cx="53" cy="138.5" rx="6.2" ry="4.2" />
        <ellipse className="p-pad" cx="87" cy="138.5" rx="6.2" ry="4.2" />
        <circle className="p-pad" cx="47.5" cy="132.6" r="1.8" /><circle className="p-pad" cx="53" cy="131.2" r="1.8" /><circle className="p-pad" cx="58.5" cy="132.6" r="1.8" />
        <circle className="p-pad" cx="81.5" cy="132.6" r="1.8" /><circle className="p-pad" cx="87" cy="131.2" r="1.8" /><circle className="p-pad" cx="92.5" cy="132.6" r="1.8" />
        {/* Thân tròn như bánh mochi */}
        <path className="p-white" d="M70 86 C93 86 105 103 104 121 C103 136 89 141 70 141 C51 141 37 136 36 121 C35 103 47 86 70 86 Z" />
        <ellipse className="p-belly" cx="70" cy="121" rx="18" ry="14" />
        <path className="p-black" d="M39 106 C50 93 90 93 101 106 L100 114 C88 103 52 103 40 114 Z" />
        {/* Túi đỏ đeo chéo */}
        <path className="p-strap" d="M46 97 L99 124" />
        <g className="p-bag">
          <rect x="89" y="116" width="26" height="19" rx="4.5" className="p-bag-body" />
          <path d="M89 121.5 q13 7 26 0 v-1 a4.5 4.5 0 0 0 -4.5 -4.5 h-17 a4.5 4.5 0 0 0 -4.5 4.5z" className="p-bag-flap" />
          <rect x="100" y="122.5" width="4.2" height="5" rx="1" className="p-clasp" />
        </g>

        {/* Bàn viết, giấy, nghiên mực (khi làm bài) */}
        <g className="prop p-paper">
          <rect x="24" y="124" width="6" height="20" rx="1.5" className="p-desk-leg" />
          <rect x="110" y="124" width="6" height="20" rx="1.5" className="p-desk-leg" />
          <path d="M22 112 L118 112 L126 123 L14 123 Z" className="p-desk-top" />
          <rect x="14" y="123" width="112" height="6" rx="1.5" className="p-desk-edge" />
          <path d="M46 113.5 L95 113.5 L98 121 L43 121 Z" className="p-sheet" />
          <ellipse cx="30" cy="117.5" rx="6.5" ry="2.8" className="p-inkstone" />
          <path className="p-ink" d="M53 118 q4 -3 8 0 t8 0" />
          <path className="p-ink p-ink2" d="M75 117.5 h12" />
        </g>

        {/* Sách (khi đọc) */}
        <g className="prop p-book">
          <path d="M44 106 l26 6 l26 -6 v24 l-26 6 l-26 -6z" className="p-book-cover" />
          <path d="M47 108 l23 5 v20 l-23 -5z M93 108 l-23 5 v20 l23 -5z" className="p-book-page" />
          <path d="M51 114 l14 3 M51 119 l14 3 M89 114 l-14 3 M89 119 l-14 3" className="p-book-line" />
        </g>

        {/* Tay trái */}
        <g className="p-arm p-arm-l">
          <ellipse className="p-black" cx="40" cy="107" rx="10" ry="15.5" transform="rotate(20 40 107)" />
          <ellipse className="p-pad p-palm" cx="36.5" cy="117.5" rx="4.4" ry="3.4" transform="rotate(20 36.5 117.5)" />
        </g>
        {/* Tay phải: bút lông, cờ cố lên */}
        <g className="p-arm p-arm-r">
          <ellipse className="p-black" cx="100" cy="107" rx="10" ry="15.5" transform="rotate(-20 100 107)" />
          <ellipse className="p-pad p-palm" cx="103.5" cy="117.5" rx="4.4" ry="3.4" transform="rotate(-20 103.5 117.5)" />
          <g className="prop p-brush">
            <rect x="103" y="93" width="4" height="26" rx="2" transform="rotate(25 105 106)" className="p-brush-stick" />
            <path d="M110 118 q4 6 1 11 q-5 -3 -4 -10z" className="p-brush-tip" />
          </g>
        </g>

        {/* Đầu */}
        <g className="p-head">
          <circle className="p-black" cx="36" cy="29" r="13.5" />
          <circle className="p-black" cx="104" cy="29" r="13.5" />
          <circle className="p-ear-in" cx="37" cy="30" r="6.8" />
          <circle className="p-ear-in" cx="103" cy="30" r="6.8" />
          <ellipse className="p-white" cx="70" cy="57" rx="42" ry="36" />
          <ellipse className="p-head-hi" cx="57" cy="38" rx="15" ry="7" filter="url(#pd-blur)" />
          <ellipse className="p-black" cx="53" cy="61" rx="11" ry="14" transform="rotate(28 53 61)" />
          <ellipse className="p-black" cx="87" cy="61" rx="11" ry="14" transform="rotate(-28 87 61)" />
          <g className="p-eyes">
            <circle className="p-eye" cx="55" cy="59" r="7.6" />
            <circle className="p-eye" cx="85" cy="59" r="7.6" />
            <circle className="p-pupil" cx="55.4" cy="59.6" r="6.2" />
            <circle className="p-pupil" cx="84.6" cy="59.6" r="6.2" />
            <circle className="p-shine" cx="57.8" cy="56.6" r="2.8" />
            <circle className="p-shine" cx="87" cy="56.6" r="2.8" />
            <circle className="p-shine" cx="52.8" cy="62.4" r="1.3" />
            <circle className="p-shine" cx="82.2" cy="62.4" r="1.3" />
          </g>
          <path className="p-closed" d="M48 61 q7 4.5 14 0 M78 61 q7 4.5 14 0" />
          <path className="p-happy" d="M48 63 q7 -8 14 0 M78 63 q7 -8 14 0" />
          <path className="p-brow p-brow-sad" d="M45 47 L57 43 M95 47 L83 43" />
          <path className="p-brow p-brow-fight" d="M45 42 L58 47 M95 42 L82 47" />
          <ellipse className="p-cheek" cx="42" cy="76" rx="7.5" ry="4.8" filter="url(#pd-blur)" />
          <ellipse className="p-cheek" cx="98" cy="76" rx="7.5" ry="4.8" filter="url(#pd-blur)" />
          <path className="p-nose" d="M64.5 69 q5.5 -3.2 11 0 q-1 4.8 -5.5 5.6 q-4.5 -.8 -5.5 -5.6z" />
          <ellipse className="p-nose-shine" cx="68.2" cy="69.5" rx="1.7" ry=".9" />
          <g className="p-smile">
            <path className="p-mouth-in" d="M64 77.5 q6 8 12 0 q-6 2.2 -12 0z" />
            <path className="p-tongue" d="M66.8 81.4 q3.2 -2.4 6.4 0 q-3.2 2.2 -6.4 0z" />
          </g>
          <g className="p-open">
            <path className="p-mouth-in" d="M62.5 77.5 q7.5 13 15 0 q-7.5 2.6 -15 0z" />
            <path className="p-tongue" d="M65.8 83.6 q4.2 -3.2 8.4 0 q-4.2 3.4 -8.4 0z" />
          </g>
          <path className="p-mouth p-frown" d="M65 82 q5 -3.6 10 0" />

          {/* Băng đô "Cố lên" */}
          <g className="prop p-headband">
            <path d="M30 37 C18 33 12 38 8 34 C11 42 19 44 30 43 C20 46 14 52 9 52 C16 57 25 52 31 45Z" className="p-band" />
            <path d="M29 36 q41 -15 82 0 l-1 9 q-40 -14 -80 0z" className="p-band" />
            <text x="70" y="38.6" className="p-band-text">加油</text>
          </g>

          {/* Mũ thư sinh nhỏ, tua đỏ */}
          <g className="p-hat" transform="rotate(-8 70 18)">
            <path className="p-hat-band" d="M55 22 q15 -5 30 0 l-1 8 q-14 -4.5 -28 0z" />
            <path className="p-hat-edge" d="M39 15 L70 25.5 L101 15 L101 17.5 L70 28 L39 17.5 Z" />
            <path className="p-hat-top" d="M39 15 L70 4.5 L101 15 L70 25.5 Z" />
            <path className="p-hat-sheen" d="M48 14 L70 7 L80 10.5 L57 17.5 Z" />
            <path className="p-tassel" d="M70 15 q18 -1 27 3" />
            <path className="p-tassel-end" d="M96 17 l-3.4 11 l3.2 -2 l2.2 3.4 l1.6 -12z" />
            <circle className="p-tassel-knot" cx="70" cy="15" r="2.2" />
          </g>

          {/* Mũ ngủ (khi ngủ) */}
          <g className="prop p-nightcap">
            <path d="M33 34 C38 12 72 2 98 14 C111 20 117 34 118 48 C113 40 106 31 97 28 C82 22 58 24 40 34Z" className="p-cap-body" />
            <path d="M29 34 q41 -15 82 0 l0 8 q-41 -14 -82 0z" className="p-cap-brim" />
            <circle cx="118" cy="50" r="5.5" className="p-cap-pom" />
          </g>

          {/* Tai nghe (khi nghe) */}
          <g className="prop p-phones">
            <path d="M32 52 q38 -54 76 0" className="p-phones-band" />
            <rect x="23" y="46" width="14" height="22" rx="6" className="p-phones-cup" />
            <rect x="103" y="46" width="14" height="22" rx="6" className="p-phones-cup" />
          </g>
        </g>
      </g>

      {/* Cờ cố lên (khi kiểm tra) */}
      <g className="prop p-flag">
        <path d="M125 118 V44" className="p-flag-pole" />
        <circle cx="125" cy="43" r="2" className="p-flag-tip" />
        <path d="M126 46 C134 43 142 49 152 45 L152 70 C142 74 134 68 126 71 Z" className="p-flag-cloth" />
        <text x="139" y="56" className="p-flag-text">加</text>
        <text x="139" y="66" className="p-flag-text">油</text>
      </g>

      {/* Hiệu ứng quanh gấu */}
      <g className="prop p-hearts">
        <path d={heart} transform="translate(16 46)" />
        <path d={heart} transform="translate(124 54) scale(.8)" />
        <path d={heart} transform="translate(116 26) scale(.6)" />
      </g>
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
      <g className="prop p-confetti">
        <rect x="10" y="62" width="5" height="2.6" rx="1" transform="rotate(-30 12 63)" className="c1" />
        <rect x="126" y="62" width="5" height="2.6" rx="1" transform="rotate(40 128 63)" className="c2" />
        <rect x="24" y="16" width="5" height="2.6" rx="1" transform="rotate(20 26 17)" className="c3" />
        <rect x="104" y="8" width="5" height="2.6" rx="1" transform="rotate(-50 106 9)" className="c1" />
        <path d="M130 100 q4 -4 0 -8 q-4 -4 0 -8" className="c-curl" />
        <path d="M8 96 q-4 -4 0 -8 q4 -4 0 -8" className="c-curl" />
      </g>
      <g className="prop p-question">
        <text x="110" y="30">?</text>
        <path d="M122 44 q5 -1 4 4 q-1 4 -5 2" />
      </g>
      <path className="prop p-sweat" d="M112 40 q6 9 0 13 q-6 -4 0 -13z" />
      <g className="prop p-zzz">
        <text x="98" y="12">z</text>
        <text x="108" y="4">Z</text>
      </g>
    </svg>
  )
}
