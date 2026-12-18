<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'

import ChapterHead from '@/components/ds/ChapterHead.vue'
import PageHead from '@/components/ds/PageHead.vue'
import PartnersGrid from '@/components/ds/PartnersGrid.vue'
import { usePageSeo } from '@/composables/usePageSeo'
import { buildPagePath, type SeoRouteMeta } from '@/router/route'

type Member = { name: string; role: string; bio: string; quote: string }
type Principle = { meta: string; body: string }
type Milestone = { period: string; title: string; summary: string; details: string[]; proofUrl?: string; proofLabel?: string }

usePageSeo()

const { t, tm, locale } = useI18n()
const route = useRoute()
const homePath = computed(() => buildPagePath('home', (route.meta as Partial<SeoRouteMeta>).locale ?? 'fr'))

const members = computed(() => tm('about.team.members') as Member[])
const principles = computed(() => tm('about.approach.principles') as Principle[])
const milestones = computed(() => tm('about.timeline.items') as Milestone[])
const quote = (text: string) => (locale.value === 'fr' ? `« ${text} »` : `“${text}”`)
</script>

<template>
  <PageHead :label="t('about.head.meta')" :lead="t('about.head.lead')" :strong="t('about.head.strong')" :body="t('about.head.body')" />

  <section class="ch" aria-labelledby="team-title">
    <ChapterHead id="team-title" :label="t('about.team.label')" :lead="t('about.team.lead')" :strong="t('about.team.strong')" />
    <div class="c-grid">
      <article v-for="member in members" :key="member.name" v-reveal class="c-card c-span-6 c-stack">
        <div>
          <span class="c-meta block">{{ member.role }}</span>
          <h3 class="c-title gap-2">{{ member.name }}</h3>
          <p class="c-body gap-3">{{ member.bio }}</p>
        </div>
        <blockquote class="c-tile member-quote">
          <p>{{ quote(member.quote) }}</p>
        </blockquote>
      </article>
    </div>
  </section>

  <section class="ch" aria-labelledby="approach-title">
    <ChapterHead id="approach-title" :label="t('about.approach.label')" :lead="t('about.approach.lead')" :strong="t('about.approach.strong')" />
    <div class="c-grid">
      <div v-reveal class="c-card c-mint c-span-7">
        <p class="c-lead approach-lead">{{ t('about.approach.description') }}</p>
        <p class="c-body gap-6">{{ t('about.approach.details') }}</p>
      </div>
      <div v-reveal class="c-card c-span-5">
        <ul class="c-rows">
          <li v-for="principle in principles" :key="principle.meta">
            <span class="c-meta">{{ principle.meta }}</span>
            <p class="c-body">{{ principle.body }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>

  <section id="timeline" class="ch" aria-labelledby="timeline-title">
    <ChapterHead id="timeline-title" :label="t('about.timeline.label')" :lead="t('about.timeline.lead')" :strong="t('about.timeline.strong')">
      <p class="c-lead">{{ t('about.timeline.body') }}</p>
    </ChapterHead>
    <div v-reveal class="c-card">
      <ol class="c-rows timeline">
        <li v-for="milestone in milestones" :key="milestone.period" class="milestone">
          <span class="c-meta milestone-date">{{ locale === 'fr' ? milestone.period.toLowerCase() : milestone.period }}</span>
          <div>
            <h3 class="c-title">{{ milestone.title }}</h3>
            <p class="c-body gap-2">{{ milestone.summary }}</p>
            <ul class="milestone-details">
              <li v-for="detail in milestone.details" :key="detail" class="c-body">{{ detail }}</li>
            </ul>
            <a v-if="milestone.proofUrl" :href="milestone.proofUrl" target="_blank" rel="noopener noreferrer" class="c-link milestone-proof">
              {{ milestone.proofLabel || t('about.timeline.proofDefaultLabel') }}<span class="sr-only"> ({{ t('about.timeline.newTab') }})</span>
            </a>
          </div>
        </li>
      </ol>
    </div>
  </section>

  <section id="partners" class="ch" aria-labelledby="partners-title">
    <ChapterHead id="partners-title" :label="t('about.partners.label')" :lead="t('partners.lead')" :strong="t('partners.strong')">
      <p class="c-lead">{{ t('partners.body') }}</p>
    </ChapterHead>
    <PartnersGrid />
  </section>

  <section class="ch">
    <div v-reveal class="c-card c-forest close">
      <div>
        <h2 class="c-title">{{ t('about.close.title') }}</h2>
        <p class="c-body gap-2">{{ t('about.close.body') }}</p>
      </div>
      <div class="c-acts">
        <RouterLink :to="{ path: homePath, hash: '#cta' }" class="c-btn c-btn-primary">{{ t('about.close.primary') }}</RouterLink>
        <RouterLink :to="{ path: homePath, hash: '#donation' }" class="c-btn">{{ t('about.close.secondary') }}</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.block { display: block; }
.gap-2 { margin-top: var(--space-2); }
.gap-3 { margin-top: var(--space-3); }
.gap-6 { margin-top: var(--space-6); }
.member-quote { margin: 0; font-size: 17px; line-height: 1.5; color: var(--fg); }
.approach-lead { color: var(--fg); }

.milestone { display: grid; grid-template-columns: 200px minmax(0, 1fr); gap: var(--space-3) var(--space-8); }
.milestone:not(:first-child) { padding-top: var(--space-8); }
.milestone:not(:last-child) { padding-bottom: var(--space-8); }
.milestone-date { padding-top: 6px; }
.milestone-details { margin-top: var(--space-4); }
.milestone-details li { position: relative; padding-left: var(--space-6); font-size: 15px; }
.milestone-details li + li { margin-top: var(--space-2); }
.milestone-details li::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 0.62em;
  width: 10px;
  height: 4px;
  border-radius: var(--radius-sm);
  background: var(--line-strong);
  opacity: 0.45;
}
.milestone-proof { display: inline-block; margin-top: var(--space-4); font-size: 15px; font-weight: 500; }


.close { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-8); }

@media (max-width: 760px) {
  .milestone { grid-template-columns: 1fr; }
  .milestone-date { padding-top: 0; }
}
</style>
