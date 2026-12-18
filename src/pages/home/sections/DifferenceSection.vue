<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import ChapterHead from '@/components/ds/ChapterHead.vue'

type Row = { text: string; value: string }

const { t, tm } = useI18n()
const feederItems = computed(() => tm('difference.feeder.items') as string[])
const catsensorItems = computed(() => tm('difference.catsensor.items') as Row[])
</script>

<template>
  <section id="difference" class="ch" aria-labelledby="difference-title">
    <ChapterHead id="difference-title" :label="t('difference.label')" :lead="t('difference.lead')" :strong="t('difference.strong')" />
    <div class="c-grid compare">
      <div v-reveal class="c-card c-card-quiet c-span-5">
        <span class="c-meta">{{ t('difference.feeder.meta') }}</span>
        <h3 class="c-title compare-title">{{ t('difference.feeder.title') }}</h3>
        <ul class="c-compare-list">
          <li v-for="item in feederItems" :key="item"><span>{{ item }}</span></li>
        </ul>
      </div>
      <div v-reveal class="c-card c-span-7">
        <span class="c-meta">{{ t('difference.catsensor.meta') }}</span>
        <h3 class="c-title compare-title">{{ t('difference.catsensor.title') }}</h3>
        <ul class="c-compare-list">
          <li v-for="item in catsensorItems" :key="item.text">
            <span>{{ item.text }}</span>
            <span v-if="item.value" class="c-reading-value">{{ item.value }}</span>
          </li>
        </ul>
        <p class="c-caption compare-caption">{{ t('difference.catsensor.caption') }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.compare { align-items: stretch; }
.compare-title { margin-top: var(--space-2); }
.compare-caption { margin-top: var(--space-4); }
</style>
