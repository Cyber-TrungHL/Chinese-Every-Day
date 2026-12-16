// Gợn mực loang ra từ chỗ bấm trên nút, ô chọn, thẻ menu.
// Vẽ trên một lớp phủ riêng gắn vào <body> (không chèn gì vào trong nút), để không làm lệch
// đích của sự kiện click: chèn phần tử con vào link lúc nhấn khiến trình duyệt gửi click cho phần tử cha.
const SEL = '.btn, .choice, .chip, .nav-link, .nav-level, .mode-btn, .tab, .gp-tile, .tone-choice'

export function initRipple() {
  if (typeof window === 'undefined') return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  document.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return
    const el = e.target.closest?.(SEL)
    if (!el || el.disabled) return
    const r = el.getBoundingClientRect()
    const layer = document.createElement('span')
    layer.className = 'ink-ripple-layer'
    layer.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${getComputedStyle(el).borderRadius}`
    const size = Math.max(r.width, r.height) * 2.2
    const dot = document.createElement('span')
    dot.className = 'ink-ripple'
    dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`
    layer.appendChild(dot)
    document.body.appendChild(layer)
    dot.addEventListener('animationend', () => layer.remove(), { once: true })
  }, { passive: true })
}
