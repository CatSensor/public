<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'

import PhoneApp from '@/components/ds/PhoneApp.vue'
import RangeReading from '@/components/ds/RangeReading.vue'

const { t } = useI18n()
</script>

<template>
  <header id="hero" class="c-card herocard">
    <div class="hero-copy">
      <span class="c-meta">{{ t('hero.meta') }}</span>
      <h1 class="c-hero">{{ t('hero.lead') }} <strong>{{ t('hero.strong') }}</strong></h1>
      <p class="c-lead">{{ t('hero.body') }}</p>
      <div class="c-acts">
        <RouterLink :to="{ hash: '#cta' }" class="c-btn c-btn-primary">{{ t('hero.primary') }}</RouterLink>
        <RouterLink :to="{ hash: '#problem' }" class="c-btn">{{ t('hero.secondary') }}</RouterLink>
      </div>
    </div>

    <figure class="vis">
      <div class="vis-stage">
        <div class="disc" aria-hidden="true"></div>
        <PhoneApp class="vis-phone" />
        <div class="c-float vis-float vis-float-weight">
          <RangeReading :label="t('phone.floatWeight')" :value="t('phone.floatWeightValue')" :band-left="44" :band-width="36" :dot="64" />
        </div>
        <div class="c-float vis-float vis-float-meal">
          <span class="c-meta">{{ t('phone.floatMeal') }}</span>
          <div class="vis-float-title">{{ t('phone.floatMealTitle') }}</div>
        </div>
      </div>
      <figcaption class="c-caption vis-caption">{{ t('hero.example') }}</figcaption>
    </figure>
  </header>
</template>

<style scoped>
.herocard {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 520px;
  gap: var(--space-10);
  align-items: center;
  min-height: 680px;
  padding: 0 0 0 var(--card-pad);
  overflow: hidden;
}
.hero-copy { padding: var(--space-16) 0; }
.hero-copy .c-hero { margin-top: var(--space-6); }
.hero-copy .c-lead { margin-top: var(--space-6); }
.hero-copy .c-acts { margin-top: var(--space-8); }

.vis { position: relative; margin: 0; height: 680px; }
.vis-stage { position: absolute; inset: 0; }
.disc { position: absolute; left: 20px; top: 100px; width: 480px; height: 480px; border-radius: 50%; background: var(--bg); }
.vis-phone { position: absolute; left: 128px; top: 70px; }
.vis-float { position: absolute; }
.vis-float-weight { left: 8px; top: 548px; width: 184px; }
.vis-float-meal { right: 0; top: 150px; width: 224px; }
.vis-float-meal .c-meta { display: block; }
.vis-float-title { margin-top: var(--space-1); font-weight: 600; }
.vis-caption { position: absolute; left: 128px; bottom: 16px; max-width: 300px; }

@media (max-width: 1180px) {
  .herocard { grid-template-columns: minmax(0, 1fr) 440px; }
  .vis-stage { transform: scale(0.85); transform-origin: left center; }
  .vis-caption { left: 108px; }
}

@media (max-width: 960px) {
  .herocard { grid-template-columns: minmax(0, 1fr); gap: 0; padding: 0 var(--card-pad); }
  .hero-copy { padding: var(--space-10) 0 0; }
  .vis { width: 520px; max-width: 100%; height: 640px; margin: 0 auto; }
  .vis-stage { transform: none; left: 50%; width: 520px; margin-left: -260px; }
  .vis-caption { left: 0; right: 0; text-align: center; }
}

@media (max-width: 600px) {
  .vis { height: 664px; }
  .disc { left: 60px; top: 110px; width: 400px; height: 400px; }
  .vis-float-weight { left: 96px; top: 500px; width: 168px; }
  .vis-float-meal { right: 92px; top: 96px; width: 176px; }
}
</style>
