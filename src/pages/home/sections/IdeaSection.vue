<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import ChapterHead from '@/components/ds/ChapterHead.vue'

type Meal = { meta: string; title: string; body: string }

const { t, tm } = useI18n()

/* Dots sit at the real time of each meal, in percent of the day: 07:42, 12:15, 18:30. */
const MEAL_POSITIONS = [32.08, 51.04, 77.08]

const hours = computed(() => tm('idea.hours') as string[])
const meals = computed(() => tm('idea.meals') as Meal[])
</script>

<template>
  <section id="how" class="ch" aria-labelledby="idea-title">
    <ChapterHead id="idea-title" :label="t('idea.label')" :lead="t('idea.lead')" :strong="t('idea.strong')" />
    <div v-reveal class="c-card">
      <div class="c-day-track" aria-hidden="true">
        <span
          v-for="(hour, index) in hours"
          :key="hour"
          :style="{
            left: `${index * 25}%`,
            transform: index === 0 ? 'none' : index === hours.length - 1 ? 'translateX(-100%)' : undefined,
          }"
        >{{ hour }}</span>
        <b v-for="position in MEAL_POSITIONS" :key="position" :style="{ left: `${position}%` }"></b>
      </div>
      <ol class="c-day-cards">
        <li v-for="meal in meals" :key="meal.meta" class="c-tile">
          <span class="c-meta">{{ meal.meta }}</span>
          <h3 class="c-title">{{ meal.title }}</h3>
          <p class="c-body">{{ meal.body }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
