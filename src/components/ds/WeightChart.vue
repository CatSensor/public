<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

/*
 * Illustrative data only: one weight per day, in kg, over 30 days.
 * "calm" stays inside the usual range; "drift" leaves it in the last four days.
 */
const SERIES = {
  calm: [4.6, 4.62, 4.59, 4.63, 4.61, 4.64, 4.6, 4.62, 4.65, 4.61, 4.63, 4.6, 4.62, 4.64, 4.61, 4.59, 4.62, 4.63, 4.6, 4.62, 4.64, 4.61, 4.63, 4.6, 4.62, 4.61, 4.63, 4.6, 4.61, 4.62],
  drift: [4.62, 4.6, 4.64, 4.61, 4.63, 4.59, 4.62, 4.65, 4.61, 4.6, 4.63, 4.62, 4.58, 4.61, 4.64, 4.62, 4.6, 4.63, 4.61, 4.59, 4.62, 4.6, 4.61, 4.58, 4.57, 4.55, 4.49, 4.44, 4.4, 4.36],
} as const

const props = withDefaults(
  defineProps<{
    series?: keyof typeof SERIES
    width?: number
    height?: number
    label: string
  }>(),
  { series: 'calm', width: 600, height: 150 },
)

const { t, locale } = useI18n()

/*
 * The SVG is drawn at its rendered width, so axis labels stay at their real
 * CSS size on a phone instead of shrinking with the viewBox.
 */
const svg = ref<SVGSVGElement | null>(null)
const measured = ref<number | null>(null)
let observer: ResizeObserver | undefined

onMounted(() => {
  if (!svg.value || typeof ResizeObserver === 'undefined') return
  observer = new ResizeObserver(([entry]) => {
    const width = Math.round(entry.contentRect.width)
    if (width > 0) measured.value = width
  })
  observer.observe(svg.value)
})
onBeforeUnmount(() => observer?.disconnect())

const USUAL_LOW = 4.52
const USUAL_HIGH = 4.7
const MIN = 4.3
const MAX = 4.8

const chart = computed(() => {
  const data = SERIES[props.series]
  const W = measured.value ?? props.width
  /* On narrow screens a tall chart exaggerates the swings: let the height follow the width. */
  const H = W < 480 ? Math.min(props.height, Math.max(110, Math.round(W * 0.45))) : props.height
  const L = 52
  const R = W - 8
  const T = 12
  const B = H - 32
  const x = (i: number) => L + ((R - L) * i) / (data.length - 1)
  const y = (v: number) => B - ((B - T) * (v - MIN)) / (MAX - MIN)
  const decimal = locale.value === 'fr' ? ',' : '.'

  const points = data.map((v, i) => [x(i), y(v)] as const)
  let path = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[Math.max(0, i - 1)]
    const b = points[i]
    const c = points[i + 1]
    const e = points[Math.min(points.length - 1, i + 2)]
    path +=
      `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ` +
      `${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ` +
      `${c[0].toFixed(1)} ${c[1].toFixed(1)}`
  }

  return {
    band: { x: L, y: y(USUAL_HIGH), width: R - L, height: y(USUAL_LOW) - y(USUAL_HIGH) },
    grid: [4.4, 4.6, 4.8].map((v) => ({
      y: y(v),
      label: `${v.toFixed(1).replace('.', decimal)} kg`,
    })),
    path,
    width: W,
    height: H,
    /* Below this width the full time labels would collide: use the short ones. */
    short: W < 320,
    left: L,
    right: R,
    axisY: H - 8,
    dots: data
      .map((v, i) => ({ cx: x(i), cy: y(v), out: v < USUAL_LOW || v > USUAL_HIGH, last: i === data.length - 1 }))
      .filter((d) => d.out || d.last),
  }
})
</script>

<template>
  <svg ref="svg" class="c-chart" :viewBox="`0 0 ${chart.width} ${chart.height}`" role="img" :aria-label="label">
    <rect class="c-chart-band" :x="chart.band.x" :y="chart.band.y" :width="chart.band.width" :height="chart.band.height" rx="4" />
    <template v-for="line in chart.grid" :key="line.y">
      <line class="c-chart-grid" :x1="chart.left" :x2="chart.right" :y1="line.y" :y2="line.y" />
      <text class="c-chart-axis" x="0" :y="line.y + 4">{{ line.label }}</text>
    </template>
    <path class="c-chart-line" :d="chart.path" pathLength="1" />
    <circle
      v-for="dot in chart.dots"
      :key="dot.cx"
      :class="dot.out ? 'c-chart-dot-out' : 'c-chart-dot'"
      :cx="dot.cx.toFixed(1)"
      :cy="dot.cy.toFixed(1)"
      r="4"
    />
    <text class="c-chart-axis" text-anchor="start" :x="chart.left" :y="chart.axisY">{{ chart.short ? t('chart.startShort') : t('chart.start') }}</text>
    <text class="c-chart-axis" text-anchor="end" :x="chart.right" :y="chart.axisY">{{ chart.short ? t('chart.endShort') : t('chart.end') }}</text>
  </svg>
</template>
