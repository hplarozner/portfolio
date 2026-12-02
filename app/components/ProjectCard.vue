<script setup lang="ts">
defineProps<{
  project: (typeof projects)[number]
}>()
</script>

<template>
  <UCard variant="outline">
    <div class="flex h-full flex-col gap-3">
      <h3 class="font-semibold text-highlighted">{{ project.title }}</h3>
      <p class="text-sm text-muted">{{ project.description }}</p>
      <div class="flex flex-wrap gap-1.5">
        <UBadge v-for="t in project.tags" :key="t" :label="t" color="neutral" variant="subtle" size="sm" />
      </div>
      <div class="mt-auto flex gap-2 pt-2">
        <UButton v-if="project.links.demo" label="Live demo" :to="project.links.demo" target="_blank" size="sm" trailing-icon="i-lucide-arrow-up-right" />
        <UButton v-if="project.links.source" label="Source" :to="project.links.source" target="_blank" size="sm" color="neutral" variant="outline" icon="i-lucide-github" />
      </div>
    </div>
  </UCard>
</template>