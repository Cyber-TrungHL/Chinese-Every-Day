// Tranh màu nước nhỏ ở đầu mỗi trang: núi, mặt trời, chim bay và một chữ thư pháp mờ làm hình nền.
// Màu dùng chung biến --wc-* với tranh lớn ở trang chủ nên đổi theo giao diện.
export function HeadArt({ hz = '学' }) {
  return (
    <div className="head-art" aria-hidden="true">
      <span className="head-art-hz">{hz}</span>
      <svg className="wc head-art-svg" viewBox="0 0 360 140" preserveAspectRatio="xMaxYMax slice">
        <defs>
          <radialGradient id="ha-glow" cx="250" cy="52" r="150" gradientUnits="userSpaceOnUse">
            <stop offset="0" className="s-glow" stopOpacity=".85" />
            <stop offset="1" className="s-glow" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ha-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="s-far" stopOpacity=".95" />
            <stop offset="1" className="s-far" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ha-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="s-mid2" stopOpacity=".95" />
            <stop offset="1" className="s-mid" stopOpacity=".1" />
          </linearGradient>
          <filter id="ha-bleed" x="-8%" y="-8%" width="116%" height="116%">
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="5" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="8" xChannelSelector="R" yChannelSelector="G" result="d" />
            <feGaussianBlur in="d" stdDeviation=".8" />
          </filter>
        </defs>
        <rect width="360" height="140" fill="url(#ha-glow)" />
        <circle className="ha-sun" cx="250" cy="52" r="20" filter="url(#ha-bleed)" />
        <g filter="url(#ha-bleed)">
          <path fill="url(#ha-far)" d="M0 100 C30 88 60 72 95 78 C130 84 150 58 185 52 C220 46 240 80 270 78 C300 76 320 62 360 66 L360 140 L0 140Z" />
          <path fill="url(#ha-mid)" d="M40 140 C70 116 100 100 130 104 C160 108 175 86 205 80 C232 74 250 104 280 108 C310 112 330 100 360 98 L360 140Z" />
        </g>
        <g className="wc-birds ha-birds">
          <path d="M150 40 q5 -5 10 0 q5 -5 10 0" />
          <path d="M178 28 q3.5 -3.5 7 0 q3.5 -3.5 7 0" />
        </g>
      </svg>
    </div>
  )
}
