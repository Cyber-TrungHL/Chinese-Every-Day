// Tranh thủy mặc (núi, sương, mặt trời son) vẽ bằng SVG, đổi màu theo giao diện sáng/tối
export function InkScene({ className = '' }) {
  return (
    <svg className={`ink-scene ${className}`} viewBox="0 0 800 400" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="ink-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.32" />
          <stop offset="0.7" stopColor="currentColor" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="ink-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.55" />
          <stop offset="0.75" stopColor="currentColor" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="ink-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.85" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.25" />
        </linearGradient>
        <filter id="ink-brush" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="9" />
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
        <filter id="ink-soft">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
      </defs>

      <g className="px px-sun"><circle className="ink-sun" cx="610" cy="118" r="42" /></g>

      <g className="px px-far" filter="url(#ink-soft)">
        <path fill="url(#ink-far)" d="M0 300 C60 250 110 196 170 226 C222 252 250 168 320 148 C380 132 410 218 470 222 C530 228 560 158 630 168 C700 178 740 238 800 228 L820 430 L-20 430Z" />
      </g>
      <g className="ink-mist ink-mist-a">
        <rect x="-200" y="236" width="1200" height="34" rx="17" />
      </g>
      <g className="px px-mid" filter="url(#ink-brush)">
        <path fill="url(#ink-mid)" d="M0 332 C70 300 120 254 190 276 C250 295 290 224 350 236 C420 250 450 308 520 298 C590 288 640 246 700 266 C750 284 780 298 800 298 L820 430 L-20 430Z" />
      </g>
      <g className="ink-mist ink-mist-b">
        <rect x="-200" y="304" width="1200" height="26" rx="13" />
      </g>
      <g className="px px-near" filter="url(#ink-brush)">
        <path fill="url(#ink-near)" d="M0 366 C80 348 140 322 220 340 C300 358 360 330 440 344 C520 358 600 338 680 354 C740 366 780 360 800 356 L820 430 L-20 430Z" />
      </g>

      <g className="px px-birds"><g className="ink-birds" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M520 92 q6 -6 12 0 q6 -6 12 0" />
        <path d="M552 74 q4 -4 8 0 q4 -4 8 0" />
        <path d="M498 70 q3 -3 6 0 q3 -3 6 0" />
      </g></g>

      <g className="px px-near"><g className="ink-boat" fill="currentColor">
        <path d="M300 328 q30 8 60 0 l-6 6 q-24 5 -48 0z" />
        <path d="M328 328 l0 -20 l10 18z" opacity="0.7" />
      </g></g>
    </svg>
  )
}

// Con dấu son
export function Seal({ text = '汉语', className = '' }) {
  const chars = [...text]
  return (
    <span className={`seal ${chars.length > 2 ? 'seal-4' : ''} ${className}`} aria-hidden="true">
      {chars.map((c, i) => <span key={i}>{c}</span>)}
    </span>
  )
}
