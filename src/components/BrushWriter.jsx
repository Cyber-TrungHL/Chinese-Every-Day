import { useEffect, useRef, useState } from 'react'
import HanziWriter from 'hanzi-writer'
import { hanziWriterLoader, isHan } from '../lib/strokes'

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
