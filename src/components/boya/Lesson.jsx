import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Py, Tabs } from '../ui'
import StrokeGuide from '../StrokeGuide'
import { HeadArt } from '../HeadArt'
import { useStored } from '../../lib/storage'
import { activitiesOf, useBoyaProgress } from '../../lib/boyaProgress'
import { sample, shuffle } from '../../lib/pinyin'
import { hasHan, markTone, randTone, splitRole } from '../../lib/boya'
import { playText, playWord, playSyl, playFourTones, playSequence, stopAudio, setPlaybackRate, sylAvailable } from '../../lib/boyaAudio'
import { Play } from './Play'
import { Quiz } from './Quiz'
import { MatchGame, DialogOrder, QuickEar } from './Games'

const TABS = [
  { value: 'dialog', label: 'Bài khóa' },
  { value: 'vocab', label: 'Từ mới' },
  { value: 'grammar', label: 'Ngữ pháp' },
  { value: 'sounds', label: 'Ngữ âm' },
  { value: 'subs', label: 'Thay thế' },
  { value: 'sets', label: 'Bài tập' },
  { value: 'games', label: 'Trò chơi' },
  { value: 'write', label: 'Luyện viết' },
]

export default function Lesson({ L, meta, prev, next }) {
  const [tab, setTab] = useStored(`boyaTab${L.n}`, 'dialog')
  const [prog, mark] = useBoyaProgress()
  const key = `L${L.n}`
  const mine = prog[key] || {}
  const acts = activitiesOf(L)
  const done = acts.filter((a) => mine[a]).length
  const finish = (id) => (score, total) => mark(key, id, total ? `${score}/${total}` : true)
  useEffect(() => () => stopAudio(), [])

  const tabs = TABS.filter((t) => t.value !== 'subs' || L.subs.length).filter((t) => t.value !== 'sounds' || L.sounds)

  return (
    <div className="page by-lesson">
      <header className="page-head level-head">
        <HeadArt hz={meta.zh[0]} />
        <div>
          <p className="eyebrow">
            <Link to="/giao-trinh" className="linkish">Giáo trình Boya</Link> · Bài {L.n} · Đơn nguyên {Math.ceil(L.n / 5)} · sách trang {meta.page}
          </p>
          <h1 className="hz by-title" lang="zh">{meta.zh}</h1>
          <p className="lede">{meta.vi}</p>
          <p className="muted small">{L.goal}</p>
        </div>
        <div className="by-progress-box">
          <div className="progress" aria-hidden="true"><span style={{ width: `${(done / acts.length) * 100}%` }} /></div>
          <span className="small muted tabular">Đã hoàn thành {done}/{acts.length} hoạt động</span>
        </div>
      </header>

      <Tabs tabs={tabs} value={tabs.some((t) => t.value === tab) ? tab : 'dialog'} onChange={(v) => { stopAudio(); setTab(v) }} id="boya-tabs" />

      {tab === 'dialog' && <DialogTab L={L} mine={mine} finish={finish} />}
      {tab === 'vocab' && <VocabTab L={L} finish={finish} />}
      {tab === 'grammar' && <GrammarTab L={L} />}
      {tab === 'sounds' && L.sounds && <SoundsTab L={L} finish={finish} />}
      {tab === 'subs' && <SubsTab L={L} />}
      {tab === 'sets' && <SetsTab L={L} mine={mine} finish={finish} />}
      {tab === 'games' && <GamesTab L={L} mine={mine} finish={finish} />}
      {tab === 'write' && <WriteTab L={L} />}

      <nav className="pager" aria-label="Chuyển bài">
        {prev ? <Link to={prev.to} className="btn ghost">← {prev.label}</Link> : <span />}
        {next && <Link to={next.to} className="btn ghost">{next.label} →</Link>}
      </nav>
    </div>
  )
}

// ---------------- Bài khóa ----------------
function DialogTab({ L, mine, finish }) {
  const [showPy, setShowPy] = useStored('boyaPy', true)
  const [showVi, setShowVi] = useStored('boyaVi', true)
  const [speed, setSpeed] = useStored('boyaSpeed', 1)
  useEffect(() => setPlaybackRate(speed), [speed])
  return (
    <div className="stack">
      <div className="toolbar by-toolbar">
        <div className="chips">
          <label className="check"><input type="checkbox" checked={showPy} onChange={(e) => setShowPy(e.target.checked)} /><span>Pinyin</span></label>
          <label className="check"><input type="checkbox" checked={showVi} onChange={(e) => setShowVi(e.target.checked)} /><span>Nghĩa tiếng Việt</span></label>
        </div>
        <div className="chips" role="group" aria-label="Tốc độ đọc">
          {[0.75, 1].map((s) => (
            <button key={s} type="button" className={speed === s ? 'chip active' : 'chip'} onClick={() => setSpeed(s)}>{s === 1 ? 'Tốc độ thường' : 'Chậm ×0.75'}</button>
          ))}
        </div>
      </div>
      {L.dialogs.map((d, k) => (
        <Dialog key={k} d={d} k={k} showPy={showPy} showVi={showVi} done={mine[`dlg${k}`]} onDone={finish(`dlg${k}`)} />
      ))}
      <p className="muted small by-credit">
        Âm thanh hội thoại: giọng đọc tổng hợp (mỗi nhân vật một giọng), không phải file nghe gốc của sách. Từ vựng và âm tiết dùng bản ghi giọng người thật của dự án Audio-CMN (CC BY-SA 4.0).
      </p>
    </div>
  )
}

function Dialog({ d, k, showPy, showVi, done, onDone }) {
  const [cur, setCur] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const [role, setRole] = useState(null)
  const [waiting, setWaiting] = useState(false)
  const [quiz, setQuiz] = useState(false)
  const resume = useRef(null)
  const run = useRef(0)
  const speakers = [...new Set(d.lines.map((l) => l[0]))]

  useEffect(() => () => { run.current++; stopAudio() }, [])

  const stop = () => {
    run.current++
    stopAudio()
    setPlaying(false)
    setWaiting(false)
    setCur(-1)
    resume.current?.()
  }
  const playAll = async () => {
    stop()
    setRole(null)
    const my = ++run.current
    setPlaying(true)
    await playSequence(d.lines.map(([who, text]) => ({ who, text })), (i) => my === run.current && setCur(i))
    if (my === run.current) {
      setPlaying(false)
      setCur(-1)
    }
  }
  // Nhập vai: đến câu của vai mình thì dừng, người học tự nói rồi bấm để nghe câu mẫu
  const rolePlay = async (r) => {
    stop()
    setRole(r)
    const my = ++run.current
    setPlaying(true)
    for (let i = 0; i < d.lines.length; i++) {
      if (my !== run.current) return
      setCur(i)
      const [who, text] = d.lines[i]
      if (who === r) {
        setWaiting(true)
        await new Promise((res) => (resume.current = res))
        if (my !== run.current) return
        setWaiting(false)
      }
      const ok = await playText(text, who)
      if (!ok || my !== run.current) return
      await new Promise((res) => setTimeout(res, 300))
    }
    if (my === run.current) {
      setPlaying(false)
      setCur(-1)
      setRole(null)
    }
  }

  return (
    <article className="panel by-dialog">
      <header className="by-dialog-head">
        <div>
          <p className="eyebrow">Hội thoại {k + 1}{done ? ' · ✓ đã làm bài hiểu' : ''}</p>
          <p className="muted small">{d.scene}</p>
        </div>
        <div className="row">
          {playing ? (
            <button type="button" className="btn" onClick={stop}>■ Dừng</button>
          ) : (
            <button type="button" className="btn primary" onClick={playAll}>▶ Nghe cả đoạn</button>
          )}
        </div>
      </header>
      <div className="by-roles">
        <span className="small muted">Nhập vai:</span>
        {speakers.map((s) => (
          <button key={s} type="button" className={role === s ? 'chip active' : 'chip'} onClick={() => (role === s ? stop() : rolePlay(s))}>
            <span className="hz" lang="zh">{s}</span>
          </button>
        ))}
      </div>
      <ol className="by-lines">
        {d.lines.map(([who, zh, py, vi], i) => {
          const hidden = role === who && waiting && cur === i
          return (
            <li key={i} className={`by-line ${cur === i ? 'cur' : ''} ${role === who ? 'mine' : ''}`}>
              <span className="by-who hz" lang="zh">{who}</span>
              <div className="by-line-body">
                {hidden ? (
                  <div className="by-turn">
                    <p><strong>Đến lượt bạn!</strong> Hãy nói câu này bằng tiếng Trung:</p>
                    <p className="by-turn-vi">{vi}</p>
                    <button type="button" className="btn primary" onClick={() => resume.current?.()}>Nghe câu mẫu & tiếp tục</button>
                  </div>
                ) : (
                  <>
                    <button type="button" className="by-zh hz" lang="zh" onClick={() => { stop(); playText(zh, who) }} title="Bấm để nghe">
                      {zh}
                    </button>
                    {showPy && <Py text={py} className="by-py" />}
                    {showVi && <span className="by-vi">{vi}</span>}
                  </>
                )}
              </div>
            </li>
          )
        })}
      </ol>
      {d.questions?.length > 0 && (
        <div className="by-qa">
          <button type="button" className="btn ghost" onClick={() => setQuiz((q) => !q)}>
            {quiz ? 'Ẩn câu hỏi' : `Kiểm tra hiểu bài (${d.questions.length} câu)`}
          </button>
          {quiz && (
            <Quiz
              keepOrder
              label={`Hiểu hội thoại ${k + 1}`}
              items={d.questions.map((q) => ({ type: 'mcq', ...q, sub: hasHan(q.q) ? q.vi : undefined, qPlay: hasHan(q.q), say: q.options[q.answer] }))}
              onFinish={onDone}
            />
          )}
        </div>
      )}
    </article>
  )
}

// ---------------- Từ mới ----------------
function VocabTab({ L, finish }) {
  const [showHv, setShowHv] = useStored('showHv', true)
  const [cur, setCur] = useState(-1)
  const [quiz, setQuiz] = useState(false)
  useEffect(() => () => stopAudio(), [])
  const playAll = async () => {
    stopAudio()
    for (let i = 0; i < L.vocab.length; i++) {
      setCur(i)
      const ok = await playWord(L.vocab[i][0])
      if (!ok) break
      await new Promise((r) => setTimeout(r, 500))
    }
    setCur(-1)
  }
  const items = useMemo(
    () =>
      sample(L.vocab, Math.min(8, L.vocab.length)).map((w) => {
        const others = sample(L.vocab.filter((x) => x[4] !== w[4]), 3).map((x) => x[4])
        const options = shuffle([w[4], ...others])
        return { type: 'listen', prompt: 'Nghe từ và chọn nghĩa đúng', play: () => playWord(w[0]), options, answer: options.indexOf(w[4]), fixed: true, reveal: { text: w[0], py: w[1], vi: `${w[4]} · Hán Việt: ${w[3]}` } }
      }),
    [L],
  )
  return (
    <div className="stack">
      <div className="toolbar">
        <div className="row">
          <button type="button" className="btn primary" onClick={playAll}>▶ Nghe lần lượt</button>
          <button type="button" className="btn ghost" onClick={() => { stopAudio(); setCur(-1) }}>■ Dừng</button>
          <button type="button" className="btn ghost" onClick={() => setQuiz((q) => !q)}>{quiz ? 'Ẩn bài nghe' : '🎧 Nghe chọn nghĩa'}</button>
        </div>
        <label className="check"><input type="checkbox" checked={showHv} onChange={(e) => setShowHv(e.target.checked)} /><span>Hán Việt</span></label>
      </div>
      {quiz && <Quiz items={items} label="Nghe chọn nghĩa" onFinish={finish('vocab')} />}
      <div className="word-grid">
        {L.vocab.map(([hz, py, pos, hv, vi], i) => (
          <button key={hz + i} type="button" className={`word by-word-card ${cur === i ? 'cur' : ''}`} onClick={() => playWord(hz)} title="Bấm để nghe">
            <span className={`word-hz hz ${hz.length > 2 ? 'long' : ''}`} lang="zh">{hz}</span>
            <Py text={py} />
            {pos && <span className="by-pos">{pos}</span>}
            <span className="word-vi">{vi}</span>
            {showHv && hv && <span className="word-hv">{hv}</span>}
          </button>
        ))}
      </div>
      {L.names.length > 0 && (
        <section>
          <h3>Danh từ riêng</h3>
          <div className="word-grid">
            {L.names.map(([hz, py, vi]) => (
              <button key={hz} type="button" className="word by-word-card" onClick={() => playWord(hz)}>
                <span className={`word-hz hz ${hz.length > 2 ? 'long' : ''}`} lang="zh">{hz}</span>
                <Py text={py} />
                <span className="word-vi">{vi}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

// ---------------- Ngữ pháp ----------------
// Trình bày giống sách: ● câu trích từ bài khóa, ▲ giải thích, (1)(2)… các thể, ví dụ đánh số ①②… liên tục.
const CIRCLED = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫'

function ExLine({ zh, py, vi, who, eq }) {
  return (
    <div className="ex-line">
      <div className="ex-main">
        {who && <span className="ex-who">{who}：</span>}
        <span className="hz ex-zh" lang="zh">{zh}</span>
        <Play text={zh} who={who} small />
        {eq && <span className="ex-eq">(= <span className="hz" lang="zh">{eq}</span>)</span>}
      </div>
      <span className="ex-py">{py}</span>
      <span className="ex-vi">{vi}</span>
    </div>
  )
}

function Examples({ ex, start = 0, numbered = true }) {
  return (
    <ol className="examples by-ex">
      {ex.map((e, i) => {
        const key = Array.isArray(e) ? e[0] : (e.ab?.[0][1] ?? e.from[0])
        return (
          <li key={key}>
            {numbered && <span className="ex-n" aria-hidden="true">{CIRCLED[start + i]}</span>}
            <div className="ex-body">
              {Array.isArray(e) && <ExLine zh={e[0]} py={e[1]} vi={e[2]} />}
              {e.ab && e.ab.map(([who, zh, py, vi, eq]) => <ExLine key={who + zh} who={who} zh={zh} py={py} vi={vi} eq={eq} />)}
              {e.from && (
                <div className="ex-transform">
                  <ExLine zh={e.from[0]} py={e.from[1]} vi={e.from[2]} />
                  <span className="ex-arrow" aria-label="thành">→</span>
                  <ExLine zh={e.to[0]} py={e.to[1]} vi={e.to[2]} />
                </div>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

function GramPoint({ g, mark, notes }) {
  let n = 0
  return (
    <article className={`gram${notes ? ' by-note' : ''}`}>
      <header>
        <span className="gram-n">{mark}</span>
        <h3><span className="hz" lang="zh">{g.zh}</span>{g.title && <span className="gram-vi">{g.title}</span>}</h3>
      </header>
      {g.key && (
        <div className="gram-key">
          {g.key.map(([zh, py, vi]) => <ExLine key={zh} zh={zh} py={py} vi={vi} />)}
        </div>
      )}
      {g.pattern && <p className="gram-pattern hz-mix">{g.pattern}</p>}
      {(g.note || g.body) && <p className="gram-note">{g.note || g.body}</p>}
      {g.parts?.map((p, i) => {
        const start = n
        n += p.ex.length
        return (
          <div key={p.zh} className="gram-part">
            <p className="gram-part-h"><span>({i + 1})</span> <span className="hz-mix" lang="zh">{p.zh}</span>{p.vi && <span className="gram-part-vi">{p.vi}</span>}</p>
            <Examples ex={p.ex} start={start} />
          </div>
        )
      })}
      {g.ex?.length > 0 && (
        <>
          {g.exLabel && <p className="gram-ex-label">{g.exLabel}</p>}
          <Examples ex={g.ex} start={n} numbered={!g.exLabel} />
        </>
      )}
      {g.tip && <p className="gram-tip"><strong>Ghi chú thêm (ngoài sách):</strong> {g.tip}</p>}
    </article>
  )
}

function GrammarTab({ L }) {
  return (
    <div className="grammar-list">
      {L.notes.length > 0 && <h3 className="by-gram-h">注释 · Chú thích</h3>}
      {L.notes.map((g) => <GramPoint key={g.zh} g={g} mark="注" notes />)}
      {L.grammar.length > 0 && <h3 className="by-gram-h">语言点 · Điểm ngữ pháp</h3>}
      {L.grammar.map((g, i) => <GramPoint key={g.zh} g={g} mark={i + 1} />)}
      {L.summary && (
        <article className="gram">
          <header><span className="gram-n">∑</span><h3><span className="hz" lang="zh">单元语言点小结</span><span className="gram-vi">Tổng kết điểm ngữ pháp</span></h3></header>
          <div className="table-wrap">
            <table className="by-table">
              <thead><tr><th>Điểm ngữ pháp <span lang="zh">语言点</span></th><th>Câu ví dụ <span lang="zh">例句</span></th><th>Bài <span lang="zh">课号</span></th></tr></thead>
              <tbody>
                {L.summary.map(([zh, vi, ex, n], i) => (
                  <tr key={zh}>
                    <td>{i + 1}. <span className="hz" lang="zh">{zh}</span> <span className="muted small">{vi}</span></td>
                    <td><span className="hz" lang="zh">{ex}</span> <Play text={ex} small /></td>
                    <td><Link className="linkish" to={`/giao-trinh/bai/${n}`}>Bài {n}</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      )}
    </div>
  )
}

// ---------------- Ngữ âm của bài ----------------
function SoundsTab({ L, finish }) {
  const { table, words } = L.sounds
  const [quiz, setQuiz] = useState(null)
  const sylls = table ? table.cells.flat().filter(Boolean) : []
  const pyItems = useMemo(
    () =>
      shuffle(words).slice(0, 8).map((w) => {
        const opts = shuffle([w[0], ...sample(words.filter((x) => x[0] !== w[0]), 3).map((x) => x[0])])
        return { type: 'listen', prompt: 'Nghe và chọn phiên âm đúng', play: () => playWord(w[1]), options: opts, answer: opts.indexOf(w[0]), fixed: true, reveal: { text: w[1], py: w[0], vi: w[2] } }
      }),
    [words],
  )
  const toneItems = useMemo(
    () =>
      sample(sylls, Math.min(8, sylls.length)).map((s) => {
        const t = randTone()
        return { type: 'listen', prompt: 'Nghe và chọn thanh điệu', play: () => playSyl(s, t), options: [1, 2, 3, 4].map((x) => markTone(s, x)), answer: t - 1, fixed: true, big: true, grid: true, reveal: { py: markTone(s, t) } }
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [L],
  )
  return (
    <div className="stack">
      {table && (
        <section className="panel">
          <h3>Đọc thành tiếng</h3>
          <p className="muted small">Bấm vào ô để nghe lần lượt 4 thanh (bản ghi giọng người thật).</p>
          <div className="table-wrap">
            <table className="by-table by-syl-table">
              <thead><tr><th />{table.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
              <tbody>
                {table.rows.map((r, i) => (
                  <tr key={r}>
                    <th>{r}</th>
                    {table.cells[i].map((s, j) => (
                      <td key={j}>
                        {s && (sylAvailable(s, 1) || sylAvailable(s, 2) || sylAvailable(s, 3) || sylAvailable(s, 4)) ? (
                          <button type="button" className="by-syl" onClick={() => playFourTones(s)}>{s}</button>
                        ) : s ? <span className="muted">{s}</span> : null}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      <section className="panel">
        <h3>Từ luyện đọc</h3>
        <div className="by-chipwords">
          {words.map(([py, hz, vi]) => (
            <button key={hz} type="button" className="by-chipword" onClick={() => playWord(hz)}>
              <Py text={py} />
              <span className="hz" lang="zh">{hz}</span>
              <span className="small muted">{vi}</span>
            </button>
          ))}
        </div>
      </section>
      <div className="row">
        <button type="button" className={quiz === 'py' ? 'btn primary' : 'btn ghost'} onClick={() => setQuiz(quiz === 'py' ? null : 'py')}>🎧 Nghe chọn phiên âm</button>
        {sylls.length > 0 && <button type="button" className={quiz === 'tone' ? 'btn primary' : 'btn ghost'} onClick={() => setQuiz(quiz === 'tone' ? null : 'tone')}>🎵 Nghe đoán thanh điệu</button>}
      </div>
      {quiz === 'py' && <Quiz items={pyItems} label="Nghe chọn phiên âm" onFinish={finish('sounds')} />}
      {quiz === 'tone' && <Quiz items={toneItems} label="Nghe đoán thanh điệu" onFinish={finish('sounds')} />}
    </div>
  )
}

// ---------------- Luyện thay thế ----------------
function SubsTab({ L }) {
  return (
    <div className="stack">
      <p className="muted small">Bấm vào từng phương án để thay vào chỗ tô màu và nghe cả câu. Đọc to theo sau mỗi lần nghe.</p>
      {L.subs.map((s, k) => <Sub key={k} s={s} n={k + 1} />)}
    </div>
  )
}

function Sub({ s, n }) {
  const [row, setRow] = useState(0)
  const [cur, setCur] = useState(-1)
  const lines = s.lines.map((l) => splitRole(l))
  const fill = (r) => lines.map(({ who, text }) => ({ who, text: text.replace(/\{(\d)\}/g, (_, i) => s.rows[r][+i]) }))
  const go = (r) => {
    setRow(r)
    stopAudio()
    playSequence(fill(r), setCur, 250)
  }
  return (
    <article className="panel by-sub">
      <p className="eyebrow">Mẫu {n}</p>
      <div className="by-sub-lines">
        {lines.map(({ who, text }, i) => (
          <p key={i} className={`hz by-sub-line ${cur === i ? 'cur' : ''}`} lang="zh">
            {who && <span className="by-who">{who}</span>}
            {text.split(/(\{\d\})/).map((p, j) => {
              const m = p.match(/^\{(\d)\}$/)
              return m ? <mark key={j} className="by-slotfill">{s.rows[row][+m[1]]}</mark> : <span key={j}>{p}</span>
            })}
          </p>
        ))}
      </div>
      <div className="chips">
        {s.rows.map((r, i) => (
          <button key={i} type="button" className={row === i ? 'chip active' : 'chip'} onClick={() => go(i)}>
            <span className="hz" lang="zh">{r.filter((x, j) => r.indexOf(x) === j).join(' · ')}</span>
          </button>
        ))}
      </div>
    </article>
  )
}

// ---------------- Bài tập ----------------
const SET_ICON = { fill: '✎', order: '⇄', mcq: '☑', place: '⌖' }

function SetsTab({ L, mine, finish }) {
  const [open, setOpen] = useState(null)
  const set = L.sets.find((s) => s.id === open)
  return (
    <div className="stack">
      <div className="by-sets">
        {L.sets.map((s, k) => {
          const res = mine[`set:${s.id}`]
          return (
            <button key={s.id} type="button" className={`by-set ${open === s.id ? 'active' : ''}`} onClick={() => setOpen(open === s.id ? null : s.id)}>
              <span className="by-set-icon" aria-hidden="true">{SET_ICON[s.type]}</span>
              <span className="by-set-title">{k + 1}. {s.title}</span>
              <span className="small muted">{s.items.length} câu{res ? ` · lần gần nhất ${res === true ? '✓' : res}` : ''}</span>
            </button>
          )
        })}
      </div>
      {set && (
        <Quiz
          key={set.id}
          label={set.title}
          items={set.items.map((it) => ({ type: set.type, typeLabel: set.title, ...it }))}
          onFinish={finish(`set:${set.id}`)}
          aside={set.map && L.map ? () => <CampusMap map={L.map} /> : undefined}
        />
      )}
    </div>
  )
}

// Sơ đồ khuôn viên cho bài 4
function CampusMap({ map }) {
  const box = (x, y, name) => (
    <g key={name} className="by-map-b" onClick={() => playWord(name)} role="button" tabIndex={0}>
      <rect x={x} y={y} width="110" height="62" rx="10" />
      <text x={x + 55} y={y + 38} textAnchor="middle" lang="zh">{name}</text>
    </g>
  )
  return (
    <figure className="by-map">
      <svg viewBox="0 0 300 220" role="img" aria-label="Sơ đồ khuôn viên trường">
        <g className="by-map-n">
          <path d="M150 8 l8 18 h-16z" />
          <text x="150" y="40" textAnchor="middle" lang="zh">北</text>
        </g>
        {box(20, 56, map.nw)}
        {box(170, 56, map.ne)}
        {box(20, 146, map.sw)}
        {box(170, 146, map.se)}
      </svg>
      <figcaption className="small muted">Phía trên là hướng bắc (北). Bấm vào tòa nhà để nghe tên.</figcaption>
    </figure>
  )
}

// ---------------- Trò chơi ----------------
function GamesTab({ L, mine, finish }) {
  const [game, setGame] = useState('match')
  const games = [
    ['match', 'Ghép cặp'],
    ['order', 'Sắp xếp hội thoại'],
    ['ear', 'Nghe nhanh'],
  ]
  return (
    <div className="stack">
      <div className="chips">
        {games.map(([g, label]) => (
          <button key={g} type="button" className={game === g ? 'chip active' : 'chip'} onClick={() => { stopAudio(); setGame(g) }}>
            {label}{mine[g] ? ' ✓' : ''}
          </button>
        ))}
      </div>
      {game === 'match' && <MatchGame vocab={L.vocab} onFinish={finish('match')} />}
      {game === 'order' && <DialogOrder dialogs={L.dialogs} onFinish={finish('order')} />}
      {game === 'ear' && <QuickEar vocab={L.vocab} onFinish={finish('ear')} />}
    </div>
  )
}

// ---------------- Luyện viết ----------------
function WriteTab({ L }) {
  const chars = [...L.write]
  const [char, setChar] = useState(chars[0])
  return (
    <div className="stack">
      <div className="chips by-write-chips">
        {chars.map((c) => (
          <button key={c} type="button" className={char === c ? 'chip hz active' : 'chip hz'} onClick={() => setChar(c)} lang="zh">{c}</button>
        ))}
      </div>
      <p className="muted small">Các chữ trong phần “Tập viết chữ Hán theo mẫu” của bài. Xem thứ tự nét, rồi tự viết ở chế độ luyện.</p>
      <StrokeGuide char={char} onCharChange={setChar} />
    </div>
  )
}
