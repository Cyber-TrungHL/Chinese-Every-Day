import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon, Py, Tabs, ToneContour } from '../ui'
import { HeadArt } from '../HeadArt'
import { useStored } from '../../lib/storage'
import { sample, shuffle } from '../../lib/pinyin'
import { coin, markTone, randTone, retone } from '../../lib/boya'
import { playWord, playSyl, playFourTones, stopAudio } from '../../lib/boyaAudio'
import { Play } from './Play'
import { Quiz } from './Quiz'
import { PRON_ACTS, useBoyaProgress } from '../../lib/boyaProgress'
import LessonJump from './LessonJump'

const TABS = [
  { value: 'intro', label: 'Giới thiệu chung' },
  { value: 'drills', label: 'Nghe phân biệt' },
  { value: 'changes', label: 'Biến âm' },
  { value: 'spelling', label: 'Quy tắc phiên âm' },
  { value: 'review', label: 'Luyện tổng hợp' },
  { value: 'phrases', label: 'Mẫu câu thường dùng' },
]
const CONTOUR = { 1: [5, 5], 2: [3, 5], 3: [2, 1, 4], 4: [5, 1] }

export default function Pron({ P }) {
  const [tab, setTab] = useStored('boyaPronTab', 'intro')
  const [prog, mark] = useBoyaProgress()
  const mine = prog.pron || {}
  const finish = (id) => (s, t) => mark('pron', id, `${s}/${t}`)
  const done = PRON_ACTS.filter((a) => mine[a]).length
  useEffect(() => () => stopAudio(), [])
  return (
    <div className="page by-lesson">
      <LessonJump cur="pron" />
      <header className="page-head level-head">
        <HeadArt hz="音" />
        <div>
          <p className="eyebrow"><Link to="/giao-trinh" className="linkish">Giáo trình Boya</Link> · Phần mở đầu · sách trang 23–34</p>
          <h1><span className="hz" lang="zh">语音</span> · Ngữ âm</h1>
          <p className="lede">Thanh mẫu, vận mẫu, thanh điệu, biến âm và quy tắc viết phiên âm, kèm bài nghe bằng bản ghi giọng người thật.</p>
        </div>
        <div className="by-progress-box">
          <div className="progress" aria-hidden="true"><span style={{ width: `${(done / PRON_ACTS.length) * 100}%` }} /></div>
          <span className="small muted tabular">Đã hoàn thành {done}/{PRON_ACTS.length} bài luyện</span>
        </div>
      </header>
      <Tabs tabs={TABS} value={tab} onChange={(v) => { stopAudio(); setTab(v) }} id="boya-pron-tabs" />
      {tab === 'intro' && <Intro P={P} />}
      {tab === 'drills' && <Drills P={P} mine={mine} finish={finish} />}
      {tab === 'changes' && <Changes P={P} />}
      {tab === 'spelling' && <Spelling P={P} mine={mine} finish={finish} />}
      {tab === 'review' && <Review P={P} mine={mine} finish={finish} />}
      {tab === 'phrases' && <Phrases P={P} />}
      <nav className="pager" aria-label="Chuyển bài">
        <Link to="/giao-trinh" className="btn ghost">← Mục lục</Link>
        <Link to="/giao-trinh/bai/1" className="btn ghost">Bài 1 · 你好 →</Link>
      </nav>
    </div>
  )
}

function Intro({ P }) {
  return (
    <div className="stack">
      <section className="panel">
        <h2 className="h3">Âm tiết = thanh mẫu + vận mẫu + thanh điệu</h2>
        <p className="by-formula"><span>m</span> + <span>a</span> + <span>ˉ</span> = <strong>mā</strong> <Play syl="ma" tone={1} small /></p>
        <p className="muted small">Cùng thanh mẫu, vận mẫu nhưng khác thanh điệu thì nghĩa có thể khác nhau.</p>
      </section>
      <section className="panel">
        <h2 className="h3">21 thanh mẫu</h2>
        <div className="table-wrap">
          <table className="by-table">
            <thead><tr><th>Vị trí phát âm</th><th>Thanh mẫu</th><th>Ví dụ</th></tr></thead>
            <tbody>
              {P.initials.map(([vi, zh, list, ex]) => (
                <tr key={zh}>
                  <td>{vi} <span className="muted small hz" lang="zh">{zh}</span></td>
                  <td>
                    <div className="by-syl-row">
                      {list.map((c) => <button key={c} type="button" className="by-syl" onClick={() => playFourTones(P.initialSyl[c])} title={`Nghe ${P.initialSyl[c]}`}>{c}</button>)}
                    </div>
                  </td>
                  <td>
                    <div className="by-syl-row">
                      {ex.split(' ').map((c) => <button key={c} type="button" className="by-syl hz" lang="zh" onClick={() => playWord(c)}>{c}</button>)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted small">Bấm thanh mẫu để nghe âm tiết mẫu (thanh mẫu ghép với vận mẫu quen dùng khi dạy: bo, po, de, ji, zhi…).</p>
      </section>
      <section className="panel">
        <h2 className="h3">38 vận mẫu</h2>
        {P.finals.map(([name, list]) => (
          <div key={name} className="by-finals">
            <strong>{name}</strong>
            <div className="by-syl-row">
              {list.map((f) => {
                const s = P.finalSyl[f] || f
                return s ? <button key={f} type="button" className="by-syl" onClick={() => playFourTones(s)} title={`Nghe ${s}`}>{f}</button> : <span key={f} className="by-syl muted">{f}</span>
              })}
            </div>
          </div>
        ))}
        <p className="muted small">Bấm để nghe 4 thanh của âm tiết chứa vận mẫu đó (đứng một mình thì viết theo quy tắc: i → yi, u → wu, ü → yu…).</p>
      </section>
      <section className="panel">
        <h2 className="h3">4 thanh điệu</h2>
        <div className="by-tones">
          {P.tones.map(([t, py, hz, vi, num, desc]) => (
            <button key={t} type="button" className="by-tone" onClick={() => playSyl('ma', t)}>
              <ToneContour contour={CONTOUR[t]} tone={t} size={110} />
              <span className={`by-tone-py t${t}`}>{py}</span>
              <span className="hz" lang="zh">{hz}</span>
              <span className="small">{vi}</span>
              <span className="small muted">Thanh {t} · {num} · {desc}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}


function Drills({ P, mine, finish }) {
  const [k, setK] = useState(0)
  const d = P.drills[k]
  const items = useMemo(
    () =>
      d.pairs.map((pair) => {
        const opts = pair.split('-')
        const pick = coin()
        return { type: 'listen', prompt: 'Nghe và chọn âm tiết đúng', play: () => playSyl(opts[pick], 1), options: opts, answer: pick, fixed: true, big: true, grid: true, reveal: { py: markTone(opts[pick], 1) } }
      }),
    [d],
  )
  return (
    <div className="stack">
      <div className="chips">
        {P.drills.map((x, n) => (
          <button key={n} type="button" className={n === k ? 'chip active' : 'chip'} onClick={() => { stopAudio(); setK(n) }}>
            Bài {n + 1}{mine[`drill${n}`] ? ' ✓' : ''}
          </button>
        ))}
      </div>
      <section className="panel">
        <h2 className="h3">{d.title}</h2>
        <p><strong>Thanh mẫu:</strong> <span className="by-mono">{d.initials}</span></p>
        <p><strong>Vận mẫu:</strong> <span className="by-mono">{d.finals}</span></p>
        <div className="by-pairs">
          {d.pairs.map((p) => (
            <span key={p} className="by-pair">
              {p.split('-').map((s) => <button key={s} type="button" className="by-syl" onClick={() => playFourTones(s)}>{s}</button>)}
            </span>
          ))}
        </div>
        <p className="muted small">Bấm từng âm tiết để nghe đủ 4 thanh, rồi làm bài nghe bên dưới.</p>
      </section>
      <Quiz key={k} items={items} label={d.title} onFinish={finish(`drill${k}`)} />
    </div>
  )
}

function Changes({ P }) {
  return (
    <div className="grammar-list">
      {P.changes.map((c, i) => (
        <article key={c.title} className="gram">
          <header><span className="gram-n">{i + 1}</span><h2 className="h3">{c.title}</h2></header>
          <p>{c.rule}</p>
          <div className="by-chipwords">
            {c.ex.map(([hz, py]) => (
              <span key={hz} className="by-chipword static">
                <span className="hz" lang="zh">{hz}</span>
                <span className="by-py">{py}</span>
                <span className="row">
                  {hz.split(' → ').map((w) => <Play key={w} word={w} small label={`Nghe ${w}`} />)}
                </span>
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  )
}

function Spelling({ P, mine, finish }) {
  const [quiz, setQuiz] = useState(null)
  const writeItems = useMemo(
    () =>
      P.writeSyllables.map(([raw, ok]) => {
        const head = raw[0] === 'u' ? 'w' : 'y'
        const third = head + raw !== ok ? head + raw : head
        const opts = shuffle([...new Set([ok, raw, third])])
        return { type: 'mcq', q: `Vận mẫu “${raw}” đứng một mình viết là:`, options: opts, answer: opts.indexOf(ok), fixed: true, big: true, grid: true, explain: `${raw} → ${ok}` }
      }),
    [P],
  )
  const fixItems = useMemo(
    () =>
      P.fixSpelling.map(([bad, ok, alt]) => {
        const opts = shuffle([ok, bad, alt])
        return { type: 'mcq', q: `Viết lại “${bad}” cho đúng quy tắc:`, options: opts, answer: opts.indexOf(ok), fixed: true, big: true, grid: true, explain: `${bad} → ${ok}` }
      }),
    [P],
  )
  const markItems = useMemo(
    () =>
      P.markWords.map(([hz, plain, ok, vi]) => {
        const alts = new Set([ok])
        let guard = 0
        while (alts.size < 3 && guard++ < 20) alts.add(retone(ok))
        const opts = shuffle([...alts])
        return { type: 'listen', prompt: `Nghe “${plain}” (${vi}) và chọn cách ghi thanh điệu đúng`, play: () => playWord(hz), options: opts, answer: opts.indexOf(ok), fixed: true, big: true, reveal: { text: hz, py: ok, vi } }
      }),
    [P],
  )
  return (
    <div className="stack">
      <section className="panel">
        <h2 className="h3">Quy tắc viết âm tiết</h2>
        <ol className="by-rules">
          {P.spelling.map(([r, ex]) => <li key={r}><span>{r}</span> <code className="by-mono">{ex}</code></li>)}
        </ol>
      </section>
      <section className="panel">
        <h2 className="h3">Quy tắc đánh dấu thanh điệu</h2>
        <p>Dấu thanh đặt trên nguyên âm chính (mở miệng to nhất, vang nhất). Thứ tự ưu tiên: <strong className="by-mono">a → e → o → i / u</strong>.</p>
        <ol className="by-rules">
          {P.toneMark.map(([r, ex]) => <li key={r}><span>{r}</span> <code className="by-mono">{ex}</code></li>)}
        </ol>
      </section>
      <div className="row">
        {[['write', 'Viết âm tiết theo quy tắc'], ['fix', 'Sửa phiên âm sai'], ['mark', 'Nghe và ghi thanh điệu']].map(([id, label]) => (
          <button key={id} type="button" className={quiz === id ? 'btn primary' : 'btn ghost'} onClick={() => setQuiz(quiz === id ? null : id)}>
            {label}{mine[id] ? ' ✓' : ''}
          </button>
        ))}
      </div>
      {quiz === 'write' && <Quiz items={writeItems} label="Viết âm tiết theo quy tắc" onFinish={finish('write')} />}
      {quiz === 'fix' && <Quiz items={fixItems} label="Sửa phiên âm sai" onFinish={finish('fix')} />}
      {quiz === 'mark' && <Quiz items={markItems} label="Nghe và ghi thanh điệu" onFinish={finish('mark')} />}
    </div>
  )
}

function Review({ P, mine, finish }) {
  const [quiz, setQuiz] = useState(null)
  const pairItems = useMemo(
    () =>
      sample(P.review.flatMap((g) => g.pairs.map((pair) => ({ g: g.title, pair }))), 12).map(({ g, pair }) => {
        const pick = coin()
        const [py, hz] = pair[pick]
        return { type: 'listen', prompt: `Phân biệt ${g}: nghe và chọn từ đúng`, play: () => playWord(hz), options: pair.map(([p]) => p), answer: pick, fixed: true, big: true, reveal: { text: hz, py } }
      }),
    [P],
  )
  const comboItems = useMemo(
    () =>
      sample(P.combos, 10).map(([hz, py, combo]) => {
        const all = ['1-1', '1-2', '1-3', '1-4', '2-1', '2-2', '2-3', '2-4', '3-1', '3-2', '3-4', '4-1', '4-2', '4-3', '4-4']
        const opts = shuffle([combo, ...sample(all.filter((c) => c !== combo), 3)])
        return { type: 'listen', prompt: 'Nghe và chọn tổ hợp thanh điệu (thanh âm tiết 1 – âm tiết 2)', play: () => playWord(hz), options: opts.map((c) => `Thanh ${c.replace('-', ' + ')}`), answer: opts.indexOf(combo), fixed: true, grid: true, reveal: { text: hz, py } }
      }),
    [P],
  )
  const toneItems = useMemo(
    () =>
      P.toneSyllables.map((s) => {
        const t = randTone()
        return { type: 'listen', prompt: 'Nghe và ghi thanh điệu', play: () => playSyl(s, t), options: [1, 2, 3, 4].map((x) => markTone(s, x)), answer: t - 1, fixed: true, big: true, grid: true, reveal: { py: markTone(s, t) } }
      }),
    [P],
  )
  return (
    <div className="stack">
      <section className="panel">
        <h2 className="h3">Phân biệt âm</h2>
        <div className="by-review">
          {P.review.map((g) => (
            <div key={g.title} className="by-review-g">
              <strong className="by-mono">{g.title}</strong>
              <div className="by-chipwords">
                {g.pairs.map((pair) => (
                  <span key={pair[0][1]} className="by-pairword">
                    {pair.map(([py, hz]) => (
                      <button key={hz} type="button" className="by-chipword" onClick={() => playWord(hz)}>
                        <Py text={py} />
                        <span className="hz" lang="zh">{hz}</span>
                      </button>
                    ))}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="panel">
        <h2 className="h3">Tổ hợp thanh điệu</h2>
        <div className="by-chipwords">
          {P.combos.map(([hz, py]) => (
            <button key={hz} type="button" className="by-chipword" onClick={() => playWord(hz)}>
              <Py text={py} />
              <span className="hz" lang="zh">{hz}</span>
            </button>
          ))}
        </div>
      </section>
      <div className="row">
        {[['pairs', 'Nghe phân biệt từ', 'headphones'], ['combos', 'Nghe tổ hợp thanh', 'music'], ['tones', 'Nghe ghi thanh điệu', 'pencil']].map(([id, label, icon]) => (
          <button key={id} type="button" className={quiz === id ? 'btn primary' : 'btn ghost'} onClick={() => setQuiz(quiz === id ? null : id)}>
            <Icon name={icon} /> {label}{mine[id] ? ' ✓' : ''}
          </button>
        ))}
      </div>
      {quiz === 'pairs' && <Quiz items={pairItems} label="Nghe phân biệt từ" onFinish={finish('pairs')} />}
      {quiz === 'combos' && <Quiz items={comboItems} label="Nghe tổ hợp thanh" onFinish={finish('combos')} />}
      {quiz === 'tones' && <Quiz items={toneItems} label="Nghe ghi thanh điệu" onFinish={finish('tones')} />}
    </div>
  )
}

function Phrases({ P }) {
  const table = (rows) => (
    <div className="by-phrases">
      {rows.map(([zh, py, vi]) => (
        <div key={zh} className="by-phrase">
          <div className="ex-main"><span className="hz ex-zh" lang="zh">{zh}</span><Play text={zh} small /></div>
          <Py text={py} />
          <span className="ex-vi">{vi}</span>
        </div>
      ))}
    </div>
  )
  return (
    <div className="stack">
      <section className="panel"><h2 className="h3">Mẫu câu thường dùng <span className="hz muted" lang="zh">日常用语</span></h2>{table(P.daily)}</section>
      <section className="panel"><h2 className="h3">Từ ngữ thường dùng trên lớp <span className="hz muted" lang="zh">课堂用语</span></h2>{table(P.classroom)}</section>
    </div>
  )
}
