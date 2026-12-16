import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { load, useStored } from '../lib/storage'
import { addInk, DAILY_GOAL, dayKey, streakOf, useProgress } from '../lib/progress'
import { celebrate } from '../lib/celebrate'
import { setMascot } from '../lib/mascot'
import { wordsOf } from '../data/hsk'
import { shuffle } from '../lib/pinyin'
import { speak } from '../lib/speak'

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
  const others = rest.filter((o) => o.vi !== w.vi).slice(0, 2)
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
        <radialGradient id="panda-fur" cx=".42" cy=".32" r=".8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ece4d6" />
        </radialGradient>
      </defs>
      <ellipse className="p-shadow" cx="70" cy="143" rx="40" ry="5.5" />

      {/* Giấy viết (khi làm bài) */}
      <g className="prop p-paper">
        <rect x="74" y="112" width="58" height="30" rx="3" />
        <path className="p-ink" d="M82 128 q6 -8 12 0 t12 0 t12 0" />
        <path className="p-ink p-ink2" d="M84 135 h30" />
      </g>

      <g className="p-bob">
        {/* Chân */}
        <ellipse className="p-leg" cx="51" cy="134" rx="14" ry="9" />
        <ellipse className="p-leg" cx="89" cy="134" rx="14" ry="9" />
        <ellipse className="p-pad" cx="51" cy="136.5" rx="6" ry="3.4" />
        <ellipse className="p-pad" cx="89" cy="136.5" rx="6" ry="3.4" />
        {/* Đuôi khăn bay phía sau như áo choàng */}
        <g className="p-cape">
          <path d="M50 90 C34 96 22 108 12 106 C18 116 30 118 38 112 C30 122 22 124 16 132 C32 134 44 120 52 104z" />
        </g>
        {/* Thân tròn, bụng màu kem */}
        <path className="p-white" d="M70 80 C96 80 108 102 106 120 C104 135 88 139 70 139 C52 139 36 135 34 120 C32 102 44 80 70 80 Z" />
        <ellipse className="p-belly" cx="70" cy="119" rx="19" ry="15" />
        <path className="p-black" d="M37 101 q33 -19 66 0 l-1 10 q-32 -14 -64 0z" />
        {/* Quai túi đeo chéo */}
        <path className="p-strap" d="M45 93 L101 121" />
        <g className="p-bag">
          <rect x="91" y="112" width="25" height="20" rx="4" className="p-bag-body" />
          <path d="M91 117 q12.5 8 25 0 v-2.5 a2.5 2.5 0 0 0 -2.5 -2.5 h-20 a2.5 2.5 0 0 0 -2.5 2.5z" className="p-bag-flap" />
          <circle cx="103.5" cy="121" r="2.2" className="p-clasp" />
        </g>
        {/* Khăn quàng đỏ */}
        <g className="p-scarf">
          <path d="M43 85 q27 13 54 0 l1.5 8 q-28.5 14 -57 0z" />
          <path d="M55 95 l-9 19 l7 -2.5 l3.5 5 z" />
          <path d="M60 95 l3 20 l5 -5 l4.5 3 z" />
          <circle cx="57.5" cy="95" r="5" />
          <path className="p-scarf-line" d="M45 89.5 q25 11.5 50 0" />
        </g>

        {/* Sách (khi đọc) */}
        <g className="prop p-book">
          <path d="M44 104 l26 6 l26 -6 v24 l-26 6 l-26 -6z" className="p-book-cover" />
          <path d="M47 106 l23 5 v20 l-23 -5z M93 106 l-23 5 v20 l23 -5z" className="p-book-page" />
          <path d="M51 112 l14 3 M51 117 l14 3 M89 112 l-14 3 M89 117 l-14 3" className="p-book-line" />
        </g>

        {/* Tay trái */}
        <g className="p-arm p-arm-l">
          <ellipse className="p-black" cx="40" cy="106" rx="10" ry="16" transform="rotate(20 40 106)" />
        </g>
        {/* Tay phải có đệm thịt hồng, cầm bút lông */}
        <g className="p-arm p-arm-r">
          <ellipse className="p-black" cx="100" cy="106" rx="10" ry="16" transform="rotate(-20 100 106)" />
          <ellipse className="p-pad" cx="104" cy="116" rx="4.6" ry="3.6" transform="rotate(-20 104 116)" />
          <g className="prop p-brush">
            <rect x="103" y="92" width="4" height="26" rx="2" transform="rotate(25 105 105)" className="p-brush-stick" />
            <path d="M110 117 q4 6 1 11 q-5 -3 -4 -10z" className="p-brush-tip" />
          </g>
        </g>

        {/* Đầu */}
        <g className="p-head">
          <circle className="p-black" cx="37" cy="29" r="14" />
          <circle className="p-black" cx="103" cy="29" r="14" />
          <circle className="p-ear-in" cx="38" cy="30" r="7" />
          <circle className="p-ear-in" cx="102" cy="30" r="7" />
          <ellipse className="p-white" cx="70" cy="56" rx="41" ry="35" />
          <ellipse className="p-black" cx="53" cy="58" rx="11" ry="13.5" transform="rotate(-30 53 58)" />
          <ellipse className="p-black" cx="87" cy="58" rx="11" ry="13.5" transform="rotate(30 87 58)" />
          <g className="p-eyes">
            <circle className="p-eye" cx="55" cy="57" r="6.2" />
            <circle className="p-eye" cx="85" cy="57" r="6.2" />
            <circle className="p-pupil" cx="55.6" cy="57.6" r="4.7" />
            <circle className="p-pupil" cx="84.4" cy="57.6" r="4.7" />
            <circle className="p-shine" cx="57.2" cy="55.6" r="1.9" />
            <circle className="p-shine" cx="86" cy="55.6" r="1.9" />
            <circle className="p-shine" cx="54" cy="59.8" r=".9" />
            <circle className="p-shine" cx="82.8" cy="59.8" r=".9" />
          </g>
          <path className="p-closed" d="M49 58 q6 4 12 0 M79 58 q6 4 12 0" />
          <ellipse className="p-cheek" cx="44" cy="73" rx="6.5" ry="4.5" />
          <ellipse className="p-cheek" cx="96" cy="73" rx="6.5" ry="4.5" />
          <path className="p-black" d="M64.5 67 q5.5 -3 11 0 q-1 4.5 -5.5 5.5 q-4.5 -1 -5.5 -5.5z" />
          <ellipse className="p-nose-shine" cx="68" cy="67.4" rx="1.6" ry=".9" />
          <path className="p-mouth p-smile" d="M63.5 75 q3.2 4.2 6.5 0 q3.3 4.2 6.5 0" />
          <path className="p-mouth p-open" d="M63 75 q7 11 14 0 z" />
          <path className="p-mouth p-frown" d="M63 80 q7 -6 14 0" />

          {/* Mũ thư sinh có tua vàng */}
          <g className="p-hat" transform="rotate(-7 70 20)">
            <path className="p-hat-band" d="M49 27 q21 -8 42 0 l-1.5 9 q-19.5 -6 -39 0z" />
            <path className="p-hat-top" d="M29 17 L70 4 L111 17 L70 30 Z" />
            <circle className="p-tassel-knot" cx="70" cy="17" r="2.4" />
            <path className="p-tassel" d="M70 17 q24 1 33 5 v13" />
            <ellipse className="p-tassel-knot" cx="103" cy="37" rx="2.6" ry="4.2" />
          </g>

          {/* Tai nghe (khi nghe) */}
          <g className="prop p-phones">
            <path d="M34 50 q36 -52 72 0" className="p-phones-band" />
            <rect x="26" y="44" width="14" height="22" rx="6" className="p-phones-cup" />
            <rect x="100" y="44" width="14" height="22" rx="6" className="p-phones-cup" />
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
