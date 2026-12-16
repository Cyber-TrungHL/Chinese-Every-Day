import { DAILY_GOAL, RANKS, useProgress } from '../lib/progress'

function Flame({ lit }) {
  return (
    <svg className={`flame ${lit ? 'lit' : ''}`} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M12 2c1 3.5 5 5.5 5 11a5 5 0 0 1-10 0c0-2.6 1.3-4 2.4-5.2.2 1.6.9 2.6 1.8 3.1C11 8.2 11.2 5 12 2z" />
      <path className="flame-core" d="M12 12c.6 1.3 2.2 2 2.2 4a2.2 2.2 0 0 1-4.4 0c0-1.4.9-2.2 2.2-4z" />
    </svg>
  )
}

function InkDrop() {
  return (
    <svg className="inkdrop" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d="M12 2.5c3 4.4 6 7.7 6 11.3a6 6 0 0 1-12 0c0-3.6 3-6.9 6-11.3z" />
    </svg>
  )
}

// Huy hiệu gọn cho cột menu và thanh trên điện thoại
export function JourneyBadge({ compact = false }) {
  const { total, streak, today, rank } = useProgress()
  const span = rank.next ? rank.next.min - rank.min : 1
  const pct = rank.next ? Math.min(100, ((total - rank.min) / span) * 100) : 100
  return (
    <div className={`journey ${compact ? 'compact' : ''}`} title={`Cấp bậc ${rank.vi} · ${total} nét mực · chuỗi ${streak} ngày`}>
      <span className={`j-streak ${today > 0 ? 'on' : ''}`} aria-label={`Chuỗi ${streak} ngày học liên tiếp`}>
        <Flame lit={today > 0} />
        <b className="tabular">{streak}</b>
      </span>
      <span className="j-ink" aria-label={`${total} nét mực`}>
        <InkDrop />
        <b className="tabular">{total}</b>
      </span>
      {!compact && (
        <div className="j-rank">
          <span className="j-rank-name"><span className="hz" lang="zh">{rank.zh}</span> {rank.vi}</span>
          <span className="j-bar" aria-hidden="true"><span style={{ width: `${pct}%` }} /></span>
          <span className="j-next">{rank.next ? `Còn ${rank.next.min - total} nét mực lên ${rank.next.vi}` : 'Bậc cao nhất'}</span>
        </div>
      )}
    </div>
  )
}

// Thẻ hành trình lớn trên trang chủ
export function JourneyCard() {
  const { total, streak, today, rank } = useProgress()
  const goalPct = Math.min(100, (today / DAILY_GOAL) * 100)
  return (
    <section className="journey-card" aria-label="Hành trình tu luyện">
      <div className="jc-goal">
        <svg viewBox="0 0 44 44" className="jc-ring" aria-hidden="true">
          <circle cx="22" cy="22" r="18" className="jc-ring-bg" />
          <circle cx="22" cy="22" r="18" className="jc-ring-fg" style={{ strokeDasharray: `${(goalPct / 100) * 113.1} 113.1`, opacity: goalPct > 0 ? 1 : 0 }} />
        </svg>
        <div>
          <b className="tabular">{Math.min(today, DAILY_GOAL)}/{DAILY_GOAL}</b>
          <span>mục tiêu hôm nay</span>
        </div>
      </div>
      <div className="jc-item">
        <Flame lit={today > 0} />
        <div><b className="tabular">{streak} ngày</b><span>học liên tiếp</span></div>
      </div>
      <div className="jc-item">
        <InkDrop />
        <div><b className="tabular">{total}</b><span>nét mực tích lũy</span></div>
      </div>
      <ol className="jc-ranks" aria-label="Cấp bậc">
        {RANKS.map((r, i) => (
          <li key={r.zh} className={i < rank.index ? 'past' : i === rank.index ? 'now' : ''} title={`${r.vi}: từ ${r.min} nét mực`}>
            <span className="hz" lang="zh">{r.zh}</span>
            <small>{r.vi}</small>
          </li>
        ))}
      </ol>
      <p className="jc-help muted small">
        Trả lời đúng, ôn flashcard, làm bài tập là tích được nét mực. Học mỗi ngày để giữ ngọn lửa không tắt.
      </p>
    </section>
  )
}
