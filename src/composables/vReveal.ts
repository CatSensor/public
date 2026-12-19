import type { Directive } from 'vue'

/*
 * Cards fade and rise 8px once as they enter. Cards that enter together
 * follow one another by 90ms, left to right, so a row reads as a sequence.
 * Elements already on screen are left as rendered, so server-rendered content
 * never blinks, and nothing moves under reduced motion.
 *
 * The `is-revealed` class also starts the small motions inside a card
 * (a chart line drawing, a reading sliding in), defined in app.css.
 */
const STAGGER_MS = 90
const MAX_STAGGER_STEPS = 4

let observer: IntersectionObserver | null = null

function reveal(el: HTMLElement, delay: number) {
  if (delay) {
    el.style.transitionDelay = `${delay}ms`
    el.style.setProperty('--reveal-delay', `${delay}ms`)
    el.addEventListener('transitionend', () => { el.style.transitionDelay = '' }, { once: true })
  }
  el.classList.remove('is-reveal-pending')
  el.classList.add('is-revealed')
}

function getObserver() {
  if (observer) return observer

  observer = new IntersectionObserver(
    (entries) => {
      const entering = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)

      entering.forEach((entry, index) => {
        const el = entry.target as HTMLElement
        observer?.unobserve(el)
        reveal(el, Math.min(index, MAX_STAGGER_STEPS) * STAGGER_MS)
      })
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
  )

  return observer
}

export function prefersReducedMotion() {
  return typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export const vReveal: Directive<HTMLElement> = {
  mounted(el) {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
    if (prefersReducedMotion()) return
    if (el.getBoundingClientRect().top < window.innerHeight) return

    el.classList.add('is-reveal-pending')
    getObserver().observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
