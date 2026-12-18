<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import ChapterHead from '@/components/ds/ChapterHead.vue'
import PartnersGrid from '@/components/ds/PartnersGrid.vue'

const { t } = useI18n()
</script>

<template>
  <section id="partners" class="ch" aria-labelledby="partners-title">
    <ChapterHead id="partners-title" :label="t('partners.label')" :lead="t('partners.lead')" :strong="t('partners.strong')">
      <p class="c-lead">{{ t('partners.body') }}</p>
    </ChapterHead>
    <PartnersGrid />
  </section>
</template>
