// Gợn mực loang ra từ chỗ bấm trên nút, ô chọn, thẻ menu
const SEL = '.btn, .choice, .chip, .nav-link, .nav-level, .mode-btn, .tab, .gp-tile, .tone-choice'

export function initRipple() {
  if (typeof window === 'undefined') return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  document.addEventListener('pointerdown', (e) => {
    const el = e.target.closest?.(SEL)
    if (!el || el.disabled) return
    const r = el.getBoundingClientRect()
    const size = Math.max(r.width, r.height) * 2.2
    const dot = document.createElement('span')
    dot.className = 'ink-ripple'
    dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`
    el.classList.add('has-ripple')
    el.appendChild(dot)
    dot.addEventListener('animationend', () => dot.remove(), { once: true })
  }, { passive: true })
}
