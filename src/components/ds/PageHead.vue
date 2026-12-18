<script setup lang="ts">
/* The opening card of a secondary page: a mono label, the page's one hero headline, a lead. */
withDefaults(defineProps<{ label: string; lead: string; strong?: string; body?: string }>(), {
  strong: '',
  body: '',
})
</script>

<template>
  <header class="c-card pagehead">
    <span class="c-meta">{{ label }}</span>
    <h1 class="c-hero">{{ lead }}<template v-if="strong">{{ ' ' }}<strong>{{ strong }}</strong></template></h1>
    <p v-if="body" class="c-lead">{{ body }}</p>
    <slot />
  </header>
</template>

<style scoped>
.pagehead { padding: var(--hero-pad) var(--card-pad); }
.pagehead .c-meta { display: block; }
.pagehead .c-hero { max-width: 980px; margin-top: var(--space-6); }
.pagehead .c-lead { margin-top: var(--space-6); max-width: 44rem; }
</style>
