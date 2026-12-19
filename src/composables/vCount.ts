import type { Directive } from 'vue'

import { prefersReducedMotion } from '@/composables/vReveal'

/*
 * A figure counts up to its value once, when it scrolls into view. Only the
 * number in the element's first text node changes; its sign, decimal comma,
 * prefix and unit stay as written. Figures already on screen, and everything
 * under reduced motion, are left alone.
 */
const DURATION_MS = 1200
const NUMBER = /(\d+)(?:([,.])(\d+))?/

/* Close to the site's one curve, cubic-bezier(0.22, 1, 0.36, 1). */
const ease = (t: number) => 1 - Math.pow(1 - t, 4)

function run(node: Text, text: string) {
  const match = text.match(NUMBER)
  if (!match || match.index === undefined) return
  const [whole, intPart, separator = '', decimals = ''] = match
  const target = Number(`${intPart}.${decimals || '0'}`)
  const places = decimals.length
  const before = text.slice(0, match.index)
  const after = text.slice(match.index + whole.length)
  const format = (value: number) => {
    const fixed = value.toFixed(places)
    return before + (places ? fixed.replace('.', separator) : fixed) + after
  }

  const start = performance.now()
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / DURATION_MS)
    node.textContent = format(target * ease(t))
    if (t < 1) requestAnimationFrame(step)
    else node.textContent = text
  }
  node.textContent = format(0)
  requestAnimationFrame(step)
}

export const vCount: Directive<HTMLElement> = {
  mounted(el) {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
    if (prefersReducedMotion()) return
    if (el.getBoundingClientRect().top < window.innerHeight) return

    const node = [...el.childNodes].find((child): child is Text => child.nodeType === Node.TEXT_NODE && NUMBER.test(child.textContent ?? ''))
    if (!node) return
    const text = node.textContent ?? ''

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        run(node, text)
      },
      { rootMargin: '0px 0px -15% 0px' },
    )
    observer.observe(el)
  },
}
