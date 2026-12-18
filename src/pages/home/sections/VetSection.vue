<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import ChapterHead from '@/components/ds/ChapterHead.vue'
import WeightChart from '@/components/ds/WeightChart.vue'

type Period = { meta: string; body: string }

const { t, tm } = useI18n()
const periods = computed(() => tm('vet.periods') as Period[])
const head = computed(() => tm('vet.report.head') as string[])
const rows = computed(() => tm('vet.report.rows') as string[][])
</script>

<template>
  <section id="vet" class="ch" aria-labelledby="vet-title">
    <ChapterHead id="vet-title" :label="t('vet.label')" :lead="t('vet.lead')" :strong="t('vet.strong')" />
    <div class="c-grid">
      <div v-reveal class="c-card c-span-5 c-stack vet-intro">
        <p class="c-lead">{{ t('vet.body') }}</p>
        <ul class="c-rows">
          <li v-for="period in periods" :key="period.meta">
            <span class="c-meta">{{ period.meta }}</span>
            <p class="c-body">{{ period.body }}</p>
          </li>
        </ul>
      </div>
      <div v-reveal class="c-card c-span-7">
        <div class="c-sheet">
          <div class="c-sheet-head">
            <strong>{{ t('vet.report.title') }}</strong>
            <span class="c-meta">{{ t('vet.report.period') }}</span>
          </div>
          <WeightChart :width="600" :height="150" :label="t('vet.report.chartLabel')" style="margin-top: 16px" />
          <table>
            <thead>
              <tr><th v-for="cell in head" :key="cell" scope="col">{{ cell }}</th></tr>
            </thead>
            <tbody>
              <tr v-for="row in rows" :key="row[0]">
                <td v-for="cell in row" :key="cell">{{ cell }}</td>
              </tr>
            </tbody>
          </table>
          <p class="c-caption sheet-caption">{{ t('vet.report.caption') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sheet-caption { margin-top: var(--space-4); }
.vet-intro { justify-content: flex-start; }
</style>
