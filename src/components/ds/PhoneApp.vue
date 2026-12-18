<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import RangeReading from '@/components/ds/RangeReading.vue'
import WeightChart from '@/components/ds/WeightChart.vue'

type Reading = { label: string; value: string }

const { t, tm } = useI18n()

/* Band and dot positions on the track, in percent: illustrative values. */
const POSITIONS = [
  { bandLeft: 40, bandWidth: 30, dot: 55 },
  { bandLeft: 30, bandWidth: 34, dot: 48 },
  { bandLeft: 36, bandWidth: 30, dot: 50 },
]

const readings = computed(() =>
  (tm('phone.readings') as Reading[]).map((reading, index) => ({ ...reading, ...POSITIONS[index] })),
)
</script>

<template>
  <div class="c-phone">
    <div class="c-phone-screen">
      <span class="c-meta">{{ t('phone.meta') }}</span>
      <span class="c-figure">{{ t('phone.weight') }}<small>kg</small></span>
      <span class="c-caption">{{ t('phone.status') }}</span>
      <WeightChart :width="300" :height="130" :label="t('phone.chartLabel')" style="margin-top: 16px" />
      <ul class="c-phone-list">
        <li v-for="reading in readings" :key="reading.label">
          <RangeReading v-bind="reading" />
        </li>
      </ul>
    </div>
  </div>
</template>
