import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const cardTextureWidth = 640
const cardTextureHeight = 800

function createCardTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = cardTextureWidth
  canvas.height = cardTextureHeight
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

function drawImageCover(ctx, image, x, y, width, height) {
  if (!image) return
  const ratio = Math.max(width / image.naturalWidth, height / image.naturalHeight)
  const sourceWidth = width / ratio
  const sourceHeight = height / ratio
  ctx.drawImage(
    image,
    (image.naturalWidth - sourceWidth) / 2,
    (image.naturalHeight - sourceHeight) / 2,
    sourceWidth, sourceHeight,
    x, y, width, height,
  )
}

function drawCardText(ctx, text, y, lineHeight) {
  let line = ''
  for (const word of text.split(' ')) {
    const candidate = line ? line + ' ' + word : word
    if (line && ctx.measureText(candidate).width > 550) {
      ctx.fillText(line, 45, y)
      y += lineHeight
      line = word
    } else {
      line = candidate
    }
  }
  ctx.fillText(line, 45, y)
  return y
}

function drawServiceTexture(texture, card, image, isDeliverable) {
  const ctx = texture.image.getContext('2d')
  ctx.textBaseline = 'top'
  const accent = isDeliverable ? '#655a70' : '#cbe0e7'
  ctx.fillStyle = isDeliverable ? '#fff' : '#17151b'
  ctx.fillRect(0, 0, 640, 800)
  if (isDeliverable) {
    ctx.fillStyle = '#cbe0e7'
    ctx.fillRect(0, 0, 640, 92)
  }
  ctx.fillStyle = accent
  ctx.font = '700 23px system-ui'
  ctx.fillText('SOMASUNDAR S', 45, 45)
  ctx.fillStyle = isDeliverable ? accent : '#fff'
  ctx.font = '650 76px system-ui'
  card.title.forEach((line, index) => ctx.fillText(line, 45, 126 + index * 78, 550))
  ctx.fillStyle = accent
  ctx.fillRect(45, 320, 550, 2)
  ctx.font = '27px system-ui'
  const detailY = drawCardText(ctx, card.detail, 343, 32)
  const imageTop = Math.max(413, detailY + 48)
  if (image) {
    drawImageCover(ctx, image, 45, imageTop, 550, 746 - imageTop)
  } else {
    ctx.font = '32px system-ui'
    drawCardText(ctx, card.description, imageTop, 45)
  }
  texture.needsUpdate = true
}
function drawHeroHeadline(canvas) {
  const width = 2048
  const height = 900
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, width, height)

  const text = 'SOMASUNDAR'
  const letterHeights = [1, 0.86, 1, 0.93, 0.85, 0.97, 0.91]
  ctx.fillStyle = '#655a70'
  ctx.textBaseline = 'alphabetic'
  ctx.font = '900 200px "FONTSPRING DEMO - Hardbop", Helvetica, Arial, sans-serif'

  const letters = Array.from(text, (letter) => ({ letter, metrics: ctx.measureText(letter) }))
  const gap = 5
  const lineWidth = letters.reduce((total, { metrics }) => total + metrics.width, 0) + gap * (letters.length - 1)
  const scaleX = width * 0.982 / lineWidth
  let x = width * 0.009
  letters.forEach(({ letter, metrics }, index) => {
    if (letter !== ' ') {
      const ascent = metrics.actualBoundingBoxAscent || 140
      const descent = metrics.actualBoundingBoxDescent || 0
      const scaleY = height * 0.865 * letterHeights[index % letterHeights.length] / (ascent + descent)
      ctx.setTransform(scaleX, 0, 0, scaleY, x, height * 0.084 + ascent * scaleY)
      ctx.fillText(letter, 0, 0)
    }
    x += (metrics.width + gap) * scaleX
  })
  ctx.resetTransform()
}

function createCurvedPlaneGeometry(width, height, radius, segments = 32) {
  const geometry = new THREE.PlaneGeometry(width, height, segments, 1)
  const pos = geometry.attributes.position

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const angle = x / radius
    pos.setX(i, radius * Math.sin(angle))
    pos.setZ(i, radius * Math.cos(angle))
  }

  geometry.computeVertexNormals()
  return geometry
}

function createShowcaseGeometry(width, height, isRear) {
  const geometry = new THREE.PlaneGeometry(width, height, 8, 32)
  const position = geometry.attributes.position
  for (let index = 0; index < position.count; index++) {
    const x = position.getX(index)
    const y = position.getY(index)
    if (isRear) {
      const down = 0.5 - y / height
      const bend = down * down
      position.setXYZ(
        index,
        x + bend * 0.71,
        y + bend * 0.29,
        -bend * 0.84,
      )
    } else {
      position.setZ(index, -0.08 * y * y)
    }
  }
  geometry.computeVertexNormals()
  return geometry
}

function drawShowcaseTexture(texture, card, index, image) {
  const ctx = texture.image.getContext('2d')
  const rear = index === 0
  ctx.textBaseline = 'top'
  ctx.fillStyle = rear ? '#18151c' : '#fff'
  ctx.fillRect(0, 0, 640, 800)

  if (rear) {
    ctx.fillStyle = '#fff'
    ctx.font = '600 25px system-ui'
    ctx.fillText('SOMASUNDAR S', 38, 54)
    ctx.fillStyle = '#b1a4b5'
    ctx.beginPath()
    ctx.roundRect(32, 117, 576, 644, 19)
    ctx.fill()
    ctx.fillStyle = '#292432'
    ctx.font = '650 54px system-ui'
    ctx.fillText(card.title[0], 60, 152, 519)
    ctx.font = '25px system-ui'
    ctx.fillText(card.detail, 61, 306, 519)
    ctx.fillStyle = '#cbe0e7'
    ctx.fillRect(60, 417, 519, 304)
    drawImageCover(ctx, image, 60, 417, 519, 304)
  } else {
    ctx.fillStyle = '#655a70'
    ctx.font = '700 23px system-ui'
    ctx.fillText('SOMASUNDAR S', 30, 16)
    ctx.fillRect(0, 54, 640, 726)
    drawImageCover(ctx, image, 0, 54, 640, 726)
    ctx.fillStyle = '#18151c'
    ctx.fillRect(38, 109, 564, 624)
    ctx.fillStyle = '#fff'
    ctx.font = '650 56px system-ui'
    ctx.fillText(card.title[0], 65, 140, 506)
    ctx.fillStyle = '#cbe0e7'
    ctx.font = '24px system-ui'
    ctx.fillText(card.detail, 67, 310, 506)
    ctx.fillRect(67, 359, 506, 2)
    drawImageCover(ctx, image, 67, 390, 506, 249)
  }
  texture.needsUpdate = true
}
export default function CurvedCardCanvas({ motionRef, variant = 'hero', serviceCards }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const isShowcase = variant === 'showcase'
    const isServices = variant === 'services'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      100,
    )
    camera.position.set(0, isShowcase ? -0.3 : 0.05, 6.85)
    const fitCameraToViewport = () => {
      const narrowFit = isShowcase ? 5.8 : isServices ? 4.2 : 2.5
      const distance = isServices ? 7.3 : 7.5
      const portraitFit = variant === 'hero' ? Math.max(0, 0.8 / camera.aspect - 1) * 4 : 0
      camera.position.z = distance + Math.max(0, 1.3 - camera.aspect) * narrowFit + portraitFit
    }
    fitCameraToViewport()

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    } catch {
      return
    }
    container.dataset.webgl = 'true'
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.appendChild(renderer.domElement)

    // Place the headline inside the cylinder so the front cards overlap it.
    // Front cards (z > 0) render IN FRONT of the text,
    // Back cards (z < 0) render BEHIND the text (visible through letter gaps).
    const textCanvas = document.createElement('canvas')
    drawHeroHeadline(textCanvas)
    const textTexture = new THREE.CanvasTexture(textCanvas)
    textTexture.colorSpace = THREE.SRGBColorSpace
    textTexture.anisotropy = 8

    const textWidth = 9.6
    const textHeight = 4.2
    const textGeometry = new THREE.PlaneGeometry(textWidth, textHeight)

    const textMaterial = new THREE.MeshBasicMaterial({
      map: textTexture,
      transparent: true,
      alphaTest: 0.2,
      depthWrite: true,
    })
    const textMesh = new THREE.Mesh(textGeometry, textMaterial)
    textMesh.position.set(0, 0, 0)
    textMesh.visible = variant === 'hero'
    scene.add(textMesh)

    const fitTextToViewport = () => {
      const vFov = (camera.fov * Math.PI) / 180
      const visibleHeight = 2 * Math.tan(vFov / 2) * camera.position.z
      const visibleWidth = visibleHeight * camera.aspect
      textMesh.scale.set(
        (visibleWidth * 0.92) / textWidth,
        (visibleHeight * Math.min(0.81, camera.aspect * 0.95)) / textHeight,
        1,
      )
      textMesh.position.y = visibleHeight * 0.035
    }
    fitTextToViewport()

    // Explicitly load Hardbop Black (900) from @font-face, then re-draw
    let disposed = false
    Promise.all([
      document.fonts?.load('900 200px "FONTSPRING DEMO - Hardbop"'),
      document.fonts?.ready,
    ]).then(() => {
      if (disposed) return
      drawHeroHeadline(textCanvas)
      textTexture.needsUpdate = true
    })

    // Tilted diagonal cylinder matching the reference image
    const ribbonGroup = new THREE.Group()
    ribbonGroup.rotation.z = 0.36
    ribbonGroup.rotation.x = isServices ? 0.12 : 0.2
    ribbonGroup.position.set(0.05, -0.05, 0)
    if (isServices) ribbonGroup.position.y = 0.25
    if (isShowcase) {
      ribbonGroup.position.set(0.04, -0.42, 0)
      ribbonGroup.rotation.set(0, 0, 0)
    }
    scene.add(ribbonGroup)

    const cards = serviceCards
    const angleStep = (Math.PI * 2) / cards.length
    const radius = isServices ? 3.3 : 2.18
    // Keep each curved card inside its angular slot, with space between cards.
    const cardW = Math.min(isServices ? 2.38 : 2.05, radius * angleStep * 0.9)
    const cardH = isServices ? cardW * (cardTextureHeight / cardTextureWidth) : 1.98
    const geometries = isShowcase
      ? [createShowcaseGeometry(1.96, 2.94, true), createShowcaseGeometry(2.08, 3.06, false)]
      : [createCurvedPlaneGeometry(cardW, cardH, radius, 32)]

    // Translucent slate back material for cards wrapping behind the cylinder
    const backMaterial = new THREE.MeshBasicMaterial({
      color: 0x334155,
      transparent: true,
      opacity: 0.28,
      side: THREE.BackSide,
      depthWrite: false,
    })

    const textures = []
    const frontMaterials = []
    const cardPivots = []

    const imageLoads = new Map()

    cards.forEach((card, index) => {
      const texture = createCardTexture()
      const draw = (image) => {
        if (isShowcase) drawShowcaseTexture(texture, card, index, image)
        else drawServiceTexture(texture, card, image, isServices)
      }
      draw()
      if (card.image) {
        if (!imageLoads.has(card.image)) {
          const image = new Image()
          image.src = card.image
          imageLoads.set(card.image, image.decode().then(() => image, () => null))
        }
        imageLoads.get(card.image).then((image) => {
          if (!disposed && image) draw(image)
        })
      }
      textures.push(texture)

      const frontMaterial = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.FrontSide,
      })
      frontMaterials.push(frontMaterial)

      const geometry = geometries[isShowcase ? index : 0]
      const frontMesh = new THREE.Mesh(geometry, frontMaterial)

      const pivot = new THREE.Group()
      if (!isShowcase) pivot.add(new THREE.Mesh(geometry, backMaterial))
      pivot.add(frontMesh)
      pivot.userData.baseAngle = index * angleStep
      if (isShowcase) {
        pivot.position.set(index === 0 ? -0.88 : 0.69, 0, index === 0 ? -0.1 : 0.42)
      }
      ribbonGroup.add(pivot)
      cardPivots.push(pivot)
    })

    let isDragging = false
    let isHovered = false
    let lastPointerX = 0
    let dragOffset = 0
    let targetDragOffset = 0
    let autoPhase = variant === 'hero' ? 0.35 : 0
    let pointerX = 0
    let pointerY = 0
    let tiltX = 0
    let tiltY = 0
    let lastTime = performance.now()
    let visible = true
    let rafId = 0
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(container)

    const onPointerDown = (e) => {
      isDragging = true
      lastPointerX = e.clientX
      container.style.cursor = 'grabbing'
    }

    const onKeyDown = (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      targetDragOffset += event.key === 'ArrowLeft' ? angleStep : -angleStep
    }
    const onPointerEnter = () => { isHovered = true }
    const onPointerLeave = () => { isHovered = false }

    const onPointerMove = (e) => {
      if (isShowcase) {
        const bounds = container.getBoundingClientRect()
        const x = (e.clientX - bounds.left) / bounds.width
        const y = (e.clientY - bounds.top) / bounds.height
        const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1
        pointerX = inside ? x * 2 - 1 : 0
        pointerY = inside ? y * 2 - 1 : 0
        return
      }
      if (!isDragging) return
      const deltaX = e.clientX - lastPointerX
      lastPointerX = e.clientX
      targetDragOffset += deltaX * 0.006
    }

    const onPointerUp = () => {
      isDragging = false
      if (!isShowcase) container.style.cursor = 'grab'
    }

    const handleResize = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      if (!w || !h) return
      camera.aspect = w / h
      fitCameraToViewport()
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      fitTextToViewport()
    }

    if (!isShowcase) {
      container.style.cursor = 'grab'
      container.addEventListener('pointerdown', onPointerDown)
    }
    if (isServices) {
      container.addEventListener('keydown', onKeyDown)
      container.addEventListener('pointerenter', onPointerEnter)
      container.addEventListener('pointerleave', onPointerLeave)
    }
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      rafId = requestAnimationFrame(animate)
      if (!visible) return

      const { hero = 0, showcase = 0, services = 0, reduced = false } = motionRef?.current ?? {}
      if (isServices && reduced) return
      if (isShowcase) {
        if (!reduced) autoPhase += dt * 1.45
        tiltX = THREE.MathUtils.damp(tiltX, reduced ? 0 : pointerX, 4, dt)
        tiltY = THREE.MathUtils.damp(tiltY, reduced ? 0 : pointerY, 4, dt)
        const lift = reduced ? 0 : showcase
        ribbonGroup.rotation.set(tiltY * 0.16, tiltX * 0.24, lift * 0.16)
        ribbonGroup.position.y = -0.4 + lift * 0.26
        cardPivots.forEach((pivot, index) => {
          const face = index === 1
          const wave = reduced ? 0 : Math.sin(autoPhase + index * 1.2)
          pivot.position.y = (face ? -0.09 : 0.03) + wave * 0.06
          pivot.rotation.set(-0.04 + wave * 0.06, face ? -0.11 : 0.17, (face ? -0.34 : 0.34) + wave * 0.035)
        })
      } else {
        const paused = isServices && (isHovered || document.activeElement === container)
        if (!isDragging && !reduced && !paused) autoPhase += dt * (isServices ? 0.38 : 0.22)
        dragOffset = THREE.MathUtils.damp(dragOffset, targetDragOffset, 10, dt)
        const scrollBoost = reduced ? 0 : isServices ? services * Math.PI : hero * 1.4
        const globalAngle = autoPhase + dragOffset + scrollBoost
        ribbonGroup.rotation.z = isServices ? 0.12 : 0.36 - Math.min(scrollBoost, 1.2) * 0.19
        cardPivots.forEach((pivot) => {
          pivot.rotation.y = pivot.userData.baseAngle + globalAngle
        })
      }

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      disposed = true
      observer.disconnect()
      resizeObserver.disconnect()
      delete container.dataset.webgl
      cancelAnimationFrame(rafId)
      container.removeEventListener('pointerdown', onPointerDown)
      container.removeEventListener('keydown', onKeyDown)
      container.removeEventListener('pointerenter', onPointerEnter)
      container.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)

      textGeometry.dispose()
      textMaterial.dispose()
      textTexture.dispose()
      geometries.forEach((geometry) => geometry.dispose())
      backMaterial.dispose()
      frontMaterials.forEach((m) => m.dispose())
      textures.forEach((t) => t.dispose())
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [motionRef, serviceCards, variant])

  return (
    <div
      ref={containerRef}
      className={'card-canvas card-canvas--' + variant}
      role={variant === 'services' ? 'group' : undefined}
      aria-label={variant === 'services'
        ? 'Interactive 3D project cards. Use the left and right arrow keys to rotate.'
        : variant === 'showcase' ? 'Curved Easevia and Namio project cards' : 'Interactive 3D carousel of selected projects'}
      tabIndex={variant === 'services' ? 0 : undefined}
    >
      {variant === 'hero' && <span aria-hidden="true">Somasundar</span>}
    </div>
  )
}
