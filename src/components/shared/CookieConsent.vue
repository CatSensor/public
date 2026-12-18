<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'

import { OPEN_CONSENT_EVENT } from '@/components/shared/consentEvents'
import { useConsent } from '@/modules/consent'
import { buildPagePath, type SeoRouteMeta } from '@/router/route'

const { t } = useI18n()
const route = useRoute()
const consent = useConsent()
const dialog = ref<HTMLDialogElement | null>(null)
const draftChoices = ref<Record<string, boolean>>({})

const showBanner = computed(() => consent.isReady.value && !consent.hasDecision.value)
const privacyRoute = computed(() => buildPagePath('privacy', (route.meta as Partial<SeoRouteMeta>).locale ?? 'fr'))

async function openSettings() {
  draftChoices.value = { ...consent.choices.value }
  await nextTick()
  dialog.value?.showModal()
}

function closeSettings() {
  dialog.value?.close()
}

function saveChoices() {
  consent.save(draftChoices.value)
  closeSettings()
}

function acceptAll() {
  consent.acceptAll()
  closeSettings()
}

function refuseOptional() {
  consent.refuseOptional()
  closeSettings()
}

onMounted(() => window.addEventListener(OPEN_CONSENT_EVENT, openSettings))
onBeforeUnmount(() => window.removeEventListener(OPEN_CONSENT_EVENT, openSettings))
</script>

<template>
  <Transition name="consent">
    <aside v-if="showBanner" class="c-float consent-banner" aria-live="polite" :aria-label="t('cookie.title')">
      <span class="c-meta">{{ t('cookie.eyebrow') }}</span>
      <h2 class="c-title consent-title">{{ t('cookie.title') }}</h2>
      <p class="c-body consent-text">{{ t('cookie.body') }}</p>
      <p class="c-caption consent-note">
        {{ t('cookie.localStorageNote') }}
        <RouterLink :to="privacyRoute" class="c-link">{{ t('cookie.link') }}</RouterLink>
      </p>
      <div class="consent-actions">
        <button type="button" class="c-btn c-btn-sm" @click="refuseOptional">{{ t('cookie.refuse') }}</button>
        <button type="button" class="c-btn c-btn-sm" @click="openSettings">{{ t('cookie.customize') }}</button>
        <button type="button" class="c-btn c-btn-sm" @click="acceptAll">{{ t('cookie.accept') }}</button>
      </div>
    </aside>
  </Transition>

  <dialog ref="dialog" class="consent-dialog" aria-labelledby="cookie-settings-title" @cancel="closeSettings">
    <form method="dialog" class="consent-form" @submit.prevent="saveChoices">
      <div class="consent-head">
        <div>
          <span class="c-meta">{{ t('cookie.dialogEyebrow') }}</span>
          <h2 id="cookie-settings-title" class="c-title consent-title">{{ t('cookie.dialogTitle') }}</h2>
          <p class="c-body consent-text">{{ t('cookie.dialogBody') }}</p>
        </div>
        <button type="button" class="c-btn c-btn-sm" :aria-label="t('cookie.close')" @click="closeSettings">
          {{ t('nav.close') }}
        </button>
      </div>

      <div class="consent-body">
        <label v-for="category in consent.categories" :key="category.id" :class="['c-tile', 'consent-category', { 'is-required': category.required }]">
          <span class="consent-category-copy">
            <span class="consent-category-title">
              {{ t(category.titleKey) }}
              <span class="c-meta">{{ category.required ? t('cookie.alwaysActive') : t('cookie.optional') }}</span>
            </span>
            <span :id="`cookie-category-${category.id}`" class="c-caption">{{ t(category.descriptionKey) }}</span>
          </span>
          <input
            v-model="draftChoices[category.id]"
            type="checkbox"
            class="consent-check"
            :disabled="category.required"
            :aria-describedby="`cookie-category-${category.id}`"
          />
        </label>
        <p class="c-caption">
          {{ t('cookie.changeNote') }}
          <RouterLink :to="privacyRoute" class="c-link" @click="closeSettings">{{ t('cookie.link') }}</RouterLink>
        </p>
      </div>

      <div class="consent-actions consent-foot">
        <button type="button" class="c-btn c-btn-sm" @click="refuseOptional">{{ t('cookie.refuse') }}</button>
        <button type="submit" class="c-btn c-btn-sm">{{ t('cookie.save') }}</button>
        <button type="button" class="c-btn c-btn-sm" @click="acceptAll">{{ t('cookie.accept') }}</button>
      </div>
    </form>
  </dialog>
</template>

<style scoped>
.consent-banner {
  position: fixed;
  left: var(--space-6);
  bottom: var(--space-6);
  z-index: 120;
  width: min(460px, calc(100vw - 2 * var(--space-6)));
  padding: var(--space-6);
}
.consent-title { margin-top: var(--space-2); }
.consent-text { margin-top: var(--space-2); font-size: 15px; }
.consent-note { margin-top: var(--space-2); }
.consent-actions { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: var(--space-6); }
.consent-actions .c-btn { flex: 1 1 auto; }

.consent-enter-active, .consent-leave-active { transition: opacity 300ms var(--ease), transform 300ms var(--ease); }
.consent-enter-from, .consent-leave-to { opacity: 0; transform: translateY(8px); }

.consent-dialog {
  width: min(620px, calc(100vw - 32px));
  max-height: min(760px, calc(100dvh - 32px));
  margin: auto;
  padding: 0;
  border: 0;
  border-radius: var(--radius-xl);
  background: var(--surface);
  color: var(--fg);
  box-shadow: var(--shadow-card);
}
.consent-dialog::backdrop { background: rgba(5, 8, 11, 0.4); }
.consent-form { display: flex; flex-direction: column; max-height: min(760px, calc(100dvh - 32px)); }
.consent-head { display: flex; justify-content: space-between; align-items: flex-start; gap: var(--space-6); padding: var(--card-pad) var(--card-pad) var(--space-6); border-bottom: 1px solid var(--line); }
.consent-body { display: flex; flex-direction: column; gap: var(--space-3); min-height: 0; overflow-y: auto; padding: var(--space-6) var(--card-pad); }
.consent-category { display: flex; align-items: flex-start; gap: var(--space-4); cursor: pointer; }
.consent-category.is-required { cursor: default; }
.consent-category-copy { display: flex; flex-direction: column; gap: var(--space-1); flex: 1; min-width: 0; }
.consent-category-title { display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--space-2) var(--space-3); font-weight: 600; }
.consent-check { width: 20px; height: 20px; margin-top: 2px; accent-color: var(--fg); }
.consent-foot { margin-top: 0; padding: var(--space-4) var(--card-pad) var(--card-pad); border-top: 1px solid var(--line); }

@media (max-width: 600px) {
  .consent-banner { left: var(--space-4); right: var(--space-4); bottom: var(--space-4); width: auto; }
}
</style>
