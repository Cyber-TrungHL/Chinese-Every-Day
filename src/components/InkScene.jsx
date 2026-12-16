// Tranh phong cảnh màu nước (núi, hồ, thông, lá phong, mặt trời) vẽ bằng SVG.
// Màu lấy từ biến CSS --wc-* nên đổi theo từng giao diện; các lớp .px trôi theo chuột (parallax).
const PINE_LEFT = [[60, 286, 24, 8], [86, 260, 19, 7], [140, 266, 25, 8], [112, 240, 27, 9], [124, 221, 17, 6]]
const PINE_RIGHT = [[738, 252, 19, 6.5], [780, 238, 21, 7], [757, 222, 16, 6]]
const MAPLE = [[722, 318, 7], [734, 310, 6], [746, 318, 5], [714, 328, 5], [730, 326, 4], [758, 306, 5], [700, 336, 4], [742, 300, 3.5]]

// Cánh hoa (xuân), lá phong (thu) và bông tuyết (đông) rơi
const LEAF = 'M0 -4 L1.4 -1.2 L4 -1.6 L2.4 .8 L3 3.6 L0 2.2 L-3 3.6 L-2.4 .8 L-4 -1.6 L-1.4 -1.2Z'
const PETAL = 'M0 -3.4 C2.4 -2.4 2.2 1.8 0 3.2 C-2.2 1.8 -2.4 -2.4 0 -3.4Z'
const FALL = {
  spring: [[700, 260, 0], [742, 236, 1.6], [668, 290, 3.1], [610, 250, 4.4], [726, 300, 5.6], [652, 232, 6.9], [760, 270, 8]],
  autumn: [[700, 260, 0], [742, 236, 2.6], [668, 290, 5.1], [610, 250, 7.4]],
}
const SNOW = Array.from({ length: 26 }, (_, i) => [(i * 137) % 800, -10 - ((i * 53) % 120), 1.2 + ((i * 7) % 5) * 0.35, ((i * 29) % 90) / 10])
const LOTUS_PADS = [[246, 360, 14], [282, 370, 11], [322, 356, 9], [470, 376, 15], [516, 364, 10], [556, 380, 8]]
const LOTUS_FLOWERS = [[284, 366], [474, 371], [322, 352]]

export function InkScene({ className = '', season = 'autumn' }) {
  return (
    <svg className={`ink-scene wc season-${season} ${className}`} viewBox="0 0 800 400" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="wc-sky" cx="620" cy="150" r="360" gradientUnits="userSpaceOnUse">
          <stop offset="0" className="s-glow" stopOpacity=".9" />
          <stop offset=".5" className="s-glow" stopOpacity=".28" />
          <stop offset="1" className="s-glow" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wc-sun" cx=".42" cy=".38" r=".65">
          <stop offset="0" className="s-sun-core" />
          <stop offset="1" className="s-sun" />
        </radialGradient>
        <linearGradient id="wc-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="s-far" stopOpacity=".95" />
          <stop offset=".7" className="s-far" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="wc-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="s-mid2" stopOpacity=".95" />
          <stop offset=".35" className="s-mid" stopOpacity=".9" />
          <stop offset="1" className="s-mid" stopOpacity=".05" />
        </linearGradient>
        <linearGradient id="wc-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="s-water" stopOpacity=".2" />
          <stop offset=".35" className="s-water" stopOpacity=".85" />
          <stop offset="1" className="s-water-deep" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="wc-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="s-near" />
          <stop offset="1" className="s-mid2" />
        </linearGradient>
        <linearGradient id="wc-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".2" stopColor="#fff" stopOpacity="0" />
          <stop offset=".6" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id="wc-mask"><rect width="800" height="400" fill="url(#wc-fade)" /></mask>
        <linearGradient id="wc-fade-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".42" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id="wc-mask-sky" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="400"><rect width="800" height="400" fill="url(#wc-fade-sky)" /></mask>
        {/* Viền loang như màu nước thấm giấy */}
        <filter id="wc-bleed" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="3" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="11" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="1.1" />
        </filter>
        <filter id="wc-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id="wc-blob" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation=".5" />
        </filter>
        {/* Vân giấy */}
        <filter id="wc-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="11" />
          <feColorMatrix values="0 0 0 0 .35  0 0 0 0 .28  0 0 0 0 .2  0 0 0 -1.1 .75" />
        </filter>
      </defs>

      <g mask="url(#wc-mask-sky)">
      <rect className="wc-sky" width="800" height="400" fill="url(#wc-sky)" />

      <g className="px px-sun">
        <circle className="wc-halo" cx="620" cy="140" r="78" filter="url(#wc-soft)" />
        <circle className="ink-sun" cx="620" cy="140" r="46" fill="url(#wc-sun)" filter="url(#wc-bleed)" />
      </g>
      </g>

      <g className="px px-far" filter="url(#wc-bleed)">
        <path fill="url(#wc-far)" d="M0 270 C40 250 70 236 110 244 C150 252 170 214 215 205 C255 197 280 236 320 232 C360 228 380 196 425 190 C470 184 500 226 540 222 C580 218 600 200 640 206 C690 214 720 240 800 236 L800 340 L0 340Z" />
        <g className="ss ss-winter wc-snowcap">
          <path d="M196 212 C204 208 210 205 215 205 C224 204 232 208 240 214 C232 212 226 216 219 211 C211 216 204 211 196 212Z" />
          <path d="M403 197 C412 193 419 190 425 190 C434 189 442 194 449 198 C440 196 434 201 427 196 C419 201 412 196 403 197Z" />
          <path d="M622 207 C628 205 634 205 640 206 C650 207 660 211 668 215 C658 213 651 216 644 212 C636 215 629 210 622 207Z" />
        </g>
      </g>
      <g className="ink-mist ink-mist-a"><rect x="-200" y="246" width="1200" height="30" rx="15" /></g>

      <g className="px px-mid" filter="url(#wc-bleed)">
        <path fill="url(#wc-mid)" d="M0 300 C30 290 55 262 85 258 C115 254 125 282 150 280 C185 276 205 226 240 220 C270 215 285 262 315 266 C345 270 360 246 390 250 C420 254 440 284 470 286 C500 288 520 250 550 236 C575 224 588 196 610 178 C630 162 650 168 662 190 C676 214 690 236 715 246 C745 258 770 262 800 260 L800 340 L0 340Z" />
        <path className="wc-ridge" d="M240 220 C232 240 236 262 228 286 M610 178 C600 204 606 230 592 262 M650 172 C660 200 672 224 668 256" />
        <g className="ss ss-winter wc-snowcap">
          <path d="M586 200 C596 190 603 182 610 178 C624 168 646 164 660 186 C668 198 674 206 680 214 C668 208 662 214 654 206 C646 214 638 204 630 210 C622 200 614 210 606 202 C598 210 592 202 586 200Z" />
          <path d="M222 228 C228 223 234 220 240 220 C250 219 258 224 266 232 C258 229 252 234 246 228 C238 234 230 228 222 228Z" />
        </g>
      </g>
      <g className="ink-mist ink-mist-b"><rect x="-200" y="296" width="1200" height="24" rx="12" /></g>

      {/* Mặt hồ và bóng mặt trời */}
      <rect y="316" width="800" height="84" fill="url(#wc-water)" />
      <g className="wc-reflect" filter="url(#wc-soft)">
        <ellipse cx="618" cy="332" rx="44" ry="4" />
        <ellipse cx="612" cy="344" rx="30" ry="3" />
        <ellipse cx="622" cy="356" rx="18" ry="2.4" />
      </g>
      <g className="wc-ripple">
        <path d="M260 336 h70 M470 342 h90 M300 360 h50 M520 368 h60 M180 380 h40" />
      </g>
      <g className="ss ss-summer wc-lotus">
        {LOTUS_PADS.map(([x, y, r], i) => (
          <g key={i}>
            <ellipse className="wc-pad" cx={x} cy={y} rx={r} ry={r * 0.36} />
            <path className="wc-pad-vein" d={`M${x} ${y} l${r * 0.7} ${-r * 0.22}`} />
          </g>
        ))}
        {LOTUS_FLOWERS.map(([x, y], i) => (
          <g key={i} className="wc-lotus-flower" transform={`translate(${x} ${y})`} style={{ animationDelay: `${i * 1.3}s` }}>
            {[-38, -14, 14, 38].map((r) => <path key={r} className="wc-lotus-petal2" transform={`rotate(${r})`} d="M0 0 C-3.4 -4 -2.6 -10 0 -12 C2.6 -10 3.4 -4 0 0Z" />)}
            <path className="wc-lotus-petal" d="M0 0 C-3.6 -4 -2.8 -11 0 -13.5 C2.8 -11 3.6 -4 0 0Z" />
          </g>
        ))}
      </g>

      <g className="px px-near">
        <g className="ink-boat">
          <path className="wc-hull" d="M372 350 q28 8 56 0 l-6 6 q-22 5 -44 0z" />
          <path className="wc-mast" d="M399 350 V316" />
          <path className="wc-sail" d="M401 318 C414 324 418 336 416 347 L401 347Z" />
          <path className="wc-hull wc-boat-shadow" d="M378 360 q22 4 44 0" />
        </g>
      </g>

      <g className="px px-near">
        {/* Bờ trái với cây thông */}
        <path filter="url(#wc-bleed)" fill="url(#wc-near)" d="M0 350 C40 338 90 334 140 342 C175 348 196 360 236 366 C200 382 120 394 0 398Z" />
        <path className="ss ss-winter wc-snowline" d="M0 351 C40 339 90 335 140 343 C175 349 196 361 232 367" />
        <g className="wc-reeds"><path d="M190 364 q-2 -14 -8 -22 M198 364 q0 -16 4 -26 M206 366 q2 -12 9 -18 M30 346 q-1 -12 -6 -18 M38 344 q1 -14 5 -20" /></g>
        <g className="wc-pine">
          <path className="wc-trunk" d="M98 346 C92 322 106 300 99 278 C95 264 104 252 113 242" />
          <path className="wc-branch" d="M99 300 C84 294 72 296 60 290 M101 280 C116 274 128 276 140 268 M104 258 C96 256 90 260 86 262" />
          <g filter="url(#wc-blob)">
            {PINE_LEFT.map(([x, y, rx, ry]) => <ellipse key={`${x}-${y}`} className="wc-needles" cx={x} cy={y} rx={rx} ry={ry} />)}
            {PINE_LEFT.map(([x, y, rx, ry]) => <ellipse key={`h${x}-${y}`} className="wc-needles-hi" cx={x - 3} cy={y - 3} rx={rx * 0.62} ry={ry * 0.5} />)}
          </g>
        </g>

        {/* Vách đá phải với thông và lá phong */}
        <path filter="url(#wc-bleed)" fill="url(#wc-near)" d="M670 400 C684 366 700 336 722 322 C742 310 760 282 800 272 L800 400Z" />
        <path className="ss ss-winter wc-snowline" d="M676 384 C688 360 702 336 722 323 C742 311 760 283 800 273" />
        <g className="wc-pine">
          <path className="wc-trunk" d="M762 300 C756 282 770 264 760 242" />
          <g filter="url(#wc-blob)">
            {PINE_RIGHT.map(([x, y, rx, ry]) => <ellipse key={`${x}-${y}`} className="wc-needles" cx={x} cy={y} rx={rx} ry={ry} />)}
            {PINE_RIGHT.map(([x, y, rx, ry]) => <ellipse key={`h${x}-${y}`} className="wc-needles-hi" cx={x - 3} cy={y - 2.5} rx={rx * 0.62} ry={ry * 0.5} />)}
          </g>
        </g>
        <g filter="url(#wc-blob)">
          {MAPLE.map(([x, y, r], i) => <circle key={i} className={i % 3 ? 'wc-maple' : 'wc-maple2'} cx={x} cy={y} r={r} />)}
        </g>
      </g>

      {/* Cánh hoa xuân / lá phong thu rơi */}
      {FALL[season] && (
        <g className="wc-falling" key={season}>
          {FALL[season].map(([x, y, d], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path className={`wc-leaf ${i % 2 ? 'wc-maple2' : 'wc-maple'}`} style={{ animationDelay: `${d}s` }} d={season === 'spring' ? PETAL : LEAF} />
            </g>
          ))}
        </g>
      )}
      {/* Tuyết rơi mùa đông */}
      {season === 'winter' && (
        <g className="wc-snow">
          {SNOW.map(([x, y, r, d], i) => (
            <circle key={i} className="wc-flake" cx={x} cy={y} r={r} style={{ animationDelay: `${d}s`, animationDuration: `${9 + (i % 5) * 1.6}s` }} />
          ))}
        </g>
      )}

      <g className="px px-birds"><g className="ink-birds wc-birds">
        <path d="M520 92 q6 -6 12 0 q6 -6 12 0" />
        <path d="M552 74 q4 -4 8 0 q4 -4 8 0" />
        <path d="M498 70 q3 -3 6 0 q3 -3 6 0" />
      </g></g>

      <rect className="wc-paper" width="800" height="400" filter="url(#wc-grain)" mask="url(#wc-mask)" />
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
