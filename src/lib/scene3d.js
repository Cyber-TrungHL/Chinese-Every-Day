// Cảnh 3D ở hero trang chủ: Tiểu Hạc bằng giấy gấp bay trên đảo núi nổi, quanh là các chữ Hán phát sáng.
// Hạc quay đầu theo chuột, vỗ cánh; bấm vào một chữ để nghe và xem nghĩa.
// Màu lấy từ biến CSS --h3d-* trên canvas nên đổi theo giao diện.
import * as THREE from 'three'

const CRANE_SIZE = 1.3

const SEASON_FX = {
  spring: { color: '#ffb3c7', fall: 1, sway: 1, size: 0.075 },
  summer: { color: '#fff3a0', fall: -0.35, sway: 0.6, size: 0.06 },
  autumn: { color: '#ff9a4d', fall: 1, sway: 1.3, size: 0.08 },
  winter: { color: '#ffffff', fall: 0.8, sway: 0.5, size: 0.07 },
}

function cssColor(el, name, fallback) {
  const v = getComputedStyle(el).getPropertyValue(name).trim()
  try {
    return new THREE.Color(v || fallback)
  } catch {
    return new THREE.Color(fallback)
  }
}

function glowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grd.addColorStop(0, 'rgba(255,255,255,1)')
  grd.addColorStop(0.3, 'rgba(255,255,255,.55)')
  grd.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grd
  g.fillRect(0, 0, 128, 128)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

// Ô kính tròn có chữ Hán phát sáng
function glyphTexture(hz, glow, ink) {
  const S = 256
  const c = document.createElement('canvas')
  c.width = c.height = S
  const g = c.getContext('2d')
  const bg = g.createRadialGradient(S / 2, S / 2, 10, S / 2, S / 2, S / 2)
  bg.addColorStop(0, `rgba(${glow},.30)`)
  bg.addColorStop(0.62, `rgba(${glow},.16)`)
  bg.addColorStop(1, `rgba(${glow},0)`)
  g.fillStyle = bg
  g.fillRect(0, 0, S, S)
  g.beginPath()
  g.arc(S / 2, S / 2, S * 0.36, 0, Math.PI * 2)
  g.strokeStyle = `rgba(${glow},.65)`
  g.lineWidth = 3
  g.stroke()
  g.font = `600 ${S * 0.42}px "Noto Serif SC", "Songti SC", "SimSun", serif`
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.shadowColor = `rgba(${glow},1)`
  g.shadowBlur = 26
  g.fillStyle = ink
  g.fillText(hz, S / 2, S / 2 + S * 0.02)
  g.shadowBlur = 0
  g.fillText(hz, S / 2, S / 2 + S * 0.02)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

function tri(points) {
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3))
  g.computeVertexNormals()
  return g
}

// Hạc giấy: thân có sống lưng, cổ và đuôi thon bốn mặt, cánh rộng gập hai khúc
function buildCrane(mat, wingMat, lineMat) {
  const crane = new THREE.Group()
  const addPart = (parent, geo, m) => {
    const mesh = new THREE.Mesh(geo, m)
    parent.add(mesh)
    parent.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 1), lineMat))
    return mesh
  }
  // Chóp bốn mặt từ đáy hình thoi tới đỉnh, dùng cho cổ và đuôi
  const spike = (a, b, w, tip) => {
    const l = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, w], r = [l[0], l[1], -w]
    return tri([a, l, tip, l, b, tip, b, r, tip, r, a, tip])
  }
  const F = [0.52, 0.02, 0], B = [-0.52, 0.02, 0], T = [0, 0.3, 0], D = [0, -0.34, 0], L = [0, 0.02, 0.24], R = [0, 0.02, -0.24]
  addPart(crane, tri([T, F, L, T, L, B, T, B, R, T, R, F, D, L, F, D, B, L, D, R, B, D, F, R]), mat)
  addPart(crane, spike([-0.2, 0.14, 0], [-0.46, -0.06, 0], 0.09, [-1.22, 0.62, 0]), mat)

  // Cổ + đầu xoay theo chuột, trục quay ở gốc cổ
  const neck = new THREE.Group()
  neck.position.set(0.34, 0.04, 0)
  crane.add(neck)
  addPart(neck, spike([-0.1, 0.1, 0], [0.16, -0.08, 0], 0.08, [0.5, 0.6, 0]), mat)
  const head = new THREE.Group()
  head.position.set(0.5, 0.58, 0)
  neck.add(head)
  addPart(head, spike([-0.02, 0.07, 0], [-0.06, -0.13, 0], 0.07, [0.4, -0.16, 0]), mat)

  // Hai cánh: khúc trong xoay quanh sống lưng, khúc ngoài gập thêm ở khuỷu nên vỗ mềm như giấy
  const wings = []
  for (const side of [1, -1]) {
    const z = 0.7 * side
    const pivot = new THREE.Group()
    pivot.position.set(0, 0.24, 0)
    crane.add(pivot)
    const f = [0.4, -0.04, 0], m = [0, 0.05, 0], b = [-0.42, -0.04, 0]
    const f1 = [0.24, 0, z], m1 = [-0.06, 0.07, z], b1 = [-0.36, 0, z]
    addPart(pivot, tri([f, m, f1, m, m1, f1, m, b, m1, b, b1, m1]), wingMat)
    const elbow = new THREE.Group()
    elbow.position.set(0, 0, z)
    pivot.add(elbow)
    const tip = [-0.2, 0.02, 0.78 * side], o = (p) => [p[0], p[1], 0]
    addPart(elbow, tri([o(f1), o(m1), tip, o(m1), o(b1), tip]), wingMat)
    wings.push({ pivot, elbow, side })
  }
  return { crane, neck, head, wings }
}

// Đảo núi nổi: khối đá, thảm cỏ, ba ngọn núi, thông và đèn lồng
function buildIsland(mats) {
  const island = new THREE.Group()
  const flat = (geo, m, x, y, z, s = 1, ry = 0) => {
    const mesh = new THREE.Mesh(geo, m)
    mesh.position.set(x, y, z)
    mesh.scale.setScalar(s)
    mesh.rotation.y = ry
    island.add(mesh)
    return mesh
  }
  const rock = flat(new THREE.ConeGeometry(1.7, 1.5, 7, 2), mats.rock, 0, -0.82, 0, 1, 0.3)
  rock.rotation.x = Math.PI
  rock.scale.set(1, 1, 0.82)
  flat(new THREE.CylinderGeometry(1.72, 1.6, 0.16, 7), mats.grass, 0, -0.02, 0, 1, 0.3).scale.z = 0.82
  const mountain = new THREE.ConeGeometry(0.6, 1.3, 5)
  const cap = new THREE.ConeGeometry(0.24, 0.52, 5)
  for (const [x, z, s] of [[-0.75, -0.55, 1.15], [-0.15, -0.8, 0.85], [0.75, -0.5, 0.95]]) {
    flat(mountain, mats.mountain, x, 0.64 * s, z, s, x)
    flat(cap, mats.snow, x, 0.64 * s + 0.4 * s, z, s, x)
  }
  const pine = new THREE.ConeGeometry(0.2, 0.5, 6)
  const trunk = new THREE.CylinderGeometry(0.035, 0.05, 0.22, 5)
  for (const [x, z, s] of [[1.1, 0.25, 1], [1.3, -0.05, 0.8], [-1.2, 0.2, 0.9], [-1.0, 0.45, 0.7], [0.5, 0.55, 0.6]]) {
    flat(trunk, mats.trunk, x, 0.15 * s, z, s)
    flat(pine, mats.pine, x, 0.42 * s, z, s)
    flat(pine, mats.pine, x, 0.6 * s, z, s * 0.75)
  }
  // Đèn lồng nhỏ treo trên cột
  flat(new THREE.CylinderGeometry(0.02, 0.02, 0.6, 5), mats.trunk, -0.45, 0.3, 0.6)
  const lantern = flat(new THREE.SphereGeometry(0.11, 12, 10), mats.lantern, -0.45, 0.62, 0.6)
  lantern.scale.y = 1.25
  // Mảnh đá vụn trôi dưới đảo
  const shard = new THREE.TetrahedronGeometry(0.16)
  const shards = [[-1.5, -1.2, 0.4], [1.45, -1.0, 0.2], [0.4, -1.9, 0.5]].map(([x, y, z], i) => {
    const m = flat(shard, mats.rock, x, y, z, 1 - i * 0.2)
    m.userData.y0 = y
    return m
  })
  return { island, lantern, shards }
}

export function createScene(canvas, { season = 'autumn', words = [], onPick, onReady } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setClearColor(0x000000, 0)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
  camera.position.set(0, 0.9, 9)
  camera.lookAt(0, 0.35, 0)

  const hemi = new THREE.HemisphereLight(0xffffff, 0x442266, 1.6)
  const sun = new THREE.DirectionalLight(0xffffff, 2.2)
  sun.position.set(-3, 5, 4)
  const rim = new THREE.DirectionalLight(0xffffff, 1.4)
  rim.position.set(4, 2, -4)
  const lamp = new THREE.PointLight(0xffb347, 2.2, 3.5, 2)
  lamp.position.set(-0.45, 0.62, 0.75)
  scene.add(hemi, sun, rim, lamp)

  const glowTex = glowTexture()
  const std = (o) => new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.75, metalness: 0, ...o })
  const mats = {
    crane: std({ side: THREE.DoubleSide, roughness: 0.55 }),
    wing: std({ side: THREE.DoubleSide, roughness: 0.55 }),
    line: new THREE.LineBasicMaterial({ transparent: true, opacity: 0.55 }),
    rock: std({}),
    grass: std({}),
    mountain: std({}),
    snow: std({ roughness: 0.4 }),
    pine: std({}),
    trunk: std({}),
    lantern: new THREE.MeshBasicMaterial({ color: 0xffb347, toneMapped: false }),
  }

  const world = new THREE.Group()
  scene.add(world)

  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }))
  halo.scale.setScalar(7.5)
  halo.position.set(0, 0.6, -2.5)
  world.add(halo)

  const { island, lantern, shards } = buildIsland(mats)
  island.position.y = -0.75
  world.add(island)
  const lanternGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffb347, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }))
  lanternGlow.scale.setScalar(0.7)
  lanternGlow.position.copy(lantern.position)
  island.add(lanternGlow)

  const { crane, neck, head, wings } = buildCrane(mats.crane, mats.wing, mats.line)
  const craneRoot = new THREE.Group()
  craneRoot.add(crane)
  craneRoot.position.set(0.1, 1.2, 0.6)
  craneRoot.scale.setScalar(0.001)
  world.add(craneRoot)

  // Chữ Hán bay vòng quanh
  const glyphs = words.slice(0, 8).map((w, i, arr) => {
    const mat = new THREE.SpriteMaterial({ transparent: true, depthWrite: false })
    const s = new THREE.Sprite(mat)
    s.userData = { word: w, a: (i / arr.length) * Math.PI * 2, h: ((i * 37) % 10) / 10, base: 0.62 }
    s.scale.setScalar(0.62)
    world.add(s)
    return s
  })

  // Hạt rơi theo mùa: cánh đào, đom đóm, lá phong, tuyết
  const N = 160
  const pos = new Float32Array(N * 3)
  const seed = new Float32Array(N)
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 9
    pos[i * 3 + 1] = Math.random() * 6 - 2.5
    pos[i * 3 + 2] = (Math.random() - 0.5) * 4
    seed[i] = Math.random() * 100
  }
  const pGeo = new THREE.BufferGeometry()
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const pMat = new THREE.PointsMaterial({ map: glowTex, size: 0.07, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 })
  const particles = new THREE.Points(pGeo, pMat)
  world.add(particles)
  let fx = SEASON_FX[season] || SEASON_FX.autumn

  // Lấy màu từ CSS
  const applyColors = () => {
    const c = (n, f) => cssColor(canvas, n, f)
    mats.crane.color.copy(c('--h3d-crane', '#ff7a6b'))
    mats.wing.color.copy(c('--h3d-wing', '#ffd2c2'))
    // Giấy mỏng hơi xuyên sáng: mặt khuất không bị ám tím
    for (const k of ['crane', 'wing']) mats[k].emissive.copy(mats[k].color).multiplyScalar(0.36)
    mats.line.color.copy(c('--h3d-crease', '#ffffff'))
    mats.rock.color.copy(c('--h3d-rock', '#5b5577'))
    mats.grass.color.copy(c('--h3d-grass', '#58b38a'))
    mats.mountain.color.copy(c('--h3d-mountain', '#7a86c8'))
    mats.snow.color.copy(c('--h3d-snow', '#f4f2ff'))
    mats.pine.color.copy(c('--h3d-pine', '#2f8a63'))
    mats.trunk.color.copy(c('--h3d-trunk', '#6b4a3a'))
    const accent = c('--h3d-accent', '#8f66ff')
    halo.material.color.copy(accent)
    hemi.groundColor.copy(accent).multiplyScalar(0.5)
    rim.color.copy(accent)
    const glow = c('--h3d-glyph-glow', '#a07bff')
    const rgb = `${Math.round(glow.r * 255)},${Math.round(glow.g * 255)},${Math.round(glow.b * 255)}`
    const ink = '#' + c('--h3d-glyph', '#ffffff').getHexString()
    halo.material.opacity = parseFloat(getComputedStyle(canvas).getPropertyValue('--h3d-halo')) || 0.5
    for (const s of glyphs) {
      s.material.map?.dispose()
      s.material.map = glyphTexture(s.userData.word.hz, rgb, ink)
      s.material.needsUpdate = true
    }
    pMat.color.set(fx.color)
    pMat.size = fx.size
    pMat.blending = parseFloat(getComputedStyle(canvas).getPropertyValue('--h3d-additive')) === 0 ? THREE.NormalBlending : THREE.AdditiveBlending
    pMat.needsUpdate = true
  }
  applyColors()
  // Phông chữ Hán có thể tải xong sau khi vẽ lần đầu
  document.fonts?.ready.then(() => !disposed && applyColors())

  // Bố cục: đặt cảnh vào điểm neo (bên phải trên máy tính, giữa trên điện thoại)
  let W = 1, H = 1, anchor = { x: 0, y: 0 }
  const layout = () => {
    const r = canvas.parentElement.getBoundingClientRect()
    W = Math.max(1, r.width)
    H = Math.max(1, r.height)
    renderer.setSize(W, H, false)
    const mobile = W < 760
    const size = mobile ? Math.min(W * 0.8, H * 0.94, 320) : Math.min(H * 0.95, W * 0.5, 600)
    anchor = mobile ? { x: W / 2, y: H * 0.47 } : { x: W * 0.73, y: H * 0.5 }
    camera.aspect = W / H
    const fov = THREE.MathUtils.degToRad(camera.fov)
    camera.position.z = (5.6 * H) / (size * 2 * Math.tan(fov / 2))
    camera.setViewOffset(W, H, W / 2 - anchor.x, H / 2 - anchor.y, W, H)
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(layout)
  ro.observe(canvas.parentElement)
  layout()

  // Chuột / chạm
  const look = new THREE.Vector2(), target = new THREE.Vector2()
  const ndc = new THREE.Vector2()
  let lastMove = -10
  let hovered = null
  const raycaster = new THREE.Raycaster()
  const pickAt = (clientX, clientY) => {
    const r = canvas.getBoundingClientRect()
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1)
    raycaster.setFromCamera(ndc, camera)
    return raycaster.intersectObjects(glyphs, false)[0]?.object || null
  }
  const onMove = (e) => {
    const r = canvas.getBoundingClientRect()
    target.x = THREE.MathUtils.clamp((e.clientX - r.left - anchor.x) / Math.max(W * 0.5, 360), -1.2, 1.2)
    target.y = THREE.MathUtils.clamp(-(e.clientY - r.top - anchor.y) / Math.max(H * 0.6, 320), -1.2, 1.2)
    lastMove = clock.elapsedTime
    if (e.pointerType === 'mouse' && e.clientY >= r.top && e.clientY <= r.bottom) {
      hovered = pickAt(e.clientX, e.clientY)
      canvas.style.cursor = hovered ? 'pointer' : ''
    }
  }
  const onDown = (e) => {
    const hit = pickAt(e.clientX, e.clientY)
    if (!hit) return
    const r = canvas.getBoundingClientRect()
    const p = hit.position.clone().applyMatrix4(world.matrixWorld).project(camera)
    hit.userData.pop = 1
    onPick?.(hit.userData.word, ((p.x + 1) / 2) * r.width, ((1 - p.y) / 2) * r.height)
  }
  window.addEventListener('pointermove', onMove, { passive: true })
  canvas.addEventListener('pointerdown', onDown)

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const m = reduce ? 0.25 : 1
  const clock = new THREE.Clock()
  let intro = 0, running = true, disposed = false, raf = 0, blinkAt = 2

  const io = new IntersectionObserver(([e]) => {
    running = e.isIntersecting
    if (running && !raf) loop()
  })
  io.observe(canvas)
  const mo = new MutationObserver(applyColors)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  const mq = window.matchMedia('(prefers-color-scheme: dark)')
  mq.addEventListener?.('change', applyColors)

  const loop = () => {
    raf = 0
    if (disposed || !running || document.hidden) {
      if (!disposed && running) raf = requestAnimationFrame(loop)
      return
    }
    const dt = Math.min(clock.getDelta(), 0.05)
    const t = clock.elapsedTime

    if (t - lastMove > 3.5) {
      target.x = Math.sin(t * 0.45) * 0.5
      target.y = Math.sin(t * 0.31 + 1.2) * 0.25
    }
    look.lerp(target, 1 - Math.pow(0.003, dt))

    if (intro < 1) {
      intro = Math.min(1, intro + dt * 1.2)
      const k = intro - 1
      craneRoot.scale.setScalar(Math.max(0.001, CRANE_SIZE * (1 + 2.4 * k * k * k + 1.4 * k * k)))
    }

    // Hạc bay lượn, quay mình và ngẩng/cúi đầu theo chuột
    const bob = Math.sin(t * 1.5) * 0.12 * m
    craneRoot.position.y = 1.2 + bob
    // Đứng chếch 3/4, mặt hướng về phía tiêu đề
    crane.rotation.y = -Math.PI / 2 - 0.95 + look.x * 0.85
    crane.rotation.z = look.y * 0.18 + Math.sin(t * 1.5 + 0.6) * 0.04 * m
    // Hơi chúc lưng về phía người xem để thấy mặt trên của cánh
    crane.rotation.x = 0.42 - look.x * 0.1
    neck.rotation.z = look.y * 0.35
    head.rotation.z = look.y * 0.25 + Math.sin(t * 2.3) * 0.05 * m
    const flap = Math.sin(t * 3.2) * 0.26 * m
    const bend = Math.sin(t * 3.2 - 0.9) * 0.3 * m
    for (const w of wings) {
      w.pivot.rotation.x = -w.side * (0.5 + flap)
      w.elbow.rotation.x = -w.side * (bend - 0.34)
    }
    // Thỉnh thoảng gật đầu chào
    if (t > blinkAt) {
      blinkAt = t + 4 + Math.random() * 4
      head.userData.nod = 1
    }
    if (head.userData.nod > 0) {
      head.userData.nod = Math.max(0, head.userData.nod - dt * 2.5)
      head.rotation.z -= Math.sin(head.userData.nod * Math.PI) * 0.45
    }

    world.rotation.y = look.x * 0.22
    world.rotation.x = -look.y * 0.06
    island.position.y = -0.75 + Math.sin(t * 0.8) * 0.05 * m
    for (const [i, s] of shards.entries()) {
      s.position.y = s.userData.y0 + Math.sin(t * 1.1 + i * 2) * 0.1 * m
      s.rotation.y += dt * 0.4 * m
    }
    lanternGlow.material.opacity = 0.7 + Math.sin(t * 3) * 0.12 * m
    lamp.intensity = 2 + Math.sin(t * 3) * 0.3 * m

    // Chữ bay theo quỹ đạo elip quanh hạc
    for (const s of glyphs) {
      const u = s.userData
      const a = u.a + t * 0.16 * m
      s.position.set(Math.cos(a) * 2.45, 0.35 + u.h * 1.3 + Math.sin(t * 0.9 + u.a * 3) * 0.12 * m, Math.sin(a) * 1.25)
      u.pop = Math.max(0, (u.pop || 0) - dt * 2)
      const want = u.base * (s === hovered ? 1.3 : 1) * (1 + Math.sin(u.pop * Math.PI) * 0.5)
      s.scale.setScalar(THREE.MathUtils.lerp(s.scale.x, want, 1 - Math.pow(0.001, dt)))
      s.material.opacity = 0.55 + (Math.sin(a) + 1) * 0.225
    }

    // Hạt rơi
    const arr = pGeo.attributes.position.array
    for (let i = 0; i < N; i++) {
      const j = i * 3
      arr[j + 1] -= fx.fall * dt * (0.25 + (seed[i] % 1) * 0.3) * m
      arr[j] += Math.sin(t * 0.8 + seed[i]) * dt * 0.15 * fx.sway * m
      if (arr[j + 1] < -2.6) arr[j + 1] = 3.5
      if (arr[j + 1] > 3.5) arr[j + 1] = -2.6
    }
    pGeo.attributes.position.needsUpdate = true
    if (fx.fall < 0) pMat.opacity = 0.55 + Math.sin(t * 2) * 0.35

    renderer.render(scene, camera)
    raf = requestAnimationFrame(loop)
  }
  loop()
  onReady?.()

  return {
    setSeason(next) {
      fx = SEASON_FX[next] || SEASON_FX.autumn
      pMat.opacity = 0.9
      applyColors()
    },
    dispose() {
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      mq.removeEventListener?.('change', applyColors)
      window.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerdown', onDown)
      scene.traverse((o) => {
        o.geometry?.dispose()
        const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []
        for (const mt of ms) {
          mt.map?.dispose()
          mt.dispose()
        }
      })
      glowTex.dispose()
      renderer.dispose()
    },
  }
}
