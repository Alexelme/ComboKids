// @ts-nocheck
import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from 'ogl'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import './CircularGallery.css'

export type CircularGalleryItem = { image: string; text: string; href?: string }

const vertex = `
  precision highp float;
  attribute vec3 position;
  attribute vec2 uv;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uTime;
  uniform float uSpeed;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    p.z = (sin(p.x * 4.0 + uTime) * 1.5 + cos(p.y * 2.0 + uTime) * 1.5) * (0.04 + uSpeed * 0.35);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

const fragment = `
  precision highp float;
  uniform vec2 uImageSizes;
  uniform vec2 uPlaneSizes;
  uniform sampler2D tMap;
  uniform float uBorderRadius;
  varying vec2 vUv;
  float roundedBoxSDF(vec2 p, vec2 b, float r) {
    vec2 d = abs(p) - b;
    return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0) - r;
  }
  void main() {
    vec2 ratio = vec2(
      min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
      min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
    );
    vec2 uv = vec2(vUv.x * ratio.x + (1.0 - ratio.x) * 0.5, vUv.y * ratio.y + (1.0 - ratio.y) * 0.5);
    vec4 color = texture2D(tMap, uv);
    float d = roundedBoxSDF(vUv - 0.5, vec2(0.5 - uBorderRadius), uBorderRadius);
    float alpha = 1.0 - smoothstep(-0.002, 0.002, d);
    gl_FragColor = vec4(color.rgb, alpha);
  }
`

export default function CircularGallery({ items, bend = 2.4, borderRadius = 0.035, scrollSpeed = 1.5, scrollEase = 0.075, captionAction }: { items: CircularGalleryItem[]; bend?: number; borderRadius?: number; scrollSpeed?: number; scrollEase?: number; captionAction?: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const activeIndexRef = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container || !items.length) return

    const renderer = new Renderer({ alpha: true, antialias: false, dpr: Math.min(window.devicePixelRatio || 1, 1.5) })
    const gl = renderer.gl
    gl.clearColor(0, 0, 0, 0)
    container.appendChild(gl.canvas)
    const camera = new Camera(gl)
    camera.fov = 45
    camera.position.z = 20
    const scene = new Transform()
    const geometry = new Plane(gl, { widthSegments: 24, heightSegments: 16 })
    const repeatedItems = items.concat(items)
    let visible = false
    const media = repeatedItems.map((item, index) => {
      const texture = new Texture(gl, { generateMipmaps: false })
      const program = new Program(gl, { vertex, fragment, depthTest: false, depthWrite: false, transparent: true, uniforms: { tMap: { value: texture }, uPlaneSizes: { value: [0, 0] }, uImageSizes: { value: [1, 1] }, uSpeed: { value: 0 }, uTime: { value: Math.random() * 100 }, uBorderRadius: { value: borderRadius } } })
      const mesh = new Mesh(gl, { geometry, program })
      mesh.setParent(scene)
      const image = new Image()
      image.decoding = 'async'
      image.src = item.image
      image.onload = () => { texture.image = image; program.uniforms.uImageSizes.value = [image.naturalWidth, image.naturalHeight]; if (visible) renderer.render({ scene, camera }) }
      return { item, index, mesh, program, width: 0, widthTotal: 0, x: 0, extra: 0 }
    })

    let screen = { width: 0, height: 0 }
    let viewport = { width: 0, height: 0 }
    let raf = 0
    let running = false
    let current = 0
    let target = 0
    let last = 0

    const resize = () => {
      screen = { width: container.clientWidth, height: container.clientHeight }
      if (!screen.width || !screen.height) return
      renderer.setSize(screen.width, screen.height)
      camera.perspective({ aspect: screen.width / screen.height })
      const fov = (camera.fov * Math.PI) / 180
      viewport = { height: 2 * Math.tan(fov / 2) * camera.position.z, width: 2 * Math.tan(fov / 2) * camera.position.z * camera.aspect }
      const scale = screen.height / 1500
      const planeHeight = (viewport.height * (900 * scale)) / screen.height
      const planeWidth = (viewport.width * (700 * scale)) / screen.width
      media.forEach((entry) => {
        entry.mesh.scale.set(planeWidth, planeHeight, 1)
        entry.program.uniforms.uPlaneSizes.value = [planeWidth, planeHeight]
        entry.width = planeWidth + 2
        entry.widthTotal = entry.width * repeatedItems.length
        // Start from the second repeated set so the initial frame has cards
        // on both sides of the centered first item.
        entry.x = entry.width * (entry.index - items.length)
      })
      if (visible) renderer.render({ scene, camera })
    }

    const stopLoop = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
      running = false
    }

    const startLoop = () => {
      if (!visible || running) return
      running = true
      raf = window.requestAnimationFrame(update)
    }

    const update = () => {
      if (!visible) { stopLoop(); return }
      current += (target - current) * scrollEase
      const delta = current - last
      const direction = delta >= 0 ? 1 : -1
      media.forEach((entry) => {
        const x = entry.x - current - entry.extra
        entry.mesh.position.x = x
        const limit = viewport.width / 2
        if (bend === 0) { entry.mesh.position.y = 0; entry.mesh.rotation.z = 0 } else {
          const bendAbs = Math.abs(bend)
          const radius = (limit * limit + bendAbs * bendAbs) / (2 * bendAbs)
          const effectiveX = Math.min(Math.abs(x), limit)
          const arc = radius - Math.sqrt(Math.max(radius * radius - effectiveX * effectiveX, 0))
          entry.mesh.position.y = bend > 0 ? -arc : arc
          entry.mesh.rotation.z = bend > 0 ? -Math.sign(x) * Math.asin(effectiveX / radius) : Math.sign(x) * Math.asin(effectiveX / radius)
        }
        entry.program.uniforms.uTime.value += Math.abs(delta) > 0.001 ? 0.02 : 0
        entry.program.uniforms.uSpeed.value = delta * scrollSpeed
        const half = entry.mesh.scale.x / 2
        if (direction > 0 && x + half < -viewport.width / 2) entry.extra -= entry.widthTotal
        if (direction < 0 && x - half > viewport.width / 2) entry.extra += entry.widthTotal
      })
      last = current
      renderer.render({ scene, camera })
      if (Math.abs(target - current) > 0.01) raf = window.requestAnimationFrame(update)
      else { current = target; last = target; raf = 0; running = false }
    }

    const snap = () => {
      const width = media[0]?.width || 1
      const itemIndex = Math.round(Math.abs(target) / width)
      target = target < 0 ? -itemIndex * width : itemIndex * width
      const nextIndex = ((itemIndex % items.length) + items.length) % items.length
      activeIndexRef.current = nextIndex
      setActiveIndex(nextIndex)
    }
    const onClick = () => { target += media[0]?.width || 1; snap(); startLoop() }
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'ArrowRight') target += (media[0]?.width || 1); if (event.key === 'ArrowLeft') target -= (media[0]?.width || 1); if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); snap(); startLoop() } }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) {
        renderer.render({ scene, camera })
        // Run one frame as soon as the gallery enters the viewport so the
        // initial item positions are painted before the user interacts.
        startLoop()
      } else stopLoop()
    }, { rootMargin: '160px' })
    visibilityObserver.observe(container)
    container.addEventListener('click', onClick)
    container.addEventListener('keydown', onKeyDown)
    return () => { stopLoop(); resizeObserver.disconnect(); visibilityObserver.disconnect(); container.removeEventListener('click', onClick); container.removeEventListener('keydown', onKeyDown); gl.getExtension('WEBGL_lose_context')?.loseContext(); gl.canvas.remove() }
  }, [items, bend, borderRadius, scrollEase, scrollSpeed])

  return <div className="circular-gallery-shell"><div ref={containerRef} className="circular-gallery" tabIndex={0} role="region" aria-label="Circular product gallery. Drag or use arrow keys to navigate." /><div className="circular-gallery-caption"><span className="circular-gallery-caption-index">0{activeIndex + 1}</span><span>{items[activeIndex]?.text}</span>{captionAction}</div></div>
}
