<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import ChapterHead from '@/components/ds/ChapterHead.vue'
import PageHead from '@/components/ds/PageHead.vue'
import { usePageSeo } from '@/composables/usePageSeo'

type PolicyCard = { title: string; items: string[] }
type Commitment = { title: string; body: string }

usePageSeo()

const { t, tm } = useI18n()

/* Two cards per row with varied widths, so the policy reads as a set and not a wall. */
const SPANS = [7, 5, 5, 7, 6, 6, 6, 6]

const cards = computed(() => (tm('privacy.cards') as PolicyCard[]).map((card, index) => ({ ...card, span: SPANS[index] ?? 6 })))
const commitments = computed(() => tm('privacy.commitments.items') as Commitment[])
const pad = (n: number) => String(n + 1).padStart(2, '0')
</script>

<template>
  <PageHead :label="t('privacy.hero.meta')" :lead="t('privacy.hero.lead')" :strong="t('privacy.hero.strong')" :body="t('privacy.hero.description')">
    <p class="c-meta effective">{{ t('privacy.effectiveDateLabel') }} · {{ t('privacy.effectiveDate') }}</p>
  </PageHead>

  <section class="ch policy" :aria-label="t('privacy.hero.meta')">
    <div class="c-grid">
      <article v-for="(card, index) in cards" :key="card.title" v-reveal :class="['c-card', `c-span-${card.span}`]">
        <span class="c-meta">{{ pad(index) }}</span>
        <h2 class="c-title card-title">{{ card.title }}</h2>
        <ul class="c-rows card-rows">
          <li v-for="item in card.items" :key="item" class="c-body">{{ item }}</li>
        </ul>
      </article>
    </div>
  </section>

  <section class="ch" aria-labelledby="commitments-title">
    <ChapterHead id="commitments-title" :label="t('privacy.commitments.label')" :lead="t('privacy.commitments.lead')" :strong="t('privacy.commitments.strong')">
      <p class="c-lead">{{ t('privacy.commitments.description') }}</p>
    </ChapterHead>
    <div class="c-grid">
      <article v-for="(item, index) in commitments" :key="item.title" v-reveal :class="['c-card', 'c-span-4', { 'c-mint': index === 1 }]">
        <h3 class="c-title">{{ item.title }}</h3>
        <p class="c-body card-body">{{ item.body }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.effective { margin-top: var(--space-8); }
.policy { margin-top: var(--space-4); }
.card-title { margin-top: var(--space-2); }
.card-rows { margin-top: var(--space-6); }
.card-rows > li:first-child { padding-top: var(--space-4); border-top: 1px solid var(--line); }
.card-body { margin-top: var(--space-2); }
</style>
