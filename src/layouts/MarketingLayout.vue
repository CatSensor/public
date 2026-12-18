<script setup lang="ts">
import SiteFooter from '@/components/shared/Footer.vue'
import SiteHeader from '@/components/shared/Header.vue'
</script>

<template>
  <SiteHeader />
  <main id="main" class="pg pg-main" tabindex="-1">
    <RouterView />
  </main>
  <SiteFooter />
</template>
