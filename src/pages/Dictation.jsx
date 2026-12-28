import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { allWords, wordsOf } from '../data/hsk'
import { sample, syllables } from '../lib/pinyin'
import { isHan } from '../lib/strokes'
import { checkDictation } from '../lib/answer'
import { speak, canSpeak, hasChineseVoice } from '../lib/speak'
import { setMascot, setMascotBase } from '../lib/mascot'
import { addInk } from '../lib/progress'
import { celebrate } from '../lib/celebrate'
import { useStored } from '../lib/storage'
import { HeadArt } from '../components/HeadArt'
import { Icon, Py, Tabs, VoiceNotice } from '../components/ui'
import { TraceWriter } from '../components/BrushWriter'

const N = 10
const LEVELS = [1, 2, 3, 4, 5, 6]
const MODES = [
  { value: 'listen', label: <><Icon name="headphones" />&nbsp;Nghe chép</> },
  { value: 'write', label: <><Icon name="pencil" />&nbsp;Viết lại từ</> },
]

// Từ dùng được: toàn chữ Hán, không quá dài (viết tay tối đa 3 chữ cho đỡ mỏi)
function pickWords(source, level, wrongIds, mode) {
  const max = mode === 'write' ? 3 : 4
  const usable = (w) => [...w.hz].length <= max && [...w.hz].every(isHan)
  const pool = source === 'wrong' ? allWords().filter((w) => wrongIds.includes(w.id)) : wordsOf(level)
  return sample(pool.filter(usable), N)
}

function noChineseVoice() {
  if (!canSpeak()) return true
  return window.speechSynthesis.getVoices().length > 0 && !hasChineseVoice()
}

// Pinyin che bớt: chỉ hiện chữ cái đầu mỗi âm tiết (gợi ý mức 2)
const maskPinyin = (py) =>
  syllables(py)
    .map((s) => s[0] + '·'.repeat(Math.max(0, [...s].length - 1)))
    .join(' ')

export default function Dictation() {
  const [params] = useSearchParams()
  const [mode, setMode] = useStored('dictMode', 'listen')
  const [level, setLevel] = useStored('dictLevel', 1)
  const [source, setSource] = useState('level')
  const [strict, setStrict] = useStored('dictStrict', false)
  const [outline, setOutline] = useStored('dictOutline', false)
  const [wrong, setWrong] = useStored('dictWrong', [])
  const [round, setRound] = useState(null) // { words, key }

  // Mở từ trang HSK (?level=3) thì chọn sẵn cấp đó
  useEffect(() => {
    const l = Number(params.get('level'))
    if (LEVELS.includes(l)) setLevel(l)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    setMascotBase(mode === 'write' ? 'write' : null)
    return () => setMascotBase(null)
  }, [mode])

  const start = (words) => setRound({ words: words ?? pickWords(source, level, wrong, mode), key: Date.now() })

  // Đổi cấp, nguồn từ hoặc kiểu bài thì bắt đầu lượt mới
  useEffect(() => {
    if (source === 'wrong' && wrong.length === 0) setSource('level')
    else start()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, level, source])

  const record = (word, ok) =>
    setWrong((list) => {
      const rest = list.filter((id) => id !== word.id)
      return ok ? rest : [word.id, ...rest].slice(0, 200)
    })

  return (
    <div className="page">
      <header className="page-head">
        <HeadArt hz="听" />
        <p className="eyebrow">Ôn luyện</p>
        <h1>Nghe chép & viết</h1>
        <p className="lede">
          Nghe đọc rồi gõ lại từ (chữ Hán hoặc pinyin), hoặc nhìn nghĩa rồi tự viết chữ Hán bằng tay từng nét.
          Từ nào sai sẽ vào sổ "từ hay sai" để ôn lại.
        </p>
      </header>

      <Tabs tabs={MODES} value={mode} onChange={setMode} id="dict-modes" />

      <section className="dict-setup" aria-label="Chọn bài">
        <div className="chips" role="group" aria-label="Chọn cấp">
          {LEVELS.map((l) => (
            <button
              key={l}
              type="button"
              className={`chip ${source === 'level' && level === l ? 'active' : ''}`}
              onClick={() => {
                setSource('level')
                setLevel(l)
              }}
            >
              HSK {l}
            </button>
          ))}
          <button
            type="button"
            className={`chip chip-wrong ${source === 'wrong' ? 'active' : ''}`}
            disabled={wrong.length === 0}
            onClick={() => setSource('wrong')}
            title={wrong.length ? 'Ôn các từ bạn từng làm sai' : 'Chưa có từ nào làm sai'}
          >
            Từ hay sai <span className="chip-note">{wrong.length}</span>
          </button>
        </div>
        <label className="dict-switch">
          {mode === 'listen' ? (
            <>
              <input type="checkbox" checked={strict} onChange={(e) => setStrict(e.target.checked)} />
              <span>Bắt buộc đúng thanh điệu</span>
            </>
          ) : (
            <>
              <input type="checkbox" checked={outline} onChange={(e) => setOutline(e.target.checked)} />
              <span>Hiện chữ mờ để tô theo</span>
            </>
          )}
        </label>
      </section>

      {mode === 'listen' && <VoiceNotice />}

      {round && round.words.length > 0 && (
        <Round
          key={round.key}
          words={round.words}
          mode={mode}
          strict={strict}
          outline={outline}
          onRecord={record}
          onRestart={start}
        />
      )}
      {round && round.words.length === 0 && <p className="muted">Chưa có từ phù hợp cho lựa chọn này.</p>}
    </div>
  )
}

function Round({ words, mode, strict, outline, onRecord, onRestart }) {
  const [i, setI] = useState(0)
  const [results, setResults] = useState([])
  const finished = i >= words.length
  const word = words[i]

  const answer = (ok) => {
    setResults((r) => [...r, { word, ok }])
    onRecord(word, ok)
  }
  const next = () => setI((x) => x + 1)

  useEffect(() => {
    if (!finished) return
    const right = results.filter((r) => r.ok).length
    addInk(5, 'dictation-done')
    if (right / words.length >= 0.7) celebrate(right === words.length ? 'coins' : 'petals')
    setMascot(right / words.length >= 0.7 ? 'cheer' : 'idle', 2400)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished])

  return (
    <section className="dict-stage">
      <ol className="dict-dots" aria-label={`Câu ${Math.min(i + 1, words.length)}/${words.length}`}>
        {words.map((w, k) => (
          <li key={w.id} className={k < results.length ? (results[k].ok ? 'ok' : 'bad') : k === i ? 'now' : ''} />
        ))}
      </ol>
      {finished ? (
        <Summary results={results} onRestart={onRestart} />
      ) : mode === 'listen' ? (
        <ListenItem key={word.id} word={word} strict={strict} onAnswer={answer} onNext={next} />
      ) : (
        <WriteItem key={word.id} word={word} outline={outline} onAnswer={answer} onNext={next} />
      )}
    </section>
  )
}

function PlayButton({ text, playing, onPlay }) {
  return (
    <button type="button" className={`dict-play ${playing ? 'playing' : ''}`} onClick={onPlay} aria-label={`Nghe lại`}>
      <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
        <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
        <path d="M15.5 8.5a4.5 4.5 0 0 1 0 7M18 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
      <span className="sr-only">{text}</span>
    </button>
  )
}

function Answer({ word }) {
  return (
    <div className="dict-answer">
      <span className="hz dict-answer-hz" lang="zh">{word.hz}</span>
      <div>
        <Py text={word.py} className="lg" />
        <p className="dict-answer-vi">{word.vi}</p>
        {word.hv && <p className="dict-answer-hv">{word.hv}</p>}
      </div>
    </div>
  )
}

const VERDICT = {
  hanzi: 'Chính xác! Gõ đúng cả chữ Hán.',
  exact: 'Chính xác cả âm lẫn thanh điệu!',
  notone: 'Đúng âm! Lần sau thử gõ thêm thanh điệu nhé (vd: ni3hao3).',
  notoneStrict: 'Đúng âm nhưng thiếu thanh điệu (đang bật chế độ bắt buộc thanh).',
  tone: 'Đúng âm nhưng sai thanh điệu. Nghe lại thật kỹ nhé.',
  wrong: 'Chưa đúng rồi.',
  skip: 'Không sao, nhớ từ này nhé.',
}

function ListenItem({ word, strict, onAnswer, onNext }) {
  const [text, setText] = useState('')
  const [res, setRes] = useState(null)
  const [hint, setHint] = useState(() => (noChineseVoice() ? 1 : 0))
  const [playing, setPlaying] = useState(false)
  const [practice, setPractice] = useState(false)
  const input = useRef(null)
  const timer = useRef()

  const play = (rate = 0.8) => {
    speak(word.hz, rate)
    setPlaying(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setPlaying(false), 900 + [...word.hz].length * 500 / rate)
  }
  useEffect(() => {
    play()
    // Màn cảm ứng: không tự bật bàn phím che mất nút nghe
    if (!window.matchMedia('(pointer: coarse)').matches) input.current?.focus({ preventScroll: true })
    return () => clearTimeout(timer.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const submit = (e) => {
    e?.preventDefault()
    if (res || !text.trim()) return
    const r = checkDictation(text, word, { strictTone: strict })
    const kind = r.kind === 'notone' && !r.ok ? 'notoneStrict' : r.kind
    setRes({ ok: r.ok, kind })
    onAnswer(r.ok)
    setMascot(r.ok ? 'cheer' : 'sad', 1600)
    if (r.ok && hint === 0) addInk(1, 'dictation')
  }
  const giveUp = () => {
    if (res) return
    setRes({ ok: false, kind: 'skip' })
    onAnswer(false)
    setMascot('sad', 1400)
  }

  return (
    <div className="dict-item">
      <div className="dict-prompt">
        <PlayButton text={word.hz} playing={playing} onPlay={() => play()} />
        <div className="dict-prompt-side">
          <button type="button" className="btn btn-sm ghost" onClick={() => play(0.5)}><Icon name="slow" /> Nghe chậm</button>
          <p className="dict-hint-line">
            {hint >= 1 ? <>Nghĩa: <b>{word.vi}</b></> : <span className="muted">Nghe và gõ lại từ vừa đọc</span>}
          </p>
          {hint >= 2 && <p className="dict-hint-line">Pinyin: <b className="dict-mask">{maskPinyin(word.py)}</b> · {[...word.hz].length} chữ</p>}
        </div>
      </div>

      <form className="dict-form" onSubmit={submit}>
        <input
          ref={input}
          className={`dict-input ${res ? (res.ok ? 'ok' : 'bad') : ''}`}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Gõ chữ Hán hoặc pinyin: 你好 / ni3hao3 / nǐhǎo"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          lang="zh"
          readOnly={!!res}
          aria-label="Câu trả lời"
        />
        {!res && (
          <div className="dict-actions">
            <button type="submit" className="btn primary" disabled={!text.trim()}>Kiểm tra</button>
            {hint < 2 && <button type="button" className="btn ghost" onClick={() => setHint((h) => h + 1)}><Icon name="bulb" /> Gợi ý</button>}
            <button type="button" className="linkish small" onClick={giveUp}>Không biết, xem đáp án</button>
          </div>
        )}
      </form>

      {res && (
        <div className={`dict-result ${res.ok ? 'ok' : 'bad'}`}>
          <p className="dict-verdict">{res.ok ? '✓ ' : '✗ '}{VERDICT[res.kind]}{res.kind === 'wrong' && text && <> Bạn gõ: <b>{text}</b></>}</p>
          <Answer word={word} />
          {practice && <div className="dict-practice"><TraceWriter text={word.hz} size={130} reward={false} /></div>}
          <div className="dict-actions">
            <button type="button" className="btn primary" onClick={onNext} autoFocus>Câu tiếp →</button>
            <button type="button" className="btn ghost" onClick={() => play()}><Icon name="sound" /> Nghe lại</button>
            {!practice && <button type="button" className="btn ghost" onClick={() => setPractice(true)}><Icon name="pencil" /> Tập viết từ này</button>}
          </div>
        </div>
      )}
    </div>
  )
}

function WriteItem({ word, outline, onAnswer, onNext }) {
  const [res, setRes] = useState(null)
  const [peek, setPeek] = useState(false)
  const n = [...word.hz].length

  const finish = (mistakes) => {
    const ok = !peek && mistakes <= n
    setRes({ ok, mistakes })
    onAnswer(ok)
    setMascot(ok ? 'cheer' : 'sad', 1600)
    if (ok) addInk(2, 'rewrite')
  }
  const giveUp = () => {
    setRes({ ok: false, skipped: true })
    onAnswer(false)
    setMascot('sad', 1400)
  }

  return (
    <div className="dict-item">
      <div className="dict-prompt write">
        <div className="dict-meaning">
          <p className="eyebrow">Viết chữ Hán cho từ</p>
          <p className="dict-meaning-vi">{word.vi}</p>
          <p className="dict-meaning-meta">
            <Py text={word.py} /> <button type="button" className="linkish" onClick={() => speak(word.hz)} aria-label="Nghe"><Icon name="sound" /></button>
            {word.hv && <span className="dict-answer-hv">{word.hv}</span>}
            <span className="muted">· {n} chữ</span>
          </p>
        </div>
      </div>

      {!res?.skipped && (
        <div className="dict-canvas">
          <TraceWriter key={`${word.id}-${outline || peek}`} text={word.hz} size={170} outline={outline || peek} onDone={finish} reward={false} />
        </div>
      )}

      {!res && (
        <div className="dict-actions center">
          {!outline && !peek && <button type="button" className="btn ghost" onClick={() => setPeek(true)}><Icon name="bulb" /> Hiện chữ mờ</button>}
          <button type="button" className="linkish small" onClick={giveUp}>Không nhớ, xem đáp án</button>
        </div>
      )}

      {res && (
        <div className={`dict-result ${res.ok ? 'ok' : 'bad'}`}>
          <p className="dict-verdict">
            {res.skipped
              ? '✗ Không sao, xem kỹ cách viết rồi thử lại sau nhé.'
              : res.ok
                ? `✓ Viết đúng${res.mistakes ? `, chỉ sai ${res.mistakes} nét` : ', không sai nét nào'}!`
                : peek
                  ? '✗ Đã viết xong nhưng có xem chữ mờ, từ này sẽ được ôn lại.'
                  : `✗ Sai ${res.mistakes} nét, cần ôn thêm.`}
          </p>
          <Answer word={word} />
          <div className="dict-actions">
            <button type="button" className="btn primary" onClick={onNext} autoFocus>Câu tiếp →</button>
          </div>
        </div>
      )}
    </div>
  )
}

function Summary({ results, onRestart }) {
  const right = results.filter((r) => r.ok).length
  const wrongWords = results.filter((r) => !r.ok).map((r) => r.word)
  const pct = Math.round((right / results.length) * 100)
  return (
    <div className="dict-summary">
      <div className="dict-score" style={{ '--p': pct / 100 }}>
        <b>{right}<small>/{results.length}</small></b>
        <span>{pct >= 90 ? '太棒了！' : pct >= 70 ? '很好！' : '加油！'}</span>
      </div>
      <ul className="dict-list">
        {results.map(({ word, ok }) => (
          <li key={word.id} className={ok ? 'ok' : 'bad'}>
            <span className="dict-mark">{ok ? '✓' : '✗'}</span>
            <span className="hz" lang="zh">{word.hz}</span>
            <Py text={word.py} />
            <span className="dict-list-vi">{word.vi}</span>
          </li>
        ))}
      </ul>
      <div className="dict-actions center">
        {wrongWords.length > 0 && (
          <button type="button" className="btn primary" onClick={() => onRestart(wrongWords)}>Luyện lại {wrongWords.length} từ sai</button>
        )}
        <button type="button" className={`btn ${wrongWords.length ? 'ghost' : 'primary'}`} onClick={() => onRestart()}>Lượt mới</button>
      </div>
    </div>
  )
}
