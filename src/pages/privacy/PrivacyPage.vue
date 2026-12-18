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

/* One readable column: policy cards have uneven lengths, so pairs leave holes. */
const cards = computed(() => tm('privacy.cards') as PolicyCard[])
const commitments = computed(() => tm('privacy.commitments.items') as Commitment[])
const pad = (n: number) => String(n + 1).padStart(2, '0')
</script>

<template>
  <PageHead :label="t('privacy.hero.meta')" :lead="t('privacy.hero.lead')" :strong="t('privacy.hero.strong')" :body="t('privacy.hero.description')">
    <p class="c-meta effective">{{ t('privacy.effectiveDateLabel') }} · {{ t('privacy.effectiveDate') }}</p>
  </PageHead>

  <section class="ch policy" :aria-label="t('privacy.hero.meta')">
    <div class="c-grid">
      <nav class="c-span-4 toc" :aria-label="t('privacy.tocLabel')">
        <div class="c-card toc-card">
          <span class="c-meta">{{ t('privacy.tocLabel') }}</span>
          <ol class="toc-list">
            <li v-for="(card, index) in cards" :key="card.title">
              <a :href="`#policy-${index + 1}`" class="toc-link">
                <span class="c-meta">{{ pad(index) }}</span>
                <span>{{ card.title }}</span>
              </a>
            </li>
          </ol>
        </div>
      </nav>
      <div class="c-span-8 policy-cards">
      <article v-for="(card, index) in cards" :id="`policy-${index + 1}`" :key="card.title" v-reveal class="c-card">
        <span class="c-meta">{{ pad(index) }}</span>
        <h2 class="c-title card-title">{{ card.title }}</h2>
        <ul class="c-rows card-rows">
          <li v-for="item in card.items" :key="item" class="c-body">{{ item }}</li>
        </ul>
      </article>
      </div>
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
.policy-cards { display: flex; flex-direction: column; gap: var(--space-4); }
.toc { order: 2; }
.toc-card { position: sticky; top: 96px; }
.toc-list { margin-top: var(--space-4); }
.toc-list li + li { margin-top: var(--space-1); }
.toc-link {
  display: grid;
  grid-template-columns: 28px 1fr;
  gap: var(--space-2);
  padding: var(--space-2) 0;
  font-size: 15px;
  line-height: 1.4;
  color: var(--fg-2);
  text-decoration: none;
  transition: color var(--duration) var(--ease);
}
.toc-link .c-meta { line-height: 1.6; }
.toc-link:hover { color: var(--fg); }
@media (max-width: 960px) {
  .toc { display: none; }
}
.card-title { margin-top: var(--space-2); }
.card-rows { margin-top: var(--space-6); }
.card-rows > li:first-child { padding-top: var(--space-4); border-top: 1px solid var(--line); }
.card-body { margin-top: var(--space-2); }
</style>
