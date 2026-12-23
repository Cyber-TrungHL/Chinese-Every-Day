import { useEffect, useMemo, useRef, useState } from 'react'
import { shuffle } from '../../lib/pinyin'
import { solution, parsePlace, hasHan } from '../../lib/boya'
import { setMascot, setMascotBase } from '../../lib/mascot'
import { addInk } from '../../lib/progress'
import { celebrate } from '../../lib/celebrate'
import { stopAudio } from '../../lib/boyaAudio'
import { Play, Marked } from './Play'

const TYPE_LABEL = {
  fill: 'Chọn từ điền vào chỗ trống',
  order: 'Sắp xếp thành câu',
  place: 'Đặt từ vào đúng vị trí',
  mcq: 'Chọn đáp án đúng',
  listen: 'Nghe và chọn',
}
const norm = (s) => s.replace(/[\s，。？！、,.?!]/g, '')

// Chuẩn bị một lượt: đảo thứ tự câu và đáp án
function build(items, keepOrder) {
  const list = keepOrder ? items : shuffle(items)
  return list.map((it) => {
    if (it.type === 'fill') return { ...it, shown: shuffle(it.options) }
    if (it.type === 'order') return { ...it, shown: shuffle(it.tiles.map((t, i) => ({ t, i }))) }
    if (it.type === 'mcq' || it.type === 'listen') {
      const opts = it.options.map((o, i) => ({ o, i }))
      return { ...it, shown: it.fixed ? opts : shuffle(opts) }
    }
    return it
  })
}

/**
 * Bộ làm bài nhiều dạng.
 * items: [{ type: 'fill'|'order'|'place'|'mcq'|'listen', ... }]
 * onFinish(score, total): gọi khi làm xong một lượt
 * aside(item): nội dung phụ hiển thị cạnh câu hỏi (ví dụ sơ đồ)
 */
export function Quiz({ items, onFinish, aside, keepOrder = false, label = '' }) {
  const [seed, setSeed] = useState(0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const deck = useMemo(() => build(items, keepOrder), [items, seed])
  const [i, setI] = useState(0)
  const [result, setResult] = useState(null)
  const [score, setScore] = useState(0)
  const [wrong, setWrong] = useState([])
  const total = deck.length
  const it = deck[i]

  useEffect(() => {
    setMascotBase('write')
    return () => {
      setMascotBase(null)
      stopAudio()
    }
  }, [])

  const answer = (ok, chosen) => {
    if (result) return
    setResult({ ok, chosen })
    setMascot(ok ? 'cheer' : 'sad', 1700)
    const final = score + (ok ? 1 : 0)
    if (ok) {
      setScore(final)
      addInk(1, 'boya')
    } else setWrong((w) => [...w, it])
    if (i === total - 1) {
      addInk(3, 'boya-done')
      onFinish?.(final, total)
      if (final / total >= 0.8) setTimeout(() => celebrate(final === total ? 'coins' : 'petals'), 300)
    }
  }
  const next = () => {
    stopAudio()
    setResult(null)
    setI((n) => n + 1)
  }
  const restart = () => {
    setSeed((s) => s + 1)
    setI(0)
    setResult(null)
    setScore(0)
    setWrong([])
  }

  if (!total) return <p className="muted">Chưa có câu hỏi.</p>

  if (i >= total) {
    const pct = Math.round((score / total) * 100)
    return (
      <div className="panel center gp-end">
        {label && <p className="eyebrow">{label}</p>}
        <p className="score">{score}/{total}</p>
        <p>{pct >= 90 ? 'Xuất sắc! 太棒了！' : pct >= 60 ? 'Khá tốt! Xem lại các câu sai rồi làm thêm lượt nữa nhé.' : 'Cứ từ từ: xem lại bài khóa và ngữ pháp rồi thử lại.'}</p>
        {wrong.length > 0 && (
          <ul className="gp-review">
            {wrong.map((w, k) => {
              const sol = w.type === 'listen' ? w.reveal?.text : solution(w, w.type) || w.options?.[w.answer]
              return (
                <li key={k}>
                  {sol && <span className="hz" lang="zh">{sol}</span>}
                  {w.vi && <span className="muted small">{w.vi}</span>}
                  {w.explain && <span className="small">{w.explain}</span>}
                </li>
              )
            })}
          </ul>
        )}
        <button type="button" className="btn primary" onClick={restart}>Làm lại (đảo thứ tự)</button>
      </div>
    )
  }

  const sol = it.type === 'listen' ? it.reveal?.text : solution(it, it.type)
  return (
    <div className="panel gp by-quiz">
      <div className="gp-top">
        <span className="gp-type">{it.typeLabel || TYPE_LABEL[it.type]}</span>
        <span className="muted small tabular">Câu {i + 1}/{total} · Đúng {score}</span>
      </div>
      <div className="progress" aria-hidden="true"><span style={{ width: `${(i / total) * 100}%` }} /></div>

      <div className={aside ? 'by-quiz-grid' : ''}>
        {aside && <div className="by-quiz-aside">{aside(it)}</div>}
        <div>
          {it.type === 'fill' && <Fill key={`${seed}-${i}`} it={it} result={result} onAnswer={answer} />}
          {it.type === 'order' && <Order key={`${seed}-${i}`} it={it} result={result} onAnswer={answer} />}
          {it.type === 'place' && <Place key={`${seed}-${i}`} it={it} result={result} onAnswer={answer} />}
          {(it.type === 'mcq' || it.type === 'listen') && <Choice key={`${seed}-${i}`} it={it} result={result} onAnswer={answer} />}
        </div>
      </div>

      {result && (
        <div className={`gp-feedback ${result.ok ? 'ok' : 'no'}`}>
          <p className="gp-verdict">{result.ok ? 'Chính xác!' : 'Chưa đúng.'}{!result.ok && it.type !== 'mcq' && it.type !== 'listen' ? ' Đáp án:' : ''}</p>
          {sol && hasHan(sol) && (
            <div className="ex-main">
              <span className="hz gp-sol" lang="zh">{sol}</span>
              <Play text={sol} small />
            </div>
          )}
          {it.type === 'listen' && it.reveal?.py && <span className="ex-py">{it.reveal.py}</span>}
          {(it.vi || it.reveal?.vi) && <span className="ex-vi">{it.vi || it.reveal.vi}</span>}
          {it.explain && <p className="gp-explain">{it.explain}</p>}
          {it.also && <p className="gp-explain">Dùng “{[it.answer, ...it.also].join('” hay “')}” đều được.</p>}
          <button type="button" className="btn primary" onClick={next} autoFocus>
            {i === total - 1 ? 'Xem kết quả' : 'Câu tiếp theo →'}
          </button>
        </div>
      )}
    </div>
  )
}

function Fill({ it, result, onAnswer }) {
  const [before, after] = it.q.split('___')
  return (
    <div className="gp-body">
      <p className="hz gp-q by-q" lang="zh">
        {before}
        <span className={`gp-blank ${result ? (result.ok ? 'ok' : 'no') : ''}`}>{result ? result.chosen : ' '}</span>
        {after}
      </p>
      <div className="options gp-options">
        {it.shown.map((o) => {
          // also: các từ khác cũng đúng (ví dụ 这 / 那)
          const good = o === it.answer || it.also?.includes(o)
          const state = result ? (o === it.answer || (good && o === result.chosen) ? 'right' : o === result.chosen ? 'wrong' : '') : ''
          return (
            <button key={o} type="button" className={`choice ${state}`} disabled={!!result} onClick={() => onAnswer(good, o)}>
              <span className="hz opt-hz" lang="zh">{o}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Order({ it, result, onAnswer }) {
  const [line, setLine] = useState([])
  const used = new Set(line)
  const built = line.map((k) => it.tiles[k]).join('')
  const full = line.length === it.tiles.length
  const check = () => onAnswer(it.answers.some((a) => norm(a) === norm(built)), built)
  return (
    <div className="gp-body">
      <p className="gp-ask">
        {it.prompt && <span className={hasHan(it.prompt) ? 'hz by-prompt' : 'by-prompt'} lang={hasHan(it.prompt) ? 'zh' : undefined}>{it.prompt}</span>}
        <span className="muted small"> Bấm các ô theo đúng thứ tự.</span>
      </p>
      <div className={`gp-line ${result ? (result.ok ? 'ok' : 'no') : ''}`} aria-live="polite">
        {it.prefix && <span className="hz by-prefix" lang="zh">{it.prefix}</span>}
        {line.length === 0 && <span className="muted small">Câu của bạn sẽ hiện ở đây</span>}
        {line.map((k, pos) => (
          <button key={k} type="button" className="gp-tile in" disabled={!!result} onClick={() => setLine((l) => l.filter((_, p) => p !== pos))} lang="zh">
            {it.tiles[k]}
          </button>
        ))}
        {full && <span className="hz gp-end-mark">{it.end}</span>}
      </div>
      <div className="gp-bank">
        {it.shown.map(({ t, i }) => (
          <button key={i} type="button" className="gp-tile" disabled={used.has(i) || !!result} onClick={() => setLine((l) => [...l, i])} lang="zh">
            {t}
          </button>
        ))}
      </div>
      {!result && (
        <div className="row">
          <button type="button" className="btn primary" disabled={!full} onClick={check}>Kiểm tra</button>
          <button type="button" className="btn ghost" disabled={!line.length} onClick={() => setLine([])}>Xóa hết</button>
        </div>
      )}
    </div>
  )
}

function Place({ it, result, onAnswer }) {
  const parts = parsePlace(it.q)
  return (
    <div className="gp-body">
      <p className="gp-ask">
        Đặt <span className="by-word hz" lang="zh">{it.word}</span> vào vị trí nào?
      </p>
      <p className="hz gp-q by-q by-place" lang="zh">
        {parts.map((p, k) => {
          if (p.text) return <span key={k}>{p.text}</span>
          const state = result ? (p.slot === it.answer ? 'right' : p.slot === result.chosen ? 'wrong' : '') : ''
          return (
            <button key={k} type="button" className={`by-slot ${state}`} disabled={!!result} onClick={() => onAnswer(p.slot === it.answer, p.slot)}>
              {result && p.slot === it.answer ? it.word : p.slot}
            </button>
          )
        })}
      </p>
    </div>
  )
}

function Choice({ it, result, onAnswer }) {
  const played = useRef(false)
  useEffect(() => {
    if (it.play && !played.current) {
      played.current = true
      const t = setTimeout(() => it.play(), 250)
      return () => clearTimeout(t)
    }
    return undefined
  }, [it])
  const qHan = hasHan(it.q)
  return (
    <div className="gp-body">
      {it.play && (
        <div className="by-listen">
          <button type="button" className="by-listen-btn" onClick={() => it.play()} aria-label="Nghe lại">
            <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
              <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
              <path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
          <span className="muted small">{it.prompt || 'Bấm để nghe lại'}</span>
        </div>
      )}
      {it.q && (
        <div className={qHan ? 'hz by-q by-mcq-q' : 'by-mcq-q gp-ask'} lang={qHan ? 'zh' : undefined}>
          {it.q.split('\n').map((l, k) => <p key={k}><Marked text={l} /></p>)}
          {it.qPlay && <Play text={it.q.replace(/[【】]/g, '')} small />}
        </div>
      )}
      {it.sub && <p className="muted small">{it.sub}</p>}
      <div className={`gp-picks ${it.grid ? 'by-grid-opts' : ''}`}>
        {it.shown.map(({ o, i }) => {
          const state = result ? (i === it.answer ? 'right' : i === result.chosen ? 'wrong' : '') : ''
          const han = hasHan(o)
          return (
            <button key={i} type="button" className={`choice gp-pick ${state} ${it.big ? 'by-big' : ''}`} disabled={!!result} onClick={() => onAnswer(i === it.answer, i)}>
              <span className={han ? 'hz' : ''} lang={han ? 'zh' : undefined}>{o}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
