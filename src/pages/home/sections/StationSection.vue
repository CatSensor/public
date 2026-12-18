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
      <!-- Photo to come: the station alone, three-quarter view from slightly above, 4:3, background #fbfaf8. -->
      <div v-reveal class="c-slot c-span-7 station-slot" role="img" :aria-label="t('station.slotLabel')"></div>
      <div v-reveal class="c-card c-span-5">
        <ol class="c-rows">
          <li v-for="part in parts" :key="part.title">
            <h3 class="c-title">{{ part.title }}</h3>
            <p class="c-body">{{ part.body }}</p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.station-slot { min-height: 460px; aspect-ratio: 4 / 3; }
@media (max-width: 960px) {
  .station-slot { min-height: 0; }
}
</style>
