<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import ChapterHead from '@/components/ds/ChapterHead.vue'

type Row = { label: string; feeder: string; catsensor: string }

const { t, tm } = useI18n()
const rows = computed(() => tm('difference.rows') as Row[])
</script>

<template>
  <section id="difference" class="ch" aria-labelledby="difference-title">
    <ChapterHead id="difference-title" :label="t('difference.label')" :lead="t('difference.lead')" :strong="t('difference.strong')" />
    <div v-reveal class="c-card compare">
      <!-- One row per question, the two answers side by side: the CatSensor column carries the mint band. -->
      <table class="c-compare-table">
        <caption class="sr-only">{{ t('difference.tableCaption') }}</caption>
        <thead>
          <tr>
            <td><span class="sr-only">{{ t('difference.criterion') }}</span></td>
            <th scope="col" class="them">{{ t('difference.feeder.meta') }}</th>
            <th scope="col" class="us">{{ t('difference.catsensor.meta') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.label">
            <th scope="row" class="c-meta label">{{ row.label }}</th>
            <td class="them">{{ row.feeder }}</td>
            <td class="us">{{ row.catsensor }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.c-compare-table { width: 100%; border-collapse: separate; border-spacing: 0; text-align: left; }
.c-compare-table th, .c-compare-table td { padding: var(--space-4) var(--space-6); vertical-align: baseline; font-weight: 400; }
.c-compare-table .label { width: 22%; padding-left: 0; color: var(--fg-3); }
.c-compare-table .them { width: 34%; color: var(--fg-3); font-size: 16px; }
.c-compare-table .us { background: var(--mint); color: var(--fg); font-size: 17px; font-weight: 600; }
.compare .c-compare-table thead th { padding-top: var(--space-6); padding-bottom: var(--space-6); font-size: 20px; font-weight: 600; letter-spacing: -0.01em; }
.c-compare-table thead .them { color: var(--fg-3); }
.c-compare-table thead .us { color: var(--signal); border-radius: var(--radius-lg) var(--radius-lg) 0 0; }
.c-compare-table tbody tr:last-child .us { border-radius: 0 0 var(--radius-lg) var(--radius-lg); padding-bottom: var(--space-6); }
.c-compare-table tbody th, .c-compare-table tbody .them { border-top: 1px solid var(--line); }
.c-compare-table tbody .us { border-top: 1px solid rgba(18, 98, 62, 0.14); }

@media (max-width: 700px) {
  .c-compare-table, .c-compare-table tbody, .c-compare-table thead { display: block; }
  .c-compare-table tr { display: grid; grid-template-columns: 1fr 1fr; }
  /* Label above the feeder's answer, CatSensor's answer beside both: the mint band stays continuous. */
  .c-compare-table tbody tr { grid-template-areas: "label us" "them us"; }
  .c-compare-table tbody .label { grid-area: label; }
  .c-compare-table tbody .them { grid-area: them; }
  .c-compare-table tbody .us { grid-area: us; display: flex; align-items: center; }
  .c-compare-table thead td { display: none; }
  .c-compare-table th, .c-compare-table td { padding: var(--space-3) var(--space-4); }
  .compare .c-compare-table thead th { padding-top: var(--space-4); padding-bottom: var(--space-4); font-size: 16px; }
  .c-compare-table tbody .label { width: auto; padding: var(--space-4) var(--space-3) var(--space-1) 0; border-top: 1px solid var(--line); }
  .c-compare-table .them, .c-compare-table .us { width: auto; font-size: 15px; }
  .c-compare-table tbody .them { border-top: 0; padding-left: 0; }
  .c-compare-table tbody .us { border-top: 1px solid rgba(18, 98, 62, 0.14); }
  .c-compare-table thead .them { padding-left: 0; }
  .c-compare-table thead .us { border-radius: var(--radius-lg) var(--radius-lg) 0 0; }
  .c-compare-table tbody tr .us { border-radius: 0; }
  .c-compare-table tbody tr:last-child .us { border-radius: 0 0 var(--radius-lg) var(--radius-lg); }
}
</style>
