<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import ChapterHead from '@/components/ds/ChapterHead.vue'
import SignupForm from '@/pages/home/components/SignupForm.vue'

type Field = { field: string; value: string }

const ZEFFY_URL = 'https://www.zeffy.com/fr-CA/donation-form/cd11da60-f953-44f0-afdd-15c34dbb6697'

const { t, tm } = useI18n()
const fields = computed(() => tm('next.support.fields') as Field[])
</script>

<template>
  <section id="cta" class="ch" aria-labelledby="next-title">
    <ChapterHead id="next-title" :label="t('next.label')" :lead="t('next.lead')" :strong="t('next.strong')" />
    <div class="c-grid">
      <div v-reveal class="c-card c-forest c-span-7 c-stack access">
        <div>
          <h3 class="c-title">{{ t('next.access.title') }}</h3>
          <p class="c-body access-body">{{ t('next.access.body') }}</p>
        </div>
        <SignupForm />
      </div>

      <div id="donation" v-reveal class="c-card c-span-5 c-stack">
        <div>
          <h3 class="c-title">{{ t('next.support.title') }}</h3>
          <p class="c-body support-body">{{ t('next.support.body') }}</p>
          <div class="c-tile fields">
            <span class="c-meta">{{ t('next.support.fieldsLead') }}</span>
            <dl class="c-rows field-rows">
              <div v-for="item in fields" :key="item.field" class="field-row">
                <dt>{{ item.field }}</dt>
                <dd class="c-meta field-value">{{ item.value }}</dd>
              </div>
            </dl>
          </div>
          <p class="c-caption support-foot">{{ t('next.support.foot') }}</p>
        </div>
        <div>
          <a class="c-btn" :href="ZEFFY_URL" target="_blank" rel="noopener noreferrer">
            {{ t('next.support.button') }}<span class="sr-only"> ({{ t('next.support.newTab') }})</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.access { gap: var(--space-16); }
.access-body { margin-top: var(--space-2); font-size: 19px; }
.support-body { margin-top: var(--space-2); }
.fields { margin-top: var(--space-6); }
.field-rows { margin-top: var(--space-3); }
.field-row { padding: var(--space-3) 0; border-top: 1px solid var(--line); }
.field-row:last-child { padding-bottom: 0; }
.field-row dt { font-size: 14px; font-weight: 500; }
.field-value { margin-top: var(--space-1); font-size: 13px; color: var(--fg-2); }
.support-foot { margin-top: var(--space-4); }
</style>
