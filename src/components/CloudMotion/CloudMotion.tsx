import { useEffect, useRef } from 'react'

interface TrailPoint { x: number; y: number; at: number }

/** Fine cursor traces over the photo. Cloud drift itself is handled by CSS. */
export function CloudMotion() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const hero = canvas?.closest<HTMLElement>('.hero')
    const image = hero?.querySelector<HTMLImageElement>('.hero-sky')
    const context = canvas?.getContext('2d')
    if (!canvas || !hero || !image || !context) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    let width = 0
    let height = 0
    let frame = 0
    let lastPaint = 0
    let visible = true
    let disposed = false
    let trail: TrailPoint[] = []
    let angle = 0

    function stop() {
      cancelAnimationFrame(frame)
      frame = 0
    }
    function syncMotion() {
      image!.style.animationPlayState = visible && !document.hidden && !motion.matches ? 'running' : 'paused'
      if (motion.matches || document.hidden || !visible) {
        stop()
        trail = []
        context!.clearRect(0, 0, width, height)
      }
    }
    function resize() {
      width = hero!.clientWidth
      height = hero!.clientHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas!.width = Math.round(width * ratio)
      canvas!.height = Math.round(height * ratio)
      context!.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    function draw(now: number) {
      frame = 0
      if (disposed || motion.matches || document.hidden || !visible || !finePointer.matches) return
      if (now - lastPaint < 1000 / 30) { frame = requestAnimationFrame(draw); return }
      lastPaint = now
      trail = trail.filter(point => now - point.at < 1900)
      context!.clearRect(0, 0, width, height)
      if (!trail.length) return
      context!.strokeStyle = '#f3efd9'
      context!.fillStyle = '#f3efd9'
      context!.lineWidth = .7
      const radius = 115
      const minX = Math.max(0, Math.floor((Math.min(...trail.map(p => p.x)) - radius) / 13) * 13)
      const maxX = Math.min(width, Math.max(...trail.map(p => p.x)) + radius)
      const minY = Math.max(0, Math.floor((Math.min(...trail.map(p => p.y)) - radius) / 13) * 13)
      const maxY = Math.min(height, Math.max(...trail.map(p => p.y)) + radius)
      for (let y = minY; y < maxY; y += 13) {
        for (let x = minX; x < maxX; x += 13) {
          let strength = 0
          for (const point of trail) {
            const distance = Math.hypot(x - point.x, y - point.y)
            if (distance < radius) strength = Math.max(strength, (1 - distance / radius) ** 1.4 * (1 - (now - point.at) / 1900))
          }
          if (strength < .025) continue
          context!.globalAlpha = strength * .38
          const shape = (Math.round(x / 13) + Math.round(y / 13) * 3) % 5
          if (shape === 0) {
            context!.fillRect(x, y, 1.2, 1.2)
          } else {
            const dx = Math.cos(angle)
            const dy = Math.sin(angle)
            context!.beginPath()
            context!.moveTo(x - dx * 2, y - dy * 2)
            context!.lineTo(x + dx * 2, y + dy * 2)
            if (shape > 2) {
              context!.moveTo(x + dx * .3 - dy * 1.6, y + dy * .3 + dx * 1.6)
              context!.lineTo(x + dx * 2, y + dy * 2)
              context!.lineTo(x + dx * .3 + dy * 1.6, y + dy * .3 - dx * 1.6)
            }
            context!.stroke()
          }
        }
      }
      context!.globalAlpha = 1
      frame = requestAnimationFrame(draw)
    }
    function onPointer(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || motion.matches || !finePointer.matches) return
      const rect = hero!.getBoundingClientRect()
      const next = { x: event.clientX - rect.left, y: event.clientY - rect.top, at: performance.now() }
      const previous = trail.at(-1)
      if (previous && Math.hypot(next.x - previous.x, next.y - previous.y) > 2) {
        const target = Math.atan2(next.y - previous.y, next.x - previous.x)
        angle += Math.atan2(Math.sin(target - angle), Math.cos(target - angle)) * .2
      }
      if (!previous || next.at - previous.at > 40) trail.push(next)
      else trail[trail.length - 1] = { ...next, at: previous.at }
      if (trail.length > 18) trail.shift()
      if (!frame) frame = requestAnimationFrame(draw)
    }

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; syncMotion() })
    observer.observe(hero)
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(hero)
    hero.addEventListener('pointermove', onPointer, { passive: true })
    document.addEventListener('visibilitychange', syncMotion)
    motion.addEventListener('change', syncMotion)
    resize()
    syncMotion()
    return () => {
      disposed = true
      stop()
      observer.disconnect()
      resizeObserver.disconnect()
      hero.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', syncMotion)
      motion.removeEventListener('change', syncMotion)
      image.style.removeProperty('animation-play-state')
    }
  }, [])

  return <canvas ref={canvasRef} className="cloud-cursor" aria-hidden="true" />
}
