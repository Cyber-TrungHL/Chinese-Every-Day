import { ROADMAP } from '../../data/store/roadmap'
import { useStored } from '../../lib/storage'

// Lộ trình học để đứng quầy: mỗi chặng có nút mở thẳng nhóm cần học
export function StoreRoad({ open }) {
  const [done, setDone] = useStored('storeRoad', {})
  const next = ROADMAP.find((s) => !done[s.id])
  const count = ROADMAP.filter((s) => done[s.id]).length
  return (
    <section className="stack">
      <div className="sv-road-head">
        <p className="muted">Mỗi ngày một chặng, khoảng 20 phút: nghe, nhại theo, rồi tự nói lại không nhìn. Chưa trôi thì hôm sau học lại chặng đó.</p>
        <div className="by-progress-box">
          <div className="progress" aria-hidden="true"><span style={{ width: `${(count / ROADMAP.length) * 100}%` }} /></div>
          <span className="small muted tabular">Đã xong {count}/{ROADMAP.length} chặng</span>
        </div>
      </div>
      <ol className="road">
        {ROADMAP.map((s, i) => (
          <li key={s.id} className={`stage ${done[s.id] ? 'done' : ''} ${s === next ? 'current' : ''}`}>
            {s === next && <span className="stage-here">Đang học</span>}
            <span className="stage-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <span className="stage-hz hz" aria-hidden="true">{s.hz}</span>
            <div className="stage-body">
              <h2 className="stage-title">{s.title}</h2>
              <p>{s.goal}</p>
              <div className="chips sv-go">
                {s.go.map(([tab, id, label]) => (
                  <button key={label} type="button" className="chip" onClick={() => open(tab, id)}>{label}</button>
                ))}
              </div>
            </div>
            <label className="check">
              <input
                type="checkbox"
                id={`store-stage-${s.id}`}
                checked={!!done[s.id]}
                onChange={(e) => setDone((d) => ({ ...d, [s.id]: e.target.checked }))}
              />
              <span>Đã xong</span>
            </label>
          </li>
        ))}
      </ol>
    </section>
  )
}
