import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import Home from './pages/Home'
import Pinyin from './pages/Pinyin'
import Hanzi from './pages/Hanzi'
import Level from './pages/Level'
import Flashcards from './pages/Flashcards'
import Quiz from './pages/Quiz'
import Progress from './pages/Progress'
import Dictation from './pages/Dictation'
// Trang Dịch kèm từ điển pinyin khá nặng nên chỉ tải khi mở trang
const Translate = lazy(() => import('./pages/Translate'))
// Giáo trình Boya kèm dữ liệu bài học và bảng âm thanh: tải khi mở
const Boya = lazy(() => import('./pages/Boya'))
// Tiếng Trung cửa hàng tiện lợi: dữ liệu và bảng âm thanh riêng, tải khi mở
const Store = lazy(() => import('./pages/Store'))
import { ThemeToggle, ContactButton, Icon } from './components/ui'
import { Mascot } from './components/Mascot'
import { JourneyBadge } from './components/Journey'

const nav = [
  { to: '/', label: 'Lộ trình', hz: '路', end: true },
  { to: '/pinyin', label: 'Pinyin & thanh điệu', hz: '音' },
  { to: '/chu-han', label: 'Chữ Hán & bộ thủ', hz: '字' },
  { to: '/giao-trinh', label: 'Giáo trình Boya 1', hz: '博' },
  { to: '/cua-hang', label: 'Cửa hàng tiện lợi', hz: '店' },
]
const levels = [1, 2, 3, 4, 5, 6]
const practice = [
  { to: '/flashcard', label: 'Flashcard', hz: '卡' },
  { to: '/nghe-chep', label: 'Nghe chép & viết', hz: '听' },
  { to: '/kiem-tra', label: 'Kiểm tra', hz: '考' },
  { to: '/dich', label: 'Dịch Trung ↔ Việt', hz: '译' },
  { to: '/tien-do', label: 'Tiến độ', hz: '进' },
]
// Thanh tab dưới (điện thoại): 5 nơi hay vào nhất, còn lại nằm trong Menu
const tabs = [
  { to: '/', label: 'Lộ trình', hz: '路', end: true },
  { to: '/giao-trinh', label: 'Giáo trình', hz: '博' },
  { to: '/hsk/1', match: '/hsk', label: 'HSK', hz: '词' },
  { to: '/flashcard', label: 'Flashcard', hz: '卡' },
  { to: '/cua-hang', label: 'Cửa hàng', hz: '店' },
]

// Đổi trang: cuộn lên đầu, đặt tên tab và đưa tiêu điểm vào nội dung cho người dùng bàn phím, trình đọc màn hình
function ScrollTop() {
  const { pathname } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${pageTitle(pathname)} · Hán Ngữ Mỗi Ngày`
    if (first.current) first.current = false
    else document.getElementById('noi-dung')?.focus({ preventScroll: true })
  }, [pathname])
  return null
}

function NavContent({ onNavigate }) {
  const link = (n) => (
    <NavLink key={n.to} to={n.to} end={n.end} className="nav-link" onClick={onNavigate}>
      <span className="nav-hz hz" aria-hidden="true">{n.hz}</span>
      <span>{n.label}</span>
    </NavLink>
  )
  return (
    <nav className="nav" aria-label="Mục lục">
      <p className="nav-head">Học</p>
      {nav.map(link)}
      <p className="nav-head">Từ vựng & ngữ pháp</p>
      <div className="nav-levels">
        {levels.map((l) => (
          <NavLink key={l} to={`/hsk/${l}`} className="nav-level" onClick={onNavigate}>
            HSK {l}
          </NavLink>
        ))}
      </div>
      <p className="nav-head">Ôn luyện</p>
      {practice.map(link)}
    </nav>
  )
}

function Brand({ onNavigate }) {
  return (
    <NavLink to="/" className="brand" onClick={onNavigate}>
      <img className="brand-seal" src="./favicon.svg" alt="" width="46" height="46" />
      <span className="brand-name">
        Hán Ngữ<br />Mỗi Ngày
      </span>
    </NavLink>
  )
}

// Cột menu bên trái (máy tính, máy tính bảng ngang)
function Rail() {
  return (
    <aside className="rail">
      <Brand />
      <JourneyBadge />
      <NavContent />
      <div className="rail-foot">
        <ContactButton />
        <ThemeToggle compact />
      </div>
    </aside>
  )
}

function pageTitle(pathname) {
  if (pathname.startsWith('/hsk/')) return `HSK ${pathname.split('/')[2]}`
  if (pathname.startsWith('/giao-trinh/bai/')) return `Giáo trình Boya · Bài ${pathname.split('/')[3]}`
  if (pathname === '/giao-trinh/ngu-am') return 'Giáo trình Boya · Ngữ âm'
  if (pathname.startsWith('/giao-trinh')) return 'Giáo trình Boya'
  return {
    '/pinyin': 'Pinyin & thanh điệu',
    '/chu-han': 'Chữ Hán & bộ thủ',
    '/cua-hang': 'Cửa hàng tiện lợi',
    '/flashcard': 'Flashcard',
    '/kiem-tra': 'Kiểm tra',
    '/nghe-chep': 'Nghe chép & viết',
    '/dich': 'Dịch Trung ↔ Việt',
    '/tien-do': 'Tiến độ',
  }[pathname] || 'Lộ trình học'
}

// Thanh trên cùng + ngăn menu trượt (điện thoại)
function MobileNav() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const closeRef = useRef(null)
  const menuBtnRef = useRef(null)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const btn = menuBtnRef.current
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      btn?.focus({ preventScroll: true })
    }
  }, [open])

  return (
    <>
      <header className="mbar">
        <Brand />
        <div className="mbar-title">
          <span className="mbar-page">{pageTitle(pathname)}</span>
        </div>
        <JourneyBadge compact />
      </header>

      <nav className="tabbar" aria-label="Điều hướng chính">
        {tabs.map((t) => (
          <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => `tab ${isActive || (t.match && pathname.startsWith(t.match)) ? 'active' : ''}`}>
            <span className="hz" aria-hidden="true">{t.hz}</span>
            <span>{t.label}</span>
          </NavLink>
        ))}
        <button ref={menuBtnRef} type="button" className="tab" aria-expanded={open} aria-controls="mobile-drawer" onClick={() => setOpen(true)}>
          <Icon name="menu" />
          <span>Menu</span>
        </button>
      </nav>

      <div className={open ? 'drawer-root open' : 'drawer-root'} inert={!open} aria-hidden={!open}>
        <button type="button" className="drawer-backdrop" aria-label="Đóng menu" tabIndex={-1} onClick={close} />
        <aside id="mobile-drawer" className="drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="drawer-head">
            <Brand onNavigate={close} />
            <button ref={closeRef} type="button" className="drawer-close" aria-label="Đóng menu" onClick={close}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <NavContent onNavigate={close} />
          <div className="drawer-foot">
            <ContactButton />
            <p className="nav-head">Giao diện</p>
            <ThemeToggle />
            <p className="drawer-note">Từ vựng hệ HSK 2.0 · phát âm bằng giọng đọc của trình duyệt</p>
          </div>
        </aside>
      </div>
    </>
  )
}

export default function App() {
  return (
    <HashRouter>
      <ScrollTop />
      {/* Dùng nút vì HashRouter lấy phần # của địa chỉ làm đường dẫn trang */}
      <button type="button" className="skip-link" onClick={() => document.getElementById('noi-dung')?.focus()}>Bỏ qua menu, tới nội dung</button>
      <div className="app">
        <Rail />
        <MobileNav />
        <main id="noi-dung" className="main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pinyin" element={<Pinyin />} />
            <Route path="/chu-han" element={<Hanzi />} />
            <Route path="/hsk/:level" element={<Level />} />
            <Route path="/flashcard" element={<Flashcards />} />
            <Route path="/kiem-tra" element={<Quiz />} />
            <Route path="/nghe-chep" element={<Dictation />} />
            <Route path="/tien-do" element={<Progress />} />
            <Route path="/giao-trinh/*" element={<Suspense fallback={<p className="muted">Đang tải giáo trình…</p>}><Boya /></Suspense>} />
            <Route path="/cua-hang" element={<Suspense fallback={<p className="muted">Đang tải bài cửa hàng…</p>}><Store /></Suspense>} />
            <Route path="/dich" element={<Suspense fallback={<p className="muted">Đang tải công cụ dịch…</p>}><Translate /></Suspense>} />
            <Route path="*" element={<Home />} />
          </Routes>
          <footer className="foot">
            Từ vựng theo hệ HSK 2.0 cũ (6 cấp). Đề cương HSK mới (công bố 11/2025, áp dụng từ 07/2026) có danh sách từ khác, chưa được đối chiếu hết trong dữ liệu này. Phát âm dùng giọng đọc có sẵn của trình duyệt. Tiến độ được lưu trên trình duyệt này.
          </footer>
        </main>
        <Mascot />
      </div>
    </HashRouter>
  )
}
