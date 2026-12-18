<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import ChapterHead from '@/components/ds/ChapterHead.vue'

type Part = { title: string; body: string }

const { t, tm } = useI18n()
const parts = computed(() => tm('station.parts') as Part[])
</script>

<template>
  <section id="station" class="ch" aria-labelledby="station-title">
    <ChapterHead id="station-title" :label="t('station.label')" :lead="t('station.lead')" :strong="t('station.strong')" />
    <div class="c-grid">
      <!--
        Photo to come: the station alone, three-quarter view from slightly above, 4:3,
        background #fbfaf8. When it exists, put it in a c-span-7 figure before the parts.
      -->
      <article v-for="(part, index) in parts" :key="part.title" v-reveal :class="['c-card', 'c-span-4', { 'c-mint': index === 2 }]">
        <h3 class="c-title">{{ part.title }}</h3>
        <p class="c-body part-body">{{ part.body }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.part-body { margin-top: var(--space-2); }
</style>
