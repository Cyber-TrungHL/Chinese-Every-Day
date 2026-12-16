import { useEffect, useRef, useState } from 'react'
import HanziWriter from 'hanzi-writer'
import { hanziWriterLoader, isHan } from '../lib/strokes'
import { setMascot } from '../lib/mascot'
import { addInk } from '../lib/progress'

const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()

// Viết từng chữ Hán theo đúng thứ tự nét, như người đang cầm bút luyện chữ.
// Bấm vào ô để viết lại. Không tải được nét thì hiện chữ tĩnh.
export function BrushWriter({ text, size = 104 }) {
  const chars = [...text].filter(isHan).slice(0, 4)
  const hosts = useRef([])
  const writers = useRef([])
  const [failed, setFailed] = useState(false)
  const [writing, setWriting] = useState(false)
  const cell = chars.length > 2 ? Math.round(size * 0.72) : chars.length === 2 ? Math.round(size * 0.86) : size

  const play = async () => {
    const list = writers.current
    if (!list.length) return
    setWriting(true)
    for (const wr of list) wr.hideCharacter()
    for (const wr of list) {
      await new Promise((resolve) => wr.animateCharacter({ onComplete: resolve }))
    }
    setWriting(false)
  }

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ink = css('--ink')
    writers.current = chars.map((c, i) =>
      HanziWriter.create(hosts.current[i], c, {
        width: cell,
        height: cell,
        padding: 6,
        strokeColor: ink,
        radicalColor: css('--seal'),
        outlineColor: css('--line'),
        showOutline: true,
        showCharacter: reduce,
        strokeAnimationSpeed: 1.1,
        delayBetweenStrokes: 120,
        charDataLoader: hanziWriterLoader,
        onLoadCharDataError: () => setFailed(true),
      }),
    )
    let t
    if (!reduce) t = setTimeout(play, 700)
    const nodes = hosts.current
    return () => {
      clearTimeout(t)
      writers.current = []
      nodes.forEach((n) => n && (n.innerHTML = ''))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])

  if (failed || !chars.length) {
    return (
      <div className="daily-char">
        <span className="hz daily-hz" lang="zh">{text}</span>
      </div>
    )
  }

  return (
    <button
      type="button"
      className={`brush-writer ${writing ? 'writing' : ''}`}
      onClick={play}
      title="Bấm để xem viết lại"
      aria-label={`Xem cách viết chữ ${text}`}
    >
      {chars.map((c, i) => (
        <span key={i} className="daily-char" style={{ width: cell, height: cell }} ref={(el) => (hosts.current[i] = el)} />
      ))}
      <span className="brush-hint">{writing ? 'Đang viết…' : 'Viết lại'}</span>
    </button>
  )
}

// Tô theo nét: người học tự viết từng nét lên ô chữ, sai thì được gợi ý.
// Viết xong cả từ thì được cộng nét mực.
// outline=false: không hiện chữ mờ (viết lại từ trí nhớ). onDone(số nét sai) gọi khi viết xong cả từ.
export function TraceWriter({ text, size = 150, outline = true, onDone, reward = true }) {
  const chars = [...text].filter(isHan).slice(0, 4)
  const host = useRef(null)
  const [idx, setIdx] = useState(0)
  const [done, setDone] = useState(false)
  const [mistakes, setMistakes] = useState(0)
  const [failed, setFailed] = useState(false)
  const missRef = useRef(0)

  useEffect(() => {
    if (!host.current || done || !chars[idx]) return undefined
    host.current.innerHTML = ''
    const w = HanziWriter.create(host.current, chars[idx], {
      width: size,
      height: size,
      padding: 8,
      showCharacter: false,
      showOutline: outline,
      strokeColor: css('--ink'),
      outlineColor: css('--line'),
      drawingColor: css('--seal'),
      highlightColor: css('--gold'),
      drawingWidth: 22,
      showHintAfterMisses: 2,
      charDataLoader: hanziWriterLoader,
      onLoadCharDataError: () => setFailed(true),
    })
    w.quiz({
      onMistake: () => {
        missRef.current += 1
        setMistakes((m) => m + 1)
        setMascot('sad', 900)
      },
      onCorrectStroke: () => setMascot('write', 1200),
      onComplete: () => {
        if (idx + 1 < chars.length) setTimeout(() => setIdx((i) => i + 1), 500)
        else {
          setDone(true)
          if (reward) {
            setMascot('cheer', 2200)
            addInk(2, 'trace')
          }
          onDone?.(missRef.current)
        }
      },
    })
    return () => w.cancelQuiz()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, done, text, outline])

  const again = () => {
    missRef.current = 0
    setIdx(0)
    setMistakes(0)
    setDone(false)
  }

  if (failed) return <div className="daily-char trace-box"><span className="hz daily-hz">{text}</span></div>
  return (
    <div className="trace">
      <div className="daily-char trace-box" style={{ width: size, height: size }}>
        {done ? <span className="hz trace-done" lang="zh">{text}</span> : <span ref={host} className="trace-host" />}
      </div>
      <p className="trace-status small">
        {done ? (
          <>
            Hoàn thành{mistakes ? `, sai ${mistakes} nét` : ', không sai nét nào'}!{' '}
            {!onDone && <button type="button" className="linkish" onClick={again}>Tô lại</button>}
          </>
        ) : chars.length > 1 ? `Chữ ${idx + 1}/${chars.length}` : 'Tô từng nét'}
      </p>
    </div>
  )
}
