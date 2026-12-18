<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'

import { buildPagePath, type SeoRouteMeta } from '@/router/route'

type FormStatus = 'idle' | 'loading' | 'success'

const REGISTER_ENDPOINT = 'https://mail-service.catsensor.ca/register'

const { t } = useI18n()
const route = useRoute()

const email = ref('')
const error = ref('')
const status = ref<FormStatus>('idle')
const position = ref<number | null>(null)
const successTitle = ref<HTMLElement | null>(null)

/* The form is replaced by a message: move focus there so it is not lost. */
watch(status, async (value) => {
  if (value !== 'success') return
  await nextTick()
  successTitle.value?.focus()
})
const locale = computed(() => (route.meta as Partial<SeoRouteMeta>).locale ?? 'fr')
const privacyRoute = computed(() => buildPagePath('privacy', locale.value))

async function submit() {
  const submittedEmail = email.value.trim().toLowerCase()

  if (!submittedEmail || !submittedEmail.includes('@')) {
    error.value = t('form.error')
    return
  }

  error.value = ''
  status.value = 'loading'

  try {
    const response = await fetch(REGISTER_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: submittedEmail,
        timestamp: new Date().toISOString(),
        device: navigator.userAgent,
        metadata: { locale: locale.value, path: route.fullPath },
      }),
    })

    const data = await response.json().catch(() => null)

    if (!response.ok) {
      throw new Error(data?.error || t('form.submitError'))
    }

    position.value = Number(data?.number ?? data?.id ?? 0) || null
    status.value = 'success'
  } catch (submitError) {
    error.value = submitError instanceof Error ? submitError.message : t('form.submitError')
    status.value = 'idle'
  }
}
</script>

<template>
  <div v-if="status === 'success'" class="success" role="status">
    <span v-if="position" class="c-meta">{{ t('form.position', { n: position }) }}</span>
    <p ref="successTitle" class="c-title" tabindex="-1">{{ t('form.successTitle') }}</p>
    <p class="c-body">{{ t('form.successBody') }}</p>
  </div>

  <form v-else class="c-form" novalidate @submit.prevent="submit">
    <label for="signup-email">{{ t('form.label') }}</label>
    <div class="c-form-row">
      <input
        id="signup-email"
        v-model="email"
        class="c-input"
        type="email"
        autocomplete="email"
        aria-required="true"
        :placeholder="t('form.placeholder')"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="error ? 'signup-error' : 'signup-note'"
      />
      <button class="c-btn c-btn-primary" type="submit" :disabled="status === 'loading'">
        {{ status === 'loading' ? t('form.loading') : t('form.button') }}
      </button>
    </div>
    <p v-if="error" id="signup-error" class="c-form-error" role="alert">{{ error }}</p>
    <p class="sr-only" aria-live="polite">{{ status === 'loading' ? t('form.loading') : '' }}</p>
    <p id="signup-note" class="c-caption note">
      {{ t('form.privacyLead') }} ·
      <RouterLink :to="privacyRoute" class="c-link">{{ t('form.privacyLink') }}</RouterLink>
    </p>
  </form>
</template>

<style scoped>
.note { margin-top: var(--space-3); }
.success { display: flex; flex-direction: column; gap: var(--space-2); padding: var(--space-6); border-radius: var(--radius-lg); border: 1px solid var(--line-on-forest); }
.success .c-meta { color: var(--signal-on-forest); }
</style>
