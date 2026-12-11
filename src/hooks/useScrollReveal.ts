import { useEffect, type RefObject } from 'react'

/** Progressive enhancement: content stays visible without motion or observer support. */
export function useScrollReveal(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || !('IntersectionObserver' in window)) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    let observer: IntersectionObserver | undefined

    function reveal(card: HTMLElement) {
      card.dataset.revealState = 'visible'
      observer?.unobserve(card)
    }
    function configure() {
      observer?.disconnect()
      if (motion.matches) {
        cards.forEach(card => card.removeAttribute('data-reveal-state'))
        return
      }
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) reveal(entry.target as HTMLElement)
        })
      }, { rootMargin: '0px 0px -32px 0px', threshold: 0 })
      cards.forEach(card => {
        if (card.dataset.revealState === 'visible') return
        const rect = card.getBoundingClientRect()
        if (rect.top < window.innerHeight - 32) reveal(card)
        else {
          card.dataset.revealState = 'waiting'
          observer!.observe(card)
        }
      })
    }
    function onFocus(event: FocusEvent) {
      if (!(event.target instanceof Element)) return
      const card = event.target.closest<HTMLElement>('[data-reveal]')
      if (card) reveal(card)
    }
    configure()
    root.addEventListener('focusin', onFocus)
    motion.addEventListener('change', configure)
    return () => {
      observer?.disconnect()
      root.removeEventListener('focusin', onFocus)
      motion.removeEventListener('change', configure)
      cards.forEach(card => card.removeAttribute('data-reveal-state'))
    }
  }, [rootRef])
}
