<script setup lang="ts">
import { usePageSeo } from '@/composables/usePageSeo'
import DifferenceSection from '@/pages/home/sections/DifferenceSection.vue'
import HeroSection from '@/pages/home/sections/HeroSection.vue'
import IdeaSection from '@/pages/home/sections/IdeaSection.vue'
import NextSection from '@/pages/home/sections/NextSection.vue'
import PartnersSection from '@/pages/home/sections/PartnersSection.vue'
import ProblemSection from '@/pages/home/sections/ProblemSection.vue'
import StationSection from '@/pages/home/sections/StationSection.vue'
import StorySection from '@/pages/home/sections/StorySection.vue'
import VetSection from '@/pages/home/sections/VetSection.vue'

usePageSeo()
</script>

<template>
  <HeroSection />
  <ProblemSection />
  <IdeaSection />
  <DifferenceSection />
  <StationSection />
  <VetSection />
  <StorySection />
  <PartnersSection />
  <NextSection />
</template>
