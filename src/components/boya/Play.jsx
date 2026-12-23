import { useEffect, useRef, useState } from 'react'
import { playText, playWord, playSyl, playFourTones } from '../../lib/boyaAudio'

// Nút nghe cho phần Giáo trình Boya.
//  text + who: đọc câu theo giọng nhân vật · word: đọc từ (ưu tiên giọng người thật)
//  syl (+ tone): đọc âm tiết · syl + four: đọc cả 4 thanh
export function Play({ text, who, word, syl, tone, four = false, label = 'Nghe', small = false, className = '' }) {
  const [on, setOn] = useState(false)
  const alive = useRef(true)
  useEffect(() => () => (alive.current = false), [])
  const run = async (e) => {
    e.stopPropagation()
    setOn(true)
    try {
      if (syl) await (four ? playFourTones(syl) : playSyl(syl, tone || 1))
      else if (word) await playWord(word)
      else await playText(text, who)
    } finally {
      if (alive.current) setOn(false)
    }
  }
  const what = word || text || syl
  return (
    <button
      type="button"
      className={`speak ${small ? 'speak-sm' : ''} ${on ? 'on' : ''} ${className}`}
      aria-label={`${label}: ${what}`}
      title={label}
      onClick={run}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
        <path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      {!small && <span>{label}</span>}
    </button>
  )
}

// Chữ có 【phần gạch chân】 → hiển thị gạch chân
export function Marked({ text }) {
  const parts = text.split(/【|】/)
  return parts.map((p, i) => (i % 2 ? <u key={i} className="by-mark">{p}</u> : <span key={i}>{p}</span>))
}
