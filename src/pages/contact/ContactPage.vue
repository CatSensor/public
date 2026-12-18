<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'

import PageHead from '@/components/ds/PageHead.vue'
import { usePageSeo } from '@/composables/usePageSeo'
import { buildPagePath, type SeoRouteMeta } from '@/router/route'

type Status = 'idle' | 'sending' | 'sent' | 'mailto'
type Field = 'name' | 'email' | 'message'
type DirectRow = { meta: string; value: string }

/*
 * Where messages go. Set VITE_CONTACT_ENDPOINT at build time to a service that
 * accepts a JSON POST { name, email, subject, message, locale, path }. Without
 * it, the form opens the visitor's email app with the message ready to send.
 */
const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() || ''
const CONTACT_EMAIL = 'contact@catsensor.ca'

usePageSeo()

const { t, tm } = useI18n()
const route = useRoute()
const locale = computed(() => (route.meta as Partial<SeoRouteMeta>).locale ?? 'fr')
const privacyPath = computed(() => buildPagePath('privacy', locale.value))
const partnersRoute = computed(() => ({ path: buildPagePath('home', locale.value), hash: '#partners' }))

const subjects = computed(() => tm('contact.form.subjects') as string[])
const directRows = computed(() => tm('contact.direct.rows') as DirectRow[])

const form = reactive({ name: '', email: '', subject: subjects.value[0] ?? '', message: '', website: '' })
const errors = reactive<Record<Field, string>>({ name: '', email: '', message: '' })
const status = ref<Status>('idle')
const doneTitle = ref<HTMLElement | null>(null)

/* The form is replaced by a message: move focus there so it is not lost. */
watch(status, async (value) => {
  if (value !== 'sent' && value !== 'mailto') return
  await nextTick()
  doneTitle.value?.focus()
})
const submitError = ref('')

function validate() {
  errors.name = form.name.trim() ? '' : t('contact.form.required')
  const email = form.email.trim()
  errors.email = !email ? t('contact.form.required') : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : t('contact.form.invalidEmail')
  errors.message = form.message.trim() ? '' : t('contact.form.required')
  return !errors.name && !errors.email && !errors.message
}

function focusFirstError() {
  const first = (['name', 'email', 'message'] as Field[]).find((field) => errors[field])
  if (first) document.getElementById(`contact-${first}`)?.focus()
}

function openMailto(subject: string) {
  const body = `${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`
  const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`[CatSensor] ${subject}`)}&body=${encodeURIComponent(body)}`
  window.location.href = href
  status.value = 'mailto'
}

async function submit() {
  submitError.value = ''
  if (!validate()) {
    focusFirstError()
    return
  }

  // Honeypot: people never see this field, bots fill it.
  if (form.website) {
    status.value = 'sent'
    return
  }

  const subject = form.subject || subjects.value[0]

  if (!CONTACT_ENDPOINT) {
    openMailto(subject)
    return
  }

  status.value = 'sending'

  try {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        subject,
        message: form.message.trim(),
        locale: locale.value,
        path: route.fullPath,
      }),
    })

    if (!response.ok) throw new Error(String(response.status))
    status.value = 'sent'
  } catch {
    submitError.value = t('contact.form.submitError')
    status.value = 'idle'
  }
}

function reset() {
  Object.assign(form, { name: '', email: '', subject: subjects.value[0] ?? '', message: '', website: '' })
  status.value = 'idle'
}
</script>

<template>
  <PageHead :label="t('contact.head.meta')" :lead="t('contact.head.lead')" :strong="t('contact.head.strong')" :body="t('contact.head.body')" />

  <section class="ch contact" :aria-label="t('contact.form.title')">
    <div class="c-grid">
      <div class="c-card c-span-7">
        <div v-if="status === 'sent' || status === 'mailto'" class="done" role="status">
          <h2 ref="doneTitle" class="c-title" tabindex="-1">{{ status === 'sent' ? t('contact.form.successTitle') : t('contact.form.mailtoTitle') }}</h2>
          <p class="c-body">{{ status === 'sent' ? t('contact.form.successBody') : t('contact.form.mailtoBody') }}</p>
          <div><button type="button" class="c-btn" @click="reset">{{ t('contact.form.another') }}</button></div>
        </div>

        <form v-else class="c-form contact-form" novalidate @submit.prevent="submit">
          <h2 class="c-title">{{ t('contact.form.title') }}</h2>
          <p class="c-caption">{{ t('contact.form.allRequired') }}</p>

          <div class="fields-2">
            <div class="field">
              <label for="contact-name">{{ t('contact.form.name') }}</label>
              <input
                id="contact-name"
                v-model="form.name"
                class="c-input"
                type="text"
                name="name"
                autocomplete="name"
                :aria-invalid="errors.name ? 'true' : undefined"
                aria-required="true"
                :aria-describedby="errors.name ? 'contact-name-error' : undefined"
              />
              <p v-if="errors.name" id="contact-name-error" class="c-form-error">{{ errors.name }}</p>
            </div>
            <div class="field">
              <label for="contact-email">{{ t('contact.form.email') }}</label>
              <input
                id="contact-email"
                v-model="form.email"
                class="c-input"
                type="email"
                name="email"
                autocomplete="email"
                :placeholder="t('contact.form.emailPlaceholder')"
                :aria-invalid="errors.email ? 'true' : undefined"
                aria-required="true"
                :aria-describedby="errors.email ? 'contact-email-error' : undefined"
              />
              <p v-if="errors.email" id="contact-email-error" class="c-form-error">{{ errors.email }}</p>
            </div>
          </div>

          <fieldset class="field subjects">
            <legend>{{ t('contact.form.subject') }}</legend>
            <div class="chips">
              <label v-for="subject in subjects" :key="subject" class="chip">
                <input v-model="form.subject" type="radio" name="subject" :value="subject" />
                <span>{{ subject }}</span>
              </label>
            </div>
          </fieldset>

          <div class="field">
            <label for="contact-message">{{ t('contact.form.message') }}</label>
            <textarea
              id="contact-message"
              v-model="form.message"
              class="c-input c-textarea"
              name="message"
              rows="7"
              :placeholder="t('contact.form.messagePlaceholder')"
              :aria-invalid="errors.message ? 'true' : undefined"
              aria-required="true"
              :aria-describedby="errors.message ? 'contact-message-error' : undefined"
            ></textarea>
            <p v-if="errors.message" id="contact-message-error" class="c-form-error">{{ errors.message }}</p>
          </div>

          <div class="honeypot" aria-hidden="true">
            <label for="contact-website">Website</label>
            <input id="contact-website" v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off" />
          </div>

          <div class="submit-row">
            <button type="submit" class="c-btn c-btn-primary" :disabled="status === 'sending'">
              {{ status === 'sending' ? t('contact.form.sending') : t('contact.form.submit') }}
            </button>
            <p class="c-caption">
              {{ t('contact.form.privacyLead') }}
              <RouterLink :to="privacyPath" class="c-link">{{ t('contact.form.privacyLink') }}</RouterLink>
            </p>
          </div>
          <p v-if="submitError" class="c-form-error" role="alert">{{ submitError }}</p>
          <p class="sr-only" aria-live="polite">{{ status === 'sending' ? t('contact.form.sending') : '' }}</p>
        </form>
      </div>

      <div class="c-span-5 side">
        <div class="c-card">
          <h2 class="c-title">{{ t('contact.direct.title') }}</h2>
          <ul class="c-rows direct">
            <li v-for="row in directRows" :key="row.value">
              <span class="c-meta">{{ row.meta }}</span>
              <p><a :href="`mailto:${row.value}`" class="c-link direct-value">{{ row.value }}</a></p>
            </li>
            <li>
              <span class="c-meta">{{ t('contact.direct.regionMeta') }}</span>
              <p class="direct-value">{{ t('contact.direct.region') }}</p>
            </li>
          </ul>
        </div>
        <div class="c-card c-mint">
          <h2 class="c-title">{{ t('contact.partner.title') }}</h2>
          <p class="c-body partner-body">{{ t('contact.partner.body') }}</p>
          <RouterLink :to="partnersRoute" class="c-link partner-link">{{ t('contact.partner.link') }}</RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact { margin-top: var(--space-4); }
.contact-form { display: flex; flex-direction: column; gap: var(--space-6); }
.fields-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-4); }
.field { display: flex; flex-direction: column; min-width: 0; margin: 0; padding: 0; border: 0; }
.field .c-input { width: 100%; flex: none; }
.c-textarea { height: auto; min-height: 176px; padding: 14px 20px; border-radius: var(--radius-md); line-height: 1.5; resize: vertical; }
.subjects legend { margin-bottom: var(--space-2); padding: 0; font-size: 14px; font-weight: 500; }
.chips { display: flex; flex-wrap: wrap; gap: var(--space-2); }
.c-form .chip { margin: 0; }
.chip { position: relative; cursor: pointer; }
.chip input { position: absolute; opacity: 0; pointer-events: none; }
.chip span {
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0 18px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-pill);
  background: var(--surface);
  font-size: 15px;
  font-weight: 400;
  transition: background-color var(--duration) var(--ease), color var(--duration) var(--ease);
}
.chip:hover span { background: var(--surface-hover); }
.chip input:checked + span { border-color: var(--fg); background: var(--fg); color: var(--on-fg); }
.chip input:focus-visible + span { outline: 2px solid var(--fg); outline-offset: 2px; }
.c-form-error { margin-top: var(--space-2); }
.honeypot { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }
.submit-row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3) var(--space-6); }
.submit-row .c-caption { flex: 1 1 240px; }

.done { display: flex; flex-direction: column; gap: var(--space-4); min-height: 320px; justify-content: center; }

.side { display: flex; flex-direction: column; gap: var(--space-4); min-width: 0; }
.direct { margin-top: var(--space-6); }
.direct-value { margin-top: var(--space-1); font-size: 17px; }
.partner-body { margin-top: var(--space-2); }
.partner-link { display: inline-block; margin-top: var(--space-6); font-size: 15px; font-weight: 500; }

@media (max-width: 600px) {
  .fields-2 { grid-template-columns: 1fr; }
  .submit-row .c-btn { width: 100%; }
}
</style>
