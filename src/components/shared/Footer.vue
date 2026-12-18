<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'

import { OPEN_CONSENT_EVENT } from '@/components/shared/consentEvents'
import SignupForm from '@/pages/home/components/SignupForm.vue'
import { buildPagePath, type SeoRouteMeta } from '@/router/route'

const { t } = useI18n()
const route = useRoute()
const locale = computed(() => (route.meta as Partial<SeoRouteMeta>).locale ?? 'fr')
const year = new Date().getFullYear()

function openCookieSettings() {
  window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT))
}
</script>

<template>
  <footer class="pg">
    <section id="cta" class="c-card c-forest follow" aria-labelledby="follow-title">
      <div class="follow-copy">
        <span class="c-meta">{{ t('follow.meta') }}</span>
        <h2 id="follow-title" class="c-title follow-title">{{ t('follow.title') }}</h2>
        <p class="c-body follow-body">{{ t('follow.body') }}</p>
      </div>
      <div class="follow-form">
        <SignupForm />
      </div>
    </section>

    <div class="foot">
      <p class="c-caption foot-notice">{{ t('footer.notice') }} © {{ year }} CatSensor</p>
      <nav class="foot-nav" :aria-label="t('footer.label')">
        <RouterLink :to="buildPagePath('about', locale)">{{ t('footer.about') }}</RouterLink>
        <RouterLink :to="buildPagePath('contact', locale)">{{ t('footer.contact') }}</RouterLink>
        <RouterLink :to="buildPagePath('privacy', locale)">{{ t('footer.privacy') }}</RouterLink>
        <button type="button" @click="openCookieSettings">{{ t('footer.cookies') }}</button>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.follow {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  align-items: center;
  gap: var(--space-6) var(--space-10);
  margin-top: var(--chapter-gap);
  padding: var(--space-8) var(--card-pad);
  border-radius: var(--radius-xl);
}
.follow-copy .c-meta { display: block; }
.follow-title { margin-top: var(--space-2); }
.follow-body { margin-top: var(--space-1); font-size: 15px; }

.foot {
  display: flex;
  justify-content: space-between;
  gap: var(--space-6) var(--space-10);
  margin-top: var(--space-10);
  padding: var(--space-6) var(--card-pad) var(--space-10);
  border-top: 1px solid var(--line);
}
.foot-notice { max-width: 640px; }
.foot-nav { display: grid; grid-template-columns: repeat(2, max-content); align-content: start; gap: var(--space-3) var(--space-8); }
.foot-nav a, .foot-nav button {
  padding: 0;
  border: 0;
  background: none;
  font-size: 14px;
  line-height: 1.5;
  color: var(--fg-2);
  text-decoration: none;
  white-space: nowrap;
  transition: color var(--duration) var(--ease);
}
.foot-nav a:hover, .foot-nav button:hover { color: var(--fg); }

@media (max-width: 960px) {
  .follow { grid-template-columns: 1fr; padding: var(--card-pad); }
  .foot { flex-direction: column; }
  .foot-nav { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .foot-nav a, .foot-nav button { white-space: normal; text-align: left; }
}
</style>
