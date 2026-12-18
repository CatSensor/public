import type { Directive } from 'vue'

/*
 * Cards may fade and rise 8px once as they enter. Elements already on screen
 * are left as rendered, so server-rendered content never blinks, and nothing
 * moves under reduced motion.
 */
let observer: IntersectionObserver | null = null

function getObserver() {
  if (observer) return observer

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const el = entry.target as HTMLElement
        el.classList.remove('is-reveal-pending')
        el.classList.add('is-revealed')
        observer?.unobserve(el)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
  )

  return observer
}

export const vReveal: Directive<HTMLElement> = {
  mounted(el) {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return

    el.classList.add('is-reveal-pending')
    getObserver().observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
