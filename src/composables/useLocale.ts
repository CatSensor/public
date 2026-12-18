import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { i18n, type AppLocale } from '@/i18n'
import { buildPagePath, getAlternateLocale, type LocalizedPageId, type SeoRouteMeta } from '@/router/route'

export function useLocale() {
  const route = useRoute()
  const router = useRouter()
  const locale = computed<AppLocale>({
    get: () => i18n.global.locale.value as AppLocale,
    set: (value) => {
      i18n.global.locale.value = value
    },
  })

  async function toggleLocale() {
    const currentRouteMeta = route.meta as SeoRouteMeta
    const currentPage: LocalizedPageId = currentRouteMeta.pageId ?? 'home'
    const nextLocale = getAlternateLocale(locale.value)

    await router.push({
      path: buildPagePath(currentPage, nextLocale),
      hash: route.hash || undefined,
    })
  }

  return {
    locale,
    toggleLocale,
  }
}
