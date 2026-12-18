import type { RouteRecordRaw, RouterScrollBehavior } from 'vue-router'

import type { AppLocale } from '@/i18n'
import MarketingLayout from '@/layouts/MarketingLayout.vue'
import AboutPage from '@/pages/about/AboutPage.vue'
import ContactPage from '@/pages/contact/ContactPage.vue'
import HomePage from '@/pages/home/HomePage.vue'
import PrivacyPage from '@/pages/privacy/PrivacyPage.vue'

export type PageId = 'home' | 'privacy' | 'about' | 'contact'
export type LocalizedPageId = PageId

export type SeoRouteMeta = {
  locale: AppLocale
  pageId: PageId
  titleKey: 'meta.title' | 'about.meta.title' | 'privacy.meta.title' | 'contact.meta.title'
  descriptionKey: 'meta.description' | 'about.meta.description' | 'privacy.meta.description' | 'contact.meta.description'
  canonicalPath: string
}

export const SITE_URL = 'https://catsensor.ca'

const PAGES: Record<PageId, { segment: string; component: RouteRecordRaw['component']; seoKey: string }> = {
  home: { segment: '', component: HomePage, seoKey: '' },
  about: { segment: 'about', component: AboutPage, seoKey: 'about.' },
  privacy: { segment: 'privacy', component: PrivacyPage, seoKey: 'privacy.' },
  contact: { segment: 'contact', component: ContactPage, seoKey: 'contact.' },
}

const LOCALES: AppLocale[] = ['fr', 'en']

export function getLocalizedRouteName(pageId: LocalizedPageId, locale: AppLocale) {
  return `${pageId}-${locale}` as const
}

export function buildPagePath(pageId: LocalizedPageId, locale: AppLocale) {
  const prefix = locale === 'fr' ? '/' : '/en/'
  const segment = PAGES[pageId].segment
  return segment ? `${prefix}${segment}/` : prefix
}

export function buildCanonicalUrl(path: string) {
  return new URL(path, `${SITE_URL}/`).toString()
}

export function getAlternateLocale(locale: AppLocale): AppLocale {
  return locale === 'en' ? 'fr' : 'en'
}

export const routes: RouteRecordRaw[] = LOCALES.map((locale) => ({
  path: locale === 'fr' ? '/' : '/en',
  component: MarketingLayout,
  children: (Object.keys(PAGES) as PageId[]).map((pageId) => {
    const page = PAGES[pageId]
    return {
      path: page.segment,
      name: getLocalizedRouteName(pageId, locale),
      component: page.component,
      meta: {
        locale,
        pageId,
        titleKey: `${page.seoKey}meta.title`,
        descriptionKey: `${page.seoKey}meta.description`,
        canonicalPath: buildPagePath(pageId, locale),
      } as SeoRouteMeta,
    } as RouteRecordRaw
  }),
}))

export const scrollBehavior: RouterScrollBehavior = (to, _from, savedPosition) => {
  if (savedPosition) {
    return savedPosition
  }

  if (to.hash) {
    return {
      el: to.hash,
      behavior: 'smooth',
    }
  }

  return {
    top: 0,
  }
}
