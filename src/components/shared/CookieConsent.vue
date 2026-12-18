<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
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
const banner = ref<HTMLElement | null>(null)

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

/*
 * While the bar is up, reserve its height at the bottom of the page and of
 * scrolled-to targets, so it never hides the end of the page or a focused field.
 * Once a choice is made, hand focus back to the page instead of losing it.
 */
let resizeObserver: ResizeObserver | undefined

function reserveSpace(height: number) {
  document.documentElement.style.setProperty('--consent-space', `${height}px`)
}

watch(showBanner, async (visible, wasVisible) => {
  if (typeof document === 'undefined') return
  resizeObserver?.disconnect()
  if (!visible) {
    reserveSpace(0)
    if (wasVisible) document.getElementById('main')?.focus({ preventScroll: true })
    return
  }
  await nextTick()
  if (!banner.value) return
  resizeObserver = new ResizeObserver(([entry]) => reserveSpace(Math.ceil(entry.contentRect.height) + 56))
  resizeObserver.observe(banner.value)
}, { immediate: true })

onMounted(() => window.addEventListener(OPEN_CONSENT_EVENT, openSettings))
onBeforeUnmount(() => {
  window.removeEventListener(OPEN_CONSENT_EVENT, openSettings)
  resizeObserver?.disconnect()
})
</script>

<template>
  <Transition name="consent">
    <aside v-if="showBanner" ref="banner" class="c-float consent-banner" :aria-label="t('cookie.title')">
      <p class="consent-short">
        {{ t('cookie.short') }}
        <RouterLink :to="privacyRoute" class="c-link">{{ t('cookie.link') }}</RouterLink>
      </p>
      <div class="consent-bar-actions">
        <button type="button" class="consent-more" @click="openSettings">{{ t('cookie.customize') }}</button>
        <button type="button" class="c-btn c-btn-sm" @click="refuseOptional">{{ t('cookie.refuseShort') }}</button>
        <button type="button" class="c-btn c-btn-sm c-btn-primary" @click="acceptAll">{{ t('cookie.acceptShort') }}</button>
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
  left: 50%;
  bottom: var(--space-4);
  z-index: 120;
  display: flex;
  align-items: center;
  gap: var(--space-4) var(--space-6);
  width: min(880px, calc(100vw - 2 * var(--space-4)));
  padding: var(--space-3) var(--space-3) var(--space-3) var(--space-6);
  border-radius: var(--radius-pill);
  transform: translateX(-50%);
}
.consent-short { flex: 1; min-width: 0; font-size: 15px; line-height: 1.45; color: var(--fg-2); }
.consent-bar-actions { display: flex; flex-shrink: 0; align-items: center; gap: var(--space-2); }
.consent-more {
  padding: 0 var(--space-3);
  border: 0;
  background: none;
  font-size: 15px;
  color: var(--fg-2);
  text-decoration: underline;
  text-underline-offset: 3px;
  min-height: 40px;
}
.consent-more:hover { color: var(--fg); }
.consent-title { margin-top: var(--space-2); }
.consent-text { margin-top: var(--space-2); font-size: 15px; }
.consent-note { margin-top: var(--space-2); }
.consent-actions { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: var(--space-6); }
.consent-actions .c-btn { flex: 1 1 auto; }

.consent-enter-active, .consent-leave-active { transition: opacity 300ms var(--ease), transform 300ms var(--ease); }
.consent-enter-from, .consent-leave-to { opacity: 0; transform: translate(-50%, 8px); }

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
  .consent-banner {
    flex-direction: column;
    align-items: stretch;
    gap: var(--space-3);
    padding: var(--space-4);
    border-radius: var(--radius-lg);
  }
  .consent-short { font-size: 14px; }
  .consent-bar-actions .c-btn { flex: 1; }
  .consent-more { padding: 0 var(--space-1); }
}
</style>
