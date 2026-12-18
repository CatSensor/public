<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { partnerAssets, type PartnerKey } from '@/content/partners'

type PartnerCopy = { key: PartnerKey; name: string }

const { t, tm } = useI18n()

const partners = computed(() =>
  (tm('partners.items') as PartnerCopy[]).map((partner) => {
    const asset = partnerAssets[partner.key]
    return { ...partner, ...asset, host: new URL(asset.url).hostname.replace(/^www\./, '') }
  }),
)
</script>

<template>
  <ul class="c-grid">
    <li v-for="partner in partners" :key="partner.key" v-reveal class="c-card c-span-3 partner">
      <a :href="partner.url" target="_blank" rel="noopener noreferrer" class="partner-link">
        <span class="partner-mark">
          <img :src="partner.logo" :alt="t('partners.logoAlt', { name: partner.name })" decoding="async" />
        </span>
        <span>
          <span class="partner-name">{{ partner.name }}</span>
          <span class="c-meta partner-host">{{ partner.host }}</span>
          <span class="sr-only">({{ t('partners.newTab') }})</span>
        </span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.partner { padding: 0; }
.partner-link { position: relative; }
.partner-link {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-8);
  height: 100%;
  padding: var(--card-pad);
  border-radius: var(--radius-xl);
  color: var(--fg);
  text-decoration: none;
  transition: background-color var(--duration) var(--ease);
}
.partner-mark { display: flex; align-items: center; height: 64px; }
.partner-mark img {
  max-width: 180px;
  max-height: 56px;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: grayscale(1);
  opacity: 0.72;
  transition: filter var(--duration) var(--ease), opacity var(--duration) var(--ease);
}
.partner-link:hover { background: var(--surface-raised); }
.partner-link:hover .partner-mark img { filter: none; opacity: 1; }
.partner-name { display: block; min-height: 2.6em; font-size: 17px; font-weight: 600; line-height: 1.3; }
.partner-host { display: block; margin-top: var(--space-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@media (max-width: 600px) {
  .partner { grid-column: span 6; }
  .partner-link { gap: var(--space-4); padding: var(--space-6); }
  .partner-mark { height: 48px; }
  .partner-mark img { max-width: 100%; max-height: 40px; }
  .partner-name { font-size: 15px; }
}
</style>
