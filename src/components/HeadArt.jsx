// Đầu mỗi trang: quả cầu kính phát sáng chứa chữ chủ đề, có vòng quỹ đạo và hạt sáng quay quanh.
export function HeadArt({ hz = '学' }) {
  return (
    <div className="head-art" aria-hidden="true">
      <div className="orb">
        <span className="orb-ring orb-ring-a"><i /></span>
        <span className="orb-ring orb-ring-b"><i /></span>
        <span className="orb-core">
          <span className="orb-hz">{hz}</span>
        </span>
      </div>
    </div>
  )
}
