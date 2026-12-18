<script setup lang="ts">
import SiteFooter from '@/components/shared/Footer.vue'
import SiteHeader from '@/components/shared/Header.vue'
import MobileFollow from '@/components/shared/MobileFollow.vue'
</script>

<template>
  <SiteHeader />
  <main id="main" class="pg pg-main" tabindex="-1">
    <RouterView />
  </main>
  <SiteFooter />
  <MobileFollow />
</template>
