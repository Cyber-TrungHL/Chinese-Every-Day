import { useEffect, useRef, useState } from 'react'
import { wordsOf } from '../data/hsk'
import { sample } from '../lib/pinyin'
import { isHan } from '../lib/strokes'
import { speak } from '../lib/speak'
import { setMascot } from '../lib/mascot'
import { Py } from './ui'

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

// Cảnh 3D ở hero: tải Three.js riêng (không làm chậm trang), máy không hỗ trợ WebGL thì chỉ hiện nền phát sáng.
export function Hero3D({ season }) {
  const canvasRef = useRef(null)
  const apiRef = useRef(null)
  const [state, setState] = useState('loading') // loading | ready | off
  const [pick, setPick] = useState(null)
  const hideTimer = useRef()
  const [words] = useState(() => sample(wordsOf(1).filter((w) => [...w.hz].length === 1 && isHan(w.hz)), 8))

  useEffect(() => {
    if (!hasWebGL()) {
      setState('off')
      return undefined
    }
    let dead = false
    import('../lib/scene3d')
      .then(({ createScene }) => {
        if (dead || !canvasRef.current) return
        apiRef.current = createScene(canvasRef.current, {
          season,
          words,
          onReady: () => setState('ready'),
          onPick: (word, x, y) => {
            speak(word.hz)
            setMascot('cheer', 1400)
            setPick({ word, x, y, key: Date.now() })
            clearTimeout(hideTimer.current)
            hideTimer.current = setTimeout(() => setPick(null), 4200)
          },
        })
      })
      .catch(() => !dead && setState('off'))
    return () => {
      dead = true
      clearTimeout(hideTimer.current)
      apiRef.current?.dispose()
      apiRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    apiRef.current?.setSeason(season)
  }, [season])

  return (
    <div className={`hero3d is-${state}`} aria-hidden={state !== 'ready'}>
      <div className="hero3d-glow" />
      <canvas ref={canvasRef} className="hero3d-canvas" />
      {state === 'loading' && <span className="hero3d-loader" />}
      {state === 'ready' && <p className="hero3d-hint">Bấm vào chữ đang bay để nghe đọc ✦</p>}
      {pick && (
        <div key={pick.key} className="hero3d-pick" style={{ left: pick.x, top: pick.y }} role="status">
          <span className="hz" lang="zh">{pick.word.hz}</span>
          <span>
            <Py text={pick.word.py} />
            <small>{pick.word.vi}</small>
          </span>
        </div>
      )}
    </div>
  )
}
