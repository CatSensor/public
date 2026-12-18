<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'

import ChapterHead from '@/components/ds/ChapterHead.vue'
import { buildPagePath, type SeoRouteMeta } from '@/router/route'

const { t } = useI18n()
const route = useRoute()
const aboutPath = computed(() => buildPagePath('about', (route.meta as Partial<SeoRouteMeta>).locale ?? 'fr'))
</script>

<template>
  <section id="story" class="ch" aria-labelledby="story-title">
    <ChapterHead id="story-title" :label="t('story.label')" :lead="t('story.lead')" :strong="t('story.strong')">
      <p class="c-lead">{{ t('story.body') }}</p>
    </ChapterHead>
    <div class="c-grid">
      <div v-reveal class="c-card c-span-4 fact">
        <span class="c-meta">{{ t('story.survey.meta') }}</span>
        <span class="c-numeral">{{ t('story.survey.numeral') }}</span>
        <h3 class="c-title">{{ t('story.survey.title') }}</h3>
        <p class="c-body fact-body">{{ t('story.survey.body') }}</p>
      </div>
      <div v-reveal class="c-card c-mint c-span-4 fact">
        <span class="c-meta">{{ t('story.award.meta') }}</span>
        <span class="c-numeral">{{ t('story.award.numeral') }}</span>
        <h3 class="c-title">{{ t('story.award.title') }}</h3>
        <p class="c-body fact-body">{{ t('story.award.body') }}</p>
      </div>
      <div v-reveal class="c-card c-span-4 milestones">
        <div>
          <span class="c-meta">{{ t('story.golf.meta') }}</span>
          <h3 class="c-title milestone-title">{{ t('story.golf.title') }}</h3>
          <p class="c-body fact-body">{{ t('story.golf.body') }}</p>
        </div>
        <div class="milestone-next">
          <span class="c-meta">{{ t('story.hardware.meta') }}</span>
          <h3 class="c-title milestone-title">{{ t('story.hardware.title') }}</h3>
        </div>
      </div>
    </div>
    <div class="story-foot">
      <p class="c-caption">{{ t('story.support') }}</p>
      <RouterLink :to="aboutPath" class="c-link story-more">{{ t('story.more') }}</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.fact .c-meta { display: block; }
.fact .c-numeral { margin: var(--space-6) 0 var(--space-3); }
.fact-body { margin-top: var(--space-2); }
.milestones { display: flex; flex-direction: column; gap: var(--space-6); }
.milestone-title { margin-top: var(--space-2); }
.milestone-next { padding-top: var(--space-6); border-top: 1px solid var(--line); }
.story-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-3) var(--space-8);
  margin: var(--space-6) var(--card-pad) 0;
}
.story-more { font-size: 15px; font-weight: 500; }
@media (max-width: 600px) {
  .story-foot { margin-left: var(--space-2); margin-right: var(--space-2); }
}
</style>
