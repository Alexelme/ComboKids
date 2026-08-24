import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import gsap from 'gsap'
import './AccordionGallery.css'

export type AccordionGalleryItem = { image: string; label: string; alt?: string; href: string }

type AccordionGalleryProps = {
  items: AccordionGalleryItem[]
  defaultIndex?: number
  accentColor?: string
  overlayColor?: string
  textColor?: string
  height?: number
  gap?: number
  radius?: number
  expandRatio?: number
  duration?: number
  ease?: string
  parallax?: number
  tilt?: number
  stagger?: number
  showLabels?: boolean
  className?: string
}

export default function AccordionGallery({ items, defaultIndex = 0, accentColor = '#db745d', overlayColor = '#365447', textColor = '#f6f0e6', height = 430, gap = 10, radius = 0, expandRatio = 0.52, duration = 0.6, ease = 'power3.out', parallax = 0.5, tilt = 5, stagger = 0.06, showLabels = true, className = '' }: AccordionGalleryProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const panelRefs = useRef<Array<HTMLAnchorElement | null>>([])
  const mediaRefs = useRef<Array<HTMLSpanElement | null>>([])
  const barRefs = useRef<Array<HTMLSpanElement | null>>([])
  const textRefs = useRef<Array<HTMLSpanElement | null>>([])
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const firstRunRef = useRef(true)
  const mediaSizeRef = useRef(320)
  const count = items.length
  const [active, setActive] = useState(Math.min(Math.max(defaultIndex, 0), Math.max(count - 1, 0)))
  const prefersReduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const applyLayout = useCallback((animate: boolean) => {
    const panels = panelRefs.current
    if (!panels.length) return
    const ratio = Math.min(Math.max(expandRatio, 0.2), 0.9)
    const grow = count > 1 ? (ratio * (count - 1)) / (1 - ratio) : 1
    timelineRef.current?.kill()
    const durationValue = animate && !prefersReduced ? duration : 0
    const timeline = gsap.timeline()
    panels.forEach((panel, index) => {
      if (!panel) return
      const isActive = index === active
      const media = mediaRefs.current[index]
      const bar = barRefs.current[index]
      const text = textRefs.current[index]
      const rotation = isActive ? 0 : index < active ? tilt : -tilt
      timeline.to(panel, { flexGrow: isActive ? grow : 1, rotateY: rotation, duration: durationValue, ease }, 0)
      if (media) {
        const drift = Math.max(-1.5, Math.min(1.5, active - index))
        timeline.to(media, { xPercent: -50, yPercent: -50, x: isActive ? 0 : drift * parallax * mediaSizeRef.current * 0.06, filter: 'grayscale(0)', duration: durationValue, ease }, 0)
      }
      if (showLabels && bar && text) timeline.to([bar, text], { opacity: isActive ? 1 : 0, x: isActive ? 0 : -14, duration: isActive ? durationValue : durationValue * 0.6, ease, stagger: prefersReduced ? 0 : stagger }, 0)
    })
    timelineRef.current = timeline
  }, [active, count, duration, ease, expandRatio, parallax, prefersReduced, showLabels, stagger, tilt])

  useEffect(() => {
    const element = rootRef.current
    if (!element || !count) return
    const measure = () => {
      const usable = Math.max(element.getBoundingClientRect().width - gap * (count - 1), 120)
      mediaSizeRef.current = Math.max(160, usable * Math.min(Math.max(expandRatio, 0.2), 0.9) * 1.22)
      applyLayout(!firstRunRef.current)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [applyLayout, count, expandRatio, gap])

  useEffect(() => {
    applyLayout(!firstRunRef.current)
    firstRunRef.current = false
    return () => { timelineRef.current?.kill() }
  }, [applyLayout])

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLAnchorElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); setActive((index + 1) % count) }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); setActive((index - 1 + count) % count) }
  }

  if (!count) return null
  const style = { '--ag-accent': accentColor, '--ag-overlay': overlayColor, '--ag-text': textColor, '--ag-gap': `${gap}px`, '--ag-radius': `${radius}px`, height: `${height}px` } as CSSProperties

  return <div ref={rootRef} className={`accordion-gallery${className ? ` ${className}` : ''}`} style={style} role="list" aria-label="Product range gallery">
    {items.map((item, index) => {
      const isActive = index === active
      return <a key={item.label} ref={(element) => { panelRefs.current[index] = element }} className={`ag-panel${isActive ? ' ag-panel--active' : ''}`} href={item.href} onClick={(event) => { if (!isActive) { event.preventDefault(); setActive(index) } }} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onKeyDown={(event) => handleKeyDown(index, event)} role="listitem" tabIndex={0} aria-current={isActive ? 'true' : undefined} aria-label={item.label}>
        <span className="ag-panel__frame"><span className="ag-panel__media" ref={(element) => { mediaRefs.current[index] = element }}><img src={item.image} alt={item.alt ?? item.label} draggable="false" loading="lazy" decoding="async" /></span><span className="ag-panel__overlay" aria-hidden="true" /></span>
        {showLabels && <span className="ag-panel__label" aria-hidden="true"><span className="ag-panel__bar" ref={(element) => { barRefs.current[index] = element }} /><span className="ag-panel__text" ref={(element) => { textRefs.current[index] = element }}>{item.label}</span></span>}
      </a>
    })}
  </div>
}
