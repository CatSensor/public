<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'

import logoMark from '@/assets/catsensor-logo-black.png'
import { useLocale } from '@/composables/useLocale'
import { buildPagePath, type SeoRouteMeta } from '@/router/route'

type NavLink = { label: string; hash: string }

const { t, tm } = useI18n()
const route = useRoute()
const { toggleLocale } = useLocale()

const isMenuOpen = ref(false)
const menuToggle = ref<HTMLButtonElement | null>(null)
const isScrolled = ref(false)
const navLinks = computed(() => tm('nav.links') as NavLink[])
const locale = computed(() => (route.meta as Partial<SeoRouteMeta>).locale ?? 'fr')
const homePath = computed(() => buildPagePath('home', locale.value))
const toHome = (hash?: string) => ({ path: homePath.value, hash })
const contactPath = computed(() => buildPagePath('contact', locale.value))

function updateScrollState() {
  isScrolled.value = window.scrollY > 8
}

function closeMenu() {
  isMenuOpen.value = false
}

function onKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !isMenuOpen.value) return
  const focusWasInMenu = document.getElementById('mobile-nav')?.contains(document.activeElement)
  closeMenu()
  if (focusWasInMenu) menuToggle.value?.focus()
}

watch(() => route.fullPath, closeMenu)

onMounted(() => {
  updateScrollState()
  window.addEventListener('scroll', updateScrollState, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScrollState)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <a class="skip-link c-btn c-btn-sm" href="#main">{{ t('nav.skip') }}</a>
  <header :class="['site-header', { 'is-scrolled': isScrolled, 'is-open': isMenuOpen }]">
    <div class="pg site-header-row">
      <RouterLink :to="toHome()" class="wm" :aria-label="t('nav.home')" @click="closeMenu">
        <img :src="logoMark" alt="" width="28" height="28" class="wm-mark" />
        <span>CatSensor</span>
      </RouterLink>

      <nav class="nav" :aria-label="t('nav.label')">
        <RouterLink v-for="link in navLinks" :key="link.hash" :to="toHome(link.hash)" class="nav-it">
          {{ link.label }}
        </RouterLink>
        <RouterLink :to="contactPath" class="nav-it">{{ t('nav.contact') }}</RouterLink>
      </nav>

      <div class="lang" role="group" :aria-label="t('nav.langLabel')">
        <button
          v-for="code in (['fr', 'en'] as const)"
          :key="code"
          type="button"
          :class="['lang-it', { 'is-current': locale === code }]"
          :aria-pressed="locale === code"
          :lang="code"
          :aria-label="code === 'fr' ? 'FR, Français' : 'EN, English'"
          @click="locale !== code && toggleLocale()"
        >
          {{ code.toUpperCase() }}
        </button>
      </div>

      <RouterLink :to="{ hash: '#cta' }" class="c-btn c-btn-primary c-btn-sm nav-cta">{{ t('nav.follow') }}</RouterLink>

      <button
        type="button"
        ref="menuToggle"
        class="c-btn c-btn-sm nav-toggle"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-nav"
        @click="isMenuOpen = !isMenuOpen"
      >
        {{ isMenuOpen ? t('nav.close') : t('nav.menu') }}
      </button>
    </div>

    <div v-show="isMenuOpen" id="mobile-nav" class="pg mobile-nav">
      <nav class="c-card mobile-nav-card" :aria-label="t('nav.label')">
        <ul class="c-rows">
          <li v-for="link in navLinks" :key="link.hash">
            <RouterLink :to="toHome(link.hash)" class="mobile-nav-it" @click="closeMenu">{{ link.label }}</RouterLink>
          </li>
          <li>
            <RouterLink :to="contactPath" class="mobile-nav-it" @click="closeMenu">{{ t('nav.contact') }}</RouterLink>
          </li>
        </ul>
        <RouterLink :to="{ hash: '#cta' }" class="c-btn c-btn-primary mobile-nav-cta" @click="closeMenu">
          {{ t('nav.follow') }}
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--bg);
  border-bottom: 1px solid transparent;
  transition: border-color var(--duration) var(--ease);
}
.site-header.is-scrolled { border-bottom-color: var(--line); }
.site-header-row { display: flex; align-items: center; gap: var(--space-6); height: 80px; }
.nav { margin-right: var(--space-2); }
@media (max-width: 1180px) { .site-header-row, .nav { gap: var(--space-6); } }

.wm {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  margin-right: auto;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--fg);
  text-decoration: none;
}
.wm-mark { width: 28px; height: 28px; object-fit: contain; }

.nav { display: flex; align-items: center; gap: var(--space-8); }
.nav-it {
  padding: 0;
  border: 0;
  background: none;
  font-size: 15px;
  color: var(--fg-2);
  text-decoration: none;
  transition: color var(--duration) var(--ease);
}
.nav-it:hover { color: var(--fg); }
.nav-toggle { display: none; }

.lang {
  display: inline-flex;
  flex-shrink: 0;
  padding: 3px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-pill);
  background: var(--surface);
}
.lang-it {
  min-width: 40px;
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: var(--radius-pill);
  background: none;
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  color: var(--fg-2);
  transition: background-color var(--duration) var(--ease), color var(--duration) var(--ease);
}
.lang-it:hover:not(.is-current) { background: var(--surface-hover); color: var(--fg); }
.lang-it.is-current { background: var(--fg); color: var(--on-fg); cursor: default; }

.mobile-nav { padding-bottom: var(--space-4); }
.mobile-nav-card { display: flex; flex-direction: column; gap: var(--space-6); }
.mobile-nav-it {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
  font-size: 19px;
  color: var(--fg);
  text-decoration: none;
}
.mobile-nav-cta { width: 100%; }

@media (max-width: 1040px) {
  .site-header-row { height: 68px; gap: var(--space-3); }
  .nav, .nav-cta { display: none; }
  .nav-toggle { display: inline-flex; }
}
@media (min-width: 1041px) {
  .mobile-nav { display: none !important; }
}
@media (max-width: 359px) {
  .wm span { display: none; }
}
</style>
