<script setup lang="ts">
/* Opens a chapter: a mono label, then one statement with one emphasised phrase. */
withDefaults(
  defineProps<{
    label: string
    lead: string
    strong?: string
    tag?: 'h1' | 'h2'
    id?: string
  }>(),
  { strong: '', tag: 'h2', id: undefined },
)
</script>

<template>
  <div class="chhead">
    <span class="c-meta">{{ label }}</span>
    <component :is="tag" :id="id" class="c-statement">
      {{ lead }}<template v-if="strong">{{ ' ' }}<strong>{{ strong }}</strong></template>
    </component>
    <slot />
  </div>
</template>
