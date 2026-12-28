import { useEffect, useMemo, useState } from 'react'
import { sample, shuffle } from '../../lib/pinyin'
import { addInk } from '../../lib/progress'
import { celebrate } from '../../lib/celebrate'
import { setMascot } from '../../lib/mascot'
import { playWord, playSequence, stopAudio } from '../../lib/boyaAudio'
import { Play } from './Play'
import { Icon } from '../ui'

// Ghép cặp chữ Hán ↔ nghĩa tiếng Việt
export function MatchGame({ vocab, onFinish }) {
  const [round, setRound] = useState(0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const pairs = useMemo(() => sample(vocab, Math.min(6, vocab.length)), [vocab, round])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const left = useMemo(() => shuffle(pairs), [pairs])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const right = useMemo(() => shuffle(pairs), [pairs])
  const [pick, setPick] = useState(null)
  const [done, setDone] = useState([])
  const [bad, setBad] = useState(null)
  const [miss, setMiss] = useState(0)
  const [start, setStart] = useState(() => Date.now())
  const [time, setTime] = useState(null)

  const reset = () => {
    setRound((r) => r + 1)
    setPick(null)
    setDone([])
    setMiss(0)
    setTime(null)
    setStart(Date.now())
  }

  const choose = (w) => {
    if (!pick || done.includes(w[0])) return
    if (pick[0] === w[0]) {
      const nd = [...done, w[0]]
      setDone(nd)
      setPick(null)
      setMascot('cheer', 900)
      if (nd.length === pairs.length) {
        const secs = Math.round((Date.now() - start) / 1000)
        setTime(secs)
        addInk(3, 'boya-match')
        onFinish?.()
        if (miss === 0) celebrate('petals')
      }
    } else {
      setBad(w[0])
      setMiss((m) => m + 1)
      setMascot('sad', 900)
      setTimeout(() => setBad(null), 450)
    }
  }

  return (
    <div className="panel by-game">
      <div className="gp-top">
        <span className="gp-type">Ghép cặp: chữ Hán ↔ nghĩa</span>
        <span className="muted small tabular">Đúng {done.length}/{pairs.length} · Sai {miss}</span>
      </div>
      <div className="by-match">
        <div className="by-match-col">
          {left.map((w) => (
            <button
              key={w[0]}
              type="button"
              className={`by-card hz ${pick?.[0] === w[0] ? 'sel' : ''} ${done.includes(w[0]) ? 'done' : ''}`}
              disabled={done.includes(w[0])}
              lang="zh"
              onClick={() => {
                setPick(w)
                playWord(w[0])
              }}
            >
              {w[0]}
            </button>
          ))}
        </div>
        <div className="by-match-col">
          {right.map((w) => (
            <button
              key={w[0]}
              type="button"
              className={`by-card vi ${done.includes(w[0]) ? 'done' : ''} ${bad === w[0] ? 'bad' : ''}`}
              disabled={done.includes(w[0]) || !pick}
              onClick={() => choose(w)}
            >
              {w[4]}
            </button>
          ))}
        </div>
      </div>
      {time != null ? (
        <div className="center stack">
          <p><strong>Hoàn thành trong {time} giây</strong>{miss ? `, sai ${miss} lần.` : ', không sai lần nào!'}</p>
          <button type="button" className="btn primary" onClick={reset}>Ván mới</button>
        </div>
      ) : (
        <p className="muted small">Bấm một chữ Hán ở cột trái (nghe phát âm), rồi bấm nghĩa đúng ở cột phải.</p>
      )}
    </div>
  )
}

// Sắp xếp lại các câu của một đoạn hội thoại
export function DialogOrder({ dialogs, onFinish }) {
  const [k, setK] = useState(0)
  const d = dialogs[k]
  const [round, setRound] = useState(0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const shown = useMemo(() => shuffle(d.lines.map((l, i) => ({ l, i }))), [d, round])
  const [seq, setSeq] = useState([])
  const [checked, setChecked] = useState(null)
  const [playing, setPlaying] = useState(-1)
  useEffect(() => () => stopAudio(), [])

  const switchTo = (n) => {
    stopAudio()
    setK(n)
    setSeq([])
    setChecked(null)
    setRound((r) => r + 1)
  }
  // So sánh theo nội dung để các câu giống nhau (ví dụ hai lần “你好！”) không bị tính sai
  const ok = (s) => s.every((idx, pos) => d.lines[idx][1] === d.lines[pos][1] && d.lines[idx][0] === d.lines[pos][0])
  const check = () => {
    const good = ok(seq)
    setChecked(good)
    setMascot(good ? 'cheer' : 'sad', 1500)
    if (good) {
      addInk(3, 'boya-order')
      onFinish?.()
      celebrate('ink')
    }
  }
  const listen = () => playSequence(d.lines.map(([who, text]) => ({ who, text })), setPlaying)

  return (
    <div className="panel by-game">
      <div className="gp-top">
        <span className="gp-type">Sắp xếp hội thoại</span>
        {dialogs.length > 1 && (
          <div className="chips">
            {dialogs.map((_, n) => (
              <button key={n} type="button" className={n === k ? 'chip active' : 'chip'} onClick={() => switchTo(n)}>Đoạn {n + 1}</button>
            ))}
          </div>
        )}
      </div>
      <p className="muted small">{d.scene} Bấm các câu theo đúng thứ tự diễn ra.</p>
      <ol className="by-seq">
        {seq.map((idx, pos) => {
          const [who, zh] = d.lines[idx]
          return (
            <li key={idx} className={checked == null ? '' : d.lines[pos][1] === zh ? 'ok' : 'no'}>
              <button type="button" className="by-line-btn" disabled={checked != null} onClick={() => setSeq((s) => s.filter((_, p) => p !== pos))}>
                <span className="by-who">{who}</span>
                <span className="hz" lang="zh">{zh}</span>
              </button>
            </li>
          )
        })}
      </ol>
      <div className="by-bank">
        {shown.filter(({ i }) => !seq.includes(i)).map(({ l: [who, zh], i }) => (
          <button key={i} type="button" className="by-line-btn bank" disabled={checked != null} onClick={() => setSeq((s) => [...s, i])}>
            <span className="by-who">{who}</span>
            <span className="hz" lang="zh">{zh}</span>
          </button>
        ))}
      </div>
      <div className="row">
        {checked == null ? (
          <>
            <button type="button" className="btn primary" disabled={seq.length !== d.lines.length} onClick={check}>Kiểm tra</button>
            <button type="button" className="btn ghost" disabled={!seq.length} onClick={() => setSeq([])}>Xóa hết</button>
          </>
        ) : (
          <>
            <p className={checked ? 'by-ok' : 'by-no'}>{checked ? 'Đúng thứ tự rồi!' : 'Chưa đúng thứ tự. Nghe lại đoạn hội thoại nhé.'}</p>
            <button type="button" className="btn ghost" onClick={listen}>{playing >= 0 ? `Đang đọc câu ${playing + 1}…` : <><Icon name="play" /> Nghe cả đoạn</>}</button>
            <button type="button" className="btn primary" onClick={() => switchTo(k)}>Làm lại</button>
          </>
        )}
      </div>
    </div>
  )
}

// Nghe nhanh: nghe một từ, chọn chữ Hán đúng trong 4 thẻ
export function QuickEar({ vocab, onFinish }) {
  const ROUNDS = Math.min(10, vocab.length)
  const [round, setRound] = useState(0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const order = useMemo(() => sample(vocab, ROUNDS), [vocab, round])
  const [n, setN] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState(null)
  const target = order[n]
  const options = useMemo(() => (target ? shuffle([target, ...sample(vocab.filter((w) => w[0] !== target[0]), 3)]) : []), [target, vocab])

  useEffect(() => {
    if (!target) return undefined
    const t = setTimeout(() => playWord(target[0]), 300)
    return () => clearTimeout(t)
  }, [target])

  const choose = (w) => {
    if (picked) return
    setPicked(w[0])
    const good = w[0] === target[0]
    if (good) {
      setScore((s) => s + 1)
      addInk(1, 'boya-ear')
    }
    setMascot(good ? 'cheer' : 'sad', 900)
    setTimeout(() => {
      setPicked(null)
      setN((x) => x + 1)
      if (n + 1 === ROUNDS) onFinish?.(score + (good ? 1 : 0), ROUNDS)
    }, good ? 700 : 1500)
  }

  if (!target) {
    return (
      <div className="panel center gp-end">
        <p className="eyebrow">Nghe nhanh</p>
        <p className="score">{score}/{ROUNDS}</p>
        <button type="button" className="btn primary" onClick={() => { setRound((r) => r + 1); setN(0); setScore(0) }}>Chơi lại</button>
      </div>
    )
  }
  return (
    <div className="panel by-game">
      <div className="gp-top">
        <span className="gp-type">Nghe nhanh: chọn chữ vừa nghe</span>
        <span className="muted small tabular">{n + 1}/{ROUNDS} · Đúng {score}</span>
      </div>
      <div className="by-listen">
        <Play word={target[0]} label="Nghe lại" />
      </div>
      <div className="by-ear-grid">
        {options.map((w) => {
          const state = picked ? (w[0] === target[0] ? 'right' : w[0] === picked ? 'wrong' : '') : ''
          return (
            <button key={w[0]} type="button" className={`choice by-ear ${state}`} disabled={!!picked} onClick={() => choose(w)}>
              <span className="hz" lang="zh">{w[0]}</span>
              {picked && <span className="small muted">{w[1]} · {w[4]}</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
