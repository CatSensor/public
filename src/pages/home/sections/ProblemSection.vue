<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import ChapterHead from '@/components/ds/ChapterHead.vue'
import WeightChart from '@/components/ds/WeightChart.vue'

type Day = { day: string; note: string }

const { t, tm } = useI18n()
const week = computed(() => tm('problem.week') as Day[])
</script>

<template>
  <section id="problem" class="ch" aria-labelledby="problem-title">
    <ChapterHead id="problem-title" :label="t('problem.label')" :lead="t('problem.lead')" :strong="t('problem.strong')" />
    <div class="c-grid">
      <div v-reveal class="c-card c-forest c-span-5 c-stack hidden-card">
        <div>
          <h3 class="c-title">{{ t('problem.hidden.title') }}</h3>
          <p class="c-body hidden-body">{{ t('problem.hidden.body') }}</p>
        </div>
        <div>
          <span class="c-meta">{{ t('problem.weekLabel') }}</span>
          <ul class="seen">
            <li v-for="item in week" :key="item.day">
              <span class="c-meta">{{ item.day }}</span>
              <span>{{ item.note }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div v-reveal class="c-card c-span-7">
        <div class="c-chart-head is-out">
          <div>
            <span class="c-meta">{{ t('problem.measured.meta') }}</span>
            <div v-count class="c-figure measured-figure">{{ t('problem.measured.figure') }}<small>{{ t('problem.measured.unit') }}</small></div>
          </div>
          <span class="c-meta">{{ t('problem.measured.note') }}</span>
        </div>
        <WeightChart series="drift" :width="620" :height="320" :label="t('problem.measured.chartLabel')" />
        <p class="c-caption chart-caption">{{ t('problem.measured.caption') }}</p>
      </div>

      <div v-reveal class="c-card c-span-6">
        <h3 class="c-title">{{ t('problem.noData.title') }}</h3>
        <p class="c-body card-body">{{ t('problem.noData.body') }}</p>
      </div>
      <div v-reveal class="c-card c-mint c-span-6">
        <h3 class="c-title">{{ t('problem.cost.title') }}</h3>
        <p class="c-body card-body">{{ t('problem.cost.body') }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hidden-card { justify-content: flex-start; gap: 48px; }
.hidden-body { margin-top: var(--space-3); font-size: 19px; }
.seen { margin-top: var(--space-3); }
.seen li {
  display: grid;
  grid-template-columns: 88px 1fr;
  padding: 10px 0;
  border-top: 1px solid var(--line-on-forest);
  font-size: 15px;
  color: var(--on-forest);
}
.measured-figure { margin-top: var(--space-2); }
.chart-caption { margin-top: var(--space-4); }
.card-body { margin-top: var(--space-2); }
</style>
