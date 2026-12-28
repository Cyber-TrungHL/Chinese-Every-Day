import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon, Py, Tabs } from '../ui'
import StrokeGuide from '../StrokeGuide'
import { HeadArt } from '../HeadArt'
import { useStored } from '../../lib/storage'
import { bookDone, bookProgress, extraActs, extraSets, useBoyaProgress } from '../../lib/boyaProgress'
import { sample, shuffle } from '../../lib/pinyin'
import { choicePair, hasHan, isChoiceDictation, markTone, plainSyllable, randTone, splitRole, splitSpeaker, toneOf } from '../../lib/boya'
import { playText, playWord, playSyl, playFourTones, playSequence, stopAudio, setPlaybackRate, sylAvailable } from '../../lib/boyaAudio'
import { Play } from './Play'
import { Quiz } from './Quiz'
import { MatchGame, DialogOrder, QuickEar } from './Games'
import LessonJump from './LessonJump'

// Các tab theo thứ tự một bài trong sách: 课文 → 生词 → 注释/语言点 → 课堂练习, cộng phần mở rộng của trang web
const TABS = [
  { value: 'dialog', label: 'Bài khóa' },
  { value: 'vocab', label: 'Từ mới' },
  { value: 'grammar', label: 'Ngữ pháp' },
  { value: 'book', label: 'Bài tập' },
  { value: 'more', label: 'Bài tập mở rộng' },
]
// Tab của bản cũ (trước khi gộp theo sách) → tab mới
const OLD_TAB = { sounds: 'book', subs: 'book', sets: 'book', write: 'book', games: 'more' }

export default function Lesson({ L, meta, prev, next }) {
  const [stored, setTab] = useStored(`boyaTab${L.n}`, 'dialog')
  const tab = TABS.some((t) => t.value === stored) ? stored : OLD_TAB[stored] || 'dialog'
  const [prog, mark] = useBoyaProgress()
  const key = `L${L.n}`
  const mine = prog[key] || {}
  const [bDone, bTotal] = bookProgress(L, mine)
  const extras = extraActs(L)
  const xDone = extras.filter((a) => mine[a]).length
  const finish = (id) => (score, total) => mark(key, id, total ? `${score}/${total}` : true)
  const toggle = (id) => mark(key, id, !mine[id])
  const go = (v) => {
    stopAudio()
    setTab(v)
  }
  useEffect(() => () => stopAudio(), [])

  return (
    <div className="page by-lesson">
      <LessonJump cur={L.n} />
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
          <div className="progress" aria-hidden="true"><span style={{ width: `${bTotal ? (bDone / bTotal) * 100 : 0}%` }} /></div>
          <span className="small tabular">Bài tập trong sách: {bDone}/{bTotal} mục</span>
          <span className="small muted tabular">Bài tập mở rộng: {xDone}/{extras.length}</span>
        </div>
      </header>

      <Tabs tabs={TABS} value={tab} onChange={go} id="boya-tabs" />

      {tab === 'dialog' && <DialogTab L={L} mine={mine} finish={finish} />}
      {tab === 'vocab' && <VocabTab L={L} />}
      {tab === 'grammar' && <GrammarTab L={L} />}
      {tab === 'book' && <BookTab L={L} mine={mine} finish={finish} toggle={toggle} goMore={() => go('more')} />}
      {tab === 'more' && <MoreTab L={L} mine={mine} finish={finish} />}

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
          <p className="eyebrow">Hội thoại {k + 1}{done ? ' · ✓ đã làm câu hỏi hiểu bài' : ''}</p>
          <p className="muted small">{d.scene}</p>
        </div>
        <div className="row">
          {playing ? (
            <button type="button" className="btn" onClick={stop}><Icon name="stop" /> Dừng</button>
          ) : (
            <button type="button" className="btn primary" onClick={playAll}><Icon name="play" /> Nghe cả đoạn</button>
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
            {quiz ? 'Ẩn câu hỏi' : `Câu hỏi hiểu bài · mở rộng (${d.questions.length} câu)`}
          </button>
          {quiz && (
            <Quiz
              keepOrder
              label={`Câu hỏi hiểu bài · hội thoại ${k + 1} (mở rộng)`}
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
// Từ mới kèm câu ví dụ (ví dụ do trang web soạn, chỉ dùng từ đã học)
function VocabExList({ rows, ex, cur, showHv }) {
  return (
    <div className="by-vlist">
      {rows.map(([hz, py, pos, hv, vi], i) => (
        <div key={hz + i} className={`by-vrow ${cur === i ? 'cur' : ''}`}>
          <button type="button" className="by-vrow-word" onClick={() => playWord(hz)} title="Bấm để nghe">
            <span className="hz" lang="zh">{hz}</span>
            <Py text={py} />
          </button>
          <div className="by-vrow-body">
            <p className="by-vrow-meta">
              {pos && <span className="by-pos">{pos}</span>} <span>{vi}</span>
              {showHv && hv && <span className="word-hv"> · {hv}</span>}
            </p>
            {(ex[hz] || []).map(([zh, epy, evi]) => <ExLine key={zh} zh={zh} py={epy} vi={evi} />)}
          </div>
        </div>
      ))}
    </div>
  )
}

function VocabTab({ L }) {
  const [showHv, setShowHv] = useStored('showHv', true)
  const hasEx = Object.keys(L.vocabEx || {}).length > 0
  const [showEx, setShowEx] = useStored('boyaVocabEx', false)
  const [cur, setCur] = useState(-1)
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
  return (
    <div className="stack">
      <div className="toolbar">
        <div className="row">
          <button type="button" className="btn primary" onClick={playAll}><Icon name="play" /> Nghe lần lượt</button>
          <button type="button" className="btn ghost" onClick={() => { stopAudio(); setCur(-1) }}><Icon name="stop" /> Dừng</button>
        </div>
        <div className="row">
          {hasEx && <label className="check"><input type="checkbox" checked={showEx} onChange={(e) => setShowEx(e.target.checked)} /><span>Xem ví dụ (ngoài sách)</span></label>}
          <label className="check"><input type="checkbox" checked={showHv} onChange={(e) => setShowHv(e.target.checked)} /><span>Hán Việt</span></label>
        </div>
      </div>
      {hasEx && showEx ? (
        <VocabExList rows={[...L.vocab, ...L.names.map(([hz, py, vi]) => [hz, py, '', '', vi])]} ex={L.vocabEx} cur={cur} showHv={showHv} />
      ) : (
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
      )}
      {L.names.length > 0 && !(hasEx && showEx) && (
        <section>
          <h2 className="h3"><span className="hz" lang="zh">专有名词</span> · Danh từ riêng</h2>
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
        <h2 className="h3"><span className="hz" lang="zh">{g.zh}</span>{g.title && <span className="gram-vi">{g.title}</span>}</h2>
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
      {g.more?.length > 0 && (
        <details className="gram-more">
          <summary>
            Ví dụ thêm <span className="muted small">· {g.more.length} câu</span> <span className="by-ext-tag">Ngoài sách</span>
          </summary>
          <Examples ex={g.more} numbered={false} />
        </details>
      )}
    </article>
  )
}

function GrammarTab({ L }) {
  return (
    <div className="grammar-list">
      {L.notes.length > 0 && <h2 className="h3 by-gram-h">注释 · Chú thích</h2>}
      {L.notes.map((g) => <GramPoint key={g.zh} g={g} mark="注" notes />)}
      {L.grammar.length > 0 && <h2 className="h3 by-gram-h">语言点 · Điểm ngữ pháp</h2>}
      {L.grammar.map((g, i) => <GramPoint key={g.zh} g={g} mark={i + 1} />)}
      {L.summary && (
        <article className="gram">
          <header><span className="gram-n">∑</span><h2 className="h3"><span className="hz" lang="zh">单元语言点小结</span><span className="gram-vi">Tổng kết điểm ngữ pháp</span></h2></header>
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

// ================= Bài tập trong sách (课堂练习) =================
// Giữ đúng thứ tự, số mục (一、二、三…) và số trang của sách để người học biết mình đang ở đâu trong sách.
function BookTab({ L, mine, finish, toggle, goMore }) {
  const book = L.book || []
  const [open, setOpen] = useState(() => (book.find((b) => !bookDone(b, mine)) || book[0])?.n)
  const [bDone, bTotal] = bookProgress(L, mine)
  if (!book.length) return <p className="muted">Bài này chưa có bài tập.</p>
  const pick = (n) => {
    setOpen(n)
    requestAnimationFrame(() => document.getElementById(`bt-${L.n}-${n}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }
  return (
    <div className="stack by-book">
      <section className="panel by-book-head">
        <div>
          <p className="eyebrow"><span lang="zh">课堂练习</span> · Bài tập trong sách · trang {book[0].page}–{book.at(-1).page}</p>
          <p className="small muted">
            Các mục giữ đúng thứ tự và số mục như trong sách. Phần luyện thêm do trang web soạn nằm ở tab “Bài tập mở rộng”.
          </p>
        </div>
        <div className="by-book-toc" role="list" aria-label="Các mục bài tập">
          {book.map((b) => {
            const done = bookDone(b, mine)
            return (
              <button key={b.n} type="button" role="listitem" className={`by-toc-n ${open === b.n ? 'active' : ''} ${done ? 'done' : ''}`} onClick={() => pick(b.n)} title={`${b.n}、${b.vi}${done ? ' · đã làm' : ''}`}>
                <span className="hz" lang="zh">{b.n}</span>
                {done && <span className="by-toc-tick" aria-label="đã làm">✓</span>}
              </button>
            )
          })}
          <span className="small tabular by-toc-count">Đã làm {bDone}/{bTotal} mục</span>
        </div>
      </section>
      {book.map((b) => (
        <BookSection key={b.n} L={L} b={b} mine={mine} open={open === b.n} onOpen={() => setOpen(open === b.n ? null : b.n)} finish={finish} toggle={toggle} goMore={goMore} />
      ))}
    </div>
  )
}

function BookSection({ L, b, mine, open, onOpen, finish, toggle, goMore }) {
  const done = bookDone(b, mine)
  const scores = (b.sets || []).map((id) => mine[`set:${id}`]).filter((r) => typeof r === 'string')
  return (
    <article className={`panel by-bsec ${open ? 'open' : ''} ${done ? 'done' : ''}`} id={`bt-${L.n}-${b.n}`}>
      <button type="button" className="by-bsec-head" onClick={onOpen} aria-expanded={open}>
        <span className="by-bsec-n hz" lang="zh">{b.n}</span>
        <span className="by-bsec-title">
          <span className="hz" lang="zh">{b.zh}</span>
          <span className="by-bsec-vi">{b.vi}</span>
        </span>
        <span className="by-bsec-meta small">
          <span className="muted">tr. {b.page}</span>
          {done && <span className="by-done">✓ {scores.length ? scores.join(' · ') : 'Đã làm'}</span>}
          <span className="by-caret" aria-hidden="true">{open ? '▴' : '▾'}</span>
        </span>
      </button>
      {open && (
        <div className="by-bsec-body">
          {b.example && <p className="by-example hz" lang="zh">{b.example}</p>}
          {b.needsAudio && <OriginalAudio />}
          {b.parts?.map((p) => (
            <section key={p.zh} className="by-bpart">
              <h3 className="h4"><span className="hz" lang="zh">{p.zh}</span> · {p.vi}</h3>
              {p.needsAudio && <OriginalAudio />}
              {p.kind === 'read' && <ReadAloud sounds={p.table || p.words || p.sentences ? p : L.sounds} />}
              {p.kind === 'dictation' && <Dictation lines={p.lines} goMore={goMore} />}
              {p.kind === 'speak' && <Speak b={p} map={L.map} />}
            </section>
          ))}
          {b.kind === 'subs' && <SubsList subs={L.subs} />}
          {b.kind === 'speak' && <Speak b={b} map={L.map} />}
          {b.note && <p className="small muted">{b.note}</p>}
          {b.kind === 'write' && <WriteBlock chars={L.write} />}
          {b.sets?.map((id, k) => (
            <BookSet key={id} set={L.sets.find((s) => s.id === id)} b={b} k={k} multi={b.sets.length > 1} res={mine[`set:${id}`]} onFinish={finish(`set:${id}`)} map={L.map} />
          ))}
          {!b.sets?.length && (
            <div className="row">
              <button type="button" className={done ? 'btn ghost' : 'btn primary'} onClick={() => toggle(`b:${b.n}`)}>
                {done ? <><Icon name="undo" /> Bỏ đánh dấu</> : <><Icon name="check" /> Đánh dấu đã làm xong mục này</>}
              </button>
            </div>
          )}
        </div>
      )}
    </article>
  )
}

// Một bộ câu của mục trong sách, làm trực tuyến theo đúng thứ tự câu của sách
function BookSet({ set, b, k, multi, res, onFinish, map }) {
  const [on, setOn] = useState(false)
  const items = useMemo(
    () => set.items.map((it) => ({ type: set.type, ...it, typeLabel: `${b.n}、${b.vi}${multi ? ` (${k + 1})` : ''}${it.group ? ` · ${it.group}` : ''}` })),
    [set, b, k, multi],
  )
  return (
    <div className="by-bset">
      <div className="by-bset-head">
        <span className="by-bset-title">{multi ? `${k + 1}. ` : ''}{set.title}</span>
        <span className="small muted">{set.items.length} câu{res ? ` · lần gần nhất ${res === true ? '✓' : res}` : ''}</span>
        <button type="button" className={on ? 'btn ghost' : 'btn primary'} onClick={() => setOn((v) => !v)}>
          {on ? 'Đóng' : res ? 'Làm lại' : 'Làm bài'}
        </button>
      </div>
      {on && (
        <Quiz keepOrder label={`${b.n}、${b.vi}`} items={items} onFinish={onFinish} aside={set.map && map ? () => <CampusMap map={map} /> : undefined} />
      )}
    </div>
  )
}

// 朗读 · Đọc thành tiếng: bảng âm tiết và từ luyện đọc
function ReadAloud({ sounds }) {
  if (!sounds) return null
  const { table, words = [], sentences = [] } = sounds
  return (
    <div className="stack">
      {table && (
        <>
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
                        {s && [1, 2, 3, 4].some((t) => sylAvailable(s, t)) ? (
                          <button type="button" className="by-syl" onClick={() => playFourTones(s)}>{s}</button>
                        ) : s ? <span className="muted">{s}</span> : null}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      {words.length > 0 && (
        <div className="by-chipwords">
          {words.map(([py, hz, vi]) => (
            <button key={hz} type="button" className="by-chipword" onClick={() => playWord(hz)}>
              <Py text={py} />
              <span className="hz" lang="zh">{hz}</span>
              <span className="small muted">{vi}</span>
            </button>
          ))}
        </div>
      )}
      {sentences.length > 0 && (
        <ol className="examples by-ex">
          {sentences.map(([zh, py, vi], i) => (
            <li key={zh}>
              <span className="ex-n" aria-hidden="true">{i + 1}.</span>
              <div className="ex-body"><ExLine zh={zh} py={py} vi={vi} /></div>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

// Bài nghe dựa vào file âm thanh gốc của sách
function OriginalAudio() {
  return (
    <p className="small muted by-orig-audio">
      <Icon name="headphones" /> Mục này dựa vào file nghe gốc đi kèm sách. Sách không in lời ghi âm nên trang web không dựng lại được phần nghe; bạn có thể làm với file nghe của sách.
    </p>
  )
}

// Một cặp của bài 听后选择: bấm từng âm tiết để nghe bản ghi giọng thật
function ChoicePair({ item }) {
  const num = item.match(/^\s*(\d+\.)/)?.[1]
  const syls = choicePair(item)
  return (
    <>
      {num && <span className="by-dict-num">{num} </span>}
      {syls.map((s, i) => {
        const base = plainSyllable(s)
        const t = toneOf(s)
        return (
          <span key={i}>
            {i > 0 && '—'}
            {t && sylAvailable(base, t) ? (
              <button type="button" className="by-dict-syl" onClick={() => playSyl(base, t)} title="Nghe âm tiết này">{s}</button>
            ) : (
              s
            )}
          </span>
        )
      })}
    </>
  )
}

// 听写 · Nghe và viết / 听后选择 · Nghe và chọn: cần file nghe gốc của sách
function Dictation({ lines, goMore }) {
  const choose = isChoiceDictation(lines)
  return (
    <div className="stack">
      <div className="by-dict">
        {lines.map((l) => (
          <p key={l} className="by-dict-line">
            {l.split('　').map((item, k) => (
              <span key={k} className="by-dict-item">
                {choose ? (
                  <ChoicePair item={item} />
                ) : (
                  item.split('__').map((seg, i) => (
                    <span key={i}>
                      {i > 0 && <span className="by-dict-blank" aria-label="chỗ trống" />}
                      {seg}
                    </span>
                  ))
                )}
              </span>
            ))}
          </p>
        ))}
      </div>
      {choose ? (
        <p className="small muted">
          Trong sách, mỗi cặp chỉ được đọc một âm và người học chọn âm mình nghe được. Sách không in lời ghi âm nên trang web
          không biết sách đọc âm nào; hãy làm với file nghe gốc. Bấm vào từng âm tiết để nghe bản ghi giọng thật và so sánh
          hai âm trong cặp.
        </p>
      ) : (
        <p className="small muted">
          Bài này cần file nghe gốc đi kèm sách. Sách không in lời ghi âm nên trang web không dựng lại được đúng bài này.
          Nếu có file nghe, hãy nghe và điền vào vở. Để luyện kỹ năng tương tự, làm bài{' '}
          <button type="button" className="linkish" onClick={goMore}>Nghe – viết thanh mẫu</button> trong phần bài tập mở rộng.
        </p>
      )}
    </div>
  )
}

// 替换练习 · Luyện tập thay thế: đánh số 1., 2., 3. như sách
function SubsList({ subs }) {
  return (
    <div className="stack">
      <p className="muted small">Bấm vào từng phương án để thay vào chỗ tô màu và nghe cả câu. Đọc to theo sau mỗi lần nghe.</p>
      {subs.map((s, k) => <Sub key={k} s={s} n={k + 1} />)}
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
    <div className="by-sub">
      <div className="by-sub-lines">
        <span className="by-sub-n">{n}.</span>
        <div>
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
      </div>
      <div className="chips">
        {s.rows.map((r, i) => (
          <button key={i} type="button" className={row === i ? 'chip active' : 'chip'} onClick={() => go(i)}>
            <span className="hz" lang="zh">{r.filter((x, j) => r.indexOf(x) === j).join(' · ')}</span>
          </button>
        ))}
      </div>
      {s.note && <p className="small muted by-sub-note">{s.note}</p>}
    </div>
  )
}

// Bài nói / trả lời tự do: đề bài (prompts) và câu gợi ý (model); sơ đồ khuôn viên nếu mục cần (map: true)
function Speak({ b, map }) {
  const [show, setShow] = useState(false)
  const useMap = b.map && map
  return (
    <div className="stack">
      {useMap && <CampusMap map={map} />}
      {b.prompts?.length > 0 && (
        <ol className="examples by-ex">
          {b.prompts.map(([zh, py, vi], i) => (
            <li key={zh}>
              <span className="ex-n" aria-hidden="true">{i + 1}.</span>
              <div className="ex-body"><ExLine zh={zh} py={py} vi={vi} /></div>
            </li>
          ))}
        </ol>
      )}
      <p className="small muted">{b.tip || 'Tự nói (hoặc viết vào vở) câu trả lời của bạn, sau đó mở câu gợi ý để so.'}</p>
      {b.model?.length > 0 && (
        <>
          <div className="row">
            <button type="button" className="btn ghost" onClick={() => setShow((v) => !v)}>{show ? 'Ẩn câu gợi ý' : 'Xem câu gợi ý'}</button>
          </div>
          {show && (
            <ol className="examples by-ex">
              {b.model.map(([zh, py, vi]) => (
                <li key={zh}>
                  <div className="ex-body"><ExLine zh={zh} py={py} vi={vi} /></div>
                </li>
              ))}
            </ol>
          )}
        </>
      )}
    </div>
  )
}

// Sơ đồ khuôn viên cho bài 4 (vẽ lại theo hình trong sách)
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
      <figcaption className="small muted">Vẽ lại theo hình trong sách; quy ước phía trên là hướng bắc (北). Bấm vào tòa nhà để nghe tên.</figcaption>
    </figure>
  )
}

// 模仿书写 · Tập viết theo mẫu
function WriteBlock({ chars: text }) {
  const chars = [...text]
  const [char, setChar] = useState(chars[0])
  return (
    <div className="stack">
      <div className="chips by-write-chips">
        {chars.map((c) => (
          <button key={c} type="button" className={char === c ? 'chip hz active' : 'chip hz'} onClick={() => setChar(c)} lang="zh">{c}</button>
        ))}
      </div>
      <p className="muted small">Xem thứ tự nét, rồi tự viết ở chế độ luyện.</p>
      <StrokeGuide char={char} onCharChange={setChar} />
    </div>
  )
}

// ================= Bài tập mở rộng (không có trong sách) =================
const INITIAL = /^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])/
const INITIAL_GROUPS = [['b', 'p', 'm', 'f'], ['d', 't', 'n', 'l'], ['g', 'k', 'h'], ['j', 'q', 'x'], ['zh', 'ch', 'sh', 'r'], ['z', 'c', 's']]

// Nghe từ, chọn thanh mẫu còn thiếu ở âm tiết đầu (thay cho bài 听写 cần file nghe gốc)
function dictationItems(words) {
  const ok = words.filter(([py]) => INITIAL.test(py.toLowerCase()))
  return sample(ok, Math.min(8, ok.length)).map(([py, hz, vi]) => {
    const ini = py.toLowerCase().match(INITIAL)[1]
    const group = INITIAL_GROUPS.find((g) => g.includes(ini)) || []
    const others = shuffle(INITIAL_GROUPS.flat().filter((x) => !group.includes(x)))
    const options = shuffle([ini, ...[...shuffle(group.filter((x) => x !== ini)), ...others].slice(0, 3)])
    return {
      type: 'listen',
      prompt: `Nghe và chọn thanh mẫu còn thiếu: ＿${py.slice(ini.length)}`,
      play: () => playWord(hz),
      options,
      answer: options.indexOf(ini),
      fixed: true,
      grid: true,
      reveal: { text: hz, py, vi },
    }
  })
}

function MoreTab({ L, mine, finish }) {
  const [open, setOpen] = useState(null)
  const words = L.sounds?.words || []
  const sylls = L.sounds?.table ? L.sounds.table.cells.flat().filter(Boolean) : []
  const quizzes = useMemo(() => {
    const vocab = sample(L.vocab, Math.min(8, L.vocab.length)).map((w) => {
      const others = sample(L.vocab.filter((x) => x[4] !== w[4]), 3).map((x) => x[4])
      const options = shuffle([w[4], ...others])
      return { type: 'listen', prompt: 'Nghe từ và chọn nghĩa đúng', play: () => playWord(w[0]), options, answer: options.indexOf(w[4]), fixed: true, reveal: { text: w[0], py: w[1], vi: `${w[4]} · Hán Việt: ${w[3]}` } }
    })
    const sounds = shuffle(words).slice(0, 8).map((w) => {
      const opts = shuffle([w[0], ...sample(words.filter((x) => x[0] !== w[0]), 3).map((x) => x[0])])
      return { type: 'listen', prompt: 'Nghe và chọn phiên âm đúng', play: () => playWord(w[1]), options: opts, answer: opts.indexOf(w[0]), fixed: true, reveal: { text: w[1], py: w[0], vi: w[2] } }
    })
    const tones = sample(sylls, Math.min(8, sylls.length)).map((s) => {
      const t = randTone()
      return { type: 'listen', prompt: 'Nghe và chọn thanh điệu', play: () => playSyl(s, t), options: [1, 2, 3, 4].map((x) => markTone(s, x)), answer: t - 1, fixed: true, big: true, grid: true, reveal: { py: markTone(s, t) } }
    })
    return { vocab, sounds, tones, dict: dictationItems(words) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [L])
  const sets = extraSets(L)
  const catSets = (cat) => sets.filter((s) => (s.cat || '') === cat)
  const setCard = (s) => ({ id: `set:${s.id}`, icon: CAT_ICON[s.cat] || SET_ICON[s.type] || 'tick', title: s.title, meta: `${s.items.length} câu${s.point ? ` · ${s.point}` : ''}`, zhMeta: !!s.point })
  const last = (id) => {
    const r = mine[id]
    return r ? ` · lần gần nhất ${r === true ? '✓' : r}` : ''
  }
  const groups = [
    {
      title: 'Luyện nghe',
      cards: [
        { id: 'vocab', icon: 'headphones', title: 'Nghe chọn nghĩa từ mới', meta: `${quizzes.vocab.length} câu` },
        words.length > 0 && { id: 'sounds', icon: 'letters', title: 'Nghe chọn phiên âm', meta: `${quizzes.sounds.length} câu` },
        sylls.length > 0 && { id: 'tones', icon: 'music', title: 'Nghe đoán thanh điệu', meta: `${quizzes.tones.length} câu` },
        quizzes.dict.length > 0 && { id: 'dict', icon: 'pencil', title: 'Nghe – viết thanh mẫu', meta: `${quizzes.dict.length} câu · thay cho bài 听写 cần file nghe gốc` },
      ].filter(Boolean),
    },
    ...CATS.map(([cat, title]) => ({ title, cards: catSets(cat).map(setCard) })),
    { title: 'Bài tập thêm', cards: catSets('').map(setCard) },
    {
      title: 'Trò chơi',
      cards: [
        { id: 'match', icon: 'swap', title: 'Ghép cặp chữ Hán – nghĩa', meta: '6 cặp' },
        { id: 'order', icon: 'list', title: 'Sắp xếp lại hội thoại', meta: `${L.dialogs.length} đoạn` },
        { id: 'ear', icon: 'ear', title: 'Nghe nhanh chọn chữ', meta: '10 lượt' },
      ],
    },
  ].filter((g) => g && g.cards.length > 0)

  const body = (id) => {
    if (quizzes[id]) {
      const label = { vocab: 'Nghe chọn nghĩa', sounds: 'Nghe chọn phiên âm', tones: 'Nghe đoán thanh điệu', dict: 'Nghe – viết thanh mẫu' }[id]
      return <Quiz key={id} items={quizzes[id]} label={`${label} (mở rộng)`} onFinish={finish(id)} />
    }
    if (id === 'match') return <MatchGame vocab={L.vocab} onFinish={finish('match')} />
    if (id === 'order') return <DialogOrder dialogs={L.dialogs} onFinish={finish('order')} />
    if (id === 'ear') return <QuickEar vocab={L.vocab} onFinish={finish('ear')} />
    const set = sets.find((s) => `set:${s.id}` === id)
    if (!set) return null
    return (
      <div className="stack">
        {set.passage && <Passage p={set.passage} />}
        <Quiz
          key={id}
          label={`${set.title} (mở rộng)`}
          items={set.items.map((it) => ({
            type: set.type,
            typeLabel: `Mở rộng · ${set.title}`,
            qPlay: !set.passage && (it.type || set.type) === 'mcq' && hasHan(it.q) && !it.q.includes('_'),
            ...it,
          }))}
          onFinish={finish(id)}
          aside={set.map && L.map ? () => <CampusMap map={L.map} /> : undefined}
        />
      </div>
    )
  }

  return (
    <div className="stack">
      <section className="panel by-more-head">
        <p className="eyebrow">Bài tập mở rộng</p>
        <p className="small muted">
          Phần này không có trong sách: trang web soạn thêm để luyện sau khi làm xong bài tập trong sách. Câu hỏi hiểu bài ở tab Bài khóa cũng là phần mở rộng.
        </p>
      </section>
      {groups.map((g) => (
        <section key={g.title} className="stack">
          <h2 className="h3 by-gram-h">{g.title}</h2>
          <div className="by-sets">
            {g.cards.map((c) => (
              <button key={c.id} type="button" className={`by-set ${open === c.id ? 'active' : ''}`} onClick={() => { stopAudio(); setOpen(open === c.id ? null : c.id) }}>
                <span className="by-set-icon" aria-hidden="true"><Icon name={c.icon} /></span>
                <span className="by-set-title">{c.title}</span>
                <span className="small muted" lang={c.zhMeta ? 'zh' : undefined}>{c.meta}{last(c.id)}</span>
                <span className="by-ext-tag">Mở rộng</span>
              </button>
            ))}
          </div>
          {g.cards.some((c) => c.id === open) && body(open)}
        </section>
      ))}
    </div>
  )
}

const SET_ICON = { fill: 'pencil', order: 'swap', mcq: 'tick', place: 'target' }
// Nhóm bài tập mở rộng (trường cat của bộ câu trong ext/xN.js)
const CATS = [
  ['gram', 'Luyện ngữ pháp'],
  ['vocab', 'Luyện từ vựng'],
  ['trans', 'Dịch câu'],
  ['talk', 'Giao tiếp'],
  ['read', 'Đọc hiểu'],
  ['review', 'Ôn tập đơn nguyên'],
]
const CAT_ICON = { gram: '文', vocab: '词', trans: '译', talk: 'chat', read: 'book', review: '∑' }

// Bài đọc của bộ câu đọc hiểu: nghe cả bài, bật phiên âm / bản dịch
function Passage({ p }) {
  const [py, setPy] = useState(false)
  const [vi, setVi] = useState(false)
  const [cur, setCur] = useState(-1)
  useEffect(() => () => stopAudio(), [])
  const playAll = () => {
    stopAudio()
    playSequence(p.lines.map(([zh]) => splitSpeaker(zh)), setCur, 250)
  }
  return (
    <section className="panel by-passage">
      <div className="toolbar">
        <p className="eyebrow">Bài đọc{p.title ? ` · ${p.title}` : ''}</p>
        <div className="row">
          <button type="button" className="btn ghost" onClick={playAll}><Icon name="play" /> Nghe cả bài</button>
          <label className="check"><input type="checkbox" checked={py} onChange={(e) => setPy(e.target.checked)} /><span>Phiên âm</span></label>
          <label className="check"><input type="checkbox" checked={vi} onChange={(e) => setVi(e.target.checked)} /><span>Bản dịch</span></label>
        </div>
      </div>
      {p.zh && <h2 className="h3 hz by-passage-title" lang="zh">{p.zh}</h2>}
      <div className={`by-passage-body ${py || vi ? 'lines' : ''}`}>
        {p.lines.map(([zh, lpy, lvi], i) => (
          <span key={i} className={`by-passage-line ${cur === i ? 'cur' : ''}`}>
            <span className="hz" lang="zh">{zh}</span>
            {py && <span className="ex-py">{lpy}</span>}
            {vi && <span className="ex-vi">{lvi}</span>}
          </span>
        ))}
      </div>
    </section>
  )
}
