<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

import { useConsent } from '@/modules/consent'

/*
 * On phones the header has no room for the main action, and the signup sits
 * at the very bottom. This pill appears once the visitor has scrolled past the
 * first screen, and steps aside when the signup itself is on screen or while
 * the consent bar is asking for a choice.
 */
const { t } = useI18n()
const consent = useConsent()
const pastFirstScreen = ref(false)
const signupVisible = ref(false)
let observer: IntersectionObserver | undefined

function onScroll() {
  pastFirstScreen.value = window.scrollY > window.innerHeight * 0.8
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  const target = document.getElementById('cta')
  if (target && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(([entry]) => { signupVisible.value = entry.isIntersecting }, { threshold: 0.2 })
    observer.observe(target)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  observer?.disconnect()
})
</script>

<template>
  <Transition name="follow">
    <RouterLink
      v-if="pastFirstScreen && !signupVisible && consent.hasDecision.value"
      :to="{ hash: '#cta' }"
      class="c-btn c-btn-primary mobile-follow"
    >
      {{ t('nav.follow') }}
    </RouterLink>
  </Transition>
</template>

<style scoped>
.mobile-follow { display: none; }

@media (max-width: 1040px) {
  .mobile-follow {
    position: fixed;
    right: var(--space-4);
    bottom: calc(var(--space-4) + env(safe-area-inset-bottom, 0px));
    z-index: 110;
    display: inline-flex;
    box-shadow: var(--shadow-card);
  }
}

.follow-enter-active, .follow-leave-active { transition: opacity 300ms var(--ease), transform 300ms var(--ease); }
.follow-enter-from, .follow-leave-to { opacity: 0; transform: translateY(8px); }
</style>
