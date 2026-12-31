import { useEffect, useRef, useState } from 'react'
import { Icon, Py } from '../ui'
import { playStore, playStoreSequence, stopAudio } from '../../lib/storeAudio'

const NAME = { me: 'Nhân viên', guest: 'Khách' }

// Một đoạn hội thoại ở quầy: nghe cả đoạn, hoặc tập nói vai nhân viên (máy đóng vai khách)
export function StoreDialog({ d, n }) {
  const [cur, setCur] = useState(-1)
  const [mode, setMode] = useState(null) // null | 'all' | 'role'
  const [waiting, setWaiting] = useState(false)
  const resume = useRef(null)
  const run = useRef(0)

  useEffect(() => () => { run.current++; stopAudio() }, [])

  const reset = () => {
    setMode(null)
    setWaiting(false)
    setCur(-1)
  }
  const stop = () => {
    run.current++
    stopAudio()
    resume.current?.()
    resume.current = null
    reset()
  }
  const playAll = async () => {
    stop()
    const my = run.current
    setMode('all')
    await playStoreSequence(d.lines.map(([who, text]) => ({ who, text })), (i) => my === run.current && setCur(i))
    if (my === run.current) reset()
  }
  const rolePlay = async () => {
    stop()
    const my = run.current
    setMode('role')
    for (let i = 0; i < d.lines.length; i++) {
      const [who, text] = d.lines[i]
      setCur(i)
      if (who === 'me') {
        setWaiting(true)
        await new Promise((res) => (resume.current = res))
        if (my !== run.current) return
        setWaiting(false)
      }
      await playStore(text, who)
      if (my !== run.current) return
      await new Promise((res) => setTimeout(res, 300))
      if (my !== run.current) return
    }
    reset()
  }

  return (
    <article className="panel by-dialog">
      <header className="by-dialog-head">
        <div>
          <p className="eyebrow">Hội thoại {n}</p>
          <h2 className="h3">{d.title}</h2>
        </div>
        <div className="row">
          {mode ? (
            <button type="button" className="btn" onClick={stop}><Icon name="stop" /> Dừng</button>
          ) : (
            <>
              <button type="button" className="btn primary" onClick={playAll}><Icon name="play" /> Nghe cả đoạn</button>
              <button type="button" className="btn ghost" onClick={rolePlay}><Icon name="chat" /> Tập nói vai nhân viên</button>
            </>
          )}
        </div>
      </header>
      <ol className="by-lines">
        {d.lines.map(([who, zh, py, vi], i) => (
          <li key={i} className={`by-line ${cur === i ? 'cur' : ''} ${who === 'me' ? 'mine' : ''}`}>
            <span className="by-who">{NAME[who]}</span>
            <div className="by-line-body">
              {waiting && cur === i ? (
                <div className="by-turn">
                  <p><strong>Đến lượt bạn!</strong> Hãy nói câu này bằng tiếng Trung:</p>
                  <p className="by-turn-vi">{vi}</p>
                  <button type="button" className="btn primary" onClick={() => resume.current?.()}>Nghe câu mẫu & tiếp tục</button>
                </div>
              ) : (
                <>
                  <button type="button" className="by-zh hz" lang="zh" onClick={() => { stop(); playStore(zh, who) }} title="Bấm để nghe">{zh}</button>
                  <Py text={py} className="by-py" />
                  <span className="by-vi">{vi}</span>
                </>
              )}
            </div>
          </li>
        ))}
      </ol>
    </article>
  )
}
