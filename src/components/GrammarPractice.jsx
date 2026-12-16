import { useEffect, useMemo, useState } from 'react'
import { exercises } from '../data/grammarExercises'
import { shuffle } from '../lib/pinyin'
import { useStored } from '../lib/storage'
import { setMascot, setMascotBase } from '../lib/mascot'
import { addInk } from '../lib/progress'
import { celebrate } from '../lib/celebrate'
import { SpeakBtn } from './ui'

const TYPE_LABEL = { fill: 'Điền vào chỗ trống', order: 'Sắp xếp thành câu', pick: 'Chọn câu đúng' }
const norm = (s) => s.replace(/[\s，。？！、,.?!]/g, '')

// Câu đúng (chữ Hán) của một bài tập
function solution(ex) {
  if (ex.type === 'fill') return ex.q.replace('___', ex.answer)
  if (ex.type === 'pick') return ex.options[ex.answer]
  return ex.answers[0] + (ex.end || '')
}

function build(level) {
  return shuffle(exercises[level] || []).map((ex) => ({
    ...ex,
    shown: ex.type === 'pick' ? shuffle(ex.options.map((o, i) => ({ text: o, i }))) : ex.type === 'fill' ? shuffle(ex.options) : shuffle(ex.tiles.map((t, i) => ({ t, i }))),
  }))
}

export function GrammarPractice({ level }) {
  const [seed, setSeed] = useState(0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const deck = useMemo(() => build(level), [level, seed])
  const [i, setI] = useState(0)
  const [result, setResult] = useState(null) // { ok, chosen }
  const [score, setScore] = useState(0)
  const [wrong, setWrong] = useState([])
  const [best, setBest] = useStored('grammarBest', {})

  // Hạc giấy ngậm bút trong lúc làm bài
  useEffect(() => {
    setMascotBase('write')
    return () => setMascotBase(null)
  }, [])

  const total = deck.length
  const ex = deck[i]
  const done = i >= total

  const answer = (ok, chosen) => {
    if (result) return
    setResult({ ok, chosen })
    setMascot(ok ? 'cheer' : 'sad', 1900)
    const final = score + (ok ? 1 : 0)
    if (ok) setScore(final)
    else setWrong((w) => [...w, ex])
    if (ok) addInk(2, 'grammar')
    if (i === total - 1) {
      setBest((b) => ({ ...b, [level]: Math.max(b[level] ?? 0, final) }))
      addInk(5, 'grammar-done')
      if (final / total >= 0.6) setTimeout(() => celebrate(final === total ? 'coins' : 'petals'), 300)
    }
  }
  const next = () => {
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

  if (!total) return <p className="muted">Chưa có bài tập cho cấp này.</p>

  if (done) {
    const pct = Math.round((score / total) * 100)
    return (
      <div className="panel center gp-end">
        <p className="eyebrow">Kết quả HSK {level}</p>
        <p className="score">{score}/{total}</p>
        <p>{pct >= 90 ? 'Xuất sắc! Ngữ pháp cấp này bạn đã nắm rất chắc.' : pct >= 60 ? 'Khá tốt! Ôn lại các câu sai rồi làm thêm lượt nữa nhé.' : 'Cứ từ từ: đọc lại phần Ngữ pháp rồi thử lại.'}</p>
        <p className="muted small">Điểm cao nhất: {Math.max(best[level] ?? 0, score)}/{total}</p>
        {wrong.length > 0 && (
          <ul className="gp-review">
            {wrong.map((w, k) => (
              <li key={k}>
                <span className="hz" lang="zh">{solution(w)}</span>
                <span className="muted small">{w.vi}</span>
                <span className="small">{w.explain}</span>
              </li>
            ))}
          </ul>
        )}
        <button type="button" className="btn primary" onClick={restart}>Làm lại (đảo thứ tự câu)</button>
      </div>
    )
  }

  return (
    <div className="panel gp">
      <div className="gp-top">
        <span className="gp-type">{TYPE_LABEL[ex.type]}</span>
        <span className="muted small tabular">Câu {i + 1}/{total} · Đúng {score}</span>
      </div>
      <div className="progress" aria-hidden="true"><span style={{ width: `${(i / total) * 100}%` }} /></div>

      {ex.type === 'fill' && <Fill key={i} ex={ex} result={result} onAnswer={answer} />}
      {ex.type === 'pick' && <Pick key={i} ex={ex} result={result} onAnswer={answer} />}
      {ex.type === 'order' && <Order key={i} ex={ex} result={result} onAnswer={answer} />}

      {result && (
        <div className={`gp-feedback ${result.ok ? 'ok' : 'no'}`}>
          <p className="gp-verdict">{result.ok ? 'Chính xác!' : 'Chưa đúng. Đáp án:'}</p>
          <div className="ex-main">
            <span className="hz gp-sol" lang="zh">{solution(ex)}</span>
            <SpeakBtn text={solution(ex)} small />
          </div>
          <span className="ex-py">{ex.py}</span>
          <span className="ex-vi">{ex.vi}</span>
          <p className="gp-explain">{ex.explain}</p>
          <button type="button" className="btn primary" onClick={next} autoFocus>
            {i === total - 1 ? 'Xem kết quả' : 'Câu tiếp theo →'}
          </button>
        </div>
      )}
    </div>
  )
}

function Fill({ ex, result, onAnswer }) {
  const [before, after] = ex.q.split('___')
  return (
    <div className="gp-body">
      <p className="hz gp-q" lang="zh">
        {before}
        <span className={`gp-blank ${result ? (result.ok ? 'ok' : 'no') : ''}`}>{result ? result.chosen : ' '}</span>
        {after}
      </p>
      <div className="options gp-options">
        {ex.shown.map((o) => {
          const state = result ? (o === ex.answer ? 'right' : o === result.chosen ? 'wrong' : '') : ''
          return (
            <button key={o} type="button" className={`choice ${state}`} disabled={!!result} onClick={() => onAnswer(o === ex.answer, o)}>
              <span className="hz opt-hz" lang="zh">{o}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Pick({ ex, result, onAnswer }) {
  return (
    <div className="gp-body">
      <p className="gp-ask">Câu nào đúng ngữ pháp?</p>
      <div className="gp-picks">
        {ex.shown.map((o) => {
          const state = result ? (o.i === ex.answer ? 'right' : o.i === result.chosen ? 'wrong' : '') : ''
          return (
            <button key={o.i} type="button" className={`choice gp-pick ${state}`} disabled={!!result} onClick={() => onAnswer(o.i === ex.answer, o.i)}>
              <span className="hz" lang="zh">{o.text}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Order({ ex, result, onAnswer }) {
  const [line, setLine] = useState([]) // các chỉ số ô đã chọn
  const used = new Set(line)
  const built = line.map((k) => ex.tiles[k]).join('')
  const full = line.length === ex.tiles.length
  const check = () => onAnswer(ex.answers.some((a) => norm(a) === norm(built)), built)

  return (
    <div className="gp-body">
      <p className="gp-ask">Bấm các ô theo đúng thứ tự để tạo câu: <span className="muted">{ex.vi}</span></p>
      <div className={`gp-line ${result ? (result.ok ? 'ok' : 'no') : ''}`} aria-live="polite">
        {line.length === 0 && <span className="muted small">Câu của bạn sẽ hiện ở đây</span>}
        {line.map((k, pos) => (
          <button
            key={k}
            type="button"
            className="gp-tile in"
            disabled={!!result}
            onClick={() => setLine((l) => l.filter((_, p) => p !== pos))}
            lang="zh"
          >
            {ex.tiles[k]}
          </button>
        ))}
        {full && <span className="hz gp-end-mark">{ex.end}</span>}
      </div>
      <div className="gp-bank">
        {ex.shown.map(({ t, i }) => (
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
