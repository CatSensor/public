<script setup lang="ts">
/*
 * The signature: a reading is a dot on a thin track, against the band of
 * what is usual for this cat. Positions are percentages of the track.
 */
withDefaults(
  defineProps<{
    label: string
    value: string
    bandLeft: number
    bandWidth: number
    dot: number
    out?: boolean
  }>(),
  { out: false },
)
</script>

<template>
  <div :class="['c-reading', { 'is-out': out }]">
    <span>{{ label }}</span>
    <span class="c-reading-value">{{ value }}</span>
    <div :class="['c-range', { 'is-out': out }]" aria-hidden="true">
      <i :style="{ left: `${bandLeft}%`, width: `${bandWidth}%` }"></i>
      <b :style="{ left: `${dot}%` }"></b>
    </div>
  </div>
</template>
